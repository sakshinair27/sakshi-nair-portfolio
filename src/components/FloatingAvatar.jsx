import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import Avatar2D from "./Avatar2D";
import { HIGHLIGHTS, SECTION_ORDER } from "../data/highlights";
import { AVATAR_ACTIONS } from "../data/avatarActions";

// Sakshi as a persistent companion rather than a one-time hero prop: a
// small avatar pinned to the corner for the whole scroll, with a speech
// bubble that re-writes itself to a 2–3 line highlight of whatever section
// is currently in view. Collapsible (the × tucks her back to just the
// avatar) and reopens on a click/tap; the avatar itself keeps gently
// waving on its own the whole time, and `ref.wave()` lets a button
// elsewhere on the page (the hero's "replay greeting") trigger her too.
const FloatingAvatar = forwardRef(function FloatingAvatar({ active, onNavigate }, ref) {
  const avatarRef = useRef(null);
  // Start collapsed on narrow screens — the bubble is wide enough relative
  // to a phone viewport that leaving it open by default would bury the
  // hero's own headline and buttons under it.
  const isDesktop = useRef(typeof window === "undefined" || window.innerWidth >= 640).current;
  const [expanded, setExpanded] = useState(isDesktop);
  const firstRender = useRef(true);

  useImperativeHandle(ref, () => ({
    wave: () => {
      setExpanded(true);
      avatarRef.current?.wave();
    },
  }));

  // Hook kept in case a future change wants to react to section changes;
  // Avatar2D's `wave()` is currently a no-op (no spin/bounce left), so this
  // doesn't do anything visible on its own right now.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    avatarRef.current?.wave();
  }, [active]);

  const highlight = HIGHLIGHTS[active] || HIGHLIGHTS.home;
  const action = AVATAR_ACTIONS[active] || AVATAR_ACTIONS.home;
  const currentIndex = SECTION_ORDER.indexOf(active);
  const nextSection = SECTION_ORDER[(currentIndex + 1) % SECTION_ORDER.length];

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {expanded && (
        <div className="glass-panel relative w-52 rounded-2xl p-3.5 shadow-2xl sm:w-72 sm:p-4">
          <button
            onClick={() => setExpanded(false)}
            aria-label="Collapse"
            className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[rgb(10,13,20)] text-ink-soft ring-1 ring-white/10 transition-colors hover:text-ink"
          >
            &#10005;
          </button>
          <p className="section-label">Sakshi</p>
          <div className="mt-2 space-y-1.5">
            {highlight.lines.map((line, i) =>
              i === 0 ? (
                <p key={i} className="text-sm font-bold leading-snug text-ink sm:text-base">
                  {line}
                </p>
              ) : (
                <p key={i} className="text-xs leading-snug text-ink-soft sm:text-sm">
                  {line}
                </p>
              )
            )}
          </div>
          {onNavigate && (
            <button
              onClick={() => onNavigate(nextSection)}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-xs font-semibold text-ink ring-1 ring-white/10 transition-colors hover:bg-white/15 sm:text-sm"
            >
              Show me around <span aria-hidden="true">&#8594;</span>
            </button>
          )}
        </div>
      )}

      <div
        role="button"
        tabIndex={0}
        onClick={() => setExpanded(true)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setExpanded(true)}
        aria-label="Show Sakshi's highlights"
        className="rounded-full"
      >
        <Avatar2D ref={avatarRef} size={isDesktop ? 92 : 68} pose={action.pose} />
      </div>
    </div>
  );
});

export default FloatingAvatar;
