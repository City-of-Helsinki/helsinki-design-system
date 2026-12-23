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
    expect(getElementAttributesMisMatches(element, linkProps)).toHaveLength(0);
  });

  describe('accessible name', () => {
    const externalLabel = 'Opens a different website.';
    const renderLink = (props: Partial<LinkProps> = {}) => {
      const { getByRole } = render(
        <Link
          href="https://hds.hel.fi"
          openInNewTabLabel="opens in a new tab"
          openInExternalDomainAriaLabel={externalLabel}
          {...props}
        >
          {props.children ?? 'Events'}
        </Link>,
      );
      return getByRole('link');
    };

    it.each<[string, Partial<LinkProps>, string]>([
      ['a normal link', {}, 'Events'],
      ['a link that opens in a new tab', { openInNewTab: true }, 'Events (opens in a new tab)'],
      ['an external link', { external: true }, `Events ${externalLabel}`],
      [
        'an external link that opens in a new tab',
        { external: true, openInNewTab: true },
        `Events (opens in a new tab) ${externalLabel}`,
      ],
      [
        'an external link that opens in a new tab and has text in parentheses',
        { external: true, openInNewTab: true, children: 'Events (PDF)' },
        `Events (PDF, opens in a new tab) ${externalLabel}`,
      ],
      [
        'an external link that is styled as a button',
        { external: true, openInNewTab: true, useButtonStyles: true },
        `Events (opens in a new tab) ${externalLabel}`,
      ],
      ['an external link with several children', { external: true, children: ['Page ', 2] }, `Page 2 ${externalLabel}`],
    ])('of %s comes from the link text and the external icon', (_, props, expected) => {
      const link = renderLink(props);
      expect(link).not.toHaveAttribute('aria-label');
      expect(link).toHaveAccessibleName(expected);
    });

    it('has the default external text when openInExternalDomainAriaLabel is not set', () => {
      const link = renderLink({ external: true, openInExternalDomainAriaLabel: undefined });
      expect(link).toHaveAccessibleName('Events Siirtyy toiseen sivustoon.');
    });

    it('is the given aria-label also when the link is external', () => {
      const link = renderLink({ 'aria-label': 'Events in May', external: true, openInNewTab: true });
      expect(link).toHaveAccessibleName('Events in May');
    });

    it('does not include iconEnd', () => {
      const link = renderLink({ iconEnd: <svg role="img" aria-label="icon" /> });
      expect(link).toHaveAccessibleName('Events');
    });
  });
});
