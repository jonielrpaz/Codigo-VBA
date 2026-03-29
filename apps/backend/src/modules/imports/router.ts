import { Router } from 'express';
import multer from 'multer';
import * as XLSX from 'xlsx';

const upload = multer({ storage: multer.memoryStorage() });
const router = Router();

router.post('/excel-preview', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Arquivo não enviado' });

  const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
  const firstSheet = workbook.SheetNames[0];
  const rows = XLSX.utils.sheet_to_json(workbook.Sheets[firstSheet], { defval: null });

  res.json({ sheet: firstSheet, totalRows: rows.length, preview: rows.slice(0, 20) });
});

export default router;
