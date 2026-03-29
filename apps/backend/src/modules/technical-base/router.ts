import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../../lib/prisma.js';

const router = Router();

const materialSchema = z.object({
  name: z.string().min(1),
  rho20: z.number().positive(),
  alpha: z.number().positive(),
  kFactor: z.number().positive()
});

router.get('/materials', async (_req, res) => {
  res.json(await prisma.conductorMaterial.findMany({ orderBy: { name: 'asc' } }));
});

router.post('/materials', async (req, res) => {
  const parsed = materialSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  res.status(201).json(await prisma.conductorMaterial.create({ data: parsed.data }));
});

router.get('/insulations', async (_req, res) => {
  res.json(await prisma.insulationType.findMany({ orderBy: { name: 'asc' } }));
});

router.get('/impedances', async (_req, res) => {
  res.json(await prisma.impedanceReference.findMany({ orderBy: { sectionMm2: 'asc' } }));
});

router.get('/devices', async (_req, res) => {
  res.json(await prisma.protectiveDevice.findMany({ orderBy: { manufacturer: 'asc' } }));
});

export default router;
