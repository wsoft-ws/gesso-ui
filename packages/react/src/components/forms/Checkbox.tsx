import { CheckboxButton, CheckboxField, Text } from "react-aria-components";
import type { CheckboxFieldProps } from "react-aria-components";
import type { ReactNode } from "react";
import { cx } from "../../cx";

export interface CheckboxProps extends CheckboxFieldProps {
  label?: ReactNode;
  description?: ReactNode;
  className?: string;
}

/** Checkbox: 1px square, check drawn as a 2px line. */
export function Checkbox({ label, description, className, ...rest }: CheckboxProps) {
  return (
    <CheckboxField className="g-check-field" {...rest}>
      <CheckboxButton className={cx("g-check", className)}>
        <span className="g-check__box" aria-hidden="true" />
        {label}
      </CheckboxButton>
      {description && (
        <Text slot="description" className="g-check__desc">
          {description}
        </Text>
      )}
    </CheckboxField>
  );
}
