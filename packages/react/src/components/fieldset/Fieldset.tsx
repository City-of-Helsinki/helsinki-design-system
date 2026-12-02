import React, { ReactElement, useId } from 'react';

import '../../styles/base.module.css';
import styles from './Fieldset.module.scss';
import classNames from '../../utils/classNames';
import { Tooltip, TooltipProps } from '../tooltip';
import { AllElementPropsWithoutRef } from '../../utils/elementTypings';
import composeAriaDescribedBy from '../../utils/composeAriaDescribedBy';

export type FieldsetProps = AllElementPropsWithoutRef<'fieldset'> & {
  /**
   * Heading text inside legend element
   */
  heading: string;
  /**
   * If `true` border will be drawn around the fieldset.
   */
  border?: boolean;
  /**
   * Additional class names to apply to the card.
   */
  className?: string;
  /*
   * The helper text content that will be shown below the radiobutton
   */
  helperText?: string;
  /**
   * Tooltip
   */
  tooltip?: ReactElement<TooltipProps, typeof Tooltip>;
};

export const Fieldset = ({
  heading,
  border,
  className,
  helperText,
  tooltip,
  children,
  id,
  'aria-describedby': customAriaDescribedBy,
  ...fieldSetProps
}: FieldsetProps) => {
  const generatedId = useId();
  const fieldsetId = id || `hds-fieldset-${generatedId}`;
  // Link the helper text so screen readers read it when the user enters the fieldset.
  const ariaDescribedBy =
    [customAriaDescribedBy, composeAriaDescribedBy(fieldsetId, helperText, undefined, undefined, undefined)]
      .filter(Boolean)
      .join(' ') || undefined;

  return (
    <fieldset
      className={classNames(styles.fieldset, border && styles.border, className)}
      id={id}
      aria-describedby={ariaDescribedBy}
      {...fieldSetProps}
    >
      <legend className={tooltip ? styles.legendWithTooltip : styles.legend}>
        {heading}
        {tooltip && <Tooltip {...tooltip.props} buttonClassName={styles.tooltipButton} />}
      </legend>
      {children}
      {helperText && (
        <div className={styles.helperText} id={`${fieldsetId}-helper`}>
          {helperText}
        </div>
      )}
    </fieldset>
  );
};
