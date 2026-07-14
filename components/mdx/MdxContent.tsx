import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentProps } from "react";

const components = {
  h2: (props: ComponentProps<"h2">) => (
    <h2 className="mt-14 mb-5 text-h3 text-navy-900" {...props} />
  ),
  h3: (props: ComponentProps<"h3">) => (
    <h3 className="mt-10 mb-4 font-ui text-h5 font-bold text-navy-900" {...props} />
  ),
  h4: (props: ComponentProps<"h4">) => (
    <h4 className="mt-8 mb-3 font-ui text-h6 font-bold text-navy-900" {...props} />
  ),
  p: (props: ComponentProps<"p">) => (
    <p className="mb-6 text-body text-ink-muted" {...props} />
  ),
  ul: (props: ComponentProps<"ul">) => (
    <ul
      className="mb-6 flex list-disc flex-col gap-2 pl-6 text-body text-ink-muted marker:text-brand-600"
      {...props}
    />
  ),
  ol: (props: ComponentProps<"ol">) => (
    <ol
      className="mb-6 flex list-decimal flex-col gap-2 pl-6 text-body text-ink-muted marker:font-semibold marker:text-brand-700"
      {...props}
    />
  ),
  li: (props: ComponentProps<"li">) => <li className="pl-1" {...props} />,
  strong: (props: ComponentProps<"strong">) => (
    <strong className="font-semibold text-navy-900" {...props} />
  ),
  blockquote: (props: ComponentProps<"blockquote">) => (
    <blockquote
      className="my-8 border-l-4 border-brand-500 bg-brand-50 py-5 pr-6 pl-6 font-display text-lead text-navy-900 italic [&>p]:mb-0 [&>p]:text-navy-900"
      {...props}
    />
  ),
  hr: () => <hr className="my-12 border-neutral-300" />,
  a: ({ href = "", ...props }: ComponentProps<"a">) => {
    const isInternal = href.startsWith("/") || href.startsWith("#");
    const className =
      "font-medium text-link underline decoration-brand-300 underline-offset-4 transition-colors hover:decoration-brand-600";

    if (isInternal) {
      return <Link href={href} className={className} {...props} />;
    }

    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className={className}
        {...props}
      />
    );
  },
  code: (props: ComponentProps<"code">) => (
    <code
      className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-caption text-navy-900"
      {...props}
    />
  ),
};

export function MdxContent({ source }: { source: string }) {
  return <MDXRemote source={source} components={components} />;
}
