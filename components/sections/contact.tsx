"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(contentRef.current, { y: 80, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.2, ease: "power3.out",
        scrollTrigger: { trigger: contentRef.current, start: "top 75%", toggleActions: "play none none reverse" },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="contact" className="py-32 px-8 md:px-16 lg:px-24 flex flex-col justify-center">
      <div ref={contentRef} className="max-w-4xl opacity-0">
        <span className="text-xs font-light tracking-[0.3em] uppercase text-foreground/40 block mb-12">Get Started</span>
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-extralight tracking-[-0.02em] text-foreground mb-16">
          Start building
          <br />
          <span className="text-foreground/40">your project today</span>
        </h2>
        <div className="flex flex-col sm:flex-row gap-6">
          <a
            href="/components"
            className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-foreground text-background text-xs font-light tracking-[0.2em] uppercase hover:bg-foreground/80 transition-colors duration-300"
          >
            Browse Components
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-10 py-4 border border-foreground/20 text-xs font-light tracking-[0.2em] uppercase text-foreground/60 hover:text-foreground hover:border-foreground/40 transition-all duration-300"
          >
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
