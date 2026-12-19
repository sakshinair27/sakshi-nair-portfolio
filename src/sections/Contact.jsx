import { CONTACT } from "../data/content";

export default function Contact() {
  return (
    <div>
      <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
        Let&rsquo;s build something <span className="text-accent">that ships</span>.
      </h2>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a href={`mailto:${CONTACT.email}`} className="btn-primary">
          {CONTACT.cta}
        </a>
        <a href={`https://${CONTACT.github}`} target="_blank" rel="noreferrer" className="btn-secondary">
          GitHub
        </a>
        <a href={`https://${CONTACT.linkedin}`} target="_blank" rel="noreferrer" className="btn-secondary">
          LinkedIn
        </a>
      </div>
      <div className="mt-8 space-y-1 font-mono text-xs text-ink-soft">
        <p>{CONTACT.email}</p>
        <p>{CONTACT.github}</p>
        <p>{CONTACT.linkedin}</p>
      </div>
      <p className="mt-16 font-mono text-xs text-ink-soft/60">Sakshi Nair · {new Date().getFullYear()}</p>
    </div>
  );
}
