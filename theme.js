/**
 * Design tokens extracted from Figma variable defs.
 * Tailwind consumes these via CSS variables (no hex literals here).
 */

const color = (name) => `rgb(var(--${name}) / <alpha-value>)`;
const colorWithAlphaVar = (name) => `rgb(var(--${name}) / var(--${name}-alpha))`;

module.exports = {
  colors: {
    sds: {
      background: {
        brand: {
          default: color("sds-color-background-brand-default"),
          hover: color("sds-color-background-brand-hover"),
          secondary: color("sds-color-background-brand-secondary"),
          secondaryHover: color("sds-color-background-brand-secondary-hover"),
          tertiary: color("sds-color-background-brand-tertiary"),
        },
        default: {
          default: color("sds-color-background-default-default"),
          defaultHover: color("sds-color-background-default-default-hover"),
          secondary: color("sds-color-background-default-secondary"),
          secondaryHover: color("sds-color-background-default-secondary-hover"),
          tertiary: color("sds-color-background-default-tertiary"),
          tertiaryHover: color("sds-color-background-default-tertiary-hover"),
        },
        neutral: {
          default: color("sds-color-background-neutral-default"),
          hover: color("sds-color-background-neutral-hover"),
          secondary: color("sds-color-background-neutral-secondary"),
          secondaryHover: color("sds-color-background-neutral-secondary-hover"),
          tertiary: color("sds-color-background-neutral-tertiary"),
          tertiaryHover: color("sds-color-background-neutral-tertiary-hover"),
        },
        positive: {
          default: color("sds-color-background-positive-default"),
          hover: color("sds-color-background-positive-hover"),
          secondary: color("sds-color-background-positive-secondary"),
          secondaryHover: color("sds-color-background-positive-secondary-hover"),
          tertiary: color("sds-color-background-positive-tertiary"),
          tertiaryHover: color("sds-color-background-positive-tertiary-hover"),
        },
        warning: {
          default: color("sds-color-background-warning-default"),
          hover: color("sds-color-background-warning-hover"),
          secondary: color("sds-color-background-warning-secondary"),
          tertiary: color("sds-color-background-warning-tertiary"),
          tertiaryHover: color("sds-color-background-warning-tertiary-hover"),
        },
        danger: {
          default: color("sds-color-background-danger-default"),
          hover: color("sds-color-background-danger-hover"),
          secondary: color("sds-color-background-danger-secondary"),
          secondaryHover: color("sds-color-background-danger-secondary-hover"),
          tertiary: color("sds-color-background-danger-tertiary"),
          tertiaryHover: color("sds-color-background-danger-tertiary-hover"),
        },
        utilities: {
          measurement: color("sds-color-background-utilities-measurement"),
          scrim: colorWithAlphaVar("sds-color-background-utilities-scrim"),
          overlay: colorWithAlphaVar("sds-color-background-utilities-overlay"),
          blanket: colorWithAlphaVar("sds-color-background-utilities-blanket"),
        },
        disabled: {
          default: color("sds-color-background-disabled-default"),
        },
      },
      text: {
        default: {
          default: color("sds-color-text-default-default"),
          secondary: color("sds-color-text-default-secondary"),
          tertiary: color("sds-color-text-default-tertiary"),
        },
        brand: {
          default: color("sds-color-text-brand-default"),
          secondary: color("sds-color-text-brand-secondary"),
          tertiary: color("sds-color-text-brand-tertiary"),
          onBrand: color("sds-color-text-brand-on-brand"),
          onBrandSecondary: color("sds-color-text-brand-on-brand-secondary"),
          onBrandTertiary: color("sds-color-text-brand-on-brand-tertiary"),
        },
        neutral: {
          default: color("sds-color-text-neutral-default"),
          secondary: color("sds-color-text-neutral-secondary"),
          tertiary: color("sds-color-text-neutral-tertiary"),
          onNeutral: color("sds-color-text-neutral-on-neutral"),
          onNeutralSecondary: color("sds-color-text-neutral-on-neutral-secondary"),
          onNeutralTertiary: color("sds-color-text-neutral-on-neutral-tertiary"),
        },
        positive: {
          default: color("sds-color-text-positive-default"),
          secondary: color("sds-color-text-positive-secondary"),
          tertiary: color("sds-color-text-positive-tertiary"),
          onPositive: color("sds-color-text-positive-on-positive"),
          onPositiveSecondary: color("sds-color-text-positive-on-positive-secondary"),
          onPositiveTertiary: color("sds-color-text-positive-on-positive-tertiary"),
        },
        warning: {
          default: color("sds-color-text-warning-default"),
          secondary: color("sds-color-text-warning-secondary"),
          tertiary: color("sds-color-text-warning-tertiary"),
          onWarning: color("sds-color-text-warning-on-warning"),
          onWarningSecondary: color("sds-color-text-warning-on-warning-secondary"),
          onWarningTertiary: color("sds-color-text-warning-on-warning-tertiary"),
        },
        danger: {
          default: color("sds-color-text-danger-default"),
          secondary: color("sds-color-text-danger-secondary"),
          tertiary: color("sds-color-text-danger-tertiary"),
          onDanger: color("sds-color-text-danger-on-danger"),
          onDangerSecondary: color("sds-color-text-danger-on-danger-secondary"),
          onDangerTertiary: color("sds-color-text-danger-on-danger-tertiary"),
        },
        disabled: {
          default: color("sds-color-text-disabled-default"),
          onDisabled: color("sds-color-text-disabled-on-disabled"),
        },
      },
      border: {
        default: {
          default: color("sds-color-border-default-default"),
          secondary: color("sds-color-border-default-secondary"),
          tertiary: color("sds-color-border-default-tertiary"),
        },
        brand: {
          default: color("sds-color-border-brand-default"),
          secondary: color("sds-color-border-brand-secondary"),
          tertiary: color("sds-color-border-brand-tertiary"),
        },
        neutral: {
          default: color("sds-color-border-neutral-default"),
          secondary: color("sds-color-border-neutral-secondary"),
          tertiary: color("sds-color-border-neutral-tertiary"),
        },
        positive: {
          default: color("sds-color-border-positive-default"),
          secondary: color("sds-color-border-positive-secondary"),
          tertiary: color("sds-color-border-positive-tertiary"),
        },
        warning: {
          default: color("sds-color-border-warning-default"),
          secondary: color("sds-color-border-warning-secondary"),
          tertiary: color("sds-color-border-warning-tertiary"),
        },
        danger: {
          default: color("sds-color-border-danger-default"),
          secondary: color("sds-color-border-danger-secondary"),
          tertiary: color("sds-color-border-danger-tertiary"),
        },
        disabled: {
          default: color("sds-color-border-disabled-default"),
        },
        utilities: {
          swatch: colorWithAlphaVar("sds-color-border-utilities-swatch"),
        },
      },
      icon: {
        default: {
          default: color("sds-color-icon-default-default"),
          secondary: color("sds-color-icon-default-secondary"),
          tertiary: color("sds-color-icon-default-tertiary"),
        },
        brand: {
          default: color("sds-color-icon-brand-default"),
          secondary: color("sds-color-icon-brand-secondary"),
          onBrand: color("sds-color-icon-brand-on-brand"),
          onBrandSecondary: color("sds-color-icon-brand-on-brand-secondary"),
          onBrandTertiary: color("sds-color-icon-brand-on-brand-tertiary"),
        },
        neutral: {
          default: color("sds-color-icon-neutral-default"),
          secondary: color("sds-color-icon-neutral-secondary"),
          tertiary: color("sds-color-icon-neutral-tertiary"),
          onNeutral: color("sds-color-icon-neutral-on-neutral"),
          onNeutralSecondary: color("sds-color-icon-neutral-on-neutral-secondary"),
          onNeutralTertiary: color("sds-color-icon-neutral-on-neutral-tertiary"),
        },
        positive: {
          default: color("sds-color-icon-positive-default"),
          secondary: color("sds-color-icon-positive-secondary"),
          tertiary: color("sds-color-icon-positive-tertiary"),
          onPositive: color("sds-color-icon-positive-on-positive"),
          onPositiveSecondary: color("sds-color-icon-positive-on-positive-secondary"),
          onPositiveTertiary: color("sds-color-icon-positive-on-positive-tertiary"),
        },
        warning: {
          default: color("sds-color-icon-warning-default"),
          secondary: color("sds-color-icon-warning-secondary"),
          tertiary: color("sds-color-icon-warning-tertiary"),
          onWarning: color("sds-color-icon-warning-on-warning"),
          onWarningSecondary: color("sds-color-icon-warning-on-warning-secondary"),
          onWarningTertiary: color("sds-color-icon-warning-on-warning-tertiary"),
        },
        danger: {
          default: color("sds-color-icon-danger-default"),
          secondary: color("sds-color-icon-danger-secondary"),
          tertiary: color("sds-color-icon-danger-tertiary"),
          onDanger: color("sds-color-icon-danger-on-danger"),
          onDangerSecondary: color("sds-color-icon-danger-on-danger-secondary"),
          onDangerTertiary: color("sds-color-icon-danger-on-danger-tertiary"),
        },
        disabled: {
          default: color("sds-color-icon-disabled-default"),
        },
      },
      black: {
        100: colorWithAlphaVar("sds-color-black-100"),
        200: colorWithAlphaVar("sds-color-black-200"),
      },
    },
  },

  fontFamily: {
    sans: ["var(--sds-typography-body-font-family)", "system-ui", "sans-serif"],
    mono: ["var(--sds-typography-code-font-family)", "ui-monospace", "SFMono-Regular", "monospace"],
  },

  fontSize: {
    "sds-title-hero": "var(--sds-typography-title-hero-size)",
    "sds-title-page": "var(--sds-typography-title-page-size-base)",
    "sds-subtitle": "var(--sds-typography-subtitle-size-base)",
    "sds-heading": "var(--sds-typography-heading-size-base)",
    "sds-subheading": "var(--sds-typography-subheading-size-medium)",
    "sds-body": "var(--sds-typography-body-size-medium)",
    "sds-body-sm": "var(--sds-typography-body-size-small)",
    "sds-code": "var(--sds-typography-code-size-base)",
  },

  spacing: {
    100: "var(--sds-size-space-100)",
    200: "var(--sds-size-space-200)",
    300: "var(--sds-size-space-300)",
    400: "var(--sds-size-space-400)",
    600: "var(--sds-size-space-600)",
    800: "var(--sds-size-space-800)",
    1600: "var(--sds-size-space-1600)",
    2400: "var(--sds-size-space-2400)",
    4000: "var(--sds-size-space-4000)",
  },

  borderRadius: {
    100: "var(--sds-size-radius-100)",
    200: "var(--sds-size-radius-200)",
    400: "var(--sds-size-radius-400)",
    xl: "var(--sds-size-radius-xl)",
    full: "var(--sds-size-radius-full)",
  },
};

