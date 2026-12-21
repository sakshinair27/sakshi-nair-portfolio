import { useRef, useState } from "react";

export default function TiltCard({ project }) {
  const ref = useRef();
  const [style, setStyle] = useState({});

  function handleMove(e) {
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 14}deg) translateY(-6px) scale(1.02)`,
    });
  }
  function handleLeave() {
    setStyle({ transform: "perspective(900px) rotateX(0) rotateY(0) translateY(0) scale(1)" });
  }

  // With a demo there are two links, so the card itself can't be one (links can't nest).
  const Card = project.demo ? "div" : "a";
  const cardLink = project.demo ? {} : { href: project.link, target: "_blank", rel: "noreferrer" };

  return (
    <Card
      ref={ref}
      {...cardLink}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="glass-panel block w-full rounded-2xl p-6 transition-transform duration-150 ease-out hover:border-accent/50"
      style={{ transformStyle: "preserve-3d", willChange: "transform", ...style }}
    >
      <span className="font-mono text-xs font-semibold tracking-widest text-accent">
        {project.tag.toUpperCase()}
      </span>
      <h3 className="mt-2 font-heading text-xl font-bold text-ink">{project.name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.skills.map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
      </div>
      {project.demo ? (
        <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-accent">
          <a href={project.demo} target="_blank" rel="noreferrer" className="hover:underline">
            Try the interactive demo →
          </a>
          <a href={project.link} target="_blank" rel="noreferrer" className="hover:underline">
            View on GitHub →
          </a>
        </div>
      ) : (
        <span className="mt-4 inline-block text-xs font-semibold text-accent">View on GitHub →</span>
      )}
    </Card>
  );
}
