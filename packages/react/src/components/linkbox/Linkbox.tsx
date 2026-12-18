import React from 'react';

import '../../styles/base.module.css';
import styles from './Linkbox.module.scss';
import classNames from '../../utils/classNames';
import { Link } from '../link';

export enum LinkboxSize {
  Small = 'small',
  Medium = 'medium',
  Large = 'large',
}

export type LinkboxProps = {
  /**
   * Boolean indicating whether the Linkbox contains a border or not.
   * @default false
   */
  border?: boolean;
  /**
   * Additional content of the linkbox, shown after the text. Must not contain interactive elements, such as links or buttons.
   */
  children?: React.ReactNode;
  /**
   * Additional class names to apply to the root element of the linkbox.
   */
  className?: string;
  /**
   * Boolean indicating for external link that takes user to an entirely new web site.
   * @default false
   */
  external?: boolean;
  /**
   * Heading of the linkbox. It is also the text of the link, so it must describe where the link goes.
   */
  heading: string;
  /**
   * Heading level of the linkbox heading. Does not affect the size of the heading.
   * @default 2
   */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  /**
   * Hypertext reference of the link.
   */
  href: string;
  /**
   * The props passed to the linkbox image. The image is decorative (`alt=""`), unless `alt` is given.
   */
  imgProps?: React.ComponentPropsWithoutRef<'img'>;
  /**
   * Boolean for the variant with no background color. Changes paddings also.
   * @default false
   */
  noBackground?: boolean;
  /**
   * Text telling screen reader users that the link opens an external site. Used when the external prop is true.
   */
  openInExternalDomainAriaLabel?: string;
  /**
   * Boolean indicating whether the link will open in new tab or not.
   * @default false
   */
  openInNewTab?: boolean;
  /**
   * Visible text added to the heading when the link opens in a new tab.
   * @default 'avautuu uudessa välilehdessä'
   */
  openInNewTabLabel?: string;
  /**
   * Size variant for the linkbox. Affects texts and paddings.
   * @default LinkboxSize.Medium
   */
  size?: LinkboxSize;
  /**
   * Optional text of the linkbox.
   */
  text?: string;
} & Omit<React.ComponentPropsWithoutRef<'a'>, 'children' | 'className' | 'href' | 'tabIndex'>;

const headingSizeStyles = {
  [LinkboxSize.Small]: styles.headingSmall,
  [LinkboxSize.Medium]: styles.headingMedium,
  [LinkboxSize.Large]: styles.headingLarge,
};

export const Linkbox = ({
  border = false,
  children,
  className,
  external = false,
  heading,
  headingLevel = 2,
  href,
  imgProps,
  noBackground = false,
  openInExternalDomainAriaLabel,
  openInNewTab = false,
  openInNewTabLabel,
  size = LinkboxSize.Medium,
  text,
  ...rest
}: LinkboxProps) => {
  const HeadingTag = `h${headingLevel}` as const;

  return (
    <div
      className={classNames(
        styles.linkbox,
        size === LinkboxSize.Large && styles.large,
        border && styles.border,
        noBackground && styles.noBackground,
        className,
      )}
    >
      <div className={styles.content}>
        <HeadingTag className={classNames(styles.heading, headingSizeStyles[size])}>
          <Link
            {...rest}
            className={styles.link}
            disableVisitedStyles
            external={external}
            href={href}
            openInExternalDomainAriaLabel={openInExternalDomainAriaLabel}
            openInNewTab={openInNewTab}
            openInNewTabLabel={openInNewTabLabel}
          >
            {heading}
          </Link>
        </HeadingTag>
        {text && <p className={styles.text}>{text}</p>}
        {children}
      </div>
      {/* The image is after the heading, so that screen reader users moving by headings do not miss it. CSS shows it first. */}
      {imgProps && (
        <img {...imgProps} className={classNames(styles.image, imgProps.className)} alt={imgProps.alt ?? ''} />
      )}
    </div>
  );
};
