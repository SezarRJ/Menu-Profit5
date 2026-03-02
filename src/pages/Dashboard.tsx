import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  AlertCircle, 
  TrendingDown, 
  TrendingUp, 
  Zap, 
  ArrowRight,
  ChevronRight,
  UtensilsCrossed,
  Target,
  AlertTriangle
} from 'lucide-react';
import { formatCurrency } from '../utils';

const StatCard = ({ title, value, subtitle, icon: Icon, color }: any) => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all group">
    <div className="flex items-start justify-between mb-4">
      <div className={`p-3 rounded-xl bg-${color}-500/10 text-${color}-500 group-hover:scale-110 transition-transform`}>
        <Icon size={24} />
      </div>
    </div>
    <h3 className="text-slate-400 text-sm font-medium mb-1">{title}</h3>
    <div className="flex items-baseline gap-2">
      <span className="text-3xl font-bold text-white tracking-tight">{value}</span>
    </div>
    <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
      {subtitle}
    </p>
  </div>
);

export default function Dashboard() {
  const { tenant } = useAuth();

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Welcome back, {tenant?.name}</h2>
          <p className="text-slate-400 mt-1">Here's what's happening with your margins today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-bold transition-all">
            Export Report
          </button>
          <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-emerald-600/20 transition-all">
            New Recipe
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Low Margin Recipes" 
          value="12" 
          subtitle="Recipes below 65% target" 
          icon={TrendingDown} 
          color="red" 
        />
        <StatCard 
          title="Overhead per Plate" 
          value={formatCurrency(2.45, tenant?.currency)} 
          subtitle="Based on 1,200 monthly plates" 
          icon={UtensilsCrossed} 
          color="blue" 
        />
        <StatCard 
          title="Ingredient Spikes" 
          value="4" 
          subtitle="Price increases > 10% this week" 
          icon={AlertCircle} 
          color="orange" 
        />
        <StatCard 
          title="Market Mispricing" 
          value="7" 
          subtitle="Items > 15% off market avg" 
          icon={Target} 
          color="emerald" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI Recommendations Feed */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Zap className="text-emerald-500" size={20} />
              AI Profit Recommendations
            </h3>
            <button className="text-emerald-500 text-sm font-bold hover:underline">View All</button>
          </div>

          <div className="space-y-4">
            {[
              {
                type: 'IncreasePrice',
                target: 'Wagyu Burger',
                reason: 'Ingredient cost for "Australian Wagyu" increased by 18%. Current margin is 42% (Target: 70%).',
                impact: '+$450/mo',
                confidence: 94
              },
              {
                type: 'Promote',
                target: 'Truffle Fries',
                reason: 'High contribution margin (82%) but low sales volume. Suggest bundling with main dishes.',
                impact: '+$280/mo',
                confidence: 88
              },
              {
                type: 'SupplierChange',
                target: 'Cooking Oil',
                reason: 'Local Supplier B offers same quality for 12% less. Potential annual saving: $1,200.',
                impact: '+$100/mo',
                confidence: 91
              }
            ].map((rec, i) => (
              <div key={i} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/30 transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                      <TrendingUp size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{rec.type}: {rec.target}</h4>
                      <p className="text-xs text-slate-500">Confidence: {rec.confidence}%</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-emerald-500 font-bold">{rec.impact}</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Est. Impact</p>
                  </div>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  {rec.reason}
                </p>
                <div className="flex items-center gap-3">
                  <button className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-bold transition-all">
                    Approve & Create Action
                  </button>
                  <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-sm font-bold transition-all">
                    Dismiss
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          {/* Quick Actions */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Import Recipes', icon: ChevronRight },
                { label: 'Update Prices', icon: ChevronRight },
                { label: 'Add Expense', icon: ChevronRight },
                { label: 'Risk Radar', icon: ChevronRight },
              ].map((action, i) => (
                <button key={i} className="flex flex-col items-center justify-center p-4 bg-slate-800/50 hover:bg-slate-800 rounded-xl border border-slate-700/50 hover:border-emerald-500/50 transition-all gap-2 group">
                  <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center text-slate-400 group-hover:text-emerald-500 transition-colors">
                    <action.icon size={16} />
                  </div>
                  <span className="text-xs font-bold text-slate-300 text-center">{action.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Risk Alerts */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <AlertTriangle className="text-orange-500" size={20} />
                Risk Alerts
              </h3>
              <span className="text-[10px] font-bold bg-orange-500/20 text-orange-500 px-2 py-0.5 rounded-full">4 Active</span>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Chicken Breast', desc: 'Price up 14% in 30 days', severity: 'high' },
                { label: 'Dine-in Packaging', desc: 'Stock below threshold', severity: 'medium' },
                { label: 'Competitor X', desc: 'Dropped burger price by 10%', severity: 'medium' },
              ].map((alert, i) => (
                <div key={i} className="flex gap-3 p-3 bg-slate-800/30 rounded-xl border border-slate-800">
                  <div className={`w-1 h-auto rounded-full ${alert.severity === 'high' ? 'bg-red-500' : 'bg-orange-500'}`} />
                  <div>
                    <p className="text-sm font-bold text-white">{alert.label}</p>
                    <p className="text-xs text-slate-500">{alert.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 border border-slate-700 hover:border-slate-600 text-slate-400 hover:text-white rounded-xl text-sm font-bold transition-all">
              View Risk Radar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
