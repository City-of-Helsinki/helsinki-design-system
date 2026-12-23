import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { animated, useSpring } from '@react-spring/web';
import { VisuallyHidden } from '@react-aria/visually-hidden';

import '../../styles/base.module.css';
import styles from './Notification.module.scss';
import classNames from '../../utils/classNames';
import { IconInfoCircleFill, IconErrorFill, IconAlertCircleFill, IconCheckCircleFill, IconCross } from '../../icons';
import { AllElementPropsWithRef } from '../../utils/elementTypings';
import { getPlainTextContent } from '../../utils/getPlainTextContent';
import { Link, LinkSize } from '../link/Link';

export type NotificationType = 'info' | 'error' | 'alert' | 'success';

export enum NotificationSize {
  Small = 'small',
  Medium = 'medium',
  Large = 'large',
}

export type NotificationPosition =
  'inline' | 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';

type CommonProps = React.PropsWithChildren<
  Omit<AllElementPropsWithRef<'section'>, 'ref'> & {
    /**
     * The `ref` is forwarded to the inner content div element.
     */
    ref?: React.Ref<HTMLDivElement>;
    /**
     * Whether the notification should be closed automatically after a certain time
     * @default false
     */
    autoClose?: boolean;
    /**
     * The duration before the notification is automatically closed in milliseconds. Used together with the `autoClose` prop.
     * If `autoClose` is `true` and `autoCloseDuration` is not set, the duration is calculated based on the content length with a minimum of 4000ms.
     */
    autoCloseDuration?: number;
    /**
     * Boolean indication whether notification has box shadow or not.
     */
    boxShadow?: boolean;
    /**
     * Additional class names to apply to the notification
     */
    className?: string;
    /**
     * Duration of the close fade-out animation
     * @default 85
     */
    closeAnimationDuration?: number;
    /**
     * Displays a progress bar on top of the notification when `true`
     * @default true
     */
    displayAutoCloseProgress?: boolean;
    /**
     * Determines whether the notification should be visually hidden. Useful when notification should only be "seen" by screen readers.
     * @default false
     */
    invisible?: boolean;
    /**
     * The label of the notification.
     * Note: Labels are not displayed visually for small notifications, but they are still accessible to assistive technology. This could be used to help screen reader users to better understand the context of the notification.
     */
    label?: string | React.ReactNode;
    /**
     * Link element to be displayed in the notification. If not provided, the link will not be displayed.
     */
    link?: typeof Link | React.ReactNode;
    /**
     * The aria-label of the notification region
     * @default "Notification"
     */
    notificationAriaLabel?: string;
    /**
     * Callback fired when the notification is closed
     */
    onClose?: () => void;
    /**
     * Override or extend the styles applied to the component
     */
    style?: React.CSSProperties;
    /**
     * The type of the notification
     * @default 'info'
     */
    type?: NotificationType;
    /**
     * The aria-level of the heading element
     * @default 2
     */
    headingLevel?: number;
    /**
     * Automatically focus the label of the notification after it is rendered.
     * Useful when using Notification as an error summary: move focus to the error list after form submission.
     * @default false
     */
    autofocus?: boolean;
  }
>;

type PositionAndSize =
  | { position?: 'inline'; size?: NotificationSize }
  | {
      /**
       * The position of the notification
       */
      position?: NotificationPosition;
      /**
       * The size of the notification
       */
      size?: Exclude<NotificationSize, NotificationSize.Large>;
    };

type Dismissible =
  | { dismissible?: false; closeButtonLabelText?: string }
  | {
      /**
       * Whether the notification can be closed
       * @default false
       */
      dismissible?: boolean;
      /**
       * The aria-label and title for the close button
       */
      closeButtonLabelText: string;
    };

export type NotificationProps = CommonProps & PositionAndSize & Dismissible;

// Icon mapping for notification types
const icons = {
  info: IconInfoCircleFill,
  success: IconCheckCircleFill,
  error: IconErrorFill,
  alert: IconAlertCircleFill,
};

/**
 * Returns the properties for the "open" transition
 * @param position
 */
const getOpenTransition = (position: NotificationPosition) => {
  const centerPositioned = position.includes('center');
  const animateFromTop = position.includes('top');

  return {
    from: {
      transform: `translate3d(${centerPositioned ? '-50%' : '0'}, ${animateFromTop ? '-' : ''}32px, 0)`,
      opacity: 0.66,
    },
    to: {
      transform: `translate3d(${centerPositioned ? '-50%' : '0'}, 0, 0)`,
      opacity: 1,
    },
    config: {
      friction: 30,
      tension: 300,
    },
  };
};

/**
 * Returns the properties for the "close" transition
 * @param duration
 */
const getCloseTransition = (duration: number) => ({
  from: { opacity: 1 },
  to: { opacity: 0 },
  config: { duration },
});

/**
 * Returns the properties for the "auto close" transition
 * @param duration
 */
const getAutoCloseTransition = (duration: number) => ({
  from: { transform: 'translate3d(0%, 0, 0)' },
  to: { transform: 'translate3d(-100%, 0, 0)' },
  config: {
    duration,
  },
});

/**
 * Conditionally hides the children visually, but leaves them accessible to assistive technology
 * @param visuallyHidden  Determines whether the children should be invisible
 * @param children
 * @constructor
 */
const ConditionalVisuallyHidden = ({ visuallyHidden, children }) =>
  visuallyHidden ? <VisuallyHidden>{children}</VisuallyHidden> : children;

export const Notification = ({
  autoClose = false,
  autoCloseDuration,
  autofocus = false,
  boxShadow = false,
  children,
  className = '',
  closeAnimationDuration = 85,
  closeButtonLabelText,
  dismissible = false,
  displayAutoCloseProgress = true,
  invisible = false,
  label,
  notificationAriaLabel = 'Notification',
  position = 'inline',
  onClose = () => null,
  size = NotificationSize.Medium,
  style,
  type = 'info',
  headingLevel = 2,
  link = undefined,
  ref,
  'aria-live': ariaLive,
  ...rest
}: NotificationProps) => {
  const isToast: boolean = position !== 'inline';
  // Toast or invisible notifications are announced with an alert on the content
  const hasContentAlert: boolean = isToast || invisible;
  // only allow size 'large' for inline notifications
  if (isToast && size === NotificationSize.Large) {
    // eslint-disable-next-line no-console
    console.warn(`Size '${size}' is only allowed for inline positioned notifications`);
    // eslint-disable-next-line no-param-reassign
    size = NotificationSize.Medium;
  }
  // don't allow autoClose for inline notifications
  if (!isToast && autoClose) {
    // eslint-disable-next-line no-console
    console.warn(`The 'autoClose' property is not allowed for inline positioned notifications`);
    // eslint-disable-next-line no-param-reassign
    autoClose = false;
  }

  // internal state used for transitions
  const [open, setOpen] = useState(true);

  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autofocus && labelRef.current) {
      labelRef.current.focus();
    }
  }, [autofocus]);

  const handleClose = useCallback(() => {
    // trigger close animation
    setOpen(false);
    // emit onClose callback after the animation is completed
    setTimeout(() => onClose(), closeAnimationDuration);
  }, [onClose, closeAnimationDuration]);

  // calculate autoClose duration based on content length, minimum 4 seconds
  const calculatedAutoCloseDuration = () => {
    const totalPlainTextContentLength = getPlainTextContent(children).length + getPlainTextContent(label).length;
    const contentBasedAutoCloseDuration = totalPlainTextContentLength * 60 + 1000;
    if (contentBasedAutoCloseDuration < 4000) {
      return 4000;
    }
    return contentBasedAutoCloseDuration;
  };

  // autoClose duration, use provided value or calculate (if autoClose true) based on content length
  const formedAutoCloseDuration =
    autoCloseDuration > 0 || !autoClose ? autoCloseDuration : calculatedAutoCloseDuration();

  useEffect(() => {
    if (autoClose) {
      const interval = setTimeout(() => {
        handleClose();
      }, formedAutoCloseDuration);
      return () => clearTimeout(interval);
    }
    return undefined;
  }, [autoClose, autoCloseDuration, handleClose]);

  // icon
  const Icon = icons[type];

  // notification transitions
  const openTransitionProps = isToast ? getOpenTransition(position) : {};
  const closeTransitionProps = getCloseTransition(closeAnimationDuration);
  const autoCloseTransitionProps = displayAutoCloseProgress ? getAutoCloseTransition(formedAutoCloseDuration) : {};

  const notificationTransition = useSpring(open ? openTransitionProps : closeTransitionProps);
  const autoCloseTransition = useSpring(autoCloseTransitionProps);

  const linkInsideNotification = useMemo(
    () =>
      link && React.isValidElement(link)
        ? React.cloneElement(link as React.ReactElement<React.ComponentProps<typeof Link>>, {
            size: LinkSize.Medium,
            className: classNames(styles.link),
          })
        : undefined,
    [link],
  );

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const AnimatedSection = animated.section as any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const AnimatedDiv = animated.div as any;

  return (
    <ConditionalVisuallyHidden visuallyHidden={invisible}>
      <AnimatedSection
        // this "as" fixes ts error with wrong types. Seen only when running ts-check-stories.
        {...(rest as Record<string, unknown>)}
        // there is an issue with react-spring -rc3 and a new version of @types/react: https://github.com/react-spring/react-spring/issues/1102
        // eslint-disable-next-line  @typescript-eslint/no-explicit-any
        style={{ ...notificationTransition, ...(style as any) }}
        className={classNames(
          styles[position],
          styles.notification,
          styles[size],
          styles[type],
          autoClose && styles.noBorder,
          boxShadow && styles.boxShadow,
          className,
        )}
        aria-label={notificationAriaLabel}
        // A role from props is not forwarded, so it cannot add a second alert that also contains the close button.
        role={undefined}
        aria-live={hasContentAlert ? undefined : ariaLive}
      >
        {autoClose && <AnimatedDiv style={autoCloseTransition} className={styles.autoClose} />}
        <div
          className={styles.content}
          ref={ref}
          // Toast or invisible notifications require a role alert to ensure the screen readers will notify the content change.
          // The role is set on the content only, so the close button is not announced as part of the alert.
          role={hasContentAlert ? 'alert' : undefined}
          // An aria-live prop (e.g. "polite") applies to the alert, which is the live region.
          aria-live={hasContentAlert ? ariaLive : undefined}
        >
          {label && (
            // Toast or invisible notifications do not always notice heading if role heading or aria-level is present.
            <div
              className={styles.label}
              ref={labelRef}
              {...(autofocus ? { tabIndex: -1 } : {})}
              {...(hasContentAlert ? {} : { role: 'heading', 'aria-level': headingLevel })}
            >
              <Icon className={styles.icon} />
              <ConditionalVisuallyHidden visuallyHidden={size === NotificationSize.Small}>
                {label}
              </ConditionalVisuallyHidden>
            </div>
          )}
          {children && <div className={styles.body}>{children}</div>}
          {linkInsideNotification}
        </div>
        {dismissible && (
          <button
            className={classNames(styles.close, styles[type])}
            type="button"
            title={closeButtonLabelText}
            aria-label={closeButtonLabelText}
            onClick={handleClose}
          >
            <IconCross />
          </button>
        )}
      </AnimatedSection>
    </ConditionalVisuallyHidden>
  );
};
