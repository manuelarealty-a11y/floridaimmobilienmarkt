import type { MetadataRoute } from "next";
import { regions } from "@/lib/site";
import { blogPosts } from "@/lib/all-posts";

const BASE_URL = "https://floridaimmobilienmarkt.de";

// Nur Seiten mit eigenständigem, einzigartigem Content werden aktiv zur
// Indexierung vorgeschlagen (Startseite, Regionen, Marktbericht, Blog).
// Objekte, Über Manuela und Kontakt sind inhaltlich identisch mit
// floridaimmobilienkauf.de und tragen dort ein Canonical-Tag – sie werden
// daher bewusst NICHT in dieser Sitemap gelistet, um Duplicate-Content-
// Konkurrenz zwischen den beiden Domains zu vermeiden. Die Blog-
// Marktberichte sind seit der Bereinigung von floridaimmobilienkauf.de
// exklusiver, einzigartiger Content dieser Domain und werden daher aktiv
// gelistet.
// Ehrliche lastModified-Angaben: kein pauschales "new Date()" (das behauptet
// bei jedem Deploy frische Inhalte und wird von Google ignoriert).
// Nur Seiten mit bekanntem Änderungsdatum tragen ein festes Datum —
// beim nächsten inhaltlichen Update dieser Seiten hier anpassen.
// Alle übrigen Seiten lassen lastModified weg; Blog-Beiträge nutzen
// ihr eigenes Veröffentlichungsdatum.
const UPDATED_2026_12_15 = new Date("2026-12-15");

// Blog-Daten stehen als deutscher Text in den Post-Daten
// (z. B. "3. November 2026"); new Date() parst davon nur einen Teil,
// daher die Monatsnamen hier explizit abbilden.
const GERMAN_MONTHS: Record<string, number> = {
  Januar: 0,
  Februar: 1,
  "März": 2,
  April: 3,
  Mai: 4,
  Juni: 5,
  Juli: 6,
  August: 7,
  September: 8,
  Oktober: 9,
  November: 10,
  Dezember: 11,
};

function parseGermanDate(value: string): Date | undefined {
  const match = value.match(/^(\d{1,2})\.\s+(\S+)\s+(\d{4})$/);
  if (!match) return undefined;
  const month = GERMAN_MONTHS[match[2]];
  if (month === undefined) return undefined;
  return new Date(Date.UTC(Number(match[3]), month, Number(match[1])));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: UPDATED_2026_12_15,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/regionen`,
      lastModified: UPDATED_2026_12_15,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/markt`,
      lastModified: UPDATED_2026_12_15,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: UPDATED_2026_12_15,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const regionRoutes: MetadataRoute.Sitemap = regions.map((r) => ({
    url: `${BASE_URL}/regionen/${r.slug}`,
    lastModified: UPDATED_2026_12_15,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((p) => {
    const lastModified = parseGermanDate(p.date);
    return {
      url: `${BASE_URL}/blog/${p.slug}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    };
  });

  return [...staticRoutes, ...regionRoutes, ...blogRoutes];
}
