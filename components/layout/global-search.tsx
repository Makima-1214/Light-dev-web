"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { Kbd } from "@/components/ui/kbd"
import { COMPONENT_GROUPS } from "@/lib/components-data"
import { FileText, Layout, CreditCard, User, Box, Search } from "lucide-react"

export function GlobalSearch() {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = React.useCallback((command: () => void) => {
    setOpen(false)
    command()
  }, [])

  const getIcon = (groupLabel: string) => {
    switch (groupLabel) {
      case "Layout":
        return <Layout className="mr-2 h-4 w-4" />
      case "Sections":
        return <Box className="mr-2 h-4 w-4" />
      case "Components":
        return <CreditCard className="mr-2 h-4 w-4" />
      case "Auth":
        return <User className="mr-2 h-4 w-4" />
      case "UI Components":
        return <Box className="mr-2 h-4 w-4" />
      default:
        return <FileText className="mr-2 h-4 w-4" />
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 text-xs font-light text-foreground/40 border border-foreground/10 hover:border-foreground/20 transition-all rounded-md group"
      >
        <Search className="h-3 w-3" />
        <span className="hidden sm:inline-block">Search components...</span>
        <Kbd className="ml-auto hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex border-foreground/10">
          <span className="text-[10px] leading-none">⌘</span>K
        </Kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {COMPONENT_GROUPS.map((group) => (
            <React.Fragment key={group.label}>
              <CommandGroup heading={group.label}>
                {group.items.map((item) => (
                  <CommandItem
                    key={item.id}
                    onSelect={() => {
                      runCommand(() => router.push(`/components?id=${item.id}`))
                    }}
                  >
                    {getIcon(group.label)}
                    <span>{item.label}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandSeparator />
            </React.Fragment>
          ))}
          <CommandGroup heading="General">
            <CommandItem
              onSelect={() => {
                runCommand(() => router.push("/"))
              }}
            >
              <Layout className="mr-2 h-4 w-4" />
              <span>Home</span>
            </CommandItem>
            <CommandItem
              onSelect={() => {
                runCommand(() => router.push("/components"))
              }}
            >
              <Box className="mr-2 h-4 w-4" />
              <span>All Components</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
