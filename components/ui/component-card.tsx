"use client"

import React from "react"
import { Eye, Code2, Copy, Check } from "lucide-react"
import { useState } from "react"

interface ComponentCardProps {
  title: string
  status?: "new" | "updated" | "beta"
  children: React.ReactNode
  onViewCode: () => void
  onViewDetail: () => void
}

export function ComponentCard({ title, status, children, onViewCode, onViewDetail }: ComponentCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation()
    // Logic copy code bisa ditambahkan di sini
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div 
      onClick={onViewDetail}
      className="group relative flex flex-col border border-foreground/5 bg-foreground/[0.02] hover:bg-foreground/[0.04] transition-all duration-300 rounded-lg overflow-hidden cursor-pointer"
    >
      {/* Header Card */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-foreground/5">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-light tracking-wider text-foreground/50 group-hover:text-foreground/80 transition-colors uppercase">
            {title}
          </span>
          {status && (
            <span className={`text-[8px] uppercase px-1.5 py-0.5 rounded-full ${
              status === 'new' ? 'bg-green-500/10 text-green-500' :
              status === 'updated' ? 'bg-blue-500/10 text-blue-500' :
              'bg-yellow-500/10 text-yellow-500'
            }`}>
              {status}
            </span>
          )}
        </div>
        
        {/* Quick Actions */}
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={handleCopy}
            className="p-1.5 hover:bg-foreground/10 rounded transition-colors text-foreground/40 hover:text-foreground"
            title="Quick Copy"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Mini Preview Area */}
      <div className="relative flex-1 min-h-[180px] flex items-center justify-center p-6 overflow-hidden bg-background/50">
        {/* We wrap children in a div that scales them down if they are too big */}
        <div className="w-full h-full flex items-center justify-center transform transition-transform duration-500 group-hover:scale-[1.02]">
          {children}
        </div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
          <button 
            onClick={(e) => { e.stopPropagation(); onViewDetail(); }}
            className="px-4 py-2 bg-foreground text-background text-[10px] font-light tracking-[0.2em] uppercase hover:bg-foreground/80 transition-all flex items-center gap-2"
          >
            <Eye className="w-3.5 h-3.5" />
            Detail
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onViewCode(); }}
            className="px-4 py-2 border border-foreground/20 text-foreground text-[10px] font-light tracking-[0.2em] uppercase hover:bg-foreground/5 transition-all flex items-center gap-2"
          >
            <Code2 className="w-3.5 h-3.5" />
            Code
          </button>
        </div>
      </div>
    </div>
  )
}
