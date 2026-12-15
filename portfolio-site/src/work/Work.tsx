import { useEffect, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { work, whatsappLink, type WorkItem } from "../data/work";

function Card({ item }: { item: WorkItem }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-line bg-paper overflow-hidden transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_26px_50px_-22px_rgba(0,0,0,0.7)]">
      <div className="aspect-[2/1] bg-beige-deep border-b border-line overflow-hidden">
        {item.image ? (
          <img
            src={item.image}
            alt={`${item.name} website screenshot`}
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-serif text-5xl text-navy/25">
            {item.name}
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <h2 className="font-serif font-semibold text-2xl text-wood">{item.name}</h2>
        <p className="mt-2 text-sm leading-relaxed text-wood-soft">{item.description}</p>

        <ul className="mt-4 mb-6 flex flex-wrap gap-2">
          {item.tech.map((t) => (
            <li key={t} className="text-xs rounded-full bg-beige-deep px-3 py-1 text-wood">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5 border-t border-line flex flex-wrap gap-3">
          {item.live && (
            <a
              href={item.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-tan text-beige px-4 py-2 text-[13px] font-medium hover:brightness-95 transition"
            >
              View live site <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
          {item.github && (
            <a
              href={item.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-wood/30 text-wood px-4 py-2 text-[13px] font-medium hover:border-wood transition-colors"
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
  ["Client", "client"],
  ["Contact", "contact"],
] as const;

export default function Work() {
  const [active, setActive] = useState<string>("");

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
      <header className="sticky top-0 z-50 backdrop-blur-sm bg-navy/70">
        <div className="max-w-[1500px] mx-auto px-4 md:px-8 h-16 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 sm:gap-3">
          <a
            href="/"
            aria-label="Khadija Shiraz, back to portfolio"
            className="w-10 h-10 rounded-full bg-beige text-navy flex items-center justify-center font-serif font-bold text-lg"
          >
            KS
          </a>
          <nav className="flex items-center sm:justify-center gap-3 sm:gap-8 py-4 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden text-[11px] sm:text-[13px] font-mono tracking-[0.1em] uppercase text-beige">
            {NAV.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`underline-offset-[10px] decoration-2 transition-all ${
                  active === id ? "underline" : "hover:underline decoration-beige/50"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            href="/"
            className="shrink-0 text-[10px] sm:text-[13px] font-mono tracking-[0.1em] uppercase rounded-full bg-beige text-navy px-3 py-1.5 transition-all duration-300 hover:bg-white hover:-translate-y-0.5"
          >
            ← Portfolio
          </a>
        </div>
      </header>

      <main>
        <section className="px-3 md:px-6 pt-8 md:pt-12">
          <h1 className="display text-beige leading-[0.82] tracking-[-0.02em] text-center whitespace-nowrap" style={{ fontSize: "var(--hero-size)" }}>
            WEBSITES
          </h1>
        </section>

        <div className="mt-8 md:mt-12 border-y border-beige/25 overflow-hidden">
          <div className="marquee flex w-max py-3 text-[11px] sm:text-[13px] font-mono tracking-[0.12em] uppercase text-beige">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
                {["Websites", "Landing pages", "Small business", "Freelance", "Design", "Development"].map((t) => (
                  <span key={t} className="flex items-center">
                    <span className="px-6 sm:px-10">{t}</span>
                    <span className="text-beige/70 text-lg sm:text-xl leading-none">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="mt-12 md:mt-16 mb-16 md:mb-20 max-w-xl text-lg leading-relaxed text-beige/75">
          Clean, considered websites for small businesses. These are sample sites for fictional businesses; client
          projects will be added here as they launch.
        </p>

        <section id="sample" className="scroll-mt-24 pb-24">
          <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-beige/70 mb-8">Sample websites</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {work
              .filter((w) => w.type === "Sample")
              .map((item) => (
                <Card key={item.id} item={item} />
              ))}
          </div>
        </section>

        <section id="client" className="scroll-mt-24 pb-28">
          <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-beige/70 mb-8">Client work</h2>
          {work.some((w) => w.type === "Client") ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
              {work
                .filter((w) => w.type === "Client")
                .map((item) => (
                  <Card key={item.id} item={item} />
                ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-beige/30 px-8 py-14 text-center text-beige/70">
              <p className="font-serif text-2xl text-beige">Your project could be first.</p>
              <p className="mt-2 text-sm">Client websites will appear here as they launch.</p>
            </div>
          )}
        </section>

        <section id="contact" className="scroll-mt-24 pb-28">
          <div className="group relative overflow-hidden max-w-3xl mx-auto rounded-3xl bg-gradient-to-br from-[#fbf7ee] via-beige to-[#e3d3b4] text-navy px-6 sm:px-10 py-14 md:py-16 text-center transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-28px_rgba(0,0,0,0.55)]">
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-tan/20 blur-3xl transition-all duration-500 group-hover:bg-tan/35 group-hover:scale-125" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-navy/10 blur-3xl transition-all duration-500 group-hover:bg-navy/15 group-hover:scale-125" />
            <div className="relative">
              <h2 className="font-serif font-semibold text-3xl md:text-4xl">Need a website for your business?</h2>
              <p className="mt-4 text-navy/70">Let's talk about what you need.</p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-8 rounded-full bg-tan text-beige px-7 py-3 text-sm font-medium transition-all duration-300 hover:bg-navy hover:text-beige hover:scale-105"
              >
                Get in touch on WhatsApp{" "}
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </section>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto px-6 md:px-10 py-10 text-xs text-beige/60">
        Khadija Shiraz © {new Date().getFullYear()}
      </footer>
    </div>
  );
}
