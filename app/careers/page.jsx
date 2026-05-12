import Link from 'next/link';
import PageHero from '@/components/PageHero';

const perks = [
  { title: 'Meaningful Work',         body: 'Every system you build impacts hospitals, cities, and industries that touch millions of lives. Your code matters here.' },
  { title: 'Deep Tech Culture',       body: 'We invest in research, encourage experimentation, and give engineers time to explore problems that don\'t yet have answers.' },
  { title: 'Global Ambition',         body: 'Building from Africa for the world. You\'ll work on solutions that scale from Lagos to London to Los Angeles.' },
  { title: 'Competitive Compensation', body: 'Salary, equity, and benefits benchmarked to global tech standards — because great talent deserves great reward.' },
  { title: 'Remote Flexibility',      body: 'We hire globally and support flexible working. Output matters more than office hours.' },
  { title: 'Learning & Growth',       body: 'Dedicated learning budgets, conference access, and a culture where asking questions is respected and rewarded.' },
];

const jobs = [
  { title: 'Senior Backend Engineer',         dept: 'Engineering',  location: 'Global',    type: 'Full-Time', badge: 'remote' },
  { title: 'AI / ML Research Engineer',       dept: 'AI Research',  location: 'Global',    type: 'Full-Time', badge: 'remote' },
  { title: 'Product Designer — Digital Twins', dept: 'Design',      location: 'Lagos, NG', type: 'Full-Time', badge: 'hybrid' },
  { title: 'Petroleum Engineer (Digital Twin)', dept: 'Solutions',  location: 'Lagos, NG', type: 'Full-Time', badge: 'hybrid' },
  { title: 'Healthcare Systems Analyst',       dept: 'Solutions',   location: 'Global',    type: 'Full-Time', badge: 'remote' },
  { title: 'Frontend Engineer — React/TS',     dept: 'Engineering', location: 'Global',    type: 'Full-Time', badge: 'remote' },
  { title: 'Business Development Manager',     dept: 'Growth',      location: 'Lagos, NG', type: 'Full-Time', badge: 'hybrid' },
  { title: 'DevOps / Platform Engineer',       dept: 'Infrastructure', location: 'Global', type: 'Full-Time', badge: 'remote' },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        label="// Join NELITE"
        title="Build the future"
        highlight="with us"
        subtitle="We're assembling a world-class team of engineers, scientists, designers, and visionaries who believe technology can transform how civilization operates."
      />

      {/* Perks */}
      <section className="px-[6%] pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {perks.map((p) => (
            <div
              key={p.title}
              className="card-surface rounded-sm p-7 border-l-2 border-l-n-cyan/20 hover:border-l-n-cyan/70 transition-all"
            >
              <h4 className="font-orbitron font-bold text-[0.88rem] tracking-wide text-n-white mb-2">
                {p.title}
              </h4>
              <p className="text-[0.9rem] text-n-muted leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Job listings */}
      <section className="px-[6%] pb-32 border-t border-n2 pt-16">
        <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-n-cyan mb-4">
          // Open Positions
        </p>
        <h2 className="font-orbitron text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold text-n-white mb-10">
          Current <span className="text-n-cyan">openings</span>
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-n">
                {['Role', 'Department', 'Location', 'Type', ''].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 font-mono text-[0.62rem] tracking-[0.2em] uppercase text-n-dim"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {jobs.map((j) => (
                <tr
                  key={j.title}
                  className="border-b border-n2 hover:bg-[rgba(0,212,255,0.03)] transition-colors group"
                >
                  <td className="px-4 py-4 font-semibold text-n-white text-[0.93rem]">
                    {j.title}
                    <span
                      className={`ml-2 inline-block font-mono text-[0.58rem] tracking-wider px-2 py-0.5 rounded-sm align-middle ${
                        j.badge === 'remote'
                          ? 'bg-[rgba(0,255,136,0.1)] text-n-green border border-[rgba(0,255,136,0.3)]'
                          : 'bg-[rgba(0,212,255,0.1)] text-n-cyan border border-n'
                      }`}
                    >
                      {j.badge}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-n-muted text-[0.9rem]">{j.dept}</td>
                  <td className="px-4 py-4 text-n-muted text-[0.9rem]">{j.location}</td>
                  <td className="px-4 py-4 text-n-muted text-[0.9rem]">{j.type}</td>
                  <td className="px-4 py-4">
                    <Link
                      href="/contact"
                      className="px-4 py-1.5 border border-n text-n-muted font-mono text-[0.62rem] tracking-wider uppercase rounded-sm transition-all hover:border-n-cyan hover:text-n-cyan opacity-0 group-hover:opacity-100"
                    >
                      Apply
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-n-muted text-[0.9rem]">
          Don&apos;t see your role?{' '}
          <Link href="/contact" className="text-n-cyan hover:underline">
            Send us your resume anyway →
          </Link>
        </p>
      </section>
    </>
  );
}
