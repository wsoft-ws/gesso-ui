import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";

export interface CaptionProps extends HTMLAttributes<HTMLElement> {
  /** Leading number, e.g. "01" */
  index?: ReactNode;
  /** Draw a 24px leading line */
  rule?: boolean;
  as?: ElementType;
  children?: ReactNode;
}

/** Museum wall-label style: small, uppercase, wide-tracked, optional index number and leading rule. */
export function Caption({ index, rule = false, as: Tag = "span", className, children, ...rest }: CaptionProps) {
  return (
    <Tag className={cx("g-caption", rule && "g-caption--rule", className)} {...rest}>
      {index != null && <span className="g-caption__index">{index}</span>}
      <span>{children}</span>
    </Tag>
  );
}
