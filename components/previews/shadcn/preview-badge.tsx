import { Badge } from "@/components/ui/badge"

export function PreviewBadge() {
  return (
    <div className="flex flex-wrap gap-3">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </div>
  )
}

export function BadgeDefault() { return <Badge>Default</Badge> }
export function BadgeSecondary() { return <Badge variant="secondary">Secondary</Badge> }
export function BadgeOutline() { return <Badge variant="outline">Outline</Badge> }
export function BadgeDestructive() { return <Badge variant="destructive">Destructive</Badge> }
