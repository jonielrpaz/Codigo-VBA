import { Router } from 'express';
import { prisma } from '../../lib/prisma.js';

const router = Router();

router.get('/materials', async (_req, res) => {
  res.json(await prisma.conductorMaterial.findMany());
});

router.get('/insulations', async (_req, res) => {
  res.json(await prisma.insulationType.findMany());
});

router.get('/impedances', async (_req, res) => {
  res.json(await prisma.impedanceReference.findMany());
});

router.get('/devices', async (_req, res) => {
  res.json(await prisma.protectiveDevice.findMany());
});

export default router;
