import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  ChefHat, 
  AlertCircle, 
  TrendingUp, 
  TrendingDown, 
  ExternalLink,
  MoreVertical,
  Import,
  Target
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { formatCurrency } from '../utils';
import { Link } from 'react-router-dom';

export default function Recipes() {
  const { tenant, token } = useAuth();
  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch('/api/recipes', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setRecipes(data))
    .finally(() => setLoading(false));
  }, [token]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Recipes</h2>
          <p className="text-slate-400 mt-1">Build your menu and optimize for maximum contribution margin.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link 
            to="/app/recipes/import"
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-bold transition-all"
          >
            <Import size={18} />
            Bulk Import
          </Link>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-emerald-600/20 transition-all">
            <Plus size={18} />
            New Recipe
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Avg. Food Cost</p>
          <p className="text-2xl font-bold text-white">28.4%</p>
          <div className="mt-2 flex items-center gap-1 text-emerald-500 text-xs font-bold">
            <TrendingDown size={14} />
            <span>-1.2% from last month</span>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Target Margin</p>
          <p className="text-2xl font-bold text-white">{tenant?.target_margin}%</p>
          <div className="mt-2 flex items-center gap-1 text-slate-500 text-xs font-bold">
            <Target size={14} />
            <span>System baseline</span>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Protected Items</p>
          <p className="text-2xl font-bold text-white">14</p>
          <div className="mt-2 flex items-center gap-1 text-emerald-500 text-xs font-bold">
            <AlertCircle size={14} />
            <span>Price locked items</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center bg-slate-900 p-4 rounded-2xl border border-slate-800">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text" 
            placeholder="Search recipes by name or category..." 
            className="w-full bg-slate-800 border-none rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <select className="bg-slate-800 border-none rounded-xl px-4 py-2.5 text-sm text-slate-300 focus:ring-2 focus:ring-emerald-500 transition-all">
            <option>All Categories</option>
            <option>Main Course</option>
            <option>Appetizers</option>
            <option>Desserts</option>
            <option>Beverages</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-sm font-bold border border-slate-700 transition-all">
            <Filter size={18} />
            Filters
          </button>
        </div>
      </div>

      {/* Recipe Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 text-center">
            <ChefHat className="text-emerald-500 animate-bounce mx-auto mb-4" size={48} />
            <p className="text-slate-500 font-bold">Loading your kitchen...</p>
          </div>
        ) : recipes.length === 0 ? (
          <div className="col-span-full py-20 text-center bg-slate-900 rounded-2xl border border-dashed border-slate-800">
            <ChefHat className="text-slate-700 mx-auto mb-4" size={64} />
            <p className="text-slate-400 font-bold text-xl">No recipes yet</p>
            <p className="text-slate-500 mb-8">Start by adding a single recipe or use the bulk import wizard.</p>
            <div className="flex items-center justify-center gap-4">
              <Link to="/app/recipes/import" className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition-all">
                Bulk Import
              </Link>
              <button className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all">
                Add Manually
              </button>
            </div>
          </div>
        ) : (
          recipes.map((recipe) => {
            const margin = ((recipe.selling_price - recipe.food_cost) / recipe.selling_price) * 100;
            const isLowMargin = margin < (recipe.target_margin || tenant?.target_margin || 70);

            return (
              <div key={recipe.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-emerald-500/30 transition-all group">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded-full mb-2 inline-block">
                        {recipe.category}
                      </span>
                      <h3 className="text-lg font-bold text-white group-hover:text-emerald-500 transition-colors">{recipe.name}</h3>
                    </div>
                    <button className="p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg">
                      <MoreVertical size={18} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-3 bg-slate-800/50 rounded-xl">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Selling Price</p>
                      <p className="text-lg font-bold text-white">{formatCurrency(recipe.selling_price, tenant?.currency)}</p>
                    </div>
                    <div className="p-3 bg-slate-800/50 rounded-xl">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Food Cost</p>
                      <p className="text-lg font-bold text-white">{formatCurrency(recipe.food_cost, tenant?.currency)}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400 font-medium">Profit Margin</span>
                      <span className={`text-sm font-bold ${isLowMargin ? 'text-red-500' : 'text-emerald-500'}`}>
                        {margin.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${isLowMargin ? 'bg-red-500' : 'bg-emerald-500'}`} 
                        style={{ width: `${Math.min(margin, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-800/30 border-t border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {isLowMargin && (
                      <div className="flex items-center gap-1 text-red-500 text-[10px] font-bold uppercase tracking-wider">
                        <AlertCircle size={12} />
                        <span>Low Margin</span>
                      </div>
                    )}
                  </div>
                  <button className="text-xs font-bold text-emerald-500 hover:underline flex items-center gap-1">
                    Details <ExternalLink size={12} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
