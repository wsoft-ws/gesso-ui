import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";

export interface ProseProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  children?: ReactNode;
}

/** Long-form wrapper: 40em measure, 1.5em paragraph gap, extra space before sub-headings. */
export function Prose({ as: Tag = "div", className, children, ...rest }: ProseProps) {
  return (
    <Tag className={cx("v-prose", className)} {...rest}>
      {children}
    </Tag>
  );
}
