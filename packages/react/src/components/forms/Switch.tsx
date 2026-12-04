import type { InputHTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

/** On/off toggle with immediate effect. Outline track, solid knob when on. */
export function Switch({ label, description, disabled = false, className, ...rest }: SwitchProps) {
  return (
    <label className={cx("g-check", disabled && "g-check--disabled", className)} style={{ alignItems: "center" }}>
      <input type="checkbox" role="switch" className="g-check__input" disabled={disabled} {...rest} />
      <span className="g-switch__track" aria-hidden="true" />
      {(label || description) && (
        <span className="g-check__text">
          {label}
          {description && <span className="g-check__desc">{description}</span>}
        </span>
      )}
    </label>
  );
}
