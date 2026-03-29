import { useEffect, useState } from 'react';
import { api } from '../../lib/api';

export const ReportPage = () => {
  const [projects, setProjects] = useState<Array<{ id: string; name: string }>>([]);
  const [projectId, setProjectId] = useState('');
  const [html, setHtml] = useState('');

  useEffect(() => {
    api.get('/projects').then(({ data }) => {
      setProjects(data);
      if (data.length) setProjectId(data[0].id);
    });
  }, []);

  const generate = async () => {
    if (!projectId) return;
    const { data } = await api.get(`/reports/${projectId}/html`);
    setHtml(data);
  };

  return (
    <section className="space-y-3">
      <h2 className="text-2xl font-semibold">Relatório Técnico</h2>
      <div className="flex gap-2 items-center">
        <select className="border rounded p-2" value={projectId} onChange={(e) => setProjectId(e.target.value)}>
          {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <button onClick={generate} className="bg-slate-800 text-white px-4 py-2 rounded">Gerar HTML</button>
      </div>
      {html && <iframe title="Relatório" className="w-full h-[600px] bg-white rounded shadow" srcDoc={html} />}
    </section>
  );
};
