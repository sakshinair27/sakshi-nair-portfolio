const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Nav({ active, onNavigate }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4 sm:px-6">
      <nav className="glass-panel flex max-w-full items-center gap-1 overflow-x-auto rounded-full px-2 py-2 [&::-webkit-scrollbar]:hidden">
        {LINKS.map((link) => {
          const isActive = active === link.id;
          return (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className="relative shrink-0 rounded-full px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wide transition-colors sm:text-sm"
              style={{
                color: isActive ? "rgb(255 255 255)" : undefined,
              }}
            >
              {isActive && (
                <span
                  className="absolute inset-0 -z-10 rounded-full"
                  style={{ background: "rgb(var(--color-violet))" }}
                  aria-hidden="true"
                />
              )}
              <span className={isActive ? "" : "text-ink-soft hover:text-ink"}>{link.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
