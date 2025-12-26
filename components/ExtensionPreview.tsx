
import React from 'react';

export const ExtensionPreview: React.FC = () => {
  return (
    <div className="relative animate-in fade-in slide-in-from-right duration-700">
      {/* Background Soft Glow */}
      <div className="absolute -inset-10 bg-[#6366f1]/10 blur-[80px] rounded-full" />
      
      {/* The UI Card */}
      <div className="relative w-full max-w-[320px] bg-white rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden border border-white/40">
        
        {/* Card Header */}
        <div className="bg-gradient-to-br from-[#6366f1] via-[#7c3aed] to-[#c026d3] p-6 text-white text-center">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 20V10" />
                <path d="M18 20V4" />
                <path d="M6 20v-4" />
              </svg>
              <h2 className="text-xl font-extrabold tracking-tight">IG Research</h2>
            </div>
            <p className="text-[10px] uppercase tracking-[0.1em] font-bold opacity-80">
              Instagram Data Collection Tool
            </p>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5">
          {/* Field: Band */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Band</label>
            <div className="relative">
              <select className="w-full appearance-none bg-white border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#6366f1]/20 focus:border-[#6366f1] cursor-pointer">
                <option>A (1M–5M)</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Field: Category */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</label>
            <div className="relative">
              <select className="w-full appearance-none bg-white border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#6366f1]/20 focus:border-[#6366f1] cursor-pointer">
                <option>Fashion & Lifestyle</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Field: Type */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</label>
            <div className="relative">
              <select className="w-full appearance-none bg-white border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#6366f1]/20 focus:border-[#6366f1] cursor-pointer">
                <option>Human</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <button className="w-full py-2.5 bg-[#6366f1] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#6366f1]/20 hover:bg-[#5850ec] transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
              </svg>
              Add Profile to Study
            </button>

            <button className="w-full py-2.5 bg-[#f472b6] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#f472b6]/20 hover:bg-[#ec4899] transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M7 4v16M17 4v16M3 8h18M3 16h18" />
              </svg>
              Scrape 10 Latest Reels
            </button>

            <button className="w-full py-2.5 bg-[#22d3ee] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#22d3ee]/20 hover:bg-[#06b6d4] transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M7 10l5 5m0 0l5-5m-5 5V3" />
              </svg>
              Export CSV (Profile+Post)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
