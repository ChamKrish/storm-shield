/**
 * StormShield — Translation Dictionary Integrity Unit Tests
 * 
 * Ensures all localization strings match between English and Hindi keys
 * to prevent runtime rendering failures.
 */

import { describe, it, expect } from 'vitest';
import { TRANSLATIONS } from './translations';

describe('Localization Translations Dictionary', () => {
  it('should have matching translation keys for English and Hindi', () => {
    const enKeys = Object.keys(TRANSLATIONS.en);
    const hiKeys = Object.keys(TRANSLATIONS.hi);

    // Verify both languages have the exact same number of keys
    expect(enKeys.length).toBe(hiKeys.length);

    // Verify every key in English exists in Hindi
    enKeys.forEach((key) => {
      expect(hiKeys).toContain(key);
      
      const enVal = TRANSLATIONS.en[key as keyof typeof TRANSLATIONS.en];
      const hiVal = TRANSLATIONS.hi[key as keyof typeof TRANSLATIONS.hi];

      // Verify the value is a valid non-empty string
      expect(typeof enVal).toBe('string');
      expect(enVal.length).toBeGreaterThan(0);
      expect(typeof hiVal).toBe('string');
      expect(hiVal.length).toBeGreaterThan(0);
    });
  });
});
