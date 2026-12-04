import { Button as AriaButton } from "react-aria-components";
import type { ButtonProps as AriaButtonProps } from "react-aria-components";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import type { ButtonSize, ButtonVariant } from "./Button";

export interface IconButtonProps extends Omit<AriaButtonProps, "children"> {
  /** Required accessible label (also used as title) */
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** The <Icon> */
  children: ReactNode;
}

/** Square icon-only button. */
export function IconButton({ label, variant = "secondary", size = "md", className, children, ...rest }: IconButtonProps) {
  return (
    <AriaButton
      aria-label={label}
      className={cx(
        "g-btn g-btn--icon",
        `g-btn--${variant}`,
        size !== "md" && `g-btn--${size}`,
        typeof className === "string" ? className : undefined,
      )}
      {...rest}
    >
      {children}
    </AriaButton>
  );
}
