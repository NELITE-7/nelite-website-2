import Link from 'next/link';

const cols = [
  {
    title: 'Solutions',
    links: [
      { label: 'Healthcare Twins',   href: '/solutions' },
      { label: 'Oil & Gas Twins',    href: '/solutions' },
      { label: 'Manufacturing',      href: '/solutions' },
      { label: 'Logistics Twins',    href: '/solutions' },
      { label: 'Smart City Twins',   href: '/solutions' },
      { label: 'Aviation Twins',     href: '/solutions' },
    ],
  },
  {
    title: 'Products',
    links: [
      { label: 'NELITE HMS',         href: '/products' },
      { label: 'NELITE ReservoirX',  href: '/products' },
      { label: 'NELITE ManuSim',     href: '/products' },
      { label: 'NELITE LogixOS',     href: '/products' },
      { label: 'NELITE CityOS',      href: '/products' },
      { label: 'NELITE AviaSim',     href: '/products' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About',              href: '/about' },
      { label: 'Innovation',         href: '/innovation' },
      { label: 'Blog',               href: '/blog' },
      { label: 'Careers',            href: '/careers' },
      { label: 'Partnerships',       href: '/partnerships' },
      { label: 'Contact',            href: '/contact' },
      { label: 'Legal',              href: '/legal' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-n mt-20">
      <div className="px-[6%] pt-16 pb-10">
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="font-orbitron text-xl font-black tracking-widest text-n-cyan text-glow-cyan">
                NELITE
              </div>
              <span className="font-mono text-[0.6rem] tracking-[0.3em] text-n-muted uppercase border border-n-cyan/30 px-1.5 py-0.5 rounded-sm">
                Global
              </span>
            </div>
            <p className="text-n-muted text-sm leading-relaxed max-w-[260px] mb-6">
              We design, build, and deploy intelligent digital twin systems and simulation platforms that help industries operate smarter, safer, and more efficiently.
            </p>
            <div className="flex gap-3 flex-wrap">
              {['LinkedIn', 'Twitter/X', 'GitHub', 'YouTube'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="px-3 py-1 border border-n font-mono text-[0.62rem] tracking-wider text-n-dim hover:text-n-muted hover:border-n2 transition-colors rounded-sm"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Nav cols */}
          {cols.map((col) => (
            <div key={col.title}>
              <div className="font-mono text-[0.62rem] tracking-[0.22em] uppercase text-n-dim mb-5">
                {col.title}
              </div>
              <ul className="flex flex-col gap-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[0.9rem] text-n-muted hover:text-n-cyan transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-n2">
          <p className="font-mono text-[0.62rem] tracking-wider text-n-dim">
            © {new Date().getFullYear()} NELITE Global. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-n-green animate-pulse shadow-[0_0_8px_rgba(0,255,136,0.6)]" />
            <span className="font-mono text-[0.62rem] tracking-wider text-n-dim">Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}