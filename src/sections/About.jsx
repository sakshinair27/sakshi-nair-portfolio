import { ABOUT, EDUCATION, STATS } from "../data/content";

export default function About() {
  return (
    <div>
      <p className="text-xl font-semibold leading-snug text-ink sm:text-2xl">{ABOUT.lead}</p>
      {ABOUT.body.map((p, i) => (
        <p key={i} className="mt-5 text-base leading-relaxed text-ink-soft">
          {p}
        </p>
      ))}

      <div className="mt-8 grid grid-cols-2 gap-3">
        {STATS.map((stat) => (
          <div key={stat.label} className="glass-panel rounded-xl p-4">
            <p className="font-heading text-xl font-bold text-ink">
              {stat.value}
              <span className="text-sm font-medium text-ink-soft">{stat.suffix}</span>
            </p>
            <p className="mt-1 text-xs leading-snug text-ink-soft">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-6">
        {EDUCATION.map((e) => (
          <div key={e.school}>
            <p className="text-sm font-semibold text-ink">{e.school}</p>
            <p className="mt-0.5 text-xs text-ink-soft">{e.degree}</p>
            <p className="mt-0.5 font-mono text-[11px] text-ink-soft/70">{e.dates}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
