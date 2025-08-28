/**
 * Navigation component types
 */

export interface NavigationConfig {
  logoText?: string;
  logoUrl?: string;
  menuItems?: Array<{
    label: string;
    href: string;
    children?: Array<{ label: string; href: string }>;
  }>;
  ctaButton?: {
    label: string;
    href: string;
  };
}