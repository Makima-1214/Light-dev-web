export function LoginSplit() {
  return (
    <div className="border border-foreground/10 flex min-h-[420px] w-full">
      {/* Left panel */}
      <div className="hidden md:flex flex-col justify-between w-1/2 bg-foreground/5 border-r border-foreground/10 p-8">
        <span className="text-sm font-light tracking-[0.3em] uppercase text-foreground">Brand</span>
        <div>
          <p className="text-lg font-extralight text-foreground/80 leading-relaxed mb-4">
            "The best component library I've used. Saved me weeks of work."
          </p>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-foreground/20 flex items-center justify-center">
              <span className="text-xs font-light text-foreground/60">JD</span>
            </div>
            <div>
              <span className="text-xs font-light text-foreground/70 block">John Doe</span>
              <span className="text-[10px] font-light text-foreground/30">Senior Developer</span>
            </div>
          </div>
        </div>
      </div>
      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-xs">
          <h2 className="text-xl font-extralight text-foreground mb-1">Sign in</h2>
          <p className="text-xs font-light text-foreground/40 mb-8">Welcome back</p>
          <div className="space-y-4">
            <input type="email" placeholder="Email" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
            <input type="password" placeholder="Password" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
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
    </div>
  )
}
