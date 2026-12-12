import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Github,
  Globe,
  Layers,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { PROFILE } from './config';
import HeroScene3D from './components/HeroScene3D';
import TiltCard3D from './components/TiltCard3D';
import Reveal3D from './components/Reveal3D';
import LiveDeployTerminal from './components/LiveDeployTerminal';

const MARQUEE_ITEMS = [
  'REACT 19 & VITE',
  'NODE.JS & EXPRESS',
  'MONGODB ATLAS',
  '3D PARAMETRIC UI',
  'TAILWIND CSS V4',
  'VERCEL & RENDER CI/CD',
  'CUSTOM CALCULATORS',
  'CONVERSION-FIRST UX',
];

const CASE_TABS = {
  overview: {
    title: 'End-to-End Business Compliance & Tax Platform',
    body: 'Architected, designed, and deployed from scratch to outperform leading Indian compliance portals. Combines a 38-service dynamic directory, real-time calculators, and a frictionless client quote & tracking workflow.',
    bullets: [
      '38 live seeded services served via Express + MongoDB Atlas',
      'Smart Business Structure Recommender (3-step founder matcher)',
      '6 interactive calculators (GST, Sec 50 Interest, Stamp Duty, ITR, TDS, NIC)',
      'Statutory Compliance Calendar with penalty alerts & .ics export',
    ],
  },
  architecture: {
    title: 'Production Cloud Stack & Engineering',
    body: 'Clean decoupled MERN architecture with automated GitHub CI/CD pipelines, CORS-hardened REST APIs, JWT authentication, and SPA routing rewrites.',
    bullets: [
      'Frontend: React + Vite + Tailwind CSS deployed on Vercel Edge',
      'Backend: Node.js + Express REST API deployed on Render',
      'Database: MongoDB Atlas cloud cluster with Mongoose schemas',
      'Performance: Code-split lazy routes & zero-layout-shift responsive UI',
    ],
  },
  results: {
    title: 'Built for Real Client Conversion',
    body: 'Every page is engineered to turn organic visitors into qualified leads using sticky section navigation, E-E-A-T trust bars, and interactive self-serve tools.',
    bullets: [
      '5-Entity Comparison Matrix (Pvt Ltd, OPC, LLP, Partnership, Prop)',
      'Live Application Status Tracker & Document Checklist Portal',
      'Instant WhatsApp & callback lead capture persisted in MongoDB',
      '100% mobile-responsive across desktop, tablet, and mobile viewports',
    ],
  },
};

const PACKAGES = [
  {
    tier: '01 · ESSENTIAL',
    name: 'Starter Business Website',
    price: '₹12,000',
    usd: '$250',
    timeline: '5 Working Days',
    desc: 'For CA firms, clinics, agencies, and founders who want an executive, fast-loading web presence.',
    features: [
      'Up to 6 custom responsive pages',
      'WhatsApp & Instant Lead Capture Form',
      'Mobile-first speed & on-page SEO setup',
      'Vercel deployment + custom domain binding',
      '2 dedicated design revision rounds',
    ],
    popular: false,
  },
  {
    tier: '02 · SIGNATURE',
    name: 'Growth Firm Platform',
    price: '₹25,000',
    usd: '$550',
    timeline: '10 Working Days',
    desc: 'For ambitious firms wanting interactive calculators, dynamic service pages, and cloud lead management.',
    features: [
      'Everything in Starter + Dynamic Service Catalog',
      'Interactive Calculators (GST, Cost, ROI, Tax)',
      'MongoDB Atlas + Node/Express API Backend',
      'Compliance Calendar / Smart Booking Flow',
      '30 days priority post-launch support',
    ],
    popular: true,
  },
  {
    tier: '03 · BESPOKE',
    name: 'Full-Stack MERN Product',
    price: '₹45,000+',
    usd: '$1,000+',
    timeline: '15–25 Days',
    desc: 'Custom SaaS MVPs, authenticated client portals, live application trackers, and admin dashboards.',
    features: [
      'Full MERN Stack (React, Node, Express, MongoDB)',
      'JWT Auth & Role-Based Client / Admin Portal',
      'Live Milestone Tracking & Document Vault',
      'Production CI/CD on Vercel + Render Cloud',
      'Complete GitHub repo & documentation handover',
    ],
    popular: false,
  },
];

export default function App() {
  const [caseTab, setCaseTab] = useState('overview');
  const [form, setForm] = useState({
    name: '',
    business: '',
    packageName: 'Growth Firm Platform (₹25,000)',
    details: '',
  });

  const activeCase = CASE_TABS[caseTab];

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const text = `Hi ${PROFILE.name}, I saw your 3D portfolio and want to discuss a project.%0A%0AName: ${encodeURIComponent(
      form.name
    )}%0ABusiness/Firm: ${encodeURIComponent(form.business || 'N/A')}%0APackage: ${encodeURIComponent(
      form.packageName
    )}%0ADetails: ${encodeURIComponent(form.details || 'Need a premium website / web app')}`;
    window.open(
      `https://wa.me/${PROFILE.whatsappNumber}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="min-h-screen bg-[#050814] text-slate-100 midnight-grid relative overflow-x-hidden">
      {/* Crisp Electric Cyan / Cobalt Top Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-[-220px] h-[540px] bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.18),rgba(59,130,246,0.1)_45%,transparent_75%)] z-0"
      />

      {/* Floating Glass Pill Header */}
      <header className="sticky top-4 z-40 px-4">
        <div className="max-w-5xl mx-auto rounded-2xl bg-[#090F22]/85 backdrop-blur-xl border border-cyan-400/15 shadow-[0_14px_45px_rgba(0,0,0,0.55)] px-4 sm:px-6 h-15 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 group">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 p-[1px] flex items-center justify-center">
              <span className="w-full h-full rounded-[11px] bg-[#070C1B] flex items-center justify-center text-xs font-extrabold text-cyan-300 group-hover:scale-105 transition-transform">
                HL
              </span>
            </span>
            <div className="leading-tight">
              <span className="font-display font-bold text-sm text-white tracking-tight block">
                {PROFILE.name}
              </span>
              <span className="font-mono-code text-[10px] text-cyan-300/80 hidden sm:block">
                MERN · PRODUCT ENGINEER
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300">
            <a href="#work" className="hover:text-cyan-300 transition-colors">Case Study</a>
            <a href="#pricing" className="hover:text-cyan-300 transition-colors">Investment</a>
            <a href="#process" className="hover:text-cyan-300 transition-colors">Process</a>
            <a href="#contact" className="hover:text-cyan-300 transition-colors">Contact</a>
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:brightness-110 text-[#040814] text-xs font-bold shadow-lg shadow-cyan-500/20 transition-all"
          >
            <span>Book Preview</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      {/* 3D PARAMETRIC TORUS KNOT HERO */}
      <section id="top" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25 backdrop-blur text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              <span className="text-slate-100 font-medium">{PROFILE.availability}</span>
              <span className="text-slate-500">·</span>
              <span className="font-mono-code text-[11px] text-cyan-300">2026 SLOTS OPEN</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-tight leading-[1.06] text-white">
              Engineering{' '}
              <span className="text-electric-gradient">flagship web apps</span>{' '}
              that close clients on sight.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              I&apos;m <strong className="text-white">{PROFILE.name}</strong> — a Full-Stack MERN
              Developer crafting bespoke business platforms, interactive tax/ROI calculators, and
              cloud-deployed web products for founders &amp; advisory firms.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:brightness-105 text-[#040814] text-sm font-extrabold shadow-[0_12px_32px_rgba(34,211,238,0.28)] transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Request Free 24-Hr Concept</span>
              </a>
              <a
                href={PROFILE.liveFlagshipUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.04] hover:bg-cyan-400/10 border border-cyan-400/25 text-white text-sm font-semibold transition-all"
              >
                <Globe className="w-4 h-4 text-cyan-300" />
                <span>Explore Live InstaTax.ai</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

            {/* Proof Metrics Row */}
            <div className="pt-6 grid grid-cols-3 gap-4 max-w-md border-t border-white/10">
              {[
                ['38+', 'Live API Services'],
                ['6', 'Built Calculators'],
                ['24h', 'Concept Turnaround'],
              ].map(([val, lbl]) => (
                <div key={lbl}>
                  <div className="font-display text-2xl font-bold text-white">{val}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{lbl}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive 3D Parametric Torus Knot */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="beam-border-wrap rounded-3xl w-full max-w-[440px] aspect-square shadow-[0_25px_75px_rgba(6,182,212,0.18)]">
              <div className="beam-border-inner w-full h-full rounded-[22px] bg-[#070C1C] relative overflow-hidden">
                <HeroScene3D />

                {/* Floating 3D Glass Telemetry Chips */}
                <div className="animate-float-3d pointer-events-none absolute top-4 left-4 rounded-xl bg-[#070C1C]/85 backdrop-blur-md border border-cyan-400/25 px-3 py-2 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-300" />
                  <div className="leading-tight">
                    <span className="font-mono-code text-[10px] text-slate-400 block">ARCHITECTURE</span>
                    <span className="text-xs font-bold text-white">MERN + Atlas</span>
                  </div>
                </div>

                <div
                  className="animate-float-3d pointer-events-none absolute bottom-4 right-4 rounded-xl bg-[#070C1C]/85 backdrop-blur-md border border-emerald-400/30 px-3 py-2 flex items-center gap-2"
                  style={{ animationDelay: '1.6s' }}
                >
                  <Sparkles className="w-4 h-4 text-emerald-300" />
                  <div className="leading-tight">
                    <span className="font-mono-code text-[10px] text-slate-400 block">3D TORUS KNOT</span>
                    <span className="text-xs font-bold text-white">Move Cursor to Orbit</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITY MARQUEE */}
      <div className="relative z-10 border-y border-cyan-400/15 bg-[#080E21]/80 py-4 overflow-hidden">
        <div className="marquee-track flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
              <span className="font-mono-code text-xs tracking-[0.22em] text-slate-200/85 font-medium">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            </div>
          ))}
        </div>
      </div>

      {/* FLAGSHIP CASE STUDY WITH CONIC BORDER BEAM + LIVE DEPLOY TERMINAL */}
      <section id="work" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-24">
        <Reveal3D>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-cyan-300 block mb-2">
                01 // Flagship Production Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                InstaTax.ai — Live Full-Stack Platform
              </h2>
            </div>
            <a
              href={PROFILE.liveFlagshipUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 hover:underline shrink-0"
            >
              <span>https://insta-tax.vercel.app</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </Reveal3D>

        <Reveal3D delay={120}>
          <div className="beam-border-wrap rounded-3xl shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
            <TiltCard3D
              maxTilt={3.5}
              glowColor="rgba(34, 211, 238, 0.16)"
              className="beam-border-inner rounded-[22px] bg-gradient-to-br from-[#0C142B] via-[#090F22] to-[#060A18] p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Interactive Case Tabs */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-cyan-400/20">
                    {[
                      ['overview', 'Overview'],
                      ['architecture', 'Architecture'],
                      ['results', 'Conversion UX'],
                    ].map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setCaseTab(key)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          caseTab === key
                            ? 'bg-cyan-400 text-[#050814] font-bold shadow-sm'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white">{activeCase.title}</h3>
                    <p className="text-sm text-slate-300 mt-2 leading-relaxed">{activeCase.body}</p>
                  </div>

                  <ul className="space-y-2.5">
                    {activeCase.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-slate-300">{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={PROFILE.liveFlagshipUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#040814] text-xs sm:text-sm font-bold transition-colors"
                    >
                      <span>Launch Live App</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                      href={PROFILE.liveFlagshipRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-slate-200 text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub Source</span>
                    </a>
                  </div>
                </div>

                {/* Right Sleek Browser + Live Animated Deploy Terminal */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-2xl bg-[#050917] border border-cyan-400/20 overflow-hidden shadow-2xl">
                    <div className="px-4 py-2.5 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                      </div>
                      <span className="font-mono-code text-[10px] text-cyan-300/80">
                        insta-tax.vercel.app
                      </span>
                    </div>
                    <div className="p-4 space-y-3.5">
                      <LiveDeployTerminal />
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { icon: Layers, val: '38', lbl: 'Dynamic Services', accent: 'text-cyan-300' },
                          { icon: Zap, val: '6 Tools', lbl: 'GST / ITR / Stamp', accent: 'text-emerald-300' },
                          { icon: Database, val: 'Atlas', lbl: 'MongoDB Cloud', accent: 'text-sky-300' },
                          { icon: ShieldCheck, val: '200 OK', lbl: 'Render + Vercel', accent: 'text-blue-400' },
                        ].map((m) => {
                          const Icon = m.icon;
                          return (
                            <div
                              key={m.lbl}
                              className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 flex flex-col gap-1"
                            >
                              <Icon className={`w-4 h-4 ${m.accent}`} />
                              <span className="font-display text-lg font-bold text-white">{m.val}</span>
                              <span className="text-[11px] text-slate-400">{m.lbl}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </Reveal3D>
      </section>

      {/* 3D TILT INVESTMENT PACKAGES */}
      <section id="pricing" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <Reveal3D>
          <div className="max-w-2xl mb-12">
            <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-cyan-300 block mb-2">
              02 // Transparent Investment
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Fixed-Scope Packages. Zero Surprises.
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              Milestone billing: <span className="text-slate-200 font-medium">40% Advance</span> ·{' '}
              <span className="text-slate-200 font-medium">30% Staging Approval</span> ·{' '}
              <span className="text-slate-200 font-medium">30% Live Handover</span>.
            </p>
          </div>
        </Reveal3D>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PACKAGES.map((pkg, idx) => (
            <Reveal3D key={pkg.name} delay={idx * 100} className="h-full">
              {pkg.popular ? (
                <div className="beam-border-wrap rounded-2xl h-full shadow-[0_20px_60px_rgba(34,211,238,0.16)]">
                  <TiltCard3D
                    maxTilt={6}
                    glowColor="rgba(34, 211, 238, 0.22)"
                    className="beam-border-inner rounded-[14px] p-6 sm:p-7 h-full bg-gradient-to-b from-[#0E1936] via-[#0A1126] to-[#070C1B]"
                  >
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="font-mono-code text-[10px] tracking-[0.18em] text-cyan-300">
                            {pkg.tier}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-cyan-400 text-[#040814] text-[10px] font-extrabold uppercase">
                            Most Popular
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-white">{pkg.name}</h3>
                        <div className="flex items-baseline gap-2 mt-3 mb-2">
                          <span className="font-display text-3xl font-bold text-white">{pkg.price}</span>
                          <span className="font-mono-code text-xs text-slate-400">
                            / {pkg.usd} · {pkg.timeline}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300/85 leading-relaxed mb-6">{pkg.desc}</p>
                        <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                          {pkg.features.map((f) => (
                            <li key={f} className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <a
                        href="#contact"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, packageName: `${pkg.name} (${pkg.price})` }))
                        }
                        className="mt-8 w-full py-3 rounded-xl text-center text-xs sm:text-sm font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-[#040814] hover:brightness-105 transition-all block"
                      >
                        Select Growth
                      </a>
                    </div>
                  </TiltCard3D>
                </div>
              ) : (
                <TiltCard3D
                  maxTilt={6}
                  glowColor="rgba(59, 130, 246, 0.2)"
                  className="rounded-2xl p-6 sm:p-7 h-full bg-[#090F22]/90 border border-white/10"
                >
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <span className="font-mono-code text-[10px] tracking-[0.18em] text-cyan-300/85 block mb-3">
                        {pkg.tier}
                      </span>
                      <h3 className="text-xl font-bold text-white">{pkg.name}</h3>
                      <div className="flex items-baseline gap-2 mt-3 mb-2">
                        <span className="font-display text-3xl font-bold text-white">{pkg.price}</span>
                        <span className="font-mono-code text-xs text-slate-400">
                          / {pkg.usd} · {pkg.timeline}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed mb-6">{pkg.desc}</p>
                      <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                        {pkg.features.map((f) => (
                          <li key={f} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href="#contact"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, packageName: `${pkg.name} (${pkg.price})` }))
                      }
                      className="mt-8 w-full py-3 rounded-xl text-center text-xs sm:text-sm font-bold bg-white/[0.06] hover:bg-cyan-400/15 border border-white/15 hover:border-cyan-400/40 text-white transition-all block"
                    >
                      Select {pkg.name.split(' ')[0]}
                    </a>
                  </div>
                </TiltCard3D>
              )}
            </Reveal3D>
          ))}
        </div>
      </section>

      {/* STUDIO DELIVERY PROCESS */}
      <section id="process" className="relative z-10 border-y border-white/10 bg-[#080E20]/70 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal3D>
            <div className="max-w-2xl mb-12">
              <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-cyan-300 block mb-2">
                03 // Execution Protocol
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                From First Call to Production Launch
              </h2>
            </div>
          </Reveal3D>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              ['01', 'Discovery & Audit', '10-minute alignment on your business model, ideal clients, and conversion goals.'],
              ['02', '24-Hr Concept Preview', 'See a tailored homepage direction before committing to full engineering.'],
              ['03', 'Full-Stack Build', 'Clean React, Node, and MongoDB engineering with live staging link access.'],
              ['04', 'Launch & Ownership', 'Custom domain, SSL, speed tuning, and 100% GitHub source handover.'],
            ].map(([num, title, desc], idx) => (
              <Reveal3D key={num} delay={idx * 80}>
                <TiltCard3D
                  maxTilt={5}
                  glowColor="rgba(34, 211, 238, 0.16)"
                  className="rounded-2xl bg-[#090F22] border border-white/10 p-6 h-full"
                >
                  <span className="font-mono-code text-xs font-bold text-cyan-300">{num}</span>
                  <h3 className="text-base font-bold text-white mt-2">{title}</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{desc}</p>
                </TiltCard3D>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      {/* CONCIERGE CONTACT / WHATSAPP FORM */}
      <section id="contact" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-24">
        <Reveal3D>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-cyan-300 block">
                04 // Direct Concierge
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Let&apos;s build something clients remember.
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Share your business name and goals — I&apos;ll respond directly on WhatsApp with a
                clear timeline, fixed quote, and a free homepage concept idea.
              </p>

              <div className="space-y-3 pt-3 text-sm">
                <a
                  href={`tel:+${PROFILE.whatsappNumber}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/50 text-slate-200 transition-colors"
                >
                  <Phone className="w-4 h-4 text-cyan-300" />
                  <span>{PROFILE.phoneDisplay} (Call / WhatsApp)</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/50 text-slate-200 transition-colors"
                >
                  <Mail className="w-4 h-4 text-cyan-300" />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/50 text-slate-200 transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-cyan-300" />
                  <span>LinkedIn · {PROFILE.name}</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/50 text-slate-200 transition-colors"
                >
                  <Github className="w-4 h-4 text-cyan-300" />
                  <span>github.com/hira8969</span>
                </a>
              </div>
            </div>

            <form
              onSubmit={handleWhatsAppSubmit}
              className="lg:col-span-7 rounded-3xl bg-[#090F22] border border-cyan-400/20 p-6 sm:p-8 space-y-5 shadow-[0_25px_70px_rgba(0,0,0,0.55)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="e.g., Rahul Verma"
                    className="w-full px-4 py-3 rounded-xl bg-[#050814] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Business / Firm Name
                  </label>
                  <input
                    type="text"
                    value={form.business}
                    onChange={(e) => setForm((f) => ({ ...f, business: e.target.value }))}
                    placeholder="e.g., Verma & Associates CA"
                    className="w-full px-4 py-3 rounded-xl bg-[#050814] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Preferred Package
                </label>
                <select
                  value={form.packageName}
                  onChange={(e) => setForm((f) => ({ ...f, packageName: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl bg-[#050814] border border-white/15 text-sm text-white focus:outline-none focus:border-cyan-400"
                >
                  <option>Starter Business Website (₹12,000)</option>
                  <option>Growth Firm Platform (₹25,000)</option>
                  <option>Custom Full-Stack MERN App (₹45,000+)</option>
                  <option>Free 24-Hr Homepage Concept</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Project Brief
                </label>
                <textarea
                  rows={4}
                  value={form.details}
                  onChange={(e) => setForm((f) => ({ ...f, details: e.target.value }))}
                  placeholder="Share your website goals, reference links, or timeline..."
                  className="w-full px-4 py-3 rounded-xl bg-[#050814] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:brightness-105 text-[#040814] text-sm font-extrabold shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Brief on WhatsApp</span>
              </button>
            </form>
          </div>
        </Reveal3D>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-slate-300">
            <Code2 className="w-4 h-4 text-cyan-300" />
            <span>Engineered by {PROFILE.name} · Full-Stack MERN Architect</span>
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] text-emerald-400/90">
            <Rocket className="w-3.5 h-3.5" />
            <span>OPEN FOR SELECT 2026 PROJECTS</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
