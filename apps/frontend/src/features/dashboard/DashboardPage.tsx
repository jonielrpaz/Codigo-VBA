export const DashboardPage = () => (
  <section>
    <h2 className="text-2xl font-semibold">Dashboard</h2>
    <p className="mt-2 text-slate-700">Visão geral dos projetos e indicadores de curto-circuito.</p>
    <div className="grid grid-cols-4 gap-4 mt-6">
      {['Projetos', 'Trechos', 'Não conformes', 'Último relatório'].map((card) => (
        <article key={card} className="bg-white rounded-xl p-4 shadow">
          <h3 className="font-medium">{card}</h3>
          <p className="text-2xl mt-2">--</p>
        </article>
      ))}
    </div>
  </section>
);
