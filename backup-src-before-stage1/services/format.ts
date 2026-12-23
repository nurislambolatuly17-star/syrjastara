/** 1240 → «1 240» с неразрывным пробелом. */
export function formatNumber(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
}
