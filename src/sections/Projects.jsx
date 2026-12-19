import { PROJECTS } from "../data/content";
import TiltCard from "../components/TiltCard";

export default function Projects() {
  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-ink-soft">Move your cursor over a card.</p>
      {PROJECTS.map((project) => (
        <TiltCard key={project.name} project={project} />
      ))}
    </div>
  );
}
