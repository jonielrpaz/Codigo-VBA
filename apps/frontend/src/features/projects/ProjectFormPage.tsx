import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const projectSchema = z.object({
  name: z.string().min(3, 'Nome do projeto é obrigatório'),
  client: z.string().optional(),
  technicalLead: z.string().optional(),
  company: z.string().optional()
});

type ProjectForm = z.infer<typeof projectSchema>;

export const ProjectFormPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<ProjectForm>({
    resolver: zodResolver(projectSchema)
  });

  return (
    <form onSubmit={handleSubmit(console.log)} className="bg-white p-6 rounded-xl shadow space-y-4">
      <h2 className="text-xl font-semibold">Dados do Projeto</h2>
      <input className="border rounded p-2 w-full" placeholder="Nome" {...register('name')} />
      {errors.name && <p className="text-red-600 text-sm">{errors.name.message}</p>}
      <input className="border rounded p-2 w-full" placeholder="Cliente" {...register('client')} />
      <input className="border rounded p-2 w-full" placeholder="Responsável técnico" {...register('technicalLead')} />
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Salvar projeto</button>
    </form>
  );
};
