import * as React from "react";
import { cn } from "./utils/cn";

export type HeaderNavItem = {
  key: string;
  label: string;
  href?: string;
  state?: "default" | "active";
};

export type HeaderProps = React.HTMLAttributes<HTMLElement> & {
  logo?: React.ReactNode;
  navItems?: HeaderNavItem[];
  rightSlot?: React.ReactNode;
  width?: "desktop" | "mobile" | "full";
};

export function Header({
  className,
  logo,
  navItems = [],
  rightSlot,
  width = "desktop",
  ...props
}: HeaderProps) {
  return (
    <header
      className={cn(
        "bg-sds-background-default-default border-b border-solid border-sds-border-default-default",
        "flex items-center gap-600 p-800",
        width === "desktop"
          ? "w-[var(--sds-responsive-device-width)]"
          : width === "mobile"
            ? "w-[23.4375rem]"
            : "w-full",
        className
      )}
      {...props}
    >
      <div className="shrink-0">{logo}</div>

      <nav className="flex-1 flex flex-wrap gap-200 justify-end items-start">
        {navItems.map((item) => {
          const content = (
            <span className="text-sds-body leading-none">
              {item.label}
            </span>
          );

          const pillClasses = cn(
            "px-200 py-200 rounded-200",
            item.state === "active"
              ? "bg-sds-background-brand-tertiary text-sds-text-brand-onBrand-secondary"
              : "bg-transparent text-sds-text-default-default hover:bg-sds-background-default-secondary"
          );

          return item.href ? (
            <a key={item.key} href={item.href} className={pillClasses}>
              {content}
            </a>
          ) : (
            <button key={item.key} type="button" className={pillClasses}>
              {content}
            </button>
          );
        })}
      </nav>

      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </header>
  );
}

