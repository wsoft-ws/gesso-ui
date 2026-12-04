import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";

export type BadgeTone = "default" | "muted" | "success" | "warning" | "danger" | "info";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  /** Inverted fill — reserve for a single "New" style emphasis */
  solid?: boolean;
  children?: ReactNode;
}

/** Static status label: outlined, uppercase micro type. */
export function Badge({ tone = "default", solid = false, className, children, ...rest }: BadgeProps) {
  return (
    <span className={cx("g-badge", tone !== "default" && `g-badge--${tone}`, solid && "g-badge--solid", className)} {...rest}>
      {children}
    </span>
  );
}
