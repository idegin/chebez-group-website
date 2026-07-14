import { NewsCard } from "@/components/news/NewsCard";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getNews } from "@/lib/content";

export async function LatestNews() {
  const posts = (await getNews()).slice(0, 3);

  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="news-title" className="section bg-surface">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="news-title"
            eyebrow="News & Insights"
            title="What we are working on, and what we have learned."
            description="Notes from the plant, the site and the kitchen — written by the people doing the work."
          />
          <Button href="/news" variant="secondary" className="shrink-0">
            All Articles
          </Button>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug} className="reveal">
              <NewsCard post={post} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
