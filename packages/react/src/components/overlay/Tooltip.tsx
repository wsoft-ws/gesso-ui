import { Tooltip as AriaTooltip, TooltipTrigger } from "react-aria-components";
import type { ReactNode } from "react";

export interface TooltipProps {
  content: ReactNode;
  placement?: "top" | "bottom";
  /** Force visible (for Storybook/testing) */
  open?: boolean;
  children: ReactNode;
}

/** Short hint on hover/focus: framed in a 1px line, no arrow. */
export function Tooltip({ content, placement = "top", open, children }: TooltipProps) {
  return (
    // `open` only ever forces the tooltip open; false/undefined leaves hover/focus in control
    // (passing isOpen=false would fully disable the natural hover trigger).
    <TooltipTrigger isOpen={open || undefined} delay={300}>
      {children}
      <AriaTooltip className="g-tooltip__bubble" placement={placement}>
        {content}
      </AriaTooltip>
    </TooltipTrigger>
  );
}
