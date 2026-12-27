import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";
import { Arrow } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import { blogHub, blogPath, blogPosts, featuredImage } from "@/lib/blog";
import { getContent } from "@/lib/getContent";
import { itemListSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: blogHub.title },
  description: blogHub.metaDescription,
  alternates: { canonical: "/blog/" },
  openGraph: { title: blogHub.title, description: blogHub.metaDescription, url: "/blog/" },
};

export default async function BlogPage() {
  const c = await getContent();
  const posts = [...blogPosts].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <>
      <JsonLd data={itemListSchema(c.business.url, blogHub.h1, posts.map((p) => ({ name: p.h1, path: blogPath(p) })))} />
      <PageBanner title={blogHub.h1} crumbs={[{ name: "Blog", path: "/blog/" }]} lead={blogHub.lead} />
      <section className="sec">
        <div className="wrap">
          <div className="ind-grid blog-grid">
            {posts.map((p) => (
              <Link key={p.slug} href={blogPath(p)} className="ind-card">
                <img className="post-card-img" src={featuredImage(p)} alt={p.featuredAlt} width={1200} height={630} loading="lazy" decoding="async" />
                <span className="post-card-meta">{p.readMins} min read</span>
                <h2>{p.h1}</h2>
                <p>{p.card}</p>
                <span className="ind-more">Read the guide <Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Cta c={c} />
    </>
  );
}
