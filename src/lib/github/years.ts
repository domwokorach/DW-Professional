/** The only calendar year offered in the period picker: the current one, derived from the clock (never hardcoded). */
export function selectableYears(availableYears: number[], now = new Date()): number[] {
  const current = now.getFullYear();
  return availableYears.includes(current) ? [current] : [];
}
