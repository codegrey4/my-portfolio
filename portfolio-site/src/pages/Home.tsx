import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Terminal,
  Gamepad2,
  Trophy,
  Mail,
  Activity,
  Crosshair,
  Zap,
  Target,
  Linkedin,
  Github,
  ExternalLink,
  Play,
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
} from "lucide-react";
// Full-colour logos (MIT-licensed, from the Devicon set). Files live in src/assets/logos.
import pythonLogo from "../assets/logos/python.svg";
import mysqlLogo from "../assets/logos/mysql.svg";
import html5Logo from "../assets/logos/html5.svg";
import javascriptLogo from "../assets/logos/javascript.svg";
import { projects, type Project } from "../data/projects";

// ── Editable content ──────────────────────────────────────────────
/** File name shown on the hero code card. */
const INTRO_FILENAME = "about_me.py";
const TYPING_SPEED = "48 WPM";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Sports", href: "#sports" },
  { name: "Contact", href: "#contact" },
];

const SPORTS_IMAGES = [
  "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80",
  "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=600&q=80",
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=80",
];


type Logo = { src: string; alt: string };

const skills: { name: string; logos: Logo[]; desc: string; learning?: boolean }[] = [
  { name: "Python", logos: [{ src: pythonLogo, alt: "Python logo" }], desc: "Logic & Automation" },
  { name: "SQL", logos: [{ src: mysqlLogo, alt: "MySQL logo" }], desc: "Data Management" },
  {
    name: "HTML/CSS",
    logos: [
      { src: html5Logo, alt: "HTML5 logo" },
    ],
    desc: "Structure & Style",
  },
  { name: "JavaScript", logos: [{ src: javascriptLogo, alt: "JavaScript logo" }], desc: "Currently Learning", learning: true },
];

const LOGO_SIZE = 32; // every logo is drawn in the same square so they all look the same size

const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
};

export default function Home() {
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      let current = "";
      document.querySelectorAll<HTMLElement>("section[id]").forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) current = section.id;
      });
      // At the very bottom, highlight the last section (Contact) even if it is too short to reach the top.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen w-full bg-background text-foreground overflow-x-hidden font-sans selection:bg-primary/30 selection:text-primary">
      {/* Background effects */}
      <div
        className="fixed inset-0 pointer-events-none z-[-1] opacity-[0.04]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
        }}
      ></div>
      <div className="fixed inset-0 pointer-events-none z-[-2] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>

      {/* ── STICKY NAV ── */}
      <header className="fixed top-0 w-full z-50 border-b-2 border-primary bg-background/70 backdrop-blur-md">
        <nav className="w-full px-4 md:px-8 h-16 flex items-center justify-between gap-2">
          <a
            href="#home"
            onClick={(e) => { setMenuOpen(false); scrollTo(e, "#home"); }}
            aria-label="KS, back to top"
            className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-serif font-bold text-lg shrink-0 hover:opacity-90 transition-opacity"
          >
            KS
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden md:flex items-center gap-3">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => scrollTo(e, item.href)}
                  className={`whitespace-nowrap text-[13px] font-mono uppercase tracking-[0.1em] px-2.5 py-1.5 rounded transition-colors duration-200 ${
                    activeSection === item.href.slice(1)
                      ? "text-primary bg-primary/10 border-b-2 border-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>
            <a
              href="/work/"
              className="whitespace-nowrap text-[11px] sm:text-[13px] font-mono uppercase tracking-[0.05em] sm:tracking-[0.1em] px-3 py-1.5 rounded-full bg-[#1b2a4a] border border-[#2f4672] transition-colors duration-200 text-[#dbe6f5] hover:bg-[#24386a] hover:text-white"
            >
              Websites ↗
            </a>
            <button
              type="button"
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-border/60 text-foreground"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-md px-4 py-3 flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => { setMenuOpen(false); scrollTo(e, item.href); }}
                className={`font-mono text-sm uppercase tracking-[0.1em] py-3 ${
                  activeSection === item.href.slice(1) ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="w-full px-4 md:px-8 pt-16">
        {/* ── HERO ── */}
        <section
          id="home"
          className="min-h-[84vh] flex flex-col justify-center relative overflow-hidden pt-10 pb-16 lg:py-0"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center w-full max-w-7xl">
            {/* Left — name + tagline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-mono rounded border border-primary/20">
                  STATUS: ONLINE
                </span>
                <span className="text-muted-foreground font-mono text-xs flex items-center gap-1">
                  <span className="text-primary">📍</span> UAE
                </span>
              </div>

              <h1
                className="leading-[0.9] mb-6"
                style={{ fontFamily: "'Archivo', 'Space Grotesk', sans-serif", fontWeight: 900, fontStretch: "125%" }}
              >
                <span
                  className="block text-[clamp(2.8rem,14vw,5.5rem)] lg:text-[clamp(3rem,6.2vw,6rem)]"
                  style={{ color: "#eef2f6", letterSpacing: "-0.02em" }}
                >
                  KHADIJA
                </span>
                <span
                  className="block text-[clamp(2.8rem,14vw,5.5rem)] lg:text-[clamp(3rem,6.2vw,6rem)]"
                  style={{ color: "transparent", WebkitTextStroke: "2px #8fb0cf", letterSpacing: "-0.02em" }}
                >
                  SHIRAZ
                </span>
              </h1>

              <div className="font-mono text-base md:text-xl text-muted-foreground mb-8 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-primary shrink-0" />
                <span>Software Developer</span>
                <span className="inline-block w-3 h-6 bg-primary animate-pulse ml-1"></span>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-base text-muted-foreground max-w-lg"
              >
                Building worlds through code. Operating at the intersection of logical precision
                and creative ambition. Ready to compile the future.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.8 }}
                className="mt-7"
              >
                <a
                  href="/work/"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3 font-mono text-sm font-bold transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-12px_rgba(100,149,237,0.6)]"
                >
                  Get a website
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.div>
            </motion.div>

            {/* Right — terminal card (now also shown on phones, below the name) */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
              className="flex flex-col gap-4 items-stretch sm:items-start lg:items-end"
            >
              <div className="w-full sm:max-w-sm rounded-xl border border-border bg-card/80 backdrop-blur overflow-hidden shadow-[0_0_40px_rgba(100,149,237,0.08)]">
                <div className="flex items-center gap-2 px-4 py-3 bg-background/60 border-b border-border">
                  <span className="w-3 h-3 rounded-full bg-red-500/70"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/70"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500/70"></span>
                  <span className="font-mono text-xs text-muted-foreground ml-2">{INTRO_FILENAME}</span>
                </div>
                <div className="p-5 font-mono text-[13px] sm:text-sm leading-7">
                  <div>
                    <span className="text-blue-400">class</span>{" "}
                    <span className="text-green-400">Profile</span>
                    <span className="text-muted-foreground">:</span>
                  </div>
                  <div className="ml-4">
                    <span className="text-blue-400">def</span>{" "}
                    <span className="text-yellow-300">__init__</span>
                    <span className="text-muted-foreground">(self):</span>
                  </div>
                  <CodeLine name="age" value={<span className="text-green-300">18</span>} />
                  <CodeLine name="role" value={<Str>"Dev + Athlete"</Str>} />
                  <CodeLine
                    name="langs"
                    value={
                      <>
                        <span className="text-muted-foreground">[</span>
                        <Str>"Python"</Str>
                        <span className="text-muted-foreground">, </span>
                        <Str>"SQL"</Str>
                        <span className="text-muted-foreground">]</span>
                      </>
                    }
                  />
                  <CodeLine name="goal" value={<Str>"Software Dev"</Str>} />
                  <div className="mt-2 flex items-center gap-1">
                    <span className="text-primary">{">"}</span>
                    <span className="text-muted-foreground">_</span>
                    <span className="inline-block w-2 h-4 bg-primary animate-pulse"></span>
                  </div>
                </div>
              </div>

              <a
                href="/work/"
                className="group block w-full sm:max-w-sm rounded-xl overflow-hidden border border-border relative transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)]"
              >
                <img
                  src="/work/brewaura.webp"
                  alt="Brew Aura, a sample café website"
                  className="w-full h-36 object-cover opacity-70 transition-all duration-500 group-hover:opacity-90 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-xs text-foreground [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]">
                  <span>// Need a website? See what I build →</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            </motion.div>
          </div>
        </section>


        {/* ── ABOUT: full-bleed photo with the profile dashboard overlapping it ── */}
        <section id="about" className="relative -mx-4 md:-mx-8 scroll-mt-16">
          <div className="relative isolate overflow-hidden min-h-[88svh] md:min-h-[78vh] flex items-start md:items-center">
            <img
              src="/about-scene.webp"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 -z-20 h-full w-full object-cover object-[72%_50%] md:object-center"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-background/95 via-background/60 to-background/20 md:bg-gradient-to-r md:from-background md:via-background/55 md:to-background/10" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-background to-transparent" />
            <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-background to-transparent" />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-6xl mx-auto px-4 md:px-8 pt-24 pb-44 md:pt-20 md:pb-52"
            >
              <p className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground mb-5">
                Get to know me <span className="h-px w-14 bg-muted-foreground/40" />
              </p>
              <h2
                className="leading-[0.95] mb-6 text-[3.4rem] sm:text-7xl md:text-[5.5rem]"
                style={{ fontFamily: "'Archivo', 'Space Grotesk', sans-serif", fontWeight: 900, fontStretch: "125%" }}
              >
                About{" "}
                <span className="text-transparent" style={{ WebkitTextStroke: "2px hsl(210 35% 62%)" }}>
                  Me
                </span>
              </h2>
              <p className="max-w-md text-base sm:text-lg text-foreground/80 leading-relaxed">
                I'm an IT student with a relentless drive for technology and competition. Whether
                I'm debugging logic, designing interactive experiences, or running plays on the
                basketball court, I play to win.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  onClick={(e) => scrollTo(e, "#projects")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#eef2f6] text-[#121316] px-6 py-3 text-sm font-medium transition-transform hover:scale-105"
                >
                  Explore my work <ArrowDown className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => scrollTo(e, "#contact")}
                  className="inline-flex items-center gap-2 rounded-full border border-foreground/40 text-foreground px-6 py-3 text-sm font-medium transition-colors hover:bg-foreground/10"
                >
                  Contact me <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Profile dashboard, pulled up over the photo */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="relative z-10 -mt-32 md:-mt-40 px-4 md:px-8"
          >
            <div className="max-w-6xl mx-auto rounded-[28px] bg-[#16181B]/80 backdrop-blur-xl ring-1 ring-white/[0.08] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] p-6 md:p-8 grid gap-8 lg:grid-cols-[auto_1px_1.2fr_1.1fr] lg:items-center">
              <div className="flex lg:flex-col items-center gap-5 lg:gap-4 lg:px-6 text-center">
                <div className="grid h-24 w-24 shrink-0 place-items-center rounded-full ring-2 ring-primary/70 shadow-[0_0_40px_-6px_hsl(210_35%_55%/0.6)] bg-background font-serif font-bold text-3xl">
                  KS
                </div>
                <div className="text-left lg:text-center">
                  <p className="font-semibold tracking-wide uppercase text-sm">Khadija Shiraz</p>
                  <p className="text-sm text-muted-foreground mt-1">Software Developer</p>
                  <span className="mt-3 hidden lg:block mx-auto h-0.5 w-10 bg-primary/70" />
                </div>
              </div>

              <div aria-hidden="true" className="hidden lg:block h-full w-px bg-white/10" />

              <div>
                <h3 className="text-2xl font-semibold">Hi, I'm Khadija 👋</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  Still leveling up as a dev: building things, picking up new languages, and having a ton
                  of fun turning random ideas into working projects. I also build websites for small
                  businesses, clean, fast, and actually made to bring in customers.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Web Development", "Python", "SQL"].map((t) => (
                    <span key={t} className="rounded-full bg-white/[0.06] px-3.5 py-1.5 text-xs text-foreground/80">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Typing speed", value: TYPING_SPEED, icon: <Activity /> },
                  { label: "Accuracy", value: "97%", icon: <Target /> },
                  { label: "Current level", value: "Lvl 18", icon: <Zap /> },
                  { label: "Class", value: "Dev/Athlete", icon: <Crosshair /> },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
                    className="rounded-2xl bg-white/[0.04] p-4 transition-colors duration-300 hover:bg-white/[0.07]"
                  >
                    <div className="text-primary mb-3 w-5 h-5">{stat.icon}</div>
                    <div className="text-xl font-bold font-mono text-foreground">{stat.value}</div>
                    <div className="mt-1 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="py-16 md:py-20 max-w-6xl mx-auto relative">
          <h2 className="text-3xl font-bold mb-12 font-mono text-center">{"System_Capabilities"}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className={`p-6 rounded-xl border ${
                  skill.learning ? "border-dashed border-primary/50 bg-primary/5" : "border-border bg-card"
                } hover:-translate-y-2 hover:border-primary/50 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)] transition-[translate,box-shadow,border-color] duration-300`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3 h-10">
                    {skill.logos.map((l) => (
                      <img key={l.alt} src={l.src} alt={l.alt} width={LOGO_SIZE} height={LOGO_SIZE} className="object-contain" />
                    ))}
                  </div>
                  {skill.learning && (
                    <span className="text-[10px] uppercase font-mono px-2 py-1 bg-primary/20 text-primary rounded-full animate-pulse">
                      Loading...
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
                <p className="text-sm text-muted-foreground font-mono">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── PROJECTS ── (cards come from src/data/projects.tsx) */}
        <section id="projects" className="py-16 md:py-20 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 font-mono text-center">{"Featured_Projects"}</h2>
          <div className="flex flex-col gap-8">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </section>

        {/* ── SPORTS ── */}
        <section id="sports" className="py-16 md:py-20 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 font-mono text-center">{"AFK_Activities"}</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Basketball",
                icon: <Trophy className="w-6 h-6" />,
                desc: "Court vision translates to code vision. Always playing to win.",
                img: SPORTS_IMAGES[0],
              },
              {
                title: "Running",
                icon: <Zap className="w-6 h-6" />,
                desc: "Endurance training for the long debugging sessions.",
                img: SPORTS_IMAGES[1],
              },
              {
                title: "Gaming",
                icon: <Gamepad2 className="w-6 h-6" />,
                desc: "Analysing mechanics while enjoying the narrative.",
                img: SPORTS_IMAGES[2],
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-xl overflow-hidden border border-border hover:border-primary/40 transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-2 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)]"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card"></div>
                </div>
                <div className="p-6 bg-card">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold">{item.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm font-mono">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="py-16 md:py-20 pb-24 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="group relative overflow-hidden rounded-3xl bg-primary text-white px-5 sm:px-10 py-14 md:py-16 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.8)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_32px_60px_-28px_rgba(0,0,0,0.9)]">
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#dbe6f5]/20 transition-transform duration-500 group-hover:scale-110" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 h-56 w-56 rounded-full bg-[#8fb0cf]/45 transition-transform duration-500 group-hover:scale-110" />
            <div className="relative">
            <h2 className="text-[clamp(1.2rem,6.2vw,1.875rem)] font-bold mb-6 font-mono">{"Initiate_Connection"}</h2>
            <p className="text-white/75 mb-10">
              Ready to collaborate on the next big project? My inbox is open.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap">
              {[
                { label: "Gmail", href: "mailto:khadijashiraz454@gmail.com", icon: <Mail className="w-5 h-5" /> },
                {
                  label: "LinkedIn",
                  href: "https://www.linkedin.com/in/khadija-s",
                  icon: <Linkedin className="w-5 h-5" />,
                },
                { label: "GitHub", href: "https://github.com/codegrey4", icon: <Github className="w-5 h-5" /> },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-[#eef2f6] text-[#121316] font-mono font-bold rounded-full hover:bg-white hover:scale-105 transition-all group"
                >
                  {c.icon}
                  {c.label}
                </a>
              ))}
            </div>
            </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="border-t border-border/40 bg-card/30 backdrop-blur-sm py-8">
        <div className="max-w-[calc(72rem+4rem)] mx-auto px-4 md:px-8 flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4 font-mono text-sm text-muted-foreground">
          <p className="opacity-50">{"// End of file"}</p>
          <p>© {new Date().getFullYear()} Khadija Shiraz</p>
        </div>
      </footer>
    </div>
  );
}

// ── Small helpers ─────────────────────────────────────────────────

function Str({ children }: { children: React.ReactNode }) {
  return <span className="text-amber-300">{children}</span>;
}

function CodeLine({ name, value }: { name: string; value: React.ReactNode }) {
  return (
    <div className="ml-8">
      <span className="text-muted-foreground">self.</span>
      <span className="text-orange-300">{name}</span> <span className="text-muted-foreground">= </span>
      {value}
    </div>
  );
}

const ACCENTS = {
  red: {
    bar: "bg-gradient-to-r from-red-500 via-red-400/60 to-primary/40",
    box: "bg-red-500/10 text-red-400 border-red-500/20",
    text: "text-red-400",
    tag: "bg-red-500/5 border-red-500/25 text-red-400",
    solid: "bg-red-400 hover:bg-red-300",
    btn: "border-red-500/40 hover:border-red-400 hover:text-red-400 hover:bg-red-500/10",
    card: "border-red-500/25 shadow-[0_0_30px_rgba(239,68,68,0.10)] hover:border-red-500/50 hover:shadow-[0_0_45px_rgba(239,68,68,0.22)]",
  },
  blue: {
    bar: "bg-gradient-to-r from-[#569cd6] via-[#569cd6]/60 to-primary/30",
    box: "bg-[#569cd6]/10 text-[#569cd6] border-[#569cd6]/25",
    text: "text-[#569cd6]",
    tag: "bg-[#569cd6]/5 border-[#569cd6]/25 text-[#569cd6]",
    solid: "bg-[#569cd6] hover:bg-[#7ab3e3]",
    btn: "border-[#569cd6]/40 hover:border-[#569cd6] hover:text-[#569cd6] hover:bg-[#569cd6]/10",
    card: "border-[#569cd6]/25 shadow-[0_0_30px_rgba(86,156,214,0.10)] hover:border-[#569cd6]/50 hover:shadow-[0_0_45px_rgba(86,156,214,0.22)]",
  },
  green: {
    bar: "bg-gradient-to-r from-[#4ec9b0] via-[#4ec9b0]/60 to-primary/30",
    box: "bg-[#4ec9b0]/10 text-[#4ec9b0] border-[#4ec9b0]/25",
    text: "text-[#4ec9b0]",
    tag: "bg-[#4ec9b0]/5 border-[#4ec9b0]/25 text-[#4ec9b0]",
    solid: "bg-[#4ec9b0] hover:bg-[#72dac5]",
    btn: "border-[#4ec9b0]/40 hover:border-[#4ec9b0] hover:text-[#4ec9b0] hover:bg-[#4ec9b0]/10",
    card: "border-[#4ec9b0]/25 shadow-[0_0_30px_rgba(78,201,176,0.10)] hover:border-[#4ec9b0]/50 hover:shadow-[0_0_45px_rgba(78,201,176,0.22)]",
  },
};

function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  const a = ACCENTS[p.accent];
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative rounded-2xl border bg-card overflow-hidden transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 ${a.card}`}
    >
      <div className={`h-1 w-full ${a.bar}`}></div>

      <div className="p-6 sm:p-8 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${a.box}`}>
                {p.icon}
              </div>
              <h3 className="text-2xl font-bold">{p.title}</h3>
            </div>
            <p className="text-muted-foreground font-mono text-sm">{p.subtitle}</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-mono px-3 py-1 border rounded-full ${a.box}`}>{p.date}</span>
            <span className="text-xs font-mono px-3 py-1 bg-card border border-border rounded-full text-muted-foreground">
              {p.kind}
            </span>
          </div>
        </div>

        <p className="text-muted-foreground leading-relaxed mb-8 max-w-3xl">{p.description}</p>

        {p.features && p.features.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {p.features.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-start gap-3 p-4 bg-background rounded-lg border border-border/60"
              >
                <div className={`${f.highlight ? a.text : "text-primary"} mt-0.5 shrink-0`}>{f.icon}</div>
                <div>
                  <div className="text-sm font-bold mb-0.5">{f.label}</div>
                  <div className="text-xs text-muted-foreground font-mono">{f.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-border/40">
          <div className="flex flex-wrap gap-2">
            {p.tech.map((tech) => (
              <span key={tech} className={`text-xs font-mono px-3 py-1 border rounded ${a.tag}`}>
                {tech}
              </span>
            ))}
            {p.extraBadge && (
              <span className="text-xs font-mono px-3 py-1 bg-green-500/5 border border-green-500/20 text-green-400 rounded flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"></span>
                {p.extraBadge}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 text-xs font-mono px-4 py-2 border rounded text-muted-foreground transition-colors group ${a.btn}`}
              >
                <Github className="w-3.5 h-3.5" />
                View on GitHub
                <ExternalLink className="w-3 h-3 opacity-50" />
              </a>
            )}
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 text-xs font-mono px-4 py-2 text-background rounded transition-colors font-bold ${a.solid}`}
              >
                {p.demoLabel ? <Play className="w-3.5 h-3.5" /> : <ExternalLink className="w-3.5 h-3.5" />}
                {p.demoLabel ?? "Live Demo"}
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
