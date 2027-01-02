import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Github, Menu, MessageCircle, X } from "lucide-react";
import { work, whatsappLink, type WorkItem } from "../data/work";

function Card({ item }: { item: WorkItem }) {
  const t = item.theme;
  return (
    <article
      className="group flex flex-col rounded-2xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_26px_50px_-22px_rgba(0,0,0,0.7)]"
      style={{ background: t.bg, border: `1px solid ${t.line}` }}
    >
      <div className="aspect-[3/2] overflow-hidden" style={{ background: t.tag, borderBottom: `1px solid ${t.line}` }}>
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
        <h2 className="sr-only">{item.name}</h2>
        <p className="text-[15px] leading-relaxed" style={{ color: t.soft }}>{item.description}</p>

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
  ["Explore", "sample"],
  ["Contact", "contact"],
] as const;

export default function Work() {
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
      setScrolled(window.scrollY > 24);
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
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || menuOpen
            ? "border-b-2 border-[#56738F] md:border-beige backdrop-blur-md md:backdrop-blur-sm bg-navy/70"
            : "border-b border-white/10 md:border-beige/15 bg-transparent"
        }`}
      >
        <div className="w-full px-4 md:px-8 h-16 flex items-center justify-between gap-2">
          <a
            href="/"
            aria-label="Khadija Shiraz, back to portfolio"
            className="w-10 h-10 rounded-full bg-[#56738F] text-white md:bg-beige md:text-navy flex items-center justify-center font-serif font-bold text-lg shrink-0 hover:opacity-90 transition-opacity"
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
              className="shrink-0 whitespace-nowrap text-[11px] sm:text-[13px] font-mono font-medium tracking-[0.05em] sm:tracking-[0.1em] uppercase rounded-full border border-[#f4efe6] md:border-transparent bg-[#f4efe6] md:bg-beige text-[#1B2347] md:text-navy px-3 py-1.5 transition-all duration-300 hover:bg-white md:font-normal md:hover:-translate-y-0.5"
            >
              ← Portfolio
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
        </div>
        {menuOpen && (
          <nav className="md:hidden border-t border-[#2D365F] bg-gradient-to-b from-[#131a33]/95 to-[#0b1022]/95 backdrop-blur-md px-4 pt-2 pb-4 flex flex-col">
            {NAV.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className={`font-mono text-sm uppercase tracking-[0.14em] py-3.5 px-3 -mx-1 rounded-lg border-l-2 transition-colors ${
                  active === id
                    ? "text-[#f4efe6] bg-[#2A3460]/50 border-[#B7C1EC]"
                    : "text-[#A9B1D1] border-transparent hover:text-[#f4efe6]"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="relative isolate overflow-hidden min-h-svh md:min-h-[max(100svh,66.67vw)] flex items-center md:items-start pt-16">
          <img
            src="/work/hero-skyline.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[62%_50%] md:object-center"
          />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-28 -z-10 bg-gradient-to-b from-navy/80 to-transparent" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/90 via-navy/55 to-navy/30 md:bg-[linear-gradient(to_right,rgba(19,26,51,0.92)_0%,rgba(19,26,51,0.45)_32%,rgba(19,26,51,0)_58%)]" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[14%] bg-gradient-to-t from-navy to-transparent" />

          <div className="w-full max-w-[calc(72rem+4rem)] mx-auto px-4 md:px-8 pt-10 pb-28 md:pt-[max(2rem,calc(50svh-12rem))] md:pb-24">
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

        </section>

        <div className="max-w-[calc(72rem+4rem)] mx-auto px-4 md:px-8">
        <section id="sample" className="scroll-mt-24 py-16 md:py-20">
          <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-beige/70 mb-10">Explore my websites</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {work
              .filter((w) => w.type === "Sample")
              .map((item) => (
                <Card key={item.id} item={item} />
              ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 py-16 md:py-20 pb-24">
          <div className="group relative overflow-hidden max-w-3xl mx-auto rounded-3xl border border-[#2D365F] bg-[#1B2347] text-white px-6 sm:px-10 py-14 md:py-[4.5rem] text-center transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#B7C1EC]/40 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.6)] hover:shadow-[0_32px_60px_-28px_rgba(0,0,0,0.7)]">
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#e8a06a]/22 transition-transform duration-500 group-hover:scale-110" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 h-56 w-56 rounded-full bg-[#9aa7d8]/15 transition-transform duration-500 group-hover:scale-110" />
            <div className="relative">
              <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#e8a06a] mb-5">Let's work together</p>
              <h2 className="font-serif font-semibold text-[2rem] leading-[1.08] md:text-[3.5rem] md:leading-[1.05] text-beige tracking-[-0.02em]">Need a website for your business?</h2>
              <p className="mt-5 text-beige/75">Let's talk about what you need.</p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-8 rounded-full bg-beige text-navy px-7 py-3.5 text-sm font-medium transition-all duration-300 hover:bg-white hover:scale-105"
              >
                <MessageCircle className="w-[18px] h-[18px]" />
                Get in touch on WhatsApp{" "}
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </section>
        </div>
      </main>

      <footer className="bg-[#dfe4f5] text-[#1B2347] py-10">
        <div className="max-w-[calc(72rem+4rem)] mx-auto px-4 md:px-8">
          <nav className="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[13px] font-bold uppercase tracking-[0.1em]">
            {NAV.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="hover:underline underline-offset-8 decoration-2">
                {label}
              </a>
            ))}
            <a href="/" className="hover:underline underline-offset-8 decoration-2">← Portfolio</a>
          </nav>
          <p className="mt-8 pt-5 border-t border-[#1B2347]/15 text-sm text-[#1B2347]/70 text-right">
            © {new Date().getFullYear()} Khadija Shiraz
          </p>
        </div>
      </footer>
    </div>
  );
}
