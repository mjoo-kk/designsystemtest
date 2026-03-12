import * as React from "react";
import { cn } from "./utils/cn";

export type IconButtonVariant = "primary" | "neutral" | "subtle" | "danger";
export type IconButtonSize = "sm" | "md";

export type IconButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "disabled"
> & {
  icon?: React.ReactNode;
  disabled?: boolean;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
};

const base =
  "inline-flex items-center justify-center rounded-200 border border-solid";

const sizes: Record<IconButtonSize, string> = {
  md: "size-11 p-300",
  sm: "size-9 p-200",
};

const variants: Record<IconButtonVariant, string> = {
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

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      className,
      icon,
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
        <span className="size-5">{icon}</span>
      </button>
    );
  }
);

IconButton.displayName = "IconButton";

