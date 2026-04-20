"use client"

import { useEffect, useRef } from "react"
import { Navigation } from "@/components/layout/navigation"
import { Hero } from "@/components/sections/hero"
import { Work } from "@/components/sections/work"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/layout/footer"
import { Scene } from "@/components/three/scene"

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mousePosition = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePosition.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <>
      <Navigation />
      
      <div className="fixed inset-0 z-0">
        <Scene mousePosition={mousePosition} />
      </div>
      
      <main ref={containerRef} className="relative z-10">
        <Hero />
        <Work />
        <About />
        <Contact />
      </main>
      
      <Footer />
      
      {/* Noise overlay for film grain effect */}
      <div className="noise-overlay" />
    </>
  )
}
