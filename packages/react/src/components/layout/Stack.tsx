import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";

export type StackGap = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 24 | 32;

export interface StackProps extends HTMLAttributes<HTMLElement> {
  /** Spacing step: 0,1,2,3,4,5,6,8,10,12,16,24,32 -> var(--space-N) */
  gap?: StackGap;
  direction?: "column" | "row";
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
  as?: ElementType;
  children?: ReactNode;
}

/** Flex stack with a spacing-token gap. */
export function Stack({
  gap = 4,
  direction = "column",
  align,
  justify,
  as: Tag = "div",
  className,
  style,
  children,
  ...rest
}: StackProps) {
  const stackStyle = {
    "--_gap": `var(--space-${gap})`,
    alignItems: align,
    justifyContent: justify,
    ...style,
  } as CSSProperties;
  return (
    <Tag className={cx("v-stack", direction === "row" && "v-stack--row", className)} style={stackStyle} {...rest}>
      {children}
    </Tag>
  );
}
