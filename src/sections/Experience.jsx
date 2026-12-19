import { EXPERIENCE } from "../data/content";

export default function Experience() {
  return (
    <div className="space-y-5">
      {EXPERIENCE.map((job) => (
        <div key={job.title + job.org} className="glass-panel rounded-2xl p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-heading text-lg font-bold text-ink">
              {job.title} <span className="text-ink-soft">— {job.org}</span>
            </h3>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 text-xs text-ink-soft">
            {job.location && <span>{job.location}</span>}
            {job.dates && <span className="font-mono">{job.dates}</span>}
          </div>
          <ul className="mt-4 space-y-2 pl-5 text-sm leading-relaxed text-ink-soft [&>li]:list-disc">
            {job.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
