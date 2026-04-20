import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function AlertDefault() {
  return (
    <Alert>
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
    </Alert>
  )
}

export function AlertDestructive() {
  return (
    <Alert variant="destructive">
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>Your session has expired. Please log in again.</AlertDescription>
    </Alert>
  )
}

export function PreviewAlert() {
  return (
    <div className="space-y-4 max-w-md w-full">
      <AlertDefault />
      <AlertDestructive />
    </div>
  )
}
