import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { api } from '../../lib/api';

const projectSchema = z.object({
  name: z.string().min(3, 'Nome do projeto é obrigatório'),
  client: z.string().optional(),
  technicalLead: z.string().optional(),
  company: z.string().optional(),
  nominalVoltage: z.coerce.number().positive().default(380)
});

type ProjectForm = z.infer<typeof projectSchema>;

type Project = { id: string; name: string; _count?: { segments: number } };
type Segment = { id: string; number: number; description: string; lengthM: number; phaseSectionMm2: number; rOhmPerKm: number; xOhmPerKm: number };

export const ProjectFormPage = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string>();
  const [segments, setSegments] = useState<Segment[]>([]);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ProjectForm>({
    resolver: zodResolver(projectSchema),
    defaultValues: { nominalVoltage: 380 }
  });

  const selected = useMemo(() => projects.find((p) => p.id === selectedProjectId), [projects, selectedProjectId]);

  const loadProjects = async () => {
    const { data } = await api.get('/projects');
    setProjects(data);
    if (!selectedProjectId && data.length) setSelectedProjectId(data[0].id);
  };

  const loadSegments = async (projectId: string) => {
    const { data } = await api.get(`/segments/${projectId}`);
    setSegments(data);
  };

  useEffect(() => {
    loadProjects().catch(console.error);
  }, []);

  useEffect(() => {
    if (selectedProjectId) loadSegments(selectedProjectId).catch(console.error);
  }, [selectedProjectId]);

  const createProject = async (values: ProjectForm) => {
    await api.post('/projects', values);
    reset();
    await loadProjects();
  };

  const addSegment = async () => {
    if (!selectedProjectId) return;
    await api.post('/segments', {
      projectId: selectedProjectId,
      number: segments.length + 1,
      description: `Trecho ${segments.length + 1}`,
      lengthM: 20,
      phaseSectionMm2: 35,
      rOhmPerKm: 0.727,
      xOhmPerKm: 0.08
    });
    await loadSegments(selectedProjectId);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(createProject)} className="bg-white p-6 rounded-xl shadow space-y-4">
        <h2 className="text-xl font-semibold">Novo Projeto</h2>
        <input className="border rounded p-2 w-full" placeholder="Nome" {...register('name')} />
        {errors.name && <p className="text-red-600 text-sm">{errors.name.message}</p>}
        <div className="grid grid-cols-2 gap-3">
          <input className="border rounded p-2 w-full" placeholder="Cliente" {...register('client')} />
          <input className="border rounded p-2 w-full" placeholder="Responsável técnico" {...register('technicalLead')} />
        </div>
        <input className="border rounded p-2 w-full" placeholder="Empresa" {...register('company')} />
        <input className="border rounded p-2 w-full" placeholder="Tensão nominal" type="number" {...register('nominalVoltage')} />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Criar projeto</button>
      </form>

      <section className="bg-white p-6 rounded-xl shadow space-y-3">
        <h3 className="text-lg font-semibold">Projetos</h3>
        <select className="border rounded p-2" value={selectedProjectId} onChange={(e) => setSelectedProjectId(e.target.value)}>
          <option value="">Selecione</option>
          {projects.map((p) => <option value={p.id} key={p.id}>{p.name}</option>)}
        </select>
        {selected && <p className="text-sm text-slate-600">Projeto ativo: {selected.name}</p>}

        <div>
          <button onClick={addSegment} className="bg-slate-700 text-white px-4 py-2 rounded">Adicionar trecho padrão</button>
        </div>

        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-slate-100">
              <th className="border p-2">#</th><th className="border p-2">Descrição</th><th className="border p-2">L (m)</th><th className="border p-2">S (mm²)</th>
            </tr>
          </thead>
          <tbody>
            {segments.map((s) => (
              <tr key={s.id}><td className="border p-2">{s.number}</td><td className="border p-2">{s.description}</td><td className="border p-2">{s.lengthM}</td><td className="border p-2">{s.phaseSectionMm2}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};
