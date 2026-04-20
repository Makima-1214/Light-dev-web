"use client"

import { Mail, User, MessageSquare, Send, Search, ChevronDown, Check, Globe } from "lucide-react"
import { useState } from "react"

export function ContactForm() {
  const [activeField, setActiveField] = useState<string | null>(null)

  return (
    <div className="w-full max-w-xl bg-background border border-foreground/10 rounded-[2rem] p-10 shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity">
         <Mail className="w-32 h-32 rotate-12" />
      </div>
      
      <div className="relative z-10 space-y-8">
        <div>
          <h3 className="text-2xl font-light tracking-tight text-foreground">Get in touch</h3>
          <p className="text-xs font-light text-foreground/40 mt-1 uppercase tracking-[0.2em]">Response time: ~24 hours</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${activeField === 'name' ? 'text-foreground' : 'text-foreground/30'}`}>Full Name</label>
            <div className={`flex items-center gap-3 border-b py-2 transition-all duration-500 ${activeField === 'name' ? 'border-foreground' : 'border-foreground/10'}`}>
              <User className="w-3.5 h-3.5 text-foreground/20" />
              <input 
                onFocus={() => setActiveField('name')} 
                onBlur={() => setActiveField(null)}
                type="text" 
                placeholder="John Doe" 
                className="bg-transparent flex-1 text-sm font-light focus:outline-none placeholder:text-foreground/10" 
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${activeField === 'email' ? 'text-foreground' : 'text-foreground/30'}`}>Email Address</label>
            <div className={`flex items-center gap-3 border-b py-2 transition-all duration-500 ${activeField === 'email' ? 'border-foreground' : 'border-foreground/10'}`}>
              <Mail className="w-3.5 h-3.5 text-foreground/20" />
              <input 
                onFocus={() => setActiveField('email')} 
                onBlur={() => setActiveField(null)}
                type="email" 
                placeholder="john@example.com" 
                className="bg-transparent flex-1 text-sm font-light focus:outline-none placeholder:text-foreground/10" 
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${activeField === 'message' ? 'text-foreground' : 'text-foreground/30'}`}>Message</label>
          <div className={`flex gap-3 border rounded-2xl p-4 transition-all duration-500 ${activeField === 'message' ? 'border-foreground bg-foreground/[0.02]' : 'border-foreground/10 bg-transparent'}`}>
            <MessageSquare className="w-3.5 h-3.5 text-foreground/20 mt-1" />
            <textarea 
              onFocus={() => setActiveField('message')} 
              onBlur={() => setActiveField(null)}
              rows={4} 
              placeholder="Tell us about your project..." 
              className="bg-transparent flex-1 text-sm font-light focus:outline-none placeholder:text-foreground/10 resize-none" 
            />
          </div>
        </div>

        <button className="w-full py-4 bg-foreground text-background rounded-xl text-xs font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:opacity-90 transition-all active:scale-[0.98] shadow-xl shadow-foreground/10 group/btn">
          Send Message
          <Send className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>

        <div className="flex items-center justify-center gap-8 pt-4 border-t border-foreground/5 grayscale opacity-30">
           <div className="flex items-center gap-2"><Globe className="w-3 h-3" /><span className="text-[9px] font-bold uppercase tracking-tighter">Worldwide</span></div>
           <div className="flex items-center gap-2"><Check className="w-3 h-3" /><span className="text-[9px] font-bold uppercase tracking-tighter">Secure Data</span></div>
        </div>
      </div>
    </div>
  )
}

export function SearchInput() {
  return (
    <div className="w-full max-w-md group">
      <div className="relative">
        <div className="absolute inset-0 bg-foreground/5 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
        <div className="relative flex items-center bg-background border border-foreground/10 rounded-2xl p-1 focus-within:border-foreground/30 transition-all shadow-sm group-hover:shadow-xl">
          <div className="p-3">
             <Search className="w-4 h-4 text-foreground/20 group-focus-within:text-foreground/60 transition-colors" />
          </div>
          <input 
            type="text" 
            placeholder="Search resources..." 
            className="bg-transparent flex-1 py-3 text-sm font-light focus:outline-none placeholder:text-foreground/20" 
          />
          <div className="flex items-center gap-1 pr-3">
             <kbd className="hidden sm:flex h-6 select-none items-center gap-1 rounded border border-foreground/10 bg-foreground/[0.03] px-1.5 font-mono text-[10px] font-medium text-foreground/40">
               <span className="text-xs">⌘</span>K
             </kbd>
          </div>
        </div>
      </div>
      <p className="text-[9px] font-medium text-foreground/20 uppercase tracking-[0.2em] mt-3 ml-1">Type to search across 500+ components</p>
    </div>
  )
}

export function SelectInput() {
  const [selected, setSelected] = useState("Production")
  const options = ["Development", "Staging", "Production", "Testing"]

  return (
    <div className="w-full max-w-xs space-y-2">
      <label className="text-[10px] font-bold uppercase tracking-widest text-foreground/30 ml-1">Environment</label>
      <div className="relative group">
        <select 
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="w-full appearance-none bg-background border border-foreground/10 rounded-xl px-5 py-3.5 text-sm font-light text-foreground/70 focus:outline-none focus:border-foreground/30 hover:border-foreground/20 transition-all cursor-pointer shadow-sm group-hover:shadow-xl"
        >
          {options.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-foreground/20 group-hover:text-foreground/40 transition-colors">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-2 ml-1">
         <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
         <span className="text-[10px] font-medium text-foreground/30 uppercase tracking-tighter">System Status: Optimal</span>
      </div>
    </div>
  )
}

export function PreviewForms() {
  return (
    <div className="space-y-16 py-10 w-full max-w-4xl mx-auto">
      <div className="space-y-6">
        <p className="text-[10px] font-medium tracking-[0.4em] uppercase text-foreground/20 border-b border-foreground/5 pb-2 text-center">01 / Modern Contact</p>
        <div className="flex justify-center">
          <ContactForm />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-10">
        <div className="space-y-6">
          <p className="text-[10px] font-medium tracking-[0.4em] uppercase text-foreground/20 border-b border-foreground/5 pb-2">02 / Dynamic Search</p>
          <SearchInput />
        </div>
        <div className="space-y-6">
          <p className="text-[10px] font-medium tracking-[0.4em] uppercase text-foreground/20 border-b border-foreground/5 pb-2">03 / Custom Select</p>
          <SelectInput />
        </div>
      </div>
    </div>
  )
}
