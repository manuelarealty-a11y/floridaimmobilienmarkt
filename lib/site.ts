export const site = {
  name: "Florida Immobilienmarkt",
  domain: "floridaimmobilienmarkt.de",
  kaufSiteUrl: "https://floridaimmobilienkauf.de",
  phone: "+1 (239) 450-5622",
  phoneHref: "tel:+12394505622",
  whatsapp:
    "https://wa.me/12394505622?text=Hallo%20Manuela%2C%20ich%20interessiere%20mich%20f%C3%BCr%20eine%20Immobilie%20in%20SW-Florida.",
  email: "office@floridaimmobilienmarkt.de",
  address: "950 N. Collier Blvd, Suite 400, Marco Island, FL 34145",
  rateMyAgent:
    "https://www.ratemyagent.com/real-estate-agent/manuela-schinagl-azzgvy/sales/overview",
  license: "BK3216655",
  heroImage: "https://galaxy-prod.tlcdn.com/gen/30fcbd74b5c94293b9bc3b42f60a2ea4.png",
  instagram: "https://www.instagram.com/manuelarealty",
  linkedin: "https://www.linkedin.com/in/manuela-schinagl-67975631",
  facebook: "https://www.facebook.com/Floridaimmobilienkauf/",
};

export const regions = [
  {
    slug: "marco-island",
    name: "Marco Island",
    tagline: "Exklusive Strandlage, Wasserfront-Immobilien, gehobenes Inselleben",
    image: "https://galaxy-prod.tlcdn.com/gen/db6a9019316a4ef8bd950a5f6f8a5878.png",
    medianPrice: "987.500 $ (12-Monats-Median)",
    medianSource: "Domain Realty Group / County Records, 12 Monate bis 2. Oktober 2026 (816 Verkäufe)",
    trend: "Nov. 2026: 55 Verkäufe (+22 %) · Bestand 416 (−24 %) · Condo-Median 714.500 $ (MIAAOR)",
    description:
      "Marco Island gilt als eine der exklusivsten Barriereinseln Südwestfloridas – kilometerlange weiße Sandstrände, türkisfarbenes Wasser und ein ruhiges Inselleben treffen auf gehobene Wasserfront-Architektur.",
    highlights: [
      "Direkter Zugang zum Golf von Mexiko",
      "Bootsdocks & Kanal-Grundstücke",
      "Tigertail Beach & Crescent Beach",
      "Ruhige, familienfreundliche Inselgemeinde",
    ],
  },
  {
    slug: "naples",
    name: "Naples",
    tagline: "Fifth Avenue, Top-Golfanlagen, luxuriöse Condos & Villen",
    image: "https://galaxy-prod.tlcdn.com/gen/9c5e58ce919b463987a7ff55c96b90ac.png",
    medianPrice: "598.750 $ (Median, Oktober 2026)",
    medianSource: "NABOR, Oktober 2026 – Collier County ohne Marco Island (offiziell, veröffentlicht 27. Nov. 2026)",
    trend: "+4,1 % zum Vorjahr · Haus 750.000 $ · Condo 400.000 $ · Bestand 4.739 (−15,9 %)",
    description:
      "Naples verbindet mondäne Einkaufsmeilen wie die 5th Avenue South mit erstklassigen Golfclubs und einigen der teuersten Postleitzahlen der USA – etwa Port Royal und Pelican Bay.",
    highlights: [
      "Port Royal & Pelican Bay",
      "Weltklasse-Golfplätze",
      "Fine Dining & Kunstgalerien",
      "Naples Pier & Downtown-Flair",
    ],
  },
  {
    slug: "bonita-springs",
    name: "Bonita Springs",
    tagline: "Familienfreundlich, Naturparks, attraktive Preisspanne",
    image: "https://galaxy-prod.tlcdn.com/gen/233820ee371648748bc601e4cba423ba.png",
    medianPrice: "500.000 $ (3-Monats-Median Sep.–Nov. 2026)",
    medianSource: "Worthington Realty / InfoSparks, September bis November 2026",
    trend: "Haus 712.500 $ · Condo 380.000 $ (3 Monate Sep.–Nov. 2026)",
    description:
      "Bonita Springs bietet ein attraktives Preis-Leistungs-Verhältnis zwischen Naples und Fort Myers, mit Naturschutzgebieten, Golf-Communities und direktem Strandzugang.",
    highlights: [
      "Bonita Bay & Barefoot Beach",
      "Gutes Preis-Leistungs-Verhältnis",
      "Naturschutzgebiete & Kanäle",
      "Kurze Distanz zu Naples & Estero",
    ],
  },
  {
    slug: "estero",
    name: "Estero",
    tagline: "Moderne Entwicklungen, hervorragende Infrastruktur",
    image: "https://galaxy-prod.tlcdn.com/gen/9997cc685ae94d17a65f6e8f35ad6d41.png",
    medianPrice: "514.000 $ (3-Monats-Median Sep.–Nov. 2026)",
    medianSource: "Worthington Realty / InfoSparks, September bis November 2026",
    trend: "Haus 661.250 $ · Condo 338.200 $ (3 Monate Sep.–Nov. 2026)",
    description:
      "Estero zählt zu den am schnellsten wachsenden Gemeinden in Southwest Florida – mit modernen Golf- und See-Communities wie Miromar Lakes und exzellenter Infrastruktur.",
    highlights: [
      "Miromar Lakes Beach & Golf Club",
      "Junge, wachsende Infrastruktur",
      "Gute Anbindung an RSW Airport",
      "Attraktiv für Investoren",
    ],
  },
];

type BlogPostContentBlock = { type: "h2" | "p"; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle?: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt?: string;
  content?: BlogPostContentBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "marktbericht-oktober-2026",
    title: "Immobilienmarkt Südwest-Florida im Oktober 2026: Die Zahlen",
    seoTitle: "Marktbericht Oktober 2026: Südwest-Florida",
    date: "1. Oktober 2026",
    readTime: "7 Min. Lesezeit",
    excerpt:
      "Marktbericht Oktober 2026: Medianpreise, Angebotslage, Verkaufsdauer und Zinsniveau in Naples & Collier County – plus die wachsende Kluft zwischen Condos und Einfamilienhäusern.",
    image: "https://g.tlcdn.com/view/6f29477b4cd04f14b43b7c1e135c57db.jpg",
    imageAlt: "Luftaufnahme der Küste von Naples, Florida bei Sonnenuntergang",
    content: [
      {
        type: "p",
        text: "Der Markt in Südwest-Florida zeigt sich zum Herbstbeginn zweigeteilt: Während Einfamilienhäuser weiter zulegen, stehen Condos unter Druck. Hier die aktuellen Zahlen – mit Quellen.",
      },
      {
        type: "h2",
        text: "Preise: stabil auf hohem Niveau",
      },
      {
        type: "p",
        text: "Median-Verkaufspreis (NABOR, Juli 2026, Collier County): 590.000 USD bei 733 abgeschlossenen Verkäufen und 762 neuen Vertragsabschlüssen. Erreicht wurden im Schnitt 94,4 % des Angebotspreises. Quelle: NABOR-Marktbericht Juli 2026.",
      },
      {
        type: "p",
        text: "Realtor.com (September 2026, Naples): Median-Angebotspreis 689.900 USD, Median-Verkaufspreis 595.900 USD, 371 USD pro Quadratfuß. Quelle: realtor.com Marktübersicht Naples, Stand September 2026.",
      },
      {
        type: "h2",
        text: "Angebot: weiter rückläufig",
      },
      {
        type: "p",
        text: "5.968 aktive Angebote im September (Realtor.com) – ein Rückgang von 14,3 % gegenüber dem Vorjahr. 5,8 Monate Angebotsbestand laut NABOR (Juli) – das liegt im Bereich eines ausgeglichenen Marktes, allerdings mit großen Unterschieden je nach Segment.",
      },
      {
        type: "h2",
        text: "Die große Kluft: Condos vs. Einfamilienhäuser",
      },
      {
        type: "p",
        text: "Das ist die bestimmende Geschichte des Jahres. Bei Condos lag der Medianpreis im Juli 2026 bei 400.000 USD (−4,8 % gegenüber Vorjahr), bei einer durchschnittlichen Verkaufsdauer von 120 Tagen und 6,0 Monaten Angebotsbestand. Einfamilienhäuser dagegen erreichten 745.000 USD (+12,9 % gegenüber Vorjahr), verkauften sich im Schnitt in 99 Tagen und hatten einen Angebotsbestand von 5,6 Monaten. Quellen: NABOR Juli 2026, aufbereitet von naplesed.com (September 2026).",
      },
      {
        type: "p",
        text: "Die Ursachen sind strukturell, nicht konjunkturell: Inspektionspflichten, Rücklagenfinanzierung, Versicherungsneubewertung und eine Käuferschaft, die das Condo-Risiko neu einpreist. Für Käufer bedeutet das: Auswahl und Verhandlungsmacht. Für Verkäufer: Preisdisziplin.",
      },
      {
        type: "h2",
        text: "Zinsen & Versicherung",
      },
      {
        type: "p",
        text: "30-jährige Hypothek: ca. 6,76 % Mitte September 2026 (Freddie Mac, via yournaplesexpert.com). Das Kaufkraft-Klima bleibt damit anspruchsvoll; Bauträger kontern mit Zinsaktionen (z. B. FHA-Angebote um 4,875 %).",
      },
      {
        type: "p",
        text: "Versicherung: Landesweit entspannt sich der Markt (mehrere Anbieter senkten 2026 die Prämien), doch Collier County verzeichnete im ersten Halbjahr 2026 einen der stärksten Prämienanstiege der USA (über 25 %). Für jedes Küstenobjekt gilt: individuelles Angebot einholen, keine Durchschnittswerte annehmen.",
      },
      {
        type: "h2",
        text: "Luxussegment: weiter Verkäufermarkt",
      },
      {
        type: "p",
        text: "Ab ca. 2 Mio. USD bleibt es ein Verkäufermarkt: Über 60 % der Transaktionen laufen in bar, die Nachfrage übersteigt das Angebot – insbesondere in Lagen wie Olde Naples, Port Royal und Park Shore.",
      },
      {
        type: "h2",
        text: "Ausblick: Snowbird-Saison",
      },
      {
        type: "p",
        text: "Mit dem Herbst beginnt das strategische Fenster vor der Wintersaison: Das Angebot ist derzeit überschaubar, die Konkurrenz noch gering. Käufer finden jetzt Verhandlungsspielraum, der im Januar regelmäßig verschwindet; Verkäufer treffen auf ernsthafte Ganzjahreskäufer ohne den Lärm des Winterangebots.",
      },
      {
        type: "p",
        text: "Hinweis: Alle Zahlen mit Stand September 2026 aus den genannten Quellen. NABOR veröffentlicht Monatsdaten mit ca. 6–8 Wochen Verzögerung; der nächste Bericht (August) wird diesen Überblick aktualisieren.",
      },
      {
        type: "p",
        text: "Möchten Sie eine individuelle Einschätzung für Ihre Zielregion oder ein konkretes Objekt? Kontaktieren Sie mich gerne für ein kostenloses, unverbindliches Beratungsgespräch auf Deutsch.",
      },
      {
        type: "p",
        text: "Kontakt: Manuela Schinagl, Manuela Realty International – (239) 450-5622, manuelarealty@gmail.com",
      },
    ],
  },
  {
    slug: "sw-florida-immobilien-september-2026",
    title: "Marktbericht September 2026: SW-Florida Immobilienmarkt",
    seoTitle: "Marktbericht September 2026: SW-Florida",
    date: "1. September 2026",
    readTime: "7 Min. Lesezeit",
    excerpt:
      "Zinsen, Käufermarkt bei Eigentumswohnungen und stabile Nachfrage: Der Marktbericht September 2026 für Naples, Marco Island, Bonita Springs und Estero.",
    image: "https://galaxy-prod.tlcdn.com/gen/b90ced06d8684387b7bb6c4e03e4ebd3.png",
    content: [
      {
        type: "p",
        text: "Der September markiert traditionell den Übergang in die ruhigere Nebensaison in Southwest Florida – doch 2026 bringt zusätzliche Dynamik durch steigende Finanzierungskosten und ein zunehmend differenziertes Angebot zwischen Eigentumswohnungen und Einfamilienhäusern. Als deutschsprachige Maklerin mit über 17 Jahren Erfahrung in Naples, Marco Island, Bonita Springs und Estero ordne ich die wichtigsten Entwicklungen für Käufer und Verkäufer ein.",
      },
      {
        type: "h2",
        text: "Zinsen und Wirtschaft: Was Käufer jetzt wissen müssen",
      },
      {
        type: "p",
        text: "Die Rendite zehnjähriger US-Staatsanleihen ist zuletzt auf rund 4,79% gestiegen – den höchsten Stand seit Anfang 2025. Gleichzeitig gilt eine Zinserhöhung der US-Notenbank im September mit über 50% Wahrscheinlichkeit als möglich, während steigende Ölpreise die allgemeine Inflationssorge zusätzlich befeuern. Für Käufer bedeutet das: Wer heute eine Finanzierung darstellen kann, sollte nicht auf niedrigere Zinsen warten, da eine kurzfristige Verbesserung nicht gesichert ist.",
      },
      {
        type: "h2",
        text: "Preisentwicklung im Regionsvergleich: Naples, Marco Island, Bonita Springs, Estero",
      },
      {
        type: "p",
        text: "Im Regionsvergleich zeigt sich weiterhin eine deutliche Differenzierung. Naples liegt mit einem Median-Verkaufspreis von ca. 575.000–625.000 $ (NABOR, August 2026: 575.000 $; Realtor.com, September 2026: 595.900 $) weiterhin im oberen Bereich der Region, wobei aktuelle Marktberichte für August 2026 auch hier eine leichte monatliche Abkühlung von etwa -1% andeuten. Marco Island liegt bei rund 860.000 $ (Realtor.com, September 2026; Redfin, August 2026: ca. 874.000 $). Bonita Springs notiert bei ca. 525.000–545.000 $ (Realtor.com, September 2026: 525.000 $; Redfin/Zillow, August 2026: ca. 545.000 $) und Estero bei ca. 490.000–500.000 $ (Redfin/Zillow, August 2026). Southwest Florida insgesamt meldete für August 2026 einen regionalen Median-Verkaufspreis von rund 360.000 $ bei 32.307 aktiven Angeboten laut regionalen MLS-Daten.",
      },
      {
        type: "h2",
        text: "Eigentumswohnungen: Käufermarkt mit Verhandlungsspielraum",
      },
      {
        type: "p",
        text: "Bei Eigentumswohnungen hat sich die Marktlage klar zugunsten der Käufer verschoben. Das Angebot ist auf 7 bis 10 Monate Bestand angewachsen, was Käufern deutlich mehr Verhandlungsspielraum bei Preis und Konditionen verschafft. Ein wesentlicher Treiber sind die nach den verschärften Vorschriften in Folge des Surfside-Einsturzes gestiegenen HOA-Gebühren und Sonderumlagen, die viele Eigentümer zum Verkauf bewegen. Käufer, die eine Eigentumswohnung in Naples oder Marco Island suchen, profitieren aktuell von einer deutlich stärkeren Verhandlungsposition als noch vor einem Jahr.",
      },
      {
        type: "h2",
        text: "Einfamilienhäuser und Neubau: Anreize für Käufer",
      },
      {
        type: "p",
        text: "Bei Einfamilienhäusern zeigt sich ein gegensätzliches Bild: Die Zahl aktiver Angebote ist um 22 bis 24% gesunken, was gut positionierte, richtig bepreiste Objekte weiterhin schnell verkaufen lässt. Gleichzeitig bauen Bauträger in Teilen Floridas ihre Fertigstellungs-Incentives aus, da ein Teil der Neubauten unverkauft bleibt – für Käufer ergeben sich dadurch Verhandlungsmöglichkeiten bei Ausstattung, Abschlusskosten und Konditionen, insbesondere bei Neubauprojekten in Estero und den Randlagen von Bonita Springs.",
      },
      {
        type: "h2",
        text: "Fazit & Ausblick für Käufer und Verkäufer",
      },
      {
        type: "p",
        text: "Mit der Hurrikansaison, die formal noch bis Ende November andauert, bleibt eine gewisse saisonale Zurückhaltung im Markt üblich. Dennoch bewegen sich gut positionierte, marktgerecht bepreiste Immobilien weiterhin zügig, während Käufer bei Eigentumswohnungen aktuell von spürbar mehr Verhandlungsspielraum profitieren. Verkäufer sollten ihre Preisstrategie an die jeweilige Objektklasse anpassen, Käufer sollten Finanzierungsangebote frühzeitig sichern.",
      },
      {
        type: "p",
        text: "Möchten Sie eine individuelle Einschätzung für Ihre Zielregion oder ein konkretes Objekt? Kontaktieren Sie mich gerne für ein kostenloses, unverbindliches Beratungsgespräch auf Deutsch.",
      },
    ],
  },
  {
    slug: "sw-florida-immobilien-august-2026",
    title: "Investitionsstrategien SW Florida August 2026",
    seoTitle: "Investieren in SW-Florida: August 2026",
    date: "1. August 2026",
    readTime: "6 Min. Lesezeit",
    excerpt:
      "Seit mehr als zwei Jahrzehnten begleite ich deutschsprachige Investoren bei ihren Immobilienprojekten in Southwest Florida. Die Region hat sich zu einem der gefragtesten Investmentmärkte der USA entwickelt.",
    image: "https://galaxy-prod.tlcdn.com/gen/2d6d7af5905a4100a3db32783b11ab94.png",
  },
  {
    slug: "sw-florida-immobilien-juli-2026",
    title: "Marktbericht Juli 2026: Auswirkungen der Hurricane-Saison auf Angebot und Preise",
    seoTitle: "Marktbericht Juli 2026: Hurricane-Saison",
    date: "1. Juli 2026",
    readTime: "6 Min. Lesezeit",
    excerpt:
      "Unsere monatliche Datenauswertung zeigt: Zwischen Juni und November verschiebt sich die Nachfrage in SW-Florida saisonal – Inventar, Preisverhandlungsspielraum und Tage-bis-Verkauf entwickeln sich in Naples, Marco Island, Bonita Springs und Estero unterschiedlich stark.",
    image: "https://galaxy-prod.tlcdn.com/gen/bca8a3774ce8459a93714de64dea8014.png",
  },
  {
    slug: "sw-florida-immobilienmarkt-juni-2026",
    title: "Marktdaten Juni 2026: Medianpreise und Angebotslage im Regionsvergleich",
    seoTitle: "Marktdaten Juni 2026: Regionsvergleich",
    date: "9. Juni 2026",
    readTime: "6 Min. Lesezeit",
    excerpt:
      "Im Regionsvergleich Juni 2026 zeigen sich deutliche Unterschiede: Während Naples weiter zulegt, kühlen Bonita Springs und Estero leicht ab. Ein datengestützter Überblick über Medianpreise, Tage-bis-Verkauf und Angebotsdichte in allen vier SW-Florida-Regionen.",
    image: "https://galaxy-prod.tlcdn.com/gen/017994a446204c5cbbb596b09c095d66.png",
  },
];

export const marketStats = [
  {
    label: "Median-Verkaufspreis Naples (Okt. 2026)",
    value: "598.750 $",
    trend: "up" as "up" | "down" | "flat",
    change: "+4,1 % zum Vorjahr · NABOR, Oktober 2026, ohne Marco Island · Bestand 4.739 (−15,9 %)",
  },
  {
    label: "Median-Verkaufspreis Marco Island (12 Monate)",
    value: "987.500 $",
    trend: "down" as const,
    change: "12 Monate bis 2. Okt. 2026, County Records · Nov. 2026: 55 Verkäufe, Bestand 416 (−24 %, MIAAOR)",
  },
  {
    label: "Median-Verkaufspreis Bonita Springs (3 Monate)",
    value: "500.000 $",
    trend: "flat" as const,
    change: "Sep.–Nov. 2026 · Worthington Realty/InfoSparks · Haus 712.500 $ · Condo 380.000 $",
  },
  {
    label: "Median-Verkaufspreis Estero (3 Monate)",
    value: "514.000 $",
    trend: "flat" as const,
    change: "Sep.–Nov. 2026 · Worthington Realty/InfoSparks · Haus 661.250 $ · Condo 338.200 $",
  },
];
