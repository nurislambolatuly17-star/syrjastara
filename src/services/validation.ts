export const MIN_PASSWORD = 8;

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

// Без \p{L}: не все версии Hermes понимают такие регулярные выражения.
const isLetter = (char: string) => char.toLowerCase() !== char.toUpperCase();
const isLower = (char: string) => isLetter(char) && char === char.toLowerCase();
const isUpper = (char: string) => isLetter(char) && char === char.toUpperCase();
const isDigit = (char: string) => char >= '0' && char <= '9';
const isSpecial = (char: string) => !isLetter(char) && !isDigit(char) && char.trim() !== '';

/** Хотя бы два слова из двух и более букв: имя и фамилия. */
export function isFullName(value: string): boolean {
  const words = value.trim().split(/\s+/);
  return (
    words.length >= 2 &&
    words.every(
      (word) =>
        word.length >= 2 && [...word].every((char) => isLetter(char) || "'’-".includes(char)),
    )
  );
}

/** 0–4: длина, буквы разного регистра, цифры, спецсимволы. */
export function passwordStrength(value: string): number {
  if (value === '') return 0;
  const chars = [...value];
  const checks = [
    value.length >= MIN_PASSWORD,
    chars.some(isLower) && chars.some(isUpper),
    chars.some(isDigit),
    chars.some(isSpecial),
  ];
  return Math.max(1, checks.filter(Boolean).length);
}
