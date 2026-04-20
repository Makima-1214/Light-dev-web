"use client"

import { ArrowUpRight, TrendingUp, Users, Box, MessageSquare, MoreHorizontal, Heart, Share2, Sparkles, Zap, Shield } from "lucide-react"
import { useRef } from "react"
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
      className="relative w-full max-w-sm aspect-[4/5] group cursor-none"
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
          className="absolute w-64 h-64 bg-foreground/[0.07] blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
        />
        
        <div className="relative z-10">
          <div className="w-12 h-12 rounded-2xl bg-foreground text-background flex items-center justify-center mb-6 shadow-xl">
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
}

export function BentoGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-none md:grid-rows-2 gap-4 h-auto md:h-[500px] w-full max-w-4xl mx-auto p-4 bg-foreground/[0.02] border border-foreground/5 rounded-[2.5rem]">
      <div className="md:col-span-2 md:row-span-2 bg-background border border-foreground/10 rounded-3xl p-8 flex flex-col justify-between group hover:border-foreground/30 transition-all cursor-pointer shadow-xl">
         <div className="w-12 h-12 rounded-2xl bg-foreground/5 flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Sparkles className="w-6 h-6 text-foreground" />
         </div>
         <div className="space-y-2">
            <h3 className="text-2xl font-light tracking-tight text-foreground">Advanced Analytics</h3>
            <p className="text-xs font-light text-foreground/40 leading-relaxed max-w-[240px]">Real-time data processing with deep learning integration for every project.</p>
         </div>
      </div>
      <div className="md:col-span-2 md:row-span-1 bg-foreground text-background rounded-3xl p-8 flex items-center justify-between group hover:scale-[1.01] transition-transform cursor-pointer shadow-2xl shadow-foreground/10">
         <div className="space-y-1">
            <h3 className="text-xl font-bold uppercase tracking-tighter leading-none">Speed is<br />Everything.</h3>
            <p className="text-[10px] font-medium opacity-50 uppercase tracking-widest">Optimized for 100 FPS</p>
         </div>
         <div className="text-5xl font-black opacity-20 italic">99+</div>
      </div>
      <div className="md:col-span-1 md:row-span-1 bg-background border border-foreground/10 rounded-3xl p-6 flex flex-col items-center justify-center text-center hover:bg-foreground/5 transition-all cursor-pointer">
         <div className="w-2 h-2 rounded-full bg-green-500 mb-3 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
         <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40">Live Network</span>
      </div>
      <div className="md:col-span-1 md:row-span-1 bg-background border border-foreground/10 rounded-3xl p-6 flex flex-col items-center justify-center group hover:bg-foreground/5 transition-all cursor-pointer space-y-3">
         <Shield className="w-5 h-5 text-foreground/20 group-hover:text-foreground transition-colors" />
         <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/20">Secure</span>
      </div>
    </div>
  )
}

export function StatCardVariant() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {[
        { title: "Total Users", value: "12,430", change: "+12.5%", icon: Users, trend: "up" },
        { title: "Net Revenue", value: "$48,200", change: "+8.1%", icon: TrendingUp, trend: "up" },
        { title: "Active Projects", value: "34", change: "-2", icon: Box, trend: "down" },
      ].map((card) => (
        <div key={card.title} className="group border border-foreground/10 bg-background p-6 rounded-xl hover:border-foreground/20 transition-all duration-300 relative overflow-hidden shadow-sm hover:shadow-xl hover:shadow-black/20">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity text-foreground">
            <card.icon className="w-12 h-12" />
          </div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-foreground/40">{card.title}</span>
            <card.icon className="w-4 h-4 text-foreground/20" />
          </div>
          <div className="space-y-1">
            <span className="text-3xl font-light tracking-tight text-foreground">{card.value}</span>
            <div className="flex items-center gap-1.5">
              <span className={`text-[10px] font-medium ${card.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                {card.change}
              </span>
              <span className="text-[10px] font-light text-foreground/30">vs last month</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function ContentCardVariant() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {[
        { 
          tag: "Tutorial", 
          title: "Mastering Framer Motion in 2026", 
          desc: "Everything you need to know about building high-end animations with React.", 
          date: "Apr 18, 2026",
          author: "JD",
          img: "bg-gradient-to-br from-blue-500/20 to-purple-500/20"
        },
        { 
          tag: "Architecture", 
          title: "The Future of Server Components", 
          desc: "A deep dive into how Next.js 16 is changing the way we think about the web.", 
          date: "Apr 12, 2026",
          author: "AB",
          img: "bg-gradient-to-br from-orange-500/20 to-red-500/20"
        },
      ].map((card) => (
        <div key={card.title} className="group border border-foreground/10 bg-background rounded-2xl overflow-hidden hover:border-foreground/30 transition-all duration-500 cursor-pointer shadow-sm hover:shadow-2xl hover:shadow-black/20">
          <div className={`h-48 w-full ${card.img} relative flex items-center justify-center`}>
            <div className="absolute inset-0 bg-background/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <ArrowUpRight className="w-8 h-8 text-foreground/40 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 bg-foreground/5 text-[9px] font-medium tracking-widest uppercase text-foreground/40 rounded border border-foreground/5">{card.tag}</span>
              <span className="text-[10px] font-light text-foreground/20">{card.date}</span>
            </div>
            <h3 className="text-xl font-light leading-snug text-foreground group-hover:text-foreground/80 transition-colors line-clamp-2">
              {card.title}
            </h3>
            <p className="text-xs font-light text-foreground/40 leading-relaxed line-clamp-2 italic">
              "{card.desc}"
            </p>
            <div className="pt-4 border-t border-foreground/5 flex items-center justify-between">
               <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-foreground/10 flex items-center justify-center text-[10px] font-medium text-foreground">{card.author}</div>
                  <span className="text-[10px] font-light text-foreground/40 uppercase tracking-wider">Author Name</span>
               </div>
               <div className="flex gap-3 text-foreground">
                  <Heart className="w-3.5 h-3.5 text-foreground/20 hover:text-red-500 transition-colors cursor-pointer" />
                  <Share2 className="w-3.5 h-3.5 text-foreground/20 hover:text-foreground transition-colors cursor-pointer" />
               </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function ProfileCardVariant() {
  return (
    <div className="border border-foreground/10 bg-background rounded-3xl p-8 max-w-sm mx-auto md:mx-0 shadow-2xl relative overflow-hidden group hover:shadow-black/30 transition-all duration-500">
      <div className="absolute top-0 right-0 p-6">
        <button className="p-2 text-foreground/20 hover:text-foreground transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>
      
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-foreground/20 to-foreground/5 p-0.5 rotate-6 group-hover:rotate-0 transition-transform duration-500">
          <div className="w-full h-full bg-background rounded-2xl flex items-center justify-center overflow-hidden border border-foreground/5">
            <span className="text-2xl font-extralight text-foreground/60">JD</span>
          </div>
        </div>
        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-4 border-background rounded-full" />
      </div>

      <div className="space-y-1 mb-8 text-foreground">
        <h3 className="text-2xl font-light text-foreground tracking-tight">John Doe</h3>
        <p className="text-xs font-light text-foreground/40 uppercase tracking-widest">Full Stack Designer</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Posts", val: "128" },
          { label: "Followers", val: "12k" },
          { label: "Following", val: "482" },
        ].map(stat => (
          <div key={stat.label} className="text-center">
            <span className="block text-sm font-medium text-foreground">{stat.val}</span>
            <span className="text-[9px] font-light text-foreground/30 uppercase tracking-tighter">{stat.label}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <button className="flex-1 py-3 border border-foreground/10 rounded-xl text-xs font-medium text-foreground hover:bg-foreground/5 transition-all active:scale-[0.98]">
          View Profile
        </button>
        <button className="w-12 h-12 bg-foreground text-background rounded-xl flex items-center justify-center hover:opacity-90 transition-all active:scale-[0.98]">
          <MessageSquare className="w-4 h-4 text-background" />
        </button>
      </div>
    </div>
  )
}

export function PreviewCards() {
  return (
    <div className="space-y-16 py-10 w-full max-w-4xl mx-auto">
      <div className="space-y-6">
        <p className="text-[10px] font-medium tracking-[0.4em] uppercase text-foreground/20 border-b border-foreground/5 pb-2">01 / Analytics Cards</p>
        <StatCardVariant />
      </div>
      <div className="space-y-6">
        <p className="text-[10px] font-medium tracking-[0.4em] uppercase text-foreground/20 border-b border-foreground/5 pb-2">02 / Editorial Cards</p>
        <ContentCardVariant />
      </div>
      <div className="space-y-6">
        <p className="text-[10px] font-medium tracking-[0.4em] uppercase text-foreground/20 border-b border-foreground/5 pb-2">03 / User Identity</p>
        <ProfileCardVariant />
      </div>
    </div>
  )
}
