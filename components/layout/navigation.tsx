"use client"

import { useEffect, useState } from "react"
import { GlobalSearch } from "@/components/layout/global-search"

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-background/70 backdrop-blur-md border-b border-foreground/5" : ""}`}>
      <nav className="flex items-center justify-between px-8 py-5 md:px-16 lg:px-24">
        <div className="flex items-center gap-8">
          <a href="/" className="text-sm font-light tracking-[0.3em] uppercase text-foreground hover:text-foreground/60 transition-colors">
            Lighten
          </a>
          <div className="hidden lg:block">
            <GlobalSearch />
          </div>
        </div>

        <ul className="hidden md:flex items-center gap-10">
          {[
            { label: "Components", href: "/components" },
            { label: "Features", href: "#features" },
            { label: "About", href: "#about" },
            { label: "GitHub", href: "https://github.com" },
          ].map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-xs font-light tracking-[0.2em] uppercase text-foreground/50 hover:text-foreground transition-colors duration-300"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <div className="lg:hidden">
            <GlobalSearch />
          </div>
          <a
            href="/components"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2 border border-foreground/20 text-xs font-light tracking-[0.2em] uppercase text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
          >
            Get Started
          </a>

          <button
            className="md:hidden text-foreground/80"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              {menuOpen ? (
                <>
                  <line x1="4" y1="4" x2="20" y2="20" />
                  <line x1="20" y1="4" x2="4" y2="20" />
                </>
              ) : (
                <>
                  <line x1="3" y1="8" x2="21" y2="8" />
                  <line x1="3" y1="16" x2="21" y2="16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-foreground/10 px-8 py-6 flex flex-col gap-6">
          {[
            { label: "Components", href: "/components" },
            { label: "Features", href: "#features" },
            { label: "About", href: "#about" },
            { label: "GitHub", href: "https://github.com" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs font-light tracking-[0.2em] uppercase text-foreground/60 hover:text-foreground transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
