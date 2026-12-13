export type ButtonVariant = "primary" | "ghost" | "light" | "link";

export interface ButtonItem {
  label: string;
  href: string;
  style?: ButtonVariant;
}

export const isExternalLink = (href: string): boolean =>
  /^https?:\/\//.test(href);

export const buttonClass = (variant: ButtonVariant = "primary"): string =>
  variant === "link" ? "text-link" : `btn btn--${variant}`;
