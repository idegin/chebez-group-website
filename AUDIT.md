# Chebez Group website — deep audit

Audited against `PLAN.md`, `DESIGN.md`, `INFO.md` and the production build.

## Where it stands

| | |
| --- | --- |
| Pages built | 37 routes (13 content pages, 3 company pages, 3 articles, 4 job posts, plus OG images, sitemap, robots, manifest) |
| Lighthouse | **100 / 100 / 100 / 100** — accessibility, best practices, SEO, agentic browsing. Verified on home, companies, company detail, contact, article, job page. Desktop and mobile. |
| Core Web Vitals | LCP 942 ms, CLS 0.00 (local production build, unthrottled) |
| Payload | 728 KB JS, 3.0 MB images across 24 files |
| Structured data | Organization + subOrganization, WebSite, BreadcrumbList, FAQPage, Article, JobPosting, Product/ItemList, ContactPage |
| Semantic HTML | One H1 per page, no heading-level skips, every section labelled, 100% alt coverage, no horizontal overflow at any breakpoint |

The site is technically sound. **What is missing is almost entirely real-world content, not code.**

---

## 1. Launch blockers

These will actively mislead people if the site ships as-is.

### 1.1 Every photograph is a placeholder
All 24 images are CC0 stock. A manufacturer, a property developer and a food producer are each judged on showing *their own* plant, properties and products. Right now the calcium carbonate is someone else's powder and the plant floor is someone else's factory.

**Fix:** commission a photographer for one day. Priority order: the 7 products → the 3 company sites → the hero. Drop files into `public/images/` at the same names and aspect ratios; everything else is automatic. See `IMAGES.md`.

### 1.2 The four job posts are drafts, not confirmed vacancies
I wrote Production Supervisor, Industrial Sales Executive, Property Consultant and Distribution Officer from what the businesses actually do. **They emit `JobPosting` structured data, which Google surfaces in Google for Jobs — real people will apply.**

**Fix:** confirm each role is genuinely open, correct the details, or delete the file. Deleting all four automatically reverts the page to its "no open roles" state.

### 1.3 The Group's own identity is unwritten
`INFO.md` leaves Chebez Group's About, Mission, Vision, Core Values and Contact **entirely blank** — every heading is a placeholder. I drafted `GROUP_PURPOSE` in `lib/site.ts` from what the three subsidiaries have in common. It reads well, but it is my words, not the client's.

**Fix:** the client must approve or rewrite it.

### 1.4 Unverified contact details
- `info@chebezgroup.org` — invented. No group email exists in `INFO.md`.
- LinkedIn, Instagram, Facebook, X in the top bar and footer all point at bare domains. **Only `@bodyplantnature` is real.**
- Footer is missing the company registration number that `PLAN.md` specifies.

**Fix:** get real values, or remove the social icons entirely — dead icons are worse than none.

### 1.5 The contact form has no ZeptoMail credentials
The integration is built and hardened — region-aware host, 10s timeout, retry on 5xx, fail-fast on 4xx, rate limiting, branded enquiry email with Reply-To set to the enquirer, and an automatic acknowledgement to the person who wrote in.

**All it needs is the token.** Fill in `.env.local` from `.env.example`, then run `npm run mail:verify` to send a real test email. Until then the form validates, refuses to pretend, and tells the visitor to call. No enquiry is silently lost, but none is delivered either.

---

## 2. Missing from PLAN.md

### Global components never built
| Component | Value | Effort |
| --- | --- | --- |
| **Floating contact widget** (call / WhatsApp / email) | High — WhatsApp is how Nigerian B2B enquiries actually arrive | Small |
| **Newsletter signup** (footer + news page) | Medium — nothing to send yet | Small |
| **Global search** | Low at 13 pages; real once there are 50 articles | Medium |
| **Back-to-top / scroll progress** | Low — pages are long, so mildly useful | Small |
| Language selector | Deferred by PLAN itself | — |

### Sections missing from the company pages
- **Chebez Global Venture** — "Industries Served" (construction / manufacturing / industrial / commercial).
- **IGA Global** — "Featured Properties" gallery and the step-by-step "Investment Process". *This is the biggest content gap on the site: a property company with no properties to look at.*
- **Body Plant** — "Why Plant-Based?" educational section, "Manufacturing Standards" block on the company page itself, and per-product nutrition / how-to-use / packaging detail.

### Deliberately not built
- **Testimonials.** No real customer quotes exist. Fabricating them would put fake reviews on a real company's site. The Certifications band (NAFDAC / SON / HALAL — all real) does the same trust job honestly.
- **Group Structure diagram.** Removed on your instruction; replaced with photography.

---

## 3. Technical gaps

**Security and abuse**
- Contact form has a honeypot, per-field length caps, and **rate limiting (5 per IP per 10 minutes)**. The limiter is in-process, which suits a single long-lived Node server; if the site moves to serverless, swap the `Map` in `lib/rate-limit.ts` for Redis/Upstash — the interface is unchanged.
- No CAPTCHA. Probably unnecessary given the above; revisit if spam gets through.
- No Content-Security-Policy or security headers in `next.config.ts`.

**Operations**
- No analytics. You cannot tell whether the site works.
- No `error.tsx` boundary — an unexpected runtime error shows Next's default screen.
- No tests, no CI.
- No Search Console / Bing verification.

**Content management**
- News and Careers are MDX and self-managing (`CONTENT.md`).
- **Everything else — products, services, company profiles, leadership — is hardcoded in `lib/`.** Fine for now; the day the client wants to edit a product description without a developer, this becomes the constraint. A CMS is the eventual answer, not today's.

---

## 4. Recommended plan

### Phase 1 — before launch (blocking)
1. Client photography day (products, sites, leadership headshots).
2. Confirm or delete the four job posts.
3. Sign off Group About / Mission / Vision.
4. Real email, real social URLs, company registration number.
5. Add the ZeptoMail token to `.env.local`, then `npm run mail:verify`.
6. Add analytics + Search Console.

### Phase 2 — first month
8. **IGA Featured Properties gallery** — highest commercial value on the site. A property company needs stock to show.
9. Floating WhatsApp/call widget.
10. Body Plant "Why Plant-Based?" + product nutrition detail.
11. CGV "Industries Served".
12. Security headers, `error.tsx`.

### Phase 3 — as the business grows
13. Newsletter (once there is something to send).
14. Real testimonials, gathered from actual customers.
15. Global search (once article count justifies it).
16. CMS for products/services, if editing frequency demands it.

---

## 5. Honest assessment

The engineering is done and it is good: fast, accessible, semantically clean, fully structured for search engines and AI agents, and the content system means the client can publish an article or close a job without a developer.

The site's weakness is that it is currently **a beautifully built shell around borrowed content**. The photography is not theirs, the Group's own mission is not written, and the most commercially important page — IGA's properties — has nothing to sell.

Phase 1 is not polish. It is the difference between a demo and a business asset.
