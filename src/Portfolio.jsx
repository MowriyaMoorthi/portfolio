
import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "service_eg8ow9k";
const EMAILJS_TEMPLATE_ID = "template_kxckhum";
const EMAILJS_PUBLIC_KEY = "KMnmHmbsdLri2Fl2h";

const COLORS = {
  accent: "#E8FF47",
  dark: "#0a0a0a",
  darkCard: "#111111",
  darkBorder: "#1e1e1e",
  muted: "#555",
  mutedLight: "#888",
  text: "#f0f0f0",
  textSoft: "#aaa",
};

const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Education", "Contact"];

const SKILLS = {
  Frontend: [
    { name: "HTML", level: 88 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 80 },
    { name: "React.js", level: 65 },
    { name: "Responsive Design", level: 82 },
  ],
  Backend: [
    { name: "Node.js", level: 60 },
    { name: "Express.js", level: 58 },
    { name: "MongoDB", level: 58 },
    { name: "REST APIs", level: 62 },
    { name: "SQL", level: 65 },
  ],
  Tools: [
    { name: "Git & GitHub", level: 78 },
    { name: "VS Code", level: 90 },
    { name: "Java", level: 70 },
    { name: "AWS (Cloud)", level: 50 },
    { name: "Generative AI", level: 60 },
  ],
};

const PROJECTS = [
  {
    title: "Job Board",
    category: "Full Stack",
    desc: "A full stack job posting and search platform where employers can post listings and candidates can browse and apply — built with a Node.js + MongoDB backend.",
    tags: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB"],
    featured: true,
    github: "https://github.com/MowriyaMoorthi",
  },
  {
    title: "Weather App",
    category: "API",
    desc: "Real-time weather forecast app that fetches live data from a public weather API and displays conditions, temperature, and location details in a clean UI.",
    tags: ["HTML", "CSS", "JavaScript", "Weather API"],
    featured: true,
    github: "https://github.com/MowriyaMoorthi",
  },
  {
    title: "Time Travel Website",
    category: "Frontend",
    desc: "Interactive events showcase site built around a time-travel theme, featuring animated timelines and immersive storytelling through CSS and JavaScript.",
    tags: ["HTML", "CSS", "JavaScript"],
    featured: false,
    github: "https://github.com/MowriyaMoorthi",
  },
  {
    title: "Online Quiz Game",
    category: "Frontend",
    desc: "Multiplayer quiz game with real-time score tracking, timed rounds, and a leaderboard — fully browser-based with a dynamic question engine.",
    tags: ["HTML", "CSS", "JavaScript"],
    featured: false,
    github: "https://github.com/MowriyaMoorthi",
  },
  {
    title: "Password Generator",
    category: "Frontend",
    desc: "A sleek, client-side password generator that creates cryptographically random passwords with configurable length, symbols, numbers, and case options.",
    tags: ["JavaScript"],
    featured: false,
    github: "https://github.com/MowriyaMoorthi",
  },
  {
    title: "Turf Management System",
    category: "Full Stack",
    desc: "A full stack turf booking and management platform where users can browse available turfs, book time slots, and manage reservations — with an admin dashboard for turf owners to handle availability and payments.",
    tags: ["React", "Node.js", "MongoDB"],
    featured: true,
    github: "https://github.com/MowriyaMoorthi",
  },
  {
    title: "Intel Thread Prediction",
    category: "ML",
    desc: "A machine learning model that predicts optimal thread counts and CPU scheduling behavior for Intel processors. Trained on performance benchmarks to help developers tune multi-threaded applications for maximum efficiency.",
    tags: ["Python", "Machine Learning", "Scikit-learn", "Pandas"],
    featured: true,
    github: "https://github.com/MowriyaMoorthi",
  },
];

const EXPERIENCE = [
  {
    role: "Full Stack Web Development Intern",
    company: "Skylena Info Technology",
    type: "Offline Internship · Coimbatore",
    period: "May 2026 – 22 Jun 2026",
    points: [
      "Working on full stack web development projects using modern frontend and backend technologies in a professional offline setting.",
      "Gaining hands-on industry experience building and deploying real-world web applications as part of a collaborative dev team.",
      "Contributing to client-facing products and internal tooling at the Coimbatore office.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "Staxtech",
    type: "Virtual Internship",
    period: "Jun 2025 – Jul 2025",
    points: [
      "Worked on frontend development tasks including responsive UI design and web component implementation.",
      "Collaborated with the team to deliver pixel-perfect interfaces aligned with design specs.",
    ],
  },
  {
    role: "Data Science Intern",
    company: "Codesoft",
    type: "Virtual Internship",
    period: "May 2025 – Jul 2025",
    points: [
      "Gained hands-on experience in data analysis, visualization, and basic machine learning models.",
      "Worked with Python libraries including Pandas and Matplotlib to process and present datasets.",
    ],
  },
  {
    role: "Data Science Intern",
    company: "CodeAlpha",
    type: "Virtual Internship",
    period: "Jun 2025 – Jul 2025",
    points: [
      "Contributed to data preprocessing, exploratory data analysis, and simple predictive modeling.",
      "Developed skills in feature engineering and model evaluation using scikit-learn.",
    ],
  },
];

const EDUCATION = [
  {
    degree: "B.E — Computer Science & Engineering",
    school: "JNN Institute of Engineering, Chennai",
    period: "2026 – Present",
    grade: "CGPA: 8.90 / 10 (till 6th sem)",
    icon: "🎓",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    school: "Government Model Higher Secondary School, Krishnagiri",
    period: "2022 – 2023",
    grade: "75%",
    icon: "📚",
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    school: "Government Model Higher Secondary School, Krishnagiri",
    period: "2020 – 2021",
    grade: "80%",
    icon: "🏫",
  },
];

const CERTS = [
  { name: "Intel Unnati Industrial Training", issuer: "Intel", year: "2025" },
  { name: "Java Certification", issuer: "PrepInsta Technologies Pvt. Ltd.", year: "Aug 2025" },
  { name: "Artificial Intelligence Primer", issuer: "Infosys Springboard", year: "Jun 2025" },
  { name: "Networking Basics", issuer: "CISCO Networking Academy", year: "Jun 2025" },
  { name: "Blockchain and its Applications", issuer: "NPTEL Online Certification", year: "Jan–Apr 2025" },
];

const TYPING_ROLES = [
  "Full Stack Web Developer",
  "Frontend Enthusiast",
  "React.js Explorer",
  "Open Source Builder",
];

function useTypingEffect(words, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[idx % words.length];
    let timer;
    if (!deleting && display === word) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && display === "") {
      setDeleting(false);
      setIdx((i) => i + 1);
    } else {
      timer = setTimeout(() => {
        setDisplay((d) => deleting ? d.slice(0, -1) : word.slice(0, d.length + 1));
      }, deleting ? speed / 2 : speed);
    }
    return () => clearTimeout(timer);
  }, [display, deleting, idx, words, speed, pause]);
  return display;
}

function AnimatedBar({ level, delay = 0 }) {
  const [w, setW] = useState(0);
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setW(level), delay); obs.disconnect(); }
    }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [level, delay]);
  return (
    <div ref={ref} style={{ background: "#1a1a1a", borderRadius: 4, height: 6, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${w}%`, background: COLORS.accent, borderRadius: 4, transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)" }} />
    </div>
  );
}

function Section({ id, children }) {
  return (
    <section id={id} style={{ padding: "100px 0", maxWidth: 1100, margin: "0 auto" }}>
      {children}
    </section>
  );
}

function SectionLabel({ text }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
      <div style={{ width: 32, height: 2, background: COLORS.accent }} />
      <span style={{ color: COLORS.accent, fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase" }}>{text}</span>
    </div>
  );
}

function SectionTitle({ children }) {
  return <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: COLORS.text, margin: "0 0 56px", lineHeight: 1.1, fontFamily: "'Syne', sans-serif", letterSpacing: "-0.02em" }}>{children}</h2>;
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("about");
  const [filter, setFilter] = useState("All");
  const [skillTab, setSkillTab] = useState("Frontend");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const typedRole = useTypingEffect(TYPING_ROLES);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");


  const categories = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];
  const filteredProjects = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map((s) => s.toLowerCase());
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActiveSection(id); break; }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async () => {
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      setErrorMsg("Please fill in all fields.");
      return;
    }
    setSending(true);
    setErrorMsg("");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: contactForm.name,
          email: contactForm.email,
          message: contactForm.message,
          title: "Portfolio Contact",
        }
      );
      setSent(true);
    } catch (err) {
      setErrorMsg("Something went wrong. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div style={{ background: COLORS.dark, color: COLORS.text, minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.accent}; border-radius: 2px; }
        html { scroll-behavior: smooth; }
        a { text-decoration: none; color: inherit; }
        ::selection { background: ${COLORS.accent}; color: #000; }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* NAVBAR */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, borderBottom: `1px solid ${COLORS.darkBorder}`, background: "rgba(10,10,10,0.92)", backdropFilter: "blur(20px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 16px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16, height: 64 }}>
          <div onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, letterSpacing: "-0.02em" }}>
            <span style={{ color: COLORS.accent }}>{"<"}</span>
            <span style={{ color: COLORS.text }}>Mowriya.dev</span>
            <span style={{ color: COLORS.accent }}>{"/>"}</span>
          </div>
          <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
            {NAV_LINKS.map((link) => (
              <button key={link} onClick={() => scrollTo(link)} style={{ background: "none", border: "none", cursor: "pointer", color: activeSection === link.toLowerCase() ? COLORS.accent : COLORS.mutedLight, fontSize: 14, fontWeight: 500, transition: "color 0.2s", fontFamily: "inherit" }}>
                {link}
              </button>
            ))}
            <a href="/resume.pdf" download style={{ background: COLORS.accent, color: "#000", borderRadius: 6, padding: "8px 16px", fontSize: 13, fontWeight: 700, fontFamily: "inherit" }}>
              Resume ↓
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "0 16px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${COLORS.darkBorder} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.darkBorder} 1px, transparent 1px)`, backgroundSize: "60px 60px", opacity: 0.4 }} />
        <div style={{ position: "absolute", top: "25%", left: "55%", width: 480, height: 480, background: `radial-gradient(circle, ${COLORS.accent}15 0%, transparent 70%)`, pointerEvents: "none" }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", position: "relative", zIndex: 1, animation: "fadeUp 0.8s ease both" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid ${COLORS.darkBorder}`, borderRadius: 100, padding: "6px 14px", marginBottom: 32, fontSize: 13, color: COLORS.mutedLight }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", display: "inline-block", boxShadow: "0 0 8px #22c55e" }} />
            Open to internships & opportunities
          </div>

          <h1 style={{ fontSize: "clamp(3rem, 8vw, 6.5rem)", fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.04em", fontFamily: "'Syne', sans-serif", marginBottom: 24 }}>
            Mowriya<br />
            <span style={{ WebkitTextStroke: `2px ${COLORS.accent}`, color: "transparent" }}>M</span>
          </h1>

          <div style={{ fontSize: "clamp(1rem, 2vw, 1.3rem)", color: COLORS.mutedLight, marginBottom: 48, fontFamily: "'IBM Plex Mono', monospace", height: 40 }}>
            <span style={{ color: COLORS.accent }}>$ </span>{typedRole}<span style={{ animation: "blink 1s step-end infinite", color: COLORS.accent }}>|</span>
          </div>

          <p style={{ maxWidth: 540, fontSize: 17, lineHeight: 1.8, color: COLORS.textSoft, marginBottom: 48 }}>
            Computer Science and Engineering student passionate about technology, continuous learning, and building meaningful projects. Committed to developing innovative solutions and expanding my knowledge through hands-on experience and real-world challenges.
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("projects")} style={{ background: COLORS.accent, color: "#000", border: "none", borderRadius: 8, padding: "14px 28px", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
              onMouseEnter={e => e.target.style.opacity = "0.85"} onMouseLeave={e => e.target.style.opacity = "1"}>
              View My Work →
            </button>
            <button onClick={() => scrollTo("contact")} style={{ background: "transparent", color: COLORS.text, border: `1px solid ${COLORS.darkBorder}`, borderRadius: 8, padding: "14px 28px", fontSize: 15, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}
              onMouseEnter={e => e.target.style.borderColor = COLORS.accent} onMouseLeave={e => e.target.style.borderColor = COLORS.darkBorder}>
              Get In Touch
            </button>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 64, paddingTop: 40, borderTop: `1px solid ${COLORS.darkBorder}`, justifyContent: "center" }}>
            {[["7+", "Projects Built"], ["4", "Internships"], ["8.9", "CGPA"], ["5", "Certifications"]].map(([n, l]) => (
              <div key={n} style={{ minWidth: 160 }}>
                <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "'Syne', sans-serif", color: COLORS.accent }}>{n}</div>
                <div style={{ fontSize: 13, color: COLORS.mutedLight, marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ padding: "0 16px" }}>

        {/* ABOUT */}
        <Section id="about">
          <SectionLabel text="About Me" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 80, alignItems: "center" }}>
            <div>
              <SectionTitle>Building the web, one component at a time</SectionTitle>
              <p style={{ fontSize: 16, lineHeight: 1.85, color: COLORS.textSoft, marginBottom: 24 }}>
                I am a Computer Science and Engineering student passionate about building modern web applications and exploring new technologies. I enjoy transforming ideas into functional, user-friendly solutions and continuously improving my skills through hands-on projects and practical learning.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.85, color: COLORS.textSoft, marginBottom: 40 }}>
                My interests include web development, software engineering, and emerging technologies that solve real-world problems. I am always eager to learn, take on new challenges, and grow as a developer while creating impactful digital solutions that make a difference.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
                {[["Location", "Tirupattur, Tamil Nadu"], ["Degree", "B.E — CSE (2027)"], ["Email", "mmowriya824@gmail.com"], ["Phone", "8072500236"]].map(([k, v]) => (
                  <div key={k} style={{ background: COLORS.darkCard, border: `1px solid ${COLORS.darkBorder}`, borderRadius: 8, padding: "12px 16px" }}>
                    <div style={{ fontSize: 11, color: COLORS.muted, fontFamily: "'IBM Plex Mono', monospace", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>{k}</div>
                    <div style={{ fontSize: 13, color: COLORS.text, fontWeight: 500, wordBreak: "break-all" }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position: "relative" }}>
              <div style={{ aspectRatio: "4/5", background: `linear-gradient(135deg, #1a1a1a 0%, #111 100%)`, border: `1px solid ${COLORS.darkBorder}`, borderRadius: 16, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12 }}>
                <img src="data:image/jpeg;base64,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" alt="Mowriya M" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
                <div style={{ position: "absolute", bottom: 20, left: 20, right: 20, background: "rgba(10,10,10,0.9)", backdropFilter: "blur(10px)", border: `1px solid ${COLORS.darkBorder}`, borderRadius: 10, padding: "14px 18px" }}>
                  <div style={{ fontSize: 12, color: COLORS.mutedLight, marginBottom: 4 }}>Currently working on</div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: COLORS.text }}>⚡ Full Stack Job Board Platform</div>
                </div>
              </div>
              <div style={{ position: "absolute", top: -12, right: -12, background: COLORS.accent, color: "#000", borderRadius: 8, padding: "8px 14px", fontSize: 12, fontWeight: 700, fontFamily: "'IBM Plex Mono', monospace" }}>CGPA 8.90</div>
            </div>
          </div>

          {/* Soft skills */}
          <div style={{ marginTop: 64, padding: "32px", background: COLORS.darkCard, border: `1px solid ${COLORS.darkBorder}`, borderRadius: 16 }}>
            <div style={{ fontSize: 13, color: COLORS.muted, fontFamily: "'IBM Plex Mono', monospace", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>Soft Skills</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {["Problem Solving", "Team Collaboration", "Time Management", "Adaptability", "Critical Thinking", "Creativity & Innovation", "Continuous Learning"].map(s => (
                <span key={s} style={{ background: `${COLORS.accent}12`, color: COLORS.accent, border: `1px solid ${COLORS.accent}30`, borderRadius: 100, padding: "6px 16px", fontSize: 13, fontWeight: 500 }}>{s}</span>
              ))}
            </div>
          </div>
        </Section>

        {/* SKILLS */}
        <Section id="skills">
          <SectionLabel text="Skills" />
          <SectionTitle>My technical toolkit</SectionTitle>
          <div style={{ display: "flex", gap: 8, marginBottom: 40 }}>
            {Object.keys(SKILLS).map((tab) => (
              <button key={tab} onClick={() => setSkillTab(tab)} style={{ background: skillTab === tab ? COLORS.accent : COLORS.darkCard, color: skillTab === tab ? "#000" : COLORS.mutedLight, border: `1px solid ${skillTab === tab ? COLORS.accent : COLORS.darkBorder}`, borderRadius: 6, padding: "8px 18px", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s" }}>
                {tab}
              </button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {SKILLS[skillTab].map((skill, i) => (
              <div key={skill.name} style={{ background: COLORS.darkCard, border: `1px solid ${COLORS.darkBorder}`, borderRadius: 12, padding: "20px 24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span style={{ fontSize: 15, fontWeight: 500, color: COLORS.text }}>{skill.name}</span>
                  <span style={{ fontSize: 13, fontFamily: "'IBM Plex Mono', monospace", color: COLORS.accent }}>{skill.level}%</span>
                </div>
                <AnimatedBar level={skill.level} delay={i * 80} />
              </div>
            ))}
          </div>
        </Section>

        {/* PROJECTS */}
        <Section id="projects">
          <SectionLabel text="Projects" />
          <SectionTitle>Things I've built</SectionTitle>
          <div style={{ display: "flex", gap: 8, marginBottom: 48, flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)} style={{ background: filter === cat ? COLORS.accent : "transparent", color: filter === cat ? "#000" : COLORS.mutedLight, border: `1px solid ${filter === cat ? COLORS.accent : COLORS.darkBorder}`, borderRadius: 100, padding: "6px 16px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s" }}>
                {cat}
              </button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
            {filteredProjects.map((p) => (
              <div key={p.title} style={{ background: COLORS.darkCard, border: `1px solid ${COLORS.darkBorder}`, borderRadius: 14, padding: 28, transition: "border-color 0.2s, transform 0.2s", cursor: "pointer", position: "relative" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.accent; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.darkBorder; e.currentTarget.style.transform = "translateY(0)"; }}>
                {p.featured && <div style={{ position: "absolute", top: 16, right: 16, background: `${COLORS.accent}22`, color: COLORS.accent, border: `1px solid ${COLORS.accent}44`, borderRadius: 100, padding: "3px 10px", fontSize: 11, fontWeight: 600, fontFamily: "'IBM Plex Mono', monospace" }}>Featured</div>}
                <div style={{ background: `${COLORS.accent}15`, color: COLORS.accent, borderRadius: 6, padding: "4px 10px", fontSize: 11, fontWeight: 600, fontFamily: "'IBM Plex Mono', monospace", display: "inline-block", marginBottom: 16 }}>{p.category}</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: COLORS.text, marginBottom: 10, fontFamily: "'Syne', sans-serif" }}>{p.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.75, color: COLORS.textSoft, marginBottom: 20 }}>{p.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
                  {p.tags.map((t) => (
                    <span key={t} style={{ background: "#1a1a1a", color: COLORS.mutedLight, borderRadius: 4, padding: "3px 8px", fontSize: 12, fontFamily: "'IBM Plex Mono', monospace" }}>{t}</span>
                  ))}
                </div>
                <a href={p.github} target="_blank" rel="noreferrer" style={{ color: COLORS.mutedLight, fontSize: 13, transition: "color 0.15s" }}
                  onMouseEnter={e => e.target.style.color = COLORS.accent} onMouseLeave={e => e.target.style.color = COLORS.mutedLight}>
                  View on GitHub ↗
                </a>
              </div>
            ))}
          </div>
        </Section>

        {/* EXPERIENCE */}
        <Section id="experience">
          <SectionLabel text="Experience" />
          <SectionTitle>Internships & work</SectionTitle>
          <div style={{ position: "relative", paddingLeft: 32 }}>
            <div style={{ position: "absolute", left: 8, top: 0, bottom: 0, width: 2, background: `linear-gradient(to bottom, ${COLORS.accent}, ${COLORS.accent}00)`, borderRadius: 2 }} />
            {EXPERIENCE.map((exp) => (
              <div key={`${exp.company}-${exp.role}`} style={{ position: "relative", marginBottom: 40 }}>
                <div style={{ position: "absolute", left: -28, top: 6, width: 12, height: 12, borderRadius: "50%", background: COLORS.accent, border: `3px solid ${COLORS.dark}` }} />
                <div style={{ background: COLORS.darkCard, border: `1px solid ${COLORS.darkBorder}`, borderRadius: 14, padding: 28 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
                    <div>
                      <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.text, fontFamily: "'Syne', sans-serif", marginBottom: 4 }}>{exp.role}</h3>
                      <div style={{ fontSize: 15, color: COLORS.accent, fontWeight: 500 }}>{exp.company} <span style={{ fontSize: 12, color: COLORS.muted, fontWeight: 400 }}>· {exp.type}</span></div>
                    </div>
                    <div style={{ fontSize: 13, color: COLORS.mutedLight, fontFamily: "'IBM Plex Mono', monospace", textAlign: "right" }}>{exp.period}</div>
                  </div>
                  <ul style={{ paddingLeft: 0, listStyle: "none" }}>
                    {exp.points.map((pt, j) => (
                      <li key={j} style={{ display: "flex", gap: 10, fontSize: 14, lineHeight: 1.75, color: COLORS.textSoft, marginBottom: 8 }}>
                        <span style={{ color: COLORS.accent, flexShrink: 0, marginTop: 2 }}>▸</span>{pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* EDUCATION + CERTS */}
        <Section id="education">
          <SectionLabel text="Education & Certifications" />
          <SectionTitle>Academic background</SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 32, alignItems: "start" }}>
            <div>
              {EDUCATION.map((edu) => (
                <div key={edu.school} style={{ background: COLORS.darkCard, border: `1px solid ${COLORS.darkBorder}`, borderRadius: 14, padding: 24, marginBottom: 16 }}>
                  <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                    <div style={{ fontSize: 36, lineHeight: 1, flexShrink: 0 }}>{edu.icon}</div>
                    <div>
                      <h3 style={{ fontSize: 15, fontWeight: 700, color: COLORS.text, marginBottom: 6, fontFamily: "'Syne', sans-serif" }}>{edu.degree}</h3>
                      <div style={{ fontSize: 13, color: COLORS.accent, marginBottom: 8 }}>{edu.school}</div>
                      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 12, color: COLORS.mutedLight, fontFamily: "'IBM Plex Mono', monospace" }}>{edu.period}</span>
                        <span style={{ fontSize: 13, color: COLORS.accent, fontWeight: 700 }}>{edu.grade}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Syne', sans-serif", color: COLORS.text, marginBottom: 20 }}>Certifications</h3>
              {CERTS.map((cert) => (
                <div key={cert.name} style={{ background: COLORS.darkCard, border: `1px solid ${COLORS.darkBorder}`, borderRadius: 10, padding: "14px 18px", marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500, color: COLORS.text, marginBottom: 4 }}>{cert.name}</div>
                      <div style={{ fontSize: 12, color: COLORS.mutedLight }}>{cert.issuer}</div>
                    </div>
                    <span style={{ fontSize: 12, fontFamily: "'IBM Plex Mono', monospace", color: COLORS.accent, flexShrink: 0 }}>{cert.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* CONTACT */}
        <Section id="contact">
          <SectionLabel text="Contact" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
            <div>
              <SectionTitle>Let's connect and build together</SectionTitle>
              <p style={{ fontSize: 16, lineHeight: 1.85, color: COLORS.textSoft, marginBottom: 40 }}>
                I'm actively looking for internship opportunities and exciting projects. Whether you have a role in mind, a project idea, or just want to say hi — I'd love to hear from you!
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {[
                  ["📧", "Email", "mmowriya824@gmail.com", `mailto:mmowriya824@gmail.com`],
                  ["📱", "Phone", "8072500236", "tel:8072500236"],
                  ["💼", "LinkedIn", "mowriya-moorthi", "http://www.linkedin.com/in/mowriya-moorthi"],
                  ["🐙", "GitHub", "MowriyaMoorthi", "https://github.com/MowriyaMoorthi"],
                  ["📍", "Location", "Tirupattur, Tamil Nadu – 635601", null],
                ].map(([icon, label, val, href]) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 40, height: 40, background: `${COLORS.accent}15`, border: `1px solid ${COLORS.accent}33`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{icon}</div>
                    <div>
                      <div style={{ fontSize: 11, color: COLORS.muted, fontFamily: "'IBM Plex Mono', monospace", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 2 }}>{label}</div>
                      {href
                        ? <a href={href} target="_blank" rel="noreferrer" style={{ fontSize: 14, color: COLORS.text, fontWeight: 500, transition: "color 0.15s" }}
                            onMouseEnter={e => e.target.style.color = COLORS.accent} onMouseLeave={e => e.target.style.color = COLORS.text}>{val}</a>
                        : <div style={{ fontSize: 14, color: COLORS.text, fontWeight: 500 }}>{val}</div>
                      }
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              {sent ? (
                <div style={{ background: `${COLORS.accent}12`, border: `1px solid ${COLORS.accent}33`, borderRadius: 14, padding: 40, textAlign: "center" }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                  <h3 style={{ fontSize: 22, fontFamily: "'Syne', sans-serif", fontWeight: 700, color: COLORS.text, marginBottom: 10 }}>Message sent!</h3>
                  <p style={{ color: COLORS.textSoft, fontSize: 15 }}>Thanks for reaching out! I'll get back to you as soon as possible.</p>
                </div>
              ) : (
                <div style={{ background: COLORS.darkCard, border: `1px solid ${COLORS.darkBorder}`, borderRadius: 14, padding: 32 }}>
                  {[["Your Name", "name", "text", "Your name"], ["Your Email", "email", "email", "your@email.com"]].map(([label, key, type, ph]) => (
                    <div key={key} style={{ marginBottom: 20 }}>
                      <label style={{ display: "block", fontSize: 13, color: COLORS.mutedLight, marginBottom: 8, fontWeight: 500 }}>{label}</label>
                      <input type={type} placeholder={ph} value={contactForm[key]} onChange={e => setContactForm(f => ({ ...f, [key]: e.target.value }))}
                        style={{ width: "100%", background: "#0f0f0f", border: `1px solid ${COLORS.darkBorder}`, borderRadius: 8, padding: "12px 16px", fontSize: 15, color: COLORS.text, fontFamily: "inherit", outline: "none" }}
                        onFocus={e => e.target.style.borderColor = COLORS.accent} onBlur={e => e.target.style.borderColor = COLORS.darkBorder} />
                    </div>
                  ))}
                  <div style={{ marginBottom: 24 }}>
                    <label style={{ display: "block", fontSize: 13, color: COLORS.mutedLight, marginBottom: 8, fontWeight: 500 }}>Message</label>
                    <textarea rows={5} placeholder="Tell me about your project or opportunity..." value={contactForm.message} onChange={e => setContactForm(f => ({ ...f, message: e.target.value }))}
                      style={{ width: "100%", background: "#0f0f0f", border: `1px solid ${COLORS.darkBorder}`, borderRadius: 8, padding: "12px 16px", fontSize: 15, color: COLORS.text, fontFamily: "inherit", resize: "vertical", outline: "none" }}
                      onFocus={e => e.target.style.borderColor = COLORS.accent} onBlur={e => e.target.style.borderColor = COLORS.darkBorder} />
                  </div>
                  {errorMsg && <div style={{ color: "#ff6b6b", fontSize: 13, marginBottom: 12 }}>{errorMsg}</div>}
                  <button onClick={handleSubmit} disabled={sending} style={{ width: "100%", background: sending ? "#888" : COLORS.accent, color: "#000", border: "none", borderRadius: 8, padding: "14px", fontSize: 15, fontWeight: 700, cursor: sending ? "not-allowed" : "pointer", fontFamily: "inherit", transition: "opacity 0.15s" }}
                    onMouseEnter={e => { if(!sending) e.target.style.opacity = "0.85"; }} onMouseLeave={e => e.target.style.opacity = "1"}>
                    {sending ? "Sending..." : "Send Message →"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </Section>
      </div>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${COLORS.darkBorder}`, padding: "32px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18 }}>
            <span style={{ color: COLORS.accent }}>{"<"}</span>Mowriya.dev<span style={{ color: COLORS.accent }}>{"/>"}</span>
          </div>
          <div style={{ fontSize: 14, color: COLORS.muted }}>
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            {NAV_LINKS.slice(0, 4).map((link) => (
              <button key={link} onClick={() => scrollTo(link)} style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.muted, fontSize: 13, fontFamily: "inherit" }}
                onMouseEnter={e => e.target.style.color = COLORS.accent} onMouseLeave={e => e.target.style.color = COLORS.muted}>
                {link}
              </button>
            ))}
          </div>
        </div>
        <div style={{ textAlign: "center", marginTop: 24, fontSize: 12, color: COLORS.muted }}>© 2025 Mowriya M. All rights reserved.</div>
      </footer>
    </div>
  );
}
