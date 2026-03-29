import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, register } = useAuthStore();
  const [email, setEmail] = useState('engenharia@demo.com');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState<string>();

  const onLogin = async () => {
    try {
      setError(undefined);
      await login(email, password);
      navigate('/projects');
    } catch {
      setError('Falha no login. Verifique credenciais.');
    }
  };

  const onRegister = async () => {
    try {
      setError(undefined);
      await register(email, password);
      await login(email, password);
      navigate('/projects');
    } catch {
      setError('Falha ao registrar.');
    }
  };

  return (
    <section className="max-w-md mx-auto mt-24 bg-white p-6 rounded-xl shadow space-y-3">
      <h2 className="text-2xl font-semibold">Acesso</h2>
      <input className="border rounded p-2 w-full" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className="border rounded p-2 w-full" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex gap-2">
        <button onClick={onLogin} className="bg-blue-600 text-white px-4 py-2 rounded">Entrar</button>
        <button onClick={onRegister} className="bg-slate-700 text-white px-4 py-2 rounded">Registrar</button>
      </div>
    </section>
  );
};
