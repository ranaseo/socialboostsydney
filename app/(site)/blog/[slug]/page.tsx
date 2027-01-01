import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import FaqList from "@/components/FaqList";
import { Check, WhatsApp } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import { RelatedLinks } from "@/components/LongForm";
import PageBanner from "@/components/PageBanner";
import RichText, { stripLinks } from "@/components/RichText";
import { blogPath, blogPosts, featuredImage, type BlogPost } from "@/lib/blog";
import { waLink } from "@/lib/content";
import { getContent } from "@/lib/getContent";
import { blogPostingSchema, faqSchema } from "@/lib/schema";

// Blog posts at /blog/<slug>/. Only the slugs in lib/blog.ts exist; anything else is a 404.
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = blogPosts.find((x) => x.slug === slug);
  if (!p) return {};
  const path = blogPath(p);
  return {
    title: { absolute: p.title },
    description: p.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: p.title,
      description: p.metaDescription,
      url: path,
      publishedTime: p.published,
      modifiedTime: p.updated,
      images: [{ url: featuredImage(p), width: 1200, height: 630, alt: p.featuredAlt }],
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.metaDescription, images: [featuredImage(p)] },
  };
}

const anchor = (h: string) =>
  h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const fmtDate = (d: string) =>
  new Date(`${d}T00:00:00+11:00`).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "Australia/Sydney" });

function wordCount(p: BlogPost) {
  const text = [p.intro, ...p.quick.items, ...p.sections.flatMap((s) => [s.h, ...(s.p ?? []), ...(s.list ?? []), ...(s.steps ?? []), ...(s.note ?? []), ...(s.after ?? []), ...(s.subs ?? []).flatMap((x) => [x.h, ...x.p])]), ...p.faqs.flatMap((f) => [f.q, f.a])].join(" ");
  return stripLinks(text).split(/\s+/).filter(Boolean).length;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const p = blogPosts.find((x) => x.slug === slug);
  if (!p) notFound();
  const c = await getContent();
  const site = c.business;
  const path = blogPath(p);
  const names: Record<string, string> = {
    ...Object.fromEntries(c.services.map((s) => [`/services/${s.slug}/`, s.name])),
    ...Object.fromEntries(blogPosts.map((b) => [blogPath(b), b.h1.split(" (")[0]])),
    "/contact/": "Book a free audit",
  };
  const service = c.services.find((s) => s.slug === p.serviceSlug);
  return (
    <>
      <JsonLd data={blogPostingSchema(c, { path, title: p.title, h1: p.h1, description: p.metaDescription, published: p.published, updated: p.updated, image: featuredImage(p), keyword: p.keyword, secondary: p.secondary, words: wordCount(p) })} />
      <JsonLd data={faqSchema(p.faqs)} />
      <PageBanner
        title={p.h1}
        crumbs={[{ name: "Blog", path: "/blog/" }, { name: p.h1.split(" (")[0], path }]}
        lead={p.intro}
        art={{ src: `/blog/${p.slug}/banner.svg`, alt: p.bannerAlt }}
      >
        <p className="post-meta">
          By the {site.name} team · Published <time dateTime={p.published}>{fmtDate(p.published)}</time>
          {p.updated !== p.published && <> · Updated <time dateTime={p.updated}>{fmtDate(p.updated)}</time></>}
          {" "}· {p.readMins} min read
        </p>
      </PageBanner>
      <section className="sec">
        <div className="wrap detail">
          <article className="detail-main post">
            <div className="post-quick">
              <h2>{p.quick.h}</h2>
              <ul className="ticks">{p.quick.items.map((i) => <li key={i}><Check /> <span>{i}</span></li>)}</ul>
            </div>
            <nav className="post-toc" aria-label="In this guide">
              <h2>In this guide</h2>
              <ol>{p.sections.map((s) => <li key={s.h}><a href={`#${anchor(s.h)}`}>{s.h}</a></li>)}<li><a href="#faq">Common questions</a></li></ol>
            </nav>
            {p.sections.map((s) => (
              <section key={s.h} className="lf" id={anchor(s.h)}>
                <h2>{s.h}</h2>
                {s.p?.slice(0, 1).map((t, i) => <p key={i}><RichText text={t} /></p>)}
                {s.figure && (
                  <figure className="post-fig">
                    <img src={s.figure.src} alt={s.figure.alt} title={s.figure.caption} width={s.figure.width} height={s.figure.height} loading="lazy" decoding="async" />
                    <figcaption>{s.figure.caption}</figcaption>
                  </figure>
                )}
                {s.p?.slice(1).map((t, i) => <p key={i + 1}><RichText text={t} /></p>)}
                {s.list && <ul className="ticks">{s.list.map((t) => <li key={t}><Check /> <span><RichText text={t} /></span></li>)}</ul>}
                {s.steps && <ol className="post-steps">{s.steps.map((t) => <li key={t}><RichText text={t} /></li>)}</ol>}
                {s.note && <div className="post-note">{s.note.map((t, i) => <p key={i}><RichText text={t} /></p>)}</div>}
                {s.after?.map((t, i) => <p key={i}><RichText text={t} /></p>)}
                {s.subs?.map((x) => (
                  <div key={x.h} className="post-sub">
                    <h3 id={anchor(x.h)}>{x.h}</h3>
                    {x.p.map((t, i) => <p key={i}><RichText text={t} /></p>)}
                  </div>
                ))}
              </section>
            ))}
            <h2 id="faq">Common questions</h2>
            <FaqList faqs={p.faqs} />
            <section className="lf post-sources">
              <h2>Sources</h2>
              <ul>{p.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener">{s.label}</a></li>)}</ul>
              <p>This guide is general information for Australian businesses, not legal advice. Platform menus change often; we review this page regularly.</p>
            </section>
          </article>
          <aside className="detail-side">
            <div className="side-cta">
              <img src={c.brand.iconPlain} alt="" width={64} height={64} />
              <h2 className="side-h">Want us to look at it for you?</h2>
              <p>Send us a message and we will check your accounts and tell you what to fix first. No cost, no lock-in.</p>
              <a href={waLink(site.whatsapp, `Hi, I read your guide "${p.title}" and need help.`)} target="_blank" rel="noopener" className="side-phone"><WhatsApp size={22} /> {site.phoneDisplay}</a>
              <Link href="/contact/" className="btn btn-dark">Book a free audit</Link>
            </div>
            <RelatedLinks paths={p.related} names={names} title="Related" />
            {service && <p className="post-service">Part of our <Link href={`/services/${service.slug}/`}>{service.name}</Link> service, {service.priceFrom}.</p>}
          </aside>
        </div>
      </section>
      <Cta c={c} />
    </>
  );
}
