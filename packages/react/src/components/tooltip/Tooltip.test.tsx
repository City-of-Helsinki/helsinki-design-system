import React from 'react';
import { render, fireEvent } from '@testing-library/react';

import { Tooltip } from './Tooltip';
import { getCommonElementTestProps, getElementAttributesMisMatches } from '../../utils/testHelpers';

describe('<TooltipNew /> spec', () => {
  it('renders the component', () => {
    const { asFragment } = render(
      <Tooltip
        small
        placement="auto"
        buttonLabel="Tooltip button"
        tooltipLabel="Tooltip label"
        className="className"
        buttonClassName="buttonClassName"
        tooltipClassName="tooltipClassName"
      >
        Tooltip content
      </Tooltip>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
  it('opens the tooltip when button is clicked', async () => {
    const { asFragment, getByRole, findByRole } = render(
      <Tooltip
        small
        placement="auto"
        buttonLabel="Tooltip button"
        tooltipLabel="Tooltip label"
        className="className"
        buttonClassName="buttonClassName"
        tooltipClassName="tooltipClassName"
      >
        Tooltip content
      </Tooltip>,
    );
    fireEvent.click(getByRole('button'));
    await findByRole('region', { name: 'Tooltip label' });
    expect(asFragment()).toMatchSnapshot();
  });
  it('native html props are passed to the element', async () => {
    const divProps = getCommonElementTestProps('div');
    const { getByTestId } = render(
      <Tooltip
        {...divProps}
        small
        placement="auto"
        buttonLabel="Tooltip button"
        tooltipLabel="Tooltip label"
        buttonClassName="buttonClassName"
        tooltipClassName="tooltipClassName"
      >
        Tooltip content
      </Tooltip>,
    );
    const element = getByTestId(divProps['data-testid']);
    expect(getElementAttributesMisMatches(element, divProps)).toHaveLength(0);
  });
  describe('closing on blur', () => {
    const renderOpenTooltip = (onBlur?: React.FocusEventHandler<HTMLDivElement>) => {
      const result = render(
        <>
          <Tooltip buttonLabel="Tooltip button" tooltipLabel="Tooltip label" onBlur={onBlur}>
            <a href="https://hel.fi">Link inside tooltip</a>
          </Tooltip>
          <button type="button">Outside button</button>
        </>,
      );
      const tooltipButton = result.getByRole('button', { name: 'Tooltip button' });
      fireEvent.click(tooltipButton);
      return { ...result, tooltipButton };
    };
    const isTooltipOpen = (queryByRole: ReturnType<typeof render>['queryByRole']) =>
      queryByRole('region', { name: 'Tooltip label' }) !== null;

    it('stays open when focus moves to the document', () => {
      const { tooltipButton, queryByRole } = renderOpenTooltip();
      fireEvent.blur(tooltipButton, { relatedTarget: null });
      expect(isTooltipOpen(queryByRole)).toBe(true);
    });
    it('stays open when focus moves into the tooltip content', () => {
      const { tooltipButton, getByRole, queryByRole } = renderOpenTooltip();
      fireEvent.blur(tooltipButton, { relatedTarget: getByRole('link', { name: 'Link inside tooltip' }) });
      expect(isTooltipOpen(queryByRole)).toBe(true);
    });
    it('closes when focus moves outside the tooltip', () => {
      const { tooltipButton, getByRole, queryByRole } = renderOpenTooltip();
      fireEvent.blur(tooltipButton, { relatedTarget: getByRole('button', { name: 'Outside button' }) });
      expect(isTooltipOpen(queryByRole)).toBe(false);
    });
    it('closes when focus moves from the tooltip content to outside', () => {
      const { tooltipButton, getByRole, queryByRole } = renderOpenTooltip();
      const link = getByRole('link', { name: 'Link inside tooltip' });
      fireEvent.blur(tooltipButton, { relatedTarget: link });
      fireEvent.blur(link, { relatedTarget: getByRole('button', { name: 'Outside button' }) });
      expect(isTooltipOpen(queryByRole)).toBe(false);
    });
    it('calls the onBlur prop', () => {
      const onBlur = jest.fn();
      const { tooltipButton } = renderOpenTooltip(onBlur);
      fireEvent.blur(tooltipButton, { relatedTarget: null });
      expect(onBlur).toHaveBeenCalledTimes(1);
    });
  });
});
