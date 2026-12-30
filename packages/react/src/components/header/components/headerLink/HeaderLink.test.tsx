import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';

import { HeaderLink } from './HeaderLink';
import { createDomRect, HeaderNavigationMenuWrapper } from '../../../../utils/test-utils';
import { getCommonElementTestProps, getElementAttributesMisMatches } from '../../../../utils/testHelpers';

describe('<HeaderLink /> spec', () => {
  it('renders the component', () => {
    const { asFragment } = render(<HeaderLink href="#" label="Link" />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('should not have basic accessibility issues', async () => {
    const { container } = render(<HeaderLink href="#" label="Link" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('Native html props are passed to the element', async () => {
    const linkProps = getCommonElementTestProps<'a'>('a');
    linkProps['aria-label'] = 'Aria-label with comma.';
    const { getByTestId } = render(<HeaderLink {...linkProps} label="Link" />);
    const element = getByTestId(linkProps['data-testid']);
    expect(getElementAttributesMisMatches(element, linkProps)).toHaveLength(0);
  });

  it('should not open dropdown when the link is hovered', async () => {
    render(<HeaderLink href="#" label="Link" dropdownLinks={[<HeaderLink href="#" label="Test" />]} />, {
      wrapper: HeaderNavigationMenuWrapper,
    });
    await userEvent.hover(screen.getByText('Link'));
    expect(screen.getByTestId('dropdown-menu-0')).not.toBeVisible();
  });

  it('should open dropdown when the button is clicked', async () => {
    render(<HeaderLink href="#" label="Link" dropdownLinks={[<HeaderLink href="#" label="Test" />]} />, {
      wrapper: HeaderNavigationMenuWrapper,
    });
    await userEvent.click(screen.getByTestId('dropdown-button-0'));
    expect(screen.getByTestId('dropdown-menu-0')).toBeVisible();
  });

  it('names the dropdown buttons after their links, both when open and closed', async () => {
    render(
      <HeaderLink
        href="#"
        label="Link"
        dropdownLinks={[<HeaderLink href="#" label="Nested" dropdownLinks={[<HeaderLink href="#" label="Deep" />]} />]}
      />,
      { wrapper: HeaderNavigationMenuWrapper },
    );
    await userEvent.click(screen.getByRole('button', { name: 'Link', expanded: false }));
    expect(screen.getByRole('button', { name: 'Link', expanded: true })).toBeVisible();

    await userEvent.click(screen.getByRole('button', { name: 'Nested', expanded: false }));
    expect(screen.getByRole('button', { name: 'Nested', expanded: true })).toBeVisible();
  });

  it('uses the given aria-labels for the dropdown button', async () => {
    render(
      <HeaderLink
        href="#"
        label="Link"
        openDropdownAriaButtonLabel="Open Link menu"
        closeDropdownAriaButtonLabel="Close Link menu"
        dropdownLinks={[<HeaderLink href="#" label="Nested" />]}
      />,
      { wrapper: HeaderNavigationMenuWrapper },
    );
    await userEvent.click(screen.getByRole('button', { name: 'Open Link menu', expanded: false }));
    expect(screen.getByRole('button', { name: 'Close Link menu', expanded: true })).toBeVisible();
  });

  it('should have only one main dropdown active', async () => {
    render(
      <>
        <HeaderLink href="#" label="Link 1" dropdownLinks={[<HeaderLink href="#" label="Link 1 nested" />]} />
        <HeaderLink href="#" label="Link 2" dropdownLinks={[<HeaderLink href="#" label="Link 2 nested" />]} />
      </>,
      { wrapper: HeaderNavigationMenuWrapper },
    );

    // Click the first main navigation link's dropdown button
    await userEvent.click(screen.getByTestId('dropdown-button-0'));
    expect(screen.getByTestId('dropdown-menu-0')).toBeVisible();
    // Click the second main navigation link's dropdown button
    await userEvent.click(screen.getByTestId('dropdown-button-1'));

    // Now the second dropdown should show
    expect(screen.getByTestId('dropdown-menu-1')).toBeVisible();

    // The first dropdown should not be visible. This can only be tested if display: none; is set inline!
    expect(screen.getByTestId('dropdown-menu-0')).not.toBeVisible();
  });

  describe('keyboard focus handling', () => {
    const renderNavigation = () =>
      render(
        <>
          <HeaderNavigationMenuWrapper>
            <HeaderLink
              href="#"
              label="Link 1"
              dropdownLinks={[
                <HeaderLink href="#" label="Nested 1" dropdownLinks={[<HeaderLink href="#" label="Deep 1" />]} />,
                <HeaderLink href="#" label="Nested 2" />,
              ]}
            />
            <HeaderLink href="#" label="Link 2" />
          </HeaderNavigationMenuWrapper>
          <a href="#after">After header</a>
        </>,
      );
    // Main and nested dropdowns share test ids, so pick them in document order
    const getMainButton = () => screen.getAllByTestId('dropdown-button-0')[0];
    const getMainMenu = () => screen.getAllByTestId('dropdown-menu-0')[0];
    const getNestedButton = () => screen.getAllByTestId('dropdown-button-0')[1];
    const getNestedMenu = () => screen.getAllByTestId('dropdown-menu-0')[1];

    it('keeps the dropdown open while focus moves inside it', async () => {
      const user = userEvent.setup();
      renderNavigation();
      getMainButton().focus();
      await user.keyboard('{Enter}');
      await user.tab();
      expect(screen.getByText('Nested 1')).toHaveFocus();
      expect(getMainMenu()).toBeVisible();
      expect(getMainButton()).toHaveAttribute('aria-expanded', 'true');
    });

    it('closes the dropdown when focus moves outside it', async () => {
      const user = userEvent.setup();
      renderNavigation();
      getMainButton().focus();
      await user.keyboard('{Enter}');
      expect(getMainMenu()).toBeVisible();
      screen.getByText('Nested 2').focus();
      await user.tab();
      expect(screen.getByText('Link 2')).toHaveFocus();
      expect(getMainMenu()).not.toBeVisible();
      expect(getMainButton()).toHaveAttribute('aria-expanded', 'false');
    });

    it('closes the dropdown and focuses its button when Escape is pressed', async () => {
      const user = userEvent.setup();
      renderNavigation();
      getMainButton().focus();
      await user.keyboard('{Enter}');
      screen.getByText('Nested 2').focus();
      await user.keyboard('{Escape}');
      expect(getMainMenu()).not.toBeVisible();
      expect(getMainButton()).toHaveFocus();
    });

    it('keeps the nested dropdown open when focus moves to another item in the main dropdown', async () => {
      const user = userEvent.setup();
      renderNavigation();
      getMainButton().focus();
      await user.keyboard('{Enter}');
      getNestedButton().focus();
      await user.keyboard('{Enter}');
      expect(getNestedMenu()).toBeVisible();
      screen.getByText('Deep 1').focus();
      await user.tab();
      expect(screen.getByText('Nested 2')).toHaveFocus();
      expect(getNestedMenu()).toBeVisible();
      expect(getMainMenu()).toBeVisible();
    });

    it('closes only the innermost dropdown when Escape is pressed', async () => {
      const user = userEvent.setup();
      renderNavigation();
      getMainButton().focus();
      await user.keyboard('{Enter}');
      getNestedButton().focus();
      await user.keyboard('{Enter}');
      screen.getByText('Deep 1').focus();
      await user.keyboard('{Escape}');
      expect(getNestedMenu()).not.toBeVisible();
      expect(getNestedButton()).toHaveFocus();
      expect(getMainMenu()).toBeVisible();
      await user.keyboard('{Escape}');
      expect(getMainMenu()).not.toBeVisible();
      expect(getMainButton()).toHaveFocus();
    });

    it('keeps the dropdown open when a dropdown link cancels Escape', async () => {
      const user = userEvent.setup();
      render(
        <HeaderNavigationMenuWrapper>
          <HeaderLink
            href="#"
            label="Link 1"
            dropdownLinks={[
              <HeaderLink
                href="#"
                label="Nested 1"
                onKeyDown={(event: React.KeyboardEvent) => {
                  if (event.key === 'Escape') event.preventDefault();
                }}
              />,
            ]}
          />
        </HeaderNavigationMenuWrapper>,
      );
      getMainButton().focus();
      await user.keyboard('{Enter}');
      screen.getByText('Nested 1').focus();
      await user.keyboard('{Escape}');
      expect(getMainMenu()).toBeVisible();
      expect(screen.getByText('Nested 1')).toHaveFocus();
    });
  });

  describe('main dropdown position', () => {
    afterEach(() => {
      jest.restoreAllMocks();
    });

    const mockDropdownRightEdge = (right: number) =>
      jest
        .spyOn(HTMLUListElement.prototype, 'getBoundingClientRect')
        .mockReturnValue(createDomRect({ left: right - 290, width: 290 }) as DOMRect);

    const renderLink = () =>
      render(<HeaderLink href="#" label="Link" dropdownLinks={[<HeaderLink href="#" label="Test" />]} />, {
        wrapper: HeaderNavigationMenuWrapper,
      });

    const renderAndOpen = async () => {
      renderLink();
      await userEvent.click(screen.getByTestId('dropdown-button-0'));
      return screen.getByTestId('dropdown-menu-0');
    };

    it('is on the left edge of the link when the dropdown fits in the window', async () => {
      mockDropdownRightEdge(window.innerWidth - 300);
      const menu = await renderAndOpen();
      expect(menu.style.left).toBe('0px');
      expect(menu.style.right).toBe('');
    });

    it('is on the right edge of the link when the dropdown does not fit in the window', async () => {
      mockDropdownRightEdge(window.innerWidth + 1);
      const menu = await renderAndOpen();
      expect(menu.style.right).toBe('0px');
      expect(menu.style.left).toBe('');
    });

    it('is updated when the window is resized', async () => {
      mockDropdownRightEdge(window.innerWidth - 300);
      const menu = await renderAndOpen();
      mockDropdownRightEdge(window.innerWidth + 1);
      fireEvent(window, new Event('resize'));
      expect(menu.style.right).toBe('0px');
      mockDropdownRightEdge(window.innerWidth - 300);
      fireEvent(window, new Event('resize'));
      expect(menu.style.left).toBe('0px');
    });

    it('does not leave resize listeners behind when the dropdown is closed', async () => {
      const listeners = new Set<unknown>();
      const { addEventListener, removeEventListener } = window;
      jest.spyOn(window, 'addEventListener').mockImplementation((type: string, listener, options) => {
        if (type === 'resize') listeners.add(listener);
        addEventListener.call(window, type, listener, options);
      });
      jest.spyOn(window, 'removeEventListener').mockImplementation((type: string, listener, options) => {
        if (type === 'resize') listeners.delete(listener);
        removeEventListener.call(window, type, listener, options);
      });
      renderLink();
      // The header listens to resizing for its breakpoints too
      const initialCount = listeners.size;
      const button = screen.getByTestId('dropdown-button-0');
      await userEvent.click(button);
      expect(listeners.size).toBe(initialCount + 1);
      await userEvent.click(button);
      expect(listeners.size).toBe(initialCount);
    });
  });

  describe('nested dropdowns', () => {
    const Navigation = ({ activeLabel }: { activeLabel?: string }) => {
      const link = (label: string, dropdownLinks?: React.ReactElement<Record<string, unknown>>[]) => (
        <HeaderLink href="#" label={label} active={label === activeLabel} dropdownLinks={dropdownLinks} />
      );
      return (
        <HeaderNavigationMenuWrapper>
          {link('Main', [
            link('Nested 1', [link('Deep 1')]),
            link('Nested 2', [link('Deep 2')]),
            link('Nested 3', [link('Deep 3')]),
          ])}
        </HeaderNavigationMenuWrapper>
      );
    };
    // The first button is the main one and the rest are nested ones in document order
    const getButton = (index: number) => screen.getAllByRole('button', { hidden: true })[index];

    it('are closed when the main dropdown is opened', async () => {
      render(<Navigation activeLabel="Nested 2" />);
      await userEvent.click(getButton(0));
      expect(screen.getByText('Nested 2')).toBeVisible();
      ['Deep 1', 'Deep 2', 'Deep 3'].forEach((label) => expect(screen.getByText(label)).not.toBeVisible());
    });

    it('are open when the main dropdown is opened, if they include the active link', async () => {
      render(<Navigation activeLabel="Deep 2" />);
      expect(screen.getByText('Deep 2')).not.toBeVisible();
      await userEvent.click(getButton(0));
      expect(screen.getByText('Deep 2')).toBeVisible();
      expect(getButton(2)).toHaveAttribute('aria-expanded', 'true');
      expect(screen.getByText('Deep 1')).not.toBeVisible();
      expect(getButton(0)).toHaveFocus();
    });

    it('are reset when the main dropdown is opened again', async () => {
      render(<Navigation activeLabel="Deep 2" />);
      await userEvent.click(getButton(0));
      await userEvent.click(getButton(1));
      expect(screen.getByText('Deep 1')).toBeVisible();
      await userEvent.click(getButton(0));
      expect(screen.getByText('Deep 1')).not.toBeVisible();
      await userEvent.click(getButton(0));
      expect(screen.getByText('Deep 1')).not.toBeVisible();
      expect(screen.getByText('Deep 2')).toBeVisible();
    });

    it('are open one at a time and can be closed with their button', async () => {
      render(<Navigation />);
      await userEvent.click(getButton(0));
      await userEvent.click(getButton(1));
      expect(screen.getByText('Deep 1')).toBeVisible();
      await userEvent.click(getButton(3));
      expect(screen.getByText('Deep 1')).not.toBeVisible();
      expect(screen.getByText('Deep 3')).toBeVisible();
      await userEvent.click(getButton(3));
      expect(screen.getByText('Deep 3')).not.toBeVisible();
      expect(screen.getByText('Nested 3')).toBeVisible();
    });

    it('stay open and keep the focus when the active link changes', async () => {
      const { rerender } = render(<Navigation />);
      await userEvent.click(getButton(0));
      await userEvent.click(getButton(1));
      screen.getByText('Deep 1').focus();
      rerender(<Navigation activeLabel="Deep 1" />);
      expect(screen.getByText('Deep 1')).toBeVisible();
      expect(screen.getByText('Deep 1')).toHaveFocus();
    });

    it('do not have basic accessibility issues when open', async () => {
      const { container } = render(<Navigation activeLabel="Deep 2" />);
      await userEvent.click(getButton(0));
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
