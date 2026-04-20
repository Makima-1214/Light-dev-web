"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const components = [
  { id: 1, title: "Navigation & Header", category: "Layout", count: "8 variants", href: "/components#navigation" },
  { id: 2, title: "Hero Sections", category: "Sections", count: "12 variants", href: "/components#hero" },
  { id: 3, title: "Auth & Login Cards", category: "Forms", count: "6 variants", href: "/components#auth" },
  { id: 4, title: "Cards & Content", category: "Components", count: "20 variants", href: "/components#cards" },
  { id: 5, title: "Footer", category: "Layout", count: "5 variants", href: "/components#footer" },
  { id: 6, title: "Forms & Inputs", category: "Forms", count: "15 variants", href: "/components#forms" },
]

export function Work() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current, { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top 80%", toggleActions: "play none none reverse" },
      })
      itemRefs.current.forEach((el, i) => {
        if (el) gsap.fromTo(el, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, delay: i * 0.08, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none reverse" },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="features" className="py-32 px-8 md:px-16 lg:px-24">
      <div ref={headerRef} className="mb-20 opacity-0">
        <span className="text-xs font-light tracking-[0.3em] uppercase text-foreground/40 block mb-4">Components</span>
        <h2 className="text-4xl md:text-5xl font-extralight tracking-[-0.02em] text-foreground">
          Everything you need
        </h2>
      </div>

      <div className="space-y-1">
        {components.map((item, index) => (
          <div
            key={item.id}
            ref={(el) => { itemRefs.current[index] = el }}
            className="group border-t border-foreground/10 py-8 md:py-10 opacity-0"
          >
            <a href={item.href} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-baseline gap-6">
                <span className="text-xs font-light text-foreground/30 tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl md:text-2xl lg:text-3xl font-extralight text-foreground group-hover:text-foreground/60 transition-colors duration-300">
                  {item.title}
                </h3>
              </div>
              <div className="flex items-center gap-8 md:gap-16 ml-10 md:ml-0">
                <span className="text-xs font-light tracking-[0.15em] uppercase text-foreground/40">{item.category}</span>
                <span className="text-xs font-light text-foreground/30">{item.count}</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-foreground/30 group-hover:text-foreground transition-colors duration-300 -rotate-45">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="1" />
                </svg>
              </div>
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
