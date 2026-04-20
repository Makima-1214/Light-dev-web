export function LoginMinimal() {
  return (
    <div className="flex justify-center">
      <div className="border border-foreground/10 p-8 w-full max-w-sm">
        <h2 className="text-xl font-extralight text-foreground mb-1">Sign in</h2>
        <p className="text-xs font-light text-foreground/40 mb-8">Enter your credentials to continue</p>
        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Email</label>
            <input type="email" placeholder="you@example.com" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40">Password</label>
              <a href="#" className="text-[10px] font-light text-foreground/30 hover:text-foreground transition-colors">Forgot?</a>
            </div>
            <input type="password" placeholder="••••••••" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
          </div>
          <button className="w-full bg-foreground text-background py-3 text-xs font-light tracking-[0.2em] uppercase hover:bg-foreground/80 transition-colors">
            Sign In
          </button>
        </div>
        <p className="text-xs font-light text-foreground/30 text-center mt-6">
          No account?{" "}
          <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">Sign up</a>
        </p>
      </div>
    </div>
  )
}
