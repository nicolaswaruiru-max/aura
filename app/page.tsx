'use client';

import { useState } from 'react';

type Package = { id: string; name: string; price: number; category: string; description: string; features: string[]; featured?: boolean; label?: string };
const packages: Package[] = [
  { id: 'discovery', name: 'Quick Start', price: 300, category: 'GET STARTED', description: 'A small first step to get your project moving.', features: ['Project discovery call', 'Needs & goals checklist', 'Recommended next steps'] },
  { id: 'launch-site', name: 'Starter Website', price: 10000, category: 'WEBSITES', description: 'A clean, professional online home for your business.', features: ['One-page responsive website', 'Contact form & WhatsApp link', 'Basic search optimisation'] },
  { id: 'business-site', name: 'Business Website', price: 30000, category: 'WEBSITES', description: 'A multi-page site designed to turn visitors into customers.', features: ['Up to 5 custom pages', 'Mobile-first design', 'Enquiry form & analytics setup'] },
  { id: 'commerce-site', name: 'Commerce Website', price: 75000, category: 'WEBSITES', description: 'A polished online shop, ready to grow with your business.', features: ['Online catalogue & cart', 'Payment-ready checkout setup', 'Product and order guide'], featured: true, label: 'POPULAR' },
  { id: 'ai-chatbot', name: 'AI Chatbot', price: 80000, category: 'AI & CHATBOTS', description: 'Give customers helpful answers, even after hours.', features: ['AI assistant trained on your content', 'Website chat integration', 'Handover to your team'] },
  { id: 'automation', name: 'Business Automation', price: 100000, category: 'AUTOMATION', description: 'Spend less time on repetitive work and follow-ups.', features: ['One workflow designed & built', 'Connect your existing tools', 'Testing and handover'] },
  { id: 'growth-suite', name: 'Growth Suite', price: 200000, category: 'ALL-IN-ONE', description: 'A connected digital foundation for a growing team.', features: ['Custom business website', 'AI customer support chatbot', 'One automated workflow'] },
  { id: 'custom', name: 'Custom Build', price: 500000, category: 'CUSTOM SOFTWARE', description: 'Bespoke software for a challenge off-the-shelf tools can’t solve.', features: ['Discovery & solution design', 'Custom software build', 'Launch support & handover'], label: 'MADE FOR YOU' },
];
const money = (n: number) => `KSh ${n.toLocaleString('en-KE')}`;

export default function Home() {
  const [selected, setSelected] = useState<Package | null>(null);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function checkout(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/paystack/initialize', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ packageId: selected.id, email, name }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not start payment. Please try again.');
      window.location.assign(data.authorization_url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setBusy(false);
    }
  }

  return <main>
    <header className="nav-wrap"><nav className="nav shell"><a className="brand" href="#home" aria-label="Aura Tech home"><span className="brand-mark">a<span>.</span></span><span>AURA<span className="brand-light">TECH</span></span></a><div className="nav-links"><a href="#services">What we do</a><a href="#packages">Packages</a><a href="#process">How it works</a></div><a className="nav-cta" href="#packages">Explore packages <span>↗</span></a><button className="mobile-cta" onClick={() => document.querySelector('#packages')?.scrollIntoView({ behavior: 'smooth' })}>Packages ↗</button></nav></header>

    <section className="hero shell" id="home"><div className="hero-copy"><div className="eyebrow"><span className="pulse"/> SOFTWARE THAT MOVES YOU FORWARD</div><h1>Make your next<br/>move <span className="serif-green">a smarter one.</span></h1><p className="hero-text">We build the websites, AI tools and automations that help ambitious businesses do more — without making things complicated.</p><div className="hero-actions"><a className="button button-dark" href="#packages">Find your solution <span>↗</span></a><a className="text-link" href="#services">See what we build <span>↓</span></a></div><div className="trust-row"><div className="avatar-stack"><i>A</i><i>T</i><i>+</i></div><span>Built for people building<br/><b>what’s next.</b></span><span className="trust-divider"/><span className="trust-kenya">✳ &nbsp; Proudly building in Kenya</span></div></div>
      <div className="hero-art" aria-label="Abstract Aura Tech digital interface illustration"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-glow"/><div className="art-core"><div className="core-icon">a<span>.</span></div><div className="core-caption">IDEAS, IN MOTION</div></div><div className="float-card card-ai"><span className="float-icon ai-icon">✳</span><div><b>AI that helps</b><small>Always-on support</small></div><span className="status-dot"/></div><div className="float-card card-web"><span className="float-icon web-icon">↗</span><div><b>Your new website</b><small>Made to convert</small></div><span className="tiny-chart">▁▃▂▅▆</span></div><div className="float-card card-auto"><span className="float-icon auto-icon">⌘</span><div><b>Work, on autopilot</b><small>Less busywork</small></div></div><div className="art-note">GOOD IDEAS DESERVE<br/>GREAT SOFTWARE <span>↗</span></div></div>
      <div className="hero-bottom"><span>01 — BUILT AROUND YOUR BUSINESS</span><span>SCROLL TO EXPLORE &nbsp; ↓</span></div>
    </section>

    <section className="services section-pad" id="services"><div className="shell"><div className="section-heading"><div><div className="eyebrow">A FEW THINGS WE DO WELL</div><h2>Big capability.<br/><span className="serif-green">No big fuss.</span></h2></div><p>Practical digital tools, thoughtfully made for the way your business actually works.</p></div><div className="service-grid"><article className="service-card"><div className="service-number">01 / WEB</div><div className="service-symbol symbol-web">↗</div><h3>Websites that work.</h3><p>Clear, considered websites that make it easy for the right people to find you, trust you and get in touch.</p><a href="#packages">Explore website packages <span>↗</span></a></article><article className="service-card service-dark"><div className="service-number">02 / AI</div><div className="service-symbol symbol-ai">✳</div><h3>A helpful hand, 24/7.</h3><p>AI chatbots that answer common questions and help your team give customers a faster, better experience.</p><a href="#packages">Explore AI packages <span>↗</span></a></article><article className="service-card"><div className="service-number">03 / AUTOMATION</div><div className="service-symbol symbol-auto">⌘</div><h3>Less repeat. More create.</h3><p>Automate the routine work between your tools, so your people can spend more time on what matters.</p><a href="#packages">Explore automation <span>↗</span></a></article></div></div></section>

    <section className="packages section-pad" id="packages"><div className="shell"><div className="packages-heading"><div><div className="eyebrow"><span className="pulse"/> SIMPLE PRICING, REAL SOLUTIONS</div><h2>Pick a package.<br/><span className="serif-green">Let’s get building.</span></h2></div><p>Clear starting points. No confusing menus. Choose what fits, then tell us where to send your secure payment link.</p></div><div className="package-grid">{packages.map((item, index) => <article className={`package-card ${item.featured ? 'package-featured' : ''}`} key={item.id}><div className="package-top"><span className="package-category">{item.category}</span>{item.label && <span className="package-label">{item.label}</span>}</div><h3>{item.name}</h3><p className="package-desc">{item.description}</p><div className="price">{money(item.price)}<span>{item.price === 300 ? ' / booking' : ' / package'}</span></div><div className="package-rule"/><ul>{item.features.map(feature => <li key={feature}><span className="check">✓</span>{feature}</li>)}</ul><button className={`package-button ${item.featured ? 'package-button-green' : ''}`} onClick={() => { setSelected(item); setError(''); }}>Choose this package <span>↗</span></button><div className="secure-note"><span>▣</span> Secure card payment via Paystack</div></article>)}</div><p className="package-footnote">Need something different? <a href="mailto:hello@auratech.co.ke">Tell us what you have in mind ↗</a> <span>•</span> Prices shown in Kenyan shillings.</p></div></section>


    <section className="process section-pad" id="process"><div className="shell process-layout"><div><div className="eyebrow">STRAIGHTFORWARD FROM DAY ONE</div><h2>Good work.<br/><span className="serif-green">Good process.</span></h2><p className="process-intro">No jargon, no mystery. Just a clear path from your idea to something real.</p><a className="button button-dark" href="#packages">Start with a package <span>↗</span></a></div><div className="steps"><div className="step"><span className="step-no">01</span><div><h3>Choose your starting point</h3><p>Pick a package that feels right. Not sure? The Quick Start gets the conversation going.</p></div><span className="step-icon">↗</span></div><div className="step"><span className="step-no">02</span><div><h3>Share a few details</h3><p>Tell us where to reach you. We’ll confirm what’s included and agree on the next steps.</p></div><span className="step-icon">✳</span></div><div className="step"><span className="step-no">03</span><div><h3>Pay securely, then we build</h3><p>Complete your card payment on Paystack’s secure checkout. Then we get to work.</p></div><span className="step-icon">⌘</span></div></div></div></section>

    <section className="closing"><div className="shell closing-inner"><div className="closing-spark">✳</div><div><div className="eyebrow">READY WHEN YOU ARE</div><h2>Your next good idea<br/>starts <span className="serif-green">right here.</span></h2></div><a className="button button-light" href="#packages">Browse packages <span>↗</span></a></div></section>
    <footer className="footer"><div className="shell footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark">a<span>.</span></span><span>AURA<span className="brand-light">TECH</span></span></a><p>Thoughtful software, built for what’s next.</p><a href="mailto:hello@auratech.co.ke">hello@auratech.co.ke ↗</a></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Aura Tech. All rights reserved.</span><span>Made with care in Kenya <b>✳</b></span><span>Secure payments powered by Paystack</span></div></footer>

    {selected && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget && !busy) setSelected(null); }}><section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title"><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close" disabled={busy}>×</button><div className="eyebrow"><span className="pulse"/> SECURE CHECKOUT</div><h2 id="checkout-title">You chose<br/><span className="serif-green">{selected.name}.</span></h2><p className="modal-description">{selected.description}</p><div className="modal-total"><span>Total to pay</span><b>{money(selected.price)}</b></div><form onSubmit={checkout}><label htmlFor="customer-name">Your name</label><input id="customer-name" required minLength={2} value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Amina Wanjiku" autoComplete="name"/><label htmlFor="customer-email">Email address</label><input id="customer-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email"/>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-dark checkout-button" type="submit" disabled={busy}>{busy ? 'Connecting to Paystack…' : <>Continue to secure payment <span>↗</span></>}</button><p className="modal-legal">You’ll complete payment on Paystack’s secure checkout. We don’t store your card details.</p></form></section></div>}
  </main>;
}
