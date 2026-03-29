import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import authRouter from './modules/auth/router.js';
import projectRouter from './modules/projects/router.js';
import technicalBaseRouter from './modules/technical-base/router.js';
import importsRouter from './modules/imports/router.js';
import segmentsRouter from './modules/segments/router.js';
import calculationsRouter from './modules/calculations/router.js';
import reportsRouter from './modules/reports/router.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRouter);
app.use('/api/projects', projectRouter);
app.use('/api/segments', segmentsRouter);
app.use('/api/calculations', calculationsRouter);
app.use('/api/reports', reportsRouter);
app.use('/api/technical-base', technicalBaseRouter);
app.use('/api/imports', importsRouter);

app.listen(env.port, () => {
  console.log(`Backend running on :${env.port}`);
});
