import Link from 'next/link';
import PageHero from '@/components/PageHero';

const solutions = [
  {
    num: '01', icon: '🏥',
    sector: 'Healthcare',
    title: 'Healthcare Digital Twins',
    accentClass: 'text-n-cyan',
    accentColor: '#00d4ff',
    gridClass: 'grid-bg',
    badge: 'Patient Flow Optimized',
    badgeLabel: 'Simulation Output',
    product: 'NELITE HMS',
    desc: "NELITE's healthcare digital twins create living virtual replicas of hospital systems, patient pathways, and disease progression models. Hospitals can simulate capacity, predict patient outcomes, and optimize operations — all before making a single real-world change.",
    features: [
      'Virtual hospital system simulation for capacity and flow management',
      'Patient journey modeling and outcome prediction engines',
      'Disease progression and epidemiological simulation models',
      'Resource allocation and scheduling optimization AI',
      'Real-time monitoring dashboards synced to physical systems',
    ],
    tags: ['Patient Simulation', 'Hospital Systems', 'Disease Modeling', 'Resource AI'],
    tagClass: 'tag-cyan',
  },
  {
    num: '02', icon: '🛢️',
    sector: 'Oil & Gas',
    title: 'Oil & Gas Digital Twins',
    accentClass: 'text-n-green',
    accentColor: '#00ff88',
    gridClass: 'grid-bg-green',
    badge: 'Reservoir Twin Online',
    badgeLabel: 'Model Active',
    product: 'NELITE ReservoirX',
    desc: 'Our petroleum digital twin systems replicate reservoir behavior, drilling operations, and production infrastructure with engineering-grade precision. NELITE gives operators a real-time digital mirror of their entire field — from wellhead to pipeline.',
    features: [
      'Reservoir simulation and field development planning tools',
      'Drilling optimization and real-time wellbore modeling',
      'Production forecasting and decline curve analysis engines',
      'Pipeline and infrastructure integrity monitoring systems',
      'Safety and risk simulation for offshore and onshore operations',
    ],
    tags: ['Reservoir Modeling', 'Drilling Optimization', 'Production AI', 'Safety Systems'],
    tagClass: 'tag-green',
  },
  {
    num: '03', icon: '🏙️',
    sector: 'City Infrastructure',
    title: 'Smart City Digital Twins',
    accentClass: 'text-n-violet',
    accentColor: '#6c3fff',
    gridClass: 'grid-bg-violet',
    badge: 'City Twin Active',
    badgeLabel: 'Urban Model',
    product: 'NELITE CityOS',
    desc: "NELITE's urban digital twin platform creates a living, breathing virtual replica of an entire city — roads, power grid, water systems, and population flows. City administrators gain real-time intelligence and the ability to test policy decisions before implementing them.",
    features: [
      'Real-time traffic simulation and congestion management models',
      'Energy grid optimization and demand forecasting systems',
      'Water distribution and infrastructure modeling tools',
      'Urban planning and zoning impact simulation',
      'Emergency response planning and disaster scenario testing',
    ],
    tags: ['Traffic AI', 'Energy Grid', 'Emergency Sim', 'Urban Planning'],
    tagClass: 'tag-violet',
  },
  {
    num: '04', icon: '🎓',
    sector: 'Education',
    title: 'Education Simulation Systems',
    accentClass: 'text-n-blue',
    accentColor: '#1d69ff',
    gridClass: 'grid-bg-blue',
    badge: 'Adaptive Engine Running',
    badgeLabel: 'Learning Model',
    product: 'NELITE EduSim',
    desc: 'Our education digital twin systems create adaptive learning environments that model each student's performance trajectory, learning style, and knowledge gaps — enabling institutions to deliver personalized education at scale.',
    features: [
      'Student performance simulation and predictive analytics',
      'Adaptive curriculum design and delivery modeling',
      'Virtual laboratory and hands-on learning environments',
      'Institutional performance optimization dashboards',
      'Learning outcome forecasting and intervention systems',
    ],
    tags: ['Student Modeling', 'Adaptive Learning', 'Outcome Prediction', 'Virtual Labs'],
    tagClass: 'tag-cyan',
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        label="// Our Solutions"
        title="AI-powered digital twins for every"
        highlight="critical sector"
        subtitle="We deploy intelligent virtual models that replicate real systems — enabling prediction, optimization, and control without touching the physical environment."
      />

      <div className="pb-24">
        {solutions.map((s, i) => (
          <div
            key={s.num}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center px-[6%] py-20 border-b border-n2 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
          >
            {/* Text — alternate sides */}
            <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
              <p className="font-mono text-[0.65rem] tracking-[0.22em] uppercase text-n-dim mb-4">
                // {s.num} — {s.sector}
              </p>
              <h2 className="font-orbitron font-bold text-[clamp(1.6rem,3.5vw,2.4rem)] leading-tight mb-5">
                <span className="text-n-white">{s.sector}</span>
                <br />
                <span className={s.accentClass}>{s.title.split(' ').slice(1).join(' ')}</span>
              </h2>
              <div className="divider-cyan mb-6" />
              <p className="text-n-muted text-[0.97rem] leading-relaxed mb-7">{s.desc}</p>
              <ul className="space-y-2 mb-8">
                {s.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[0.93rem] text-n-muted border-b border-n2 pb-2">
                    <span className="text-n-cyan mt-0.5 shrink-0">→</span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mb-8">
                {s.tags.map((t) => (
                  <span key={t} className={`tag-base ${s.tagClass}`}>{t}</span>
                ))}
              </div>
              <Link
                href="/products"
                className="inline-flex items-center px-6 py-2.5 bg-n-cyan text-n-bg font-semibold text-[0.85rem] tracking-widest uppercase rounded-sm border border-n-cyan transition-all hover:bg-transparent hover:text-n-cyan"
              >
                View {s.product} →
              </Link>
            </div>

            {/* Visual card */}
            <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div
                className="relative aspect-[4/3] card-surface rounded-sm overflow-hidden flex items-center justify-center"
                style={{ borderColor: `${s.accentColor}25` }}
              >
                <div className={`absolute inset-0 ${s.gridClass}`} />
                <span className="text-[5.5rem] opacity-[0.12] z-10">{s.icon}</span>

                {/* Badge */}
                <div className="absolute bottom-5 left-5 right-5 bg-n-bg/90 border border-n rounded-sm p-4 backdrop-blur-sm">
                  <p className="font-mono text-[0.62rem] tracking-[0.2em] uppercase mb-1.5"
                    style={{ color: s.accentColor }}>
                    {s.badgeLabel}
                  </p>
                  <p className="font-orbitron font-bold text-[1.05rem] text-n-white">
                    {s.badge}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
