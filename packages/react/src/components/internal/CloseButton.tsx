import { Button as AriaButton } from "react-aria-components";
import type { ButtonProps as AriaButtonProps } from "react-aria-components";
import { cx } from "../../cx";

export interface CloseButtonProps extends Omit<AriaButtonProps, "children"> {
  label?: string;
  size?: "sm" | "md";
}

/** Two crossed lines. Used by Tag (remove), Toast and Dialog (close). */
export function CloseButton({ label = "閉じる", size = "md", className, ...rest }: CloseButtonProps) {
  return (
    <AriaButton
      aria-label={label}
      className={cx("v-close", size === "sm" && "v-close--sm", typeof className === "string" ? className : undefined)}
      {...rest}
    >
      <span className="v-x" />
    </AriaButton>
  );
}
