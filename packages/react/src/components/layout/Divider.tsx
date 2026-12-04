import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";

export interface DividerProps extends HTMLAttributes<HTMLElement> {
  /** default = hairline (--line-3), strong = full-contrast (--line-1) */
  strength?: "default" | "strong";
  orientation?: "horizontal" | "vertical";
  /** Centered uppercase caption between two rules */
  label?: ReactNode;
}

/** 1px rule. The primary way Varnish-UI separates content (lines, not fills). */
export function Divider({ strength = "default", orientation = "horizontal", label, className, ...rest }: DividerProps) {
  if (label) {
    return (
      <div role="separator" className={cx("v-divider v-divider--labeled", className)} {...rest}>
        {label}
      </div>
    );
  }
  return (
    <hr
      aria-orientation={orientation}
      className={cx(
        "v-divider",
        strength === "strong" && "v-divider--strong",
        orientation === "vertical" && "v-divider--vertical",
        className,
      )}
      {...rest}
    />
  );
}
