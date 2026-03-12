import * as React from "react";
import { cn } from "./utils/cn";

export type ButtonVariant = "primary" | "neutral" | "subtle" | "danger";
export type ButtonSize = "sm" | "md";

export type ButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "disabled"
> & {
  label?: string;
  icon?: React.ReactNode;
  iconPosition?: "start" | "end";
  disabled?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const base =
  "inline-flex items-center justify-center gap-200 rounded-200 border border-solid whitespace-nowrap select-none";

const sizes: Record<ButtonSize, string> = {
  md: "h-10 px-400 text-sds-body",
  sm: "h-8 px-300 text-sds-body-sm",
};

const variants: Record<ButtonVariant, string> = {
  primary: cn(
    "bg-sds-background-brand-default border-sds-border-brand-default text-sds-text-brand-onBrand",
    "hover:bg-sds-background-brand-hover",
    "disabled:bg-sds-background-disabled-default disabled:border-sds-border-disabled-default disabled:text-sds-text-disabled-onDisabled"
  ),
  neutral: cn(
    "bg-sds-background-neutral-tertiary border-sds-border-neutral-secondary text-sds-text-default-default",
    "hover:bg-sds-background-neutral-hover",
    "disabled:bg-sds-background-disabled-default disabled:border-sds-border-disabled-default disabled:text-sds-text-disabled-onDisabled"
  ),
  subtle: cn(
    "bg-transparent border-transparent text-sds-text-brand-default",
    "hover:bg-sds-background-default-secondary hover:text-sds-text-brand-onBrand-secondary",
    "disabled:text-sds-text-disabled-default disabled:bg-transparent disabled:border-transparent"
  ),
  danger: cn(
    "bg-sds-background-danger-default border-sds-border-danger-secondary text-sds-text-danger-onDanger",
    "hover:bg-sds-background-danger-hover",
    "disabled:bg-sds-background-disabled-default disabled:border-sds-border-disabled-default disabled:text-sds-text-disabled-onDisabled"
  ),
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      label = "Button",
      icon,
      iconPosition = "start",
      disabled = false,
      variant = "primary",
      size = "md",
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={cn(base, sizes[size], variants[variant], className)}
        {...props}
      >
        {icon && iconPosition === "start" ? (
          <span className="size-4 shrink-0">{icon}</span>
        ) : null}
        <span>{label}</span>
        {icon && iconPosition === "end" ? (
          <span className="size-4 shrink-0">{icon}</span>
        ) : null}
      </button>
    );
  }
);

Button.displayName = "Button";

