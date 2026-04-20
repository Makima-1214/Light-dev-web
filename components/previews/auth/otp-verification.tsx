export function OTPVerification() {
  return (
    <div className="flex justify-center">
      <div className="border border-foreground/10 p-8 w-full max-w-sm">
        <div className="w-10 h-10 border border-foreground/20 flex items-center justify-center mb-6">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground/60">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
        </div>
        <h2 className="text-xl font-extralight text-foreground mb-1">Verify your email</h2>
        <p className="text-xs font-light text-foreground/40 mb-2">We sent a 6-digit code to</p>
        <p className="text-xs font-light text-foreground/70 mb-8">you@example.com</p>
        <div className="flex gap-2 mb-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <input
              key={i}
              type="text"
              maxLength={1}
              className="w-full aspect-square text-center bg-transparent border border-foreground/20 text-lg font-extralight text-foreground focus:outline-none focus:border-foreground/60 transition-colors"
            />
          ))}
        </div>
        <button className="w-full bg-foreground text-background py-3 text-xs font-light tracking-[0.2em] uppercase hover:bg-foreground/80 transition-colors mb-4">
          Verify Code
        </button>
        <p className="text-xs font-light text-foreground/30 text-center">
          Didn't receive it?{" "}
          <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">Resend code</a>
        </p>
      </div>
    </div>
  )
}
