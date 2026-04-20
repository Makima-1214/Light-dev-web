﻿// Source code strings for the component preview tabs
// Each key maps to a section id in app/components/page.tsx

export const codes: Record<string, string> = {

  navigation: `export function NavMinimal() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border border-foreground/10">
      <span className="text-sm font-light tracking-[0.3em] uppercase">Brand</span>
      <ul className="flex items-center gap-8">
        {["Home", "Work", "About", "Contact"].map((item) => (
          <li key={item}>
            <a href="#" className="text-xs font-light tracking-[0.2em] uppercase text-foreground/50 hover:text-foreground transition-colors">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}`,

  navigation_cta: `export function NavCTA() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border border-foreground/10 bg-foreground/5">
      <span className="text-sm font-light tracking-[0.3em] uppercase">Brand</span>
      <ul className="flex items-center gap-8">
        {["Features", "Pricing", "Docs"].map((item) => (
          <li key={item}>
            <a href="#" className="text-xs font-light tracking-[0.2em] uppercase text-foreground/50 hover:text-foreground transition-colors">
              {item}
            </a>
          </li>
        ))}
      </ul>
      <button className="px-5 py-2 bg-foreground text-background text-xs font-light tracking-[0.2em] uppercase hover:bg-foreground/80 transition-colors">
        Get Started
      </button>
    </nav>
  )
}`,

  navigation_centered: `export function NavCentered() {
  return (
    <nav className="relative flex items-center justify-center px-6 py-4 border border-foreground/10">
      <ul className="flex items-center gap-8 absolute left-6">
        {["Work", "About"].map((item) => (
          <li key={item}>
            <a href="#" className="text-xs font-light tracking-[0.2em] uppercase text-foreground/50 hover:text-foreground transition-colors">
              {item}
            </a>
          </li>
        ))}
      </ul>
      <span className="text-sm font-light tracking-[0.3em] uppercase">Brand</span>
      <ul className="flex items-center gap-8 absolute right-6">
        {["Services", "Contact"].map((item) => (
          <li key={item}>
            <a href="#" className="text-xs font-light tracking-[0.2em] uppercase text-foreground/50 hover:text-foreground transition-colors">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}`,

  header: `export function HeaderBasic() {
  return (
    <div className="px-6 py-10 border border-foreground/10">
      <span className="text-xs font-light tracking-[0.3em] uppercase text-foreground/40 block mb-3">Category</span>
      <h1 className="text-3xl font-extralight tracking-[-0.02em] text-foreground mb-4">Page Title Goes Here</h1>
      <p className="text-sm font-light text-foreground/50 max-w-xl">
        A short description of this page or section. Keep it concise and informative.
      </p>
    </div>
  )
}`,

  header_breadcrumb: `export function HeaderBreadcrumb() {
  return (
    <div className="px-6 py-10 border border-foreground/10">
      <div className="flex items-center gap-2 mb-6">
        {["Home", "Blog", "Article"].map((crumb, i, arr) => (
          <span key={crumb} className="flex items-center gap-2">
            <a href="#" className={\`text-xs font-light tracking-wide \${i === arr.length - 1 ? "text-foreground" : "text-foreground/40 hover:text-foreground transition-colors"}\`}>
              {crumb}
            </a>
            {i < arr.length - 1 && <span className="text-foreground/20 text-xs">/</span>}
          </span>
        ))}
      </div>
      <h1 className="text-3xl font-extralight tracking-[-0.02em] text-foreground mb-4">Article Title</h1>
      <div className="flex items-center gap-6 text-xs font-light text-foreground/40">
        <span>April 18, 2026</span>
        <span>·</span>
        <span>5 min read</span>
      </div>
    </div>
  )
}`,

  header_dashboard: `export function HeaderDashboard() {
  return (
    <div className="px-6 py-5 border border-foreground/10 flex items-center justify-between">
      <div>
        <h1 className="text-lg font-extralight text-foreground">Dashboard</h1>
        <p className="text-xs font-light text-foreground/40 mt-0.5">Welcome back, User</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="px-4 py-2 border border-foreground/20 text-xs font-light tracking-wide text-foreground/60 hover:text-foreground hover:border-foreground/40 transition-all">
          Export
        </button>
        <button className="px-4 py-2 bg-foreground text-background text-xs font-light tracking-wide hover:bg-foreground/80 transition-colors">
          + New
        </button>
      </div>
    </div>
  )
}`,

  footer: `export function FooterMinimal() {
  return (
    <footer className="px-6 py-8 border border-foreground/10 flex items-center justify-between">
      <span className="text-xs font-light tracking-[0.2em] uppercase text-foreground/40">Brand © 2026</span>
      <span className="text-xs font-light text-foreground/30">Built with Next.js</span>
    </footer>
  )
}`,

  footer_links: `export function FooterLinks() {
  return (
    <footer className="px-6 py-10 border border-foreground/10">
      <div className="flex flex-col sm:flex-row justify-between gap-8 mb-10">
        <div>
          <span className="text-sm font-light tracking-[0.3em] uppercase text-foreground block mb-2">Brand</span>
          <p className="text-xs font-light text-foreground/40 max-w-xs">A short tagline or description about your product or company.</p>
        </div>
        <div className="flex gap-12">
          {[
            { group: "Product", links: ["Features", "Pricing", "Changelog"] },
            { group: "Company", links: ["About", "Blog", "Contact"] },
          ].map((col) => (
            <div key={col.group}>
              <span className="text-[10px] font-light tracking-[0.3em] uppercase text-foreground/30 block mb-3">{col.group}</span>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-xs font-light text-foreground/50 hover:text-foreground transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="pt-6 border-t border-foreground/10 flex items-center justify-between">
        <span className="text-[10px] font-light text-foreground/20">© 2026 Brand. All rights reserved.</span>
        <div className="flex gap-4">
          {["Twitter", "GitHub"].map((s) => (
            <a key={s} href="#" className="text-[10px] font-light text-foreground/30 hover:text-foreground transition-colors">{s}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}`,

  hero: `export function HeroCentered() {
  return (
    <div className="border border-foreground/10 py-20 px-8 text-center">
      <span className="text-[10px] font-light tracking-[0.4em] uppercase text-foreground/30 block mb-4">Tagline here</span>
      <h1 className="text-4xl md:text-5xl font-extralight tracking-[-0.02em] text-foreground mb-6">
        Your Hero Title<br />
        <span className="text-foreground/40">Goes Right Here</span>
      </h1>
      <p className="text-sm font-light text-foreground/40 max-w-md mx-auto mb-10">
        A compelling subtitle that explains your product value in one or two sentences.
      </p>
      <div className="flex items-center justify-center gap-4">
        <button className="px-8 py-3 bg-foreground text-background text-xs font-light tracking-[0.2em] uppercase hover:bg-foreground/80 transition-colors">
          Get Started
        </button>
        <button className="px-8 py-3 border border-foreground/20 text-xs font-light tracking-[0.2em] uppercase text-foreground/60 hover:text-foreground hover:border-foreground/40 transition-all">
          Learn More
        </button>
      </div>
    </div>
  )
}`,

  hero_left: `export function HeroLeft() {
  return (
    <div className="border border-foreground/10 py-16 px-8">
      <div className="inline-flex items-center gap-2 border border-foreground/20 px-3 py-1.5 mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-foreground/60" />
        <span className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/50">New release v2.0</span>
      </div>
      <h1 className="text-4xl md:text-5xl font-extralight tracking-[-0.02em] text-foreground mb-6 max-w-2xl">
        Build your next project with confidence
      </h1>
      <p className="text-sm font-light text-foreground/40 max-w-lg mb-10 leading-relaxed">
        A complete UI template system with everything you need to ship fast. Copy, paste, and customize.
      </p>
      <button className="px-8 py-3 bg-foreground text-background text-xs font-light tracking-[0.2em] uppercase hover:bg-foreground/80 transition-colors">
        Start Building →
      </button>
    </div>
  )
}`,

  pricing: `export function PricingCard({ name, price, period, features, cta, highlight }: {
  name: string
  price: string
  period: string
  features: string[]
  cta: string
  highlight?: boolean
}) {
  return (
    <div className={\`border p-8 flex flex-col \${highlight ? "border-foreground/40 bg-foreground/5" : "border-foreground/10"}\`}>
      <span className="text-xs font-light tracking-[0.3em] uppercase text-foreground/40 block mb-3">{name}</span>
      <div className="mb-6">
        <span className="text-4xl font-extralight text-foreground">{price}</span>
        <span className="text-xs font-light text-foreground/30 ml-2">/ {period}</span>
      </div>
      <ul className="space-y-3 mb-10 flex-1">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-3 text-xs font-light text-foreground/60">
            <span className="text-foreground/30">—</span>
            {f}
          </li>
        ))}
      </ul>
      <button className={\`w-full py-3 text-xs font-light tracking-[0.2em] uppercase transition-colors \${highlight ? "bg-foreground text-background hover:bg-foreground/80" : "border border-foreground/20 text-foreground/60 hover:text-foreground"}\`}>
        {cta}
      </button>
    </div>
  )
}`,

  cards: `export function StatCard({ title, value, change }: { title: string; value: string; change: string }) {
  return (
    <div className="border border-foreground/10 p-6">
      <span className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-3">
        {title}
      </span>
      <span className="text-3xl font-extralight text-foreground block mb-2">{value}</span>
      <span className="text-xs font-light text-foreground/40">{change} this month</span>
    </div>
  )
}`,

  cards_content: `export function ContentCard({ tag, title, desc, date }: { tag: string; title: string; desc: string; date: string }) {
  return (
    <div className="border border-foreground/10 p-6 group hover:border-foreground/30 transition-colors cursor-pointer">
      <span className="text-[10px] font-light tracking-[0.3em] uppercase text-foreground/40 block mb-4">{tag}</span>
      <h3 className="text-base font-extralight text-foreground mb-3 group-hover:text-foreground/70 transition-colors">
        {title}
      </h3>
      <p className="text-xs font-light text-foreground/40 mb-6 leading-relaxed">{desc}</p>
      <span className="text-[10px] font-light text-foreground/30">{date}</span>
    </div>
  )
}`,

  cards_profile: `export function ProfileCard() {
  return (
    <div className="border border-foreground/10 p-6 max-w-xs">
      <div className="w-12 h-12 rounded-full bg-foreground/10 mb-4 flex items-center justify-center">
        <span className="text-sm font-light text-foreground/60">JD</span>
      </div>
      <h3 className="text-base font-extralight text-foreground mb-1">John Doe</h3>
      <p className="text-xs font-light text-foreground/40 mb-4">Full Stack Developer</p>
      <div className="flex gap-3">
        <button className="flex-1 py-2 border border-foreground/20 text-xs font-light text-foreground/60 hover:text-foreground hover:border-foreground/40 transition-all">
          Follow
        </button>
        <button className="flex-1 py-2 bg-foreground text-background text-xs font-light hover:bg-foreground/80 transition-colors">
          Message
        </button>
      </div>
    </div>
  )
}`,

  forms: `export function ContactForm() {
  return (
    <div className="border border-foreground/10 p-8 max-w-lg">
      <h3 className="text-lg font-extralight text-foreground mb-6">Send a message</h3>
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Name</label>
            <input type="text" placeholder="Your name" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
          </div>
          <div>
            <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Email</label>
            <input type="email" placeholder="you@example.com" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
          </div>
        </div>
        <div>
          <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Subject</label>
          <input type="text" placeholder="What's this about?" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
        </div>
        <div>
          <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Message</label>
          <textarea rows={4} placeholder="Your message..." className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors resize-none" />
        </div>
        <button className="w-full bg-foreground text-background py-3 text-xs font-light tracking-[0.2em] uppercase hover:bg-foreground/80 transition-colors">
          Send Message
        </button>
      </div>
    </div>
  )
}`,

  forms_search: `export function SearchInput() {
  return (
    <div className="max-w-md">
      <div className="flex items-center border border-foreground/20 focus-within:border-foreground/50 transition-colors">
        <svg className="ml-4 text-foreground/30 shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
        <input type="search" placeholder="Search components..." className="flex-1 bg-transparent px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/20 focus:outline-none" />
      </div>
    </div>
  )
}`,

  forms_select: `export function SelectInput() {
  return (
    <div className="max-w-xs">
      <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Framework</label>
      <select className="w-full bg-background border border-foreground/20 px-4 py-3 text-sm font-light text-foreground/60 focus:outline-none focus:border-foreground/50 transition-colors appearance-none">
        <option>Next.js</option>
        <option>Remix</option>
        <option>Astro</option>
        <option>SvelteKit</option>
      </select>
    </div>
  )
}`,

  badges: `export function BadgesVariant() {
  return (
    <div className="flex flex-wrap gap-3">
      {[
        { label: "Default", cls: "border border-foreground/20 text-foreground/60" },
        { label: "Active", cls: "bg-foreground text-background" },
        { label: "Success", cls: "border border-green-500/30 text-green-400" },
        { label: "Warning", cls: "border border-yellow-500/30 text-yellow-400" },
        { label: "Error", cls: "border border-red-500/30 text-red-400" },
        { label: "Info", cls: "border border-blue-500/30 text-blue-400" },
      ].map((b) => (
        <span key={b.label} className={\`inline-flex items-center px-3 py-1 text-[10px] font-light tracking-[0.2em] uppercase \${b.cls}\`}>
          {b.label}
        </span>
      ))}
    </div>
  )
}`,

  badges_tags: `export function TagsVariant() {
  return (
    <div className="flex flex-wrap gap-2">
      {["Next.js", "React", "TypeScript", "Tailwind", "shadcn/ui", "Vercel", "Node.js", "PostgreSQL"].map((tag) => (
        <span key={tag} className="inline-flex items-center px-3 py-1.5 bg-foreground/5 border border-foreground/10 text-xs font-light text-foreground/50 hover:text-foreground hover:border-foreground/30 transition-all cursor-pointer">
          {tag}
        </span>
      ))}
    </div>
  )
}`,

  badges_status: `export function StatusIndicators() {
  return (
    <div className="flex flex-col gap-3">
      {[
        { label: "Online", color: "bg-green-400" },
        { label: "Away", color: "bg-yellow-400" },
        { label: "Busy", color: "bg-red-400" },
        { label: "Offline", color: "bg-foreground/20" },
      ].map((s) => (
        <div key={s.label} className="flex items-center gap-3">
          <span className={\`w-2 h-2 rounded-full \${s.color}\`} />
          <span className="text-xs font-light text-foreground/60">{s.label}</span>
        </div>
      ))}
    </div>
  )
}`,

  alerts: `export function AlertVariant() {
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
      ].map((alert) => (
        <div key={alert.type} className={\`flex items-start gap-4 border px-5 py-4 \${alert.cls}\`}>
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
}`,

  "auth-login": `export function LoginMinimal() {
  return (
    <div className="border border-foreground/10 p-8 w-full max-w-sm">
      <h2 className="text-xl font-extralight text-foreground mb-1">Sign in</h2>
      <p className="text-xs font-light text-foreground/40 mb-8">Enter your credentials to continue</p>
      <div className="space-y-4">
        <div>
          <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Email</label>
          <input type="email" placeholder="you@example.com" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40">Password</label>
            <a href="#" className="text-[10px] font-light text-foreground/30 hover:text-foreground transition-colors">Forgot?</a>
          </div>
          <input type="password" placeholder="••••••••" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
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
  )
}`,

  "auth-oauth": `export function LoginOAuth() {
  return (
    <div className="border border-foreground/10 p-8 w-full max-w-sm">
      <h2 className="text-xl font-extralight text-foreground mb-1">Welcome back</h2>
      <p className="text-xs font-light text-foreground/40 mb-8">Sign in to your account</p>
      <div className="space-y-3 mb-6">
        {["GitHub", "Google"].map((provider) => (
          <button key={provider} className="w-full flex items-center justify-center gap-3 border border-foreground/20 py-3 text-xs font-light text-foreground/60 hover:text-foreground hover:border-foreground/40 transition-all">
            Continue with {provider}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-4 mb-5">
        <div className="flex-1 h-px bg-foreground/10" />
        <span className="text-[10px] font-light text-foreground/30 tracking-widest uppercase">or</span>
        <div className="flex-1 h-px bg-foreground/10" />
      </div>
      <div className="space-y-3">
        <input type="email" placeholder="Email address" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
        <input type="password" placeholder="Password" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
        <button className="w-full bg-foreground text-background py-3 text-xs font-light tracking-[0.2em] uppercase hover:bg-foreground/80 transition-colors">
          Sign In
        </button>
      </div>
    </div>
  )
}`,

  "auth-register": `export function Register() {
  return (
    <div className="border border-foreground/10 p-8 w-full max-w-sm">
      <h2 className="text-xl font-extralight text-foreground mb-1">Create account</h2>
      <p className="text-xs font-light text-foreground/40 mb-8">Start building for free today</p>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">First name</label>
            <input type="text" placeholder="John" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
          </div>
          <div>
            <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Last name</label>
            <input type="text" placeholder="Doe" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
          </div>
        </div>
        <div>
          <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Email</label>
          <input type="email" placeholder="you@example.com" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
        </div>
        <div>
          <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Password</label>
          <input type="password" placeholder="Min. 8 characters" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
        </div>
        <div>
          <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Confirm password</label>
          <input type="password" placeholder="••••••••" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
        </div>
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
}`,

  "auth-forgot": `export function ForgotPassword() {
  return (
    <div className="border border-foreground/10 p-8 w-full max-w-sm">
      <h2 className="text-xl font-extralight text-foreground mb-1">Forgot password?</h2>
      <p className="text-xs font-light text-foreground/40 mb-8">
        Enter your email and we'll send you a reset link.
      </p>
      <div className="space-y-4">
        <div>
          <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Email</label>
          <input type="email" placeholder="you@example.com" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
        </div>
        <button className="w-full bg-foreground text-background py-3 text-xs font-light tracking-[0.2em] uppercase hover:bg-foreground/80 transition-colors">
          Send Reset Link
        </button>
      </div>
      <a href="#" className="flex items-center justify-center gap-2 text-xs font-light text-foreground/30 hover:text-foreground transition-colors mt-6">
        ← Back to sign in
      </a>
    </div>
  )
}`,

  "auth-otp": `export function OTPVerification() {
  return (
    <div className="border border-foreground/10 p-8 w-full max-w-sm">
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
  )
}`,

  "auth-reset": `export function ResetPassword() {
  return (
    <div className="border border-foreground/10 p-8 w-full max-w-sm">
      <h2 className="text-xl font-extralight text-foreground mb-1">Reset password</h2>
      <p className="text-xs font-light text-foreground/40 mb-8">Choose a strong new password.</p>
      <div className="space-y-4">
        <div>
          <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">New password</label>
          <input type="password" placeholder="Min. 8 characters" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
        </div>
        <div>
          <label className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/40 block mb-2">Confirm new password</label>
          <input type="password" placeholder="••••••••" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
        </div>
        <div>
          <div className="flex gap-1 mb-1">
            {["bg-red-500","bg-yellow-500","bg-green-500","bg-foreground/10"].map((c, i) => (
              <div key={i} className={\`flex-1 h-0.5 \${c}\`} />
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
}`,

  "auth-split": `export function LoginSplit() {
  return (
    <div className="border border-foreground/10 flex min-h-[420px] w-full">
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
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-xs">
          <h2 className="text-xl font-extralight text-foreground mb-1">Sign in</h2>
          <p className="text-xs font-light text-foreground/40 mb-8">Welcome back</p>
          <div className="space-y-4">
            <input type="email" placeholder="Email" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
            <input type="password" placeholder="Password" className="w-full bg-transparent border border-foreground/20 px-4 py-3 text-sm font-light placeholder:text-foreground/20 focus:outline-none focus:border-foreground/50 transition-colors" />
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
}`,
}

// ─── shadcn/ui source codes ───────────────────────────────────

Object.assign(codes, {
  "ui-accordion": `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function MyAccordion() {
  return (
    <Accordion type="single" collapsible className="w-full max-w-md">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes. It adheres to the WAI-ARIA design pattern.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Is it styled?</AccordionTrigger>
        <AccordionContent>Yes. It comes with default styles that match the other components.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Is it animated?</AccordionTrigger>
        <AccordionContent>Yes. It's animated by default, but you can disable it.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`,

  "ui-alert": `import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function MyAlert() {
  return (
    <div className="space-y-4">
      <Alert>
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Your session has expired. Please log in again.</AlertDescription>
      </Alert>
    </div>
  )
}`,

  "ui-avatar": `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function MyAvatar() {
  return (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarImage src="/placeholder-user.jpg" alt="User" />
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
    </div>
  )
}`,

  "ui-badge": `import { Badge } from "@/components/ui/badge"

export function MyBadge() {
  return (
    <div className="flex flex-wrap gap-3">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </div>
  )
}`,

  "ui-breadcrumb": `import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink,
  BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator
} from "@/components/ui/breadcrumb"

export function MyBreadcrumb() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}`,

  "ui-button": `import { Button } from "@/components/ui/button"

export function MyButton() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="destructive">Destructive</Button>
      <Button disabled>Disabled</Button>
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
    </div>
  )
}`,

  "ui-card": `import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function MyCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one-click.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Name of your project" />
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Cancel</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
  )
}`,

  "ui-checkbox": `import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export function MyCheckbox() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <Checkbox id="terms" defaultChecked />
        <Label htmlFor="terms">Accept terms and conditions</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox id="newsletter" />
        <Label htmlFor="newsletter">Subscribe to newsletter</Label>
      </div>
    </div>
  )
}`,

  "ui-collapsible": `"use client"
import { useState } from "react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Button } from "@/components/ui/button"

export function MyCollapsible() {
  const [open, setOpen] = useState(false)
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-sm space-y-2">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold">Starred repositories</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">{open ? "Hide" : "Show"}</Button>
        </CollapsibleTrigger>
      </div>
      <div className="border px-4 py-2 text-sm">@radix-ui/primitives</div>
      <CollapsibleContent className="space-y-2">
        <div className="border px-4 py-2 text-sm">@radix-ui/colors</div>
        <div className="border px-4 py-2 text-sm">@stitches/react</div>
      </CollapsibleContent>
    </Collapsible>
  )
}`,

  "ui-dialog": `"use client"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function MyDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Edit Profile</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile here.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">Name</Label>
            <Input id="name" defaultValue="John Doe" className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`,

  "ui-dropdown": `"use client"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Billing</DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive">Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}`,

  "ui-hover-card": `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

export function MyHoverCard() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link">@johndoe</Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-72">
        <div className="flex gap-4">
          <Avatar>
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">John Doe</h4>
            <p className="text-xs text-muted-foreground">Full Stack Developer.</p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}`,

  "ui-input": `import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function MyInput() {
  return (
    <div className="space-y-4 max-w-sm">
      <div className="space-y-2">
        <Label>Email</Label>
        <Input type="email" placeholder="you@example.com" />
      </div>
      <div className="space-y-2">
        <Label>Password</Label>
        <Input type="password" placeholder="••••••••" />
      </div>
      <div className="space-y-2">
        <Label>Message</Label>
        <Textarea placeholder="Write something..." rows={3} />
      </div>
    </div>
  )
}`,

  "ui-pagination": `import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"

export function MyPagination() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
        <PaginationItem><PaginationLink href="#">1</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink href="#" isActive>2</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink href="#">3</PaginationLink></PaginationItem>
        <PaginationItem><PaginationEllipsis /></PaginationItem>
        <PaginationItem><PaginationNext href="#" /></PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`,

  "ui-popover": `"use client"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function MyPopover() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open Popover</Button>
      </PopoverTrigger>
      <PopoverContent className="w-72">
        <div className="space-y-4">
          <h4 className="font-medium text-sm">Dimensions</h4>
          <div className="space-y-2">
            <Label>Width</Label>
            <Input defaultValue="100%" />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}`,

  "ui-progress": `"use client"
import { Progress } from "@/components/ui/progress"

export function MyProgress() {
  return (
    <div className="space-y-4 max-w-sm w-full">
      <Progress value={25} />
      <Progress value={50} />
      <Progress value={75} />
      <Progress value={100} />
    </div>
  )
}`,

  "ui-radio": `import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

export function MyRadioGroup() {
  return (
    <RadioGroup defaultValue="comfortable">
      <div className="flex items-center gap-3">
        <RadioGroupItem value="default" id="r1" />
        <Label htmlFor="r1">Default</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="comfortable" id="r2" />
        <Label htmlFor="r2">Comfortable</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="compact" id="r3" />
        <Label htmlFor="r3">Compact</Label>
      </div>
    </RadioGroup>
  )
}`,

  "ui-scroll-area": `import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

export function MyScrollArea() {
  const items = Array.from({ length: 20 }, (_, i) => \`Item \${i + 1}\`)
  return (
    <ScrollArea className="h-64 w-48 border">
      <div className="p-4">
        {items.map((item) => (
          <div key={item}>
            <div className="text-sm py-1">{item}</div>
            <Separator className="my-1" />
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}`,

  "ui-select": `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

export function MySelect() {
  return (
    <div className="space-y-2 max-w-xs">
      <Label>Framework</Label>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Select a framework" />
        </SelectTrigger>
        <SelectContent>
          {["Next.js", "Remix", "Astro", "SvelteKit"].map((f) => (
            <SelectItem key={f} value={f.toLowerCase()}>{f}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}`,

  "ui-separator": `import { Separator } from "@/components/ui/separator"

export function MySeparator() {
  return (
    <div className="space-y-4 max-w-sm">
      <div>
        <h4 className="text-sm font-medium">Radix Primitives</h4>
        <p className="text-sm text-muted-foreground">An open-source UI component library.</p>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Blog</span>
        <Separator orientation="vertical" />
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Source</span>
      </div>
    </div>
  )
}`,

  "ui-sheet": `"use client"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

export function MySheet() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open Sheet</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>Make changes to your profile here.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )
}`,

  "ui-skeleton": `import { Skeleton } from "@/components/ui/skeleton"

export function MySkeleton() {
  return (
    <div className="space-y-4 max-w-sm">
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <div className="flex items-center gap-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-3 w-1/3" />
        </div>
      </div>
    </div>
  )
}`,

  "ui-slider": `"use client"
import { Slider } from "@/components/ui/slider"

export function MySlider() {
  return (
    <div className="space-y-6 max-w-sm w-full">
      <Slider defaultValue={[33]} max={100} step={1} />
      <Slider defaultValue={[20, 80]} max={100} step={1} />
      <Slider defaultValue={[50]} max={100} step={1} disabled />
    </div>
  )
}`,

  "ui-spinner": `import { Spinner } from "@/components/ui/spinner"

export function MySpinner() {
  return (
    <div className="flex items-center gap-6">
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
    </div>
  )
}`,

  "ui-switch": `"use client"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export function MySwitch() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Switch id="airplane" />
        <Label htmlFor="airplane">Airplane Mode</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="darkmode" defaultChecked />
        <Label htmlFor="darkmode">Dark Mode</Label>
      </div>
    </div>
  )
}`,

  "ui-table": `import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const invoices = [
  { id: "INV001", status: "Paid",    method: "Credit Card", amount: "$250.00" },
  { id: "INV002", status: "Pending", method: "PayPal",      amount: "$150.00" },
  { id: "INV003", status: "Unpaid",  method: "Bank Transfer", amount: "$350.00" },
]

export function MyTable() {
  return (
    <Table>
      <TableCaption>A list of recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((inv) => (
          <TableRow key={inv.id}>
            <TableCell className="font-medium">{inv.id}</TableCell>
            <TableCell>
              <Badge variant={inv.status === "Paid" ? "default" : "secondary"}>{inv.status}</Badge>
            </TableCell>
            <TableCell>{inv.method}</TableCell>
            <TableCell className="text-right">{inv.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}`,

  "ui-tabs": `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export function MyTabs() {
  return (
    <Tabs defaultValue="account" className="w-full max-w-md">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <Card>
          <CardHeader><CardTitle>Account</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input defaultValue="John Doe" />
            </div>
            <Button>Save changes</Button>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="password">
        <Card>
          <CardHeader><CardTitle>Password</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>New password</Label>
              <Input type="password" />
            </div>
            <Button>Save password</Button>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}`,

  "ui-toggle": `"use client"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function MyToggle() {
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Toggle>Bold</Toggle>
        <Toggle variant="outline">Italic</Toggle>
        <Toggle disabled>Underline</Toggle>
      </div>
      <ToggleGroup type="single" defaultValue="center">
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="center">Center</ToggleGroupItem>
        <ToggleGroupItem value="right">Right</ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}`,

  "ui-tooltip": `import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"

export function MyTooltip() {
  return (
    <TooltipProvider>
      <div className="flex gap-4">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm" className="capitalize">{side}</Button>
            </TooltipTrigger>
            <TooltipContent side={side}>
              <p>Tooltip on {side}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}`,

  navigation_dock: `export function FloatingDock() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-3 bg-background/40 backdrop-blur-xl border border-foreground/10 rounded-2xl shadow-2xl flex items-center gap-2 animate-in slide-in-from-bottom-10 duration-700">
      {["Home", "Work", "Library", "Search", "Settings"].map((item, i) => (
        <button key={item} className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-foreground hover:text-background transition-all active:scale-90 group relative">
          <div className="w-1.5 h-1.5 rounded-full bg-foreground/20 group-hover:bg-background" />
          <span className="absolute -top-10 px-2 py-1 bg-foreground text-background text-[9px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase tracking-widest">{item}</span>
        </button>
      ))}
    </div>
  )
}`,

  navigation_sidebar: `export function SidebarPro() {
  return (
    <div className="w-64 bg-background border border-foreground/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col min-h-[400px]">
      <div className="p-6 border-b border-foreground/5 flex items-center gap-3">
         <div className="w-8 h-8 bg-foreground rounded-lg" />
         <span className="text-xs font-bold uppercase tracking-widest">Lighten.OS</span>
      </div>
      <nav className="flex-1 p-4 space-y-1">
         {["Dashboard", "Projects", "Analytics", "Team", "Settings"].map(item => (
           <button key={item} className="w-full text-left px-4 py-2.5 rounded-xl text-[11px] font-medium text-foreground/40 hover:bg-foreground/5 hover:text-foreground transition-all flex items-center justify-between group">
             {item}
             <div className="w-1 h-1 rounded-full bg-foreground/0 group-hover:bg-foreground transition-all" />
           </button>
         ))}
      </nav>
      <div className="p-4 border-t border-foreground/5">
         <div className="flex items-center gap-3 px-4 py-2 bg-foreground/5 rounded-xl">
            <div className="w-6 h-6 rounded-full bg-foreground/20" />
            <div className="flex-1 min-w-0">
               <p className="text-[10px] font-bold text-foreground truncate uppercase">Admin User</p>
               <p className="text-[9px] text-foreground/30 truncate">Pro Account</p>
            </div>
         </div>
      </div>
    </div>
  )
}`,

  hero_kinetic: `export function HeroKinetic() {
  return (
    <div className="w-full py-20 px-10 bg-background border border-foreground/10 rounded-[3rem] text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none flex flex-col justify-around text-8xl font-black italic select-none">
         <p className="whitespace-nowrap -ml-20">DESIGN SYSTEM DESIGN SYSTEM DESIGN SYSTEM</p>
         <p className="whitespace-nowrap ml-20">MINIMALIST MINIMALIST MINIMALIST</p>
         <p className="whitespace-nowrap -ml-40">FAST FAST FAST FAST FAST FAST FAST</p>
      </div>
      <div className="relative z-10 space-y-6">
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9]">
          Pure<br />
          <span className="text-foreground/10 outline-text">Minimal</span><br />
          Power.
        </h1>
        <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-foreground/30">Built for the next generation of web</p>
        <div className="pt-10">
           <button className="px-12 py-4 bg-foreground text-background text-xs font-black uppercase tracking-[0.3em] rounded-full hover:invert transition-all">Get Started</button>
        </div>
      </div>
    </div>
  )
}`,

  cards_bento: `export function BentoGrid() {
  return (
    <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[500px] w-full max-w-4xl mx-auto p-4 bg-foreground/[0.02] border border-foreground/5 rounded-[2.5rem]">
      <div className="col-span-2 row-span-2 bg-background border border-foreground/10 rounded-3xl p-8 flex flex-col justify-between group hover:border-foreground/30 transition-all cursor-pointer">
         <div className="w-12 h-12 rounded-2xl bg-foreground/5 flex items-center justify-center group-hover:rotate-12 transition-transform">
            <div className="w-4 h-4 bg-foreground rounded-sm" />
         </div>
         <div>
            <h3 className="text-2xl font-light tracking-tight mb-2">Primary Feature</h3>
            <p className="text-xs font-light text-foreground/40 leading-relaxed max-w-[200px]">A larger area to showcase your most important value proposition.</p>
         </div>
      </div>
      <div className="col-span-2 row-span-1 bg-foreground text-background rounded-3xl p-8 flex items-center justify-between group hover:scale-[1.02] transition-transform cursor-pointer shadow-2xl shadow-foreground/10">
         <h3 className="text-xl font-bold uppercase tracking-tighter leading-none">Speed is<br />Everything.</h3>
         <div className="text-4xl font-black opacity-20">99+</div>
      </div>
      <div className="col-span-1 row-span-1 bg-background border border-foreground/10 rounded-3xl p-6 flex flex-col items-center justify-center text-center hover:bg-foreground/5 transition-all cursor-pointer">
         <div className="w-2 h-2 rounded-full bg-green-500 mb-2 animate-pulse" />
         <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/40">Live Status</span>
      </div>
      <div className="col-span-1 row-span-1 bg-background border border-foreground/10 rounded-3xl p-6 flex items-center justify-center group hover:bg-foreground/5 transition-all cursor-pointer">
         <div className="text-foreground/20 group-hover:text-foreground transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
         </div>
      </div>
    </div>
  )
}`,
  cards_3d: `import { useRef } from "react"
import gsap from "gsap"

export function Card3D() {
  const cardRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !glowRef.current) return
    
    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    
    const rotateX = (y - centerY) / 10
    const rotateY = (centerX - x) / 10
    
    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      duration: 0.5,
      ease: "power2.out",
      transformPerspective: 1000
    })

    gsap.to(glowRef.current, {
      x: x,
      y: y,
      duration: 0.2
    })
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: "power2.out"
    })
  }

  return (
    <div 
      className="relative w-full max-w-sm aspect-[4/5] group"
      style={{ perspective: "1000px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        ref={cardRef}
        className="w-full h-full bg-background border border-foreground/10 rounded-3xl p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden transition-colors group-hover:border-foreground/20"
      >
        {/* Animated Glow Effect */}
        <div 
          ref={glowRef}
          className="absolute w-64 h-64 bg-foreground/[0.05] blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
        />
        
        <div className="relative z-10">
          <div className="w-12 h-12 rounded-2xl bg-foreground text-background flex items-center justify-center mb-6">
            <span className="font-black italic">L.</span>
          </div>
          <h3 className="text-3xl font-light tracking-tighter text-foreground mb-4 leading-none">
            Interactive<br />Perspective.
          </h3>
          <p className="text-sm font-light text-foreground/40 leading-relaxed">
            Move your cursor to experience the depth. Lightweight animation powered by GSAP.
          </p>
        </div>
        
        <div className="relative z-10 pt-8 border-t border-foreground/5">
           <button className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/20 group-hover:text-foreground transition-colors">
             Explore Experience →
           </button>
        </div>
      </div>
    </div>
  )
}`,
})

