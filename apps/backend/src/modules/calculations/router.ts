import { Router } from 'express';
import { authMiddleware, AuthRequest } from '../../middleware/auth.js';
import { prisma } from '../../lib/prisma.js';
import { calculateShortCircuitByCumulativeImpedance } from './engine.js';

const router = Router();
router.use(authMiddleware);

router.get('/:projectId', async (req: AuthRequest, res) => {
  const { projectId } = req.params;

  const project = await prisma.project.findFirst({
    where: { id: projectId, userId: req.userId },
    include: {
      settings: true,
      segments: {
        include: { material: true, protectiveDevice: true },
        orderBy: { number: 'asc' }
      }
    }
  });

  if (!project) return res.status(404).json({ message: 'Projeto não encontrado' });
  if (!project.settings) return res.status(400).json({ message: 'Configurações de cálculo ausentes' });

  try {
    const results = calculateShortCircuitByCumulativeImpedance(
      project.segments.map((segment) => ({
        id: segment.id,
        number: segment.number,
        description: segment.description,
        lengthM: segment.lengthM,
        rOhmPerKm: segment.rOhmPerKm,
        xOhmPerKm: segment.xOhmPerKm,
        phaseSectionMm2: segment.phaseSectionMm2,
        tSeconds: project.settings!.defaultOperatingTime,
        icnA: segment.protectiveDevice?.icnA,
        magneticMinA: segment.protectiveDevice?.magneticRangeMinA ?? undefined,
        magneticMaxA: segment.protectiveDevice?.magneticRangeMaxA ?? undefined,
        kFactor: segment.material?.kFactor ?? 115
      })),
      {
        voltageLL: project.settings.nominalVoltage,
        voltageFN: project.settings.nominalVoltage / Math.sqrt(3),
        monoShortCircuitMode:
          project.settings.shortCircuitMode === 'phase-pe' ? 'phase-pe' : 'phase-neutral'
      }
    );

    return res.json({ projectId, results });
  } catch (error) {
    return res.status(400).json({
      message: error instanceof Error ? error.message : 'Falha de cálculo'
    });
  }
});

export default router;
