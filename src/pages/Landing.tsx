import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, ArrowRight, CheckCircle2, Zap, Target, ShieldCheck, ChefHat, BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';

const FeatureCard = ({ icon: Icon, title, desc }: any) => (
  <div className="p-8 bg-slate-900 border border-slate-800 rounded-3xl hover:border-emerald-500/30 transition-all group">
    <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 mb-6 group-hover:scale-110 transition-transform">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{desc}</p>
  </div>
);

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-emerald-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-600/20">
              <TrendingUp className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">MenuProfit</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">FAQ</a>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">Login</Link>
            <Link to="/register" className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-emerald-600/20 transition-all">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="px-4 py-1.5 bg-emerald-500/10 text-emerald-500 rounded-full text-xs font-bold uppercase tracking-widest border border-emerald-500/20 mb-8 inline-block">
              Profit Optimization for Restaurants
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-8 max-w-4xl mx-auto leading-[1.1]">
              Stop Guessing. <span className="text-emerald-500">Start Optimizing</span> Your Menu Profits.
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
              The only system that calculates true kitchen costs, monitors ingredient spikes, and suggests margin-safe promotions in real-time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register" className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-emerald-600/30 transition-all flex items-center justify-center gap-2">
                Start Free Trial
                <ArrowRight size={20} />
              </Link>
              <button className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold text-lg border border-slate-800 transition-all">
                Book a Demo
              </button>
            </div>
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-20 relative"
          >
            <div className="absolute -inset-4 bg-emerald-500/20 blur-[100px] rounded-full opacity-50 z-0" />
            <div className="relative bg-slate-900 border border-slate-800 rounded-[2rem] p-4 shadow-2xl overflow-hidden">
              <img 
                src="https://picsum.photos/seed/dashboard/1600/900" 
                alt="MenuProfit Dashboard" 
                className="rounded-2xl w-full h-auto opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-white tracking-tight mb-4">Built for Modern Restaurants</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Everything you need to protect your margins and grow your bottom line without the POS complexity.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Target}
              title="Profitable Pricing Engine"
              desc="Calculate minimum safe prices based on real-time ingredient costs and target margins."
            />
            <FeatureCard 
              icon={ChefHat}
              title="Smart Kitchen Cost Engine"
              desc="Go beyond food cost. Include labor, utilities, and packaging for a true profit picture."
            />
            <FeatureCard 
              icon={Zap}
              title="AI Recommendations"
              desc="Get daily insights on which prices to increase and which dishes to promote."
            />
            <FeatureCard 
              icon={ShieldCheck}
              title="Risk Radar"
              desc="Monitor ingredient volatility and competitor price drops before they hurt your business."
            />
            <FeatureCard 
              icon={BarChart3}
              title="Advanced Reports"
              desc="Deep dive into dish performance, supplier trends, and promotion effectiveness."
            />
            <FeatureCard 
              icon={CheckCircle2}
              title="Bulk Import Wizard"
              desc="Migrate your entire menu and ingredient list in minutes with our guided wizard."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-600/20">
              <TrendingUp className="text-white" size={20} />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">MenuProfit</span>
          </div>
          <p className="text-slate-500 text-sm">© 2026 MenuProfit. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Terms</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
