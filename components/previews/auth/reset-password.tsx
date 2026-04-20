export function ResetPassword() {
  return (
    <div className="flex justify-center">
      <div className="border border-foreground/10 p-8 w-full max-w-sm">
        <div className="w-10 h-10 border border-foreground/20 flex items-center justify-center mb-6">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground/60">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        </div>
        <h2 className="text-xl font-extralight text-foreground mb-1">Reset password</h2>
        <p className="text-xs font-light text-foreground/40 mb-8">Choose a strong new password.</p>
        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">New password</label>
            <input type="password" placeholder="Min. 8 characters" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
          </div>
          <div>
            <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Confirm new password</label>
            <input type="password" placeholder="••••••••" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
          </div>
          <div>
            <div className="flex gap-1 mb-1">
              {[0,1,2,3].map((i) => (
                <div key={i} className={`flex-1 h-0.5 ${["bg-red-500","bg-yellow-500","bg-green-500","bg-foreground/10"][i]}`} />
              ))}
            </div>
            <span className="text-[10px] font-light text-foreground/30">Strong password</span>
          </div>
          <button className="w-full bg-foreground text-background py-3 text-xs font-light tracking-[0.2em] uppercase hover:bg-foreground/80 transition-colors">
            Reset Password
          </button>
        </div>
      </div>
    </div>
  )
}
