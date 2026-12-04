import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";

export interface TooltipProps extends Omit<HTMLAttributes<HTMLSpanElement>, "content"> {
  content: ReactNode;
  placement?: "top" | "bottom";
  /** Force visible */
  open?: boolean;
  children: ReactNode;
}

/** Short hint on hover/focus: framed in a 1px line, no arrow. */
export function Tooltip({ content, placement = "top", open = false, children, className, ...rest }: TooltipProps) {
  return (
    <span className={cx("g-tooltip", placement === "bottom" && "g-tooltip--bottom", open && "g-tooltip--open", className)} {...rest}>
      {children}
      <span role="tooltip" className="g-tooltip__bubble">
        {content}
      </span>
    </span>
  );
}
