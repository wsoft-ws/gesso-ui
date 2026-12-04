import type { InputHTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";
import { Field } from "./Field";
import { useFieldId } from "./useFieldId";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: ReactNode;
  help?: ReactNode;
  /** Error message; sets aria-invalid and red line */
  error?: ReactNode;
  size?: "sm" | "md" | "lg";
}

/** Text input with optional label, help and error text. */
export function Input({ id, label, help, error, size = "md", required, className, ...rest }: InputProps) {
  const fieldId = useFieldId(id);
  return (
    <Field id={fieldId} label={label} required={required} help={help} error={error}>
      <input
        id={fieldId}
        className={cx("g-input", size !== "md" && `g-input--${size}`, className)}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || help ? `${fieldId}-help` : undefined}
        {...rest}
      />
    </Field>
  );
}
