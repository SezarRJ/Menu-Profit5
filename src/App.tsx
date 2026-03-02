import React from 'react';
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import { 
  LayoutDashboard, 
  ChefHat, 
  Utensils, 
  Users, 
  TrendingUp, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  Menu,
  X,
  Package,
  FileText,
  AlertTriangle,
  Target,
  PlusCircle,
  Import
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Pages
import Dashboard from './pages/Dashboard';
import Ingredients from './pages/Ingredients';
import Recipes from './pages/Recipes';
import RecipeImport from './pages/RecipeImport';
import Overhead from './pages/Overhead';
import Suppliers from './pages/Suppliers';
import Competition from './pages/Competition';
import Recommendations from './pages/Recommendations';
import Actions from './pages/Actions';
import RiskRadar from './pages/RiskRadar';
import Reports from './pages/Reports';
import SettingsPage from './pages/Settings';
import Login from './pages/Login';
import Register from './pages/Register';
import Landing from './pages/Landing';

const SidebarItem = ({ to, icon: Icon, label, badge }: { to: string, icon: any, label: string, badge?: string | number }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link 
      to={to}
      className={`flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
        isActive 
          ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <div className="flex items-center gap-3">
        <Icon size={20} />
        <span className="font-medium">{label}</span>
      </div>
      {badge && (
        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white text-emerald-600' : 'bg-red-500 text-white'}`}>
          {badge}
        </span>
      )}
    </Link>
  );
};

const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const { user, tenant, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 0, opacity: isSidebarOpen ? 1 : 0 }}
        className="bg-slate-900 border-r border-slate-800 flex flex-col z-20"
      >
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-600/20">
            <TrendingUp className="text-white" size={24} />
          </div>
          <div>
            <h1 className="font-bold text-xl text-white tracking-tight">MenuProfit</h1>
            <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest leading-none">Optimization System</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 mb-2 mt-4">Main</div>
          <SidebarItem to="/app" icon={LayoutDashboard} label="Dashboard" />
          <SidebarItem to="/app/recipes" icon={ChefHat} label="Recipes" />
          <SidebarItem to="/app/ingredients" icon={Package} label="Ingredients" />
          <SidebarItem to="/app/suppliers" icon={Users} label="Suppliers" />
          
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 mb-2 mt-6">Cost Engine</div>
          <SidebarItem to="/app/overhead" icon={Utensils} label="Operating Costs" />
          <SidebarItem to="/app/competition" icon={Target} label="Competition" />
          
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 mb-2 mt-6">Intelligence</div>
          <SidebarItem to="/app/recommendations" icon={Bell} label="AI Insights" badge={3} />
          <SidebarItem to="/app/actions" icon={PlusCircle} label="Actions" />
          <SidebarItem to="/app/risk-radar" icon={AlertTriangle} label="Risk Radar" />
          <SidebarItem to="/app/reports" icon={FileText} label="Reports" />

          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 mb-2 mt-6">System</div>
          <SidebarItem to="/app/settings" icon={Settings} label="Settings" />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl mb-4">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold">
              {user?.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{user?.name}</p>
              <p className="text-xs text-slate-400 truncate">{tenant?.name}</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-red-500/10 hover:text-red-500 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="text" 
                placeholder="Search recipes, ingredients..." 
                className="bg-slate-800 border-none rounded-lg pl-10 pr-4 py-2 text-sm w-64 focus:ring-2 focus:ring-emerald-500 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider">{tenant?.plan} Plan</span>
            </div>
            <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-900" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { token, loading } = useAuth();
  if (loading) return <div className="h-screen w-screen bg-slate-950 flex items-center justify-center"><TrendingUp className="text-emerald-500 animate-bounce" size={48} /></div>;
  if (!token) return <Navigate to="/login" />;
  return <AppLayout>{children}</AppLayout>;
};

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route path="/app" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/app/ingredients" element={<ProtectedRoute><Ingredients /></ProtectedRoute>} />
      <Route path="/app/recipes" element={<ProtectedRoute><Recipes /></ProtectedRoute>} />
      <Route path="/app/recipes/import" element={<ProtectedRoute><RecipeImport /></ProtectedRoute>} />
      <Route path="/app/overhead" element={<ProtectedRoute><Overhead /></ProtectedRoute>} />
      <Route path="/app/suppliers" element={<ProtectedRoute><Suppliers /></ProtectedRoute>} />
      <Route path="/app/competition" element={<ProtectedRoute><Competition /></ProtectedRoute>} />
      <Route path="/app/recommendations" element={<ProtectedRoute><Recommendations /></ProtectedRoute>} />
      <Route path="/app/actions" element={<ProtectedRoute><Actions /></ProtectedRoute>} />
      <Route path="/app/risk-radar" element={<ProtectedRoute><RiskRadar /></ProtectedRoute>} />
      <Route path="/app/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
      <Route path="/app/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
    </Routes>
  );
}
