import React from 'react';
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';

import { Card } from './Card';
import { getCommonElementTestProps, getElementAttributesMisMatches } from '../../utils/testHelpers';

describe('<Card /> spec', () => {
  it('renders the component', () => {
    const { asFragment } = render(<Card />);
    expect(asFragment()).toMatchSnapshot();
  });
  it('should not have basic accessibility issues', async () => {
    const { container } = render(<Card />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
  it('renders with additional props and children', () => {
    const { asFragment } = render(
      <Card border heading="Foo" text="Bar">
        Baz
      </Card>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
  it('Native html props are passed to the element', async () => {
    const divProps = getCommonElementTestProps('div');
    const { getByTestId } = render(
      <Card border heading="Foo" text="Bar" {...divProps}>
        Baz
      </Card>,
    );
    const element = getByTestId(divProps['data-testid']);
    expect(getElementAttributesMisMatches(element, divProps)).toHaveLength(0);
  });
  it('accepts a custom theme without padding values', () => {
    const { container } = render(<Card heading="Foo" theme={{ '--background-color': 'red' }} />);
    expect((container.firstChild as HTMLElement).className).toMatch(/custom-theme-/);
  });
  it('is not a landmark', () => {
    const { queryByRole } = render(<Card heading="Foo" text="Bar" />);
    expect(queryByRole('region')).toBeNull();
  });
  it('renders the heading as a level 2 heading by default', () => {
    const { getByRole } = render(<Card heading="Foo" />);
    expect(getByRole('heading', { level: 2, name: 'Foo' }).tagName).toBe('H2');
  });
  it('renders the heading at the level given in headingLevel', () => {
    const { getByRole } = render(<Card heading="Foo" headingLevel={4} />);
    expect(getByRole('heading', { level: 4, name: 'Foo' }).tagName).toBe('H4');
  });
  it('passes a role and a name given by the user to the element', () => {
    const { getByRole } = render(<Card role="region" aria-label="Foo" />);
    expect(getByRole('region', { name: 'Foo' })).toBeInTheDocument();
  });
  it('should not have basic accessibility issues with a heading, text and children', async () => {
    const { container } = render(
      <Card heading="Foo" text="Bar">
        Baz
      </Card>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
