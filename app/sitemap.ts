import type { MetadataRoute } from "next";
import { getContent } from "@/lib/getContent";
import { seoPages } from "@/lib/seoPages";
import { industries, industryPath } from "@/lib/industries";
import { caseStudyPath, indexableCaseStudies } from "@/lib/caseStudies";
import { blogPath, blogPosts } from "@/lib/blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const c = await getContent();
  const now = new Date();
  const paths = ["/", "/services/", "/about/", "/faq/", "/contact/", ...c.services.map((s) => `/services/${s.slug}/`), "/industries/", ...industries.map(industryPath)];
  // Example (placeholder) case studies are noindex, so only real ones are listed.
  paths.push("/case-studies/", ...indexableCaseStudies(c.caseStudies).map(caseStudyPath));
  paths.push(...seoPages.map((p) => `/${p.slug}/`));
  paths.push("/blog/", ...blogPosts.map(blogPath));
  // Blog posts report their own updated date rather than the build time.
  const postDate = (p: string) => blogPosts.find((b) => blogPath(b) === p)?.updated;
  return paths.map((p) => ({
    url: `${c.business.url}${p}`,
    lastModified: postDate(p) ? new Date(`${postDate(p)}T00:00:00+11:00`) : now,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : p.startsWith("/services/") || p.startsWith("/industries/") || p.startsWith("/case-studies/") || seoPages.some((x) => p === `/${x.slug}/`) ? 0.8 : 0.6,
  }));
}
