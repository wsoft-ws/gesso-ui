import { icons } from "lucide-react";
import type { SVGAttributes } from "react";
import { cx } from "../../cx";

export interface IconProps extends SVGAttributes<SVGSVGElement> {
  /** Lucide icon name, kebab or Pascal: "arrow-right" | "ArrowRight" */
  name: string;
  /** px, default 20 */
  size?: number;
  /** default 1.5 */
  strokeWidth?: number;
  /** Accessible label; omit for decorative icons */
  label?: string;
}

const toPascalCase = (name: string): string =>
  name.replace(/(^|-)([a-z0-9])/g, (_match, _sep, char: string) => char.toUpperCase());

/** Lucide line icon (bundled via the `lucide-react` dependency), square caps and miter joins. */
export function Icon({ name, size = 20, strokeWidth = 1.5, label, className, ...rest }: IconProps) {
  const LucideIcon = icons[toPascalCase(name) as keyof typeof icons] ?? icons[name as keyof typeof icons];
  if (!LucideIcon) return null;
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <LucideIcon
      className={cx("g-icon", className)}
      size={size}
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      {...a11y}
      {...rest}
    />
  );
}
