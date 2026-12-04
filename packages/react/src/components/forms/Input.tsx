import { FieldError, Input as AriaInput, Label, Text, TextField } from "react-aria-components";
import type { InputProps as AriaInputProps, TextFieldProps } from "react-aria-components";
import type { ReactNode } from "react";
import { cx } from "../../cx";

export interface InputProps
  extends Omit<TextFieldProps, "children" | "autoComplete" | "type" | "maxLength" | "minLength" | "pattern" | "inputMode">,
    Pick<AriaInputProps, "placeholder" | "type" | "autoComplete" | "maxLength" | "minLength" | "pattern" | "inputMode"> {
  label?: ReactNode;
  help?: ReactNode;
  /** Error message; sets aria-invalid and red line */
  error?: ReactNode;
  size?: "sm" | "md" | "lg";
}

/** Text input with optional label, help and error text. */
export function Input({ label, help, error, size = "md", isInvalid, isRequired, className, placeholder, type, autoComplete, maxLength, minLength, pattern, inputMode, ...rest }: InputProps) {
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
      <AriaInput
        className={cx("g-input", size !== "md" && `g-input--${size}`, typeof className === "string" ? className : undefined)}
        placeholder={placeholder}
        type={type}
        autoComplete={autoComplete}
        maxLength={maxLength}
        minLength={minLength}
        pattern={pattern}
        inputMode={inputMode}
      />
      {help && !error && <Text slot="description" className="g-help">{help}</Text>}
      <FieldError className="g-help g-help--error">{error}</FieldError>
    </TextField>
  );
}
