"use client"

import { Navigation } from "@/components/layout/navigation"
import { Footer } from "@/components/layout/footer"
import { ContactForm } from "@/components/previews/preview-forms"
import { Mail, MessageCircle, Twitter, Github } from "lucide-react"
import { useEffect, useRef } from "react"
import gsap from "gsap"

export default function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".fade-left", {
        x: -40,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      })
      gsap.from(".fade-right", {
        x: 40,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out"
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen bg-[#0a0a0a] text-foreground">
      <Navigation />
      
      <main className="pt-40 pb-20 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
        {/* Contact Info */}
        <div className="flex-1 space-y-12">
          <div className="fade-left space-y-6">
            <h1 className="text-6xl md:text-8xl font-extralight tracking-tighter leading-none">
              Let's <span className="italic font-serif text-foreground/40">Connect.</span>
            </h1>
            <p className="text-base md:text-xl font-light text-foreground/40 leading-relaxed max-w-md">
              Have a question, a feature request, or just want to say hi? We'd love to hear from you.
            </p>
          </div>

          <div className="fade-left space-y-10 pt-10">
            {[
              { icon: Mail, label: "Email", val: "hello@lighten-ui.com" },
              { icon: Twitter, label: "Twitter", val: "@lighten_ui" },
              { icon: Github, label: "GitHub", val: "lighten-labs" },
              { icon: MessageCircle, label: "Discord", val: "Lighten Community" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-6 group cursor-pointer">
                <div className="w-12 h-12 rounded-2xl border border-foreground/10 bg-foreground/[0.02] flex items-center justify-center group-hover:border-foreground/30 transition-all group-hover:bg-foreground group-hover:text-background">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                   <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/20">{item.label}</p>
                   <p className="text-base font-light text-foreground/70 group-hover:text-foreground transition-colors">{item.val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="fade-right flex-1 flex justify-center lg:justify-end items-start">
           <ContactForm />
        </div>
      </main>

      <Footer />
    </div>
  )
}
