import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";

export type TextSize = "lead" | "body" | "small" | "caption";
export type TextTone = "default" | "muted" | "subtle" | "danger";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  size?: TextSize;
  tone?: TextTone;
  /** Cap line length at --measure (40em, ~40 全角 characters) */
  measure?: boolean;
  as?: ElementType;
  children?: ReactNode;
}

/** Paragraph / inline text with type-scale and tone. */
export function Text({
  size = "body",
  tone = "default",
  measure = false,
  as: Tag = "p",
  className,
  children,
  ...rest
}: TextProps) {
  return (
    <Tag
      className={cx(
        "g-text",
        size !== "body" && `g-text--${size}`,
        tone !== "default" && `g-text--${tone}`,
        measure && "g-text--measure",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
