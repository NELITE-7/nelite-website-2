import Link from 'next/link';
import PageHero from '/components/PageHero';

const values = [
  { num: '01', title: 'Precision First',       body: 'Our digital twins reflect real-world behavior with scientific rigor and engineering discipline — accuracy is non-negotiable.' },
  { num: '02', title: 'AI at the Core',         body: 'Artificial intelligence powers every model, prediction, and optimization we build — not as an add-on, but as the foundation.' },
  { num: '03', title: 'Impact at Scale',        body: 'We build for industries that affect millions of lives, billions in value, and the long-term health of global infrastructure.' },
  { num: '04', title: 'Open Collaboration',     body: 'We grow through partnerships with governments, corporations, research institutions, and communities who share our vision.' },
  { num: '05', title: 'Continuous Innovation',  body: 'We push beyond existing limits of simulation — investing in research that creates the next generation of digital reality tools.' },
  { num: '06', title: 'Real-World Results',     body: 'Beautiful models mean nothing without outcomes. Every system we build is measured against the impact it delivers physically.' },
];

const goals = [
  { num: '01', title: 'Digitize Real-World Systems',  body: 'Create comprehensive virtual models of real industries to improve efficiency, safety, and performance at scale.' },
  { num: '02', title: 'Integrate AI + Simulation',    body: 'Use artificial intelligence to power predictions, automation, and intelligent decision-making within every digital twin we deploy.' },
  { num: '03', title: 'Transform Six Key Industries', body: 'Help healthcare, oil & gas, manufacturing, logistics, smart cities, and aviation operate more intelligently and efficiently.' },
  { num: '04', title: 'Build Global Partnerships',    body: 'Collaborate with governments, companies, and research institutions to deploy real-world digital twin solutions globally.' },
  { num: '05', title: 'Innovate Future Technology',   body: 'Push into advanced simulation, AI-driven modeling, and real-time digital environments that define the next decade.' },
];

const founders = [
  {
    name: 'Noragbon Nelson',
    role: 'Founder & CEO',
    bio: 'Engineer, technologist, and systems thinker with a background in petroleum engineering and a vision for what happens when the physical world gets a digital counterpart. Nelson founded NELITE Global to bridge the gap between industrial operations and intelligent technology — believing that every critical industry deserves a smarter, digital version of itself.',
    initial: 'N',
    accent: '#00d4ff',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="// Our Story"
        title="We are NELITE Global."
        highlight="We build the future."
        subtitle="A digital twin and simulation company on a mission to give every major industry a smarter, AI-powered version of itself — making operations more efficient, safer, and better understood."
      />

      {/* What We Are — plain language */}
      <section className="px-[6%] pb-20">
        <div className="bg-white rounded-sm p-10 mb-16 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-n-cyan" />
          <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-4">
            // In Plain Terms
          </p>
          <h2 className="font-orbitron text-[clamp(1.4rem,3vw,2rem)] font-bold text-n-bg mb-6">
            What does NELITE Global actually do?
          </h2>
          <p className="text-gray-700 text-[1rem] leading-relaxed max-w-3xl mb-4">
            We build software systems that create virtual, real-time replicas of physical industries. Think of it as building a &ldquo;digital twin&rdquo; — an exact copy of your hospital, oil field, factory, or city that exists in a computer.
          </p>
          <p className="text-gray-600 text-[0.95rem] leading-relaxed max-w-3xl mb-4">
            With that digital twin, you can run experiments, test decisions, simulate disasters, predict failures, and find improvements — all without touching the real thing. When you find the best answer, you apply it to the real world with confidence.
          </p>
          <p className="text-gray-600 text-[0.95rem] leading-relaxed max-w-3xl">
            We pair these twins with AI models that learn from the data they collect, making predictions smarter over time. And we deliver everything through clean web dashboards and mobile apps that are actually intuitive to use.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
          {[
            {
              title: 'Our Mission',
              body: 'To create intelligent digital replicas of real-world systems that help industries operate with greater precision, safety, and efficiency — through the combination of AI, simulation, and real-time data.',
              accent: '#00d4ff',
            },
            {
              title: 'Our Vision',
              body: 'To become a global leader in digital twin and simulation technology — giving every major industry a smarter digital version of itself that can be continuously understood and improved.',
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

      {/* ── Founder Section ── */}
      <section className="px-[6%] pb-24 bg-white">
        <div className="pt-16 pb-4">
          <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-4">
            // Leadership
          </p>
          <h2 className="font-orbitron text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold text-n-bg mb-12">
            Meet the <span style={{ color: '#00d4ff' }}>Founder</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {founders.map((f) => (
              <div key={f.name} className="flex gap-8 items-start">
                {/* Avatar */}
                <div
                  className="flex-shrink-0 w-24 h-24 rounded-sm flex items-center justify-center font-orbitron font-black text-3xl text-white"
                  style={{ background: `linear-gradient(135deg, ${f.accent}22, ${f.accent}44)`, border: `2px solid ${f.accent}66` }}
                >
                  <span style={{ color: f.accent }}>{f.initial}</span>
                </div>
                <div>
                  <h3 className="font-orbitron font-bold text-xl text-n-bg mb-1">{f.name}</h3>
                  <p className="font-mono text-[0.68rem] tracking-[0.2em] uppercase mb-4" style={{ color: f.accent }}>{f.role}</p>
                  <p className="text-gray-600 text-[0.95rem] leading-relaxed">{f.bio}</p>
                </div>
              </div>
            ))}

            {/* Founding story */}
            <div className="border-l-2 border-n-cyan/30 pl-8">
              <p className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-n-cyan mb-4">// The Origin</p>
              <p className="text-gray-700 text-[0.95rem] leading-relaxed mb-4">
                NELITE Global was born from a simple but powerful observation: the world&apos;s most important industries — healthcare, energy, manufacturing, cities — are still making billion-dollar decisions based on incomplete information.
              </p>
              <p className="text-gray-600 text-[0.92rem] leading-relaxed mb-4">
                The founder believed that technology had reached a point where we could fix this. With AI, real-time data, and simulation modeling, it was now possible to give any organization a live digital copy of its own operations.
              </p>
              <p className="text-gray-600 text-[0.92rem] leading-relaxed">
                NELITE Global was built to make that possible — across six industries, on a global scale.
              </p>
            </div>
          </div>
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