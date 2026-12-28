import React, { cloneElement, isValidElement, useRef, useState } from 'react';

import '../../../../../styles/base.module.css';
import styles from './HeaderLinkDropdown.module.scss';
import { IconAngleDown } from '../../../../../icons';
import { useHeaderContext } from '../../../HeaderContext';
import classNames from '../../../../../utils/classNames';
import { getChildElementsEvenIfContainersInbetween } from '../../../../../utils/getChildren';
import useIsomorphicLayoutEffect from '../../../../../hooks/useIsomorphicLayoutEffect';

export type NavigationLinkDropdownProps = React.PropsWithChildren<{
  /**
   * Ref for the dropdown toggle button.
   * @internal
   */
  buttonRef?: React.Ref<HTMLButtonElement>;
  /**
   * Additional class names.
   */
  className?: string;
  /**
   * Aria-label for the dropdown button to describe closing the dropdown.
   */
  closeDropdownAriaButtonLabel?: string;
  /**
   * Additional class names for the dropdown button.
   */
  dropdownButtonClassName?: string;
  /**
   * Element index given by parent mapping.
   * @internal
   */
  index?: number;
  /**
   * Is dropdown open.
   */
  open: boolean;
  /**
   * Aria-label for the dropdown button to describe opening the dropdown.
   */
  openDropdownAriaButtonLabel?: string;
  /**
   * Function that is called when open value is changed.
   */
  setOpen: (isOpen: boolean) => void;
  /**
   * Depth in nested dropdowns.
   * @internal
   */
  depth: number;
}>;

type DropdownLinkProps = { active?: boolean; dropdownLinks?: React.ReactNode[] };

const hasActiveDropdownLink = (link: React.ReactNode): boolean => {
  if (!isValidElement<DropdownLinkProps>(link)) return false;
  return getChildElementsEvenIfContainersInbetween(link.props.dropdownLinks).some(
    (child) => (isValidElement<DropdownLinkProps>(child) && !!child.props.active) || hasActiveDropdownLink(child),
  );
};

export const HeaderLinkDropdown = ({
  children,
  className,
  index,
  open,
  setOpen,
  depth = 0,
  closeDropdownAriaButtonLabel,
  openDropdownAriaButtonLabel,
  dropdownButtonClassName,
  buttonRef,
}: NavigationLinkDropdownProps) => {
  // State for which nested dropdown link is open
  const { isSmallScreen } = useHeaderContext();
  const [openSubNavIndex, setOpenSubNavIndex] = useState<number>(-1);
  const [dropdownPosition, setDropdownPosition] = useState<{ left?: number; right?: number }>({ left: 0 });

  const ref = useRef<HTMLUListElement>(null);

  const childElements = getChildElementsEvenIfContainersInbetween(children);

  const chevronClassName = open ? classNames(styles.chevron, styles.chevronOpen) : styles.chevron;
  const isFirstLevelDropdown = depth === 1;
  const depthClassName = styles[`depth-${depth - 1}`];
  // The first level opens on top of the page. Deeper levels expand inside it.
  const menuClassName = isFirstLevelDropdown ? styles.dropdownMenu : styles.nestedDropdownMenu;

  const handleMenuButtonClick = (e) => {
    e.preventDefault();
    if (!open) {
      // Show the current page right away, if it is in one of the nested dropdowns
      setOpenSubNavIndex(childElements.findIndex(hasActiveDropdownLink));
    }
    setOpen(!open);
  };

  const defaultOpenDropdownAriaLabel = 'Avaa alasvetovalikko.';
  const defaultCloseDropdownAriaLabel = 'Sulje alasvetovalikko.';
  const getDefaultButtonAriaLabel = () => {
    if (open) return closeDropdownAriaButtonLabel || defaultCloseDropdownAriaLabel;
    return openDropdownAriaButtonLabel || defaultOpenDropdownAriaLabel;
  };

  useIsomorphicLayoutEffect(() => {
    const setPosition = (current: HTMLUListElement) => {
      if (current != null) {
        const { right, width } = current.getBoundingClientRect();

        if (window.innerWidth <= right) {
          setDropdownPosition({ right: 0 });
        } else if (window.innerWidth - right > width) {
          setDropdownPosition({ left: 0 });
        }
      }
    };
    const handleResize = () => setPosition(ref.current);

    if (isFirstLevelDropdown) {
      setPosition(ref.current);

      if (open) {
        window.addEventListener('resize', handleResize);
      }
    }

    return () => {
      window.removeEventListener('resize', handleResize);

      setDropdownPosition({ left: 0 });
    };
  }, [ref.current, open, isFirstLevelDropdown]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={classNames(
          styles.button,
          open && styles.buttonOpen,
          { isSmallScreen },
          depthClassName,
          dropdownButtonClassName,
        )}
        onClick={handleMenuButtonClick}
        data-testid={`dropdown-button-${index}`}
        aria-label={getDefaultButtonAriaLabel()}
        aria-expanded={open}
      >
        <IconAngleDown className={chevronClassName} />
      </button>
      <ul
        style={isFirstLevelDropdown ? dropdownPosition : {}}
        className={classNames(menuClassName, { isSmallScreen }, className)}
        {...(!open && { style: { display: 'none' } })}
        data-testid={`dropdown-menu-${index}`}
        ref={ref}
      >
        {childElements.map((child, childIndex) => {
          return (
            // eslint-disable-next-line react/no-array-index-key
            <li key={`link-dropdown-${index}-${childIndex}`}>
              {isValidElement(child)
                ? cloneElement(child as React.ReactElement<Record<string, unknown>>, {
                    index: childIndex,
                    openSubNavIndex,
                    setOpenSubNavIndex,
                    depth,
                    className: (child.props as { active?: boolean }).active
                      ? classNames(styles.dropdownLink, styles.activeLink)
                      : styles.dropdownLink,
                    dropdownButtonClassName,
                  })
                : child}
            </li>
          );
        })}
      </ul>
    </>
  );
};
HeaderLinkDropdown.componentName = 'HDSNavigationLinkDropdown';
