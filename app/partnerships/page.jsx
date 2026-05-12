import Link from 'next/link';
import PageHero from '@/components/PageHero';

const types = [
  {
    icon: '🏛️', name: 'Government & Public Sector', accent: '#00d4ff',
    body: 'We partner with city governments, national agencies, and public institutions to deploy digital twin systems that improve public services — from transportation to healthcare infrastructure.',
  },
  {
    icon: '🏢', name: 'Corporate & Enterprise', accent: '#1d69ff',
    body: 'Technology companies, energy firms, hospital groups, and industrial enterprises partner with NELITE to integrate digital twin capabilities into their existing operations and product portfolios.',
  },
  {
    icon: '🔬', name: 'Research & Academic', accent: '#6c3fff',
    body: 'We collaborate with universities, research institutes, and think tanks on joint R&D initiatives — advancing simulation science while solving real industry problems alongside world-class researchers.',
  },
];

const networkLogos = [
  'Energy Partner', 'Health Ministry', 'Tech University', 'City Council', 'AI Research Lab',
  'Development Bank', 'Hospital Group', 'Research Institute', 'Urban Agency', 'Cloud Provider',
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        label="// Partnerships"
        title="Building the future"
        highlight="together"
        subtitle="NELITE grows through deep, strategic partnerships with organizations that share our vision for a world where every major system is digitally understood and optimized."
      />

      {/* Partnership types */}
      <section className="px-[6%] pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {types.map((t) => (
            <div
              key={t.name}
              className="card-scan card-surface rounded-sm p-9 text-center relative overflow-hidden"
              style={{ borderColor: `${t.accent}20` }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${t.accent}80, transparent)` }}
              />
              <span className="text-[2.8rem] block mb-5">{t.icon}</span>
              <h3
                className="font-orbitron font-bold text-[0.92rem] tracking-wide mb-4"
                style={{ color: t.accent }}
              >
                {t.name}
              </h3>
              <p className="text-[0.9rem] text-n-muted leading-relaxed mb-6">{t.body}</p>
              <Link
                href="/contact"
                className="inline-flex items-center px-5 py-2 border text-[0.8rem] font-mono tracking-widest uppercase rounded-sm transition-all"
                style={{ borderColor: `${t.accent}50`, color: t.accent }}
              >
                Enquire →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Partner network */}
      <section className="px-[6%] pb-24 border-t border-n2 pt-16">
        <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-4">
          // Partnership Ecosystem
        </p>
        <h2 className="font-orbitron text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold text-n-white mb-10">
          Our growing <span className="text-n-cyan">network</span>
        </h2>
        <div
          className="grid grid-cols-2 md:grid-cols-5 gap-px rounded-sm overflow-hidden"
          style={{ background: 'rgba(0,212,255,0.06)' }}
        >
          {networkLogos.map((l) => (
            <div
              key={l}
              className="bg-n-bg2 flex items-center justify-center py-8 px-4 font-mono text-[0.65rem] tracking-widest text-n-dim hover:text-n-muted transition-colors text-center"
            >
              {l}
            </div>
          ))}
        </div>
        <p className="mt-3 font-mono text-[0.6rem] tracking-[0.12em] text-n-dim">
          // Partner logos displayed upon agreement execution
        </p>
      </section>

      {/* CTA */}
      <section className="px-[6%] pb-32 text-center border-t border-n2 pt-20">
        <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-4">
          // Become a Partner
        </p>
        <h2 className="font-orbitron text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold text-n-white mb-4">
          Let&apos;s build something <span className="text-n-cyan">that matters</span>
        </h2>
        <p className="text-n-muted text-[1rem] leading-relaxed max-w-xl mx-auto mb-10">
          Whether you&apos;re a government looking to modernize city infrastructure, a company seeking to
          digitize operations, or a research institution exploring the frontier — NELITE has a
          partnership model for you.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center px-8 py-3 bg-n-cyan text-n-bg font-semibold text-[0.9rem] tracking-widest uppercase rounded-sm border border-n-cyan transition-all hover:bg-transparent hover:text-n-cyan"
        >
          Start the Conversation →
        </Link>
      </section>
    </>
  );
}
