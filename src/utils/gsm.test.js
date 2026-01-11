import { describe, it, expect } from 'vitest';
import { isUnicode, countChars, calculateParts, extended } from './gsm';

describe('GSM utils', () => {
  it('detects GSM encoding for simple ASCII', () => {
    expect(isUnicode('Hello World!')).toBe(false);
  });

  it('detects Unicode for non-GSM characters', () => {
    expect(isUnicode('こんにちは')).toBe(true);
  });

  it('considers extended characters as GSM (not Unicode)', () => {
    // extended chars like ^ should not mark message as Unicode
    expect(extended.includes('^')).toBe(true);
    expect(isUnicode('^')).toBe(false);
  });

  it('counts extended char as 2 characters', () => {
    expect(countChars('A^B')).toBe(4);
  });

  it('counts normal chars correctly', () => {
    expect(countChars('ABC')).toBe(3);
  });

  it('calculates parts for short GSM message (<=160) as 1', () => {
    const p = calculateParts('A'.repeat(20));
    expect(p.parts).toBe(1);
    expect(p.encoding).toBe('GSM');
  });

  it('calculates parts for long GSM message correctly', () => {
    const text = 'A'.repeat(200);
    const p = calculateParts(text);
    expect(p.encoding).toBe('GSM');
    expect(p.chars).toBe(text.length);
    expect(p.parts).toBe(Math.ceil(text.length / p.concatPer));
  });

  it('calculates parts for unicode message correctly', () => {
    const text = 'あ'.repeat(80);
    const p = calculateParts(text);
    expect(p.encoding).toBe('Unicode');
    expect(p.chars).toBe(text.length);
    expect(p.parts).toBe(Math.ceil(text.length / p.concatPer));
  });

 it('empty message has 0 chars and 0 parts', () => {
  const p = calculateParts('');
  expect(p.chars).toBe(0);
  expect(p.parts).toBe(0);
});

});
