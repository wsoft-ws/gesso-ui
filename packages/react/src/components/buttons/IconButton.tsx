import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";
import type { ButtonSize, ButtonVariant } from "./Button";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required accessible label (also used as title) */
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  /** The <Icon> */
  children: ReactNode;
}

/** Square icon-only button. */
export function IconButton({
  label,
  variant = "secondary",
  size = "md",
  disabled = false,
  className,
  children,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      className={cx("g-btn g-btn--icon", `g-btn--${variant}`, size !== "md" && `g-btn--${size}`, className)}
      {...rest}
    >
      {children}
    </button>
  );
}
