/**
 * PageHero
 * Reusable inner-page hero section.
 * Accepts label, title (with optional highlight), subtitle.
 */
export default function PageHero({ label, title, highlight, subtitle, children }) {
  return (
    <section className="relative px-[6%] pt-16 pb-14 overflow-hidden">
      {/* Subtle surface gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 15% 60%, rgba(0,212,255,0.04) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-3xl">
        {label && (
          <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-5">
            {label}
          </p>
        )}

        <h1 className="font-orbitron font-black text-[clamp(2rem,5vw,3.6rem)] leading-[1.1] text-n-white mb-6">
          {title}{' '}
          {highlight && (
            <span className="text-n-cyan text-glow-cyan">{highlight}</span>
          )}
        </h1>

        {subtitle && (
          <p className="text-[1.05rem] text-n-muted leading-relaxed max-w-[560px]">
            {subtitle}
          </p>
        )}

        {children}
      </div>
    </section>
  );
}
