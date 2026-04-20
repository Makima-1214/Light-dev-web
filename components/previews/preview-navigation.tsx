"use client"

import { useState, useEffect } from "react"
import { 
  Home, 
  Settings, 
  Briefcase,
  User,
  MessageSquare,
  Sparkles
} from "lucide-react"

export function FloatingDock() {
  return (
    <div className="w-full flex justify-center pb-10">
      <div className="px-4 py-3 bg-white/[0.03] backdrop-blur-3xl border border-white/5 rounded-full shadow-2xl flex items-center gap-3 ring-1 ring-white/5 relative translate-y-24">
        {[
          { icon: <Home size={20} /> },
          { icon: <Briefcase size={20} /> },
          { icon: <User size={20} /> },
          { icon: <MessageSquare size={20} /> },
          { icon: <Settings size={20} /> },
        ].map((item, i) => (
          <button 
            key={i} 
            className="w-12 h-12 rounded-full flex items-center justify-center text-white/20 hover:text-white hover:bg-white/5 transition-all duration-500 active:scale-90 group relative"
          >
            {item.icon}
            {i === 0 && <div className="absolute -bottom-1.5 w-1 h-1 bg-white rounded-full blur-[1px]" />}
          </button>
        ))}
        
        <div className="w-px h-6 bg-white/10 mx-1" />
        
        <button className="w-12 h-12 rounded-full flex items-center justify-center text-white/20 hover:text-white hover:bg-white/5 transition-all duration-500 group relative">
          <Sparkles size={20} />
        </button>
      </div>
    </div>
  )
}

export function SidebarPro() {
  return (
    <div className="w-full flex justify-center">
      <div className="w-64 bg-background border border-foreground/5 rounded-3xl overflow-hidden shadow-2xl flex flex-col min-h-[450px]">
        <div className="p-8 border-b border-foreground/5">
           <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/20">Dashboard</span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
           {["Overview", "Projects", "Inventory", "Users", "Settings"].map(item => (
             <button key={item} className="w-full text-left px-5 py-3 rounded-2xl text-xs font-light text-foreground/40 hover:bg-foreground/5 hover:text-foreground transition-all flex items-center justify-between group">
               {item}
             </button>
           ))}
        </nav>
        <div className="p-6 mt-auto border-t border-foreground/5">
           <div className="w-10 h-10 rounded-full bg-foreground/5 flex items-center justify-center text-foreground/20">
              <User size={16} />
           </div>
        </div>
      </div>
    </div>
  )
}

export function NavMinimal() {
  return (
    <div className="w-full">
      <nav className="flex items-center justify-between px-8 h-16 w-full bg-background/60 backdrop-blur-xl border-b border-border">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-5 h-5 bg-foreground rounded-full flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:rotate-180">
            <div className="w-2 h-2 bg-background rotate-45" />
          </div>
          <span className="text-[11px] font-black uppercase tracking-[0.2em]">Lighten<span className="font-light opacity-40">.UI</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {["Projects", "About", "Services"].map((item) => (
            <a key={item} href="#" className="text-[10px] font-bold uppercase tracking-widest text-foreground/40 hover:text-foreground transition-all relative group">
              {item}
              <span className="absolute -bottom-1 left-1/2 w-0 h-px bg-foreground transition-all duration-300 group-hover:w-full group-hover:left-0" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="h-8 px-5 bg-foreground text-background text-[10px] font-black uppercase tracking-widest rounded-full hover:scale-105 transition-all active:scale-95">
            Join
          </button>
        </div>
      </nav>
    </div>
  )
}

export function NavCTA() {
  return (
    <div className="w-full p-4">
      <nav className="w-full bg-background border border-foreground/5 rounded-2xl p-2 shadow-2xl">
        <div className="px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-foreground rounded-full" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase">Studio</span>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="px-6 py-2 bg-foreground text-background text-[10px] font-bold uppercase tracking-widest rounded-full hover:opacity-90 transition-all">
              Start Project
            </button>
          </div>
        </div>
      </nav>
    </div>
  )
}

export function NavCentered() {
  return (
    <nav className="w-full flex items-center justify-center py-6">
      <div className="px-8 py-4 bg-background border border-foreground/10 rounded-full shadow-2xl flex items-center gap-12">
        {["Home", "Projects", "Services", "Blog"].map((item) => (
          <a key={item} href="#" className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/20 hover:text-foreground transition-all">
            {item}
          </a>
        ))}
      </div>
    </nav>
  )
}

export function PreviewNavigation() {
  return (
    <div className="w-full flex flex-col min-h-[600px]">
      <NavMinimal />
      <div className="flex-1 flex flex-col items-center justify-center gap-20 py-20">
         <NavCentered />
         <NavCTA />
      </div>
      <FloatingDock />
    </div>
  )
}
