"use client"

import { useState, useMemo, useEffect } from "react"
import { useTheme } from "next-themes"
import { 
  Search, 
  Github, 
  Plus, 
  Moon, 
  Sun,
} from "lucide-react"
import { cn } from "@/lib/utils"

export interface SidebarSection {
  id: string
  label: string
  status?: "new" | "updated" | "beta"
}

export interface SidebarGroup {
  label: string
  items: SidebarSection[]
}

interface SidebarProps {
  groups: SidebarGroup[]
  active: string
  favorites?: string[]
  onSelect: (id: string) => void
  mobileOpen?: boolean
  onMobileClose?: () => void
}

export function ComponentsSidebar({ groups, active, onSelect, mobileOpen, onMobileClose }: SidebarProps) {
  const [search, setSearch] = useState("")
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const filtered = useMemo(() => {
    if (!search.trim()) return groups
    const q = search.toLowerCase()
    return groups
      .map((g) => ({ ...g, items: g.items.filter((i) => i.label.toLowerCase().includes(q)) }))
      .filter((g) => g.items.length > 0)
  }, [groups, search])

  const handleSelect = (id: string) => {
    onSelect(id)
    onMobileClose?.()
  }

  const sidebarContent = (
    <div className="flex flex-col h-full bg-background">
      {/* Restored Original Minimalist Logo */}
      <div className="px-7 py-8 shrink-0">
        <a href="/" className="text-sm font-light tracking-[0.3em] uppercase text-foreground hover:text-foreground/60 transition-colors block">
          Lighten
        </a>
        <p className="text-[10px] font-light text-foreground/30 tracking-[0.1em] mt-1 uppercase">Library</p>
      </div>

      {/* Search */}
      <div className="px-6 mb-6 shrink-0">
        <div className="relative group">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-foreground/20 group-focus-within:text-foreground/40 transition-colors" />
          <input
            type="search"
            placeholder="Search components..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-foreground/[0.02] border border-foreground/5 pl-9 pr-4 py-2 rounded-sm text-[11px] font-light transition-all focus:outline-none focus:border-foreground/20 focus:bg-transparent"
          />
        </div>
      </div>

      {/* Navigation - Restored Thin Style */}
      <nav className="flex-1 overflow-y-auto px-4 pb-8 custom-scrollbar">
        {filtered.length === 0 && (
          <p className="text-[10px] text-foreground/30 px-4 py-8 text-center italic uppercase tracking-widest">No results</p>
        )}
        {filtered.map((group) => (
          <div key={group.label} className="mb-8 last:mb-0">
            <h4 className="px-4 mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/20">
              {group.label}
            </h4>
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  className={cn(
                    "group flex w-full items-center rounded-sm px-4 py-1.5 text-xs font-light tracking-wide transition-all",
                    active === item.id
                      ? "bg-foreground/5 text-foreground"
                      : "text-foreground/40 hover:bg-foreground/[0.02] hover:text-foreground"
                  )}
                >
                  <span className="truncate">{item.label}</span>
                  {item.status && (
                    <span className={cn(
                      "ml-auto text-[8px] px-1 rounded-[2px] font-bold uppercase tracking-tighter",
                      item.status === 'new' ? 'bg-green-500/10 text-green-500/60' :
                      item.status === 'updated' ? 'bg-blue-500/10 text-blue-500/60' :
                      'bg-orange-500/10 text-orange-500/60'
                    )}>
                      {item.status}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="mt-auto px-6 py-6 border-t border-foreground/5 bg-foreground/[0.01]">
        <div className="flex items-center justify-between mb-6">
           <p className="text-[9px] text-foreground/20 font-bold uppercase tracking-[0.2em]">System</p>
           {mounted && (
            <div className="flex items-center gap-1 bg-foreground/[0.02] p-1 rounded-md border border-foreground/5">
              <button
                onClick={() => setTheme("light")}
                className={cn(
                  "p-1.5 rounded transition-all",
                  theme === "light" ? "bg-foreground/10 text-foreground" : "text-foreground/20 hover:text-foreground/40"
                )}
                title="Light Mode"
              >
                <Sun size={12} />
              </button>
              <button
                onClick={() => setTheme("dark")}
                className={cn(
                  "p-1.5 rounded transition-all",
                  theme === "dark" ? "bg-foreground/10 text-foreground" : "text-foreground/20 hover:text-foreground/40"
                )}
                title="Dark Mode (Charcoal)"
              >
                <Moon size={12} />
              </button>
              <button
                onClick={() => setTheme("night")}
                className={cn(
                  "p-1.5 rounded transition-all",
                  theme === "night" ? "bg-foreground/10 text-foreground" : "text-foreground/20 hover:text-foreground/40"
                )}
                title="Midnight Mode (Pure Black)"
              >
                <div className="relative">
                   <Moon size={12} className="fill-foreground text-foreground" />
                   <div className="absolute -top-1 -right-1 w-1 h-1 bg-yellow-500 rounded-full animate-pulse" />
                </div>
              </button>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 text-[11px] font-light text-foreground/40 hover:text-foreground transition-colors"
          >
            <Github size={13} />
            GitHub Repository
          </a>
          <a
            href="#"
            className="flex items-center gap-2.5 text-[11px] font-light text-foreground/40 hover:text-foreground transition-colors"
          >
            <Plus size={13} />
            Request Feature
          </a>
        </div>
      </div>
    </div>
  )

  return (
    <>
      <aside className="hidden md:flex fixed left-0 top-0 h-screen w-64 border-r border-foreground/5 bg-background flex-col z-40 overflow-hidden">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 bg-black/60 z-[110] backdrop-blur-sm"
            onClick={onMobileClose}
          />
          <aside className="md:hidden fixed left-0 top-0 h-screen w-72 bg-background border-r border-foreground/5 flex flex-col z-[120] overflow-hidden">
            {sidebarContent}
          </aside>
        </>
      )}
    </>
  )
}
