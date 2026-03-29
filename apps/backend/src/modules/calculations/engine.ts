export interface CalculationSegmentInput {
  id: string;
  number: number;
  description: string;
  lengthM: number;
  rOhmPerKm: number;
  xOhmPerKm: number;
  phaseSectionMm2: number;
  tSeconds: number;
  icnA?: number;
  magneticMinA?: number;
  magneticMaxA?: number;
  kFactor: number;
}

export interface CalculationSettingsInput {
  voltageLL: number;
  voltageFN: number;
  monoShortCircuitMode: 'phase-neutral' | 'phase-pe';
}

export interface CalculationSegmentResult {
  id: string;
  number: number;
  description: string;
  r: number;
  x: number;
  z: number;
  rAcc: number;
  xAcc: number;
  zAcc: number;
  ik3: number;
  ik1: number;
  kappa: number;
  ip: number;
  i2t: number;
  i2tAdmissible: number;
  thermalOk: boolean;
  breakingOk: boolean;
  magneticOk: boolean;
  thermalMargin: number;
  breakingMargin: number;
  magneticMargin: number | null;
}

const assertPositive = (value: number, field: string) => {
  if (!Number.isFinite(value) || value <= 0) throw new Error(`${field} inválido`);
};

export const calculateShortCircuitByCumulativeImpedance = (
  segments: CalculationSegmentInput[],
  settings: CalculationSettingsInput
): CalculationSegmentResult[] => {
  assertPositive(settings.voltageLL, 'Tensão de linha');
  assertPositive(settings.voltageFN, 'Tensão fase-neutro');
  if (!segments.length) throw new Error('Dados insuficientes: sem trechos');

  let rAcc = 0;
  let xAcc = 0;

  return [...segments]
    .sort((a, b) => a.number - b.number)
    .map((segment) => {
      assertPositive(segment.lengthM, `Comprimento trecho ${segment.number}`);
      if (segment.phaseSectionMm2 <= 0) throw new Error(`Seção ausente trecho ${segment.number}`);
      if (segment.tSeconds <= 0) throw new Error(`Tempo inválido trecho ${segment.number}`);

      const r = (segment.rOhmPerKm * segment.lengthM) / 1000;
      const x = (segment.xOhmPerKm * segment.lengthM) / 1000;

      rAcc += r;
      xAcc += x;

      const z = Math.sqrt(r * r + x * x);
      const zAcc = Math.sqrt(rAcc * rAcc + xAcc * xAcc);
      if (zAcc === 0) throw new Error(`Divisão por zero trecho ${segment.number}`);

      const ik3 = settings.voltageLL / (Math.sqrt(3) * zAcc);
      const loopFactor = settings.monoShortCircuitMode === 'phase-pe' ? 1.05 : 1;
      const ik1 = settings.voltageFN / (zAcc * loopFactor);

      const rx = xAcc === 0 ? 999 : rAcc / xAcc;
      const kappa = 1.02 + 0.98 * Math.exp(-3 * rx);
      const ip = kappa * Math.sqrt(2) * ik3;

      const i2t = ik3 ** 2 * segment.tSeconds;
      const i2tAdmissible = (segment.kFactor * segment.phaseSectionMm2) ** 2;

      const thermalOk = i2t <= i2tAdmissible;
      const breakingOk = segment.icnA ? segment.icnA >= ik3 : true;
      const magneticOk =
        segment.magneticMinA != null && segment.magneticMaxA != null
          ? ik3 >= segment.magneticMinA && ik3 <= segment.magneticMaxA
          : true;

      return {
        id: segment.id,
        number: segment.number,
        description: segment.description,
        r,
        x,
        z,
        rAcc,
        xAcc,
        zAcc,
        ik3,
        ik1,
        kappa,
        ip,
        i2t,
        i2tAdmissible,
        thermalOk,
        breakingOk,
        magneticOk,
        thermalMargin: i2tAdmissible - i2t,
        breakingMargin: (segment.icnA ?? ik3) - ik3,
        magneticMargin:
          segment.magneticMinA != null && segment.magneticMaxA != null
            ? Math.min(ik3 - segment.magneticMinA, segment.magneticMaxA - ik3)
            : null
      };
    });
};
