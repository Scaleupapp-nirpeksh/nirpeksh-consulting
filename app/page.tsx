
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Linkedin, Phone, Sparkles, Target as TargetIcon, Gauge, LineChart, CheckCircle2, Sun, Moon, ArrowUpRight, MessageSquare, Quote } from "lucide-react";

const photoSrc = "/profile.jpg";

// Ordered as requested: ScaleUp - Target - InfluHitch - Ingenio - Vodafone - GE - Infosys
const logos = [
  { src: "/logo-scaleup.png", alt: "ScaleUp" },
  { src: "/logo-target.svg", alt: "Target" },
  { src: "/logo-influhitch.png", alt: "InfluHitch" },
  { src: "/logo-ingenio.png", alt: "Ingenio" },
  { src: "/logo-vodafone.png", alt: "Vodafone" },
  { src: "/logo-ge.png", alt: "GE" },
  { src: "/logo-infosys.png", alt: "Infosys" },
];

const AnimatedCounter = ({ end = 1000, duration = 2, prefix = "", suffix = "" }:{end?:number; duration?:number; prefix?:string; suffix?:string;}) => {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start: number | null = null;
    const d = duration * 1000;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / d, 1);
      setValue(Math.floor(p * end));
      if (p < 1) requestAnimationFrame(step);
    };
    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [end, duration]);
  return (<span>{prefix}{value.toLocaleString()}<span className="opacity-80">{suffix}</span></span>);
};

function ThemeToggle() {
  const [theme, setTheme] = useState<"light"|"dark">("light");
  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("theme")) as "light"|"dark"|null;
    const preferred = saved || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(preferred);
    document.documentElement.classList.toggle("dark", preferred === "dark");
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (typeof window !== "undefined") localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };
  return (
    <Button onClick={toggle} variant="secondary" className="rounded-full">
      {theme === "dark" ? (<span className="inline-flex items-center gap-2"><Sun size={16}/> Light</span>) : (<span className="inline-flex items-center gap-2"><Moon size={16}/> Dark</span>)}
    </Button>
  );
}

export default function Page() {
  const whatsappHref = "https://wa.me/918800237144?text=Hi%20Nirpeksh%2C%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20product%20consulting.";
  return (
    <div className="text-gray-900 dark:text-gray-100">
      {/* NAV */}
      <nav className="sticky top-0 z-40 backdrop-blur bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="font-semibold text-brand-800 dark:text-brand-100">
            <span className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white/95 shadow-md dark:border-gray-700 dark:bg-gray-900/95">
                <Image
                  src="/Logo.png"
                  alt="Nirpeksh Consulting logo"
                  width={42}
                  height={42}
                  className="h-10 w-10 object-contain"
                  priority
                />
              </span>
              <span>Nirpeksh Nandan</span>
            </span>
          </a>
          <div className="hidden md:flex items-center gap-5 text-sm">
            <a href="#about" className="hover:text-brand-700 dark:hover:text-brand-100">About</a>
            <a href="#offerings" className="hover:text-brand-700 dark:hover:text-brand-100">Offerings</a>
            <a href="#scaleup" className="hover:text-brand-700 dark:hover:text-brand-100">ScaleUp</a>
            <a href="#corporate" className="hover:text-brand-700 dark:hover:text-brand-100">Corporate Case Studies</a>
            <a href="#startup" className="hover:text-brand-700 dark:hover:text-brand-100">Startup Case Studies</a>
            <a href="#testimonials" className="hover:text-brand-700 dark:hover:text-brand-100">Testimonials</a>
            <a href="#contact" className="hover:text-brand-700 dark:hover:text-brand-100">Contact</a>
            <ThemeToggle />
            <Button className="ml-1"><a href="#contact">Book Call</a></Button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header id="home" className="section relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-100 via-transparent to-transparent dark:from-brand-800/30" />
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            {/* Updated broader headline */}
            <h1 className="h1 text-brand-800 dark:text-brand-100">
            Driving Product Excellence Across AI, Platforms, and Consumer Businesses
            </h1>
          
            <p className="lead mt-4">
            I enable organizations to scale with clarity — aligning product vision, user experience, and business outcomes for lasting impact.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button className="flex items-center gap-2"><a href="#contact">Book 30‑min Discovery</a><ArrowUpRight size={16}/></Button>
              <a href="https://linkedin.com/in/nirpekshnandan" target="_blank" className="inline-flex items-center gap-2 text-brand-700 dark:text-brand-100 hover:underline"> <Linkedin size={18}/> LinkedIn </a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6 text-center">
              <div className="card p-6"><div className="text-2xl font-bold">₹<AnimatedCounter end={900}/>L+</div><div className="text-xs text-muted">Business Value Influenced</div></div>
              <div className="card p-6"><div className="text-2xl font-bold"><AnimatedCounter end={10000}/>+</div><div className="text-xs text-muted">Learners Onboarded (ScaleUp)</div></div>
              <div className="card p-6"><div className="text-2xl font-bold"><AnimatedCounter end={70} suffix="%"/></div><div className="text-xs text-muted">Faster ML to Production</div></div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-tr from-brand-100 to-brand-700 dark:from-brand-800 dark:to-brand-600 blur-2xl opacity-40 rounded-full" />
              <img src={photoSrc} alt="Nirpeksh Nandan" className="relative h-64 w-64 md:h-80 md:w-80 rounded-full object-cover shadow-2xl ring-4 ring-white dark:ring-gray-900" />
            </div>
          </motion.div>
        </div>
        <div className="flex flex-wrap justify-center gap-6 pt-10 text-sm text-muted">
          <a href="mailto:n.nirpeksh@gmail.com" className="inline-flex items-center gap-2"><Mail size={16}/> n.nirpeksh@gmail.com</a>
          <a href="tel:+918800237144" className="inline-flex items-center gap-2"><Phone size={16}/> +91 88002 37144</a>
          <a href={whatsappHref} target="_blank" className="inline-flex items-center gap-2"><MessageSquare size={16}/> WhatsApp</a>
        </div>
      </header>

      {/* LOGO STRIP with heading and larger sizes (ScaleUp slightly larger emphasis) */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-center text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-6">Brands & Ventures I’ve Built With</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 items-center gap-8 md:gap-10">
            {logos.map((l, i) => (
              <div key={i} className={`opacity-90 hover:opacity-100 transition transform hover:scale-105 ${i===0 ? 'md:col-span-1' : ''}`}>
                <img src={l.src} alt={l.alt} className={`mx-auto object-contain ${i===0 ? 'h-16 md:h-20' : 'h-14 md:h-18'} w-auto`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section max-w-7xl mx-auto px-4">
        <h2 className="h2 text-brand-800 dark:text-brand-100 mb-6">About Nirpeksh</h2>
        <p className="lead">Vision‑driven Product Leader with 11+ years across platforms and consumer products—Target, Vodafone, GE, Ingenio—and founder of ScaleUp & InfluHitch. I specialize in customer‑first discovery, crisp multi‑quarter roadmaps, and pragmatic 0→1 execution.</p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          {[
            {icon: <TargetIcon className='text-brand-700' />, title: 'Customer‑First', desc: 'Turn user friction into clear problems and bold bets.'},
            {icon: <Gauge className='text-brand-700' />, title: 'Roadmap Builder', desc: 'Translate ambiguity into flywheels and metrics‑tied execution.'},
            {icon: <LineChart className='text-brand-700' />, title: 'Outcome‑Obsessed', desc: 'Design systems that keep moving the north‑star metrics.'},
          ].map((i, idx) => (
            <Card key={idx}><CardContent className="flex gap-3 items-start">{i.icon}<div><div className="font-semibold text-brand-800 dark:text-brand-100">{i.title}</div><div className="text-sm text-muted">{i.desc}</div></div></CardContent></Card>
          ))}
        </div>
      </section>

      {/* OFFERINGS */}
      <section id="offerings" className="section bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="h2 text-center text-brand-800 dark:text-brand-100 mb-10">Consulting Offerings</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[{
              title: 'Product Audit Sprint',
              price: '₹75,000 / 2 weeks',
              bullets: ['Product & UX Audit','Market & Competitor Insights','Prioritized 90‑day Roadmap'],
            },{
              title: 'Fractional Product Leader',
              price: '₹2.5 – 3.5 L / month',
              bullets: ['Vision & Roadmap Ownership','Cross‑functional Leadership','Weekly Reviews & GTM'],
            },{
              title: 'AI / Data Product Strategy',
              price: '₹1.75 L / month',
              bullets: ['MLOps/DataOps Productization','Feature & Platform Strategy','Stakeholder Workshops'],
            }].map((p, idx) => (
              <Card key={idx} className="hover:shadow-2xl transition-shadow"><CardContent>
                <h3 className="text-xl font-semibold text-brand-800 dark:text-brand-100 mb-2">{p.title}</h3>
                <ul className="text-sm list-disc list-inside text-muted space-y-1">{p.bullets.map((b,i)=><li key={i}>{b}</li>)}</ul>
                <p className="mt-4 font-semibold text-brand-800 dark:text-brand-100">{p.price}</p>
                <Button className="mt-5 w-full"><a href="#contact">Get Started</a></Button>
              </CardContent></Card>
            ))}
          </div>
        </div>
      </section>

      {/* SCALEUP */}
      <section id="scaleup" className="section max-w-7xl mx-auto px-4">
        <h2 className="h2 text-center text-brand-800 dark:text-brand-100 mb-8">ScaleUp — Traction & Impact</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <Card><CardContent className="text-center"><div className="text-3xl font-bold text-brand-800 dark:text-brand-100"><AnimatedCounter end={10000}/>+</div><div className="text-sm text-muted mt-1">Learners Onboarded</div></CardContent></Card>
          <Card><CardContent className="text-center"><div className="text-3xl font-bold text-brand-800 dark:text-brand-100"><AnimatedCounter end={25} suffix="%"/></div><div className="text-sm text-muted mt-1">Peak MoM Active Growth</div></CardContent></Card>
          <Card><CardContent className="text-center"><div className="text-3xl font-bold text-brand-800 dark:text-brand-100"><AnimatedCounter end={50}/>+</div><div className="text-sm text-muted mt-1">Creator Partners</div></CardContent></Card>
          <Card><CardContent className="text-center"><div className="text-3xl font-bold text-brand-800 dark:text-brand-100">100k+</div><div className="text-sm text-muted mt-1">Learning Interactions</div></CardContent></Card>
        </div>
      </section>

      {/* CORPORATE CASE STUDIES (incl. Target) */}
      <section id="corporate" className="section max-w-7xl mx-auto px-4">
        <h2 className="h2 text-brand-800 dark:text-brand-100 text-center mb-10">Corporate Case Studies</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { logo: "/logo-target.svg", title: "AI Assistant for DataOps", points: ["Built log‑reading assistant with fix suggestions.", "Teams cut time‑to‑resolve by ~40% in first 90 days.", "Adopted by hundreds of engineers daily."]},
            { logo: "/logo-vodafone.png", title: "Data → Decisions", points: ["Led ML/BI squad for supply chain analytics.", ">$5M impact; launched a new analytics portfolio."]},
            { logo: "/logo-ingenio.png", title: "Consumer Growth Uplift", points: ["Redesigned marketplace web.", "3× time‑on‑site, +53% retention; MoM revenue up."]},
            { logo: "/logo-ge.png", title: "Ops Workflow Adoption", points: ["APAC workflow product launch.", "80% adoption; <6 defects in first 3 months."]},
          ].map((c, i) => (
            <Card key={i}><CardContent>
              <div className="flex items-center gap-3 mb-4"><img src={c.logo} alt="logo" className="h-8 w-auto"/><div className="font-semibold">{c.title}</div></div>
              <ul className="list-disc list-inside text-sm text-muted space-y-1">{c.points.map((p,idx)=><li key={idx}>{p}</li>)}</ul>
            </CardContent></Card>
          ))}
        </div>
      </section>

      {/* STARTUP CASE STUDIES */}
      <section id="startup" className="section bg-gradient-to-b from-white to-brand-50/40 dark:from-gray-950 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="h2 text-center text-brand-800 dark:text-brand-100 mb-10">Startup Case Studies</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { logo: "/logo-scaleup.png", title: "ScaleUp — 0→1→10k+", bullets: ["AI‑personalized learning paths; community rooms.", "10,000+ sign‑ups; 25% peak MoM actives.", "100k+ learning interactions; 50+ creator partners."]},
              { logo: "/logo-influhitch.png", title: "InfluHitch — Marketplace to Revenue", bullets: ["Two‑sided creator–brand marketplace.", "Onboarded 120+ creators and 15+ brands quickly.", "Closed paid campaigns within weeks of MVP."]},
            ].map((s, i) => (
              <Card key={i}><CardContent>
                <div className="flex items-center gap-3 mb-4"><img src={s.logo} alt="logo" className="h-10 w-auto"/><div className="font-semibold">{s.title}</div></div>
                <ul className="list-disc list-inside text-sm text-muted space-y-1">{s.bullets.map((b,idx)=><li key={idx}>{b}</li>)}</ul>
              </CardContent></Card>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS – expanded */}
      <section id="testimonials" className="section">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="h2 text-center text-brand-800 dark:text-brand-100 mb-10">What Leaders Say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { quote: "Nirpeksh is rare—equally strong in product vision and technical depth. He turned a maze of logs into a simple assistant our teams love.", name: "Director of Data Platforms", org: "Fortune 100 Retailer" },
              { quote: "He’s the person you call when you need 0→1 clarity and a plan that ships. Our marketplace finally moved the needle.", name: "VP, Product", org: "Consumer Marketplace" },
              { quote: "Calm, precise, and outcomes‑obsessed. Our analytics program finally had momentum and executive trust.", name: "Head of Analytics", org: "Global Telecom" },
              { quote: "From first call to live impact in weeks—his roadmap focus and cross‑functional cadence kept everyone aligned.", name: "Engineering Manager", org: "Enterprise Data Platform" },
              { quote: "He can simplify complexity for business stakeholders without losing the technical truth. That’s rare.", name: "Senior Director", org: "Global Tech" },
              { quote: "Builder’s speed, enterprise polish. We’d work with him again in a heartbeat.", name: "Founder", org: "Early‑stage Startup" },
            ].map((t, i) => (
              <Card key={i}><CardContent>
                <Quote className="text-brand-700 mb-3" />
                <p className="text-muted">{t.quote}</p>
                <div className="mt-4 font-semibold">{t.name}</div>
                <div className="text-sm text-muted">{t.org}</div>
              </CardContent></Card>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT – gold call button */}
      <section id="contact" className="section text-center bg-brand-700 text-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-semibold mb-3">Let’s Build Your Product Vision</h2>
          <p className="mb-8 text-white/80">Fastest ways to reach me — call, WhatsApp, or email. I respond within 24 hours.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="tel:+918800237144">
              <Button className="bg-[#d4af37] text-gray-900 hover:bg-[#e6c451] dark:bg-[#c59c30] dark:hover:bg-[#d8b347]">
                <Phone size={18} className="mr-2"/> Call
              </Button>
            </a>
            <a href={whatsappHref} target="_blank"><Button className="bg-green-600 hover:bg-green-700"><MessageSquare size={18} className="mr-2"/> WhatsApp</Button></a>
            <a href="mailto:n.nirpeksh@gmail.com?subject=Product%20Consulting%20Inquiry&body=Hi%20Nirpeksh%2C%20we%27d%20like%20to%20discuss..."><Button variant="secondary"><Mail size={18} className="mr-2"/> Email</Button></a>
            <a href="https://linkedin.com/in/nirpekshnandan" target="_blank"><Button variant="ghost"><Linkedin size={18} className="mr-2"/> LinkedIn</Button></a>
          </div>
        </div>
      </section>

      {/* FLOAT CTA */}
      <a href="https://calendly.com/n-nirpeksh/product-consulting-nirpeksh" target="_blank" className="fixed bottom-6 right-6 group">
        <span className="absolute -inset-0.5 bg-brand-700 opacity-40 blur-lg rounded-full group-hover:opacity-60 transition" />
        <Button className="relative shadow-xl-soft flex items-center gap-2"><Sparkles size={18}/> Book Call</Button>
      </a>

      <footer className="bg-gray-100 dark:bg-gray-900 text-center py-6 text-sm text-muted">
        © 2025 Nirpeksh Nandan | Product Consulting & Advisory | All Rights Reserved
      </footer>
    </div>
  );
}
