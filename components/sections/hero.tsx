"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })
      tl.fromTo(titleRef.current, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" })
        .fromTo(subtitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, "-=0.6")
        .fromTo(ctaRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.4")
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center px-8 pt-20 pb-32">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-xs font-light tracking-[0.4em] uppercase text-foreground/40 mb-6">
          UI Component Template
        </p>
        <h1 ref={titleRef} className="text-5xl md:text-7xl lg:text-8xl font-extralight tracking-[-0.02em] text-foreground mb-8 opacity-0">
          <span className="block">Build Faster.</span>
          <span className="block mt-2 text-foreground/50">Ship Smarter.</span>
        </h1>
        <p ref={subtitleRef} className="text-sm md:text-base font-light tracking-[0.1em] text-foreground/40 max-w-2xl mx-auto mb-16 opacity-0">
          A complete collection of ready-to-use UI components, layouts, and templates — built with Next.js, Tailwind CSS, and shadcn/ui. Copy, paste, customize.
        </p>
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-6 opacity-0">
          <a
            href="/components"
            className="inline-flex items-center gap-4 px-8 py-3 border border-foreground/20 text-xs font-light tracking-[0.2em] uppercase text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
          >
            Browse Components
          </a>
          <a
            href="#features"
            className="inline-flex items-center gap-3 text-xs font-light tracking-[0.2em] uppercase text-foreground/50 hover:text-foreground transition-colors duration-300"
          >
            <span>See Features</span>
            <svg width="32" height="1" viewBox="0 0 32 1" fill="none">
              <line x1="0" y1="0.5" x2="32" y2="0.5" stroke="currentColor" />
            </svg>
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="text-[9px] font-light tracking-[0.4em] uppercase text-foreground/20">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-foreground/20 to-transparent" />
      </div>
    </section>
  )
}
