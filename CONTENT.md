# Managing content

News articles and job listings are plain Markdown files. Add a file, and the page, the URL, the card, the sitemap entry and the social-share image all appear on their own. Delete the file and they all disappear. No CMS, no database, no deploy config.

## News

Files live in `content/news/`. The filename becomes the URL:

```
content/news/before-you-buy-land-in-abuja.mdx  →  /news/before-you-buy-land-in-abuja
```

Copy `content/news/_template.mdx` and edit it. Files beginning with `_` are ignored, so the template never appears on the site.

Frontmatter:

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | The headline. |
| `description` | yes | Card summary, meta description, and social-share text. |
| `date` | yes | `YYYY-MM-DD`. Posts sort newest first. |
| `category` | yes | Groups posts, e.g. `Manufacturing`, `Real Estate`, `Food & Beverage`. |
| `author` | no | Defaults to Chebez Group. |
| `image` | no | Path under `/public`, e.g. `/images/product-date-syrup.webp`. |
| `imageAlt` | no | Required if you set `image`. Describe what is in the photo. |

**If you leave `image` out**, the site generates a branded placeholder thumbnail automatically — a coloured composition built from the Chebez arc mark, with the category printed on it. It is deterministic: the same post always gets the same artwork, so the page does not reshuffle between builds. This is the `PlaceholderThumb` component, and it means you never have to hold a post back because a photo is not ready.

## Careers

Files live in `content/careers/`, same rules. Copy `content/careers/_template.mdx`.

Frontmatter: `title`, `description`, `department`, `location`, `type`, `company`, `posted` (all required) and `closes` (optional).

**To close a role, delete its file.** When no files remain, the Careers page automatically switches to its "no open roles" state and invites speculative applications — you never have to edit the page itself.

Each job also emits `JobPosting` structured data, so Google can list it in Google for Jobs.

## Social share images

Every article and job gets its own share image generated at build time — brand colours, the headline, the category, the date. Nothing to design or upload. The accent colour is picked from the category.

## Body copy

Standard Markdown: `##` headings, `**bold**`, `_italic_`, links, bullet and numbered lists, blockquotes. Links starting with `/` are treated as internal and route without a page reload.
