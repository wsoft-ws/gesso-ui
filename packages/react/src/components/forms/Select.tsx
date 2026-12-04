import { Button, FieldError, Label, ListBox, ListBoxItem, Popover, Select as AriaSelect, SelectValue, Text } from "react-aria-components";
import type { SelectProps as AriaSelectProps } from "react-aria-components";
import type { ReactNode } from "react";
import { cx } from "../../cx";

export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps extends Omit<AriaSelectProps<object>, "children"> {
  label?: ReactNode;
  help?: ReactNode;
  error?: ReactNode;
  options?: Array<string | SelectOption>;
  size?: "sm" | "md" | "lg";
}

/** Select trigger button + popover listbox, styled as a line field with a drawn chevron. */
export function Select({ label, help, error, options = [], size = "md", isInvalid, isRequired, className, ...rest }: SelectProps) {
  return (
    <AriaSelect className="g-field" isInvalid={isInvalid || Boolean(error)} isRequired={isRequired} {...rest}>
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
      <Button className={cx("g-input", "g-select__trigger", size !== "md" && `g-input--${size}`, typeof className === "string" ? className : undefined)}>
        <SelectValue />
        <span className="g-select__chev" aria-hidden="true" />
      </Button>
      {help && !error && <Text slot="description" className="g-help">{help}</Text>}
      <FieldError className="g-help g-help--error">{error}</FieldError>
      <Popover className="g-select__popover">
        <ListBox className="g-select__listbox">
          {options.map((option) =>
            typeof option === "string" ? (
              <ListBoxItem key={option} id={option} className="g-select__option">
                {option}
              </ListBoxItem>
            ) : (
              <ListBoxItem key={option.value} id={option.value} isDisabled={option.disabled} className="g-select__option">
                {option.label}
              </ListBoxItem>
            ),
          )}
        </ListBox>
      </Popover>
    </AriaSelect>
  );
}
