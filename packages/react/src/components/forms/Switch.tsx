import { SwitchButton, SwitchField, Text } from "react-aria-components";
import type { SwitchFieldProps } from "react-aria-components";
import type { ReactNode } from "react";
import { cx } from "../../cx";

export interface SwitchProps extends SwitchFieldProps {
  label?: ReactNode;
  description?: ReactNode;
  className?: string;
}

/** On/off toggle with immediate effect. Outline track, solid knob when on. */
export function Switch({ label, description, className, ...rest }: SwitchProps) {
  return (
    <SwitchField className="g-check-field" {...rest}>
      <SwitchButton className={cx("g-check", className)}>
        <span className="g-switch__track" aria-hidden="true" />
        {label}
      </SwitchButton>
      {description && (
        <Text slot="description" className="g-check__desc">
          {description}
        </Text>
      )}
    </SwitchField>
  );
}
