import Link from 'next/link';
import PageHero from '@/components/PageHero';

const values = [
  { num: '01', title: 'Precision First',       body: 'Our digital twins reflect real-world behavior with scientific rigor and engineering discipline — accuracy is non-negotiable.' },
  { num: '02', title: 'AI at the Core',         body: 'Artificial intelligence is woven into every model, prediction, and optimization system we create — not an add-on, a foundation.' },
  { num: '03', title: 'Impact at Scale',        body: 'We build for industries that affect millions of lives, billions in value, and the long-term health of global infrastructure.' },
  { num: '04', title: 'Open Collaboration',     body: 'We grow through partnerships with governments, corporations, research institutions, and communities who share our vision.' },
  { num: '05', title: 'Continuous Innovation',  body: 'We push beyond existing limits of simulation — investing in research that creates the next generation of digital reality tools.' },
  { num: '06', title: 'Real-World Results',     body: 'Beautiful models mean nothing without outcomes. Every system we build is measured against the impact it delivers physically.' },
];

const goals = [
  { num: '01', title: 'Digitize Real-World Systems',  body: 'Create comprehensive virtual models of real industries to improve efficiency, safety, and performance at scale.' },
  { num: '02', title: 'Integrate AI + Simulation',    body: 'Use artificial intelligence to power predictions, automation, and intelligent decision-making within every digital twin we deploy.' },
  { num: '03', title: 'Transform Key Industries',     body: 'Help healthcare, oil and gas, cities, and education systems operate more intelligently, safely, and efficiently.' },
  { num: '04', title: 'Build Global Partnerships',    body: 'Collaborate with governments, companies, and research institutions to deploy real-world digital twin solutions globally.' },
  { num: '05', title: 'Innovate Future Technology',   body: 'Push into advanced simulation, AI-driven modeling, and real-time digital environments that define the next decade.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="// Our Story"
        title="We are NELITE."
        highlight="We build the future."
        subtitle="A digital reality company on a mission to bridge the physical and digital worlds — making every critical industry smarter, safer, and more efficient."
      />

      {/* Mission & Vision */}
      <section className="px-[6%] pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
          {[
            {
              title: 'Our Mission',
              body: 'To create intelligent digital replicas of real-world systems that empower industries to operate with greater efficiency, precision, safety, and foresight — through the integration of AI and simulation technology.',
              accent: '#00d4ff',
            },
            {
              title: 'Our Vision',
              body: 'To become a global leader in digital reality systems — building the digital layer of reality where every critical industry can be simulated, understood, and continuously improved through technology.',
              accent: '#6c3fff',
            },
          ].map((c) => (
            <div
              key={c.title}
              className="card-scan card-surface rounded-sm p-10 relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 right-0 h-[1px]"
                style={{ background: `linear-gradient(90deg, transparent, ${c.accent}, transparent)` }}
              />
              <h3 className="font-orbitron font-bold text-[1rem] tracking-wide text-n-white mb-4">
                {c.title}
              </h3>
              <p className="text-n-muted text-[0.97rem] leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>

        {/* Core values */}
        <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-4">
          // Core Values
        </p>
        <h2 className="font-orbitron text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold text-n-white mb-10">
          What we <span className="text-n-cyan">stand for</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((v) => (
            <div
              key={v.num}
              className="card-surface rounded-sm p-7 border-l-2 transition-all hover:border-l-n-cyan"
              style={{ borderLeftColor: 'rgba(0,212,255,0.2)' }}
            >
              <span className="font-mono text-[0.62rem] tracking-[0.2em] text-n-cyan block mb-3">
                {v.num}
              </span>
              <h4 className="font-orbitron font-bold text-[0.88rem] tracking-wide text-n-white mb-2">
                {v.title}
              </h4>
              <p className="text-[0.9rem] text-n-muted leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Goals */}
      <section className="px-[6%] pb-32 border-t border-n2 pt-20">
        <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-4">
          // Long-Term Objectives
        </p>
        <h2 className="font-orbitron text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold text-n-white mb-10">
          Five goals that <span className="text-n-cyan">define us</span>
        </h2>

        <div className="flex flex-col divide-y divide-[rgba(0,212,255,0.07)]">
          {goals.map((g) => (
            <div
              key={g.num}
              className="flex gap-8 items-start py-7 group hover:bg-[rgba(0,212,255,0.02)] transition-colors rounded-sm px-2"
            >
              <span className="font-mono text-[0.65rem] tracking-[0.2em] text-n-cyan min-w-[32px] pt-1 shrink-0">
                {g.num}
              </span>
              <div>
                <strong className="font-orbitron font-bold text-[0.92rem] tracking-wide text-n-white block mb-2">
                  {g.title}
                </strong>
                <span className="text-[0.92rem] text-n-muted leading-relaxed">{g.body}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex gap-4 flex-wrap">
          <Link href="/solutions" className="inline-flex items-center px-7 py-3 bg-n-cyan text-n-bg font-semibold text-[0.88rem] tracking-widest uppercase rounded-sm border border-n-cyan transition-all hover:bg-transparent hover:text-n-cyan">
            Our Solutions →
          </Link>
          <Link href="/partnerships" className="inline-flex items-center px-7 py-3 bg-transparent text-n-muted font-semibold text-[0.88rem] tracking-widest uppercase rounded-sm border border-n2 transition-all hover:text-n-white hover:border-n">
            Partner With Us
          </Link>
        </div>
      </section>
    </>
  );
}
