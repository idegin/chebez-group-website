import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PiArrowLeftBold } from "react-icons/pi";

import { MdxContent } from "@/components/mdx/MdxContent";
import { NewsCard } from "@/components/news/NewsCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PlaceholderThumb } from "@/components/ui/PlaceholderThumb";
import { ShareBar } from "@/components/ui/ShareBar";
import { formatDate, getNews, getNewsPost } from "@/lib/content";
import { SITE } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getNews();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await getNewsPost(slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/news/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
    },
  };
}

export default async function NewsPostPage({ params }: Params) {
  const { slug } = await params;
  const post = await getNewsPost(slug);

  if (!post) notFound();

  const related = (await getNews())
    .filter((entry) => entry.slug !== post.slug)
    .slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    articleSection: post.category,
    author: {
      "@type": "Organization",
      name: post.author ?? SITE.legalName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.legalName,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/brand/chebez-group-logo-final.png`,
      },
    },
    mainEntityOfPage: `${SITE.url}/news/${post.slug}`,
  };

  return (
    <>
      <article>
        <header className="relative isolate overflow-hidden bg-navy-950 text-white">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,var(--color-navy-700)_1px,transparent_0)] bg-size-[32px_32px] opacity-30"
          />

          <div className="shell relative py-14 lg:py-20">
            <Breadcrumb
              items={[
                { label: "News", href: "/news" },
                { label: post.title },
              ]}
            />

            <div className="mt-10 flex items-center gap-3 text-caption">
              <span className="font-ui font-semibold text-brand-400">
                {post.category}
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <time dateTime={post.date} className="text-white/70">
                {formatDate(post.date)}
              </time>
              {post.author && (
                <>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <span className="text-white/70">{post.author}</span>
                </>
              )}
            </div>

            <h1 className="mt-5 max-w-4xl text-h1 text-white">{post.title}</h1>

            <p className="mt-5 max-w-reading text-lead text-white/75">
              {post.description}
            </p>
          </div>
        </header>

        <div className="bg-canvas pb-8">
          <div className="shell">
            <div className="relative -mt-2 aspect-16/9 max-h-112 w-full overflow-hidden rounded-section shadow-lg">
              {post.image ? (
                <Image
                  src={post.image}
                  alt={post.imageAlt ?? ""}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              ) : (
                <PlaceholderThumb seed={post.slug} label={post.category} />
              )}
            </div>
          </div>
        </div>

        <div className="section bg-canvas pt-8">
          <div className="shell">
            <div className="mx-auto max-w-reading">
              <MdxContent source={post.body} />

              <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-neutral-200 pt-8">
                <ShareBar
                  url={`${SITE.url}/news/${post.slug}`}
                  title={post.title}
                  label="Share this article"
                />

                <Link
                  href="/news"
                  className="group inline-flex items-center gap-2 font-ui text-small font-semibold text-navy-900 transition-colors hover:text-brand-700"
                >
                  <PiArrowLeftBold
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
                  />
                  All articles
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section
          aria-labelledby="related-title"
          className="section bg-surface"
        >
          <div className="shell">
            <h2 id="related-title" className="text-h2 text-navy-900">
              More from the Group.
            </h2>

            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((entry) => (
                <li key={entry.slug}>
                  <NewsCard post={entry} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBanner />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
