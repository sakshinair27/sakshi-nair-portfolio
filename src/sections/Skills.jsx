import { SKILLS } from "../data/content";

export default function Skills() {
  return (
    <div className="grid grid-cols-1 gap-4">
      {SKILLS.map((group) => (
        <div key={group.group} className="glass-panel rounded-xl p-5">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-ink-soft">
            {group.group}
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
