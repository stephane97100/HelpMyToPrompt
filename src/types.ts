export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  bgColor: string;   // hex standard
  textColor: string; // hex standard
  accentColor: string; // hex standard
  fontFamily: string; // Tailwind class or string description
  styleNotes: string; // explanation
}

export type CSSFramework = "tailwind" | "bootstrap" | "advantix" | "custom";

export interface AnimationChoice {
  id: string;
  name: string;
  description: string;
  active: boolean;
}

export interface PageSectionConfig {
  header: boolean;
  carousel: boolean;
  cards: boolean;
  contact: boolean;
  features: boolean;
  pricing: boolean;
  footer: boolean;
}

export interface PageConfig {
  title: string;
  slug: string;
  sections: PageSectionConfig;
}

export interface SitemapItem {
  id: string;
  title: string;
  level: 1 | 2; // 1 = main link, 2 = submenu of preceding level 1
  parentId?: string;
}

export interface FileStatus {
  name: string;
  exists: boolean;
  permissions: string;
  isWritable: boolean;
  isReadable: boolean;
  errorMsg: string | null;
}
