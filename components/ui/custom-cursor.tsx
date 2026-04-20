"use client"

import { useEffect, useRef, useState } from "react"

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [state, setState] = useState<"default" | "hover" | "click">("default")

  // Track actual positions for smooth lerp
  const mouse = useRef({ x: -999, y: -999 })
  const ring = useRef({ x: -999, y: -999 })
  const trail = useRef({ x: -999, y: -999 })
  const initialized = useRef(false)
  const rafRef = useRef<number>()

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }

      if (!initialized.current) {
        // Snap all layers to mouse on first move — no jump
        ring.current = { x: e.clientX, y: e.clientY }
        trail.current = { x: e.clientX, y: e.clientY }
        initialized.current = true
        setVisible(true)
      }
    }

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (
        t.closest("a") ||
        t.closest("button") ||
        t.closest("input") ||
        t.closest("textarea") ||
        t.closest("select") ||
        (t as HTMLElement & { dataset: DOMStringMap }).dataset?.cursor === "pointer"
      ) {
        setState("hover")
      } else {
        setState("default")
      }
    }

    const onDown = () => setState("click")
    const onUp = () => setState("default")
    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    window.addEventListener("mousemove", onMove)
    document.addEventListener("mouseover", onOver)
    document.addEventListener("mousedown", onDown)
    document.addEventListener("mouseup", onUp)
    document.documentElement.addEventListener("mouseleave", onLeave)
    document.documentElement.addEventListener("mouseenter", onEnter)

    // RAF loop for smooth lerp
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const tick = () => {
      if (initialized.current) {
        // Ring lerps toward mouse
        ring.current.x = lerp(ring.current.x, mouse.current.x, 0.18)
        ring.current.y = lerp(ring.current.y, mouse.current.y, 0.18)

        // Trail lerps toward ring
        trail.current.x = lerp(trail.current.x, mouse.current.x, 0.08)
        trail.current.y = lerp(trail.current.y, mouse.current.y, 0.08)

        if (dotRef.current) {
          dotRef.current.style.transform = `translate(${mouse.current.x}px, ${mouse.current.y}px) translate(-50%, -50%)`
        }
        if (ringRef.current) {
          ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%, -50%)`
        }
        if (trailRef.current) {
          trailRef.current.style.transform = `translate(${trail.current.x}px, ${trail.current.y}px) translate(-50%, -50%)`
        }
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener("mousemove", onMove)
      document.removeEventListener("mouseover", onOver)
      document.removeEventListener("mousedown", onDown)
      document.removeEventListener("mouseup", onUp)
      document.documentElement.removeEventListener("mouseleave", onLeave)
      document.documentElement.removeEventListener("mouseenter", onEnter)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.4s" }}
      aria-hidden="true"
    >
      {/* Trail — slowest */}
      <div
        ref={trailRef}
        className="absolute top-0 left-0 rounded-full border border-white/10"
        style={{
          width: state === "hover" ? 60 : 44,
          height: state === "hover" ? 60 : 44,
          transition: "width 0.25s ease, height 0.25s ease",
          willChange: "transform",
        }}
      />

      {/* Ring — medium */}
      <div
        ref={ringRef}
        className="absolute top-0 left-0 rounded-full border"
        style={{
          width: state === "hover" ? 40 : state === "click" ? 18 : 28,
          height: state === "hover" ? 40 : state === "click" ? 18 : 28,
          borderColor: state === "hover" ? "rgba(255,255,255,0.65)" : "rgba(255,255,255,0.3)",
          transition: "width 0.2s ease, height 0.2s ease, border-color 0.2s ease",
          mixBlendMode: "difference",
          willChange: "transform",
        }}
      />

      {/* Dot — instant */}
      <div
        ref={dotRef}
        className="absolute top-0 left-0 rounded-full bg-white"
        style={{
          width: state === "click" ? 10 : 5,
          height: state === "click" ? 10 : 5,
          transition: "width 0.15s ease, height 0.15s ease, opacity 0.15s ease",
          opacity: state === "click" ? 0.5 : 1,
          mixBlendMode: "difference",
          willChange: "transform",
        }}
      />
    </div>
  )
}
