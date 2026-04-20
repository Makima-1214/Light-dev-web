"use client"

export function BadgesVariant() {
  return (
    <div className="flex flex-wrap gap-3">
      {[
        { label: "Default", cls: "border border-foreground/20 text-foreground/60" },
        { label: "Active", cls: "bg-foreground text-background" },
        { label: "Success", cls: "border border-green-500/30 text-green-400" },
        { label: "Warning", cls: "border border-yellow-500/30 text-yellow-400" },
        { label: "Error", cls: "border border-red-500/30 text-red-400" },
        { label: "Info", cls: "border border-blue-500/30 text-blue-400" },
      ].map((b) => (
        <span key={b.label} className={`inline-flex items-center px-3 py-1 text-[10px] font-light tracking-[0.2em] uppercase ${b.cls}`}>
          {b.label}
        </span>
      ))}
    </div>
  )
}

export function TagsVariant() {
  return (
    <div className="flex flex-wrap gap-2">
      {["Next.js", "React", "TypeScript", "Tailwind", "shadcn/ui", "Vercel", "Node.js", "PostgreSQL"].map((tag) => (
        <span key={tag} className="inline-flex items-center px-3 py-1.5 bg-foreground/5 border border-foreground/10 text-xs font-light text-foreground/50 hover:text-foreground hover:border-foreground/30 transition-all cursor-pointer">
          {tag}
        </span>
      ))}
    </div>
  )
}

export function StatusIndicators() {
  return (
    <div className="flex flex-col gap-3">
      {[
        { label: "Online", color: "bg-green-400" },
        { label: "Away", color: "bg-yellow-400" },
        { label: "Busy", color: "bg-red-400" },
        { label: "Offline", color: "bg-foreground/20" },
      ].map((s) => (
        <div key={s.label} className="flex items-center gap-3">
          <span className={`w-2 h-2 rounded-full ${s.color}`} />
          <span className="text-xs font-light text-foreground/60">{s.label}</span>
        </div>
      ))}
    </div>
  )
}

export function PreviewBadges() {
  return (
    <div className="space-y-10">
      <div>
        <p className="text-[10px] font-light tracking-[0.3em] uppercase text-foreground/30 mb-4">Badges</p>
        <BadgesVariant />
      </div>
      <div>
        <p className="text-[10px] font-light tracking-[0.3em] uppercase text-foreground/30 mb-4">Tags</p>
        <TagsVariant />
      </div>
      <div>
        <p className="text-[10px] font-light tracking-[0.3em] uppercase text-foreground/30 mb-4">Status Indicators</p>
        <StatusIndicators />
      </div>
    </div>
  )
}
