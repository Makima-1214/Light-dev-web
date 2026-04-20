"use client"

export function AlertVariant() {
  return (
    <div className="space-y-4 max-w-xl">
      {[
        {
          type: "Info",
          icon: "ℹ",
          cls: "border-blue-500/20 bg-blue-500/5 text-blue-300",
          msg: "Your project has been updated to the latest version.",
        },
        {
          type: "Success",
          icon: "✓",
          cls: "border-green-500/20 bg-green-500/5 text-green-300",
          msg: "Changes saved successfully. Your data is up to date.",
        },
        {
          type: "Warning",
          icon: "⚠",
          cls: "border-yellow-500/20 bg-yellow-500/5 text-yellow-300",
          msg: "Your trial expires in 3 days. Upgrade to continue.",
        },
        {
          type: "Error",
          icon: "✕",
          cls: "border-red-500/20 bg-red-500/5 text-red-300",
          msg: "Something went wrong. Please try again later.",
        },
        {
          type: "Default",
          icon: "→",
          cls: "border-foreground/10 bg-foreground/5 text-foreground/60",
          msg: "A neutral notification with some useful information.",
        },
      ].map((alert) => (
        <div key={alert.type} className={`flex items-start gap-4 border px-5 py-4 ${alert.cls}`}>
          <span className="text-sm mt-0.5 shrink-0">{alert.icon}</span>
          <div className="flex-1">
            <span className="text-[10px] font-light tracking-[0.2em] uppercase block mb-1 opacity-70">{alert.type}</span>
            <p className="text-xs font-light leading-relaxed opacity-80">{alert.msg}</p>
          </div>
          <button className="text-xs opacity-40 hover:opacity-80 transition-opacity shrink-0">✕</button>
        </div>
      ))}
    </div>
  )
}

export function PreviewAlerts() {
  return (
    <div className="space-y-4 max-w-xl">
      <p className="text-[10px] font-light tracking-[0.3em] uppercase text-foreground/30 mb-6">Alert Variants</p>
      <AlertVariant />
    </div>
  )
}
