'use client';

import { forwardRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';

export interface MediaButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  /** Accessible name; also the tooltip text. */
  label: string;
  /** Visible text beside the icon, when the control shows one (for example the playback speed). It must be part of `label`. */
  text?: string;
  children?: ReactNode;
}

/**
 * Icon button used by every control in the player. The tooltip is a visual repeat of the accessible name, so it is
 * hidden from assistive technology; it shows on hover and keyboard focus and can be dismissed with Escape (SC 1.4.13).
 */
const MediaButton = forwardRef<HTMLButtonElement, MediaButtonProps>(function MediaButton({ label, text, children, className, onKeyDown, onPointerLeave, onBlur, ...rest }, ref) {
  const [dismissed, setDismissed] = useState(false);
  return (
    <span className="mp-btnwrap">
      <button
        {...rest}
        ref={ref}
        type="button"
        className={`mp-btn${className ? ` ${className}` : ''}`}
        aria-label={label}
        data-tip-dismissed={dismissed ? '' : undefined}
        onKeyDown={(e) => { if (e.key === 'Escape') setDismissed(true); onKeyDown?.(e); }}
        onPointerLeave={(e) => { setDismissed(false); onPointerLeave?.(e); }}
        onBlur={(e) => { setDismissed(false); onBlur?.(e); }}
      >
        {children}
        {text ? <span className="mp-btn__text" aria-hidden="true">{text}</span> : null}
      </button>
      {/* A sibling, not a child: the button's own visible text then stays equal to what it shows (SC 2.5.3). */}
      <span className="mp-tip" aria-hidden="true">{label}</span>
    </span>
  );
});

export default MediaButton;
