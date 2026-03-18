/**
 * Check if a string contains Hebrew characters.
 */
export function containsHebrew(text: string): boolean {
  return /[\u0590-\u05FF]/.test(text);
}

/**
 * Translate common English column names to Hebrew for display.
 */
const columnTranslations: Record<string, string> = {
  name: 'שם',
  title: 'כותרת',
  description: 'תיאור',
  date: 'תאריך',
  year: 'שנה',
  month: 'חודש',
  value: 'ערך',
  count: 'כמות',
  total: 'סה"כ',
  average: 'ממוצע',
  population: 'אוכלוסייה',
  city: 'עיר',
  region: 'אזור',
  district: 'מחוז',
  category: 'קטגוריה',
  status: 'סטטוס',
  type: 'סוג',
  price: 'מחיר',
  percent: 'אחוז',
  change: 'שינוי',
  index: 'מדד',
  rate: 'שיעור',
  area: 'שטח',
  address: 'כתובת',
  organization: 'ארגון',
};

export function translateColumnName(name: string): string {
  const lower = name.toLowerCase();
  return columnTranslations[lower] || name;
}

/**
 * Format a number for Hebrew display (Western numerals with comma separators).
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('he-IL').format(value);
}

/**
 * Format currency in Israeli Shekels.
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('he-IL', {
    style: 'currency',
    currency: 'ILS',
  }).format(value);
}

/**
 * Format a date for Hebrew display (DD/MM/YYYY).
 */
export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('he-IL').format(d);
}

/**
 * Format a percentage.
 */
export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}
