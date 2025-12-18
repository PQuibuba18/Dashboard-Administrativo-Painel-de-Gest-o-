
import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import StatCard from '../components/Dashboard/StatCard';
import { Users, DollarSign, Package, ShoppingCart, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', sales: 4000, users: 2400 },
  { name: 'Fev', sales: 3000, users: 1398 },
  { name: 'Mar', sales: 2000, users: 9800 },
  { name: 'Abr', sales: 2780, users: 3908 },
  { name: 'Mai', sales: 1890, users: 4800 },
  { name: 'Jun', sales: 2390, users: 3800 },
  { name: 'Jul', sales: 3490, users: 4300 },
];

interface DashboardPageProps {
  user: any;
  onLogout: () => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ user, onLogout }) => {
  return (
    <div className="flex bg-slate-950 min-h-screen">
      <Sidebar onLogout={onLogout} />
      
      <main className="flex-1 ml-64 min-h-screen overflow-x-hidden">
        <Navbar user={user} />
        
        <div className="p-8 max-w-7xl mx-auto space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Olá, {user?.name}!</h2>
            <p className="text-slate-400">Aqui está o resumo do que está acontecendo na sua plataforma hoje.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard label="Usuários Ativos" value="12,543" change={12.5} icon={<Users />} />
            <StatCard label="Receita Mensal" value="R$ 48.200" change={8.2} icon={<DollarSign />} />
            <StatCard label="Novos Pedidos" value="1,240" change={-2.4} icon={<ShoppingCart />} />
            <StatCard label="Taxa de Conversão" value="4.8%" change={1.2} icon={<Activity />} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-lg font-bold text-white">Desempenho de Vendas</h3>
                  <p className="text-sm text-slate-400">Volume de vendas vs Novos usuários</p>
                </div>
                <select className="bg-slate-800 border-none text-slate-300 text-xs rounded-lg px-3 py-2 outline-none cursor-pointer">
                  <option>Últimos 7 dias</option>
                  <option>Últimos 30 dias</option>
                </select>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#64748b', fontSize: 12}} 
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#64748b', fontSize: 12}}
                    />
                    <Tooltip 
                      contentStyle={{backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px'}}
                      itemStyle={{color: '#e2e8f0'}}
                    />
                    <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-white mb-6">Atividade Recente</h3>
              <div className="space-y-6">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                      <Activity className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-200 font-medium">Nova venda realizada</p>
                      <p className="text-xs text-slate-500">Há {i * 10} minutos • Pedido #0{i}84</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-2 text-sm font-medium text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 rounded-xl transition-all">
                Ver todo o log
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
