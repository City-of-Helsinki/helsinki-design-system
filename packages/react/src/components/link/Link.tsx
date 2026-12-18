import React from 'react';

import '../../styles/base.module.css';
import styles from './Link.module.scss';
import { IconLinkExternal } from '../../icons';
import classNames from '../../utils/classNames';
import { getPlainTextContent } from '../../utils/getPlainTextContent';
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
     * The aria-label for opening link in an external domain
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

// White space, ASCII punctuation and the Latin-1, general and CJK punctuation blocks of Unicode.
// \p{P} is not used, because it is not supported in the ES6 build target.
const wordSeparators = /[\s!-/:-@[-`{-~\u00a1-\u00bf\u2000-\u206f\u3000-\u303f]+/;

// The words are padded with spaces, so that only whole words match. Letter case and punctuation are ignored.
const normalizeWords = (text: string) => {
  const words = text.toLowerCase().split(wordSeparators);
  return ` ${words.filter(Boolean).join(' ')} `;
};

const includesWords = (text: string, words: string) => normalizeWords(text).includes(normalizeWords(words));

export const Link = ({
  // aria-label is picked from "...rest", because it is sometimes built from props
  // and "...rest"  would override the built one.
  'aria-label': ariaLabel,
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
  const childrenEndWithParenthesis = typeof children === 'string' && children.endsWith(')');

  const insertNewTabLabelInParentheses = (text: string) => `${text.slice(0, -1)}, ${newTabLabel})`;

  // The aria-label overrides the link content, so it must include the same new tab text that is visible in the link.
  const addNewTabLabel = (text: string) => {
    // An aria-label given by the user may already tell that the link opens in a new tab.
    if (ariaLabel && includesWords(ariaLabel, newTabLabel)) {
      return text;
    }
    if (childrenEndWithParenthesis && text.endsWith(')')) {
      return insertNewTabLabelInParentheses(text);
    }
    return [text, `(${newTabLabel})`].filter(Boolean).join(' ');
  };

  const composeAriaLabel = () => {
    const linkText = ariaLabel || getPlainTextContent(children);
    let childrenText = openInNewTab ? addNewTabLabel(linkText) : linkText;
    const externalText = external ? openInExternalDomainAriaLabel || 'Siirtyy toiseen sivustoon.' : '';

    if (childrenText && childrenText.slice(-1) !== '.') {
      childrenText = `${childrenText}.`;
    }

    return [childrenText, externalText].filter((text) => text).join(' ');
  };

  const renderChildren = () => {
    if (!openInNewTab) {
      return useButtonStyles ? <span className={styles.buttonLabel}>{children}</span> : children;
    }
    if (childrenEndWithParenthesis) {
      const modified = insertNewTabLabelInParentheses(children);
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

  const resolvedAriaLabel = external ? composeAriaLabel() : (ariaLabel ?? undefined);

  return (
    <a
      className={classNames(!useButtonStyles ? linkStyles : styles.button, className)}
      href={href}
      style={style}
      {...(openInNewTab && { target: '_blank', rel: 'noopener' })}
      {...(resolvedAriaLabel && { 'aria-label': resolvedAriaLabel })}
      ref={ref}
      {...rest}
    >
      {iconStart ? (
        <div style={{ display: 'contents' }} aria-hidden>
          {iconStart}
        </div>
      ) : null}
      {renderChildren()}
      {external || iconEnd ? (
        <div style={{ display: 'contents' }} aria-hidden>
          {external ? <IconLinkExternal /> : iconEnd}
        </div>
      ) : null}
    </a>
  );
};
