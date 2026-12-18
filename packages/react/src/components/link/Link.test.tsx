import React from 'react';
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';

import { Link, LinkProps } from './Link';
import { getElementAttributesMisMatches, getCommonElementTestProps } from '../../utils/testHelpers';

describe('<Link /> spec', () => {
  it('renders the component', () => {
    const { asFragment } = render(
      <Link href="https://hds.hel.fi" aria-label="Link to hds.hel">
        Test link
      </Link>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
  it('should not have basic accessibility issues', async () => {
    const { container } = render(<Link href="https://hds.hel.fi">Test link</Link>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
  it('external link that is opened in to a new tab should not have any basic accessibility issues', async () => {
    const { container, asFragment } = render(
      <Link external openInNewTab href="https://hds.hel.fi">
        Test link
      </Link>,
    );
    expect(asFragment()).toMatchSnapshot();
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
  it('Native html props are passed to the element', async () => {
    const linkProps = getCommonElementTestProps<'a', Pick<LinkProps, 'href'>>('a');
    linkProps.href = 'https://hds.hel.fi';
    const { getByTestId } = render(
      <Link {...linkProps} external openInNewTab>
        Test link
      </Link>,
    );
    const element = getByTestId(linkProps['data-testid']);
    expect(
      getElementAttributesMisMatches(element, {
        ...linkProps,
        'aria-label': `${linkProps['aria-label']} (avautuu uudessa välilehdessä). Siirtyy toiseen sivustoon.`,
      }),
    ).toHaveLength(0);
  });
  it('keeps numbers of the link text in the aria-label of an external link', () => {
    const pageNumber = 2;
    const { getByRole } = render(
      <Link href="https://hds.hel.fi" external>
        Page {pageNumber}
      </Link>,
    );
    expect(getByRole('link')).toHaveAttribute('aria-label', 'Page 2. Siirtyy toiseen sivustoon.');
  });

  describe('accessible name', () => {
    const newTabLabel = 'opens in a new tab';
    const externalLabel = 'Opens a different website.';
    const renderLink = (props: Partial<LinkProps>) => {
      const { getByRole } = render(
        <Link
          href="https://hds.hel.fi"
          openInNewTabLabel={newTabLabel}
          openInExternalDomainAriaLabel={externalLabel}
          {...props}
        >
          {props.children ?? 'Events'}
        </Link>,
      );
      return getByRole('link');
    };

    it.each<[string, React.ReactNode, string]>([
      ['a string', 'Events', 'Events (opens in a new tab)'],
      ['a string that ends with a full stop', 'See events.', 'See events. (opens in a new tab)'],
      ['a string that ends with a parenthesis', 'Events (PDF)', 'Events (PDF, opens in a new tab)'],
      ['elements', <span key="events">Events (PDF)</span>, 'Events (PDF) (opens in a new tab)'],
      ['several nodes', ['Page ', 2], 'Page 2 (opens in a new tab)'],
    ])(
      'of an external link that opens in a new tab has the visible text and the external text when children is %s',
      (_, children, visibleText) => {
        const link = renderLink({ children, external: true, openInNewTab: true });
        expect(link).toHaveTextContent(visibleText, { normalizeWhitespace: false });
        expect(link).toHaveAccessibleName(`${visibleText}. ${externalLabel}`);
      },
    );

    it.each([
      ['Events in May', 'Events', 'Events in May (opens in a new tab).'],
      ['Events (PDF)', 'Events (PDF)', 'Events (PDF, opens in a new tab).'],
      ['Events, opens in a new tab', 'Events', 'Events, opens in a new tab.'],
      ['Events. Opens in a new tab.', 'Events', 'Events. Opens in a new tab.'],
      ['Events [opens in a new tab]', 'Events', 'Events [opens in a new tab].'],
      ['Events “opens in a new tab”', 'Events', 'Events “opens in a new tab”.'],
      ['Events—opens in a new tab', 'Events', 'Events—opens in a new tab.'],
      ['Events: opens in a new tab…', 'Events', 'Events: opens in a new tab….'],
      ['Events «opens in a new tab»', 'Events', 'Events «opens in a new tab».'],
    ])('includes the new tab text once when the aria-label is "%s"', (ariaLabel, children, expected) => {
      const link = renderLink({ 'aria-label': ariaLabel, children, external: true, openInNewTab: true });
      expect(link).toHaveAccessibleName(`${expected} ${externalLabel}`);
    });

    it('includes the new tab text once when only the new tab label ends with a full stop', () => {
      const link = renderLink({
        'aria-label': 'Events. Opens in a new tab',
        external: true,
        openInNewTab: true,
        openInNewTabLabel: 'Opens in a new tab.',
      });
      expect(link).toHaveAccessibleName(`Events. Opens in a new tab. ${externalLabel}`);
    });

    it('includes the new tab text when the aria-label only has it as a part of another word', () => {
      const link = renderLink({
        'aria-label': 'View the new table',
        external: true,
        openInNewTab: true,
        openInNewTabLabel: 'new tab',
      });
      expect(link).toHaveAccessibleName(`View the new table (new tab). ${externalLabel}`);
    });

    it('includes the default new tab text once when the aria-label already has it', () => {
      const link = renderLink({
        'aria-label': 'Tapahtumat, avautuu uudessa välilehdessä',
        external: true,
        openInNewTab: true,
        openInNewTabLabel: undefined,
      });
      expect(link).toHaveAccessibleName(`Tapahtumat, avautuu uudessa välilehdessä. ${externalLabel}`);
    });

    it('has only the new tab and external texts when the content has no text', () => {
      const link = renderLink({ children: <svg aria-hidden="true" />, external: true, openInNewTab: true });
      expect(link).toHaveAccessibleName(`(${newTabLabel}). ${externalLabel}`);
    });

    it('does not have the new tab text when an external link does not open in a new tab', () => {
      expect(renderLink({ external: true })).toHaveAccessibleName(`Events. ${externalLabel}`);
    });

    it('comes from the content when the link only opens in a new tab', () => {
      const link = renderLink({ openInNewTab: true });
      expect(link).not.toHaveAttribute('aria-label');
      expect(link).toHaveAccessibleName('Events (opens in a new tab)');
    });

    it('is the given aria-label when the link only opens in a new tab', () => {
      const link = renderLink({ 'aria-label': 'Events in May', openInNewTab: true });
      expect(link).toHaveAttribute('aria-label', 'Events in May');
    });
  });
});
