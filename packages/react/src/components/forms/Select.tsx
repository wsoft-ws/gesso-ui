import type { ReactNode, SelectHTMLAttributes } from "react";
import { cx } from "../../cx";
import { Field } from "./Field";
import { useFieldId } from "./useFieldId";

export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label?: ReactNode;
  help?: ReactNode;
  error?: ReactNode;
  options?: Array<string | SelectOption>;
  /** Disabled first option shown when value is "" */
  placeholder?: string;
  size?: "sm" | "md" | "lg";
}

/** Native select styled as a line field with a drawn chevron. */
export function Select({
  id,
  label,
  help,
  error,
  options = [],
  placeholder,
  size = "md",
  required,
  disabled,
  className,
  children,
  ...rest
}: SelectProps) {
  const fieldId = useFieldId(id);
  return (
    <Field id={fieldId} label={label} required={required} help={help} error={error}>
      <span className={cx("g-select", disabled && "g-select--disabled")}>
        <select
          id={fieldId}
          className={cx("g-input", size !== "md" && `g-input--${size}`, className)}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) =>
            typeof option === "string" ? (
              <option key={option} value={option}>
                {option}
              </option>
            ) : (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ),
          )}
          {children}
        </select>
        <span className="g-select__chev" aria-hidden="true" />
      </span>
    </Field>
  );
}
