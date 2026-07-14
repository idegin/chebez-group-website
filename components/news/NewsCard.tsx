import Image from "next/image";
import Link from "next/link";
import { PiArrowUpRightBold } from "react-icons/pi";

import { PlaceholderThumb } from "@/components/ui/PlaceholderThumb";
import { formatDate, type Entry, type NewsMeta } from "@/lib/content";

type NewsCardProps = {
  post: Entry<NewsMeta>;
};

export function NewsCard({ post }: NewsCardProps) {
  return (
    <article className="h-full">
      <Link
        href={`/news/${post.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-card border border-neutral-200 bg-surface transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg"
      >
        <span className="relative block aspect-16/9 overflow-hidden">
          {post.image ? (
            <Image
              src={post.image}
              alt={post.imageAlt ?? ""}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
              className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
            />
          ) : (
            <PlaceholderThumb
              seed={post.slug}
              label={post.category}
              className="transition-transform duration-700 ease-out-soft group-hover:scale-105"
            />
          )}
        </span>

        <span className="flex flex-1 flex-col p-7">
          <span className="flex items-center gap-3 text-caption text-ink-muted">
            <span className="font-ui font-semibold text-brand-700">
              {post.category}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>

          <h3 className="mt-4 font-ui text-h5 font-bold text-navy-900">
            {post.title}
          </h3>

          <span className="mt-3 block flex-1 text-small text-ink-muted">
            {post.description}
          </span>

          <span className="mt-6 inline-flex items-center gap-2 font-ui text-small font-semibold text-navy-900 transition-colors group-hover:text-brand-700">
            Read article
            <PiArrowUpRightBold
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </span>
      </Link>
    </article>
  );
}
