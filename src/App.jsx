import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import Nav from "./components/Nav";
import FloatingAvatar from "./components/FloatingAvatar";
import ParticleField from "./three/ParticleField";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import useActiveSection from "./hooks/useActiveSection";
import { SECTION_ORDER } from "./data/highlights";

function Background() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }} dpr={[1, 1.5]}>
        <color attach="background" args={["#14101F"]} />
        <Suspense fallback={null}>
          <ParticleField count={500} />
        </Suspense>
      </Canvas>
    </div>
  );
}

function Section({ id, title, children, className = "" }) {
  return (
    <section id={id} className={`scroll-mt-28 px-6 py-24 sm:px-10 ${className}`}>
      <div className="mx-auto w-full max-w-5xl">
        {title && <p className="section-label mb-6">{title}</p>}
        {children}
      </div>
    </section>
  );
}

export default function App() {
  const avatarRef = useRef(null);
  const active = useActiveSection(SECTION_ORDER);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen w-full">
      <Background />
      <Nav active={active} onNavigate={scrollTo} />

      <main>
        <section id="home" className="scroll-mt-28 flex min-h-screen items-center px-6 pt-24 sm:px-10">
          <div className="mx-auto w-full max-w-5xl">
            <Hero onReplayGreeting={() => avatarRef.current?.wave()} onSeeProjects={() => scrollTo("projects")} />
          </div>
        </section>

        <Section id="about" title="About">
          <About />
        </Section>

        <Section id="experience" title="Experience">
          <Experience />
        </Section>

        <Section id="skills" title="Skills">
          <Skills />
        </Section>

        <Section id="projects" title="Projects">
          <Projects />
        </Section>

        <Section id="contact" title="Contact">
          <Contact />
        </Section>
      </main>

      <FloatingAvatar ref={avatarRef} active={active} onNavigate={scrollTo} />
    </div>
  );
}
