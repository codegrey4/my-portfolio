import React, { useState, useEffect, useRef } from "react";
import { motion, animate, useInView } from "framer-motion";
import {
  Terminal,
  Gamepad2,
  Trophy,
  Mail,
  Zap,
  Linkedin,
  Github,
  Instagram,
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

const navItems = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Sports", href: "#sports" },
  { name: "Contact", href: "#contact" },
];

const SPORTS_IMAGES = [
  "/sports/basketball.jpg",
  "/sports/running.jpg",
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=80",
];


const INSTAGRAM_URL = "https://www.instagram.com/code_grey4";

const CONTACTS = [
  { label: "Gmail", note: "Send me a message", href: "mailto:khadijashiraz454@gmail.com", icon: <Mail className="w-5 h-5" /> },
  { label: "LinkedIn", note: "Let's connect", href: "https://www.linkedin.com/in/khadija-s", icon: <Linkedin className="w-5 h-5" /> },
  { label: "GitHub", note: "See the code", href: "https://github.com/codegrey4", icon: <Github className="w-5 h-5" /> },
  { label: "Instagram", note: "Say hi", href: INSTAGRAM_URL, icon: <Instagram className="w-5 h-5" /> },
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

// Counts up from 0 to `to` the first time it scrolls into view.
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(to);
      return;
    }
    const controls = animate(0, to, { duration: 1.8, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);
  return <span ref={ref}>{n}</span>;
}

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
              className="whitespace-nowrap text-[11px] sm:text-[13px] font-mono font-medium uppercase tracking-[0.05em] sm:tracking-[0.1em] px-3 py-1.5 rounded-full bg-[#f4efe6] border border-[#f4efe6] transition-all duration-300 text-[#1B2347] hover:bg-white hover:border-white"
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
                  className="group inline-flex items-center gap-2 rounded-full border border-[#f4efe6]/50 bg-[#f4efe6]/12 text-[#f4efe6] px-7 py-3 font-mono text-sm font-extrabold backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#f4efe6] hover:bg-[#f4efe6]/22 hover:shadow-[0_14px_30px_-12px_rgba(169,177,209,0.55)]"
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
                <span className="block text-[clamp(2.2rem,12vw,4rem)] md:text-[clamp(2.4rem,9.5vw,4.5rem)]" style={{ color: "#f4efe6", letterSpacing: "-0.02em" }}>
                  About
                </span>
                <span
                  className="block text-[clamp(2.2rem,12vw,4rem)] md:text-[clamp(2.4rem,9.5vw,4.5rem)]"
                  style={{ color: "transparent", WebkitTextStroke: "2px #B7C1EC", letterSpacing: "-0.02em" }}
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

              <div className="grid grid-cols-3 gap-4 sm:gap-10 mt-9 max-w-md">
                {[
                  { label: "Typing speed", to: 48, unit: "WPM" },
                  { label: "Accuracy", to: 97, unit: "%" },
                  { label: "Level", to: 18, unit: "LVL" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-[1.9rem] sm:text-4xl leading-none text-[#f4efe6] whitespace-nowrap" style={{ ...ARCHIVO, letterSpacing: "-0.02em" }}>
                      <CountUp to={stat.to} />
                      <span
                        className="ml-1 text-[0.8rem] sm:text-sm"
                        style={{ color: "transparent", WebkitTextStroke: "1px #B7C1EC" }}
                      >
                        {stat.unit}
                      </span>
                    </div>
                    <div className="h-0.5 w-7 bg-[#B7C1EC] mt-3 mb-2" />
                    <div className="text-[10px] sm:text-[11px] font-mono text-[#A9B1D1] uppercase tracking-[0.12em]">{stat.label}</div>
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
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#A9B1D1] mb-5">— Selected work</div>
          <h2
            className="mb-12 md:mb-16 text-[clamp(2.2rem,12vw,4rem)] md:text-[clamp(2.4rem,9.5vw,4.5rem)] leading-[1.05]"
            style={{ ...ARCHIVO, letterSpacing: "-0.02em" }}
          >
            <span style={{ color: "#f4efe6" }}>Featured </span>
            <span style={{ color: "transparent", WebkitTextStroke: "2px #B7C1EC" }}>Projects</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-20 md:gap-20 px-2 md:px-0 max-w-[21rem] md:max-w-[68rem] mx-auto">
            {projects.map((p, i) => (
              <Polaroid key={p.id} project={p} index={i} />
            ))}
          </div>
        </section>

        {/* ── SPORTS ── */}
        <section id="sports" className="py-16 md:py-20 max-w-6xl mx-auto">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#A9B1D1] mb-5">— Away from keyboard</div>
          <h2
            className="mb-12 md:mb-16 text-[clamp(2.2rem,12vw,4rem)] md:text-[clamp(2.4rem,9.5vw,4.5rem)] leading-[1.05]"
            style={{ ...ARCHIVO, letterSpacing: "-0.02em" }}
          >
            <span style={{ color: "#f4efe6" }}>AFK </span>
            <span style={{ color: "transparent", WebkitTextStroke: "2px #B7C1EC" }}>Activities</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Basketball",
                icon: <Trophy className="w-6 h-6" />,
                desc: "Court vision translates to code vision. Always playing to win.",
                img: SPORTS_IMAGES[0],
                lift: "object-[center_70%] brightness-[1.25]",
              },
              {
                title: "Running",
                icon: <Zap className="w-6 h-6" />,
                desc: "Endurance training for the long debugging sessions.",
                img: SPORTS_IMAGES[1],
                lift: "object-[center_26%] brightness-[0.62] contrast-[0.9] saturate-[0.8] blur-[1.5px]",
              },
              {
                title: "Gaming",
                icon: <Gamepad2 className="w-6 h-6" />,
                desc: "Analysing mechanics while enjoying the narrative.",
                img: SPORTS_IMAGES[2],
                lift: "object-center",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-xl overflow-hidden border border-[#2D365F] bg-[#1B2347] hover:border-[#B7C1EC]/40 transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-2 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)]"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${item.lift ?? ""}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent from-[55%] to-[#1B2347]"></div>
                </div>
                <div className="p-6 bg-[#1B2347]">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#2A3460]/60 text-[#B7C1EC] rounded-lg flex items-center justify-center">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-[#f4efe6]">{item.title}</h3>
                  </div>
                  <p className="text-[#A9B1D1] text-sm font-mono">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="py-16 md:py-20 pb-24 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Laptop: centred navy panel with pill buttons */}
            <div className="hidden md:block max-w-3xl mx-auto text-center">
              <div className="group relative overflow-hidden rounded-3xl border border-[#2D365F] bg-[#1B2347] px-10 py-16 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.8)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#B7C1EC]/40">
                <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#B7C1EC]/15 transition-transform duration-500 group-hover:scale-110" />
                <div className="pointer-events-none absolute -bottom-28 -left-20 h-56 w-56 rounded-full bg-[#3A4577]/70 transition-transform duration-500 group-hover:scale-110" />
                <div className="relative">
                  <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#A9B1D1] mb-5">— Get in touch</div>
                  <h2 className="mb-6 text-[clamp(2.4rem,9.5vw,4.5rem)] leading-[1.05]" style={{ ...ARCHIVO, letterSpacing: "-0.02em" }}>
                    <span style={{ color: "#f4efe6" }}>Initiate </span>
                    <span style={{ color: "transparent", WebkitTextStroke: "2px #B7C1EC" }}>Connection</span>
                  </h2>
                  <p className="text-[#A9B1D1] mb-10">Ready to collaborate on the next big project? My inbox is open.</p>
                  <div className="grid grid-cols-2 gap-4 max-w-xl mx-auto text-left">
                    {CONTACTS.map((c) => (
                      <a
                        key={c.label}
                        href={c.href}
                        {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group/tile relative flex items-center gap-4 rounded-2xl border border-[#3A4577] bg-[#131a33]/60 px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#B7C1EC] hover:bg-[#f4efe6]"
                      >
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2A3460] text-[#B7C1EC] transition-colors duration-300 group-hover/tile:bg-[#131a33] group-hover/tile:text-[#f4efe6]">
                          {c.icon}
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-[1.15rem] leading-tight text-[#f4efe6] transition-colors duration-300 group-hover/tile:text-[#131a33]" style={{ ...ARCHIVO, letterSpacing: "-0.01em" }}>{c.label}</span>
                          <span className="block font-mono text-xs text-[#A9B1D1] mt-1 transition-colors duration-300 group-hover/tile:text-[#131a33]/70">{c.note}</span>
                        </span>
                        <ArrowUpRight className="w-5 h-5 text-[#B7C1EC] transition-all duration-300 group-hover/tile:text-[#131a33] group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile: big heading + link rows */}
            <div className="md:hidden">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#A9B1D1] mb-5">— Get in touch</div>
              <h2 className="text-[clamp(2.2rem,12vw,4rem)] leading-[1] mb-5" style={{ ...ARCHIVO, letterSpacing: "-0.02em" }}>
                <span style={{ color: "#f4efe6" }}>Initiate</span>
                <br />
                <span style={{ color: "transparent", WebkitTextStroke: "2px #B7C1EC" }}>Connection</span>
              </h2>
              <p className="text-[#A9B1D1] mb-8">Ready to collaborate on the next big project? My inbox is open.</p>
              <div className="border-t border-[#2D365F]">
                {CONTACTS.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-4 py-5 border-b border-[#2D365F] active:bg-[#B7C1EC]/5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#2A3460] text-[#B7C1EC]">{c.icon}</span>
                    <span className="flex-1">
                      <span className="block text-[1.35rem] text-[#f4efe6] leading-tight" style={{ ...ARCHIVO, letterSpacing: "-0.01em" }}>{c.label}</span>
                      <span className="block font-mono text-xs text-[#A9B1D1] mt-1">{c.note}</span>
                    </span>
                    <ArrowUpRight className="w-6 h-6 text-[#B7C1EC]" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-[#0b1022] border-t border-white/35 py-5">
        <div className="max-w-[calc(72rem+4rem)] mx-auto px-4 md:px-8 font-mono text-sm text-[#A9B1D1] text-right">
          © {new Date().getFullYear()} Khadija Shiraz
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

const ARCHIVO = { fontFamily: "'Archivo', 'Space Grotesk', sans-serif", fontWeight: 900, fontStretch: "125%" } as const;

const TILTS = [
  { rotate: -3.5, offset: "md:mt-0" },
  { rotate: 2.5, offset: "md:mt-14" },
  { rotate: -2, offset: "md:mt-2" },
];

/** A project as a taped-on instant photo. */
function Polaroid({ project: p, index }: { project: Project; index: number }) {
  const t = TILTS[index % TILTS.length];
  const btn = "inline-flex items-center gap-1.5 text-xs font-mono font-bold px-4 py-2 rounded-full transition-colors";
  return (
    <motion.article
      initial={{ opacity: 0, y: 30, rotate: t.rotate * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: t.rotate }}
      whileHover={{ rotate: 0, y: -6, scale: 1.02 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className={`polaroid relative bg-[#e9e9e7] text-[#131a33] rounded-xl p-3 pb-4 shadow-[0_40px_60px_-24px_rgba(0,0,0,0.9)] ${t.offset}`}
    >
      <div
        aria-hidden
        className="absolute left-1/2 -top-4 h-7 w-24 -translate-x-1/2 bg-[#b9b9b4]/80"
        style={{ transform: `translateX(-50%) rotate(${index % 2 ? 4 : -3}deg)` }}
      />
      <img src={p.image} alt="" loading="lazy" className="w-full aspect-[4/3] object-cover rounded-md" />
      <h3 className="text-[1.4rem] leading-[1.1] mt-3.5 mb-1" style={{ ...ARCHIVO, letterSpacing: "-0.02em" }}>
        {p.title}
      </h3>
      <p className="text-sm opacity-75 mb-1">{p.subtitle}</p>
      <p className="font-mono text-[11px] uppercase tracking-wider opacity-60 mb-3">{p.tech.join(" · ")}</p>
      <div className="flex flex-wrap gap-2">
        {p.demo && (
          <a
            href={p.demo}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn} bg-[#131a33] text-[#f4efe6] hover:bg-[#2A3460]`}
          >
            {p.demoLabel ?? "Live demo"}
            {p.demoLabel ? <Play className="w-3 h-3" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
          </a>
        )}
        {p.github && (
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn} ${
              p.demo
                ? "border-[1.5px] border-[#131a33] hover:bg-[#131a33]/10"
                : "bg-[#131a33] text-[#f4efe6] hover:bg-[#2A3460]"
            }`}
          >
            GitHub <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </motion.article>
  );
}
