import { useEffect } from "react";
import type { CSSProperties, HTMLAttributes, MouseEvent, ReactNode } from "react";
import { cx } from "../../cx";
import { CloseButton } from "../internal/CloseButton";

export interface DialogProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  open?: boolean;
  onClose?: () => void;
  title?: ReactNode;
  /** Action row, right-aligned below a hairline */
  footer?: ReactNode;
  /** px or CSS length, default 560 */
  width?: number | string;
  /** Position absolutely inside the nearest positioned ancestor instead of the viewport */
  contained?: boolean;
  children?: ReactNode;
}

/** Modal dialog: white panel with a 1px black frame over a translucent, blurred backdrop. */
export function Dialog({
  open = false,
  onClose,
  title,
  footer,
  width = 560,
  contained = false,
  children,
  className,
  ...rest
}: DialogProps) {
  useEffect(() => {
    if (!open || !onClose) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const onBackdropMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose?.();
  };

  const dialogStyle = { "--_w": typeof width === "number" ? `${width}px` : width } as CSSProperties;

  return (
    <div className={cx("g-dialog-backdrop", contained && "g-dialog-backdrop--contained")} onMouseDown={onBackdropMouseDown}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === "string" ? title : undefined}
        className={cx("g-dialog", className)}
        style={dialogStyle}
        {...rest}
      >
        {(title || onClose) && (
          <div className="g-dialog__head">
            {title && <h2 className="g-dialog__title">{title}</h2>}
            {onClose && <CloseButton onClick={onClose} />}
          </div>
        )}
        <div className="g-dialog__body">{children}</div>
        {footer && <div className="g-dialog__foot">{footer}</div>}
      </div>
    </div>
  );
}
