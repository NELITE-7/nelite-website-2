import PageHero from '@/components/PageHero';

const pillars = [
  { num: '01', title: 'AI-Driven Simulation',      body: 'Machine learning models embedded directly into simulation engines — digital twins that learn, adapt, and improve predictions in real time as data flows from the physical world.' },
  { num: '02', title: 'Real-Time Data Sync',        body: 'Continuous synchronization between physical assets and their digital counterparts — every twin reflects the current state of the real world with minimal latency.' },
  { num: '03', title: 'Predictive Intelligence',    body: "NELITE twins simulate the future, not just the present. Advanced forecasting projects performance, failure, and optimization opportunities days or months ahead." },
  { num: '04', title: 'Multi-Physics Modeling',     body: 'Systems spanning multiple physical domains — fluid dynamics, thermodynamics, structural mechanics, and human behavior — modeled simultaneously in a unified simulation environment.' },
  { num: '05', title: 'Autonomous Optimization',    body: 'AI agents continuously run optimization experiments inside digital twins, identifying improvements and surfacing recommendations that human operators evaluate and deploy.' },
  { num: '06', title: 'Interoperable Architecture', body: 'Built on open, interoperable frameworks that integrate with existing enterprise systems — ERP, SCADA, IoT platforms, and cloud infrastructure — without ripping and replacing.' },
];

const research = [
  { title: 'Generative Simulation',       body: 'Using generative AI to synthesize realistic simulation scenarios — dramatically expanding the range of conditions a digital twin can be tested against.' },
  { title: 'Digital Twin Networks',       body: 'Interconnecting multiple twins into federated networks where changes in one system propagate intelligently across related systems — mimicking how the real world works.' },
  { title: 'Edge-Native Twins',           body: 'Deploying lightweight twin instances directly on edge hardware — enabling real-time simulation even in low-connectivity environments like offshore rigs and remote hospitals.' },
  { title: 'Human-in-the-Loop AI',        body: 'AI systems that work collaboratively with domain experts — augmenting human judgment rather than replacing it, ensuring technology is trusted and actionable.' },
  { title: 'Uncertainty Quantification',  body: 'Rigorous methods to model and communicate uncertainty in simulation outputs — giving decision-makers confidence bounds rather than false precision.' },
  { title: 'Sustainable Systems Modeling', body: 'Simulation frameworks modeling the environmental impact of industrial systems — helping industries optimize for both efficiency and sustainability simultaneously.' },
];

const techStack = [
  { label: 'Python',        lit: true  },
  { label: 'FastAPI',       lit: true  },
  { label: 'PostgreSQL',    lit: true  },
  { label: 'PyTorch',       lit: true  },
  { label: 'TensorFlow',    lit: false },
  { label: 'OpenFOAM',      lit: false },
  { label: 'React',         lit: true  },
  { label: 'TypeScript',    lit: true  },
  { label: 'Docker',        lit: false },
  { label: 'Kubernetes',    lit: false },
  { label: 'AWS',           lit: false },
  { label: 'Digital Twins SDK', lit: false },
  { label: 'MQTT',          lit: false },
  { label: 'GraphQL',       lit: false },
];

export default function InnovationPage() {
  return (
    <>
      <PageHero
        label="// Innovation Lab"
        title="Where AI meets"
        highlight="simulation science"
        subtitle="NELITE's innovation engine pushes the boundaries of digital twin technology — combining cutting-edge AI with rigorous simulation methodology."
      />

      {/* Pillars */}
      <section className="px-[6%] pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillars.map((p) => (
            <div
              key={p.num}
              className="card-scan card-surface rounded-sm p-8 relative overflow-hidden"
            >
              {/* Large ghost number */}
              <span className="absolute top-4 right-5 font-orbitron text-[4.5rem] font-bold text-[rgba(0,212,255,0.06)] leading-none select-none">
                {p.num}
              </span>
              <h3 className="font-orbitron font-bold text-[0.9rem] tracking-wide text-n-cyan mb-3 relative z-10">
                {p.title}
              </h3>
              <p className="text-[0.9rem] text-n-muted leading-relaxed relative z-10">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Research Focus */}
      <section className="px-[6%] pb-24 border-t border-n2 pt-20">
        <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-4">
          // Research Focus Areas
        </p>
        <h2 className="font-orbitron text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold text-n-white mb-10">
          What we&apos;re <span className="text-n-cyan">researching now</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {research.map((r) => (
            <div key={r.title} className="card-surface rounded-sm p-7 transition-all">
              <h4 className="font-orbitron font-bold text-[0.88rem] tracking-wide text-n-white mb-3">
                {r.title}
              </h4>
              <p className="text-[0.9rem] text-n-muted leading-relaxed">{r.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech stack */}
      <section className="px-[6%] pb-32 border-t border-n2 pt-10">
        <span className="font-mono text-[0.62rem] tracking-[0.22em] uppercase text-n-dim mr-4">
          CORE TECH //
        </span>
        <div className="flex flex-wrap gap-2 mt-5">
          {techStack.map((t) => (
            <span
              key={t.label}
              className={`tag-base ${t.lit ? 'tag-cyan' : ''}`}
            >
              {t.label}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
