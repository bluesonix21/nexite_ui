/**
 * Media component types
 */

export interface MediaConfig {
  images?: Array<{ src: string; alt: string; caption?: string }>;
  videos?: Array<{ src: string; poster?: string; title?: string }>;
}