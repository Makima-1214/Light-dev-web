"use client"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export function CheckboxDefault() {
  return (
    <div className="flex items-center gap-3">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  )
}

export function CheckboxDisabled() {
  return (
    <div className="flex items-center gap-3">
      <Checkbox id="disabled" disabled />
      <Label htmlFor="disabled">Disabled option</Label>
    </div>
  )
}

export function PreviewCheckbox() {
  return (
    <div className="space-y-4">
      <CheckboxDefault />
      <CheckboxDisabled />
    </div>
  )
}
