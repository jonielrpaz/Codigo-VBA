import { Router } from 'express';
import { authMiddleware, AuthRequest } from '../../middleware/auth.js';
import { prisma } from '../../lib/prisma.js';
import { calculateShortCircuitByCumulativeImpedance } from '../calculations/engine.js';

const router = Router();
router.use(authMiddleware);

router.get('/:projectId/html', async (req: AuthRequest, res) => {
  const { projectId } = req.params;
  const project = await prisma.project.findFirst({
    where: { id: projectId, userId: req.userId },
    include: {
      settings: true,
      segments: { include: { material: true, protectiveDevice: true }, orderBy: { number: 'asc' } }
    }
  });

  if (!project || !project.settings) return res.status(404).json({ message: 'Projeto/configuração não encontrado' });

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
      monoShortCircuitMode: project.settings.shortCircuitMode === 'phase-pe' ? 'phase-pe' : 'phase-neutral'
    }
  );

  const html = `<!doctype html><html><body><h1>Relatório Técnico - ${project.name}</h1>
  <h2>Metodologia</h2><p>Método das impedâncias cumulativas para cálculo de Ik3/Ik1, Ip e verificações.</p>
  <table border="1" cellspacing="0" cellpadding="4"><tr><th>Trecho</th><th>Ik3 (A)</th><th>Ik1 (A)</th><th>Térmico</th><th>Interrupção</th><th>Magnético</th></tr>
  ${results
    .map(
      (r) => `<tr><td>${r.number}</td><td>${r.ik3.toFixed(1)}</td><td>${r.ik1.toFixed(1)}</td><td>${r.thermalOk ? 'OK' : 'NOK'}</td><td>${r.breakingOk ? 'OK' : 'NOK'}</td><td>${r.magneticOk ? 'OK' : 'NOK'}</td></tr>`
    )
    .join('')}
  </table></body></html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.send(html);
});

export default router;
