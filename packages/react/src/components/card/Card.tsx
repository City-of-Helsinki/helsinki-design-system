import React from 'react';

import '../../styles/base.module.css';
import styles from './Card.module.scss';
import classNames from '../../utils/classNames';
import { useTheme } from '../../hooks/useTheme';
import { AllElementPropsWithoutRef } from '../../utils/elementTypings';

export interface CardCustomTheme {
  '--background-color'?: string;
  '--border-color'?: string;
  '--border-width'?: string;
  '--color'?: string;
  '--padding-horizontal'?: string;
  '--padding-vertical'?: string;
}

export type CardProps = AllElementPropsWithoutRef<'div'> & {
  /**
   * Boolean indicating whether Card will have box shadow or not.
   */
  boxShadow?: boolean;
  /**
   * If `true` border will be drawn around the card.
   */
  border?: boolean;
  /**
   * Heading text. Give the card a heading when it is a section of content of its own.
   */
  heading?: string;
  /**
   * Heading level of the card heading. Does not affect the size of the heading.
   * @default 2
   */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  /**
   * Body text.
   */
  text?: string;
  /**
   * Additional class names to apply to the card.
   */
  className?: string;
  /**
   * Custom theme styles
   */
  theme?: CardCustomTheme;
  /**
   * Additional children to render inside the card.
   */
  children?: React.ReactNode;
};

export const Card = ({
  border,
  heading,
  headingLevel = 2,
  boxShadow = false,
  text,
  className,
  theme,
  children,
  ...divProps
}: CardProps) => {
  // custom theme
  const customThemeClass = useTheme<CardCustomTheme>(styles.card, theme);

  const hasBody = !!heading || !!text;
  const HeadingTag = `h${headingLevel}` as const;
  return (
    <div
      className={classNames(
        styles.card,
        border && styles.border,
        boxShadow && styles.boxShadow,
        customThemeClass,
        className,
      )}
      {...divProps}
    >
      {hasBody && (
        <div className={styles.body}>
          {heading && <HeadingTag className={classNames('heading-m', styles.heading)}>{heading}</HeadingTag>}
          {text && <div className={styles.text}>{text}</div>}
        </div>
      )}
      {children}
    </div>
  );
};
