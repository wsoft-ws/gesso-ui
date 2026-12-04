import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";
import { CloseButton } from "../internal/CloseButton";

export interface TagProps extends HTMLAttributes<HTMLElement> {
  /** When defined, renders a toggle button with aria-pressed */
  selected?: boolean;
  onRemove?: () => void;
  size?: "sm" | "md";
  disabled?: boolean;
  children?: ReactNode;
}

/** Keyword / filter chip. Toggleable (selected) or removable (onRemove). */
export function Tag({ selected, onRemove, onClick, size = "md", disabled = false, className, children, ...rest }: TagProps) {
  const classNames = cx("g-tag", size === "sm" && "g-tag--sm", className);
  if (onClick || selected !== undefined) {
    return (
      <button type="button" className={classNames} aria-pressed={selected} disabled={disabled} onClick={onClick} {...rest}>
        {children}
      </button>
    );
  }
  return (
    <span className={classNames} aria-disabled={disabled || undefined} {...rest}>
      {children}
      {onRemove && <CloseButton label="削除" size="sm" disabled={disabled} onClick={onRemove} />}
    </span>
  );
}
