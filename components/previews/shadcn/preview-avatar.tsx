import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function AvatarImageVariant() {
  return (
    <Avatar>
      <AvatarImage src="/placeholder-user.jpg" alt="User" />
      <AvatarFallback>JD</AvatarFallback>
    </Avatar>
  )
}

export function AvatarFallbackVariant() {
  return (
    <Avatar>
      <AvatarFallback>JD</AvatarFallback>
    </Avatar>
  )
}

export function PreviewAvatar() {
  return (
    <div className="flex items-center gap-6">
      <div className="flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground">Image</span>
        <AvatarImageVariant />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground">Fallback</span>
        <AvatarFallbackVariant />
      </div>
    </div>
  )
}
