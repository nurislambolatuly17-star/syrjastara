import qrcode from 'qrcode-generator';

/** Матрица QR-кода: строки из «1» и «0». Работает без сети. */
export function createQrMatrix(text: string): string[] {
  const code = qrcode(0, 'H');
  code.addData(text);
  code.make();
  const size = code.getModuleCount();
  return Array.from({ length: size }, (_, row) =>
    Array.from({ length: size }, (_, column) => (code.isDark(row, column) ? '1' : '0')).join(''),
  );
}
