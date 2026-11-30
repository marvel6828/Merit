/**
 * Shared amount formatting utilities for consistent number/currency presentation.
 * Replaces ad-hoc toFixed/string-concatenation formatting scattered across components.
 */

/**
 * Format a numeric amount with thousands separators and a bounded number of
 * fraction digits, trimming trailing zeros. Handles null/undefined, 0,
 * negative values, and very large numbers.
 */
export function formatAmount(
  amount: number | string | null | undefined,
  {
    maxFractionDigits = 2,
    placeholder = '—',
  }: { maxFractionDigits?: number; placeholder?: string } = {}
): string {
  if (amount === null || amount === undefined || amount === '') return placeholder;
  const n = typeof amount === 'string' ? Number(amount) : amount;
  if (!Number.isFinite(n)) return placeholder;

  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  }).format(n);
}
