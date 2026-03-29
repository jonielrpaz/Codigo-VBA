import { describe, expect, it } from 'vitest';
import { calculateSegment } from './engine.js';

describe('calculateSegment', () => {
  it('calcula curto e verificações', () => {
    const result = calculateSegment({
      lengthM: 20,
      rKm: 0.727,
      xKm: 0.08,
      voltageLL: 380,
      voltageFN: 220,
      tSeconds: 0.2,
      icn: 10_000,
      magneticMin: 100,
      magneticMax: 10_000,
      kFactor: 115,
      sectionMm2: 35
    });

    expect(result.ik3).toBeGreaterThan(0);
    expect(result.thermalOk).toBeTypeOf('boolean');
  });
});
