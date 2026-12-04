import type { CSSProperties, FieldsetHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

/** Radio: 1px circle with a 10px center dot when selected. */
export function Radio({ label, description, disabled = false, className, ...rest }: RadioProps) {
  return (
    <label className={cx("g-check", disabled && "g-check--disabled", className)}>
      <input type="radio" className="g-check__input" disabled={disabled} {...rest} />
      <span className="g-check__box g-check__box--radio" aria-hidden="true" />
      {(label || description) && (
        <span className="g-check__text">
          {label}
          {description && <span className="g-check__desc">{description}</span>}
        </span>
      )}
    </label>
  );
}

export interface RadioGroupProps extends FieldsetHTMLAttributes<HTMLFieldSetElement> {
  legend?: ReactNode;
  direction?: "column" | "row";
  children?: ReactNode;
}

export function RadioGroup({ legend, direction = "column", children, ...rest }: RadioGroupProps) {
  const stackStyle = { "--_gap": direction === "row" ? "var(--space-6)" : "var(--space-3)" } as CSSProperties;
  return (
    <fieldset {...rest}>
      {legend && (
        <legend className="g-label" style={{ marginBottom: "var(--space-3)" }}>
          {legend}
        </legend>
      )}
      <div className={cx("g-stack", direction === "row" && "g-stack--row")} style={stackStyle}>
        {children}
      </div>
    </fieldset>
  );
}
