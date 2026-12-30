import React, { cloneElement, useCallback, useEffect, useRef, useState } from 'react';

import '../../../../styles/base.module.css';
import styles from './HeaderLink.module.scss';
import { styleBoundClassNames } from '../../../../utils/classNames';
import { Link } from '../../../link';
import { HeaderLinkDropdown } from './headerLinkDropdown';
import { useHeaderContext, useSetHeaderContext } from '../../HeaderContext';
import { AllElementPropsWithoutRef, MergeAndOverrideProps } from '../../../../utils/elementTypings';

const classNames = styleBoundClassNames(styles);

export type NavigationLinkProps<ReactElement> = {
  /**
   * Indicator for active link. This is used in HeaderNavigationMenu.
   */
  active?: boolean;
  /**
   * Element or component to use instead of the default HDS Link.
   * @default Link
   * @example
   * ```ts
   * as={CustomLink}
   * ```
   */
  as?: ReactElement;
  /**
   * Additional class names to apply for the link element.
   */
  className?: string;
  /**
   * Aria-label for the dropdown button when the dropdown is open. Defaults to the link's label.
   * Usually not needed, because the open state is already told by aria-expanded.
   */
  closeDropdownAriaButtonLabel?: string;
  /**
   * Depth in nested dropdowns.
   * @internal
   */
  depth?: number;
  /**
   * Additional class name for the dropdown button.
   */
  dropdownButtonClassName?: string;
  /**
   * Additional class name for the dropdown element.
   */
  dropdownClassName?: string;
  /**
   * Additional class name for the dropdown items.
   */
  dropdownLinkClassName?: string;
  /**
   * Array of HeaderLink components to render in a dropdown. Can be used only inside navigation components.
   */
  dropdownLinks?: Array<React.ReactElement<Record<string, unknown>>>;
  /**
   * Hypertext Reference of the link.
   * @default #
   */
  href?: string;
  /**
   * Element index given by parent mapping.
   * @internal
   */
  index?: number;
  /**
   * Label for link.
   */
  label: string;
  /**
   * Callback fired when the dropdown button is clicked.
   */
  onDropdownButtonClick?: () => void;
  /**
   * Aria-label for the dropdown button when the dropdown is closed. Defaults to the link's label.
   * Usually not needed, because the open state is already told by aria-expanded.
   */
  openDropdownAriaButtonLabel?: string;
  /**
   * Which sub navigation index is open.
   * @internal
   */
  openSubNavIndex?: number;
  /**
   * Set which sub navigation index is open.
   * @internal
   */
  setOpenSubNavIndex?: (val: number) => void;
  /**
   * Additional class name for the NavigationLink wrapper element.
   */
  wrapperClassName?: string;
};

export type HeaderNavigationLinkProps<T extends React.ElementType = 'a'> = MergeAndOverrideProps<
  AllElementPropsWithoutRef<T>,
  NavigationLinkProps<T>
>;

export const HeaderLink = <T extends React.ElementType = 'a'>({
  active,
  as: LinkComponent = Link as unknown as T,
  className,
  wrapperClassName,
  dropdownClassName,
  dropdownLinks,
  dropdownLinkClassName,
  href = '#',
  index,
  label,
  openSubNavIndex,
  setOpenSubNavIndex,
  depth = 0,
  openDropdownAriaButtonLabel,
  closeDropdownAriaButtonLabel,
  dropdownButtonClassName,
  onDropdownButtonClick,
  ...rest
}: HeaderNavigationLinkProps<T>) => {
  const Item = React.isValidElement(LinkComponent) ? LinkComponent.type : LinkComponent;
  const { isSmallScreen } = useHeaderContext();
  const [isMainDropdownOpen, setMainDropdownOpen] = useState<boolean>(false);
  const { openMainNavIndex } = useHeaderContext();
  const { setOpenMainNavIndex } = useSetHeaderContext();
  const containerRef = useRef<HTMLSpanElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const isSubNavLink = openSubNavIndex !== undefined && setOpenSubNavIndex !== undefined;
  // The parent dropdown knows which of its nested dropdowns is open. Main navigation links keep their own state.
  const isDropdownOpen = isSubNavLink ? !isSmallScreen && openSubNavIndex === index : isMainDropdownOpen;

  // Tell the parent dropdown or the header context which dropdown is open
  const updateOpenIndex = (val: boolean) => {
    // If sub navigation props given, call them
    if (isSubNavLink && index !== undefined) {
      setOpenSubNavIndex(val ? index : -1);
    }
    // Otherwise it's safe to assume that this link is from main navigation and we can call context
    else {
      // eslint-disable-next-line no-lonely-if
      if (((val !== isDropdownOpen && openMainNavIndex === index) || val) && setOpenMainNavIndex) {
        // If closing dropdown, call context only if this is the open main nav dropdown. No need for checks if opening though.
        setOpenMainNavIndex(val ? index : -1);
      }
    }
  };

  // Handle dropdown open state by calling either internal state or context
  const handleDropdownOpen = (val: boolean) => {
    if (!isSmallScreen && !isSubNavLink) {
      setMainDropdownOpen(val);
    }
    if (onDropdownButtonClick) onDropdownButtonClick();
    updateOpenIndex(val);
  };

  const closeMainDropdown = () => setMainDropdownOpen(false);

  const closeDropdownAndUpdateOpenIndex = () => {
    closeMainDropdown();
    updateOpenIndex(false);
  };

  useEffect(() => {
    // If sub navigation index is not provided, we need to react to main nav context changes.
    if (!isSubNavLink) {
      // Since only one navigation link menu should be open, close this one if it's not the one that's open.
      if (openMainNavIndex !== index && isMainDropdownOpen) {
        closeMainDropdown();
      }
    }
  }, [openMainNavIndex]);

  // Close the main dropdown menu when clicked outside
  const handleOutsideClick = useCallback(
    (e: MouseEvent) => {
      if (isMainDropdownOpen && containerRef.current && !containerRef.current.contains(e.target as Node)) {
        closeMainDropdown();
      }
    },
    [isMainDropdownOpen],
  );

  /* Set event listener only when dropdown open */
  useEffect(() => {
    if (isMainDropdownOpen) document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, [isMainDropdownOpen]);

  // Close the main dropdown menu when keyboard focus leaves it. React's onBlur bubbles like the native focusout event.
  // Nested dropdowns stay open: closing one would move the items below it, even in the middle of a mouse click.
  const handleBlur = (event: React.FocusEvent<HTMLSpanElement>) => {
    const nextFocusedElement = event.relatedTarget;
    // relatedTarget is null when focus leaves the document (e.g. the browser window loses focus).
    // Keep the dropdown open then. Clicks outside are handled by handleOutsideClick.
    if (isMainDropdownOpen && nextFocusedElement && !event.currentTarget.contains(nextFocusedElement)) {
      closeDropdownAndUpdateOpenIndex();
    }
  };

  // Close dropdown menu when Escape is pressed. This is a React handler, not a native listener, so that
  // React handlers of the elements inside the dropdown run first and can cancel the event.
  const handleKeyDown = (event: React.KeyboardEvent<HTMLSpanElement>) => {
    // A nested dropdown or a dropdown link has already handled the event
    if (!isDropdownOpen || event.key !== 'Escape' || event.defaultPrevented) return;
    event.preventDefault();
    closeDropdownAndUpdateOpenIndex();
    dropdownButtonRef.current?.focus();
  };

  const navigationWrapperLinkClassName = classNames(
    { isSmallScreen },
    styles.navigationLinkWrapper,
    isSubNavLink && styles.dropdownItem,
    styles[`depth-${depth}`],
    wrapperClassName,
  );
  const navigationLinkClassName = classNames(styles.headerLink, styles[`depth-${depth}`], className, {
    active,
    isSmallScreen,
  });

  return (
    // The wrapper only handles events bubbling up from the link and the dropdown inside it. It is not interactive itself.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <span className={navigationWrapperLinkClassName} ref={containerRef} onBlur={handleBlur} onKeyDown={handleKeyDown}>
      <Item className={navigationLinkClassName} href={href} {...rest}>
        {label}
      </Item>
      {dropdownLinks && (
        <HeaderLinkDropdown
          open={isDropdownOpen}
          setOpen={handleDropdownOpen}
          index={index}
          label={label}
          depth={depth + 1}
          className={dropdownClassName}
          openDropdownAriaButtonLabel={openDropdownAriaButtonLabel}
          closeDropdownAriaButtonLabel={closeDropdownAriaButtonLabel}
          dropdownButtonClassName={dropdownButtonClassName}
          buttonRef={dropdownButtonRef}
        >
          {dropdownLinks.map((child, childIndex) => {
            return cloneElement(child as React.ReactElement<Record<string, unknown>>, {
              // The key must be stable. Otherwise links lose their state and focus on every render.
              key: child.key ?? childIndex,
              wrapperClassName,
              dropdownClassName,
              dropdownLinkClassName,
            });
          })}
        </HeaderLinkDropdown>
      )}
    </span>
  );
};
