import * as React from "react";
import { cn } from "./utils/cn";

export type FooterLink = {
  key: string;
  label: string;
  href?: string;
};

export type FooterColumn = {
  key: string;
  title: string;
  links: FooterLink[];
};

export type FooterProps = React.HTMLAttributes<HTMLElement> & {
  logo?: React.ReactNode;
  socialSlot?: React.ReactNode;
  columns?: FooterColumn[];
  width?: "desktop" | "mobile" | "full";
};

export function Footer({
  className,
  logo,
  socialSlot,
  columns = [],
  width = "desktop",
  ...props
}: FooterProps) {
  return (
    <footer
      className={cn(
        "bg-sds-background-default-default border-t border-solid border-sds-border-default-default",
        "flex flex-wrap items-start gap-400 px-800 pt-800 pb-4000",
        width === "desktop"
          ? "w-[var(--sds-responsive-device-width)]"
          : width === "mobile"
            ? "w-[23.4375rem]"
            : "w-full",
        className
      )}
      {...props}
    >
      <div className="min-w-[240px] w-[262px] flex flex-col gap-600">
        {logo ? <div>{logo}</div> : null}
        {socialSlot ? <div className="flex items-center gap-400">{socialSlot}</div> : null}
      </div>

      {columns.map((col) => (
        <div key={col.key} className="w-[262px] flex flex-col gap-300">
          <div className="pb-400">
            <p className="text-sds-body font-semibold text-sds-text-default-default leading-[1.4]">
              {col.title}
            </p>
          </div>
          {col.links.map((l) =>
            l.href ? (
              <a
                key={l.key}
                href={l.href}
                className="text-sds-body text-sds-text-default-default leading-[1.4] hover:underline"
              >
                {l.label}
              </a>
            ) : (
              <span
                key={l.key}
                className="text-sds-body text-sds-text-default-default leading-[1.4]"
              >
                {l.label}
              </span>
            )
          )}
        </div>
      ))}
    </footer>
  );
}

