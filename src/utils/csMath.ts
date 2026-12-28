export type GateType = 'AND' | 'OR' | 'NOT' | 'XOR' | 'NAND';

/** Convert an array of 8 bits (MSB first) to an unsigned integer (0..255). */
export function bitsToDecimal(bits: readonly number[]): number {
  return bits.reduce((acc, bit) => (acc << 1) | (bit ? 1 : 0), 0);
}

/** Convert an integer (0..255) to an 8-bit array (MSB first). */
export function decimalToBits(value: number): number[] {
  const clamped = Math.max(0, Math.min(255, Math.floor(value)));
  return Array.from({ length: 8 }, (_, idx) => (clamped >> (7 - idx)) & 1);
}

/** Convert an integer (0..255) to uppercase 2-digit hex (e.g., 65 -> "0x41"). */
export function decimalToHex(value: number): string {
  const clamped = Math.max(0, Math.min(255, Math.floor(value)));
  return `0x${clamped.toString(16).toUpperCase().padStart(2, '0')}`;
}

/** Return printable ASCII description for a byte (0..255). */
export function byteToAsciiLabel(value: number): string {
  if (value >= 33 && value <= 126) {
    return `'${String.fromCharCode(value)}'`;
  }
  if (value === 32) return "' ' (SPACE)";
  if (value === 10) return 'LF (Newline)';
  if (value === 0) return 'NUL';
  return 'Control / Extended';
}

/** Convert a 5x5 boolean/number matrix to five 5-bit binary strings. */
export function pixelGridToRows(grid: readonly (readonly number[])[]): string[] {
  return grid.map((row) => row.map((cell) => (cell ? '1' : '0')).join(''));
}

/** Evaluate a classic Boolean logic gate. */
export function evaluateGate(gate: GateType, a: boolean, b: boolean): boolean {
  switch (gate) {
    case 'AND':
      return a && b;
    case 'OR':
      return a || b;
    case 'NOT':
      return !a;
    case 'XOR':
      return a !== b;
    case 'NAND':
      return !(a && b);
  }
}

/** Evaluate a 1-bit Half-Adder (Sum = A XOR B, Carry = A AND B). */
export function evaluateHalfAdder(a: boolean, b: boolean): { sum: boolean; carry: boolean } {
  return {
    sum: evaluateGate('XOR', a, b),
    carry: evaluateGate('AND', a, b),
  };
}

/** Shannon information in bits needed to distinguish `count` equally likely outcomes: log2(count). */
export function bitsOfUncertainty(count: number): number {
  if (count <= 1) return 0;
  return Math.log2(count);
}

/** Compute relative luminance of a #RRGGBB hex color for WCAG contrast checks. */
export function hexToLuminance(hex: string): number {
  const clean = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return 0;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

/** Compute WCAG 2.1 contrast ratio between two #RRGGBB hex colors (1.0 .. 21.0). */
export function contrastRatio(hexA: string, hexB: string): number {
  const lumA = hexToLuminance(hexA);
  const lumB = hexToLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}
