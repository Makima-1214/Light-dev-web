"use client"
import { cn } from "@/lib/utils"
import { Slider } from "@/components/ui/slider"

type SliderProps = React.ComponentProps<typeof Slider>

export function SliderDemo({ className, ...props }: SliderProps) {
  return (
    <Slider
      defaultValue={[50]}
      max={100}
      step={1}
      className={cn("w-[60%]", className)}
      {...props}
    />
  )
}

export function SliderRange() {
  return (
    <Slider
      defaultValue={[25, 75]}
      max={100}
      step={1}
      className="w-[60%]"
    />
  )
}

export function PreviewSlider() {
  return (
    <div className="space-y-8 w-full max-w-md">
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground">Default</h4>
        <SliderDemo />
      </div>
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground">Range</h4>
        <SliderRange />
      </div>
    </div>
  )
}
