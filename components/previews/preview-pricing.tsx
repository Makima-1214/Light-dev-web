"use client"

import { Check, Zap, Star, Shield, ArrowRight } from "lucide-react"

export function PricingCard({ name, price, period, desc, features, cta, highlight }: {
  name: string
  price: string
  period: string
  desc: string
  features: string[]
  cta: string
  highlight?: boolean
}) {
  return (
    <div className={`group border p-10 flex flex-col h-full rounded-[2rem] transition-all duration-500 relative overflow-hidden ${
      highlight 
        ? "border-foreground/20 bg-foreground/[0.03] shadow-2xl shadow-black/40 scale-105 z-10" 
        : "border-foreground/10 bg-background hover:border-foreground/20 shadow-xl"
    }`}>
      {highlight && (
        <div className="absolute top-0 right-0">
           <div className="bg-foreground text-background text-[9px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-bl-xl shadow-lg flex items-center gap-2">
              <Star className="w-3 h-3 fill-current" />
              Most Popular
           </div>
        </div>
      )}
      
      <div className="space-y-2 mb-8">
        <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-foreground/40 block">{name}</span>
        <div className="flex items-baseline gap-1">
          <span className="text-5xl font-extralight tracking-tighter text-foreground">{price}</span>
          <span className="text-xs font-light text-foreground/30 ml-1">/{period}</span>
        </div>
        <p className="text-xs font-light text-foreground/40 leading-relaxed pt-2">{desc}</p>
      </div>

      <div className="space-y-4 mb-10 flex-1">
        <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/20">Includes:</p>
        <ul className="space-y-4">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-xs font-light text-foreground/60 group-hover:text-foreground transition-colors">
              <div className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${highlight ? "bg-foreground text-background" : "bg-foreground/5 text-foreground/40"}`}>
                <Check className="w-2.5 h-2.5" strokeWidth={3} />
              </div>
              {f}
            </li>
          ))}
        </ul>
      </div>

      <button className={`w-full py-4 text-[11px] font-black uppercase tracking-[0.2em] rounded-xl transition-all flex items-center justify-center gap-2 active:scale-95 ${
        highlight 
          ? "bg-foreground text-background hover:opacity-90 shadow-xl shadow-foreground/10" 
          : "border border-foreground/10 text-foreground hover:bg-foreground hover:text-background"
      }`}>
        {cta}
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}

export function PricingGrid() {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      period: "mo",
      desc: "Perfect for testing the waters and personal projects.",
      features: ["5 Projects", "Basic Components", "Community Access", "MIT License"],
      cta: "Get Started",
      highlight: false,
    },
    {
      name: "Professional",
      price: "$19",
      period: "mo",
      desc: "Everything you need to build and ship at scale.",
      features: ["Unlimited Projects", "All UI Components", "Priority Support", "Advanced Animations", "Commercial License"],
      cta: "Start Free Trial",
      highlight: true,
    },
    {
      name: "Enterprise",
      price: "$99",
      period: "mo",
      desc: "Tailored solutions for large teams and agencies.",
      features: ["Everything in Pro", "Custom Component Dev", "SLA Guarantee", "Team Collaboration", "Direct Line Support"],
      cta: "Contact Sales",
      highlight: false,
    },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 py-10">
      {plans.map((plan) => (
        <PricingCard key={plan.name} {...plan} />
      ))}
    </div>
  )
}

export function PreviewPricing() {
  return (
    <div className="w-full max-w-6xl mx-auto py-10">
      <div className="text-center mb-16 space-y-4">
         <h2 className="text-[10px] font-bold uppercase tracking-[0.5em] text-foreground/20 italic">Transparent Pricing</h2>
         <p className="text-xs font-light text-foreground/40 italic">Simple plans for every stage of your growth.</p>
      </div>
      <PricingGrid />
    </div>
  )
}
