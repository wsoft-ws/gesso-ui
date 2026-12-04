import type { ButtonHTMLAttributes } from "react";
import { cx } from "../../cx";

export interface CloseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  size?: "sm" | "md";
}

/** Two crossed lines. Used by Tag (remove), Toast and Dialog (close). */
export function CloseButton({ label = "閉じる", size = "md", className, ...rest }: CloseButtonProps) {
  return (
    <button type="button" aria-label={label} className={cx("g-close", size === "sm" && "g-close--sm", className)} {...rest}>
      <span className="g-x" />
    </button>
  );
}
