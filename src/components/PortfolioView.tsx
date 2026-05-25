import React, { useState } from "react";
import { PROJECTS } from "../data";
import { ServiceCategory } from "../types";
import { MapPin, Calendar, CheckSquare, Sparkles, AlertCircle, ArrowUpRight, Award, FolderOpen, Heart } from "lucide-react";

export default function PortfolioView() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", ...Array.from(new Set(PROJECTS.map(p => p.category)))];

  const filteredProjects = selectedCategory === "all"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  const activeProject = PROJECTS.find(p => p.id === selectedProjectId) || PROJECTS[0];

  return (
    <div id="portfolio-view" className="space-y-16 sm:space-y-24 py-12 sm:py-20 bg-slate-950 text-white text-left">
      
      {/* Page Title Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-l-4 border-amber-500 pl-6 space-y-4 max-w-3xl">
          <span className="text-[11px] font-mono tracking-widest uppercase text-amber-500 font-semibold bg-amber-500/5 px-3 py-1 rounded-full border border-amber-500/10 inline-block font-sans">
            Completed Works
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-white leading-tight">
            Proven Infrastructure <br />
            & Architectural Projects
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            From heavy multi-hundred KVA setups to delicate high-density client-server fiber routing, explore our certified electrical and structural integration cases in Luzon.
          </p>
        </div>
      </section>

      {/* Portfolio Filter chips */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-slate-800/80">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider font-mono transition-all ${
                selectedCategory === cat
                  ? "bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-400/10"
                  : "bg-slate-900 text-slate-400 border border-slate-850 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {cat === "all" ? "All Projects" : cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-10">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setSelectedProjectId(proj.id)}
              className="bg-slate-900 border border-slate-850 rounded-2xl p-6 hover:border-slate-700 hover:bg-slate-900/90 hover:scale-[1.01] transition-all cursor-pointer flex flex-col justify-between shadow-xl text-left group"
            >
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block border-b border-slate-850 pb-2">
                  {proj.category}
                </span>

                <div className="flex justify-between items-start pt-2">
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-amber-400 transition-colors">
                    {proj.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 shrink-0 ml-2 group-hover:text-amber-400" />
                </div>

                <p className="text-slate-350 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                  {proj.description}
                </p>

                {/* Micro metrics bullet parameters */}
                <div className="space-y-1.5 pt-2">
                  <p className="text-[10px] font-mono text-slate-500 uppercase">Impact Metrics Delivered</p>
                  <div className="grid grid-cols-2 gap-2">
                    {proj.stats.slice(0, 2).map((st, i) => (
                      <div key={i} className="bg-slate-950 p-2 rounded-lg border border-slate-850">
                        <span className="text-[10px] text-slate-500 block leading-none">{st.label}</span>
                        <span className="text-xs font-semibold text-slate-200 mt-1 block">{st.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-850 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center">
                  <MapPin className="w-3.5 h-3.5 mr-1 text-slate-500" />
                  <span>{proj.location.split(",")[1] || proj.location}</span>
                </span>
                <span className="flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1 text-slate-500" />
                  <span>{proj.year}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Case Study Detail overlay / full details module block drawer */}
      {selectedProjectId && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 border-2 border-amber-500/20 rounded-2xl overflow-hidden shadow-2xl p-6 sm:p-10 space-y-8 animate-in fade-in duration-300">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-5">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest">{activeProject.category}</span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                  {activeProject.title}
                </h3>
                <p className="text-xs text-slate-400">Client Partner: <span className="text-slate-200">{activeProject.client}</span></p>
              </div>
              
              <button 
                onClick={() => setSelectedProjectId(null)}
                className="px-3 py-1 bg-slate-950 rounded text-xs text-slate-400 hover:text-white border border-slate-800"
              >
                Reset Detail Frame
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left explanation block */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider font-bold inline-flex items-center">
                    <FolderOpen className="w-4 h-4 mr-1 text-amber-400" />
                    <span>Project Structural Scope Outline</span>
                  </h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider font-bold inline-flex items-center">
                    <Award className="w-4 h-4 mr-1 text-teal-400" />
                    <span>Engineered Project Achievements</span>
                  </h4>
                  <ul className="space-y-2">
                    {activeProject.results.map((res, i) => (
                      <li key={i} className="flex items-start text-xs text-slate-350 leading-relaxed bg-slate-950/60 p-3 rounded-lg border border-slate-850">
                        <span className="text-emerald-400 font-bold mr-2">✓</span>
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right performance metrics block */}
              <div className="lg:col-span-5 bg-slate-950 p-6 rounded-xl border border-slate-850 space-y-6">
                <div>
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Project Engineering Parameters</h4>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">Handover verification data</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {activeProject.stats.map((item, i) => (
                    <div key={i} className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-left">
                      <span className="text-[10px] font-mono text-slate-500 block leading-tight">{item.label}</span>
                      <span className="font-display font-extrabold text-lg text-white mt-1.5 block tracking-tight">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-900 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 text-amber-400 mr-1.5" />
                    <span>{activeProject.location}</span>
                  </span>
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 text-emerald-400 mr-1.5" />
                    <span>{activeProject.year} Completed</span>
                  </span>
                </div>

              </div>

            </div>

          </div>
        </section>
      )}

    </div>
  );
}
