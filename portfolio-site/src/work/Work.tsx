import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Github, Menu, X } from "lucide-react";
import { work, whatsappLink, type WorkItem } from "../data/work";

function Card({ item }: { item: WorkItem }) {
  const t = item.theme;
  return (
    <article
      className="group flex flex-col rounded-2xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_26px_50px_-22px_rgba(0,0,0,0.7)]"
      style={{ background: t.bg, border: `1px solid ${t.line}` }}
    >
      <div className="aspect-[3/1] overflow-hidden" style={{ background: t.tag, borderBottom: `1px solid ${t.line}` }}>
        {item.image ? (
          <img
            src={item.image}
            alt={`${item.name} website screenshot`}
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-serif text-5xl" style={{ color: t.soft }}>
            {item.name}
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <h2 className="font-serif font-semibold text-xl sm:text-2xl" style={{ color: t.text }}>{item.name}</h2>
        <p className="mt-1.5 text-sm leading-relaxed" style={{ color: t.soft }}>{item.description}</p>

        <ul className="mt-3 mb-4 flex flex-wrap gap-2">
          {item.tech.map((tech) => (
            <li key={tech} className="text-xs rounded-full px-3 py-1" style={{ background: t.tag, color: t.text }}>
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4 flex flex-wrap gap-3" style={{ borderTop: `1px solid ${t.line}` }}>
          {item.live && (
            <a
              href={item.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium hover:brightness-110 transition"
              style={{ background: t.accent, color: t.accentText }}
            >
              View live site <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
          {item.github && (
            <a
              href={item.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-opacity hover:opacity-70"
              style={{ border: `1px solid ${t.text}55`, color: t.text }}
            >
              <Github className="w-4 h-4" /> Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

const NAV = [
  ["Sample", "sample"],
  ["Contact", "contact"],
] as const;

export default function Work() {
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  // Underline the nav link of the section currently on screen.
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = "";
      for (const [, id] of NAV) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(atBottom ? "contact" : current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b-2 border-beige backdrop-blur-sm bg-navy/70">
        <div className="w-full px-4 md:px-8 h-16 flex items-center justify-between gap-2">
          <a
            href="/"
            aria-label="Khadija Shiraz, back to portfolio"
            className="w-10 h-10 rounded-full bg-beige text-navy flex items-center justify-center font-serif font-bold text-lg shrink-0"
          >
            KS
          </a>
          <div className="flex items-center gap-2 sm:gap-3">
            <nav className="hidden md:flex items-center gap-8 mr-3 text-[13px] font-mono tracking-[0.1em] uppercase text-beige">
              {NAV.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`underline-offset-[10px] decoration-2 transition-all ${
                    active === id ? "underline decoration-[#e8a06a]" : "hover:underline decoration-[#e8a06a]/60"
                  }`}
                >
                  {label}
                </a>
              ))}
            </nav>
            <a
              href="/"
              className="shrink-0 text-[11px] sm:text-[13px] font-mono tracking-[0.1em] uppercase rounded-full bg-beige text-navy px-3 py-1.5 transition-all duration-300 hover:bg-white hover:-translate-y-0.5"
            >
              ← Portfolio
            </a>
            <button
              type="button"
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-beige/40 text-beige"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="md:hidden border-t border-beige/20 bg-navy/95 px-4 py-3 flex flex-col font-mono text-sm tracking-[0.1em] uppercase text-beige">
            {NAV.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="py-3">
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="relative isolate overflow-hidden min-h-[calc(100svh-4rem)] flex items-center">
          <img
            src="/work/hero-skyline.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[62%_50%] md:object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/90 via-navy/55 to-navy/30 md:bg-gradient-to-r md:from-navy/95 md:via-navy/45 md:to-transparent" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/4 bg-gradient-to-t from-navy to-transparent" />

          <div className="w-full max-w-[calc(72rem+4rem)] mx-auto px-4 md:px-8 pt-10 pb-28 md:py-24">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-[#e8a06a] mb-5">Portfolio</p>
            <h1 className="font-serif font-normal text-beige leading-[0.95] tracking-[-0.02em] text-[3.6rem] sm:text-7xl lg:text-[6.5rem]">
              Websites
            </h1>
            <p className="mt-6 max-w-md text-[15px] sm:text-lg leading-relaxed text-beige/85">
              From ideas to impactful websites. Explore my projects below and see what I can build.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#sample"
                className="inline-flex items-center gap-1.5 rounded-full bg-beige text-navy px-6 py-3 text-sm font-medium transition-all duration-300 hover:bg-white hover:scale-105"
              >
                See samples <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-beige/50 text-beige px-6 py-3 text-sm font-medium transition-all duration-300 hover:bg-beige/10 hover:border-beige hover:scale-105"
              >
                WhatsApp me <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <a
            href="#sample"
            aria-label="Scroll to the samples"
            className="absolute bottom-7 left-4 md:left-8 flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase text-beige/80 hover:text-beige transition-colors"
          >
            <span className="h-7 w-px bg-beige/50" /> Scroll
            <span className="grid h-9 w-9 place-items-center rounded-full border border-[#e8a06a]/60 text-[#e8a06a]">
              <ArrowDown className="w-4 h-4" />
            </span>
          </a>
        </section>

        <div className="max-w-[calc(72rem+4rem)] mx-auto px-4 md:px-8">
        <div className="flex items-center gap-4 text-[#e8a06a]/80" aria-hidden="true">
          <span className="h-px flex-1 bg-beige/25" />
          <span className="text-lg leading-none">✦</span>
          <span className="h-px flex-1 bg-beige/25" />
        </div>

        <section id="sample" className="scroll-mt-24 py-16 md:py-20">
          <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-beige/70 mb-10">Sample websites</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {work
              .filter((w) => w.type === "Sample")
              .map((item) => (
                <Card key={item.id} item={item} />
              ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 py-16 md:py-20 pb-24">
          <div className="group relative overflow-hidden max-w-3xl mx-auto rounded-3xl bg-gradient-to-br from-[#2d3f6f] via-[#4a456f] to-[#7a4e58] text-white px-6 sm:px-10 py-14 md:py-16 text-center transition-all duration-300 ease-out hover:-translate-y-1.5 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.6)] hover:shadow-[0_32px_60px_-28px_rgba(0,0,0,0.7)]">
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#e8a06a]/25 transition-transform duration-500 group-hover:scale-110" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 h-56 w-56 rounded-full bg-[#9aa7d8]/25 transition-transform duration-500 group-hover:scale-110" />
            <div className="relative">
              <h2 className="font-serif font-semibold text-3xl md:text-4xl">Need a website for your business?</h2>
              <p className="mt-4 text-white/75">Let's talk about what you need.</p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-8 rounded-full bg-beige text-navy px-7 py-3 text-sm font-medium transition-all duration-300 hover:bg-white hover:scale-105"
              >
                Get in touch on WhatsApp{" "}
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </section>
        </div>
      </main>

      <footer className="max-w-[calc(72rem+4rem)] mx-auto px-4 md:px-8 py-8 text-sm text-beige/60 text-right">
        © {new Date().getFullYear()} Khadija Shiraz
      </footer>
    </div>
  );
}
