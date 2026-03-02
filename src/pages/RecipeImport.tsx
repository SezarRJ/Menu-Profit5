import React, { useState } from 'react';
import { 
  Upload, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  ChevronLeft,
  Table as TableIcon,
  Map,
  ShieldCheck,
  Zap,
  Download,
  X,
  MoreVertical
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

const steps = [
  { id: 1, name: 'Upload', icon: Upload },
  { id: 2, name: 'Preview', icon: TableIcon },
  { id: 3, name: 'Mapping', icon: Map },
  { id: 4, name: 'Validation', icon: ShieldCheck },
  { id: 5, name: 'Commit', icon: Zap },
];

export default function RecipeImport() {
  const [currentStep, setCurrentStep] = useState(1);
  const [file, setFile] = useState<File | null>(null);
  const { tenant } = useAuth();

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Recipe Import Wizard</h2>
          <p className="text-slate-400 mt-1">Guided 5-step process to bulk import your restaurant menu.</p>
        </div>
        <button className="text-slate-400 hover:text-white flex items-center gap-2 text-sm font-bold">
          <X size={20} />
          Cancel Import
        </button>
      </div>

      {/* Stepper */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -translate-y-1/2 z-0" />
          {steps.map((step) => {
            const Icon = step.icon;
            const isCompleted = currentStep > step.id;
            const isActive = currentStep === step.id;

            return (
              <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isCompleted ? 'bg-emerald-500 text-white' : 
                  isActive ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 scale-110' : 
                  'bg-slate-800 text-slate-500'
                }`}>
                  {isCompleted ? <CheckCircle2 size={20} /> : <Icon size={20} />}
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${
                  isActive ? 'text-emerald-500' : 'text-slate-500'
                }`}>
                  {step.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="bg-slate-900 border-2 border-dashed border-slate-800 rounded-3xl p-12 text-center hover:border-emerald-500/50 transition-all cursor-pointer group">
                <div className="w-20 h-20 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Upload size={40} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Upload your recipe file</h3>
                <p className="text-slate-500 max-w-md mx-auto mb-8">
                  Accepts CSV, XLSX, or XLS files up to 10MB. Multiple rows per recipe are supported for ingredients.
                </p>
                <div className="flex items-center justify-center gap-4">
                  <button className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold shadow-lg shadow-emerald-600/20 transition-all">
                    Select File
                  </button>
                  <button className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition-all flex items-center gap-2">
                    <Download size={18} />
                    Download Template
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                  <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                    <AlertCircle className="text-emerald-500" size={18} />
                    Import Requirements
                  </h4>
                  <ul className="space-y-3 text-sm text-slate-400">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Recipe Name & Category are mandatory
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Selling Price must be numeric
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Ingredients will be matched by name
                    </li>
                  </ul>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                  <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                    <FileText className="text-emerald-500" size={18} />
                    Supported Formats
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {['.csv', '.xlsx', '.xls'].map(ext => (
                      <span key={ext} className="px-3 py-1 bg-slate-800 text-slate-300 rounded-lg text-xs font-bold border border-slate-700">
                        {ext}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                    Max file size: 10MB. For large menus, we recommend splitting into multiple files.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                <div className="p-4 bg-slate-800/50 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="text-emerald-500" size={20} />
                    <span className="font-bold text-white">menu_export_q1.xlsx</span>
                    <span className="text-xs text-slate-500">124 rows detected</span>
                  </div>
                  <button className="text-xs font-bold text-red-500 hover:underline">Replace File</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-900 border-b border-slate-800">
                        {['Recipe Name', 'Category', 'Price', 'Ingredient', 'Qty', 'Unit'].map(h => (
                          <th key={h} className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {[1, 2, 3, 4, 5].map(i => (
                        <tr key={i} className="text-sm text-slate-400">
                          <td className="px-4 py-3 font-medium text-white">Classic Burger</td>
                          <td className="px-4 py-3">Main</td>
                          <td className="px-4 py-3">12.50</td>
                          <td className="px-4 py-3">Beef Patty</td>
                          <td className="px-4 py-3">180</td>
                          <td className="px-4 py-3">g</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-bold text-white flex items-center gap-2">
                    <TableIcon className="text-emerald-500" size={18} />
                    Imported Columns
                  </h4>
                  <div className="space-y-2">
                    {['Recipe Name', 'Category', 'Price', 'Ingredient', 'Qty', 'Unit'].map(col => (
                      <div key={col} className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 rounded-xl">
                        <span className="text-sm text-slate-300">{col}</span>
                        <ChevronRight className="text-slate-600" size={16} />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-white flex items-center gap-2">
                    <Map className="text-emerald-500" size={18} />
                    System Fields
                  </h4>
                  <div className="space-y-2">
                    {[
                      { label: 'Recipe Name', required: true, mapped: 'Recipe Name' },
                      { label: 'Category', required: true, mapped: 'Category' },
                      { label: 'Selling Price', required: true, mapped: 'Price' },
                      { label: 'Ingredient Name', required: true, mapped: 'Ingredient' },
                      { label: 'Quantity', required: true, mapped: 'Qty' },
                      { label: 'Unit', required: false, mapped: 'Unit' },
                    ].map(field => (
                      <div key={field.label} className="flex items-center gap-3 p-3 bg-slate-900 border border-slate-800 rounded-xl">
                        <div className="flex-1">
                          <div className="flex items-center gap-1">
                            <span className="text-sm font-bold text-white">{field.label}</span>
                            {field.required && <span className="text-red-500">*</span>}
                          </div>
                        </div>
                        <select className="bg-slate-800 border-none rounded-lg text-xs text-emerald-500 font-bold focus:ring-1 focus:ring-emerald-500">
                          <option>{field.mapped}</option>
                          <option>-- Unmapped --</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 4 && (
            <motion.div 
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Valid Recipes</p>
                  <p className="text-3xl font-bold text-emerald-500">42</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Unmatched Ingredients</p>
                  <p className="text-3xl font-bold text-orange-500">8</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Errors Found</p>
                  <p className="text-3xl font-bold text-red-500">2</p>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <h4 className="font-bold text-white mb-4">Ingredient Matching</h4>
                <div className="space-y-3">
                  {[
                    { import: 'Wagyu Beef', match: 'Wagyu Beef', confidence: 100, status: 'exact' },
                    { import: 'Organic Potato', match: 'Organic Potatoes', confidence: 92, status: 'fuzzy' },
                    { import: 'Secret Sauce', match: null, confidence: 0, status: 'unmatched' },
                  ].map((match, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-800">
                      <div className="flex items-center gap-4">
                        <div className="text-sm">
                          <p className="text-slate-500 text-[10px] font-bold uppercase">Imported</p>
                          <p className="text-white font-bold">{match.import}</p>
                        </div>
                        <ChevronRight className="text-slate-700" size={16} />
                        <div className="text-sm">
                          <p className="text-slate-500 text-[10px] font-bold uppercase">System Match</p>
                          <p className={match.match ? 'text-emerald-500 font-bold' : 'text-red-500 font-bold italic'}>
                            {match.match || 'No Match Found'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {match.status === 'unmatched' ? (
                          <button className="px-3 py-1.5 bg-emerald-600 text-white text-[10px] font-bold rounded-lg uppercase">Create as Draft</button>
                        ) : (
                          <span className="text-[10px] font-bold text-slate-500 uppercase">{match.confidence}% Confidence</span>
                        )}
                        <button className="p-1.5 text-slate-500 hover:text-white bg-slate-800 rounded-lg">
                          <MoreVertical size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 5 && (
            <motion.div 
              key="step5"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8 text-center py-12"
            >
              <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500 mx-auto mb-6">
                <Zap size={48} className="animate-pulse" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Ready to Commit</h3>
                <p className="text-slate-400 max-w-md mx-auto">
                  We've validated 42 recipes and matched 34 ingredients. 8 new ingredients will be created as drafts.
                </p>
              </div>
              
              <div className="max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 text-left space-y-4">
                <h4 className="font-bold text-white text-sm uppercase tracking-widest">Import Settings</h4>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-emerald-600 focus:ring-emerald-500" />
                    <span className="text-sm text-slate-300 group-hover:text-white transition-colors">Update existing recipes if names match</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-emerald-600 focus:ring-emerald-500" />
                    <span className="text-sm text-slate-300 group-hover:text-white transition-colors">Create missing ingredients as drafts</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-emerald-600 focus:ring-emerald-500" />
                    <span className="text-sm text-slate-300 group-hover:text-white transition-colors">Stop import if any errors occur</span>
                  </label>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between pt-6 border-t border-slate-800">
        <button 
          onClick={prevStep}
          disabled={currentStep === 1}
          className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-all"
        >
          <ChevronLeft size={20} />
          Back
        </button>
        <button 
          onClick={nextStep}
          className="flex items-center gap-2 px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold shadow-lg shadow-emerald-600/20 transition-all"
        >
          {currentStep === 5 ? 'Finish Import' : 'Continue'}
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
