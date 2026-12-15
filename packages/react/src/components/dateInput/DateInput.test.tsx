/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable max-classes-per-file */
import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { axe } from 'jest-axe';

import { DateInput } from './DateInput';

describe('<DateInput /> spec', () => {
  const RealDate = Date;
  const mockDate = (isoDate: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (global as any).Date = class extends RealDate {
      constructor(...theArgs: ConstructorParameters<typeof RealDate>) {
        super();
        if (theArgs.length) {
          return new RealDate(...theArgs);
        }
        return new RealDate(isoDate);
      }

      static now() {
        return new RealDate(isoDate).getTime();
      }
    };
  };

  beforeEach(() => {
    mockDate('2021-01-17T12:49:00');
  });

  afterEach(() => {
    global.Date = RealDate;
  });

  it('renders the component with default props', async () => {
    const { asFragment } = render(<DateInput id="date" />);
    await act(async () => {
      await userEvent.click(screen.getByLabelText('Choose date'));
    });
    expect(asFragment()).toMatchSnapshot();
  });

  it('renders the component with additional props', async () => {
    const { asFragment } = render(<DateInput id="date" label="Foo" disableConfirmation />);
    await act(async () => {
      await userEvent.click(screen.getByLabelText('Choose date'));
    });
    expect(asFragment()).toMatchSnapshot();
  });

  it('passes accessibility test', async () => {
    const { container } = render(<DateInput id="date" label="Foo" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('informs screen reader users when month is changed - English', async () => {
    const { rerender } = render(<DateInput id="date" label="Date" language="en" />);

    // Open the date picker
    await act(async () => {
      await userEvent.click(screen.getByLabelText('Choose date'));
    });

    // Wait for the date picker to be visible
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Click the next month button to change the month
    const nextMonthButton = screen.getByLabelText('Next month');
    await act(async () => {
      await userEvent.click(nextMonthButton);
    });

    // Wait for and check that a polite alert appears with the month and year in the correct language
    await waitFor(() => {
      const notification = screen.getByRole('alert');
      expect(notification).toHaveAttribute('aria-live', 'polite');
      expect(notification.textContent).toContain('February 2021');
    });

    // Clean up
    rerender(<div />);
  });

  it('informs screen reader users when month is changed - Finnish', async () => {
    const { rerender } = render(<DateInput id="date" label="Date" language="fi" />);

    // Open the date picker
    await act(async () => {
      await userEvent.click(screen.getByLabelText('Valitse päivämäärä'));
    });

    // Wait for the date picker to be visible
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Click the next month button to change the month
    const nextMonthButton = screen.getByLabelText('Seuraava kuukausi');
    await act(async () => {
      await userEvent.click(nextMonthButton);
    });

    // Wait for and check that a polite alert appears with the month and year in the correct language
    await waitFor(() => {
      const notification = screen.getByRole('alert');
      expect(notification).toHaveAttribute('aria-live', 'polite');
      expect(notification.textContent).toContain('helmikuu 2021');
    });

    // Clean up
    rerender(<div />);
  });

  it('informs screen reader users when month is changed - Swedish', async () => {
    const { rerender } = render(<DateInput id="date" label="Date" language="sv" />);

    // Open the date picker
    await act(async () => {
      await userEvent.click(screen.getByLabelText('Välj datum'));
    });

    // Wait for the date picker to be visible
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Click the next month button to change the month
    const nextMonthButton = screen.getByLabelText('Nästa månad');
    await act(async () => {
      await userEvent.click(nextMonthButton);
    });

    // Wait for and check that a polite alert appears with the month and year in the correct language
    await waitFor(() => {
      const notification = screen.getByRole('alert');
      expect(notification).toHaveAttribute('aria-live', 'polite');
      expect(notification.textContent).toContain('februari 2021');
    });

    // Clean up
    rerender(<div />);
  });

  it('prevents the default action when Enter is pressed in the input', () => {
    render(<DateInput id="date" label="Choose a date" />);
    const input = screen.getByRole('textbox');
    // fireEvent returns false when the event's default action was prevented
    expect(fireEvent.keyDown(input, { key: 'Enter' })).toBe(false);
    expect(fireEvent.keyDown(input, { key: 'a' })).toBe(true);
  });

  it('calls the given onKeyDown', () => {
    const onKeyDown = jest.fn();
    render(<DateInput id="date" label="Choose a date" onKeyDown={onKeyDown} />);
    const input = screen.getByRole('textbox');
    fireEvent.keyDown(input, { key: 'a' });
    expect(fireEvent.keyDown(input, { key: 'Enter' })).toBe(false);
    expect(onKeyDown).toHaveBeenCalledTimes(2);
    expect(onKeyDown.mock.calls.map(([e]) => e.key)).toEqual(['a', 'Enter']);
  });

  it.each([
    ['isComposing is true', { isComposing: true }],
    ['keyCode is 229', { keyCode: 229 }],
  ])('ignores Enter that confirms an IME composition (%s)', (_, eventInit) => {
    const onChange = jest.fn();
    render(<DateInput id="date" label="Choose a date" onChange={onChange} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: '1.1' } });
    expect(fireEvent.keyDown(input, { key: 'Enter', ...eventInit })).toBe(true);
    expect(onChange).not.toHaveBeenCalled();
    expect(fireEvent.keyDown(input, { key: 'Enter' })).toBe(false);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0]).toBe('1.1');
  });

  it('does not commit the value when the given onKeyDown prevents Enter', () => {
    const onChange = jest.fn();
    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault();
      }
    };
    render(<DateInput id="date" label="Choose a date" onChange={onChange} onKeyDown={onKeyDown} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: '1.1' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onChange).not.toHaveBeenCalled();
  });

  it.each([
    ['an invalid date', '32.1.2021', 'Invalid date or date format'],
    ['a date outside the allowed range', '1.1.2020', 'Date is outside the allowed range'],
  ])('removes the error when the field is cleared after %s', (_, value, errorText) => {
    render(<DateInput id="date" label="Choose a date" language="en" minDate={new Date(2021, 0, 1)} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value } });
    fireEvent.blur(input);
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(errorText)).toBeInTheDocument();

    fireEvent.change(input, { target: { value: '' } });
    fireEvent.blur(input);
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(screen.queryByText(errorText)).not.toBeInTheDocument();
  });

  it('describes the open button as opening a dialog', () => {
    render(<DateInput id="date" label="Date" />);
    const button = screen.getByLabelText('Choose date');
    expect(button).toHaveAttribute('aria-haspopup', 'dialog');
    expect(button).not.toHaveAttribute('aria-expanded');
    expect(button).not.toHaveAttribute('aria-controls');
  });

  it('renders the date picker as a modal dialog', async () => {
    render(<DateInput id="date" label="Date" />);
    await act(async () => {
      await userEvent.click(screen.getByLabelText('Choose date'));
    });
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
  });

  it('renders every day as a button and the days that cannot be chosen as disabled buttons', async () => {
    const { container } = render(<DateInput id="date" label="Date" minDate={new Date(2021, 0, 10)} />);
    await act(async () => {
      await userEvent.click(screen.getByLabelText('Choose date'));
    });
    const days = Array.from(container.querySelectorAll('[data-date]'));
    expect(days.length).toBeGreaterThan(0);
    days.forEach((day) => {
      expect(day.tagName).toBe('BUTTON');
      expect(day).toHaveAttribute('type', 'button');
      expect(day).not.toHaveAttribute('aria-disabled');
    });
    expect(container.querySelector('[data-date="2021-01-09"]')).toBeDisabled();
    expect(container.querySelector('[data-date="2021-01-10"]')).toBeEnabled();
  });

  it('moves focus to today when the date picker opens and no date is selected', async () => {
    const { container } = render(<DateInput id="date" label="Date" />);
    await act(async () => {
      await userEvent.click(screen.getByLabelText('Choose date'));
    });
    await waitFor(() => {
      expect(container.querySelector('[data-date="2021-01-17"]')).toHaveFocus();
    });
  });

  it('moves focus to the first date that can be chosen when the date picker opens and today cannot be chosen', async () => {
    const { container } = render(<DateInput id="date" label="Date" minDate={new Date(2021, 0, 20)} />);
    await act(async () => {
      await userEvent.click(screen.getByLabelText('Choose date'));
    });
    await waitFor(() => {
      expect(container.querySelector('[data-date="2021-01-20"]')).toHaveFocus();
    });
  });

  it('moves focus to the selected date when the date picker opens', async () => {
    const { container } = render(<DateInput id="date" label="Date" value="20.1.2021" onChange={() => null} />);
    await act(async () => {
      await userEvent.click(screen.getByLabelText('Choose date'));
    });
    await waitFor(() => {
      expect(container.querySelector('[data-date="2021-01-20"]')).toHaveFocus();
    });
  });

  it('closes the date picker and returns focus to the open button when Escape is pressed', async () => {
    const { container } = render(<DateInput id="date" label="Date" />);
    const openButton = screen.getByLabelText('Choose date');
    await act(async () => {
      await userEvent.click(openButton);
    });
    await waitFor(() => {
      expect(container.querySelector('[data-date="2021-01-17"]')).toHaveFocus();
    });
    await act(async () => {
      await userEvent.keyboard('{Escape}');
    });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(openButton).toHaveFocus();
  });

  it('returns focus to the open button, not to the clear button, when the date picker closes', async () => {
    const { container } = render(<DateInput id="date" label="Date" clearButton defaultValue="20.1.2021" />);
    const openButton = screen.getByLabelText('Choose date');
    const openAndWaitForFocus = async () => {
      await act(async () => {
        await userEvent.click(openButton);
      });
      await waitFor(() => {
        expect(container.querySelector('[data-date="2021-01-20"]')).toHaveFocus();
      });
    };

    await openAndWaitForFocus();
    await act(async () => {
      await userEvent.keyboard('{Escape}');
    });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(openButton).toHaveFocus();

    await openAndWaitForFocus();
    await act(async () => {
      await userEvent.click(screen.getByTestId('selectButton'));
    });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(openButton).toHaveFocus();
  });

  it('does not let Escape in the date picker reach the document, so a surrounding dialog stays open', async () => {
    const onDocumentKeyDown = jest.fn();
    document.addEventListener('keydown', onDocumentKeyDown);
    const { container } = render(<DateInput id="date" label="Date" />);
    await act(async () => {
      await userEvent.click(screen.getByLabelText('Choose date'));
    });
    await waitFor(() => {
      expect(container.querySelector('[data-date="2021-01-17"]')).toHaveFocus();
    });
    await act(async () => {
      await userEvent.keyboard('{Escape}');
    });
    document.removeEventListener('keydown', onDocumentKeyDown);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(onDocumentKeyDown).not.toHaveBeenCalled();
  });
});
