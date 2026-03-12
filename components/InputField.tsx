import * as React from "react";
import { cn } from "./utils/cn";

export type InputFieldState = "default" | "error";

export type InputFieldProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size" | "disabled"
> & {
  label?: string;
  description?: string;
  error?: string;
  state?: InputFieldState;
  disabled?: boolean;
};

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      className,
      label = "Label",
      description,
      error,
      state = "default",
      disabled = false,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = React.useId();
    const resolvedId = id ?? inputId;
    const hasDescription = Boolean(description);
    const hasError = Boolean(error) || state === "error";

    const describedBy = [
      hasDescription ? `${resolvedId}-desc` : null,
      hasError ? `${resolvedId}-err` : null,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={cn("flex flex-col gap-200 items-start", className)}>
        {label ? (
          <label
            htmlFor={resolvedId}
            className="text-sds-body text-sds-text-default-default leading-[1.4]"
          >
            {label}
          </label>
        ) : null}

        {hasDescription ? (
          <p
            id={`${resolvedId}-desc`}
            className="text-sds-body text-sds-text-default-secondary leading-[1.4]"
          >
            {description}
          </p>
        ) : null}

        <div
          className={cn(
            "w-full min-w-[120px] flex items-center overflow-clip rounded-200 border border-solid px-400 py-300 bg-sds-background-default-default",
            state === "error"
              ? "border-sds-border-danger-secondary"
              : "border-sds-border-default-default",
            disabled
              ? "bg-sds-background-disabled-default border-sds-border-disabled-default"
              : null
          )}
        >
          <input
            ref={ref}
            id={resolvedId}
            disabled={disabled}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy || undefined}
            className={cn(
              "w-full bg-transparent outline-none text-sds-body leading-none",
              disabled
                ? "text-sds-text-disabled-default"
                : "text-sds-text-default-default",
              "placeholder:text-sds-text-default-tertiary"
            )}
            {...props}
          />
        </div>

        {hasError ? (
          <p
            id={`${resolvedId}-err`}
            className="text-sds-body text-sds-text-danger-default leading-[1.4]"
          >
            {error ?? "Error"}
          </p>
        ) : null}
      </div>
    );
  }
);

InputField.displayName = "InputField";

