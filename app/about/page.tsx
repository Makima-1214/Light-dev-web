"use client"

import { Navigation } from "@/components/layout/navigation"
import { Footer } from "@/components/layout/footer"
import { Sparkles, Target, Zap, Heart } from "lucide-react"
import { useEffect, useRef } from "react"
import gsap from "gsap"

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".fade-up", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen bg-[#0a0a0a] text-foreground">
      <Navigation />
      
      <main className="pt-40 pb-20 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="space-y-8 mb-32">
          <div className="fade-up inline-flex items-center gap-2 px-3 py-1 rounded-full border border-foreground/10 bg-foreground/[0.02]">
             <div className="w-1 h-1 rounded-full bg-foreground/40" />
             <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40">Our Philosophy</span>
          </div>
          <h1 className="fade-up text-5xl md:text-7xl font-extralight tracking-tighter leading-tight">
            We believe in the power of <span className="italic font-serif text-foreground/40 text-6xl md:text-8xl">Simplicity.</span>
          </h1>
          <p className="fade-up text-base md:text-xl font-light text-foreground/50 max-w-2xl leading-relaxed">
            Lighten UI was born out of a simple frustration: design systems are becoming too heavy. 
            We decided to strip away the noise and focus on what matters—clean lines, precise spacing, 
            and raw performance.
          </p>
        </section>

        {/* Vision/Mission Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-40">
           <div className="fade-up space-y-6">
              <div className="w-12 h-12 rounded-2xl bg-foreground/5 flex items-center justify-center">
                 <Target className="w-6 h-6 text-foreground/40" />
              </div>
              <h3 className="text-2xl font-light tracking-tight">Our Mission</h3>
              <p className="text-sm font-light text-foreground/40 leading-relaxed">
                 To empower developers to build cinematic web experiences without the overhead of heavy 
                 frameworks. We provide the source code, you provide the creativity.
              </p>
           </div>
           <div className="fade-up space-y-6">
              <div className="w-12 h-12 rounded-2xl bg-foreground/5 flex items-center justify-center">
                 <Zap className="w-6 h-6 text-foreground/40" />
              </div>
              <h3 className="text-2xl font-light tracking-tight">The Lighten Standard</h3>
              <p className="text-sm font-light text-foreground/40 leading-relaxed">
                 Every component is hand-crafted with GSAP and Tailwind CSS. 
                 Optimized for 100 FPS performance and absolute design precision.
              </p>
           </div>
        </section>

        {/* Team / Culture Section */}
        <section className="fade-up bg-foreground text-background rounded-[3rem] p-10 md:p-20 text-center space-y-10">
           <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">
              Built by developers,<br />for developers.
           </h2>
           <p className="text-sm font-medium opacity-60 uppercase tracking-widest max-w-xl mx-auto">
              We are a global collective of designers and engineers committed to making the web a more beautiful place, one component at a time.
           </p>
           <div className="pt-4 flex justify-center">
              <div className="w-12 h-12 rounded-full border-2 border-background/20 flex items-center justify-center">
                 <Heart className="w-5 h-5 fill-current" />
              </div>
           </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
