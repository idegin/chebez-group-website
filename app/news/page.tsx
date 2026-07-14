import type { Metadata } from "next";

import { CtaBanner } from "@/components/sections/CtaBanner";
import { NewsCard } from "@/components/news/NewsCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHero } from "@/components/ui/PageHero";
import { IMAGES } from "@/lib/images";
import { getNews } from "@/lib/content";

export const metadata: Metadata = {
  title: "News & Insights",
  description:
    "Announcements, articles and insight from Chebez Group and its companies — manufacturing, real estate and natural foods.",
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const posts = await getNews();

  return (
    <>
      <PageHero
        eyebrow="News & Insights"
        title="What we are working on, and what we have learned."
        description="Notes from the plant, the site and the kitchen — written by the people doing the work."
        crumbs={[{ label: "News" }]}
        image={IMAGES.heroNews}
      />

      <section aria-labelledby="news-list" className="section bg-canvas">
        <div className="shell">
          <h2 id="news-list" className="sr-only">
            Articles
          </h2>

          {posts.length > 0 ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <li key={post.slug}>
                  <NewsCard post={post} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              title="No articles published yet."
              description="We are writing. Check back shortly, or get in touch if there is something you would like us to cover."
              actionLabel="Contact Us"
              actionHref="/contact"
            />
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
