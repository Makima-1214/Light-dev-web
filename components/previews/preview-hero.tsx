"use client"

import { Play, ArrowRight, Zap, Shield, Globe, MousePointer2, Sparkles } from "lucide-react"

export function HeroKinetic() {
  return (
    <div className="w-full py-20 px-10 bg-background border border-foreground/10 rounded-[3rem] text-center relative overflow-hidden group">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none flex flex-col justify-around text-7xl font-black italic select-none uppercase tracking-tighter">
         <p className="whitespace-nowrap -ml-20 group-hover:translate-x-10 transition-transform duration-[2s]">Lighten UI Lighten UI Lighten UI</p>
         <p className="whitespace-nowrap ml-20 group-hover:-translate-x-10 transition-transform duration-[2s]">Pure Minimal Pure Minimal</p>
         <p className="whitespace-nowrap -ml-40 group-hover:translate-x-20 transition-transform duration-[2s]">High Performance High Performance</p>
      </div>
      <div className="relative z-10 space-y-6">
        <div className="flex justify-center">
           <div className="w-12 h-12 bg-foreground rounded-full flex items-center justify-center animate-bounce shadow-2xl shadow-foreground/20">
              <Sparkles className="w-6 h-6 text-background" />
           </div>
        </div>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85] text-foreground">
          Pure<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-foreground to-foreground/20">Minimal</span><br />
          Power.
        </h1>
        <p className="text-[10px] font-bold uppercase tracking-[0.6em] text-foreground/30">Built for the next generation of web</p>
        <div className="pt-10 flex justify-center gap-4">
           <button className="px-10 py-4 bg-foreground text-background text-xs font-black uppercase tracking-[0.2em] rounded-full hover:scale-105 transition-all shadow-xl shadow-foreground/10">Explore OS</button>
        </div>
      </div>
    </div>
  )
}

export function HeroCentered() {
  return (
    <div className="w-full bg-background border border-foreground/10 rounded-[2.5rem] py-24 px-10 text-center relative overflow-hidden shadow-2xl shadow-black/40 group">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03),transparent_70%)] pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-foreground/[0.02] rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-foreground/[0.02] rounded-full blur-3xl" />
      
      <div className="relative z-10 space-y-8 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-foreground/10 bg-foreground/[0.02] backdrop-blur-md animate-in fade-in slide-in-from-top-4 duration-1000">
           <Zap className="w-3 h-3 text-yellow-500 fill-yellow-500" />
           <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/60">New: Version 2.0 is live</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extralight tracking-tighter text-foreground leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-1000">
          Build <span className="italic font-serif">faster</span> than<br /> 
          you think <span className="text-foreground/20">possible.</span>
        </h1>

        <p className="text-sm md:text-lg font-light text-foreground/40 max-w-2xl mx-auto leading-relaxed animate-in fade-in duration-1000 delay-300">
          Lighten UI gives you the power of professional design without the overhead. 
          Ready to use components for modern web applications.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-8 animate-in fade-in duration-1000 delay-500">
          <button className="w-full sm:w-auto px-10 py-4 bg-foreground text-background text-xs font-bold uppercase tracking-[0.2em] rounded-full hover:scale-105 transition-all active:scale-95 shadow-xl shadow-foreground/10">
            Get Started Free
          </button>
          <button className="w-full sm:w-auto px-10 py-4 border border-foreground/10 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-foreground/60 hover:bg-foreground/5 transition-all flex items-center justify-center gap-3 group">
            <div className="w-6 h-6 rounded-full bg-foreground/5 flex items-center justify-center group-hover:bg-foreground/10 transition-colors">
               <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
            </div>
            Watch Demo
          </button>
        </div>

        {/* Trusted By Section */}
        <div className="pt-20 space-y-6 opacity-30 group-hover:opacity-50 transition-opacity duration-700">
           <p className="text-[10px] font-medium uppercase tracking-[0.3em]">Trusted by world class teams</p>
           <div className="flex flex-wrap justify-center gap-10 grayscale brightness-200">
              <Globe className="w-6 h-6" /><Shield className="w-6 h-6" /><Zap className="w-6 h-6" /><MousePointer2 className="w-6 h-6" />
           </div>
        </div>
      </div>
    </div>
  )
}

export function HeroLeft() {
  return (
    <div className="w-full bg-background border border-foreground/10 rounded-3xl overflow-hidden shadow-2xl relative min-h-[600px] flex items-center">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 p-10 md:p-20 relative z-10 items-center">
        <div className="space-y-8">
          <div className="flex items-center gap-4">
             <div className="h-px w-8 bg-foreground/20" />
             <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/40">Enterprise Ready</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-foreground leading-[1.1]">
            Engineering<br />
            <span className="text-foreground/40 italic">Excellence.</span>
          </h1>

          <p className="text-base text-foreground/50 font-light leading-relaxed max-w-lg">
            Deploy secure, accessible, and high-performance interfaces. 
            Lighten UI is the foundation for your next big thing.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
             <button className="px-8 py-4 bg-foreground text-background text-[11px] font-black uppercase tracking-[0.15em] rounded-lg hover:opacity-90 transition-all flex items-center justify-center gap-3">
                Deploy Now
                <ArrowRight className="w-4 h-4" />
             </button>
             <button className="px-8 py-4 border border-foreground/10 text-[11px] font-black uppercase tracking-[0.15em] text-foreground hover:bg-foreground/5 rounded-lg transition-all">
                Read Documentation
             </button>
          </div>
        </div>

        {/* Abstract Visual Placeholder */}
        <div className="hidden lg:block relative aspect-square">
           <div className="absolute inset-0 bg-gradient-to-tr from-foreground/10 to-transparent rounded-3xl rotate-6 animate-pulse" />
           <div className="absolute inset-0 border border-foreground/10 rounded-3xl -rotate-3 hover:rotate-0 transition-transform duration-1000 cursor-crosshair flex items-center justify-center overflow-hidden bg-background">
              <div className="w-full h-full opacity-5 bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,currentColor_20px,currentColor_21px)]" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-32 h-32 border border-foreground/20 rounded-full flex items-center justify-center animate-spin duration-[10s]">
                    <div className="w-1 h-1 bg-foreground rounded-full absolute top-0" />
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  )
}

export function PreviewHero() {
  return (
    <div className="space-y-20 py-10 w-full max-w-6xl mx-auto">
      <div className="space-y-6">
        <p className="text-[10px] font-medium tracking-[0.4em] uppercase text-foreground/20 border-b border-foreground/5 pb-2 text-center italic">Style A / Cinematic Centered</p>
        <HeroCentered />
      </div>
      <div className="space-y-6">
        <p className="text-[10px] font-medium tracking-[0.4em] uppercase text-foreground/20 border-b border-foreground/5 pb-2 text-center italic">Style B / Structural Split</p>
        <HeroLeft />
      </div>
    </div>
  )
}
