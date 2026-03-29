import { useEffect, useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { api } from '../../lib/api';

type Project = { id: string; name: string };
type CalcResult = {
  id: string;
  number: number;
  description: string;
  ik3: number;
  ip: number;
  zAcc: number;
  thermalOk: boolean;
  breakingOk: boolean;
  magneticOk: boolean;
};

export const ResultsPage = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectId, setProjectId] = useState<string>('');
  const [results, setResults] = useState<CalcResult[]>([]);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    api.get('/projects').then(({ data }) => {
      setProjects(data);
      if (data.length) setProjectId(data[0].id);
    });
  }, []);

  useEffect(() => {
    if (!projectId) return;
    api.get(`/calculations/${projectId}`)
      .then(({ data }) => {
        setResults(data.results);
        setError('');
      })
      .catch((e) => setError(e?.response?.data?.message ?? 'Falha ao calcular'));
  }, [projectId]);

  const summary = useMemo(() => {
    if (!results.length) return null;
    return {
      maxIk3: Math.max(...results.map((r) => r.ik3)),
      maxIp: Math.max(...results.map((r) => r.ip)),
      nonCompliant: results.filter((r) => !(r.thermalOk && r.breakingOk && r.magneticOk)).length
    };
  }, [results]);

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Resultados</h2>
      <select className="border rounded p-2" value={projectId} onChange={(e) => setProjectId(e.target.value)}>
        {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>
      {error && <p className="text-red-600">{error}</p>}

      {summary && (
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded p-4 shadow">Maior Ik3: {summary.maxIk3.toFixed(1)} A</div>
          <div className="bg-white rounded p-4 shadow">Maior Ip: {summary.maxIp.toFixed(1)} A</div>
          <div className="bg-white rounded p-4 shadow">Não conformes: {summary.nonCompliant}</div>
        </div>
      )}

      <div className="bg-white rounded-xl p-4 shadow h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={results}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="number" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="ik3" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <table className="w-full text-sm border-collapse bg-white shadow rounded">
        <thead>
          <tr className="bg-slate-100"><th className="border p-2">Trecho</th><th className="border p-2">Ik3</th><th className="border p-2">Ip</th><th className="border p-2">Z acumulada</th><th className="border p-2">Status</th></tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr key={r.id}>
              <td className="border p-2">{r.number} - {r.description}</td>
              <td className="border p-2">{r.ik3.toFixed(1)}</td>
              <td className="border p-2">{r.ip.toFixed(1)}</td>
              <td className="border p-2">{r.zAcc.toFixed(4)}</td>
              <td className="border p-2">{r.thermalOk && r.breakingOk && r.magneticOk ? 'Conforme' : 'Não conforme'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};
