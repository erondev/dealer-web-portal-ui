/**
 * HTML Sanitization Utility
 * Uses DOMPurify to sanitize HTML content and prevent XSS attacks
 */

import DOMPurify, { type Config } from "dompurify";

/**
 * Sanitize HTML string to prevent XSS attacks
 * @param dirty - The HTML string to sanitize
 * @param config - Optional DOMPurify configuration
 * @returns Sanitized HTML string safe for rendering
 */
export function sanitizeHtml(dirty: string, config?: Config): string {
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: [
      "b",
      "i",
      "em",
      "strong",
      "a",
      "p",
      "br",
      "span",
      "div",
      "ul",
      "ol",
      "li",
    ],
    ALLOWED_ATTR: ["href", "class", "id", "target", "rel"],
    ALLOW_DATA_ATTR: false,
    ...config,
  });
}

/**
 * Sanitize HTML for use in v-html directive
 * @param html - The HTML string to sanitize
 * @returns Sanitized HTML
 */
export function vHtmlSanitize(html: string): string {
  return sanitizeHtml(html);
}

/**
 * Strip all HTML tags and return plain text
 * @param html - The HTML string
 * @returns Plain text without HTML tags
 */
export function stripHtml(html: string): string {
  return DOMPurify.sanitize(html, { ALLOWED_TAGS: [] });
}

export default {
  sanitizeHtml,
  vHtmlSanitize,
  stripHtml,
};
