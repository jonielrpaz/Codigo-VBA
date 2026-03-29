import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const data = [
  { trecho: 'T1', ik3: 9000 },
  { trecho: 'T2', ik3: 7200 },
  { trecho: 'T3', ik3: 5100 }
];

export const ResultsPage = () => (
  <section className="space-y-4">
    <h2 className="text-2xl font-semibold">Resultados</h2>
    <div className="bg-white rounded-xl p-4 shadow h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="trecho" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="ik3" fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </section>
);
