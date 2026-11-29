import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuideBySlug, GUIDES } from "@/data/guides";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return { title: "Guide Not Found" };
  }
  return {
    title: {
      absolute: guide.metaTitle,
    },
    description: guide.description,
    keywords: [
      guide.category,
      guide.cta.label,
      "free browser tools",
      "client-side utility",
      "GSVA Lab",
    ],
    alternates: {
      canonical: `https://gsvalab.com/guides/${guide.slug}`,
    },
    openGraph: {
      type: "article",
      title: guide.metaTitle,
      description: guide.description,
      publishedTime: guide.publishedAt,
      url: `https://gsvalab.com/guides/${guide.slug}`,
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        datePublished: guide.publishedAt,
        author: {
          "@type": "Organization",
          name: "GSVA Lab",
          url: "https://gsvalab.com",
        },
        publisher: {
          "@type": "Organization",
          name: "GSVA Lab",
          url: "https://gsvalab.com",
        },
        mainEntityOfPage: `https://gsvalab.com/guides/${guide.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "GSVA Lab",
            item: "https://gsvalab.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Guides",
            item: "https://gsvalab.com/guides",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: guide.title,
            item: `https://gsvalab.com/guides/${guide.slug}`,
          },
        ],
      },
    ],
  };

  const related = GUIDES.filter(
    (g) => g.slug !== guide.slug && g.category === guide.category,
  ).slice(0, 2);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-xs text-[#8E929B]"
        >
          <Link href="/" className="hover:text-[#F5F5F7]">
            Home
          </Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-[#F5F5F7]">
            Guides
          </Link>
          <span>/</span>
          <span className="truncate text-[#F5F5F7]">{guide.category}</span>
        </nav>

        <header className="mt-8 max-w-[720px]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-white/[0.1] bg-[#121418] px-3 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#CCFF00]">
              {guide.category}
            </span>
            <span className="font-mono text-xs text-[#8E929B]">
              {guide.publishedAt} · {guide.readTime}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl sm:leading-[1.12]">
            {guide.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#8E929B]">
            {guide.lead}
          </p>
        </header>

        {/* Inline Higgsfield-style Tool CTA Card */}
        <div className="bento-card mt-8 max-w-[720px] p-6">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#CCFF00]">
                LAUNCH TOOL · {guide.cta.host}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#D4D6DC]">
                {guide.cta.description}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a
                href={guide.cta.url}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#CCFF00] px-5 py-2.5 text-xs font-semibold text-[#090A0C] transition-transform hover:scale-[1.02]"
              >
                {guide.cta.label} ↗
              </a>
              {guide.cta.secondaryUrl && guide.cta.secondaryLabel && (
                <a
                  href={guide.cta.secondaryUrl}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-[#090A0C] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] hover:border-white/30"
                >
                  {guide.cta.secondaryLabel} ↗
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Editorial Body */}
        <div className="editorial-prose mt-10">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Related Guides */}
        {related.length > 0 && (
          <div className="mt-14 max-w-[720px] border-t border-white/[0.08] pt-10">
            <p className="font-mono text-xs uppercase tracking-wider text-[#8E929B]">
              MORE IN {guide.category.toUpperCase()}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/guides/${item.slug}`}
                  className="bento-card p-5"
                >
                  <p className="font-mono text-[11px] text-[#CCFF00]">
                    {item.readTime}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-[#F5F5F7]">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}
