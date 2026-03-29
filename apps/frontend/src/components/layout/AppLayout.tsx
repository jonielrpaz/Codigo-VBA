import { Link, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

const links = [
  ['/', 'Dashboard'],
  ['/projects', 'Projetos'],
  ['/technical-base', 'Banco técnico'],
  ['/results', 'Resultados'],
  ['/report', 'Relatório'],
  ['/import', 'Importação Excel']
];

export const AppLayout = () => {
  const { email, logout } = useAuthStore();

  return (
    <div className="min-h-screen grid grid-cols-[260px_1fr]">
      <aside className="bg-slate-900 text-slate-100 p-4 flex flex-col">
        <h1 className="text-lg font-bold mb-2">Curto BT</h1>
        <p className="text-xs text-slate-300 mb-6">{email}</p>
        <nav className="space-y-2 flex-1">
          {links.map(([to, label]) => (
            <Link key={to} className="block rounded px-3 py-2 hover:bg-slate-800" to={to}>
              {label}
            </Link>
          ))}
        </nav>
        <button className="bg-slate-700 rounded px-3 py-2" onClick={logout}>Sair</button>
      </aside>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
};
