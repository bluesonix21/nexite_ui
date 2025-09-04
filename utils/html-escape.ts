/**
 * @fileoverview HTML escaping utilities for preventing XSS attacks
 */

/**
 * Escape HTML special characters to prevent XSS
 */
export function escapeHtml(str: string | undefined | null): string {
  if (!str) return '';
  
  const htmlEscapeMap: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
    '/': '&#x2F;'
  };
  
  return String(str).replace(/[&<>"'\/]/g, (char) => htmlEscapeMap[char]);
}

/**
 * Sanitize URL to prevent javascript: and data: schemes
 */
export function sanitizeUrl(url: string | undefined | null): string {
  if (!url) return '#';
  
  const trimmedUrl = String(url).trim().toLowerCase();
  
  // Check for dangerous protocols
  if (trimmedUrl.startsWith('javascript:') || 
      trimmedUrl.startsWith('data:') || 
      trimmedUrl.startsWith('vbscript:')) {
    return '#';
  }
  
  return String(url);
}

/**
 * Escape HTML attribute value
 */
export function escapeAttr(str: string | undefined | null): string {
  if (!str) return '';
  return escapeHtml(str).replace(/"/g, '&quot;');
}