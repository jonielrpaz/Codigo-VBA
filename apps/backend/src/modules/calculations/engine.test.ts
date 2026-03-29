import { describe, expect, it } from 'vitest';
import { calculateShortCircuitByCumulativeImpedance } from './engine.js';

describe('calculateShortCircuitByCumulativeImpedance', () => {
  it('calcula resultados com impedância acumulada', () => {
    const results = calculateShortCircuitByCumulativeImpedance(
      [
        {
          id: 's1',
          number: 1,
          description: 'Alimentador',
          lengthM: 10,
          rOhmPerKm: 0.727,
          xOhmPerKm: 0.08,
          phaseSectionMm2: 35,
          tSeconds: 0.2,
          icnA: 10000,
          magneticMinA: 100,
          magneticMaxA: 10000,
          kFactor: 115
        },
        {
          id: 's2',
          number: 2,
          description: 'Carga',
          lengthM: 20,
          rOhmPerKm: 0.727,
          xOhmPerKm: 0.08,
          phaseSectionMm2: 35,
          tSeconds: 0.2,
          icnA: 10000,
          magneticMinA: 100,
          magneticMaxA: 10000,
          kFactor: 115
        }
      ],
      {
        voltageLL: 380,
        voltageFN: 220,
        monoShortCircuitMode: 'phase-neutral'
      }
    );

    expect(results).toHaveLength(2);
    expect(results[1].zAcc).toBeGreaterThan(results[0].zAcc);
    expect(results[1].ik3).toBeLessThan(results[0].ik3);
  });

  it('valida tensão inválida', () => {
    expect(() =>
      calculateShortCircuitByCumulativeImpedance(
        [
          {
            id: 's1',
            number: 1,
            description: 'A',
            lengthM: 10,
            rOhmPerKm: 0.7,
            xOhmPerKm: 0.08,
            phaseSectionMm2: 35,
            tSeconds: 0.2,
            kFactor: 115
          }
        ],
        { voltageLL: 0, voltageFN: 220, monoShortCircuitMode: 'phase-neutral' }
      )
    ).toThrow();
  });
});
