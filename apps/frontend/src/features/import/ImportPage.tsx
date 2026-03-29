import { useState } from 'react';
import { api } from '../../lib/api';

export const ImportPage = () => {
  const [rows, setRows] = useState<any[]>([]);
  const [sheet, setSheet] = useState('');
  const [error, setError] = useState('');

  const upload = async (file?: File) => {
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    try {
      const { data } = await api.post('/imports/excel-preview', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSheet(data.sheet);
      setRows(data.preview ?? []);
      setError('');
    } catch (e: any) {
      setError(e?.response?.data?.message ?? 'Erro ao importar');
    }
  };

  return (
    <section className="bg-white p-6 rounded-xl shadow space-y-3">
      <h2 className="text-2xl font-semibold">Importação Excel</h2>
      <input type="file" accept=".xlsx,.xls" onChange={(e) => upload(e.target.files?.[0])} className="block" />
      {error && <p className="text-red-600">{error}</p>}
      {sheet && <p className="text-slate-700">Aba: {sheet} | linhas prévias: {rows.length}</p>}
      {rows.length > 0 && <pre className="bg-slate-100 p-3 rounded overflow-auto text-xs">{JSON.stringify(rows, null, 2)}</pre>}
    </section>
  );
};
