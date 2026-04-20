"use client"

import { useState } from "react"

function LoginMinimal() {
  return (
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
        <button className="w-full bg-foreground text-background py-3 text-xs font-light tracking-[0.2em] uppercase hover:bg-foreground/80 transition-colors mt-2">
          Sign In
        </button>
      </div>
      <p className="text-xs font-light text-foreground/30 text-center mt-6">
        No account?{" "}
        <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">Sign up</a>
      </p>
    </div>
  )
}

function LoginWithOAuth() {
  return (
    <div className="border border-foreground/10 p-8 w-full max-w-sm">
      <h2 className="text-xl font-extralight text-foreground mb-1">Welcome back</h2>
      <p className="text-xs font-light text-foreground/40 mb-8">Sign in to your account</p>
      <div className="space-y-3 mb-6">
        {[
          { name: "GitHub", icon: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
          )},
          { name: "Google", icon: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
          )},
        ].map((p) => (
          <button key={p.name} className="w-full flex items-center justify-center gap-3 border border-foreground/20 py-3 text-xs font-light text-foreground/60 hover:text-foreground hover:border-foreground/40 transition-all">
            {p.icon}
            Continue with {p.name}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-4 mb-5">
        <div className="flex-1 h-px bg-foreground/10" />
        <span className="text-[10px] font-light text-foreground/30 tracking-widest uppercase">or</span>
        <div className="flex-1 h-px bg-foreground/10" />
      </div>
      <div className="space-y-3">
        <input type="email" placeholder="Email address" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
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
  )
}

function RegisterCard() {
  return (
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
  )
}

function ForgotPassword() {
  return (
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
  )
}

function OTPVerification() {
  return (
    <div className="border border-foreground/10 p-8 w-full max-w-sm">
      <div className="w-10 h-10 border border-foreground/20 flex items-center justify-center mb-6">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground/60">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
      </div>
      <h2 className="text-xl font-extralight text-foreground mb-1">Verify your email</h2>
      <p className="text-xs font-light text-foreground/40 mb-2">
        We sent a 6-digit code to
      </p>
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
  )
}

function ResetPassword() {
  return (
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
        {/* Password strength */}
        <div>
          <div className="flex gap-1 mb-1">
            {["bg-red-500", "bg-yellow-500", "bg-green-500", "bg-foreground/10"].map((c, i) => (
              <div key={i} className={`flex-1 h-0.5 ${i < 3 ? c : "bg-foreground/10"}`} />
            ))}
          </div>
          <span className="text-[10px] font-light text-foreground/30">Strong password</span>
        </div>
        <button className="w-full bg-foreground text-background py-3 text-xs font-light tracking-[0.2em] uppercase hover:bg-foreground/80 transition-colors">
          Reset Password
        </button>
      </div>
    </div>
  )
}

function LoginSplitLayout() {
  return (
    <div className="border border-foreground/10 flex min-h-[420px] w-full">
      {/* Left panel */}
      <div className="hidden md:flex flex-col justify-between w-1/2 bg-foreground/5 border-r border-foreground/10 p-8">
        <span className="text-sm font-light tracking-[0.3em] uppercase text-foreground">Lighten</span>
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

const variants = [
  { label: "Login — Minimal", component: <LoginMinimal /> },
  { label: "Login — With OAuth", component: <LoginWithOAuth /> },
  { label: "Register", component: <RegisterCard /> },
  { label: "Forgot Password", component: <ForgotPassword /> },
  { label: "OTP Verification", component: <OTPVerification /> },
  { label: "Reset Password", component: <ResetPassword /> },
  { label: "Split Layout", component: <LoginSplitLayout /> },
]

export function PreviewLoginCard() {
  const [active, setActive] = useState(0)

  return (
    <div>
      {/* Variant tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {variants.map((v, i) => (
          <button
            key={v.label}
            onClick={() => setActive(i)}
            className={`px-3 py-1.5 text-[10px] font-light tracking-[0.15em] uppercase border transition-all ${
              active === i
                ? "border-foreground/50 text-foreground bg-foreground/5"
                : "border-foreground/10 text-foreground/40 hover:text-foreground/70 hover:border-foreground/30"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      {/* Preview */}
      <div className="flex justify-center">
        {variants[active].component}
      </div>
    </div>
  )
}
