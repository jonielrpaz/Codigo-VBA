import { Router } from 'express';
import { z } from 'zod';
import { authMiddleware, AuthRequest } from '../../middleware/auth.js';
import { prisma } from '../../lib/prisma.js';

const router = Router();
router.use(authMiddleware);

const segmentSchema = z.object({
  projectId: z.string().min(1),
  number: z.number().int().positive(),
  description: z.string().min(1),
  lengthM: z.number().positive(),
  phaseSectionMm2: z.number().positive(),
  neutralSectionMm2: z.number().positive().optional(),
  peSectionMm2: z.number().positive().optional(),
  rOhmPerKm: z.number().nonnegative(),
  xOhmPerKm: z.number().nonnegative(),
  protectiveDeviceId: z.string().optional(),
  notes: z.string().optional()
});

router.get('/:projectId', async (req: AuthRequest, res) => {
  const { projectId } = req.params;
  const project = await prisma.project.findFirst({ where: { id: projectId, userId: req.userId } });
  if (!project) return res.status(404).json({ message: 'Projeto não encontrado' });

  const segments = await prisma.segment.findMany({ where: { projectId }, orderBy: { number: 'asc' } });
  return res.json(segments);
});

router.post('/', async (req: AuthRequest, res) => {
  const parsed = segmentSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());

  const project = await prisma.project.findFirst({ where: { id: parsed.data.projectId, userId: req.userId } });
  if (!project) return res.status(404).json({ message: 'Projeto não encontrado' });

  const segment = await prisma.segment.create({ data: parsed.data });
  return res.status(201).json(segment);
});

router.delete('/:id', async (req: AuthRequest, res) => {
  const { id } = req.params;
  const existing = await prisma.segment.findUnique({ where: { id }, include: { project: true } });
  if (!existing || existing.project.userId !== req.userId) return res.status(404).json({ message: 'Trecho não encontrado' });

  await prisma.segment.delete({ where: { id } });
  return res.status(204).send();
});

export default router;
