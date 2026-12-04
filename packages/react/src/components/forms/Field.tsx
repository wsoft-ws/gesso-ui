import type { ReactNode } from "react";
import { cx } from "../../cx";

export interface FieldProps {
  id: string;
  label?: ReactNode;
  required?: boolean;
  help?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
}

/** Shared label + help/error wrapper for Input, Textarea and Select. */
export function Field({ id, label, required, help, error, children }: FieldProps) {
  return (
    <div className="g-field">
      {label && (
        <label className="g-label" htmlFor={id}>
          {label}
          {required && (
            <span className="g-label__req" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      {children}
      {(error || help) && (
        <span id={`${id}-help`} className={cx("g-help", Boolean(error) && "g-help--error")}>
          {error || help}
        </span>
      )}
    </div>
  );
}
