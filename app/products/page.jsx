import Link from 'next/link';
import PageHero from '@/components/PageHero';

const products = [
  {
    label: 'Healthcare',
    name: 'NELITE HMS',
    cat: 'Hospital Management System',
    status: 'live',
    statusLabel: '● Live',
    accent: '#00d4ff',
    icon: '🏥',
    desc: 'A full-stack, AI-powered hospital management system designed for African healthcare infrastructure. NELITE HMS embeds a digital twin of the hospital into the management layer — enabling real-time patient flow simulation, staff optimization, and outcome prediction. Built with an offline-first architecture for resilience in low-connectivity environments.',
    features: ['Patient Management', 'Appointment Scheduling', 'Staff & RBAC', 'Digital Twin Core', 'Offline-First', 'AI Diagnostics', 'Drug Tracking'],
    tagClass: 'tag-cyan',
  },
  {
    label: 'Oil & Gas',
    name: 'NELITE ReservoirX',
    cat: 'Petroleum Simulation Platform',
    status: 'beta',
    statusLabel: '◌ Beta',
    accent: '#00ff88',
    icon: '🛢️',
    desc: 'A reservoir and production digital twin platform for the upstream oil and gas industry. ReservoirX integrates geological data, real-time sensor feeds, and AI-driven decline analysis to create a continuously updated virtual model of an entire field — from reservoir to wellhead.',
    features: ['Reservoir Simulation', 'Production AI', 'Drilling Optimization', 'Safety Modeling', 'SCADA Integration', 'Decline Analysis'],
    tagClass: 'tag-green',
  },
  {
    label: 'Smart Cities',
    name: 'NELITE CityOS',
    cat: 'Urban Intelligence Platform',
    status: 'dev',
    statusLabel: '◈ In Dev',
    accent: '#6c3fff',
    icon: '🏙️',
    desc: 'An urban digital twin operating system that gives city governments a real-time virtual model of their city. CityOS ingests data from traffic cameras, IoT sensors, energy meters, and public databases — enabling scenario planning, crisis response simulation, and infrastructure optimization at the municipal scale.',
    features: ['Traffic AI', 'Energy Grid Model', 'Emergency Sim', 'Urban Planning', 'IoT Native', 'Water Systems'],
    tagClass: 'tag-violet',
  },
  {
    label: 'Education',
    name: 'NELITE EduSim',
    cat: 'Adaptive Education Platform',
    status: 'dev',
    statusLabel: '◈ In Dev',
    accent: '#1d69ff',
    icon: '🎓',
    desc: 'A student performance digital twin platform that models each learner\'s knowledge state, learning velocity, and potential outcomes. EduSim helps institutions identify at-risk students early, personalize curriculum delivery, and simulate the impact of pedagogical interventions before rolling them out at scale.',
    features: ['Student Modeling', 'Adaptive Learning', 'Outcome Prediction', 'Virtual Labs', 'LMS Integration', 'Intervention AI'],
    tagClass: 'tag-cyan',
  },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        label="// Our Products"
        title="Purpose-built"
        highlight="digital twin platforms"
        subtitle="Each NELITE product is a complete digital twin solution engineered for a specific industry — deployable, scalable, and AI-native from day one."
      />

      <section className="px-[6%] pb-24">
        <div className="flex flex-col gap-6">
          {products.map((p) => (
            <div
              key={p.name}
              className="card-scan card-surface rounded-sm p-8 relative overflow-hidden transition-all group"
              style={{ borderColor: `${p.accent}1a` }}
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: `linear-gradient(90deg, transparent, ${p.accent}, transparent)` }}
              />

              <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_auto] gap-8 items-start">
                {/* Left: identity */}
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-n-green">
                    {p.label}
                  </span>
                  <h3
                    className="font-orbitron font-black text-[1.5rem] tracking-wide"
                    style={{ color: p.accent }}
                  >
                    {p.name}
                  </h3>
                  <span className="font-mono text-[0.65rem] tracking-[0.12em] text-n-muted">
                    {p.cat}
                  </span>
                  <span className="text-[2rem] mt-2">{p.icon}</span>
                </div>

                {/* Center: description + tags */}
                <div>
                  <p className="text-[0.95rem] text-n-muted leading-relaxed mb-5">{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.features.map((f) => (
                      <span key={f} className={`tag-base ${p.tagClass}`}>{f}</span>
                    ))}
                  </div>
                </div>

                {/* Right: status */}
                <div className="flex flex-col items-end gap-3">
                  <span className={`badge-${p.status} font-mono text-[0.65rem] tracking-[0.15em] uppercase px-3 py-1.5 rounded-sm`}>
                    {p.statusLabel}
                  </span>
                  <Link
                    href="/contact"
                    className="mt-4 px-5 py-2 border border-n text-n-muted font-mono text-[0.65rem] tracking-[0.15em] uppercase rounded-sm transition-all hover:border-n3 hover:text-n-cyan whitespace-nowrap"
                  >
                    Request Demo
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Enterprise CTA */}
      <section className="px-[6%] pb-32 border-t border-n2 pt-20 text-center">
        <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-4">
          // Enterprise
        </p>
        <h2 className="font-orbitron text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold text-n-white mb-4">
          Need a <span className="text-n-cyan">custom solution?</span>
        </h2>
        <p className="text-n-muted text-[1rem] leading-relaxed max-w-xl mx-auto mb-8">
          NELITE also builds bespoke digital twin systems for organizations with unique requirements.
          Tell us your problem — we&apos;ll engineer the solution.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center px-8 py-3 bg-n-cyan text-n-bg font-semibold text-[0.9rem] tracking-widest uppercase rounded-sm border border-n-cyan transition-all hover:bg-transparent hover:text-n-cyan"
        >
          Talk to Our Engineers →
        </Link>
      </section>
    </>
  );
}
