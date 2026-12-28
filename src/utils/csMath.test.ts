import { describe, it, expect } from 'vitest';
import {
  bitsToDecimal,
  decimalToBits,
  decimalToHex,
  byteToAsciiLabel,
  pixelGridToRows,
  evaluateGate,
  evaluateHalfAdder,
  bitsOfUncertainty,
  contrastRatio,
} from './csMath';
import { UNITS, WEEKS } from '../data/curriculum';
import { CFM_2027_OVERLAY } from '../data/cfm2027';
import { GUIDEPOSTS, RELATIONSHIPS } from '../data/framework';

describe('CS Math Utilities', () => {
  it('converts between 8-bit arrays, decimal, hex, and ASCII', () => {
    expect(bitsToDecimal([0, 1, 0, 0, 0, 0, 0, 1])).toBe(65);
    expect(decimalToBits(65)).toEqual([0, 1, 0, 0, 0, 0, 0, 1]);
    expect(decimalToBits(255)).toEqual([1, 1, 1, 1, 1, 1, 1, 1]);
    expect(decimalToHex(65)).toBe('0x41');
    expect(byteToAsciiLabel(65)).toBe("'A'");
    expect(byteToAsciiLabel(32)).toContain('SPACE');
  });

  it('encodes 5x5 pixel grids into 5-bit binary rows', () => {
    const rows = pixelGridToRows([
      [1, 0, 0, 0, 1],
      [0, 1, 0, 1, 0],
    ]);
    expect(rows).toEqual(['10001', '01010']);
  });

  it('evaluates Boolean logic gates and 1-bit Half-Adder accurately', () => {
    expect(evaluateGate('AND', true, true)).toBe(true);
    expect(evaluateGate('AND', true, false)).toBe(false);
    expect(evaluateGate('OR', false, true)).toBe(true);
    expect(evaluateGate('NOT', true, false)).toBe(false);
    expect(evaluateGate('XOR', true, true)).toBe(false);
    expect(evaluateGate('XOR', true, false)).toBe(true);
    expect(evaluateGate('NAND', true, true)).toBe(false);

    expect(evaluateHalfAdder(false, false)).toEqual({ sum: false, carry: false });
    expect(evaluateHalfAdder(true, false)).toEqual({ sum: true, carry: false });
    expect(evaluateHalfAdder(true, true)).toEqual({ sum: false, carry: true });
  });

  it('computes Shannon bits of uncertainty log2(N)', () => {
    expect(bitsOfUncertainty(16)).toBe(4);
    expect(bitsOfUncertainty(32)).toBe(5);
    expect(bitsOfUncertainty(1)).toBe(0);
  });

  it('computes WCAG contrast ratios accurately', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1);
    expect(contrastRatio('#1a2430', '#faf7f2')).toBeGreaterThan(12);
    expect(contrastRatio('#eef2f6', '#101720')).toBeGreaterThan(14);
  });
});

describe('Curriculum & Framework Data Integrity', () => {
  it('defines 4 units and 16 sequential weeks with Week 1–2 live lab links', () => {
    expect(UNITS).toHaveLength(4);
    expect(WEEKS).toHaveLength(16);
    expect(WEEKS[0].tuesday.labId).toBe('binary');
    expect(WEEKS[0].wednesday.labId).toBe('logic');
    expect(WEEKS[1].tuesday.labId).toBe('entropy');
    expect(WEEKS[1].wednesday.labId).toBe('truth-audit');
  });

  it('provides a decoupled CFM 2027 overlay for all 16 weeks', () => {
    for (let w = 1; w <= 16; w++) {
      expect(CFM_2027_OVERLAY[w]).toBeDefined();
      expect(CFM_2027_OVERLAY[w].reading.length).toBeGreaterThan(3);
    }
  });

  it('includes Elder Gong 3 Guideposts and 4 Core Relationships', () => {
    expect(GUIDEPOSTS).toHaveLength(3);
    expect(RELATIONSHIPS).toHaveLength(4);
  });
});
