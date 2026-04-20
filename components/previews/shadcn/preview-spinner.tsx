import { Spinner } from "@/components/ui/spinner"

export function SpinnerDemo() {
  return <Spinner />
}

export function SpinnerSizes() {
  return (
    <div className="flex items-center gap-6">
      <Spinner size="sm" />
      <Spinner size="default" />
      <Spinner size="lg" />
    </div>
  )
}

export function PreviewSpinner() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground">Default</h4>
        <SpinnerDemo />
      </div>
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground">Sizes</h4>
        <SpinnerSizes />
      </div>
    </div>
  )
}
