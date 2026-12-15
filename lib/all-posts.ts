import { blogPosts as olderPosts, type BlogPost } from "./site";
import { novemberReport } from "./blog-november-2026";
import { decemberReport } from "./blog-december-2026";

// Rich monthly market reports, newest first. Add each new month's report
// here (and only here) — the blog list, slug page, homepage and sitemap
// all read from this list.
export const richReports = [decemberReport, novemberReport];

export type RichReport = (typeof richReports)[number];

export function getRichReport(slug: string): RichReport | undefined {
  return richReports.find((r) => r.slug === slug);
}

// Newest first: the rich monthly reports, followed by the earlier posts.
export const blogPosts: BlogPost[] = [
  ...richReports.map((r) => ({
    slug: r.slug,
    title: r.title,
    seoTitle: r.seoTitle,
    date: r.date,
    readTime: r.readTime,
    excerpt: r.excerpt,
    image: r.image,
    imageAlt: r.imageAlt,
  })),
  ...olderPosts,
];
