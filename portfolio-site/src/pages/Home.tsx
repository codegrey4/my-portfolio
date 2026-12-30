import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Terminal,
  Gamepad2,
  Trophy,
  Mail,
  Zap,
  Linkedin,
  Github,
  Play,
  ArrowUpRight,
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
const TYPING_SPEED = "48 WPM";

const navItems = [
  { name: "About", href: "#about" },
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      let current = "";
      document.querySelectorAll<HTMLElement>("section[id]").forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) current = section.id;
      });
      // At the very bottom, highlight the last section (Contact) even if it is too short to reach the top.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
      setActiveSection(current);
      setScrolled(window.scrollY > 24);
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
      <header
        className={`fixed top-0 w-full z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || menuOpen
            ? "border-b-2 border-primary bg-background/70 backdrop-blur-md"
            : "border-b border-white/10 bg-transparent"
        }`}
      >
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
                      ? "text-white bg-primary/20 border-b-2 border-[#B7C1EC]"
                      : scrolled
                        ? "text-white/80 hover:text-white"
                        : "text-white hover:text-[#B7C1EC] [text-shadow:0_1px_8px_rgba(0,0,0,0.85)]"
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>
            <a
              href="/work/"
              className="whitespace-nowrap text-[11px] sm:text-[13px] font-mono font-medium uppercase tracking-[0.05em] sm:tracking-[0.1em] px-3 py-1.5 rounded-full bg-[#1b2a4a] border border-[#3d5a94] transition-colors duration-200 text-white hover:bg-[#24386a] hover:text-white"
            >
              Websites ↗
            </a>
            <button
              type="button"
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-[#3A4577] bg-[#1B2347] text-[#f4efe6] transition-colors duration-200 hover:bg-[#2A3460]"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="md:hidden border-t border-[#2D365F] bg-gradient-to-b from-[#131a33]/95 to-[#0b1022]/95 backdrop-blur-md px-4 pt-2 pb-4 flex flex-col">
            {navItems.map((item) => {
              const active = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => { setMenuOpen(false); scrollTo(e, item.href); }}
                  className={`font-mono text-sm uppercase tracking-[0.14em] py-3.5 px-3 -mx-1 rounded-lg border-l-2 transition-colors ${
                    active
                      ? "text-[#f4efe6] bg-[#2A3460]/50 border-[#B7C1EC]"
                      : "text-[#A9B1D1] border-transparent hover:text-[#f4efe6]"
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </div>
        )}
      </header>

      <main className="w-full px-4 md:px-8 pt-16">
        {/* ── HERO: full-bleed workspace photo, text on the left, "latest build" card layered on the right ── */}
        <section
          id="home"
          className="relative isolate -mx-4 md:-mx-8 -mt-16 overflow-hidden min-h-[100svh] flex flex-col bg-[#131a33]"
        >
          <img
            src="/hero-workspace.webp"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className="absolute inset-x-0 bottom-0 lg:top-0 -z-20 w-full h-[58svh] lg:h-full object-cover object-[63%_center] lg:object-[center_center]"
          />
          <div className="absolute inset-x-0 top-0 h-28 -z-10 bg-gradient-to-b from-[#0b1022]/85 to-transparent"></div>
          {/* readability + mood: ink-indigo wash on the left, fade into the page at the bottom */}
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#131a33_0%,#131a33_38%,rgba(19,26,51,0.55)_56%,rgba(19,26,51,0)_74%,rgba(19,26,51,0.2)_100%)] lg:bg-[linear-gradient(to_right,rgba(19,26,51,0.92)_0%,rgba(19,26,51,0.7)_28%,rgba(19,26,51,0.12)_52%,rgba(19,26,51,0)_68%)]"></div>
          <div className="absolute inset-x-0 bottom-0 h-40 -z-10 bg-gradient-to-t from-background to-transparent"></div>

          <div className="relative flex-1 flex items-start lg:items-center w-full px-4 md:px-8 pt-24 pb-12 lg:pt-24 lg:pb-28">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full lg:max-w-[46rem]"
            >
              <div className="flex flex-wrap items-center gap-3 mb-5 font-mono text-xs tracking-wide">
                <span className="flex items-center gap-2 text-[#A9B1D1]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  STATUS: ONLINE
                </span>
                <span className="text-white/25">|</span>
                <span className="text-[#cfd6ee] flex items-center gap-1.5">
                  <span aria-hidden="true">📍</span> UAE
                </span>
              </div>

              <h1
                className="leading-[0.9] mb-6"
                style={{ fontFamily: "'Archivo', 'Space Grotesk', sans-serif", fontWeight: 900, fontStretch: "125%" }}
              >
                <span
                  className="block text-[clamp(2.8rem,14vw,5.5rem)] lg:text-[clamp(3rem,6.2vw,6rem)]"
                  style={{ color: "#f4efe6", letterSpacing: "-0.02em" }}
                >
                  KHADIJA
                </span>
                <span
                  className="block text-[clamp(2.8rem,14vw,5.5rem)] lg:text-[clamp(3rem,6.2vw,6rem)]"
                  style={{ color: "transparent", WebkitTextStroke: "2.5px #B7C1EC", letterSpacing: "-0.02em" }}
                >
                  SHIRAZ
                </span>
              </h1>

              <div className="font-mono text-base md:text-xl text-[#cfd6ee] mb-5 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-[#A9B1D1] shrink-0" />
                <span>Software Developer</span>
                <span className="inline-block w-3 h-6 bg-[#A9B1D1] animate-pulse ml-1"></span>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-base text-[#b9c0dc] max-w-lg"
              >
                Building worlds through code. Operating at the intersection of logical precision
                and creative ambition. Ready to compile the future.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.8 }}
                className="mt-7 flex flex-wrap items-center gap-3"
              >
                <a
                  href="/work/"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#D8D2C7] text-[#131a33] px-7 py-3 font-mono text-sm font-bold transition-all duration-300 hover:-translate-y-1 hover:bg-[#ece6da] hover:shadow-[0_14px_30px_-12px_rgba(169,177,209,0.55)]"
                >
                  Get a website
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll cue */}
          <a
            href="#about"
            onClick={(e) => scrollTo(e, "#about")}
            aria-label="Scroll to About"
            className="hidden lg:flex absolute bottom-7 left-1/2 -translate-x-1/2 items-center gap-4 group"
          >
            <span className="w-24 h-px bg-white/20"></span>
            <span className="w-9 h-12 rounded-full border border-[#A9B1D1]/70 flex items-start justify-center pt-2.5">
              <span className="w-1 h-2 rounded-full bg-[#A9B1D1] animate-bounce"></span>
            </span>
            <span className="w-24 h-px bg-white/20"></span>
          </a>
        </section>


        {/* ── ABOUT + SKILLS (one section) ── */}
        <section id="about" className="relative isolate -mx-4 md:-mx-8 overflow-hidden">
          {/* blueprint grid + soft blue glow, fading out at top and bottom */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 600px 420px at 78% 30%, rgba(110,140,255,0.30), transparent 70%), radial-gradient(ellipse 500px 360px at 92% 85%, rgba(232,160,106,0.10), transparent 70%), linear-gradient(180deg, rgba(19,26,51,0.55), rgba(19,26,51,0.55)), linear-gradient(rgba(169,177,209,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(169,177,209,0.07) 1px, transparent 1px)",
              backgroundSize: "auto, auto, auto, 56px 56px, 56px 56px",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%)",
              maskImage: "linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%)",
            }}
          ></div>

          <div className="max-w-6xl mx-auto px-4 md:px-8 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#A9B1D1] mb-5">— Get to know me</div>
              <h2
                className="leading-[0.9] mb-8"
                style={{ fontFamily: "'Archivo', 'Space Grotesk', sans-serif", fontWeight: 900, fontStretch: "125%" }}
              >
                <span className="block text-[clamp(2.8rem,14vw,5.5rem)]" style={{ color: "#f4efe6", letterSpacing: "-0.02em" }}>
                  About
                </span>
                <span
                  className="block text-[clamp(2.8rem,14vw,5.5rem)]"
                  style={{ color: "transparent", WebkitTextStroke: "2.5px #B7C1EC", letterSpacing: "-0.02em" }}
                >
                  Me
                </span>
              </h2>
              <p className="text-lg text-[#c4cae6] mb-5 leading-relaxed max-w-xl">
                I'm an IT student with a relentless drive for technology and
                competition. Whether I'm debugging logic, designing interactive experiences, or
                running plays on the basketball court, I play to win.
              </p>
              <p className="text-lg text-[#c4cae6] leading-relaxed max-w-xl">
                Still leveling up as a dev: building things, picking up new languages, and having a
                ton of fun turning random ideas into working projects. I also build websites for
                small businesses, clean, fast, and actually made to bring in customers.
              </p>

              <div className="flex flex-wrap gap-2 mt-7">
                {["Web Development", "Python", "SQL"].map((t) => (
                  <span key={t} className="px-4 py-1.5 rounded-full bg-[#2A3460] text-[#B7C1EC] font-mono text-xs">
                    {t}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 mt-9 border-y border-[#A9B1D1]/25">
                {[
                  { label: "Typing Speed", value: TYPING_SPEED },
                  { label: "Accuracy", value: "97%" },
                  { label: "Current Level", value: "Lvl 18" },
                  { label: "Class", value: "Dev/Athlete" },
                ].map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`py-5 ${i % 2 === 1 ? "pl-5 border-l border-[#A9B1D1]/25" : ""} ${
                      i > 0 ? "sm:pl-5 sm:border-l sm:border-[#A9B1D1]/25" : ""
                    } ${i >= 2 ? "border-t border-[#A9B1D1]/25 sm:border-t-0" : ""}`}
                  >
                    <div className="text-xl sm:text-base lg:text-lg font-bold font-mono text-[#f4efe6] mb-1 whitespace-nowrap">{stat.value}</div>
                    <div className="text-[11px] font-mono text-[#A9B1D1] uppercase tracking-[0.12em]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Skills panel */}
            <motion.div
              id="skills"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="rounded-3xl border border-white/15 bg-[#131a33]/65 backdrop-blur-xl p-7 md:p-9 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]"
            >
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#A9B1D1]">System capabilities</div>
              <h3
                className="text-3xl text-[#f4efe6] mt-2 mb-5"
                style={{ fontFamily: "'Archivo', 'Space Grotesk', sans-serif", fontWeight: 900, fontStretch: "125%" }}
              >
                Skills
              </h3>
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className={`flex items-center gap-5 py-4 border-t ${
                    skill.learning ? "border-dashed border-[#A9B1D1]/25" : "border-[#A9B1D1]/20"
                  }`}
                >
                  <div className="flex items-center gap-3 shrink-0">
                    {skill.logos.map((l) => (
                      <img key={l.alt} src={l.src} alt={l.alt} width={LOGO_SIZE + 8} height={LOGO_SIZE + 8} className="object-contain" />
                    ))}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xl font-bold text-[#f4efe6]">{skill.name}</div>
                    <div className="text-sm font-mono text-[#A9B1D1]">{skill.desc}</div>
                  </div>
                  {skill.learning && (
                    <span className="ml-auto text-[10px] uppercase font-mono tracking-wider px-3 py-1.5 bg-[#B7C1EC]/15 text-[#B7C1EC] rounded-full animate-pulse">
                      Loading...
                    </span>
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── PROJECTS ── (tiles come from src/data/projects.tsx) */}
        <section id="projects" className="relative py-16 md:py-24 max-w-6xl mx-auto">
          <div className="mb-10 md:mb-14">
            <div className="font-mono text-xs md:text-sm uppercase tracking-[0.25em] text-[#A9B1D1] mb-5">
              — Selected work
            </div>
            <h2
              style={{ fontFamily: "'Archivo', 'Space Grotesk', sans-serif", fontWeight: 900, fontStretch: "125%" }}
            >
              <span className="block text-[clamp(2.8rem,12vw,5.5rem)] leading-[0.95]" style={{ color: "#f4efe6", letterSpacing: "-0.02em" }}>
                Featured
              </span>
              <span
                className="block text-[clamp(2.8rem,12vw,5.5rem)] leading-[1.05]"
                style={{ color: "transparent", WebkitTextStroke: "2.5px #B7C1EC", letterSpacing: "-0.02em" }}
              >
                Projects
              </span>
            </h2>
          </div>

          <ProjectShowroom project={projects[0]} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 mt-14 md:mt-24">
            {projects.slice(1).map((p, i) => (
              <ProjectPoster key={p.id} project={p} index={i + 1} />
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

const POSTER_BG = [
  "bg-[radial-gradient(ellipse_at_20%_10%,rgba(110,140,255,0.45),transparent_60%),linear-gradient(160deg,#1f2a5c,#131a33)]",
  "bg-[radial-gradient(ellipse_at_80%_10%,rgba(232,160,106,0.25),transparent_55%),linear-gradient(160deg,#2a2f66,#131a33)]",
];

const BTN =
  "inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-bold px-5 py-2.5 rounded-full transition-colors";
const BTN_SOLID = "bg-[#D8D2C7] text-[#131a33] hover:bg-[#ece6da]";
const BTN_LINE = "border border-[#3A4577] text-[#f4efe6] hover:bg-[#2A3460]/60";
const ARCHIVO = { fontFamily: "'Archivo', 'Space Grotesk', sans-serif", fontWeight: 900, fontStretch: "125%" } as const;

function ProjectLinks({ p, solidGithub }: { p: Project; solidGithub?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noopener noreferrer" className={`${BTN} ${BTN_SOLID}`}>
          {p.demoLabel ?? "Live demo"}
          {p.demoLabel ? <Play className="w-3.5 h-3.5" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
        </a>
      )}
      {p.github && (
        <a
          href={p.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`${BTN} ${solidGithub ? BTN_SOLID : BTN_LINE}`}
        >
          GitHub <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
  );
}

/** Lead project: big photo on the left, text overlapping on the right. */
function ProjectShowroom({ project: p }: { project: Project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      <div
        aria-hidden
        className="hidden md:block absolute -top-16 left-0 text-[clamp(6rem,20vw,13rem)] leading-none select-none pointer-events-none"
        style={{ ...ARCHIVO, color: "transparent", WebkitTextStroke: "2px rgba(183,193,236,0.25)", letterSpacing: "-0.04em" }}
      >
        01
      </div>
      <div className="relative flex flex-col lg:flex-row lg:items-center">
        <div className="relative lg:w-[64%] shrink-0">
          <img
            src={p.image}
            alt=""
            loading="lazy"
            className="w-full aspect-[16/10] object-cover rounded-3xl [-webkit-mask-image:linear-gradient(180deg,#000_62%,transparent)] [mask-image:linear-gradient(180deg,#000_62%,transparent)] lg:[-webkit-mask-image:linear-gradient(90deg,#000_58%,transparent)] lg:[mask-image:linear-gradient(90deg,#000_58%,transparent)]"
          />
        </div>
        <div className="relative -mt-14 sm:-mt-20 lg:mt-0 lg:-ml-[10%] lg:w-[46%] px-1 sm:px-0">
          <h3
            className="text-[clamp(2.6rem,9vw,4.2rem)] leading-[1.05] mb-3"
            style={{ ...ARCHIVO, color: "#f4efe6", letterSpacing: "-0.02em" }}
          >
            {p.title}
          </h3>
          <div className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#A9B1D1] mb-4">
            {p.subtitle} · {p.date}
          </div>
          <p className="text-[#c4cae6] leading-relaxed mb-5 max-w-lg">{p.blurb}</p>
          {p.features && (
            <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-[#A9B1D1] mb-3">
              {p.features.slice(0, 3).map((f) => (
                <span key={f.label}>+ {f.label}</span>
              ))}
            </div>
          )}
          <div className="flex flex-wrap gap-2 mb-6">
            {p.tech.map((t) => (
              <span key={t} className="px-3 py-1 rounded-full bg-[#2A3460] text-[#B7C1EC] font-mono text-[11px]">
                {t}
              </span>
            ))}
          </div>
          <ProjectLinks p={p} solidGithub />
        </div>
      </div>
    </motion.article>
  );
}

/** Secondary projects: a poster with a giant outlined word instead of a screenshot. */
function ProjectPoster({ project: p, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: (index - 1) * 0.1 }}
      className={`relative isolate overflow-hidden rounded-[30px] min-h-[28rem] md:min-h-[30rem] flex flex-col justify-end p-7 sm:p-8 md:p-11 ${POSTER_BG[(index - 1) % POSTER_BG.length]}`}
    >
      <div
        aria-hidden
        className="absolute left-5 md:left-9 top-3 md:top-5 -z-10 leading-none whitespace-nowrap select-none pointer-events-none text-[min(21vw,8.5rem)] sm:text-[min(11vw,8.5rem)]"
        style={{ ...ARCHIVO, color: "transparent", WebkitTextStroke: "2.5px rgba(183,193,236,0.45)", letterSpacing: "-0.04em" }}
      >
        {p.word}
      </div>
      <div className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#A9B1D1] mb-2">
        {String(index + 1).padStart(2, "0")} · {p.subtitle.split(/ — | & /)[0]} · {p.date}
      </div>
      <h3
        className="text-[clamp(1.7rem,6vw,2.5rem)] leading-[1.05] mb-3"
        style={{ ...ARCHIVO, color: "#f4efe6", letterSpacing: "-0.02em" }}
      >
        {p.title}
      </h3>
      <p className="text-[#c4cae6] text-sm sm:text-base leading-relaxed mb-5 max-w-md">{p.blurb}</p>
      <div className="flex flex-wrap gap-2 mb-5">
        {p.tech.map((t) => (
          <span key={t} className="px-3 py-1 rounded-full bg-[#2A3460]/80 text-[#B7C1EC] font-mono text-[11px]">
            {t}
          </span>
        ))}
        {p.extraBadge && (
          <span className="px-3 py-1 rounded-full bg-[#1c4a3c] text-[#7fe0b5] font-mono text-[11px]">{p.extraBadge}</span>
        )}
      </div>
      <ProjectLinks p={p} />
    </motion.article>
  );
}
