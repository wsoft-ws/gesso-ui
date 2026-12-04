import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";

export type GridRatio = "1:1" | "5:7" | "7:5" | "4:8" | "8:4" | "3:9" | "golden" | "golden-r";
export type GridRowGap = 2 | 4 | 6 | 8 | 12 | 16 | 24;

const RATIOS: Record<GridRatio, string> = {
  "1:1": "1fr 1fr",
  "5:7": "5fr 7fr",
  "7:5": "7fr 5fr",
  "4:8": "4fr 8fr",
  "8:4": "8fr 4fr",
  "3:9": "3fr 9fr",
  golden: "1fr 1.618fr",
  "golden-r": "1.618fr 1fr",
};

export interface GridProps extends HTMLAttributes<HTMLElement> {
  /** Equal columns (default 12). Ignored when ratio is set. */
  columns?: number;
  /** Asymmetric two-column presets. golden = 1 : 1.618 */
  ratio?: GridRatio;
  /** Row gap as a spacing step (e.g. 8 -> --space-8) */
  rowGap?: GridRowGap;
  /** Collapse to one column below 960px. Default 'md'. */
  stackBelow?: "md" | "none";
  as?: ElementType;
  children?: ReactNode;
}

/** 12-column grid with 24px gutter, or a two-column "visual balance" ratio preset. */
export function Grid({
  columns = 12,
  ratio,
  rowGap,
  stackBelow = "md",
  as: Tag = "div",
  className,
  style,
  children,
  ...rest
}: GridProps) {
  const tpl = ratio
    ? RATIOS[ratio]
        .split(" ")
        .map((fr) => `minmax(0,${fr})`)
        .join(" ")
    : `repeat(${columns},minmax(0,1fr))`;
  const gridStyle = {
    "--_tpl": tpl,
    ...(rowGap ? { "--_rgap": `var(--space-${rowGap})` } : {}),
    ...style,
  } as CSSProperties;
  return (
    <Tag className={cx("v-grid", stackBelow === "md" && "v-grid--stack-md", className)} style={gridStyle} {...rest}>
      {children}
    </Tag>
  );
}

export interface GridItemProps extends HTMLAttributes<HTMLElement> {
  span?: number;
  start?: number;
  as?: ElementType;
  children?: ReactNode;
}

export function GridItem({ span = 12, start, as: Tag = "div", style, children, ...rest }: GridItemProps) {
  const itemStyle = {
    gridColumn: start ? `${start} / span ${span}` : `span ${span}`,
    minWidth: 0,
    ...style,
  } as CSSProperties;
  return (
    <Tag style={itemStyle} {...rest}>
      {children}
    </Tag>
  );
}
