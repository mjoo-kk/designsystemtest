import * as React from "react";
import { cn } from "./utils/cn";

export type ButtonGroupAlign = "start" | "center" | "end" | "justify" | "stack";

export type ButtonGroupProps = React.HTMLAttributes<HTMLDivElement> & {
  align?: ButtonGroupAlign;
  children: React.ReactNode;
};

const alignClasses: Record<ButtonGroupAlign, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  justify: "justify-between",
  stack: "flex-col items-stretch",
};

export function ButtonGroup({
  className,
  align = "start",
  children,
  ...props
}: ButtonGroupProps) {
  return (
    <div
      className={cn(
        "flex gap-200 w-full",
        align === "stack" ? "" : "items-center",
        alignClasses[align],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

