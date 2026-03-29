import { Link, Outlet } from 'react-router-dom';

const links = [
  ['/', 'Dashboard'],
  ['/projects', 'Projetos'],
  ['/technical-base', 'Banco técnico'],
  ['/results', 'Resultados'],
  ['/report', 'Relatório'],
  ['/import', 'Importação Excel']
];

export const AppLayout = () => {
  return (
    <div className="min-h-screen grid grid-cols-[260px_1fr]">
      <aside className="bg-slate-900 text-slate-100 p-4">
        <h1 className="text-lg font-bold mb-6">Curto BT</h1>
        <nav className="space-y-2">
          {links.map(([to, label]) => (
            <Link key={to} className="block rounded px-3 py-2 hover:bg-slate-800" to={to}>
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
};
