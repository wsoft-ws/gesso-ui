import { Label, RadioButton, RadioField, RadioGroup as AriaRadioGroup, Text } from "react-aria-components";
import type { RadioFieldProps, RadioGroupProps as AriaRadioGroupProps } from "react-aria-components";
import type { CSSProperties, ReactNode } from "react";
import { cx } from "../../cx";

export interface RadioProps extends RadioFieldProps {
  label?: ReactNode;
  description?: ReactNode;
  className?: string;
}

/** Radio: 1px circle with a 10px center dot when selected. Must be used inside a RadioGroup. */
export function Radio({ label, description, className, ...rest }: RadioProps) {
  return (
    <RadioField className="g-check-field" {...rest}>
      <RadioButton className={cx("g-check", className)}>
        <span className="g-check__box g-check__box--radio" aria-hidden="true" />
        {label}
      </RadioButton>
      {description && (
        <Text slot="description" className="g-check__desc">
          {description}
        </Text>
      )}
    </RadioField>
  );
}

export interface RadioGroupProps extends AriaRadioGroupProps {
  legend?: ReactNode;
  direction?: "column" | "row";
  children?: ReactNode;
}

export function RadioGroup({ legend, direction = "column", className, children, ...rest }: RadioGroupProps) {
  return (
    <AriaRadioGroup
      orientation={direction === "row" ? "horizontal" : "vertical"}
      className={cx("g-radio-group", typeof className === "string" ? className : undefined)}
      {...rest}
    >
      {legend && (
        <Label className="g-label" style={{ marginBottom: "var(--space-3)" }}>
          {legend}
        </Label>
      )}
      <div
        className={cx("g-stack", direction === "row" && "g-stack--row")}
        style={{ "--_gap": direction === "row" ? "var(--space-6)" : "var(--space-3)" } as CSSProperties}
      >
        {children}
      </div>
    </AriaRadioGroup>
  );
}
