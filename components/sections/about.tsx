"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current, { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.2, ease: "power3.out",
        scrollTrigger: { trigger: textRef.current, start: "top 75%", toggleActions: "play none none reverse" },
      })
      const statItems = statsRef.current?.querySelectorAll(".stat-item")
      if (statItems) {
        gsap.fromTo(statItems, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: statsRef.current, start: "top 80%", toggleActions: "play none none reverse" },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="py-32 px-8 md:px-16 lg:px-24 flex flex-col justify-center">
      <div className="max-w-4xl">
        <span className="text-xs font-light tracking-[0.3em] uppercase text-foreground/40 block mb-12">About</span>
        <p ref={textRef} className="text-2xl md:text-3xl lg:text-4xl font-extralight leading-relaxed text-foreground/80 opacity-0">
          A minimal, dark-themed template system built for developers who care about design. 
          Every component is crafted to be composable, accessible, and easy to customize — 
          so you can focus on building your product, not your UI.
        </p>
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-24">
          {[
            { value: "60+", label: "Components" },
            { value: "Next.js", label: "Framework" },
            { value: "shadcn", label: "UI Base" },
            { value: "Free", label: "Open Source" },
          ].map((stat) => (
            <div key={stat.label} className="stat-item opacity-0">
              <span className="text-3xl md:text-4xl font-extralight text-foreground block mb-2">{stat.value}</span>
              <span className="text-xs font-light tracking-[0.2em] uppercase text-foreground/40">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
