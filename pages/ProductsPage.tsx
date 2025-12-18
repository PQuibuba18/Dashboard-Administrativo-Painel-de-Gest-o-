
import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { Product } from '../types';
import { storage } from '../services/storage';
import { ShoppingBag, Search, Plus, Trash2, Edit2, X, Tag, Package, AlertTriangle } from 'lucide-react';

interface ProductsPageProps {
  user: any;
  onLogout: () => void;
}

const ProductsPage: React.FC<ProductsPageProps> = ({ user, onLogout }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Product | null>(null);

  useEffect(() => {
    setProducts(storage.getProducts());
  }, []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (confirm('Remover este item do catálogo?')) {
      const updated = products.filter(p => p.id !== id);
      setProducts(updated);
      storage.saveProducts(updated);
    }
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const stock = Number(formData.get('stock'));
    
    const productData: Product = {
      id: editingItem?.id || `p${Date.now()}`,
      name: formData.get('name') as string,
      category: formData.get('category') as string,
      price: Number(formData.get('price')),
      stock: stock,
      status: stock > 10 ? 'In Stock' : stock > 0 ? 'Low Stock' : 'Out of Stock'
    };

    let updated;
    if (editingItem) {
      updated = products.map(p => p.id === editingItem.id ? productData : p);
    } else {
      updated = [...products, productData];
    }

    setProducts(updated);
    storage.saveProducts(updated);
    setIsModalOpen(false);
    setEditingItem(null);
  };

  return (
    <div className="flex bg-slate-950 min-h-screen">
      <Sidebar onLogout={onLogout} />
      
      <main className="flex-1 ml-64 min-h-screen overflow-x-hidden">
        <Navbar user={user} />
        
        <div className="p-8 max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Catálogo de Produtos</h2>
              <p className="text-slate-400">Gerencie seu inventário e precificação em tempo real.</p>
            </div>
            <button 
              onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/20 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span>Novo Produto</span>
            </button>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center">
              <div className="relative w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Pesquisar produtos..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 divide-x divide-y divide-slate-800">
              {filteredProducts.map((p) => (
                <div key={p.id} className="p-6 hover:bg-slate-800/20 transition-all group relative">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-slate-950 rounded-xl text-indigo-400 group-hover:scale-105 transition-transform border border-slate-800">
                      <Package className="w-6 h-6" />
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => { setEditingItem(p); setIsModalOpen(true); }} className="p-1.5 text-slate-500 hover:text-indigo-400 rounded-md transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(p.id)} className="p-1.5 text-slate-500 hover:text-red-400 rounded-md transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{p.category}</p>
                    <h3 className="text-lg font-bold text-slate-100">{p.name}</h3>
                  </div>

                  <div className="mt-6 flex justify-between items-end">
                    <div>
                      <p className="text-2xl font-black text-white">R$ {p.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className={`w-2 h-2 rounded-full ${
                          p.status === 'In Stock' ? 'bg-emerald-500' : p.status === 'Low Stock' ? 'bg-amber-500' : 'bg-red-500'
                        }`}></div>
                        <span className="text-xs font-medium text-slate-400">{p.stock} unidades em estoque</span>
                      </div>
                    </div>
                    
                    {p.stock <= 5 && p.stock > 0 && (
                      <div className="bg-amber-500/10 text-amber-500 p-2 rounded-lg" title="Estoque Crítico">
                        <AlertTriangle className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              {filteredProducts.length === 0 && (
                <div className="col-span-full py-20 flex flex-col items-center">
                  <ShoppingBag className="w-12 h-12 text-slate-700 mb-4" />
                  <p className="text-slate-400 font-medium text-lg">Nenhum produto em sua lista</p>
                  <p className="text-slate-600 text-sm">Adicione novos itens para começar a vender.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-xl font-bold text-white uppercase tracking-tight">Configurar Produto</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-500 hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-8 space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2 tracking-widest">Nome Comercial</label>
                <input name="name" defaultValue={editingItem?.name} required className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500" />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2 tracking-widest">Categoria</label>
                  <input name="category" defaultValue={editingItem?.category} required className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2 tracking-widest">Preço (R$)</label>
                  <input name="price" type="number" step="0.01" defaultValue={editingItem?.price} required className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2 tracking-widest">Qtd. em Estoque</label>
                <input name="stock" type="number" defaultValue={editingItem?.stock} required className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500" />
              </div>

              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-4 bg-slate-800 text-slate-300 font-bold rounded-2xl hover:bg-slate-700">
                  Voltar
                </button>
                <button type="submit" className="flex-1 px-4 py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/20 active:scale-95 transition-transform">
                  Confirmar Cadastro
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
