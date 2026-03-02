import React from 'react';

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
      <div className="w-20 h-20 bg-slate-900 border border-slate-800 rounded-3xl flex items-center justify-center text-slate-700">
        <div className="w-10 h-10 border-4 border-slate-800 border-t-emerald-500 rounded-full animate-spin" />
      </div>
      <div>
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        <p className="text-slate-500 max-w-md mx-auto mt-2">
          This module is part of Phase 2/3 implementation. The core architecture and data models are ready.
        </p>
      </div>
    </div>
  );
}
