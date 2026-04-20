"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  User, 
  PanelLeft,
  PanelRight,
  PanelTop,
  PanelBottom
} from "lucide-react"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="gap-2 h-10 px-6 rounded-full border-muted-foreground/20 hover:bg-muted transition-all group">
          <User className="w-4 h-4 text-muted-foreground group-hover:text-foreground" />
          <span>Edit Profile</span>
        </Button>
      </SheetTrigger>
      {/* Set usePortal={false} to render inside parent */}
      <SheetContent className="sm:max-w-[400px]" usePortal={false}>
        <SheetHeader className="space-y-1">
          <SheetTitle className="text-xl font-bold tracking-tight">Personal Profile</SheetTitle>
          <SheetDescription>
            Manage your account settings and preferences here.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-6 py-8">
          <div className="grid gap-2">
            <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Full Name
            </Label>
            <Input id="name" defaultValue="Pedro Duarte" className="bg-muted/30 border-border" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="username" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Username
            </Label>
            <Input id="username" defaultValue="@peduarte" className="bg-muted/30 border-border" />
          </div>
        </div>
        <SheetFooter className="mt-auto">
          <SheetClose asChild>
            <Button type="submit" className="w-full h-11 font-bold uppercase tracking-widest">
              Save Changes
            </Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

const DIRECTIONS = [
  { side: "left", label: "Menu", icon: <PanelLeft className="w-4 h-4" />, description: "Main navigation panel" },
  { side: "right", label: "Notifications", icon: <PanelRight className="w-4 h-4" />, description: "Activity and alerts" },
  { side: "top", label: "Header", icon: <PanelTop className="w-4 h-4" />, description: "Top system bar" },
  { side: "bottom", label: "Search", icon: <PanelBottom className="w-4 h-4" />, description: "Global search tool" },
] as const

export function SheetSide() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {DIRECTIONS.map(({ side, label, icon, description }) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="ghost" className="flex flex-col items-center justify-center h-24 w-24 gap-2 rounded-2xl border border-dashed border-border hover:border-foreground/30 hover:bg-muted/50 transition-all group">
              <div className="text-muted-foreground group-hover:text-foreground group-hover:scale-110 transition-all">
                {icon}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-foreground">
                {side}
              </span>
            </Button>
          </SheetTrigger>
          {/* Set usePortal={false} to render inside parent */}
          <SheetContent side={side} className={side === "top" || side === "bottom" ? "h-[250px]" : "w-[300px]"} usePortal={false}>
            <SheetHeader>
              <SheetTitle className="capitalize">{label} Explorer</SheetTitle>
              <SheetDescription className="text-[10px]">
                {description}.
              </SheetDescription>
            </SheetHeader>
            <div className="flex flex-col items-center justify-center h-full text-center space-y-2 py-4">
               <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center scale-75">
                  {icon}
               </div>
               <p className="text-[11px] text-muted-foreground max-w-[200px]">
                  This is a specialized view appearing from the <strong>{side}</strong>.
               </p>
            </div>
            <SheetFooter>
               <SheetClose asChild>
                  <Button variant="outline" size="sm" className="w-full text-[10px] h-8">Dismiss</Button>
               </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  )
}

export function PreviewSheet() {
  return (
    <div className="space-y-16 w-full py-8 max-w-2xl mx-auto">
      {/* Primary Action */}
      <div className="space-y-8 text-center">
        <div className="space-y-2">
           <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/30">Primary Action</h4>
           <div className="h-px w-12 bg-border mx-auto" />
        </div>
        <div className="flex justify-center">
          <SheetDemo />
        </div>
      </div>
      
      {/* Position Variants */}
      <div className="space-y-8">
        <div className="space-y-2 text-center">
           <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/30">Viewport Anchors</h4>
           <div className="h-px w-12 bg-border mx-auto" />
        </div>
        <div className="flex justify-center">
          <SheetSide />
        </div>
      </div>
    </div>
  )
}
