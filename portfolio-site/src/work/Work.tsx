import { ArrowUpRight, Github } from "lucide-react";
import { work, whatsappLink, type WorkItem } from "../data/work";

function Card({ item }: { item: WorkItem }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-line bg-paper overflow-hidden transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(27,42,65,0.45)]">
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

export default function Work() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 backdrop-blur-sm bg-beige/60">
        <div className="max-w-[1500px] mx-auto px-5 md:px-8 h-16 grid grid-cols-[auto_1fr_auto] items-center gap-3">
          <a
            href="/"
            aria-label="Khadija Shiraz, back to portfolio"
            className="w-10 h-10 rounded-full bg-navy text-beige flex items-center justify-center font-serif font-bold text-lg"
          >
            KS
          </a>
          <nav className="flex items-center justify-center gap-4 sm:gap-8 text-[11px] sm:text-[13px] font-mono tracking-[0.1em] uppercase text-navy">
            {[
              ["Sample", "#sample"],
              ["Client", "#client"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="hover:underline underline-offset-4">
                {label}
              </a>
            ))}
          </nav>
          <a
            href="/"
            className="text-[11px] sm:text-[13px] font-mono tracking-[0.1em] uppercase text-navy hover:underline underline-offset-4"
          >
            ← <span className="hidden sm:inline">Portfolio</span>
          </a>
        </div>
      </header>

      <main>
        <section className="px-3 md:px-6 pt-8 md:pt-12">
          <h1 className="display text-navy leading-[0.82] tracking-[-0.02em] text-center whitespace-nowrap" style={{ fontSize: "var(--hero-size)" }}>
            WEBSITES
          </h1>
        </section>

        <div className="mt-8 md:mt-12 border-y border-navy/25 overflow-hidden">
          <div className="marquee flex w-max py-3 text-[11px] sm:text-[13px] font-mono tracking-[0.12em] uppercase text-navy">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
                {["Websites", "Landing pages", "Small business", "Freelance", "Design", "Development"].map((t) => (
                  <span key={t} className="flex items-center">
                    <span className="px-6 sm:px-10">{t}</span>
                    <span className="text-navy/60">✕</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="mt-12 md:mt-16 mb-16 md:mb-20 max-w-xl text-lg leading-relaxed text-navy-soft">
          Clean, considered websites for small businesses. These are sample sites for fictional businesses; client
          projects will be added here as they launch.
        </p>

        <section id="sample" className="scroll-mt-24 pb-24">
          <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-navy-soft mb-8">Sample websites</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {work
              .filter((w) => w.type === "Sample")
              .map((item) => (
                <Card key={item.id} item={item} />
              ))}
          </div>
        </section>

        <section id="client" className="scroll-mt-24 pb-28">
          <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-navy-soft mb-8">Client work</h2>
          {work.some((w) => w.type === "Client") ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
              {work
                .filter((w) => w.type === "Client")
                .map((item) => (
                  <Card key={item.id} item={item} />
                ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-line px-8 py-14 text-center text-navy-soft">
              <p className="font-serif text-2xl text-navy">Your project could be first.</p>
              <p className="mt-2 text-sm">Client websites will appear here as they launch.</p>
            </div>
          )}
        </section>

        <section id="contact" className="scroll-mt-24 pb-28">
          <div className="group relative overflow-hidden rounded-3xl bg-navy text-beige px-8 py-16 md:py-20 text-center transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-28px_rgba(27,42,74,0.7)]">
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-tan/20 blur-3xl transition-all duration-500 group-hover:bg-tan/35 group-hover:scale-125" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-beige/10 blur-3xl transition-all duration-500 group-hover:bg-beige/15 group-hover:scale-125" />
            <div className="relative">
              <h2 className="font-serif font-semibold text-3xl md:text-4xl">Need a website for your business?</h2>
              <p className="mt-4 text-beige/70">Let's talk about what you need.</p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-8 rounded-full bg-tan text-beige px-7 py-3 text-sm font-medium transition-all duration-300 hover:bg-beige hover:text-navy hover:scale-105"
              >
                Get in touch on WhatsApp{" "}
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </section>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto px-6 md:px-10 py-10 text-xs text-navy-soft">
        © {new Date().getFullYear()} Khadija Shiraz
      </footer>
    </div>
  );
}
