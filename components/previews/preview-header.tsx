"use client"

import { Search, Bell, Plus, ChevronRight, LayoutGrid, Settings, LogOut, User } from "lucide-react"

export function HeaderBasic() {
  return (
    <div className="w-full bg-background border border-foreground/10 rounded-xl overflow-hidden shadow-2xl">
      <div className="px-8 py-12 bg-[linear-gradient(to_bottom_right,rgba(255,255,255,0.02),transparent)]">
        <div className="flex items-center gap-2 mb-6">
          <span className="px-2 py-0.5 bg-foreground text-background text-[9px] font-bold uppercase tracking-widest rounded">Featured</span>
          <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-foreground/30 italic">/ Resources</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extralight tracking-tighter text-foreground mb-6 leading-tight">
          Page Title <span className="text-foreground/30">Experience</span>
        </h1>
        <p className="text-sm md:text-base font-light text-foreground/50 max-w-2xl leading-relaxed">
          A high-end header layout designed for marketing pages. Includes balanced typography, 
          subtle gradients, and a clear hierarchy of information.
        </p>
        <div className="flex items-center gap-6 mt-10">
           <button className="px-6 py-2.5 bg-foreground text-background text-xs font-bold uppercase tracking-widest rounded-full hover:opacity-90 transition-all active:scale-95">
              Explore Now
           </button>
           <button className="text-xs font-medium uppercase tracking-widest text-foreground/40 hover:text-foreground transition-colors flex items-center gap-2 group">
              View Case Study <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
      </div>
    </div>
  )
}

export function HeaderBreadcrumb() {
  const crumbs = ["Dashboard", "Analytics", "Global Sales", "Report 2026"]
  
  return (
    <div className="w-full bg-background border border-foreground/10 rounded-xl shadow-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-foreground/5 flex items-center justify-between bg-foreground/[0.01]">
        <div className="flex items-center gap-3">
          {crumbs.map((crumb, i) => (
            <div key={crumb} className="flex items-center gap-3">
              <a href="#" className={`text-[11px] font-medium uppercase tracking-widest transition-all ${
                i === crumbs.length - 1 ? "text-foreground" : "text-foreground/30 hover:text-foreground"
              }`}>
                {crumb}
              </a>
              {i < crumbs.length - 1 && <ChevronRight className="w-3 h-3 text-foreground/10" />}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4">
           <button className="p-2 border border-foreground/10 rounded-lg text-foreground/40 hover:text-foreground transition-all">
             <Search className="w-4 h-4" />
           </button>
           <button className="p-2 border border-foreground/10 rounded-lg text-foreground/40 hover:text-foreground transition-all relative">
             <Bell className="w-4 h-4" />
             <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full border-2 border-background" />
           </button>
        </div>
      </div>
      <div className="px-8 py-10">
        <h1 className="text-3xl font-light text-foreground tracking-tight mb-2">Global Sales Report</h1>
        <p className="text-sm font-light text-foreground/40 italic">Last updated: 2 hours ago by System Admin</p>
      </div>
    </div>
  )
}

export function HeaderDashboard() {
  return (
    <div className="w-full bg-background border border-foreground/10 rounded-2xl shadow-2xl overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between p-8 gap-6 bg-gradient-to-r from-foreground/[0.03] to-transparent">
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 rounded-2xl bg-foreground text-background flex items-center justify-center shadow-2xl shadow-foreground/20 rotate-3 hover:rotate-0 transition-transform duration-500">
             <LayoutGrid className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-light text-foreground">Project Workspace</h1>
            <p className="text-xs font-light text-foreground/40 mt-1 uppercase tracking-widest">Team / Design Operations</p>
            <div className="flex items-center gap-2 mt-3">
               {[1,2,3].map(i => (
                 <div key={i} className="w-6 h-6 rounded-full border-2 border-background bg-foreground/10 -ml-2 first:ml-0 flex items-center justify-center text-[8px] font-bold">
                   U{i}
                 </div>
               ))}
               <button className="w-6 h-6 rounded-full border border-dashed border-foreground/20 flex items-center justify-center text-foreground/40 hover:text-foreground hover:border-foreground transition-all">
                 <Plus className="w-3 h-3" />
               </button>
               <span className="text-[10px] font-light text-foreground/20 ml-2">+12 members online</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex-1 md:flex-none px-5 py-2.5 border border-foreground/10 rounded-xl text-xs font-medium text-foreground/60 hover:bg-foreground/5 transition-all flex items-center justify-center gap-2">
            <Settings className="w-3.5 h-3.5" />
            Config
          </button>
          <button className="flex-1 md:flex-none px-5 py-2.5 bg-foreground text-background rounded-xl text-xs font-bold uppercase tracking-widest hover:opacity-90 shadow-lg shadow-foreground/10 transition-all flex items-center justify-center gap-2 active:scale-95">
            <Plus className="w-3.5 h-3.5" />
            New Project
          </button>
        </div>
      </div>
    </div>
  )
}

export function PreviewHeader() {
  return (
    <div className="space-y-16 py-10 w-full max-w-5xl mx-auto">
      <div className="space-y-6">
        <p className="text-[10px] font-medium tracking-[0.4em] uppercase text-foreground/20 border-b border-foreground/5 pb-2 text-center">01 / Content Header</p>
        <HeaderBasic />
      </div>
      <div className="space-y-6">
        <p className="text-[10px] font-medium tracking-[0.4em] uppercase text-foreground/20 border-b border-foreground/5 pb-2 text-center">02 / System Header</p>
        <HeaderBreadcrumb />
      </div>
      <div className="space-y-6">
        <p className="text-[10px] font-medium tracking-[0.4em] uppercase text-foreground/20 border-b border-foreground/5 pb-2 text-center">03 / App Header</p>
        <HeaderDashboard />
      </div>
    </div>
  )
}
