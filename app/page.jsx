import Link from 'next/link';

const sectors = [
  {
    num: '01', icon: '🏥', name: 'Healthcare',
    accent: '#00d4ff',
    desc: 'Virtual hospital systems, patient simulation models, and AI healthcare optimization that improve outcomes and operational efficiency.',
    tags: ['Patient Simulation', 'Hospital Systems', 'Disease Modeling'],
    tagClass: 'tag-cyan',
  },
  {
    num: '02', icon: '🛢️', name: 'Oil & Gas',
    accent: '#00ff88',
    desc: 'Reservoir simulation, drilling optimization, and infrastructure monitoring that maximize production while minimizing risk and downtime.',
    tags: ['Reservoir Modeling', 'Production Opt.', 'Safety Systems'],
    tagClass: 'tag-green',
  },
  {
    num: '03', icon: '🏙️', name: 'City Infrastructure',
    accent: '#6c3fff',
    desc: 'Urban digital twins for traffic, energy, and planning — real-time intelligence across every system that keeps a city running.',
    tags: ['Smart Cities', 'Traffic Systems', 'Energy Modeling'],
    tagClass: 'tag-violet',
  },
  {
    num: '04', icon: '🎓', name: 'Education',
    accent: '#1d69ff',
    desc: 'Adaptive learning environments and student performance simulation that transform how institutions teach, assess, and scale education.',
    tags: ['Adaptive Learning', 'Performance AI', 'Virtual Labs'],
    tagClass: 'tag-cyan',
  },
];

const stats = [
  { num: '4',       label: 'Industries Served' },
  { num: '100%',    label: 'AI-Integrated' },
  { num: 'Real-Time', label: 'Digital Twins' },
  { num: 'Global',  label: 'Vision & Scale' },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-[calc(100vh-72px)] flex items-center px-[6%] py-24 overflow-hidden">
        {/* Subtle hero surface gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 20% 50%, rgba(0,212,255,0.05) 0%, transparent 65%)',
          }}
        />

        <div className="relative z-10 max-w-3xl">
          {/* Eyebrow */}
          <p className="anim-fadeup font-mono text-[0.72rem] tracking-[0.3em] uppercase text-n-green mb-8">
            // Next-Gen Digital Infrastructure
          </p>

          {/* Headline */}
          <h1 className="anim-fadeup anim-delay-2 font-orbitron font-black leading-[1.06] mb-8">
            <span className="block text-[clamp(2.6rem,6.5vw,5.2rem)] text-n-white">
              Building the
            </span>
            <span
              className="block text-[clamp(2.6rem,6.5vw,5.2rem)] text-glow-cyan"
              style={{ color: '#00d4ff' }}
            >
              Digital Layer
            </span>
            <span className="block text-[clamp(1.4rem,3.2vw,2.4rem)] text-n-muted font-normal tracking-wide mt-2">
              of Reality
            </span>
          </h1>

          {/* Description */}
          <p className="anim-fadeup anim-delay-3 text-[1.1rem] text-n-muted leading-relaxed max-w-[560px] mb-12">
            NELITE develops AI-powered digital twin systems that replicate,
            simulate, and optimize real-world industries — from hospitals and
            oil fields to smart cities and classrooms.
          </p>

          {/* Actions */}
          <div className="anim-fadeup anim-delay-4 flex flex-wrap gap-4">
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 px-7 py-3 bg-n-cyan text-n-bg font-rajdhani font-semibold text-[0.9rem] tracking-widest uppercase rounded-sm transition-all hover:bg-transparent hover:text-n-cyan border border-n-cyan"
            >
              Explore Solutions →
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-7 py-3 bg-transparent text-n-muted font-rajdhani font-semibold text-[0.9rem] tracking-widest uppercase rounded-sm border border-n2 transition-all hover:text-n-white hover:border-n"
            >
              Our Story
            </Link>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="scroll-hint absolute bottom-8 left-1/2 flex flex-col items-center gap-2">
          <span className="font-mono text-[0.6rem] tracking-[0.22em] text-n-dim">scroll</span>
          <span className="w-px h-10 bg-gradient-to-b from-n-dim to-transparent block" />
        </div>
      </section>

      {/* ── Stats row ── */}
      <div className="px-[6%] mb-28">
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-n rounded-sm overflow-hidden">
          {stats.map((s, i) => (
            <div
              key={i}
              className={`card-surface px-6 py-8 text-center ${i < stats.length - 1 ? 'border-r border-n' : ''}`}
            >
              <span className="block font-orbitron text-[2rem] font-bold text-n-cyan mb-2">
                {s.num}
              </span>
              <span className="font-mono text-[0.65rem] tracking-[0.18em] uppercase text-n-muted">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Sectors ── */}
      <section className="px-[6%] mb-28">
        <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-4">
          // What We Build
        </p>
        <h2 className="font-orbitron text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-tight mb-14">
          Digital twins for every{' '}
          <span className="text-n-cyan text-glow-cyan">critical industry</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[rgba(0,212,255,0.08)] rounded-sm overflow-hidden">
          {sectors.map((s) => (
            <div
              key={s.num}
              className="accent-bottom card-scan bg-n-bg2 p-10 relative overflow-hidden group transition-colors hover:bg-n-bg3"
              style={{ '--accent': s.accent }}
            >
              {/* Corner number */}
              <span className="font-mono text-[0.62rem] tracking-[0.2em] text-n-dim block mb-5">
                {s.num} — {s.name}
              </span>

              <span className="text-[2.6rem] block mb-5">{s.icon}</span>

              <h3 className="font-orbitron font-bold text-[1.05rem] tracking-wide text-n-white mb-3">
                {s.name} Digital Twins
              </h3>
              <p className="text-[0.95rem] text-n-muted leading-relaxed mb-5">
                {s.desc}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {s.tags.map((t) => (
                  <span key={t} className={`tag-base ${s.tagClass}`}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Vision strip ── */}
      <section className="px-[6%] mb-28">
        <div
          className="rounded-sm border border-n px-10 py-16 text-center relative overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, rgba(0,212,255,0.04) 0%, rgba(108,63,255,0.05) 50%, rgba(29,105,255,0.04) 100%)',
          }}
        >
          {/* Subtle glow behind text */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 60% 80% at center, rgba(0,212,255,0.05) 0%, transparent 70%)',
            }}
          />
          <p className="relative font-orbitron text-[clamp(1.15rem,2.6vw,1.85rem)] font-semibold leading-relaxed text-n-white max-w-3xl mx-auto mb-5">
            "To build the{' '}
            <span className="text-n-cyan text-glow-cyan">digital layer of reality</span>{' '}
            — where every major system in the world can be simulated, understood,
            and improved through technology."
          </p>
          <span className="relative font-mono text-[0.65rem] tracking-[0.25em] uppercase text-n-dim">
            // NELITE Vision Statement
          </span>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="px-[6%] pb-32 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 border-t border-n2 pt-20">
        <div className="max-w-xl">
          <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-4">
            // Ready to Transform?
          </p>
          <h2 className="font-orbitron text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold leading-tight mb-4">
            Let&apos;s build your{' '}
            <span className="text-n-cyan">digital twin</span>
          </h2>
          <p className="text-n-muted text-[1rem] leading-relaxed">
            Partner with NELITE to deploy intelligent virtual systems that make
            your operations smarter, safer, and more efficient.
          </p>
        </div>
        <div className="flex flex-col gap-3 min-w-[220px]">
          <Link
            href="/contact"
            className="text-center px-7 py-3 bg-n-cyan text-n-bg font-semibold text-[0.88rem] tracking-widest uppercase rounded-sm border border-n-cyan transition-all hover:bg-transparent hover:text-n-cyan"
          >
            Start a Conversation →
          </Link>
          <Link
            href="/partnerships"
            className="text-center px-7 py-3 bg-transparent text-n-cyan font-semibold text-[0.88rem] tracking-widest uppercase rounded-sm border border-n-cyan transition-all hover:bg-n-cyan hover:text-n-bg"
          >
            Explore Partnerships
          </Link>
        </div>
      </section>
    </>
  );
}
