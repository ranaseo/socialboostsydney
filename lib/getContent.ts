import "server-only";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { deepMerge, defaultContent, type SiteContent } from "./content";
import { kvGet } from "./db";
import { site } from "./site";

export const CONTENT_KEY = "site_content";
export const CONTENT_TAG = "site-content";

// Raw stored content (no cache), used by the admin panel.
// The live site serves https://www.socialboostsydney.com.au and redirects the bare
// domain there, so canonicals, sitemap and schema must use the www host. An older
// saved "Website URL" without www is corrected here.
function canonicalHost(c: SiteContent): SiteContent {
  const url = c.business.url.replace(/^https?:\/\/socialboostsydney\.com\.au(?=\/|$)/i, "https://www.socialboostsydney.com.au");
  return url === c.business.url ? c : { ...c, business: { ...c.business, url } };
}

// SEO text that was shortened after the Dec 2026 audit (titles 60 characters or
// fewer, meta descriptions 155 or fewer). The admin panel stores a full copy of
// these fields once it has been saved, so the new code defaults would never show.
// Stored values that still equal an OLD default are swapped for the new one;
// anything the admin has edited by hand is left alone.
const SHORTENED_SEO = new Map<string, string>([
  ["Case Studies | SEO & Social Media Results Sydney | Social Boost",
   "SEO & Social Media Case Studies Sydney | Social Boost"],
  ["How we designed a 12-page, mobile-first WordPress website for a Blacktown cleaning and pest control company, with service pages, WhatsApp booking and local SEO.",
   "How we designed a 12-page, mobile-first WordPress site for a Blacktown cleaning and pest control firm, with service pages, WhatsApp booking and local SEO."],
  ["Indian Ethnic Wear Case Study | E-commerce SEO & Social Media Sydney",
   "Indian Ethnic Wear Case Study | Ecommerce SEO & Social Media"],
  ["How Social Boost Sydney grows an Indian ethnic fashion e-commerce store in Blacktown with e-commerce SEO, social media content and paid ads. Verified Search Console data.",
   "How we grow an Indian ethnic fashion e-commerce store in Blacktown with e-commerce SEO, social media content and paid ads. Verified Search Console data."],
  ["E-commerce Website Design Case Study: Indian Ethnic Wear Sydney",
   "E-commerce Website Design Case Study | Indian Ethnic Wear"],
  ["Social Media Marketing FAQ Sydney | Costs, Results & Contracts",
   "Social Media Marketing FAQ Sydney | Costs & Results"],
  ["Done-for-you social media management in Sydney. Content calendar, posting, captions, hashtags and community replies on Instagram, Facebook, TikTok and LinkedIn.",
   "Done-for-you social media management in Sydney: content calendar, posting, captions and community replies on Instagram, Facebook, TikTok and LinkedIn."],
  ["Social Media Content Creation Sydney | Reels & UGC | Social Boost Sydney",
   "Social Media Content Creation Sydney | Reels & UGC"],
  ["Local SEO Sydney & Google Business Profile | Social Boost Sydney",
   "Local SEO Sydney & Google Business Profile | Social Boost"],
  ["Ecommerce SEO Sydney | Shopify & WooCommerce SEO | Social Boost Sydney",
   "Ecommerce SEO Sydney | Shopify & WooCommerce | Social Boost"],
  ["Ecommerce SEO in Sydney for Shopify and WooCommerce stores: technical fixes, category and product page optimisation, product schema, Merchant Center and AI shopping visibility.",
   "Ecommerce SEO in Sydney for Shopify and WooCommerce stores: technical fixes, category and product pages, product schema, Merchant Center and AI shopping."],
]);
const upgrade = (v: string) => SHORTENED_SEO.get(v) ?? v;

function upgradeSeoText(c: SiteContent): SiteContent {
  const homeDescription =
    c.seo.home.description === site.description ? defaultContent.seo.home.description : c.seo.home.description;
  return {
    ...c,
    seo: {
      ...c.seo,
      home: { ...c.seo.home, description: homeDescription },
      faq: { ...c.seo.faq, title: upgrade(c.seo.faq.title) },
      caseStudies: { ...c.seo.caseStudies, title: upgrade(c.seo.caseStudies.title) },
    },
    services: c.services.map((s) => ({ ...s, title: upgrade(s.title), metaDescription: upgrade(s.metaDescription) })),
    caseStudies: c.caseStudies.map((cs) => ({ ...cs, metaTitle: upgrade(cs.metaTitle), metaDescription: upgrade(cs.metaDescription) })),
  };
}

export async function readStoredContent(): Promise<SiteContent> {
  try {
    const stored = await kvGet<Partial<SiteContent>>(CONTENT_KEY);
    return upgradeSeoText(canonicalHost(deepMerge(defaultContent, stored)));
  } catch (e) {
    console.error("[content] could not read stored content, using defaults", e);
    return defaultContent;
  }
}

// Cached for public pages. Pages stay static (fast, crawlable HTML) and are
// regenerated when the admin saves (revalidateTag + revalidatePath).
// The deployment id is part of the key so a new deploy never serves content
// cached by an older build (new default content shows up straight away).
const BUILD_KEY = process.env.VERCEL_DEPLOYMENT_ID || process.env.VERCEL_GIT_COMMIT_SHA || "local";
const cached = unstable_cache(readStoredContent, [CONTENT_KEY, BUILD_KEY], { tags: [CONTENT_TAG] });

export const getContent = cache(async (): Promise<SiteContent> => cached());
