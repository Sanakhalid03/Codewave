import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight, Check, ChevronDown, Code2, ExternalLink, FileText, Globe2, Layers3,
  Menu, MonitorSmartphone, Palette, Rocket, Send, ShoppingCart, Sparkles, X,
} from 'lucide-react'
import './index.css'

const services = [
  ['01', 'Portfolio Websites', 'Professional websites that showcase your skills, work and personal brand.', Code2],
  ['02', 'Business Websites', 'Modern websites that establish credibility and help businesses grow online.', Globe2],
  ['03', 'E-commerce Websites', 'User-friendly online stores designed to present products and support sales.', ShoppingCart],
  ['04', 'Responsive Web Design', 'Web experiences that work smoothly across desktop, tablet and mobile.', MonitorSmartphone],
  ['05', 'Frontend Development', 'Clean and interactive interfaces built with modern frontend technologies.', Layers3],
  ['06', 'Modern UI Development', 'Clear, engaging interfaces designed for usability and visual impact.', Palette],
]

const packages = [
  {name:'Starter', audience:'Freelancers / Individuals', items:['1–5 pages','Responsive design','Modern UI','Contact form','Basic SEO setup','Social media links'], cta:'Choose Starter'},
  {name:'Business', audience:'Small & Growing Businesses', popular:true, items:['Up to 8 pages','Custom responsive design','Modern UI','Contact / lead form','Basic SEO setup','Performance optimization','Social media integration'], cta:'Choose Business'},
  {name:'Growth', audience:'Startups / E-commerce / Growing Brands', items:['Custom website','Advanced UI','E-commerce functionality where required','Lead capture','Performance optimization','Advanced sections / features','Scalable structure'], cta:'Let’s Discuss'},
]

const projects = [
  {id:1, title:'Modern Business Website', category:'Business Website', description:'A clean responsive website concept designed for a modern business.', accent:'blue', features:['Clear service hierarchy','Responsive interface','Lead-focused CTA']},
  {id:2, title:'E-commerce Store Concept', category:'E-commerce', description:'A modern online store concept focused on clean product presentation and simple navigation.', accent:'cyan', features:['Product grid','Clean checkout flow','Mobile-first layout']},
  {id:3, title:'Personal Portfolio', category:'Portfolio Website', description:'A professional portfolio concept designed for freelancers and professionals.', accent:'slate', features:['About & skills','Project showcase','Consultation CTA']},
  {id:4, title:'Startup Landing Page', category:'Startup / Landing Page', description:'A conversion-focused landing page for a growing startup.', accent:'indigo', features:['Strong hero message','Feature blocks','Conversion CTA']},
]

const faqs = [
  ['What type of websites do you build?', 'Portfolio, business, e-commerce, responsive UI and frontend-focused websites for businesses, startups, freelancers and professionals.'],
  ['Do you build responsive websites?', 'Yes. Responsive behavior is a core part of the design and development process across desktop, tablet and mobile.'],
  ['Can you build an e-commerce website?', 'Yes. E-commerce work can include product presentation, storefront structure, responsive UI and the required purchase flow.'],
  ['How does the project process work?', 'We start with discovery, then plan the structure, design the experience, develop and test it, and prepare the final launch.'],
  ['How long does a website project take?', 'Timing depends on scope, content and features. A realistic estimate is discussed after the initial project requirements are understood.'],
  ['How can I request a consultation?', 'Use the consultation form below and share your project details. CodeWave can then review the requirements and discuss the next step.'],
]

function Logo({dark=false, compact=false}) {
  return <div className={`flex items-center gap-2.5 ${dark ? 'text-white' : 'text-[var(--navy)]'}`}>
    <div className="h-9 w-9 rounded-xl bg-[var(--navy)] flex items-center justify-center shadow-sm border border-white/10">
      <svg width="22" height="22" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M24 18 11 32l13 14M40 18l13 14-13 14M37 11 27 53" fill="none" stroke="url(#logoG)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <defs><linearGradient id="logoG" x1="0" x2="1"><stop stopColor="#2563EB"/><stop offset="1" stopColor="#06B6D4"/></linearGradient></defs>
      </svg>
    </div>
    {!compact && <div className="leading-none"><div className="font-black tracking-tight">CodeWave</div><div className={`text-[10px] font-semibold tracking-[.2em] ${dark ? 'text-slate-300' : 'text-slate-500'}`}>AGENCY</div></div>}
  </div>
}

function SectionHeading({eyebrow, title, text, light=false}) {
  return <div className="max-w-2xl">
    <div className={`text-xs font-bold uppercase tracking-[.22em] ${light ? 'text-cyan-300' : 'text-[var(--blue)]'}`}>{eyebrow}</div>
    <h2 className={`mt-3 text-3xl md:text-4xl font-black tracking-tight ${light ? 'text-white' : 'text-[var(--navy)]'}`}>{title}</h2>
    {text && <p className={`mt-4 leading-7 ${light ? 'text-slate-300' : 'text-slate-600'}`}>{text}</p>}
  </div>
}

function BrowserMockup({small=false, variant='hero'}) {
  const scheme = variant === 'cyan' ? 'from-cyan-500/20 via-white to-blue-500/10' : variant === 'dark' ? 'from-slate-700 via-slate-900 to-blue-500/20' : 'from-blue-500/20 via-white to-cyan-500/10'
  return <div className={`relative rounded-[22px] border border-white/60 bg-white/90 backdrop-blur shadow-2xl overflow-hidden ${small ? 'h-48 md:h-56' : 'h-[360px] md:h-[430px]'}`}>
    <div className="h-10 border-b bg-slate-50 flex items-center gap-2 px-4"><span className="h-2.5 w-2.5 rounded-full bg-slate-300"/><span className="h-2.5 w-2.5 rounded-full bg-slate-300"/><span className="h-2.5 w-2.5 rounded-full bg-slate-300"/><div className="ml-3 flex-1 h-5 rounded-full bg-white border border-slate-200"/></div>
    <div className={`h-full bg-gradient-to-br ${scheme} p-5 md:p-7`}>
      <div className="grid grid-cols-[1.2fr_.8fr] gap-4 h-full">
        <div className="flex flex-col justify-center">
          <div className="h-3 w-16 rounded bg-slate-900/80"/>
          <div className="mt-4 h-7 md:h-9 w-4/5 rounded bg-slate-900"/>
          <div className="mt-2 h-7 md:h-9 w-3/5 rounded bg-slate-900/90"/>
          <div className="mt-5 space-y-2"><div className="h-2.5 w-4/5 rounded bg-slate-300"/><div className="h-2.5 w-3/5 rounded bg-slate-300"/><div className="h-2.5 w-2/3 rounded bg-slate-300"/></div>
          <div className="mt-5 h-10 w-32 rounded-xl bg-[var(--blue)] shadow"/>
          <div className="mt-4 grid grid-cols-3 gap-2"><div className="h-12 rounded-lg bg-white/80 border"/><div className="h-12 rounded-lg bg-white/80 border"/><div className="h-12 rounded-lg bg-white/80 border"/></div>
        </div>
        <div className="rounded-2xl bg-[var(--navy)]/95 p-4 flex items-end overflow-hidden">
          <div className="w-full rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="h-2 w-1/2 rounded bg-cyan-300/80"/>
            <div className="mt-3 grid grid-cols-2 gap-2"><div className="h-24 rounded-lg bg-white/10"/><div className="h-24 rounded-lg bg-blue-500/30"/></div>
            <div className="mt-3 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400"/>
          </div>
        </div>
      </div>
    </div>
  </div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState(null)
  const [openFaq, setOpenFaq] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const formRef = useRef(null)

  useEffect(() => {
    const nodes = [...document.querySelectorAll('.reveal')]
    const observer = new IntersectionObserver((entries) => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('visible')), {threshold:.12})
    nodes.forEach(n => observer.observe(n))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({behavior:'smooth'})
  }

  const validate = (data) => {
    const e = {}
    if (!data.name.trim()) e.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(data.email)) e.email = 'Enter a valid email address.'
    if (!data.projectType) e.projectType = 'Select a project type.'
    if (!data.details.trim()) e.details = 'Please tell us a little about your project.'
    return e
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const data = Object.fromEntries(form.entries())
    const e = validate(data)
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSubmitted(true)
      formRef.current.reset()
    }
  }

  return <div className="min-h-screen bg-white">
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 h-20 flex items-center justify-between">
        <a href="#home" aria-label="CodeWave home" onClick={() => setMenuOpen(false)}><Logo /></a>
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-700">
          {[['Home','home'],['Services','services'],['About','about'],['Portfolio','portfolio'],['Contact','contact']].map(([label,id]) => <a key={id} href={`#${id}`} className="hover:text-[var(--blue)] transition">{label}</a>)}
        </nav>
        <div className="hidden md:block"><button onClick={() => scrollTo('contact')} className="rounded-xl bg-[var(--navy)] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-slate-900/10 hover:-translate-y-0.5 transition">Get a Free Consultation</button></div>
        <button className="md:hidden p-2 rounded-lg border border-slate-200" onClick={() => setMenuOpen(v=>!v)} aria-label="Toggle navigation">{menuOpen ? <X size={22}/> : <Menu size={22}/>}</button>
      </div>
      {menuOpen && <div className="md:hidden border-t bg-white"><div className="px-5 py-4 space-y-2">{[['Home','home'],['Services','services'],['About','about'],['Portfolio','portfolio'],['Contact','contact']].map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-lg font-semibold hover:bg-slate-50">{label}</a>)}<button onClick={() => scrollTo('contact')} className="w-full mt-2 rounded-xl bg-[var(--navy)] px-4 py-3 font-bold text-white">Get a Free Consultation</button></div></div>}
    </header>

    <main>
      <section id="home" className="relative overflow-hidden hero-grid">
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-blue-300/30 blur-3xl pulse-glow"/>
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-cyan-300/20 blur-3xl"/>
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-20 md:py-28 grid lg:grid-cols-[1.02fr_.98fr] gap-12 items-center">
          <div className="reveal">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-[var(--blue)] shadow-sm"><Sparkles size={14}/> Modern web development for growing brands</div>
            <h1 className="mt-6 text-5xl md:text-6xl font-black leading-[1.02] tracking-[-.04em] text-[var(--navy)]">Build a Digital Presence That Works.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">CodeWave Agency creates modern, responsive and user-friendly websites for businesses, startups and freelancers.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollTo('contact')} className="inline-flex items-center gap-2 rounded-xl bg-[var(--blue)] px-5 py-3.5 font-bold text-white shadow-xl shadow-blue-600/20 hover:-translate-y-0.5 transition">Get a Free Consultation <ArrowRight size={18}/></button>
              <a href="#services" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 font-bold text-[var(--navy)] hover:border-slate-400 hover:-translate-y-0.5 transition">Explore Our Services</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm font-semibold text-slate-500"><span className="inline-flex items-center gap-2"><Check size={16} className="text-[var(--blue)]"/> Responsive by default</span><span className="inline-flex items-center gap-2"><Check size={16} className="text-[var(--blue)]"/> Clean UI</span><span className="inline-flex items-center gap-2"><Check size={16} className="text-[var(--blue)]"/> Business-focused</span></div>
          </div>
          <div className="reveal float-slow lg:justify-self-end w-full max-w-2xl"><BrowserMockup/></div>
        </div>
      </section>

      <section className="border-y bg-slate-50"><div className="mx-auto max-w-7xl px-5 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6"><div className="flex items-center gap-3"><div className="h-10 w-10 rounded-xl bg-white border flex items-center justify-center"><Palette size={18} className="text-[var(--blue)]"/></div><div><div className="font-bold text-[var(--navy)]">Modern Design</div><div className="text-xs text-slate-500">Clean visual systems</div></div></div><div className="flex items-center gap-3"><div className="h-10 w-10 rounded-xl bg-white border flex items-center justify-center"><MonitorSmartphone size={18} className="text-[var(--blue)]"/></div><div><div className="font-bold text-[var(--navy)]">Responsive</div><div className="text-xs text-slate-500">Desktop to mobile</div></div></div><div className="flex items-center gap-3"><div className="h-10 w-10 rounded-xl bg-white border flex items-center justify-center"><Globe2 size={18} className="text-[var(--blue)]"/></div><div><div className="font-bold text-[var(--navy)]">User-Focused</div><div className="text-xs text-slate-500">Clear experiences</div></div></div><div className="flex items-center gap-3"><div className="h-10 w-10 rounded-xl bg-white border flex items-center justify-center"><Rocket size={18} className="text-[var(--blue)]"/></div><div><div className="font-bold text-[var(--navy)]">Built for Growth</div><div className="text-xs text-slate-500">Ready to scale</div></div></div></div></section>

      <section id="services" className="mx-auto max-w-7xl px-5 lg:px-8 py-24"><div className="reveal"><SectionHeading eyebrow="Services" title="What We Build" text="Digital experiences designed around your goals, your audience and your growth."/></div><div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">{services.map(([num,title,desc,Icon]) => <article key={title} className="reveal group rounded-2xl border border-slate-200 bg-white p-6 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5 transition"><div className="flex items-start justify-between"><div className="h-11 w-11 rounded-xl bg-slate-50 border flex items-center justify-center group-hover:bg-blue-50 transition"><Icon size={20} className="text-[var(--blue)]"/></div><span className="text-xs font-bold text-slate-400">{num}</span></div><h3 className="mt-6 text-xl font-bold text-[var(--navy)]">{title}</h3><p className="mt-3 text-slate-600 leading-7">{desc}</p><button onClick={() => scrollTo('contact')} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--blue)]">Discuss this service <ArrowRight size={16}/></button></article>)}</div></section>

      <section id="packages" className="bg-[var(--gray)]"><div className="mx-auto max-w-7xl px-5 lg:px-8 py-24"><div className="reveal"><SectionHeading eyebrow="Packages" title="Choose the right starting point" text="Clear service tiers for different stages of your digital journey. Pricing is custom so the scope stays aligned with your actual requirements."/></div><div className="mt-12 grid lg:grid-cols-3 gap-6">{packages.map((pkg,i)=><article key={pkg.name} className={`reveal relative rounded-3xl border bg-white p-7 ${pkg.popular ? 'border-blue-300 ring-2 ring-blue-100' : 'border-slate-200'}`}>{pkg.popular && <div className="absolute -top-3 left-6 rounded-full bg-[var(--blue)] px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white">Most Popular</div>}<div className="flex items-center justify-between"><div><h3 className="text-2xl font-black text-[var(--navy)]">{pkg.name}</h3><p className="mt-1 text-sm text-slate-500">{pkg.audience}</p></div><div className="h-11 w-11 rounded-xl bg-slate-50 border flex items-center justify-center"><span className="text-sm font-black text-[var(--blue)]">0{i+1}</span></div></div><div className="mt-7 flex items-end gap-2"><div className="text-2xl font-black text-[var(--navy)]">Custom Quote</div></div><div className="mt-6 space-y-3">{pkg.items.map(item=><div key={item} className="flex gap-3 items-start text-sm text-slate-700"><Check size={17} className="mt-0.5 shrink-0 text-[var(--blue)]"/>{item}</div>)}</div><button onClick={() => scrollTo('contact')} className={`mt-8 w-full rounded-xl px-4 py-3 font-bold ${pkg.popular ? 'bg-[var(--blue)] text-white' : 'bg-[var(--navy)] text-white'} hover:-translate-y-0.5 transition`}>{pkg.cta}</button></article>)}</div></div></section>

      <section id="about" className="mx-auto max-w-7xl px-5 lg:px-8 py-24"><div className="grid lg:grid-cols-[1.1fr_.9fr] gap-12 items-start"><div className="reveal"><SectionHeading eyebrow="About CodeWave" title="Building Better Digital Experiences." text="CodeWave Agency is a modern web development agency focused on creating professional, responsive and user-friendly digital experiences for businesses, startups and freelancers."/><div className="mt-8 grid sm:grid-cols-2 gap-4">{[['01','Understand','Client goals, audience and context'],['02','Plan','Structure, pages and project direction'],['03','Design','User experience and visual system'],['04','Develop','Responsive build, QA and handoff']].map(([n,t,d])=><div key={n} className="rounded-2xl border border-slate-200 bg-white p-5"><div className="text-xs font-black text-[var(--blue)]">{n}</div><div className="mt-2 font-bold text-[var(--navy)]">{t}</div><div className="mt-1 text-sm leading-6 text-slate-600">{d}</div></div>)}</div></div><div className="reveal rounded-3xl bg-[var(--navy)] p-8 text-white dark-grid"><div className="text-xs font-black uppercase tracking-[.22em] text-cyan-300">Why CodeWave?</div><h3 className="mt-3 text-3xl font-black">Designed to feel professional from the first click.</h3><div className="mt-7 space-y-5">{[['Modern & Clean Design','Professional interfaces that are simple, clear and visually engaging.'],['Responsive by Default','Every website is designed to work across desktop, tablet and mobile.'],['Business-Focused','Websites are shaped around the client’s goals, not just visual appeal.'],['Client-Friendly Process','Clear communication and a straightforward project workflow.'],['Digital-First Delivery','The entire service is delivered online for simple collaboration.']].map(([t,d],i)=><div key={t} className="flex gap-4"><div className="h-8 w-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-xs font-black text-cyan-300">0{i+1}</div><div><div className="font-bold">{t}</div><div className="mt-1 text-sm leading-6 text-slate-300">{d}</div></div></div>)}</div></div></div></section>

      <section className="bg-slate-50"><div className="mx-auto max-w-7xl px-5 lg:px-8 py-24"><div className="reveal"><SectionHeading eyebrow="Process" title="A simple path from idea to launch" text="A focused workflow keeps the project understandable, collaborative and practical."/></div><div className="mt-12 grid md:grid-cols-5 gap-4">{[['01','Discover','Understand your business, audience and goals.'],['02','Plan','Create the website structure and project direction.'],['03','Design','Develop a modern and user-friendly interface.'],['04','Develop','Build and test the responsive website.'],['05','Launch','Deliver the finished website and prepare it for launch.']].map(([n,t,d])=><div key={n} className="reveal rounded-2xl border border-slate-200 bg-white p-5"><div className="text-xs font-black text-[var(--blue)]">{n}</div><h3 className="mt-2 font-bold text-[var(--navy)]">{t}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{d}</p></div>)}</div></div></section>

      <section id="portfolio" className="mx-auto max-w-7xl px-5 lg:px-8 py-24"><div className="reveal flex flex-col md:flex-row md:items-end md:justify-between gap-6"><SectionHeading eyebrow="Selected Concepts" title="Work that shows how we think" text="These are concept projects created to demonstrate CodeWave’s design and development direction. They are not presented as real client work."/><div className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs font-semibold text-[var(--blue)]">Demo projects · concept work</div></div><div className="mt-12 grid md:grid-cols-2 gap-6">{projects.map((project)=><article key={project.id} className="reveal group overflow-hidden rounded-3xl border border-slate-200 bg-white"><div className="p-5"><div className="rounded-2xl bg-slate-50 border p-4"><BrowserMockup small variant={project.accent==='cyan'?'cyan':project.accent==='slate'?'dark':'hero'}/></div></div><div className="px-6 pb-6"><div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[.16em] text-[var(--blue)]">{project.category}</span><span className="text-xs font-bold text-slate-400">Concept 0{project.id}</span></div><h3 className="mt-3 text-xl font-black text-[var(--navy)]">{project.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{project.description}</p><button onClick={() => setActiveProject(project)} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[var(--navy)] px-4 py-3 text-sm font-bold text-white group-hover:bg-[var(--blue)] transition">View Case Study <ExternalLink size={16}/></button></div></article>)}</div></section>

      <section className="bg-[var(--navy)] dark-grid"><div className="mx-auto max-w-7xl px-5 lg:px-8 py-20"><div className="reveal text-center"><div className="text-xs font-black uppercase tracking-[.22em] text-cyan-300">Built With Purpose</div><h2 className="mt-3 text-3xl md:text-4xl font-black text-white">A simple goal: help businesses build a stronger digital presence.</h2><p className="mx-auto mt-4 max-w-2xl text-slate-300 leading-7">CodeWave focuses on quality, communication and modern web experiences without pretending to be bigger than it is.</p></div></div></section>

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-24"><div className="reveal"><SectionHeading eyebrow="FAQ" title="Questions, answered" text="A few common questions before starting a website project."/></div><div className="mt-10 max-w-4xl space-y-3">{faqs.map(([q,a],i)=><div key={q} className="reveal rounded-2xl border border-slate-200 bg-white overflow-hidden"><button className="w-full flex items-center justify-between gap-6 text-left px-5 py-5 font-bold text-[var(--navy)]" onClick={() => setOpenFaq(openFaq===i?null:i)}><span>{q}</span><ChevronDown className={`transition ${openFaq===i?'rotate-180':''}`} size={19}/></button>{openFaq===i&&<div className="px-5 pb-5 text-sm leading-7 text-slate-600">{a}</div>}</div>)}</div></section>

      <section id="contact" className="bg-slate-50"><div className="mx-auto max-w-7xl px-5 lg:px-8 py-24 grid lg:grid-cols-[.85fr_1.15fr] gap-10 items-start"><div className="reveal"><SectionHeading eyebrow="Contact" title="Let's Build Something Better." text="Have a website idea? Tell us what you're building and let's discuss how CodeWave can help."/><div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6"><div className="flex items-start gap-4"><div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center"><Send size={18} className="text-[var(--blue)]"/></div><div><div className="font-bold text-[var(--navy)]">Email</div><div className="mt-1 text-sm text-slate-600">hello@codewaveagency.com</div><div className="mt-1 text-xs text-slate-400">Placeholder business contact for this demo website.</div></div></div></div></div><div className="reveal rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-xl shadow-slate-200/40"><form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5"><div className="grid md:grid-cols-2 gap-5"><Field label="Full Name *" name="name" error={errors.name}/><Field label="Email Address *" name="email" type="email" error={errors.email}/><Field label="Business / Brand Name" name="business"/><Field label="Phone / WhatsApp" name="phone"/></div><div className="grid md:grid-cols-2 gap-5"><SelectField label="Project Type *" name="projectType" options={['Portfolio Website','Business Website','E-commerce Website','Responsive Web Design','Frontend Development','Modern UI Development']} error={errors.projectType}/><SelectField label="Budget Range" name="budget" options={['Not sure yet','PKR 50k–100k','PKR 100k–200k','PKR 200k+']} /></div><div><label className="text-sm font-bold text-[var(--navy)]">Project Details *</label><textarea name="details" rows="6" placeholder="Tell us what you are building, your goals, pages or features you already have in mind..." className={`mt-2 w-full rounded-2xl border ${errors.details?'border-red-400':'border-slate-200'} px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 resize-y`} />{errors.details&&<div className="mt-1 text-xs text-red-500">{errors.details}</div>}</div><button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--navy)] px-5 py-4 font-bold text-white hover:bg-[var(--blue)] transition">Request Free Consultation <ArrowRight size={18}/></button>{submitted&&<div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-700">Thank you! Your consultation request has been received. This demo form is frontend-ready and does not send to a live inbox until a form service/backend is connected.</div>}<p className="text-xs leading-5 text-slate-400">By submitting, you are requesting a consultation. Project scope, timing and pricing are discussed after requirements are reviewed.</p></form></div></div></section>

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-20"><div className="reveal rounded-3xl bg-gradient-to-r from-[var(--navy)] to-slate-900 p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8"><div><div className="text-xs font-black uppercase tracking-[.22em] text-cyan-300">Start a project</div><h2 className="mt-3 text-3xl md:text-4xl font-black">Ready to Build Your Digital Presence?</h2><p className="mt-3 text-slate-300">Let’s turn your idea into a modern digital experience.</p></div><button onClick={() => scrollTo('contact')} className="shrink-0 rounded-xl bg-white px-5 py-3.5 font-bold text-[var(--navy)] hover:-translate-y-0.5 transition">Get a Free Consultation</button></div></section>

      <section id="policies" className="border-t bg-slate-50"><div className="mx-auto max-w-7xl px-5 lg:px-8 py-16"><div className="grid md:grid-cols-3 gap-5"><PolicyCard title="Privacy Policy"><p>CodeWave only collects information submitted through the consultation form for the purpose of responding to project inquiries. This demo website does not send submitted information to a live database or mailing system.</p></PolicyCard><PolicyCard title="Terms & Conditions"><p>All project scope, deliverables, timing and pricing are agreed before work begins. Content, third-party tools, hosting and other external services may require separate costs where applicable.</p></PolicyCard><PolicyCard title="Service / Project Cancellation"><p>Project changes or cancellation are handled according to the agreed scope and project stage. Any work already completed may remain billable where a formal agreement applies.</p></PolicyCard></div></div></section>
    </main>

    <footer className="bg-[var(--navy)] text-white"><div className="mx-auto max-w-7xl px-5 lg:px-8 py-12 grid md:grid-cols-[1.3fr_1fr_1fr_1fr] gap-10"><div><Logo dark/><p className="mt-5 max-w-sm text-sm leading-6 text-slate-300">Modern websites for businesses, startups and freelancers.</p><div className="mt-5 text-sm text-slate-300">hello@codewaveagency.com</div><div className="mt-1 text-xs text-slate-500">Placeholder business contact for this demo website.</div></div><FooterCol title="Navigation" items={['Home','Services','About','Portfolio','Contact'].map(x=>[x,x.toLowerCase()])}/><FooterCol title="Services" items={['Portfolio Websites','Business Websites','E-commerce','Frontend Development'].map(x=>[x,'services'])}/><div><div className="font-bold">Policies</div><div className="mt-4 space-y-2 text-sm text-slate-300"><a href="#policies" className="block hover:text-white">Privacy Policy</a><a href="#policies" className="block hover:text-white">Terms & Conditions</a><a href="#policies" className="block hover:text-white">Cancellation Policy</a></div></div></div><div className="border-t border-white/10"><div className="mx-auto max-w-7xl px-5 lg:px-8 py-5 text-xs text-slate-500">© 2026 CodeWave Agency. All rights reserved.</div></div></footer>

    {activeProject && <div className="fixed inset-0 z-[60] bg-[var(--navy)]/70 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center" onClick={() => setActiveProject(null)}><div className="w-full max-w-3xl max-h-[90vh] overflow-auto rounded-3xl bg-white" onClick={e=>e.stopPropagation()}><div className="p-6 md:p-8 border-b flex items-start justify-between gap-6"><div><div className="text-xs font-black uppercase tracking-[.18em] text-[var(--blue)]">Concept Project</div><h3 className="mt-2 text-2xl md:text-3xl font-black text-[var(--navy)]">{activeProject.title}</h3><p className="mt-2 text-slate-600">{activeProject.category} · Selected concept</p></div><button onClick={() => setActiveProject(null)} className="h-10 w-10 rounded-xl border border-slate-200 flex items-center justify-center"><X size={18}/></button></div><div className="p-6 md:p-8 space-y-6"><BrowserMockup variant={activeProject.accent==='cyan'?'cyan':activeProject.accent==='slate'?'dark':'hero'}/><div className="grid md:grid-cols-2 gap-5"><Info title="Project Goal" text={activeProject.description}/><Info title="Design Approach" text="Clear hierarchy, restrained color and a clean responsive layout aligned with CodeWave’s visual identity."/><Info title="Key Features" text={activeProject.features.join(' · ')}/><Info title="Technology / Development" text="Concept direction based on a modern React-style component architecture and responsive frontend patterns."/></div></div></div></div>}
  </div>
}

function Field({label,name,type='text',error}){ return <div><label className="text-sm font-bold text-[var(--navy)]" htmlFor={name}>{label}</label><input id={name} name={name} type={type} className={`mt-2 w-full rounded-xl border ${error?'border-red-400':'border-slate-200'} px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10`} />{error&&<div className="mt-1 text-xs text-red-500">{error}</div>}</div> }
function SelectField({label,name,options,error}){ return <div><label className="text-sm font-bold text-[var(--navy)]" htmlFor={name}>{label}</label><select id={name} name={name} defaultValue="" className={`mt-2 w-full rounded-xl border ${error?'border-red-400':'border-slate-200'} bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10`}><option value="">Select an option</option>{options.map(x=><option key={x}>{x}</option>)}</select>{error&&<div className="mt-1 text-xs text-red-500">{error}</div>}</div> }
function PolicyCard({title,children}){ return <article className="rounded-2xl border border-slate-200 bg-white p-6"><div className="flex items-center gap-3"><div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center"><FileText size={18} className="text-[var(--blue)]"/></div><h3 className="font-bold text-[var(--navy)]">{title}</h3></div><div className="mt-4 text-sm leading-6 text-slate-600">{children}</div></article> }
function FooterCol({title,items}){ return <div><div className="font-bold">{title}</div><div className="mt-4 space-y-2 text-sm text-slate-300">{items.map(([label,id])=><a key={label} href={`#${id}`} className="block hover:text-white">{label}</a>)}</div></div> }
function Info({title,text}){ return <div className="rounded-2xl border border-slate-200 p-5"><div className="text-sm font-black text-[var(--navy)]">{title}</div><div className="mt-2 text-sm leading-6 text-slate-600">{text}</div></div> }

createRoot(document.getElementById('root')).render(<App />)
