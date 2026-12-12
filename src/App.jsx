import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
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
  Terminal,
  Zap,
} from 'lucide-react';
import { PROFILE } from './config';

const PACKAGES = [
  {
    name: 'Starter Business Website',
    price: '₹12,000',
    usd: '$250',
    timeline: '5 Working Days',
    desc: 'Ideal for CA firms, clinics, agencies, and local businesses needing a fast, credible online presence.',
    features: [
      'Up to 6 custom responsive pages',
      'WhatsApp & Instant Lead Capture Form',
      'Mobile-first performance & SEO basics',
      'Free Vercel deployment + custom domain setup',
      '2 rounds of design revisions',
    ],
    popular: false,
  },
  {
    name: 'Growth Firm Platform',
    price: '₹25,000',
    usd: '$550',
    timeline: '10 Working Days',
    desc: 'Built for firms & startups wanting interactive calculators, dynamic service pages, and database-backed leads.',
    features: [
      'Everything in Starter + Dynamic Service Catalog',
      'Custom Interactive Calculators (GST, ROI, Cost)',
      'MongoDB Atlas + Express API Backend',
      'Compliance Calendar / Booking Workflow',
      '30 days post-launch technical support',
    ],
    popular: true,
  },
  {
    name: 'Custom Full-Stack MERN App',
    price: '₹45,000+',
    usd: '$1,000+',
    timeline: '15–25 Days',
    desc: 'End-to-end SaaS MVPs, client portals, application trackers, authentication, and admin dashboards.',
    features: [
      'Full MERN Stack (React, Node, Express, MongoDB)',
      'JWT Auth, Role-Based Client/Admin Portal',
      'Live Status Tracking & Document Checklists',
      'Production deployment on Vercel + Render',
      'Clean GitHub repo handover + documentation',
    ],
    popular: false,
  },
];

const TECH_STACK = [
  'React 19 & Vite',
  'Tailwind CSS v4',
  'Node.js & Express',
  'MongoDB Atlas & Mongoose',
  'REST APIs & JWT Auth',
  'Vercel & Render CI/CD',
  'Responsive UI/UX',
  'SEO & Performance',
];

export default function App() {
  const [form, setForm] = useState({
    name: '',
    business: '',
    packageName: 'Growth Firm Platform (₹25,000)',
    details: '',
  });

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const text = `Hi ${PROFILE.name}, I saw your portfolio and want to discuss a project.%0A%0AName: ${encodeURIComponent(
      form.name
    )}%0ABusiness/Firm: ${encodeURIComponent(form.business || 'N/A')}%0APackage: ${encodeURIComponent(
      form.packageName
    )}%0ADetails: ${encodeURIComponent(form.details || 'Need a modern website')}`;
    window.open(`https://wa.me/${PROFILE.whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 font-extrabold text-white tracking-tight">
            <span className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center text-white">
              <Terminal className="w-4 h-4" />
            </span>
            <span>{PROFILE.name}.dev</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300 font-medium">
            <a href="#work" className="hover:text-white transition-colors">Live Work</a>
            <a href="#pricing" className="hover:text-white transition-colors">Packages</a>
            <a href="#process" className="hover:text-white transition-colors">Process</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>Book Free Preview</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{PROFILE.availability} · {PROFILE.location}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
            I build fast, lead-generating{' '}
            <span className="text-violet-400">websites &amp; MERN web apps</span> for growing businesses.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            From CA &amp; Tax compliance platforms with live calculators to custom startup MVPs — I
            handle UI design, React frontend, Node/MongoDB backend, and cloud deployment end-to-end.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Get a Free Homepage Concept</span>
            </a>
            <a
              href={PROFILE.liveFlagshipUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 text-sm font-semibold transition-colors"
            >
              <Globe className="w-4 h-4 text-violet-400" />
              <span>View Live Project (InstaTax.ai)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Tech Strip */}
        <div className="mt-14 pt-8 border-t border-slate-800/80 flex flex-wrap gap-2.5">
          {TECH_STACK.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Flagship Live Case Study */}
      <section id="work" className="border-y border-slate-800/80 bg-slate-900/40 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-violet-400 mb-2">
              Featured Production Case Study
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              InstaTax.ai — Full-Stack Tax &amp; Compliance Platform
            </h2>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap gap-2">
                {['MERN Stack', 'MongoDB Atlas', '38 Live Services', 'Vercel + Render'].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Designed, built, and deployed a complete end-to-end Indian business registration,
                taxation, and legal compliance platform. Engineered to outperform leading competitors
                with instant interactive calculators, entity finder, and live application tracking.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200">
                {[
                  '38 seeded compliance services via Express API',
                  'Interactive GST, ITR, TDS & Stamp Duty Calculators',
                  'Smart Business Structure Recommender',
                  'Statutory Compliance Calendar with .ics export',
                  'Client Auth, Quote Forms & Live Milestone Tracker',
                  'Production CI/CD on Vercel & Render',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-300">{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={PROFILE.liveFlagshipUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs sm:text-sm font-semibold"
                >
                  <span>Open Live Site</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.liveFlagshipRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-semibold"
                >
                  <Github className="w-4 h-4" />
                  <span>View Source Code</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              {[
                { icon: Layers, value: '38+', label: 'Dynamic Services' },
                { icon: Zap, value: '6', label: 'Live Calculators' },
                { icon: Database, value: 'Atlas', label: 'MongoDB Cloud DB' },
                { icon: ShieldCheck, value: '100%', label: 'Mobile Responsive' },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-slate-950 border border-slate-800 p-5 flex flex-col gap-2"
                  >
                    <Icon className="w-5 h-5 text-violet-400" />
                    <span className="text-2xl font-extrabold text-white">{stat.value}</span>
                    <span className="text-xs text-slate-400">{stat.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Freelance Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-400 mb-2">
            Transparent Packages
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Simple, Fixed-Scope Pricing
          </h2>
          <p className="text-sm text-slate-400 mt-2">
            Clear milestones (40% advance · 30% on staging approval · 30% on launch) with zero
            surprise charges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-2xl p-6 flex flex-col justify-between border ${
                pkg.popular
                  ? 'bg-violet-950/30 border-violet-500/60 shadow-lg shadow-violet-950/30'
                  : 'bg-slate-900 border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-lg font-bold text-white">{pkg.name}</h3>
                  {pkg.popular && (
                    <span className="px-2.5 py-0.5 rounded-full bg-violet-600 text-white text-[10px] font-bold uppercase">
                      Most Popular
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-3xl font-extrabold text-white">{pkg.price}</span>
                  <span className="text-xs text-slate-400">/ {pkg.usd} · {pkg.timeline}</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-5">{pkg.desc}</p>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={() => setForm((prev) => ({ ...prev, packageName: `${pkg.name} (${pkg.price})` }))}
                className={`mt-6 w-full py-2.5 rounded-xl text-center text-sm font-semibold transition-colors ${
                  pkg.popular
                    ? 'bg-violet-600 hover:bg-violet-500 text-white'
                    : 'bg-slate-800 hover:bg-slate-700 text-white'
                }`}
              >
                Choose {pkg.name.split(' ')[0]}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 4-Step Process */}
      <section id="process" className="border-y border-slate-800/80 bg-slate-900/40 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-violet-400 mb-2">
              How We Work
            </p>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              From Idea to Live Website in 4 Clear Steps
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              ['01', 'Free 10-Min Call', 'Understand your business goals, target customers, and required pages.'],
              ['02', '24-Hr Concept Preview', 'Review a live homepage direction before committing to full development.'],
              ['03', 'Full Build & Revisions', 'Fast React/MERN development with staging link for live feedback.'],
              ['04', 'Launch & Handover', 'Domain connection, SSL, speed check, and complete source code handover.'],
            ].map(([num, title, desc]) => (
              <div key={num} className="rounded-xl bg-slate-900 border border-slate-800 p-5">
                <span className="text-xs font-extrabold text-violet-400">{num}</span>
                <h3 className="text-base font-bold text-white mt-2">{title}</h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / WhatsApp Quote Section */}
      <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-violet-400">
              Start a Project
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Let&apos;s build your next website or web app.
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Send your business name and requirements — I&apos;ll reply on WhatsApp within a few
              hours with a timeline, transparent quote, and a free homepage idea.
            </p>
            <div className="space-y-3 pt-2 text-sm text-slate-300">
              <a
                href={`tel:+${PROFILE.whatsappNumber}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-violet-400" />
                <span>{PROFILE.phoneDisplay} (Call / WhatsApp)</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-violet-400" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-violet-400" />
                <span>LinkedIn · Hira Lal Kumar</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4 text-violet-400" />
                <span>github.com/hira8969</span>
              </a>
            </div>
          </div>

          <form
            onSubmit={handleWhatsAppSubmit}
            className="lg:col-span-7 rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-4"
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
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-violet-500"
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
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-violet-500"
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
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-violet-500"
              >
                <option>Starter Business Website (₹12,000)</option>
                <option>Growth Firm Platform (₹25,000)</option>
                <option>Custom Full-Stack MERN App (₹45,000+)</option>
                <option>Free Homepage Redesign Concept</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Project Requirements
              </label>
              <textarea
                rows={3}
                value={form.details}
                onChange={(e) => setForm((f) => ({ ...f, details: e.target.value }))}
                placeholder="Tell me about your website or app idea..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-violet-500"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send Inquiry on WhatsApp</span>
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5">
            <Code2 className="w-4 h-4 text-violet-400" />
            <span>Built by {PROFILE.name} · Full-Stack MERN Developer</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Rocket className="w-3.5 h-3.5 text-emerald-400" />
            <span>Ready to launch your next project</span>
          </span>
        </div>
      </footer>
    </div>
  );
}

