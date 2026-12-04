import { useEffect, useRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode;
  description?: ReactNode;
  indeterminate?: boolean;
  disabled?: boolean;
}

/** Checkbox: 1px square, check drawn as a 2px line. */
export function Checkbox({ label, description, indeterminate = false, disabled = false, className, ...rest }: CheckboxProps) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return (
    <label className={cx("g-check", disabled && "g-check--disabled", className)}>
      <input ref={ref} type="checkbox" className="g-check__input" disabled={disabled} {...rest} />
      <span className="g-check__box" aria-hidden="true" />
      {(label || description) && (
        <span className="g-check__text">
          {label}
          {description && <span className="g-check__desc">{description}</span>}
        </span>
      )}
    </label>
  );
}
