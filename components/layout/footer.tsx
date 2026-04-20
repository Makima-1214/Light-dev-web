"use client"

export function Footer() {
  return (
    <footer className="py-16 px-8 md:px-16 lg:px-24 border-t border-foreground/10">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
        <div>
          <span className="text-sm font-light tracking-[0.3em] uppercase text-foreground block mb-2">
            Lighten
          </span>
          <span className="text-xs font-light text-foreground/30">
            Open source UI template for developers
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-10 sm:gap-16">
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-light tracking-[0.3em] uppercase text-foreground/30 mb-1">Pages</span>
            {[
              { label: "Home", href: "/" },
              { label: "Components", href: "/components" },
            ].map((link) => (
              <a key={link.label} href={link.href} className="text-xs font-light text-foreground/50 hover:text-foreground transition-colors">
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-light tracking-[0.3em] uppercase text-foreground/30 mb-1">Links</span>
            {[
              { label: "GitHub", href: "https://github.com" },
              { label: "Twitter", href: "#" },
            ].map((link) => (
              <a key={link.label} href={link.href} className="text-xs font-light text-foreground/50 hover:text-foreground transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-foreground/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-[10px] font-light tracking-[0.2em] uppercase text-foreground/20">
          © {new Date().getFullYear()} Lighten. All rights reserved.
        </span>
        <span className="text-[10px] font-light text-foreground/20">
          Built with Next.js · Tailwind CSS · shadcn/ui
        </span>
      </div>
    </footer>
  )
}
