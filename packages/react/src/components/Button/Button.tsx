import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 見た目のバリエーション */
  variant?: ButtonVariant;
  /** サイズ */
  size?: ButtonSize;
  children?: ReactNode;
}

const variantClassName: Record<ButtonVariant, string> = {
  primary: styles.primary,
  secondary: styles.secondary,
  danger: styles.danger,
};

const sizeClassName: Record<ButtonSize, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, type = "button", ...rest }, ref) => {
    const classNames = [styles.button, variantClassName[variant], sizeClassName[size], className]
      .filter(Boolean)
      .join(" ");

    return <button ref={ref} type={type} className={classNames} {...rest} />;
  },
);

Button.displayName = "Button";
