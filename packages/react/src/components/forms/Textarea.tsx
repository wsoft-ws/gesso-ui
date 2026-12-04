import type { ReactNode, TextareaHTMLAttributes } from "react";
import { cx } from "../../cx";
import { Field } from "./Field";
import { useFieldId } from "./useFieldId";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode;
  help?: ReactNode;
  error?: ReactNode;
}

/** Multi-line text field. */
export function Textarea({ id, label, help, error, rows = 5, required, className, ...rest }: TextareaProps) {
  const fieldId = useFieldId(id);
  return (
    <Field id={fieldId} label={label} required={required} help={help} error={error}>
      <textarea
        id={fieldId}
        rows={rows}
        className={cx("g-input g-input--textarea", className)}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || help ? `${fieldId}-help` : undefined}
        {...rest}
      />
    </Field>
  );
}
