"use client"
import { useState } from "react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Button } from "@/components/ui/button"

export function CollapsibleDefault() {
  const [open, setOpen] = useState(false)
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-sm space-y-2">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold">Starred repositories</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">{open ? "Hide" : "Show"}</Button>
        </CollapsibleTrigger>
      </div>
      <div className="border border-foreground/10 px-4 py-2 text-sm">@radix-ui/primitives</div>
      <CollapsibleContent className="space-y-2">
        <div className="border border-foreground/10 px-4 py-2 text-sm">@radix-ui/colors</div>
        <div className="border border-foreground/10 px-4 py-2 text-sm">@stitches/react</div>
      </CollapsibleContent>
    </Collapsible>
  )
}

export function PreviewCollapsible() {
  return <CollapsibleDefault />
}
