import React from 'react';

import '../../styles/base.module.css';
import styles from './Link.module.scss';
import { IconLinkExternal } from '../../icons';
import classNames from '../../utils/classNames';
import { AllElementPropsWithRef, MergeAndOverrideProps } from '../../utils/elementTypings';

export enum LinkSize {
  Small = 'small',
  Medium = 'medium',
  Large = 'large',
}

export type LinkProps = MergeAndOverrideProps<
  AllElementPropsWithRef<'a'>,
  {
    /**
     * Link content
     */
    children: React.ReactNode;
    /**
     * Boolean indicating whether visited styles of the link are applied
     */
    disableVisitedStyles?: boolean;
    /**
     * Boolean indicating whether the link will lead user to external domain.
     */
    external?: boolean;
    /**
     * Hypertext Reference of the link.
     */
    href: string;
    /**
     * Element placed on the start side of the link text
     */
    iconStart?: React.ReactNode;
    /**
     * Element placed on the end side of the link text
     */
    iconEnd?: React.ReactNode;
    /**
     * Boolean indicating whether the link will open in new tab or not.
     */
    openInNewTab?: boolean;
    /**
     * Visible label appended when the link opens in a new tab (default: '(avautuu uudessa välilehdessä)').
     */
    openInNewTabLabel?: string;
    /**
     * The aria-label of the external link icon. Screen readers read it after the link text (default: 'Siirtyy toiseen sivustoon.').
     */
    openInExternalDomainAriaLabel?: string;
    /**
     * Size of the link
     */
    size?: LinkSize;
    /**
     * Additional styles
     */
    style?: React.CSSProperties;
    /**
     * Style the link as a button
     */
    useButtonStyles?: boolean;
  }
>;

export const Link = ({
  children,
  className,
  disableVisitedStyles = false,
  external = false,
  href,
  iconStart,
  iconEnd,
  openInNewTab = false,
  openInExternalDomainAriaLabel,
  openInNewTabLabel,
  style = {},
  size,
  useButtonStyles = false,
  ref,
  ...rest
}: LinkProps) => {
  const newTabLabel = openInNewTabLabel ?? 'avautuu uudessa välilehdessä';

  const renderChildren = () => {
    if (!openInNewTab) {
      return useButtonStyles ? <span className={styles.buttonLabel}>{children}</span> : children;
    }
    if (typeof children === 'string' && children.endsWith(')')) {
      const lastParen = children.lastIndexOf(')');
      const modified = `${children.slice(0, lastParen)}, ${newTabLabel}${children.slice(lastParen)}`;
      return useButtonStyles ? <span className={styles.buttonLabel}>{modified}</span> : modified;
    }
    const newTabFragment = <span style={{ whiteSpace: 'pre' }}> {`(${newTabLabel})`}</span>;
    return useButtonStyles ? (
      <span className={styles.buttonLabel}>
        {children}
        {newTabFragment}
      </span>
    ) : (
      <>
        {children}
        {newTabFragment}
      </>
    );
  };

  const linkStyles = classNames(
    styles.link,
    size ? styles[`link-${size}`] : '',
    disableVisitedStyles ? styles.disableVisitedStyles : '',
    iconStart ? styles.hasIconStart : '',
    iconEnd || external ? styles.hasIconEnd : '',
  );

  return (
    <a
      className={classNames(!useButtonStyles ? linkStyles : styles.button, className)}
      href={href}
      style={style}
      {...(openInNewTab && { target: '_blank', rel: 'noopener' })}
      ref={ref}
      {...rest}
    >
      {iconStart ? (
        <div style={{ display: 'contents' }} aria-hidden>
          {iconStart}
        </div>
      ) : null}
      {renderChildren()}
      {external ? (
        <div style={{ display: 'contents' }}>
          <IconLinkExternal
            aria-hidden={false}
            aria-label={openInExternalDomainAriaLabel || 'Siirtyy toiseen sivustoon.'}
          />
        </div>
      ) : null}
      {!external && iconEnd ? (
        <div style={{ display: 'contents' }} aria-hidden>
          {iconEnd}
        </div>
      ) : null}
    </a>
  );
};
