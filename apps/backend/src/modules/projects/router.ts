import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../../lib/prisma.js';
import { authMiddleware, AuthRequest } from '../../middleware/auth.js';

const router = Router();
router.use(authMiddleware);

const schema = z.object({
  name: z.string().min(3),
  client: z.string().optional(),
  technicalLead: z.string().optional(),
  company: z.string().optional(),
  nominalVoltage: z.number().positive().default(380),
  frequencyHz: z.number().positive().default(60),
  systemType: z.string().default('TN-S'),
  groundingType: z.string().default('TN-S'),
  shortCircuitMode: z.string().default('phase-neutral'),
  kappaCriteria: z.string().default('IEC 60909'),
  defaultOperatingTime: z.number().positive().default(0.2),
  safetyFactor: z.number().positive().default(1)
});

router.get('/', async (req: AuthRequest, res) => {
  const projects = await prisma.project.findMany({
    where: { userId: req.userId },
    include: { settings: true, _count: { select: { segments: true } } },
    orderBy: { updatedAt: 'desc' }
  });
  res.json(projects);
});

router.get('/:id', async (req: AuthRequest, res) => {
  const project = await prisma.project.findFirst({
    where: { id: req.params.id, userId: req.userId },
    include: { settings: true, segments: { orderBy: { number: 'asc' } } }
  });

  if (!project) return res.status(404).json({ message: 'Projeto não encontrado' });
  return res.json(project);
});

router.post('/', async (req: AuthRequest, res) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());

  const {
    nominalVoltage,
    frequencyHz,
    systemType,
    groundingType,
    shortCircuitMode,
    kappaCriteria,
    defaultOperatingTime,
    safetyFactor,
    ...projectData
  } = parsed.data;

  const project = await prisma.project.create({
    data: {
      ...projectData,
      userId: req.userId!,
      settings: {
        create: {
          nominalVoltage,
          frequencyHz,
          systemType,
          groundingType,
          shortCircuitMode,
          kappaCriteria,
          defaultOperatingTime,
          safetyFactor
        }
      },
      versions: {
        create: {
          version: 1,
          description: 'Versão inicial'
        }
      }
    },
    include: { settings: true }
  });

  res.status(201).json(project);
});

export default router;
