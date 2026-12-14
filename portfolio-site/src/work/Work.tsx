import { ArrowUpRight, Github } from "lucide-react";
import { work, whatsappLink, type WorkItem } from "../data/work";

function Card({ item }: { item: WorkItem }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-line bg-paper overflow-hidden transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(27,42,65,0.45)]">
      <div className="aspect-[16/10] bg-beige-deep border-b border-line overflow-hidden">
        {item.image ? (
          <img
            src={item.image}
            alt={`${item.name} website screenshot`}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-serif text-5xl text-navy/25">
            {item.name}
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-7 sm:p-8">
        <div className="flex items-center justify-between gap-3 text-xs tracking-[0.16em] uppercase text-navy-soft font-mono">
          <span>{item.category}</span>
          <span className="rounded-full border border-line px-3 py-1 tracking-[0.12em]">{item.type}</span>
        </div>

        <h2 className="font-serif font-semibold text-3xl mt-5">{item.name}</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-navy-soft">{item.description}</p>

        <ul className="mt-6 mb-8 flex flex-wrap gap-2">
          {item.tech.map((t) => (
            <li key={t} className="text-xs rounded-full bg-beige-deep px-3 py-1 text-navy">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6 border-t border-line flex flex-wrap gap-3">
          {item.live && (
            <a
              href={item.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-tan text-navy px-5 py-2.5 text-sm font-medium hover:brightness-95 transition"
            >
              View live site <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
          {item.github && (
            <a
              href={item.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-navy/30 px-5 py-2.5 text-sm font-medium hover:border-navy transition-colors"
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
      <header className="sticky top-0 z-50 bg-navy text-beige">
        <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <a
            href="/"
            aria-label="Khadija Shiraz, back to portfolio"
            className="w-10 h-10 rounded-full bg-beige text-navy flex items-center justify-center font-serif font-bold text-lg"
          >
            KS
          </a>
          <a href="/" className="text-sm font-mono tracking-[0.14em] uppercase text-beige/80 hover:text-beige transition-colors">
            ← Portfolio
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 md:px-10">
        <section className="pt-16 pb-20 md:pt-24 md:pb-28 max-w-2xl">
          <p className="text-xs font-mono tracking-[0.22em] uppercase text-navy-soft">Selected work</p>
          <h1 className="font-serif font-semibold text-5xl md:text-6xl leading-[1.05] mt-5">Websites</h1>
          <p className="mt-6 text-lg leading-relaxed text-navy-soft">
            Clean, considered websites for small businesses. These are sample sites for fictional businesses; client
            projects will be added here as they launch.
          </p>
        </section>

        <section aria-label="Websites" className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 pb-28">
          {work.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </section>

        <section className="border-t border-line py-20 text-center">
          <h2 className="font-serif font-semibold text-3xl md:text-4xl">Need a website for your business?</h2>
          <p className="mt-4 text-navy-soft">Let's talk about what you need.</p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 mt-8 rounded-full bg-primary text-paper px-7 py-3 text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Get in touch on WhatsApp <ArrowUpRight className="w-4 h-4" />
          </a>
        </section>
      </main>

      <footer className="max-w-6xl mx-auto px-6 md:px-10 py-10 text-xs text-navy-soft">
        © {new Date().getFullYear()} Khadija Shiraz
      </footer>
    </div>
  );
}
