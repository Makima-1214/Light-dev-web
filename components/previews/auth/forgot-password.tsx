export function ForgotPassword() {
  return (
    <div className="flex justify-center">
      <div className="border border-foreground/10 p-8 w-full max-w-sm">
        <div className="w-10 h-10 border border-foreground/20 flex items-center justify-center mb-6">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground/60">
            <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </div>
        <h2 className="text-xl font-extralight text-foreground mb-1">Forgot password?</h2>
        <p className="text-xs font-light text-foreground/40 mb-8">
          Enter your email and we'll send you a reset link.
        </p>
        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Email</label>
            <input type="email" placeholder="you@example.com" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
          </div>
          <button className="w-full bg-foreground text-background py-3 text-xs font-light tracking-[0.2em] uppercase hover:bg-foreground/80 transition-colors">
            Send Reset Link
          </button>
        </div>
        <a href="#" className="flex items-center justify-center gap-2 text-xs font-light text-foreground/30 hover:text-foreground transition-colors mt-6">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 12H5M5 12l7-7M5 12l7 7"/></svg>
          Back to sign in
        </a>
      </div>
    </div>
  )
}
