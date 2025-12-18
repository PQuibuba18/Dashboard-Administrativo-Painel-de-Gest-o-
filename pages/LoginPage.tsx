
import React, { useState, useEffect } from 'react';
import { ShieldCheck, ArrowRight, Loader2, AlertCircle } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [shake, setShake] = useState(false);

  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const triggerError = (msg: string) => {
    setError(msg);
    setShake(true);
    setTimeout(() => setShake(false), 400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      return triggerError('O email corporativo é obrigatório.');
    }
    if (!validateEmail(email)) {
      return triggerError('Por favor, insira um formato de email válido.');
    }
    if (!password) {
      return triggerError('A senha de acesso é obrigatória.');
    }
    if (password.length < 6) {
      return triggerError('A senha deve conter pelo menos 6 caracteres.');
    }

    setIsLoading(true);

    // Simulação de latência de rede e autenticação
    setTimeout(() => {
      // Regra fictícia para simular erro de credenciais (ex: senha não pode ser '1234567')
      if (password === '123123') {
        triggerError('Usuário ou senha incorretos. Verifique suas credenciais.');
        setIsLoading(false);
      } else {
        onLogin(email);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 relative overflow-hidden">
      {/* Decoração de fundo com gradientes suaves */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px]"></div>

      <div className={`w-full max-w-md relative z-10 transition-transform duration-200 ${shake ? 'animate-shake' : ''}`}>
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-600/20 mb-6 rotate-3 hover:rotate-0 transition-transform duration-300">
            <ShieldCheck className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight mb-2">QDashboard</h1>
          <p className="text-slate-400 text-center font-medium">Painel Administrativo Interno</p>
        </div>

        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-8 rounded-3xl shadow-2xl transition-all duration-300">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">Email Corporativo</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nome@empresa.com"
                disabled={isLoading}
                className={`w-full bg-slate-800/50 border rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 transition-all placeholder:text-slate-600 ${
                  error && !email ? 'border-red-500/50 ring-red-500/10' : 'border-slate-700 focus:ring-indigo-500/50 focus:border-indigo-500'
                }`}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-slate-300">Senha de Acesso</label>
                <button type="button" className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors">Esqueceu a senha?</button>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={isLoading}
                className={`w-full bg-slate-800/50 border rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 transition-all placeholder:text-slate-600 ${
                  error && !password ? 'border-red-500/50 ring-red-500/10' : 'border-slate-700 focus:ring-indigo-500/50 focus:border-indigo-500'
                }`}
              />
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-xl text-sm font-medium flex items-center gap-2 animate-in fade-in zoom-in duration-200">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="animate-pulse">Autenticando...</span>
                </>
              ) : (
                <>
                  <span>Entrar no Sistema</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-slate-500 text-xs leading-relaxed">
            Acesso restrito para funcionários autorizados.<br/>
            Para testes: senha deve ter no mínimo 6 caracteres.<br/>
            © 2023 QDashboard Admin.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
