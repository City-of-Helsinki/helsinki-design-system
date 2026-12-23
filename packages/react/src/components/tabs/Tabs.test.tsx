import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import React from 'react';

import { getCommonElementTestProps, getElementAttributesMisMatches } from '../../utils/testHelpers';
import { Tab } from './Tab';
import { TabList } from './TabList';
import { TabPanel } from './TabPanel';
import { Tabs } from './Tabs';

describe('<Tabs /> spec', () => {
  it('renders the component', () => {
    const { asFragment } = render(
      <Tabs>
        <TabList>
          <Tab>Foo</Tab>
          <Tab>Bar</Tab>
        </TabList>
        <TabPanel>Fizz</TabPanel>
        <TabPanel>Buzz</TabPanel>
      </Tabs>,
    );
    expect(asFragment()).toMatchSnapshot();
  });

  it('should not have basic accessibility issues', async () => {
    const { container } = render(
      <Tabs>
        <TabList>
          <Tab>Foo</Tab>
          <Tab>Bar</Tab>
        </TabList>
        <TabPanel>Fizz</TabPanel>
        <TabPanel>Buzz</TabPanel>
      </Tabs>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('native html props are passed to the element', async () => {
    const divProps = getCommonElementTestProps('div');
    const { getByTestId } = render(
      <Tabs {...divProps}>
        <TabPanel>Buzz</TabPanel>
      </Tabs>,
    );
    const element = getByTestId(divProps['data-testid']);
    expect(getElementAttributesMisMatches(element, divProps)).toHaveLength(0);
  });

  it('should call onClick when user clicks tab', () => {
    const onClick = jest.fn();
    render(
      <Tabs>
        <TabList>
          <Tab onClick={onClick}>Foo</Tab>
          <Tab onClick={onClick}>Bar</Tab>
        </TabList>
        <TabPanel>Fizz</TabPanel>
        <TabPanel>Buzz</TabPanel>
      </Tabs>,
    );
    userEvent.click(screen.getByLabelText('Foo'));
    waitFor(() => expect(onClick).toHaveBeenCalled());
  });

  it('should call onClick when user presses enter on tab', () => {
    const onClick = jest.fn();
    render(
      <Tabs>
        <TabList>
          <Tab onClick={onClick}>Foo</Tab>
          <Tab onClick={onClick}>Bar</Tab>
        </TabList>
        <TabPanel>Fizz</TabPanel>
        <TabPanel>Buzz</TabPanel>
      </Tabs>,
    );
    userEvent.type(screen.getByLabelText('Foo'), '{Enter}');
    waitFor(() => expect(onClick).toHaveBeenCalled());
  });

  it('should select the tab without scrolling the page when user presses space', () => {
    render(
      <Tabs>
        <TabList>
          <Tab>Foo</Tab>
          <Tab>Bar</Tab>
        </TabList>
        <TabPanel>Fizz</TabPanel>
        <TabPanel>Buzz</TabPanel>
      </Tabs>,
    );
    const tab = screen.getByRole('tab', { name: 'Bar' });
    // fireEvent returns false when the default action, which for space is scrolling the page, was prevented
    expect(fireEvent.keyDown(tab, { key: ' ', code: 'Space' })).toBe(false);
    expect(tab).toHaveAttribute('aria-selected', 'true');
  });

  describe('arrow keys', () => {
    const getTab = (name: string) => screen.getByRole('tab', { name });

    const renderTabs = (showLastTab = true) =>
      render(
        <Tabs>
          <TabList>
            <Tab>First</Tab>
            <Tab>Second</Tab>
            <Tab>Third</Tab>
            {showLastTab && <Tab>Fourth</Tab>}
          </TabList>
          <TabPanel>First panel</TabPanel>
          <TabPanel>Second panel</TabPanel>
          <TabPanel>Third panel</TabPanel>
          {showLastTab && <TabPanel>Fourth panel</TabPanel>}
        </Tabs>,
      );

    it('should move focus to the next and the previous tab without selecting it', async () => {
      renderTabs();
      await userEvent.tab();
      expect(getTab('First')).toHaveFocus();
      await userEvent.keyboard('{ArrowRight}{ArrowRight}');
      expect(getTab('Third')).toHaveFocus();
      await userEvent.keyboard('{ArrowLeft}');
      expect(getTab('Second')).toHaveFocus();
      expect(getTab('First')).toHaveAttribute('aria-selected', 'true');
    });

    it('should move focus from the last tab to the first with the right arrow', async () => {
      renderTabs();
      await userEvent.click(getTab('Fourth'));
      await userEvent.keyboard('{ArrowRight}');
      expect(getTab('First')).toHaveFocus();
    });

    it('should move focus from the first tab to the last with the left arrow', async () => {
      renderTabs();
      await userEvent.tab();
      await userEvent.keyboard('{ArrowLeft}');
      expect(getTab('Fourth')).toHaveFocus();
    });

    it('should skip a conditional tab that is not rendered', async () => {
      renderTabs(false);
      await userEvent.tab();
      await userEvent.keyboard('{ArrowLeft}');
      expect(getTab('Third')).toHaveFocus();
      await userEvent.keyboard('{ArrowRight}');
      expect(getTab('First')).toHaveFocus();
    });
  });
});
