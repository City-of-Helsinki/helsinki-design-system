/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable max-classes-per-file */
import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { axe } from 'jest-axe';

import { DateInput } from './DateInput';

// Mock the Notification component to be able to test aria-live announcements
jest.mock('../notification', () => {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const mockReact = jest.requireActual('react');
  return {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Notification: (props: any) => {
      if (props.invisible && props.notificationAriaLabel) {
        return mockReact.createElement(
          'div',
          {
            'data-testid': 'notification',
            'aria-live': props['aria-live'] || 'polite',
            role: 'status',
          },
          props.notificationAriaLabel,
        );
      }
      return null;
    },
  };
});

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

    // Wait for and check that an aria-live notification appears with the correct language message and month/year
    await waitFor(() => {
      const notification = screen.getByTestId('notification');
      expect(notification).toBeInTheDocument();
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

    // Wait for and check that an aria-live notification appears with the correct language message and month/year
    await waitFor(() => {
      const notification = screen.getByTestId('notification');
      expect(notification).toBeInTheDocument();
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

    // Wait for and check that an aria-live notification appears with the correct language message and month/year
    await waitFor(() => {
      const notification = screen.getByTestId('notification');
      expect(notification).toBeInTheDocument();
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
});
