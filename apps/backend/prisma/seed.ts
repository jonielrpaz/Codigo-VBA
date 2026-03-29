import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.conductorMaterial.createMany({
    data: [
      { name: 'Cobre', rho20: 0.01724, alpha: 0.00393, kFactor: 115 },
      { name: 'Alumínio', rho20: 0.02826, alpha: 0.00403, kFactor: 76 }
    ],
    skipDuplicates: true
  });

  await prisma.insulationType.createMany({
    data: [
      { name: 'PVC 70°C', maxTemp: 70 },
      { name: 'EPR 90°C', maxTemp: 90 },
      { name: 'XLPE 90°C', maxTemp: 90 }
    ],
    skipDuplicates: true
  });

  await prisma.impedanceReference.createMany({
    data: [
      { sectionMm2: 16, material: 'Cobre', insulation: 'PVC 70°C', rOhmPerKm: 1.15, xOhmPerKm: 0.08 },
      { sectionMm2: 35, material: 'Cobre', insulation: 'XLPE 90°C', rOhmPerKm: 0.524, xOhmPerKm: 0.08 }
    ],
    skipDuplicates: true
  });

  await prisma.protectiveDevice.createMany({
    data: [
      { manufacturer: 'Genérico', model: 'MCB-B16', curve: 'B', inA: 16, icnA: 6000, magneticRangeMinA: 48, magneticRangeMaxA: 80 },
      { manufacturer: 'Genérico', model: 'MCB-C32', curve: 'C', inA: 32, icnA: 10000, magneticRangeMinA: 160, magneticRangeMaxA: 320 }
    ],
    skipDuplicates: true
  });

  await prisma.normativeCriteria.createMany({
    data: [
      { code: 'NBR5410_TMAX', description: 'Tempo máximo para circuito terminal', value: 0.4 }
    ],
    skipDuplicates: true
  });
}

main().finally(() => prisma.$disconnect());
