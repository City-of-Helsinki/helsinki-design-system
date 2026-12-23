import React from 'react';
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';

import { Fieldset } from './Fieldset';
import { getCommonElementTestProps, getElementAttributesMisMatches } from '../../utils/testHelpers';

describe('<Fieldset /> spec', () => {
  it('renders the component', () => {
    const { asFragment } = render(<Fieldset heading="Test fieldset" />);
    expect(asFragment()).toMatchSnapshot();
  });
  it('should not have basic accessibility issues', async () => {
    const { container } = render(<Fieldset heading="Test fieldset" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
  it('Native html props are passed to the element', async () => {
    const fieldsetProps = getCommonElementTestProps<'fieldset'>('fieldset');
    const { getByTestId } = render(<Fieldset {...fieldsetProps} heading="Test fieldset" />);
    const element = getByTestId(fieldsetProps['data-testid']);
    expect(getElementAttributesMisMatches(element, fieldsetProps)).toHaveLength(0);
  });
  it('describes the fieldset with the helper text', () => {
    const { getByRole } = render(<Fieldset heading="Test fieldset" helperText="Assistive text" />);
    expect(getByRole('group', { name: 'Test fieldset' })).toHaveAccessibleDescription('Assistive text');
  });
  it('uses the id prop for the helper text id and keeps a custom aria-describedby', () => {
    const { getByRole } = render(
      <>
        <span id="custom-description">Custom</span>
        <Fieldset
          id="fieldset"
          heading="Test fieldset"
          aria-describedby="custom-description"
          helperText="Assistive text"
        />
      </>,
    );
    const group = getByRole('group', { name: 'Test fieldset' });
    expect(group).toHaveAttribute('id', 'fieldset');
    expect(group).toHaveAttribute('aria-describedby', 'custom-description fieldset-helper');
    expect(group).toHaveAccessibleDescription('Custom Assistive text');
  });
  it('does not set aria-describedby without a helper text', () => {
    const { getByRole } = render(<Fieldset heading="Test fieldset" />);
    expect(getByRole('group', { name: 'Test fieldset' })).not.toHaveAttribute('aria-describedby');
  });
});
