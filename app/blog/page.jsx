import PageHero from '@/components/PageHero';

const featured = {
  cat: 'Featured · Digital Twins',
  title: 'The Architecture of a Real-Time Digital Twin: How We Sync the Physical and Digital Worlds',
  excerpt: 'Building a digital twin that reflects reality in real time is harder than it sounds. We walk through the data pipelines, synchronization protocols, and AI models that power NELITE\'s simulation core — and what it takes to make a twin that\'s genuinely useful.',
  meta: 'NELITE Engineering Team · 15 min read · May 2025',
  icon: '🧠',
};

const sidebar = [
  { cat: 'AI + Simulation',  title: 'Why Generative AI is the Next Frontier for Digital Twin Technology', meta: 'Apr 2025 · 8 min' },
  { cat: 'Healthcare',       title: 'How Digital Twins Can Fix African Hospital Capacity Crises',         meta: 'Mar 2025 · 10 min' },
  { cat: 'Oil & Gas',        title: 'Reservoir Simulation in 2025: What\'s Changed and What Hasn\'t',     meta: 'Feb 2025 · 12 min' },
];

const articles = [
  { cat: 'Smart Cities', title: 'Lagos as a Testbed: What Building a City Twin Taught Us',                   excerpt: 'Our attempt to model a city of 15 million people in real time — lessons, failures, and breakthroughs from the field.', meta: 'Jan 2025 · 14 min' },
  { cat: 'Education',    title: 'Student Performance Twins: Can AI Predict Who Will Fail Before They Do?',   excerpt: 'We built a model that predicts learning outcomes 6 weeks in advance. Here\'s what we found — and what it means for education.', meta: 'Dec 2024 · 9 min' },
  { cat: 'Engineering',  title: 'Offline-First Architecture for AI Systems in Low-Connectivity Regions',     excerpt: 'How we built NELITE HMS to function fully offline and sync intelligently when connectivity returns — a pattern for all African tech.', meta: 'Nov 2024 · 11 min' },
  { cat: 'AI Research',  title: 'Uncertainty Quantification: Why Your AI Confidence Scores Are Lying to You', excerpt: 'Most ML systems report confidence without calibration. We explain why that\'s dangerous in life-critical simulation — and how to fix it.', meta: 'Oct 2024 · 8 min' },
  { cat: 'Oil & Gas',    title: 'Digital Twins for Marginal Fields: Making Stranded Assets Economically Viable', excerpt: 'Small fields left behind by big operators are exactly where digital twins have the most leverage. Here\'s the economic case.', meta: 'Sep 2024 · 13 min' },
  { cat: 'Healthcare',   title: 'Drug Traceability in Africa: How NELITE HMS Fights Counterfeit Pharmaceuticals', excerpt: 'Over 30% of drugs in some African markets are counterfeit. Here\'s the tracking architecture we built directly into HMS.', meta: 'Aug 2024 · 10 min' },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        label="// NELITE Insights"
        title="Ideas, research &"
        highlight="industry intelligence"
        subtitle="Deep dives into digital twin technology, AI simulation, and the industries we're transforming — written by the NELITE team."
      />

      {/* Featured + sidebar */}
      <section className="px-[6%] pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-5">
          {/* Featured */}
          <div className="card-scan card-surface rounded-sm overflow-hidden">
            <div
              className="h-[220px] grid-bg flex items-center justify-center border-b border-n relative"
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.07) 0%, transparent 70%)' }}
              />
              <span className="text-[5rem] opacity-[0.14]">{featured.icon}</span>
            </div>
            <div className="p-8">
              <p className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-n-cyan mb-3">
                {featured.cat}
              </p>
              <h3 className="font-orbitron font-bold text-[1.05rem] leading-snug text-n-white mb-3">
                {featured.title}
              </h3>
              <p className="text-[0.9rem] text-n-muted leading-relaxed mb-5">{featured.excerpt}</p>
              <p className="font-mono text-[0.62rem] tracking-[0.1em] text-n-dim">{featured.meta}</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-4">
            {sidebar.map((a) => (
              <div
                key={a.title}
                className="card-surface rounded-sm p-5 hover:border-n3 transition-all cursor-pointer"
              >
                <p className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-n-cyan mb-2">{a.cat}</p>
                <h4 className="font-orbitron font-bold text-[0.85rem] leading-snug text-n-white mb-2">{a.title}</h4>
                <p className="font-mono text-[0.6rem] tracking-[0.1em] text-n-dim">{a.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Article grid */}
      <section className="px-[6%] pb-32 border-t border-n2 pt-10">
        <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-8">
          // All Articles
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map((a) => (
            <div
              key={a.title}
              className="card-scan card-surface rounded-sm p-7 cursor-pointer hover:border-n3 transition-all"
            >
              <p className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-n-cyan mb-3">{a.cat}</p>
              <h4 className="font-orbitron font-bold text-[0.88rem] leading-snug text-n-white mb-3">{a.title}</h4>
              <p className="text-[0.88rem] text-n-muted leading-relaxed mb-4">{a.excerpt}</p>
              <p className="font-mono text-[0.6rem] tracking-[0.1em] text-n-dim">{a.meta}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
