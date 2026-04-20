"use client"

import { useEffect, useState } from "react"
import { codeToHtml } from "shiki"

interface CodeBlockProps {
  code: string
  lang?: string
}

export function CodeBlock({ code, lang = "tsx" }: CodeBlockProps) {
  const [html, setHtml] = useState<string>("")
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    codeToHtml(code, {
      lang,
      theme: "github-dark-dimmed",
    }).then(setHtml)
  }, [code, lang])

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative group">
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-light tracking-[0.15em] uppercase bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white/50 hover:text-white/80 transition-all rounded-sm opacity-0 group-hover:opacity-100"
      >
        {copied ? (
          <>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Copied
          </>
        ) : (
          <>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            Copy
          </>
        )}
      </button>

      {html ? (
        <div
          className="overflow-x-auto text-[12.5px] leading-relaxed [&>pre]:p-5 [&>pre]:rounded-none [&>pre]:!bg-[#1c2128] [&>pre]:min-h-[60px]"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <pre className="p-5 text-[12.5px] leading-relaxed text-foreground/40 bg-[#1c2128] overflow-x-auto">
          <code>{code}</code>
        </pre>
      )}
    </div>
  )
}
