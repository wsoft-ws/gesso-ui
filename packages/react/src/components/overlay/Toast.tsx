import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";
import { CloseButton } from "../internal/CloseButton";

export type ToastTone = "default" | "success" | "warning" | "danger" | "info";

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: ToastTone;
  title?: ReactNode;
  action?: ReactNode;
  onClose?: () => void;
  children?: ReactNode;
}

/** Transient notification: 1px black frame, tone shown by an 8px dot. */
export function Toast({ tone = "default", title, children, action, onClose, className, ...rest }: ToastProps) {
  return (
    <div role={tone === "danger" ? "alert" : "status"} className={cx("g-toast", tone !== "default" && `g-toast--${tone}`, className)} {...rest}>
      <span className="g-toast__mark" aria-hidden="true" />
      <div className="g-toast__content">
        {title && <span className="g-toast__title">{title}</span>}
        {children && <span className="g-toast__body">{children}</span>}
        {action && <span className="g-toast__action">{action}</span>}
      </div>
      {onClose && <CloseButton size="sm" onClick={onClose} />}
    </div>
  );
}

/** Fixed bottom-right stack for toasts. */
export function ToastRegion({ children }: { children?: ReactNode }) {
  return (
    <div className="g-toast-region" aria-live="polite">
      {children}
    </div>
  );
}
