import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  /** sm 32px / md 44px / lg 56px */
  size?: ButtonSize;
  tone?: "default" | "danger";
  block?: boolean;
  iconStart?: ReactNode;
  /** Trailing icon slides 4px right on hover */
  iconEnd?: ReactNode;
  /** Render as <a> */
  href?: string;
  disabled?: boolean;
  children?: ReactNode;
}

/** Button. primary = the one solid shape on a view; secondary = 1px line; ghost = text. */
export function Button({
  variant = "primary",
  size = "md",
  tone,
  block = false,
  iconStart,
  iconEnd,
  href,
  disabled = false,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classNames = cx(
    "g-btn",
    `g-btn--${variant}`,
    size !== "md" && `g-btn--${size}`,
    tone === "danger" && "g-btn--danger",
    block && "g-btn--block",
    className,
  );
  const inner = (
    <>
      {iconStart && <span className="g-btn__icon">{iconStart}</span>}
      {children != null && <span>{children}</span>}
      {iconEnd && <span className="g-btn__icon g-btn__icon--end">{iconEnd}</span>}
    </>
  );
  if (href) {
    return (
      <a
        className={classNames}
        href={disabled ? undefined : href}
        aria-disabled={disabled || undefined}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {inner}
      </a>
    );
  }
  return (
    <button type="button" className={classNames} disabled={disabled} {...rest}>
      {inner}
    </button>
  );
}
