import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";

export type ContainerSize = "narrow" | "default" | "wide" | "full";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  /** narrow = 720px reading column, default = 1200px, wide = 1440px, full = no max */
  size?: ContainerSize;
  as?: ElementType;
  children?: ReactNode;
}

/** Centered page column with responsive side margins (--page-margin). */
export function Container({ size = "default", as: Tag = "div", className, children, ...rest }: ContainerProps) {
  return (
    <Tag className={cx("v-container", size !== "default" && `v-container--${size}`, className)} {...rest}>
      {children}
    </Tag>
  );
}
