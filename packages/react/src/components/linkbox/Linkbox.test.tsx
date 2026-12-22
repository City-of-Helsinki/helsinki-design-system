import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';

import { Linkbox, LinkboxProps } from './Linkbox';
import { getCommonElementTestProps, getElementAttributesMisMatches } from '../../utils/testHelpers';

describe('<Linkbox /> spec', () => {
  const renderLinkbox = (props: Partial<LinkboxProps> = {}) =>
    render(<Linkbox href="https://hds.hel.fi" heading="Linkbox title" text="Linkbox text" {...props} />);

  it('renders the component', () => {
    const { asFragment } = renderLinkbox();
    expect(asFragment()).toMatchSnapshot();
  });

  it('should not have basic accessibility issues', async () => {
    const { container } = renderLinkbox({ imgProps: { src: 'image.png' } });
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('external linkbox that is opened in to a new tab should not have any basic accessibility issues', async () => {
    const { container, asFragment } = renderLinkbox({ external: true, openInNewTab: true });
    expect(asFragment()).toMatchSnapshot();
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('Native html props are passed to the element', async () => {
    const linkProps = getCommonElementTestProps<'a'>('a');
    // className goes to main element, not to <a> where other props go
    linkProps.className = undefined;
    linkProps.href = 'https://hds.hel.fi';
    const { getByTestId } = render(<Linkbox {...linkProps} href={linkProps.href} heading="Linkbox title" />);
    const element = getByTestId(linkProps['data-testid']);
    expect(getElementAttributesMisMatches(element, linkProps)).toHaveLength(0);
  });

  it('adds className to the root element', () => {
    const { container } = renderLinkbox({ className: 'custom' });
    expect(container.firstElementChild).toHaveClass('custom');
  });

  it('has the link inside the heading, named by the heading text', () => {
    renderLinkbox({ headingLevel: 3 });
    const heading = screen.getByRole('heading', { level: 3, name: 'Linkbox title' });
    const link = screen.getByRole('link', { name: 'Linkbox title' });
    expect(heading.tagName).toBe('H3');
    expect(heading).toContainElement(link);
    expect(link).toHaveAttribute('href', 'https://hds.hel.fi');
  });

  it('is not a landmark', () => {
    renderLinkbox();
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
  });

  it('has only one tab stop, which is the link', async () => {
    const user = userEvent.setup();
    renderLinkbox();
    await user.tab();
    expect(screen.getByRole('link')).toHaveFocus();
    await user.tab();
    expect(document.body).toHaveFocus();
  });

  it('calls onClick once per click', () => {
    const onClick = jest.fn((e) => e.preventDefault());
    renderLinkbox({ onClick });
    fireEvent.click(screen.getByRole('link'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders the image after the content, as decorative by default', () => {
    const { container } = renderLinkbox({ imgProps: { src: 'image.png', className: 'custom-image' } });
    const image = container.querySelector('img');
    expect(image).toHaveAttribute('alt', '');
    expect(image).toHaveClass('custom-image');
    expect(container.firstElementChild.lastElementChild).toBe(image);
  });

  it('uses the alt text of the image when it is given', () => {
    renderLinkbox({ imgProps: { src: 'image.png', alt: 'People at a concert' } });
    expect(screen.getByRole('img', { name: 'People at a concert' })).toBeInTheDocument();
  });

  it('tells that the link opens in a new tab in the visible text', () => {
    renderLinkbox({ openInNewTab: true, openInNewTabLabel: 'opens in a new tab' });
    const link = screen.getByRole('link', { name: 'Linkbox title (opens in a new tab)' });
    expect(link).toHaveTextContent('Linkbox title (opens in a new tab)');
    expect(link).toHaveAttribute('target', '_blank');
  });
});
