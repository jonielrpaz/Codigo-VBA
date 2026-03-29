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
  company: z.string().optional()
});

router.get('/', async (req: AuthRequest, res) => {
  const projects = await prisma.project.findMany({ where: { userId: req.userId } });
  res.json(projects);
});

router.post('/', async (req: AuthRequest, res) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());

  const project = await prisma.project.create({
    data: { ...parsed.data, userId: req.userId! }
  });

  res.status(201).json(project);
});

export default router;
