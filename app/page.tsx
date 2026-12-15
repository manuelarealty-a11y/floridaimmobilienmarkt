import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, ShieldCheck, ExternalLink } from "lucide-react";
import { site, regions } from "@/lib/site";
import { blogPosts } from "@/lib/all-posts";

const faqs = [
  {
    q: "Ist 2026 ein guter Zeitpunkt, um in Southwest Florida zu kaufen?",
    a: "Ja — der Markt hat sich deutlich zugunsten der Käufer verschoben. Das Angebot ist größer als in den Vorjahren, Immobilien stehen im Schnitt länger zum Verkauf, und es gibt wieder echten Verhandlungsspielraum beim Preis. Wer gut vorbereitet kauft — Finanzierung oder Eigenkapital geklärt, klare Kriterien definiert —, findet 2026 bessere Konditionen als auf dem Höhepunkt des Verkäufermarkts. Die aktuellen Zahlen dazu finden Sie in unseren Marktberichten.",
    link: true,
  },
  {
    q: "Wie entwickeln sich die Immobilienpreise in Naples und auf Marco Island?",
    a: "Naples und Marco Island gehören zu den wertstabilsten Märkten Floridas — langfristig zeigen beide Lagen eine solide Wertentwicklung. Kurzfristig gibt es, wie überall, Schwankungen: Je nach Segment und Lage bewegen sich die Preise derzeit seitwärts oder leicht nach unten, was Käufern entgegenkommt. Die aktuellen Preisentwicklungen pro Region veröffentlichen wir laufend in unseren Marktberichten.",
    link: true,
  },
  {
    q: "Wo erzielen Käufer in Southwest Florida derzeit die besten Renditen?",
    a: "Das hängt von Ihrer Strategie ab: Für die Ferienvermietung sind Lagen mit erlaubter Kurzzeitvermietung interessant — etwa Strandlagen auf Marco Island oder in Bonita Beach. Für die Langzeitmiete zählen eine stabile Mieternachfrage und moderate HOA-Gebühren. Wichtig: Nicht jede Community erlaubt jede Vermietungsform — das prüfen wir für jedes Objekt individuell. Sprechen Sie mich an, ich zeige Ihnen die aktuell spannendsten Optionen.",
    link: false,
  },
  {
    q: "Wie schnell muss ich mich bei einem guten Angebot entscheiden?",
    a: "Der Zeitdruck der Jahre 2021/2022 ist vorbei. Da Immobilien heute im Schnitt deutlich länger am Markt sind, haben Käufer wieder Zeit für eine zweite Besichtigung, eine saubere Prüfung und eine überlegte Verhandlung. Trotzdem gilt: Exzellent bepreiste Objekte in Top-Lagen sind weiter schnell vergriffen — wer suchbereit ist und seine Finanzierung geklärt hat, sichert sich die besten Chancen.",
    link: false,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

const steps = [
  { n: "01", title: "Marktanalyse", desc: "Aktuelle Marktberichte, Preise und Trends für Ihre Wunschregion." },
  { n: "02", title: "Objektauswahl", desc: "Besichtigungen – auch per Video für Käufer aus Deutschland, Österreich und der Schweiz." },
  { n: "03", title: "Angebot & Verhandlung", desc: "Kaufangebot einreichen, Preisverhandlung, Vertrag prüfen." },
  { n: "04", title: "Closing & Übergabe", desc: "Title-Prüfung, Signing, Schlüsselübergabe – fertig!" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={site.heroImage}
            alt="Luxusvilla in Southwest Florida"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/50 to-stone-950/20" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-28 md:py-36">
          <p className="text-sm uppercase tracking-[0.25em] text-[#7fd9c4]">
            Marktberichte & Preisanalysen · Southwest Florida seit 2009
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-tight text-white md:text-5xl">
            Immobilienmarkt Marco Island &amp; Naples – Marktbericht Southwest Florida
          </h1>
          <p className="mt-5 max-w-xl text-stone-200">
            Aktuelle Marktberichte, Preisanalysen und Regionsprofile für Marco
            Island, Naples, Bonita Springs und Estero – von Ihrer
            deutschsprachigen Maklerin Manuela Schinagl.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/markt"
              className="rounded-full bg-[#0f6b5c] px-6 py-3 text-sm font-medium text-white hover:bg-[#0b5346]"
            >
              Aktuellen Marktbericht lesen
            </Link>
            <a
              href={`${site.kaufSiteUrl}/objekte`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-full border border-white/60 px-6 py-3 text-sm font-medium text-white hover:bg-white/10"
            >
              Immobilien ansehen <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-14 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              ["17+", "Jahre Erfahrung"],
              ["5,0/5,0", "49 Reviews"],
              ["4", "Regionen SW-Florida"],
              [site.license, "FL-Maklerlizenz"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-serif text-2xl text-white">{n}</p>
                <p className="text-xs text-stone-300">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regions */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#0f6b5c]">Regionen</p>
            <h2 className="mt-2 font-serif text-3xl text-stone-900">
              Regionen in Southwest Florida
            </h2>
          </div>
          <Link href="/regionen" className="hidden items-center gap-1 text-sm text-[#0f6b5c] hover:underline md:flex">
            Alle Regionen <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {regions.map((r) => (
            <Link
              key={r.slug}
              href={`/regionen/${r.slug}`}
              className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={r.image}
                  alt={`${r.name} Immobilien Florida`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-serif text-lg text-stone-900">{r.name}</h3>
                <p className="mt-1 text-sm text-stone-500">{r.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Warum floridaimmobilienmarkt.de */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#0f6b5c]">Warum floridaimmobilienmarkt.de?</p>
            <h2 className="mt-2 font-serif text-3xl text-stone-900">
              Der Markt in Zahlen – jeden Monat neu
            </h2>
            <ul className="mt-8 space-y-5">
              {[
                "Monatlicher Marktbericht – Medianpreise, Angebotslage, Verkaufsdauer und Zinsniveau für Naples & Collier County, jeden Monat neu. Aktuell: Dezember 2026.",
                "Regionen im Vergleich – Naples, Marco Island, Bonita Springs und Estero getrennt betrachtet, weil sich die Märkte unterschiedlich entwickeln.",
                "Condos gegen Einfamilienhäuser – die Kluft zwischen den Segmenten wird in jedem Bericht getrennt ausgewiesen.",
                "Auf Deutsch erklärt – was die Zahlen für Käufer aus Deutschland, Österreich und der Schweiz bedeuten.",
                "Ohne Maklerwerbung – hier stehen Marktdaten im Mittelpunkt; wer kaufen will, findet die Kaufberatung auf der Schwesterseite floridaimmobilienkauf.de.",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-stone-700">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0f6b5c]" />
                  {t}
                </li>
              ))}
            </ul>
            <Link
              href="/markt"
              className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-[#0f6b5c] hover:underline"
            >
              Zum aktuellen Marktbericht <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative">
            <div className="relative mx-auto h-96 w-full max-w-sm overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/manuela-about.webp"
                alt="Manuela Schinagl – Immobilienmaklerin Florida"
                fill
                sizes="(max-width: 640px) 100vw, 384px"
                className="object-cover"
              />
            </div>
            <div className="mx-auto mt-4 flex max-w-sm items-center justify-center gap-2 text-sm text-stone-600">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              5,0 / 5,0 ·{" "}
              <a href={site.rateMyAgent} target="_blank" rel="noreferrer" className="underline">
                49 Bewertungen
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Find a property CTA (links out to floridaimmobilienkauf.de instead of duplicating listings) */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center shadow-sm">
          <p className="text-sm uppercase tracking-[0.2em] text-[#0f6b5c]">Objekte finden</p>
          <h2 className="mt-2 font-serif text-3xl text-stone-900">
            Aktuelle Kaufobjekte in Southwest Florida
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-stone-600">
            Die vollständige, laufend aktualisierte Objektübersicht mit Villen,
            Condos und Waterfront-Immobilien finden Sie auf unserer
            Schwesterseite floridaimmobilienkauf.de.
          </p>
          <a
            href={`${site.kaufSiteUrl}/objekte`}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#0f6b5c] px-6 py-3 text-sm font-medium text-white hover:bg-[#0b5346]"
          >
            Objekte auf floridaimmobilienkauf.de ansehen <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Process */}
      <section className="bg-stone-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm uppercase tracking-[0.2em] text-[#7fd9c4]">So läuft es ab</p>
          <h2 className="mt-2 font-serif text-3xl">Immobilienkauf in Florida – Schritt für Schritt</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n}>
                <p className="font-serif text-3xl text-[#3fae98]">{s.n}</p>
                <h3 className="mt-2 font-medium">{s.title}</h3>
                <p className="mt-2 text-sm text-stone-300">{s.desc}</p>
              </div>
            ))}
          </div>
          <Link
            href="/markt"
            className="mt-10 inline-flex items-center gap-1 text-sm font-medium text-[#7fd9c4] hover:underline"
          >
            Vollständigen Marktbericht lesen <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Blog */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#0f6b5c]">Expertenwissen</p>
            <h2 className="mt-2 font-serif text-3xl text-stone-900">Aktuelle Marktberichte</h2>
          </div>
          <Link href="/blog" className="hidden items-center gap-1 text-sm text-[#0f6b5c] hover:underline md:flex">
            Zum Blog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {blogPosts.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <p className="text-xs text-stone-500">{post.date} · {post.readTime}</p>
                <h3 className="mt-2 font-serif text-lg text-stone-900">{post.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-stone-600">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-6">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
          <p className="text-center text-sm uppercase tracking-[0.2em] text-[#0f6b5c]">FAQ</p>
          <h2 className="mt-2 text-center font-serif text-3xl text-stone-900">
            Häufige Fragen zum Immobilienmarkt in Southwest Florida
          </h2>
          <div className="mt-10 divide-y divide-stone-200">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-stone-900">
                  <span className="font-medium">{f.q}</span>
                  <span className="ml-4 text-[#0f6b5c] group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-sm text-stone-600">{f.a}</p>
                {f.link && (
                  <Link
                    href="/markt"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#0f6b5c] hover:underline"
                  >
                    Zum aktuellen Marktbericht <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h2 className="font-serif text-3xl text-stone-900">Bereit für Ihre Florida-Immobilie?</h2>
        <p className="mx-auto mt-3 max-w-xl text-stone-600">
          Starten Sie mit einem kostenlosen, unverbindlichen Beratungsgespräch auf Deutsch.
          Manuela meldet sich persönlich bei Ihnen.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/kontakt" className="rounded-full bg-[#0f6b5c] px-6 py-3 text-sm font-medium text-white hover:bg-[#0b5346]">
            Jetzt Beratung anfragen
          </Link>
          <a href={site.phoneHref} className="rounded-full border border-stone-300 px-6 py-3 text-sm font-medium text-stone-700 hover:bg-stone-100">
            {site.phone} anrufen
          </a>
        </div>
      </section>
    </div>
  );
}