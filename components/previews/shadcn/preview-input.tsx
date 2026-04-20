import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function InputDefault() {
  return <Input type="email" placeholder="Email" />
}

export function InputFile() {
  return (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="picture">Picture</Label>
      <Input id="picture" type="file" />
    </div>
  )
}

export function InputDisabled() {
  return <Input disabled type="email" placeholder="Email" />
}

export function TextareaDefault() {
  return <Textarea placeholder="Type your message here." />
}

export function PreviewInput() {
  return (
    <div className="grid w-full max-w-sm items-center gap-4">
      <InputDefault />
      <InputFile />
      <InputDisabled />
      <TextareaDefault />
    </div>
  )
}
