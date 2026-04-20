export function Register() {
  return (
    <div className="flex justify-center">
      <div className="border border-foreground/10 p-8 w-full max-w-sm">
        <h2 className="text-xl font-extralight text-foreground mb-1">Create account</h2>
        <p className="text-xs font-light text-foreground/40 mb-8">Start building for free today</p>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">First name</label>
              <input type="text" placeholder="John" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
            </div>
            <div>
              <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Last name</label>
              <input type="text" placeholder="Doe" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
            </div>
          </div>
          <div>
            <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Email</label>
            <input type="email" placeholder="you@example.com" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
          </div>
          <div>
            <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Password</label>
            <input type="password" placeholder="Min. 8 characters" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
          </div>
          <div>
            <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Confirm password</label>
            <input type="password" placeholder="••••••••" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
          </div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" className="mt-0.5 w-4 h-4 border border-foreground/30 bg-transparent accent-foreground shrink-0" />
            <span className="text-xs font-light text-foreground/40 leading-relaxed">
              I agree to the{" "}
              <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">Terms of Service</a>
              {" "}and{" "}
              <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">Privacy Policy</a>
            </span>
          </label>
          <button className="w-full bg-foreground text-background py-3 text-xs font-light tracking-[0.2em] uppercase hover:bg-foreground/80 transition-colors">
            Create Account
          </button>
        </div>
        <p className="text-xs font-light text-foreground/30 text-center mt-6">
          Already have an account?{" "}
          <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">Sign in</a>
        </p>
      </div>
    </div>
  )
}
