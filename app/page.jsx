import Link from 'next/link';

const sectors = [
  {
    num: '01', icon: '🏥', name: 'Healthcare',
    accent: '#00d4ff',
    desc: 'We build virtual replicas of hospital systems and patient pathways so healthcare providers can predict outcomes, plan capacity, and improve care — before making a single real-world change.',
    tags: ['Patient Simulation', 'Hospital Systems', 'Disease Modeling'],
    tagClass: 'tag-cyan',
  },
  {
    num: '02', icon: '🛢️', name: 'Oil & Gas / Energy',
    accent: '#00ff88',
    desc: 'Our reservoir and production twin systems give energy companies a real-time digital mirror of their entire field — from wellhead to pipeline — helping maximize output and minimize downtime.',
    tags: ['Reservoir Modeling', 'Production Opt.', 'Safety Systems'],
    tagClass: 'tag-green',
  },
  {
    num: '03', icon: '⚙️', name: 'Manufacturing',
    accent: '#f59e0b',
    desc: 'We digitize factory floors and production lines so manufacturers can test changes, detect failures early, and optimize throughput — without ever stopping the physical line.',
    tags: ['Factory Simulation', 'Predictive Maint.', 'Line Optimization'],
    tagClass: 'tag-amber',
  },
  {
    num: '04', icon: '🚚', name: 'Logistics',
    accent: '#1d69ff',
    desc: 'Logistics companies use our systems to simulate entire supply chains — routing, warehouse flow, and delivery networks — turning complex operations into predictable, data-driven machines.',
    tags: ['Supply Chain AI', 'Route Optimization', 'Warehouse Sim'],
    tagClass: 'tag-cyan',
  },
  {
    num: '05', icon: '🏙️', name: 'Smart Cities',
    accent: '#6c3fff',
    desc: 'City administrators get a living virtual replica of their entire city — roads, power grids, water systems — and can test policy decisions digitally before rolling them out in the real world.',
    tags: ['Traffic AI', 'Energy Grid', 'Urban Planning'],
    tagClass: 'tag-violet',
  },
  {
    num: '06', icon: '✈️', name: 'Aviation',
    accent: '#e11d48',
    desc: 'Aviation operators leverage our simulation systems for flight operations modeling, air traffic planning, and maintenance scheduling — keeping fleets safer and more efficient at every stage.',
    tags: ['Flight Simulation', 'Air Traffic Mgmt', 'Fleet Maintenance'],
    tagClass: 'tag-red',
  },
];

const stats = [
  { num: '6',        label: 'Industries Served' },
  { num: '100%',     label: 'AI-Integrated' },
  { num: 'Real-Time', label: 'Digital Twins' },
  { num: 'Global',   label: 'Vision & Scale' },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-[calc(100vh-72px)] flex items-center px-[6%] py-24 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 20% 50%, rgba(0,212,255,0.06) 0%, transparent 65%)',
          }}
        />

        <div className="relative z-10 max-w-3xl">
          <p className="anim-fadeup font-mono text-[0.72rem] tracking-[0.3em] uppercase text-n-green mb-8">
            // Next-Gen Digital Infrastructure
          </p>

          <h1 className="anim-fadeup anim-delay-2 font-orbitron font-black leading-[1.06] mb-8">
            <span className="block text-[clamp(2.6rem,6.5vw,5.2rem)] text-n-white">
              We Build the
            </span>
            <span
              className="block text-[clamp(2.6rem,6.5vw,5.2rem)] text-glow-cyan"
              style={{ color: '#00d4ff' }}
            >
              Digital Twin
            </span>
            <span className="block text-[clamp(1.4rem,3.2vw,2.4rem)] text-n-muted font-normal tracking-wide mt-2">
              of Your Industry
            </span>
          </h1>

          <p className="anim-fadeup anim-delay-3 text-[1.1rem] text-n-muted leading-relaxed max-w-[580px] mb-12">
            NELITE Global designs AI-powered digital twin systems and simulation platforms
            that create intelligent virtual replicas of real-world industries.
            From hospital networks to oil fields, factory floors to city grids —
            we help organizations understand, test, and improve their operations
            through technology, before changes ever touch the real world.
          </p>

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

      {/* ── What We Do (plain language) ── */}
      <section className="px-[6%] mb-28">
        <div className="bg-white rounded-sm overflow-hidden px-10 py-14 relative">
          <div className="absolute top-0 left-0 w-1 h-full bg-n-cyan" />
          <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-4">
            // What NELITE Global Does
          </p>
          <h2 className="font-orbitron text-[clamp(1.5rem,3vw,2.2rem)] font-bold leading-tight mb-6 text-n-bg">
            Simply put — we make digital copies of real things.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="w-10 h-10 rounded-sm bg-n-cyan/10 border border-n-cyan/30 flex items-center justify-center mb-4 text-xl">🔁</div>
              <h3 className="font-orbitron font-bold text-sm tracking-wide text-n-bg mb-2">Digital Twins</h3>
              <p className="text-[0.9rem] text-gray-600 leading-relaxed">We create exact virtual replicas of physical systems — a hospital, an oil field, a factory — that update in real-time alongside the real thing.</p>
            </div>
            <div>
              <div className="w-10 h-10 rounded-sm bg-n-cyan/10 border border-n-cyan/30 flex items-center justify-center mb-4 text-xl">🧪</div>
              <h3 className="font-orbitron font-bold text-sm tracking-wide text-n-bg mb-2">Simulation Systems</h3>
              <p className="text-[0.9rem] text-gray-600 leading-relaxed">We build environments where you can test decisions, run scenarios, and see outcomes — without any risk to your actual operations.</p>
            </div>
            <div>
              <div className="w-10 h-10 rounded-sm bg-n-cyan/10 border border-n-cyan/30 flex items-center justify-center mb-4 text-xl">📱</div>
              <h3 className="font-orbitron font-bold text-sm tracking-wide text-n-bg mb-2">Web & Mobile Solutions</h3>
              <p className="text-[0.9rem] text-gray-600 leading-relaxed">We deliver these powerful systems through intuitive web dashboards and mobile apps that your team can actually use every day.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Sectors ── */}
      <section className="px-[6%] mb-28">
        <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-4">
          // Industries We Serve
        </p>
        <h2 className="font-orbitron text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-tight mb-14">
          Six industries.{' '}
          <span className="text-n-cyan text-glow-cyan">One platform mindset.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[rgba(0,212,255,0.08)] rounded-sm overflow-hidden">
          {sectors.map((s) => (
            <div
              key={s.num}
              className="accent-bottom card-scan bg-n-bg2 p-10 relative overflow-hidden group transition-colors hover:bg-n-bg3"
              style={{ '--accent': s.accent }}
            >
              <span className="font-mono text-[0.62rem] tracking-[0.2em] text-n-dim block mb-5">
                {s.num}
              </span>

              <span className="text-[2.4rem] block mb-5">{s.icon}</span>

              <h3 className="font-orbitron font-bold text-[1rem] tracking-wide text-n-white mb-3" style={{ color: s.accent }}>
                {s.name}
              </h3>
              <p className="text-[0.92rem] text-n-muted leading-relaxed mb-5">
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
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 60% 80% at center, rgba(0,212,255,0.05) 0%, transparent 70%)',
            }}
          />
          <p className="relative font-orbitron text-[clamp(1.15rem,2.6vw,1.85rem)] font-semibold leading-relaxed text-n-white max-w-3xl mx-auto mb-5">
            &ldquo;To give every major industry in the world a{' '}
            <span className="text-n-cyan text-glow-cyan">smarter digital version of itself</span>{' '}
            — one that can be tested, understood, and continuously improved through AI and simulation.&rdquo;
          </p>
          <span className="relative font-mono text-[0.65rem] tracking-[0.25em] uppercase text-n-dim">
            // NELITE Global — Vision Statement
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
            Partner with NELITE Global to deploy intelligent simulation systems that make
            your operations smarter, safer, and more efficient — at any scale.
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