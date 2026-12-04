import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** No underline until hover (nav, footers) */
  quiet?: boolean;
  disabled?: boolean;
  children?: ReactNode;
}

/** Inline text link: 1px underline, 2px on hover. */
export function Link({ quiet = false, disabled = false, href, className, children, ...rest }: LinkProps) {
  return (
    <a
      className={cx("g-link", quiet && "g-link--quiet", className)}
      href={disabled ? undefined : href}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {children}
    </a>
  );
}
