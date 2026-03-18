/**
 * Truncate text to a maximum length, adding ellipsis if needed.
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
}

/**
 * Generate a unique ID.
 */
export function generateId(): string {
  return crypto.randomUUID();
}

/**
 * Parse a CBS date string into a standard format.
 * CBS uses various formats: YYYY-MM, YYYYMM, YYYY
 */
export function parseCBSDate(dateStr: string): string {
  const cleaned = dateStr.trim();

  // YYYYMM format
  if (/^\d{6}$/.test(cleaned)) {
    return `${cleaned.slice(0, 4)}-${cleaned.slice(4, 6)}`;
  }

  // YYYY-MM format (already good)
  if (/^\d{4}-\d{2}$/.test(cleaned)) {
    return cleaned;
  }

  // YYYY format
  if (/^\d{4}$/.test(cleaned)) {
    return cleaned;
  }

  return cleaned;
}

/**
 * Clean and normalize API response text.
 */
export function cleanApiText(text: string | null | undefined): string {
  if (!text) return '';
  return text.replace(/\s+/g, ' ').trim();
}
