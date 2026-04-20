"use client"

import { useState, useEffect } from "react"
import { CodeBlock } from "@/components/ui/code-block"
import { Check, Copy, Terminal } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

interface Variant {
  id: string
  label: string
  component: React.ReactNode
  code: string
}

interface ComponentBlockProps {
  title: string
  description?: string
  preview?: React.ReactNode 
  code?: string            
  variants?: Variant[]
  stack?: string[]
  usage?: string
  size?: "small" | "medium" | "large" | "full"
  align?: "top" | "center" | "bottom"
}

export function ComponentBlock({ 
  title, 
  description, 
  preview, 
  code, 
  variants, 
  stack, 
  usage, 
  size = "medium",
  align = "center" 
}: ComponentBlockProps) {
  const [tab, setTab] = useState<"preview" | "code">("preview")
  const [activeVariantIdx, setActiveVariantIdx] = useState(0)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setActiveVariantIdx(0)
  }, [variants, title])

  const hasVariants = !!(variants && variants.length > 0)
  const safeIdx = hasVariants ? Math.min(activeVariantIdx, variants.length - 1) : 0
  const activeVariant = hasVariants ? variants[safeIdx] : null

  const currentPreview = activeVariant ? activeVariant.component : preview
  const currentCode = activeVariant ? activeVariant.code : (code || "")

  const copyCode = () => {
    navigator.clipboard.writeText(currentCode)
    setCopied(true)
    toast.success("Copied to clipboard")
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="group relative my-10 flex flex-col space-y-4 animate-in fade-in duration-500">
      {/* Header Info */}
      <div className="flex flex-col space-y-3 mb-6">
        <div className="flex items-center gap-3">
           <h2 className="text-4xl font-extralight tracking-tight text-foreground">{title}</h2>
           {stack && (
             <div className="flex gap-1 translate-y-1">
               {stack.map(s => (
                 <span key={s} className="text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-sm bg-foreground/5 text-foreground/30 border border-foreground/5">
                   {s}
                 </span>
               ))}
             </div>
           )}
        </div>
        {description && <p className="text-base font-light text-muted-foreground max-w-[800px] leading-relaxed">{description}</p>}
      </div>

      {/* Tabs & Actions Bar */}
      <div className="flex items-center justify-between">
        <div className="inline-flex h-9 items-center justify-center rounded-lg bg-muted/50 p-1 text-muted-foreground border border-border/50">
           <button onClick={() => setTab("preview")} className={cn("inline-flex items-center justify-center white-space-nowrap rounded-md px-4 py-1 text-xs font-bold uppercase tracking-widest transition-all", tab === "preview" ? "bg-background text-foreground shadow-sm" : "hover:text-foreground/60")}>Preview</button>
           <button onClick={() => setTab("code")} className={cn("inline-flex items-center justify-center white-space-nowrap rounded-md px-4 py-1 text-xs font-bold uppercase tracking-widest transition-all", tab === "code" ? "bg-background text-foreground shadow-sm" : "hover:text-foreground/60")}>Code</button>
        </div>
        {tab === "code" && (
          <button onClick={copyCode} className="inline-flex items-center justify-center rounded-md text-[10px] font-bold uppercase tracking-widest transition-colors border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground h-8 px-4">
            {copied ? <Check className="mr-2 h-3.5 w-3.5 text-green-500" /> : <Copy className="mr-2 h-3.5 w-3.5" />}
            Copy Source
          </button>
        )}
      </div>

      {/* Main Container */}
      <div className="relative overflow-hidden rounded-xl border border-border bg-background shadow-sm mt-2">
        {tab === "preview" ? (
          <div className="flex flex-col w-full">
            {hasVariants && (
              <div className="flex items-center gap-1 border-b border-border bg-muted/20 p-1.5">
                 {variants.map((v, idx) => (
                    <button key={idx} onClick={() => setActiveVariantIdx(idx)} className={cn("px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-md transition-all", activeVariantIdx === idx ? "bg-background text-foreground shadow-sm border border-border/50" : "text-muted-foreground hover:text-foreground")}>{v.label}</button>
                 ))}
              </div>
            )}
            
            <div className={cn(
              "relative w-full flex min-h-[500px] overflow-hidden transition-all duration-300",
              size === "full" ? "p-0" : "p-12 md:p-20 bg-muted/5",
              align === "top" ? "items-start" : align === "bottom" ? "items-end" : "items-center justify-center"
            )}>
              <div className={cn(
                "relative z-0 w-full",
                size === "small" ? "max-w-[450px]" : 
                size === "medium" ? "max-w-[900px]" : 
                size === "large" ? "max-w-[1150px]" : "max-w-full",
                size !== "full" && "p-8 rounded-xl border border-border/50 bg-background shadow-2xl mx-auto"
              )}>
                <div className={cn("w-full flex", align === "center" || size !== "full" ? "justify-center" : "")}>
                  {currentPreview}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full bg-[#0d1117] text-white">
             <div className="max-h-[750px] overflow-auto custom-scrollbar p-1">
                <CodeBlock code={currentCode} />
             </div>
          </div>
        )}
      </div>

      {/* Usage/Docs Info */}
      {usage && (
        <div className="mt-8 p-6 rounded-xl bg-muted/20 border border-border/50">
           <div className="flex items-start gap-4">
             <div className="w-8 h-8 rounded-full bg-foreground/5 flex items-center justify-center shrink-0 mt-0.5"><Terminal className="h-4 w-4 text-muted-foreground" /></div>
             <div className="space-y-1">
               <p className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/40">Installation & Implementation</p>
               <p className="text-sm text-muted-foreground leading-relaxed italic">{usage}</p>
             </div>
           </div>
        </div>
      )}
    </div>
  )
}
