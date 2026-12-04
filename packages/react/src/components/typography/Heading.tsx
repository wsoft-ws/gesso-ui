import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";

export type HeadingSize = "display-xl" | "display" | "1" | "2" | "3" | "4" | "5" | "6";

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Semantic level -> h1-h6 */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Visual size override, independent of level */
  size?: HeadingSize;
  as?: ElementType;
  children?: ReactNode;
}

/** Bold heading. Inter for Latin, Noto Sans JP for Japanese; palt kerning on. */
export function Heading({ level = 2, size, as, className, children, ...rest }: HeadingProps) {
  const Tag = as ?? (`h${Math.min(Math.max(level, 1), 6)}` as ElementType);
  const resolvedSize = size ?? String(level);
  return (
    <Tag className={cx("v-heading", `v-heading--${resolvedSize}`, className)} {...rest}>
      {children}
    </Tag>
  );
}
