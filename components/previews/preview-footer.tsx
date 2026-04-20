"use client"

import { Github, Twitter, Instagram, Linkedin, Send, Mail, MapPin, Phone } from "lucide-react"

export function FooterMinimal() {
  return (
    <footer className="w-full bg-background border border-foreground/10 rounded-2xl p-8 shadow-xl">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-foreground rounded-lg flex items-center justify-center">
            <div className="w-3 h-3 bg-background rounded-sm rotate-45" />
          </div>
          <span className="text-base font-light tracking-[0.2em] uppercase">Lighten</span>
        </div>
        
        <p className="text-xs font-light text-foreground/30 uppercase tracking-widest text-center">
          Building the future of web interfaces.
        </p>

        <div className="flex items-center gap-4">
          {[Twitter, Github, Linkedin].map((Icon, i) => (
            <a key={i} href="#" className="p-2 border border-foreground/5 rounded-full text-foreground/20 hover:text-foreground hover:border-foreground/20 transition-all">
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
      <div className="mt-8 pt-6 border-t border-foreground/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-[10px] font-light text-foreground/20 uppercase tracking-widest">© 2026 LIGHTEN UI. NO RIGHTS RESERVED.</span>
        <span className="text-[10px] font-light text-foreground/20 italic">Curated with precision.</span>
      </div>
    </footer>
  )
}

export function FooterLinks() {
  return (
    <footer className="w-full bg-background border border-foreground/10 rounded-3xl p-10 md:p-16 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-foreground/[0.02] rounded-full -mr-32 -mt-32 blur-3xl" />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 relative z-10">
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center gap-2">
             <div className="w-2 h-8 bg-foreground rounded-full" />
             <span className="text-xl font-bold tracking-tighter">LIGHTEN<span className="font-light text-foreground/40">LABS</span></span>
          </div>
          <p className="text-sm font-light text-foreground/40 leading-relaxed max-w-xs">
            We help developers ship beautiful products in record time. Join our community of 10,000+ builders.
          </p>
          <div className="pt-4">
             <div className="flex items-center border border-foreground/10 bg-foreground/[0.02] p-1 rounded-full max-w-sm">
                <input type="email" placeholder="Email address" className="bg-transparent flex-1 px-4 text-xs font-light focus:outline-none" />
                <button className="bg-foreground text-background p-2 rounded-full hover:opacity-90 transition-opacity">
                   <Send className="w-4 h-4" />
                </button>
             </div>
          </div>
        </div>

        <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-10">
          {[
            { title: "Platform", links: ["Components", "Themes", "UI Kits", "Pricing"] },
            { title: "Support", links: ["Docs", "API", "Status", "Security"] },
            { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
          ].map((col) => (
            <div key={col.title} className="space-y-5">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/30">{col.title}</h4>
              <ul className="space-y-3">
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

      <div className="pt-8 border-t border-foreground/5 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        <div className="flex items-center gap-8">
           <a href="#" className="text-[10px] font-light text-foreground/30 hover:text-foreground transition-colors uppercase tracking-widest">Privacy Policy</a>
           <a href="#" className="text-[10px] font-light text-foreground/30 hover:text-foreground transition-colors uppercase tracking-widest">Terms of Service</a>
           <a href="#" className="text-[10px] font-light text-foreground/30 hover:text-foreground transition-colors uppercase tracking-widest">Cookie Policy</a>
        </div>
        <div className="flex items-center gap-4 text-foreground/40">
           <Mail className="w-4 h-4 cursor-pointer hover:text-foreground transition-colors" />
           <Twitter className="w-4 h-4 cursor-pointer hover:text-foreground transition-colors" />
           <Instagram className="w-4 h-4 cursor-pointer hover:text-foreground transition-colors" />
        </div>
      </div>
    </footer>
  )
}

export function PreviewFooter() {
  return (
    <div className="space-y-16 py-10 w-full max-w-5xl mx-auto">
      <div className="space-y-6">
        <p className="text-[10px] font-medium tracking-[0.4em] uppercase text-foreground/20 border-b border-foreground/5 pb-2 text-center">01 / Minimal Footer</p>
        <FooterMinimal />
      </div>
      <div className="space-y-6">
        <p className="text-[10px] font-medium tracking-[0.4em] uppercase text-foreground/20 border-b border-foreground/5 pb-2 text-center">02 / Complex Footer</p>
        <FooterLinks />
      </div>
    </div>
  )
}
