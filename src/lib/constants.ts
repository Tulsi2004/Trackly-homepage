export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "https://app.trackly.com";

export const APP_SIGNUP_URL = `${APP_URL}/signup`;
export const APP_LOGIN_URL = `${APP_URL}/login`;
export const DEMO_URL = `${APP_URL}/book-demo`;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Solutions", href: "#solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "#contact" },
] as const;

export const SITE_NAME = "Trackly";
