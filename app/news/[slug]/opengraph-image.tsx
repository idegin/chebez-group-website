import { formatDate, getNews, getNewsPost } from "@/lib/content";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Chebez Group article";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const ACCENT_BY_CATEGORY: Record<string, "brand" | "navy" | "lime"> = {
  Manufacturing: "navy",
  "Real Estate": "brand",
  "Food & Beverage": "lime",
};

export async function generateStaticParams() {
  const posts = await getNews();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function NewsOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getNewsPost(slug);

  if (!post) {
    return renderOgImage({ eyebrow: "News", title: "Chebez Group" });
  }

  return renderOgImage({
    eyebrow: post.category,
    title: post.title,
    meta: [formatDate(post.date), post.author ?? "Chebez Group"],
    accent: ACCENT_BY_CATEGORY[post.category] ?? "brand",
  });
}
