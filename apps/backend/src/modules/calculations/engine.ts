export interface SegmentInput {
  lengthM: number;
  rKm: number;
  xKm: number;
  voltageLL: number;
  voltageFN: number;
  tSeconds: number;
  icn: number;
  magneticMin?: number;
  magneticMax?: number;
  kFactor: number;
  sectionMm2: number;
}

export interface SegmentResult {
  r: number;
  x: number;
  z: number;
  ik3: number;
  ik1: number;
  kappa: number;
  ip: number;
  i2t: number;
  i2tAdmissible: number;
  thermalOk: boolean;
  breakingOk: boolean;
  magneticOk: boolean;
}

export const calculateSegment = (input: SegmentInput): SegmentResult => {
  if (input.lengthM <= 0 || input.voltageLL <= 0 || input.tSeconds <= 0) {
    throw new Error('Dados insuficientes ou inválidos');
  }

  const r = (input.rKm * input.lengthM) / 1000;
  const x = (input.xKm * input.lengthM) / 1000;
  const z = Math.sqrt(r ** 2 + x ** 2);
  if (z === 0) throw new Error('Divisão por zero em impedância');

  const ik3 = input.voltageLL / (Math.sqrt(3) * z);
  const ik1 = input.voltageFN / z;

  const rx = x === 0 ? Number.POSITIVE_INFINITY : r / x;
  const kappa = 1.02 + 0.98 * Math.exp(-3 * rx);
  const ip = kappa * Math.sqrt(2) * ik3;

  const i2t = ik3 ** 2 * input.tSeconds;
  const i2tAdmissible = (input.kFactor * input.sectionMm2) ** 2;

  const thermalOk = i2t <= i2tAdmissible;
  const breakingOk = input.icn >= ik3;
  const magneticOk =
    input.magneticMin !== undefined && input.magneticMax !== undefined
      ? ik3 >= input.magneticMin && ik3 <= input.magneticMax
      : true;

  return { r, x, z, ik3, ik1, kappa, ip, i2t, i2tAdmissible, thermalOk, breakingOk, magneticOk };
};
