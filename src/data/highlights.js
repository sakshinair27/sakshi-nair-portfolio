// Short, speech-bubble-sized highlights per section — what Sakshi's floating
// avatar says while that section is in view. Kept separate from the full
// section copy in content.js since these are written in her own voice.
export const HIGHLIGHTS = {
  home: {
    title: "Home",
    lines: [
      "Hi, I'm Sakshi. Come on in.",
      "I build AI that has to prove itself before it ships. No vibes, just evidence.",
      "Scroll down and I'll show you what I mean.",
    ],
  },
  about: {
    title: "About",
    lines: [
      "Quick intro before we start.",
      "I graduated with my M.S. in Data Science from Indiana University Bloomington with a 3.9 GPA, and now I work as an AI Consultant in Houston.",
      "Most people build a demo and call it done. I build the test that tries to break it first.",
    ],
  },
  experience: {
    title: "Experience",
    lines: [
      "I've done this in real teams too, not just side projects.",
      "AI Consultant at Heartland, Software Engineer and Business Analyst at Indiana University, and a data science internship in Delhi.",
      "Different rooms, same habit. Ship it, measure it, make it better.",
    ],
  },
  skills: {
    title: "Skills",
    lines: [
      "Here's my toolkit.",
      "Python and TypeScript, LangGraph and RAG, FastAPI and React, pgvector, Docker, Kubernetes and AWS.",
      "Give me a messy problem and I'll build the whole thing around it, from the data to the screen someone actually uses.",
    ],
  },
  projects: {
    title: "Projects",
    lines: [
      "This is the good part.",
      "Juno catches 90% of the contradictions in its own memory and blocked every prompt injection attack I threw at it. MarketPulse researches companies, checks its own claims against two sources, then stops and asks a human before it publishes. And my churn model runs on Kubernetes at 79% recall.",
      "Start with Juno. It even caught me out once.",
    ],
  },
  contact: {
    title: "Contact",
    lines: [
      "Okay, your turn.",
      "I'm looking for Software Engineer, Forward Deployed Engineer and AI Engineer roles. I'm in Houston and happy to relocate for the right team.",
      "If you want AI that holds up when real people use it, let's talk.",
    ],
  },
};

export const SECTION_ORDER = ["home", "about", "experience", "skills", "projects", "contact"];
