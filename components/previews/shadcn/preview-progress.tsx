"use client"
import * as React from "react"
import { Progress } from "@/components/ui/progress"

export function ProgressDemo() {
  const [progress, setProgress] = React.useState(13)

  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500)
    return () => clearTimeout(timer)
  }, [])

  return <Progress value={progress} className="w-[60%]" />
}

export function ProgressIndeterminate() {
  return <Progress value={undefined} className="w-[60%]" />
}

export function PreviewProgress() {
  return (
    <div className="space-y-8 w-full max-w-md">
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground">Default</h4>
        <ProgressDemo />
      </div>
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground">Indeterminate</h4>
        <ProgressIndeterminate />
      </div>
    </div>
  )
}
