import { FieldError, Label, Text, TextArea as AriaTextArea, TextField } from "react-aria-components";
import type { TextAreaProps as AriaTextAreaProps, TextFieldProps } from "react-aria-components";
import type { ReactNode } from "react";
import { cx } from "../../cx";

export interface TextareaProps extends Omit<TextFieldProps, "children">, Pick<AriaTextAreaProps, "placeholder" | "rows" | "maxLength" | "minLength"> {
  label?: ReactNode;
  help?: ReactNode;
  error?: ReactNode;
}

/** Multi-line text field. */
export function Textarea({ label, help, error, isInvalid, isRequired, className, placeholder, rows = 5, maxLength, minLength, ...rest }: TextareaProps) {
  return (
    <TextField className="g-field" isInvalid={isInvalid || Boolean(error)} isRequired={isRequired} {...rest}>
      {label && (
        <Label className="g-label">
          {label}
          {isRequired && (
            <span className="g-label__req" aria-hidden="true">
              *
            </span>
          )}
        </Label>
      )}
      <AriaTextArea
        className={cx("g-input", "g-input--textarea", typeof className === "string" ? className : undefined)}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        minLength={minLength}
      />
      {help && !error && <Text slot="description" className="g-help">{help}</Text>}
      <FieldError className="g-help g-help--error">{error}</FieldError>
    </TextField>
  );
}
