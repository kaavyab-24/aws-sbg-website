// types/connect.ts
export type ConnectPlatform =
  | "linktree"
  | "discord"
  | "instagram"
  | "youtube"
  | "email"
  | "linkedin"
  | "link";

export interface ConnectLink {
  id: string;
  platform: ConnectPlatform;
  label: string;
  description?: string;
  /** Leave empty to hide the card until the link is ready. Use "mailto:you@example.com" for email. */
  href: string;
  /** Shown larger, spanning the full row. */
  featured?: boolean;
}

export interface ConnectData {
  eyebrow: string;
  title: string;
  description: string;
  links: ConnectLink[];
}
