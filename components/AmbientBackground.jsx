'use client';

/**
 * AmbientBackground
 * ─────────────────
 * Pure CSS animated mesh gradient background.
 * Uses blurred radial-gradient "orbs" at very low opacity
 * that slowly drift and breathe — giving the site a living,
 * intelligent quality without distracting from content.
 *
 * Technique: filter:blur() on absolutely-positioned
 * gradient divs. No canvas, no JS animation loop.
 * Extremely performant (GPU-composited).
 */
export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{ background: 'linear-gradient(160deg,#040e20 0%,#050c1a 45%,#030912 100%)' }}
    >

      {/* ── Orb 1: Cyan — top-left anchor, slow drift ── */}
      <div
        className="ambient-orb"
        style={{
          width: '70vw',
          height: '70vw',
          maxWidth: 900,
          maxHeight: 900,
          top: '-15%',
          left: '-15%',
          background: 'radial-gradient(circle at center, rgba(0,212,255,0.22) 0%, transparent 65%)',
          filter: 'blur(72px)',
          animation: 'orbDrift1 28s ease-in-out infinite alternate',
        }}
      />

      {/* ── Orb 2: Electric Blue — top-right ── */}
      <div
        className="ambient-orb"
        style={{
          width: '55vw',
          height: '55vw',
          maxWidth: 750,
          maxHeight: 750,
          top: '-10%',
          right: '-10%',
          background: 'radial-gradient(circle at center, rgba(29,105,255,0.18) 0%, transparent 65%)',
          filter: 'blur(88px)',
          animation: 'orbDrift2 34s ease-in-out infinite alternate',
        }}
      />

      {/* ── Orb 3: Soft Purple — bottom-left ── */}
      <div
        className="ambient-orb"
        style={{
          width: '60vw',
          height: '60vw',
          maxWidth: 800,
          maxHeight: 800,
          bottom: '-20%',
          left: '-10%',
          background: 'radial-gradient(circle at center, rgba(88,28,220,0.16) 0%, transparent 65%)',
          filter: 'blur(100px)',
          animation: 'orbDrift3 40s ease-in-out infinite alternate',
        }}
      />

      {/* ── Orb 4: Teal — center-right mid ── */}
      <div
        className="ambient-orb"
        style={{
          width: '50vw',
          height: '50vw',
          maxWidth: 680,
          maxHeight: 680,
          top: '35%',
          right: '-8%',
          background: 'radial-gradient(circle at center, rgba(0,180,200,0.14) 0%, transparent 65%)',
          filter: 'blur(80px)',
          animation: 'orbDrift4 32s ease-in-out infinite alternate',
        }}
      />

      {/* ── Orb 5: Deep Indigo — center breathe ── */}
      <div
        className="ambient-orb"
        style={{
          width: '80vw',
          height: '80vw',
          maxWidth: 1100,
          maxHeight: 1100,
          top: '20%',
          left: '10%',
          background: 'radial-gradient(circle at center, rgba(45,60,180,0.10) 0%, transparent 60%)',
          filter: 'blur(120px)',
          animation: 'orbBreath 22s ease-in-out infinite alternate',
        }}
      />

      {/* ── Orb 6: Accent cyan — bottom-right ── */}
      <div
        className="ambient-orb"
        style={{
          width: '40vw',
          height: '40vw',
          maxWidth: 550,
          maxHeight: 550,
          bottom: '-8%',
          right: '5%',
          background: 'radial-gradient(circle at center, rgba(0,212,255,0.12) 0%, transparent 65%)',
          filter: 'blur(70px)',
          animation: 'orbDrift5 38s ease-in-out infinite alternate',
        }}
      />

      {/* ── Noise grain for depth ── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          opacity: 0.6,
        }}
      />

      {/* ── Vignette (soft edge darkening) ── */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(3,9,18,0.55) 100%)',
        }}
      />

    </div>
  );
}
