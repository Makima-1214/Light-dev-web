import { Button } from "@/components/ui/button"

export function PreviewButton() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="destructive">Destructive</Button>
      <Button disabled>Disabled</Button>
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
    </div>
  )
}

export function ButtonDefault() { return <Button>Default</Button> }
export function ButtonSecondary() { return <Button variant="secondary">Secondary</Button> }
export function ButtonOutline() { return <Button variant="outline">Outline</Button> }
export function ButtonGhost() { return <Button variant="ghost">Ghost</Button> }
export function ButtonDestructive() { return <Button variant="destructive">Destructive</Button> }
