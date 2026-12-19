import { HERO } from "../data/content";

export default function Hero({ onReplayGreeting, onSeeProjects }) {
  return (
    <div className="max-w-2xl">
      <p className="section-label">Welcome to my portfolio</p>
      <h1 className="mt-4 whitespace-nowrap font-heading text-5xl font-black leading-[0.95] tracking-tight text-ink sm:text-6xl">
        Sakshi <span className="text-violet">Nair</span>
      </h1>
      <h2 className="mt-6 text-2xl font-bold text-ink sm:text-3xl">Software &amp; AI Engineer</h2>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft">{HERO.sub}</p>
      <p className="chip mt-6 inline-flex">{HERO.badge}</p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button onClick={onReplayGreeting} className="btn-primary">
          <span aria-hidden="true">&#8635;</span> Replay her greeting
        </button>
        <button onClick={onSeeProjects} className="btn-secondary">
          See my projects
        </button>
      </div>
    </div>
  );
}
