import Link from "next/link";
import { TrendingUp, TrendingDown, Activity, ArrowRight } from "lucide-react";
import { regions, marketStats } from "@/lib/site";

export const metadata = {
  title: "Immobilienmarkt SW-Florida 2026 – für Käufer & Verkäufer",
  alternates: { canonical: "/markt" },
  description:
    "Marktbericht Southwest Florida für Käufer und Verkäufer: Median-Preise, Trends und was das für Ihre Kauf- oder Verkaufsentscheidung bedeutet.",
  keywords: [
    "Immobilienmarkt Southwest Florida",
    "Marktbericht Florida Verkäufer",
    "Haus verkaufen Florida Preis",
    "Verkaufspreis Immobilie Florida 2026",
    "Immobilienmarkt Naples Marco Island Verkäufer",
  ],
};

export default function MarktPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <p className="text-sm uppercase tracking-[0.2em] text-[#0f6b5c]">Marktberichte für Käufer &amp; Verkäufer</p>
      <h1 className="mt-2 font-serif text-4xl text-stone-900">
        Immobilienmarkt Southwest Florida 2026
      </h1>
      <p className="mt-4 max-w-2xl text-stone-600">
        Aktuelle Median-Verkaufspreise und Markttrends für Marco Island,
        Naples, Bonita Springs und Estero – Stand 28. Dezember 2026, aus den
        offiziellen Verbandsstatistiken (NABOR, MIAAOR, CCOR) und
        MLS-Auswertungen (InfoSparks). Jede Zahl ist mit Quelle und Zeitraum
        gekennzeichnet; die Definitionen unterscheiden sich je Region
        (Monats-, 3-Monats- oder 12-Monats-Median). Für eine detaillierte,
        aktuelle Bewertung Ihrer Zielregion empfehlen wir ein persönliches
        Beratungsgespräch mit Manuela Schinagl.
      </p>
      <p className="mt-3 max-w-2xl text-sm text-stone-500">
        Dies ist der vollständige, laufend aktualisierte Marktbericht für
        Southwest Florida. Was diese Zahlen konkret für Ihre Kaufentscheidung
        bedeuten, lesen Sie in unserer{" "}
        <a
          href="https://floridaimmobilienkauf.de/marktbericht"
          className="text-[#0f6b5c] hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Marktanalyse für Käufer auf floridaimmobilienkauf.de
        </a>.
      </p>
      <p className="mt-3 max-w-2xl text-sm text-stone-500">
        Den ausführlichen Bericht mit allen Tabellen und Quellen finden Sie
        im{" "}
        <Link
          href="/blog/immobilienmarkt-suedwest-florida-dezember-2026"
          className="text-[#0f6b5c] hover:underline"
        >
          Marktbericht Dezember 2026
        </Link>
        .
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {marketStats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-wide text-stone-500">{s.label}</p>
              {s.trend === "up" && <TrendingUp className="h-4 w-4 text-[#0f6b5c]" />}
              {s.trend === "down" && <TrendingDown className="h-4 w-4 text-[#0f6b5c]" />}
              {s.trend === "flat" && <Activity className="h-4 w-4 text-stone-400" />}
            </div>
            <p className="mt-3 font-serif text-2xl text-stone-900">{s.value}</p>
            <p className="mt-1 text-xs text-stone-500">{s.change}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-16 font-serif text-2xl text-stone-900">Marktdaten nach Region</h2>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
            <tr>
              <th className="px-6 py-4">Region</th>
              <th className="px-6 py-4">Median-Verkaufspreis</th>
              <th className="px-6 py-4">Trend</th>
              <th className="px-6 py-4">Charakter</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200">
            {regions.map((r) => (
              <tr key={r.slug}>
                <td className="px-6 py-4 font-medium text-stone-900">{r.name}</td>
                <td className="px-6 py-4 text-stone-700">{r.medianPrice}</td>
                <td className="px-6 py-4 text-stone-600">{r.trend}</td>
                <td className="px-6 py-4 text-stone-600">{r.tagline}</td>
                <td className="px-6 py-4">
                  <Link href={`/regionen/${r.slug}`} className="inline-flex items-center gap-1 text-[#0f6b5c] hover:underline">
                    Details <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-stone-400">
        Quellen: {regions.map((r) => r.medianSource).filter((v, i, a) => a.indexOf(v) === i).join(" · ")}
      </p>

      <section className="mt-16 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-2xl text-stone-900">Was den Markt aktuell bewegt</h2>
          <ul className="mt-4 space-y-4 text-stone-700">
            <li>
              <strong>Naples offiziell bei 642.500 $:</strong> Der
              Median-Verkaufspreis lag im November 2026 bei 642.500 $
              (+17,9 % zum Vorjahr, NABOR, Collier County ohne Marco
              Island); Einfamilienhäuser erreichten 855.000 $ (+26,2 %),
              Eigentumswohnungen 402.500 $ (−4,2 %). Der Bestand sank auf
              5.070 Immobilien (−15,1 %), der Verkaufsbestand auf 6,6
              Monate.
            </li>
            <li>
              <strong>November-Sprung ist ein Mix-Effekt:</strong>{" "}
              Hochpreisige Hausverkäufe zogen den Naples-Median nach oben;
              seit Jahresbeginn liegt er bei 600.000 $ – nur +0,8 % zum
              Vorjahr (NABOR). Eigentumswohnungen bleiben das weichere
              Segment.
            </li>
            <li>
              <strong>Marco Island: Bestand −24 %:</strong> 55 Verkäufe im
              November 2026 (+22 % zum Vorjahr) bei nur noch 416 Angeboten
              (MIAAOR); der 12-Monats-Median liegt bei 987.500 $ (County
              Records bis 2. Oktober 2026).
            </li>
            <li>
              <strong>Bonita Springs &amp; Estero eng:</strong> Zusammen 194
              Verkäufe und 265 neue Kaufverträge im November 2026 bei
              1.467 aktiven Angeboten (−20,4 %, CCOR); die 3-Monats-Mediane
              September bis November liegen bei 500.000 $ (Bonita Springs)
              und 514.000 $ (Estero, Worthington Realty/InfoSparks).
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-2xl text-stone-900">Für wen lohnt sich der Einstieg jetzt?</h2>
          <p className="mt-4 text-stone-700">
            Investoren, die auf Ferienvermietung setzen, finden in Estero
            und Bonita Springs weiterhin die moderateren Einstiegspreise
            (3-Monats-Mediane 514.000 $ bzw. 500.000 $, Sep.–Nov. 2026).
            Käufer, die einen Alters- oder Zweitwohnsitz suchen, finden auf
            Marco Island und in Naples ein begrenztes, hochwertiges Angebot
            – der Bestand sinkt in allen vier Regionen gegenüber dem
            Vorjahr, Eigentumswohnungen bieten die meiste Auswahl.
          </p>
          <Link
            href="/kontakt"
            className="mt-6 inline-flex items-center gap-1 rounded-full bg-[#0f6b5c] px-6 py-3 text-sm font-medium text-white hover:bg-[#0b5346]"
          >
            Persönliche Markteinschätzung anfragen
          </Link>
        </div>
      </section>

      <section id="verkaeufer" className="mt-16 rounded-2xl border border-stone-200 bg-stone-50 p-8 md:p-10">
        <p className="text-sm uppercase tracking-[0.2em] text-[#0f6b5c]">Für Verkäufer</p>
        <h2 className="mt-2 font-serif text-2xl text-stone-900">
          Was der Markt 2026 für Ihren Verkauf bedeutet
        </h2>
        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <ul className="space-y-4 text-stone-700">
            <li>
              <strong>Naples:</strong> Der November-Median stieg um 17,9 %
              auf 642.500 $ (NABOR, ohne Marco Island) – vor allem ein
              Mix-Effekt hochpreisiger Hausverkäufe; erzielt wurden im
              Schnitt 94,6 % des Angebotspreises. Das spricht für eine
              realistische, aber selbstbewusste Preisstrategie, besonders
              bei hochwertigen und Wasserlagen. Eigentumswohnungen
              (−4,2 % im Median) brauchen mehr Preisdisziplin.
            </li>
            <li>
              <strong>Marco Island:</strong> Nur noch 416 Angebote
              (−24 % zum Vorjahr, MIAAOR, November 2026) und 55 Verkäufe
              (+22 %) – ein enges Angebot stützt gut positionierte
              Immobilien; der 12-Monats-Median liegt bei 987.500 $.
            </li>
            <li>
              <strong>Bonita Springs &amp; Estero:</strong> 194 Verkäufe,
              265 neue Kaufverträge und 20,4 % weniger Bestand im November
              2026 (CCOR) – die Nachfrage ist da, marktgerechte
              Einstiegspreise entscheiden über eine zügige Vermarktung
              (mediane Vermarktungsdauer: 37 Tage).
            </li>
            <li>
              <strong>Timing:</strong> Mit der Wintersaison steigt die
              Nachfrage der Snowbirds – wer verkaufen will, sollte
              Vorbereitung (Home Staging, Fotos, Preisstrategie) jetzt
              abschließen, statt auf mehr Konkurrenz im Angebot zu warten.
            </li>
          </ul>
          <div>
            <p className="text-stone-700">
              Eine erfolgreiche Preisstrategie berücksichtigt nicht nur den
              regionalen Median, sondern auch Lage, Zustand und
              Vergleichsverkäufe Ihrer konkreten Immobilie. Eine erste
              Einschätzung hilft, realistische Erwartungen zu setzen.
            </p>
            <Link
              href="https://floridaimmobilienkauf.de/ratgeber/verkaufsablauf-florida-deutsche"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-[#0f6b5c] hover:underline"
            >
              Verkaufsablauf &amp; Steuertipps für Verkäufer <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <br />
            <Link
              href="/kontakt"
              className="mt-6 inline-flex items-center gap-1 rounded-full bg-[#0f6b5c] px-6 py-3 text-sm font-medium text-white hover:bg-[#0b5346]"
            >
              Verkaufseinschätzung anfragen
            </Link>
          </div>
        </div>
      </section>

      <p className="mt-16 text-xs text-stone-400">
        Hinweis: Stand 28. Dezember 2026. Die genannten Medianpreise
        stammen aus den jeweils gekennzeichneten Quellen und Zeiträumen
        (NABOR November 2026 für Naples ohne Marco Island; MIAAOR November
        2026 und County Records für Marco Island; CCOR November 2026 sowie
        Worthington Realty/InfoSparks September bis November 2026 für
        Bonita Springs und Estero) und dienen der ersten Orientierung.
        Monats-, 3-Monats- und 12-Monats-Mediane sind nicht direkt
        miteinander vergleichbar. Sie ersetzen keine individuelle
        Marktbewertung Ihrer Zielimmobilie. Für eine verbindliche
        Einschätzung kontaktieren Sie uns bitte direkt.
      </p>
    </div>
  );
}
