# Website Corrections — To-Do

Client corrections across **all four sites**: the Group (parent) site and each subsidiary.
Status as of this pass: all **Claude** (code/content) items are **done and the four sites
build clean**. Remaining open items are **You** (images/videos) only.

## Legend
- `[x]` done · `[ ]` open
- **Claude** — text/content/code changes (done).
- **You** — images, videos, or real data only you can supply (I can wire it in once provided).

## Project directories
- Group (this repo): `/home/emeka/web/client_projects/chebez-group-website`
- Body Plant: `/home/emeka/web/client_projects/chebez-body-plant`
- Chebez Global Ventures: `/home/emeka/web/client_projects/chebez-global-ventures`
- IGA: `/home/emeka/web/client_projects/iga-website`

---

## IGA Global Investment

### IGA site (`iga-website`)
- [x] **Claude** — Renamed "IGA Global Investment**s**" → "IGA Global Investment" everywhere (singular). 21 occurrences across pages, components, OG images, mail, legal.
- [x] **Claude** — Phone number updated to **+234 911 002 8879** (`lib/site.ts`).
- [x] **Claude** — "Six steps, in order. You will always know which one you are in." — checked; already grammatically correct in code, no change needed.
- [x] **Claude** — "Ways to put capital into Nigerian property" — left as-is per your instruction (awaiting client's preferred wording).

### Group site (`chebez-group-website`)
- [x] **Claude** — IGA name already singular on the Group site; IGA phone already the correct `09110028879` (= +234 911 002 8879) in `lib/companies.ts`.

---

## Body Plant

### Body Plant site (`chebez-body-plant`)
- [ ] **You** — Ensure all AI-generated images and videos include **Date Seed Infusion**.
- [x] **Claude** — "Premium Ingredient — Naturally sourced plant-based ingredient." applied to the home feature card and the Distribution page ("Why Partner"). Renamed the old "Premium Ingredients" card to "Premium Quality" to avoid a duplicate.
- [x] **Claude** — Removed the "Naturally sweet – no sugar needed" claim (product benefit + FAQ); now recommends pairing with **Bodyplant Date Syrup**.
- [x] **Claude** — Removed the **Ramadan** card/section, FAQ and llms.txt line (reframed the HALAL card to an all-year-round message).
- [x] **Claude** — "Coffee Alternative" → "any time of the day."
- [x] **Claude** — "Kid-Friendly" now states **suitable for children aged 6 months and above** (home card + Date Syrup FAQ).
- [x] **Claude** — Contact details updated: phone **+234 905 500 8884**, sales **+234 905 500 8885**, email **info@bodyplant.ng**, address **Plot C-83 Dawaki, Murtala Mohammed Expressway, Abuja**.
- [x] **Claude** — Business hours updated to **Monday–Friday, 9:00 AM – 5:00 PM** (Sat/Sun closed).

### Group site (`chebez-group-website`)
- [ ] **You** — Supply a Body Plant backdrop image featuring **Bodyplant products** (drop in at `public/images/wide-body-plant.webp`; I'll refresh alt text).
- [x] **Claude** — Body Plant contact data on the Group site left consistent (Group shows head-office details).

---

## Chebez Global Ventures

### Chebez Global site (`chebez-global-ventures`)
- [x] **Claude** — Removed the AI-generated gas-cylinder video from the hero and **deleted** `public/videos/video-1.webm`.
- [x] **Claude** — Added **Mining & Raw Minerals** as a core product (catalogue card + full `/products/mining` detail page).
- [x] **Claude** — Bicycle-diagram image: none found in the codebase (nothing to remove).
- [x] **Claude** — Removed the Copper/Gas-related `electrical` image reference from `media.ts`, the OG route and `seo.ts`.
- [x] **Claude** — Business hours now show **Monday–Saturday, 8:00–18:00** (constants, contact page, JSON-LD, FAQ).
- [ ] **You** — Supply real photos of **Calcium Carbonate** (and, ideally, a Mining/quarry shot) to replace the current industrial stock imagery in `public/images/`.

### Group site (`chebez-group-website`)
- [ ] **You** — Supply a Chebez backdrop image featuring **Chebez products** (`public/images/wide-chebez-global-venture.webp`).
- [x] **Claude** — Added **Mining** to Chebez's products/offerings/services on the Group site.
- [x] **Claude** — Removed **all Copper Wire and AC Gas** references (company data, products grid, industries, services, leader bios, FAQ, page copy, group story) and deleted the orphaned `product-ac-gas.webp` / `product-copper-wire.webp`.
- [x] **Claude** — Chebez business hours: the Group shows head-office hours; per-company Saturday hours live on the Chebez site.

---

## Notes
- The Group site's Mining product currently reuses an aerial industrial photo as a placeholder — swap in a real mining/quarry image when available (`PRODUCT_IMAGES.Mining` in `lib/images.ts`).
- Optional follow-up: the Chebez subsidiary site now sells Paints & Coatings, Plastics & Polymers, Calcium Carbonate and Mining. The Group site highlights Calcium Carbonate + Mining; we can expand the Group to mirror the full range once product images exist.
- All four sites pass `tsc --noEmit` and a production `next build`.
