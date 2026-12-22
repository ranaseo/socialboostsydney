import Breadcrumbs from "./Breadcrumbs";

type Props = {
  title: string;
  lead: React.ReactNode;
  crumbs: { name: string; path: string }[];
  children?: React.ReactNode;
  art?: { src: string; alt: string };
};

export default function PageBanner({ title, lead, crumbs, children, art }: Props) {
  const copy = (
    <>
      <Breadcrumbs items={crumbs} />
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      {children}
    </>
  );
  if (!art) {
    return (
      <section className="banner">
        <div className="wrap banner-in">{copy}</div>
      </section>
    );
  }
  return (
    <section className="banner banner-art">
      <div className="wrap banner-grid">
        <div className="banner-copy">{copy}</div>
        <img src={art.src} alt={art.alt} className="banner-img" width={480} height={400} fetchPriority="high" />
      </div>
    </section>
  );
}
