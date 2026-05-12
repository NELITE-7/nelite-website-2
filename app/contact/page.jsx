'use client';
import { useState } from 'react';
import Link from 'next/link';

const infoBlocks = [
  { label: 'Headquarters',  content: 'Lagos, Nigeria\nWest Africa' },
  { label: 'Email',         content: 'hello@nelite.io\npartnerships@nelite.io\npress@nelite.io' },
  { label: 'Response Time', content: 'We respond to all enquiries within 48 business hours. Partnership and enterprise discussions are prioritized for expedited response.' },
];

export default function ContactPage() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', org: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) setStatus('success');
      else setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="px-[6%] py-16 pb-32">
      {/* Header */}
      <div className="max-w-3xl mb-14">
        <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-4">
          // Contact Us
        </p>
        <h1 className="font-orbitron font-black text-[clamp(2rem,5vw,3.4rem)] leading-tight text-n-white mb-4">
          Let&apos;s start a{' '}
          <span className="text-n-cyan text-glow-cyan">conversation</span>
        </h1>
        <div className="divider-cyan" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-16">
        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-n-muted">
                First Name
              </label>
              <input
                name="firstName" type="text" required placeholder="Amara"
                value={form.firstName} onChange={handleChange}
                className="input-base"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-n-muted">
                Last Name
              </label>
              <input
                name="lastName" type="text" required placeholder="Okafor"
                value={form.lastName} onChange={handleChange}
                className="input-base"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-n-muted">
              Email Address
            </label>
            <input
              name="email" type="email" required placeholder="amara@company.com"
              value={form.email} onChange={handleChange}
              className="input-base"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-n-muted">
              Organization
            </label>
            <input
              name="org" type="text" placeholder="Your company or institution"
              value={form.org} onChange={handleChange}
              className="input-base"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-n-muted">
              Subject
            </label>
            <select
              name="subject"
              value={form.subject} onChange={handleChange}
              className="input-base"
              style={{ appearance: 'none' }}
            >
              <option value="">Select a topic...</option>
              {[
                'Partnership Enquiry','Product Demo Request','Healthcare Solution (HMS)',
                'Oil & Gas Solution (ReservoirX)','Smart City Solution (CityOS)',
                'Education Solution (EduSim)','Investment / Funding','Media / Press',
                'Career / Internship','General Enquiry',
              ].map((o) => (
                <option key={o} value={o} style={{ background: '#040e20' }}>{o}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-n-muted">
              Message
            </label>
            <textarea
              name="message" rows={5}
              placeholder="Tell us about your project, challenge, or idea..."
              value={form.message} onChange={handleChange}
              className="input-base resize-y"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="self-start px-8 py-3 bg-n-cyan text-n-bg font-semibold text-[0.88rem] tracking-widest uppercase rounded-sm border border-n-cyan transition-all hover:bg-transparent hover:text-n-cyan disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'sending' ? 'Sending...' : 'Send Message →'}
          </button>

          {status === 'success' && (
            <div className="p-4 rounded-sm border border-[rgba(0,255,136,0.3)] bg-[rgba(0,255,136,0.08)] text-n-green font-mono text-[0.75rem] tracking-wider">
              ✓ Message received — we&apos;ll respond within 48 hours.
            </div>
          )}
          {status === 'error' && (
            <div className="p-4 rounded-sm border border-[rgba(255,80,80,0.3)] bg-[rgba(255,80,80,0.08)] text-[#ff8080] font-mono text-[0.75rem] tracking-wider">
              Something went wrong. Please email us directly at hello@nelite.io
            </div>
          )}
        </form>

        {/* Info panel */}
        <div className="flex flex-col gap-8">
          {infoBlocks.map((b) => (
            <div key={b.label}>
              <p className="font-mono text-[0.62rem] tracking-[0.22em] uppercase text-n-cyan mb-2">
                {b.label}
              </p>
              <p className="text-[0.95rem] text-n-muted leading-relaxed whitespace-pre-line">
                {b.content}
              </p>
            </div>
          ))}

          {/* Social links */}
          <div>
            <p className="font-mono text-[0.62rem] tracking-[0.22em] uppercase text-n-cyan mb-3">
              Connect With Us
            </p>
            <div className="flex flex-wrap gap-2">
              {['LinkedIn', 'Twitter/X', 'GitHub', 'YouTube'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="px-4 py-2 border border-n font-mono text-[0.65rem] tracking-[0.12em] text-n-muted rounded-sm hover:border-n-cyan hover:text-n-cyan transition-all"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="card-surface rounded-sm p-6">
            <p className="font-mono text-[0.62rem] tracking-[0.22em] uppercase text-n-dim mb-4">
              Quick Access
            </p>
            <div className="flex flex-col gap-2">
              {[
                { label: 'View Our Solutions',        href: '/solutions' },
                { label: 'Explore Our Products',      href: '/products' },
                { label: 'Partnership Opportunities', href: '/partnerships' },
                { label: 'Open Positions',            href: '/careers' },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-[0.9rem] text-n-muted hover:text-n-cyan transition-colors"
                >
                  → {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
