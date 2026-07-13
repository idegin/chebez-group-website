# Image assets

All 16 images in `public/images/` are **CC0 / public-domain placeholders** (StockSnap, Rawpixel, WordPress Photo Directory, US federal agencies). They are free for commercial use and require **no attribution**, so the site is safe to ship as-is.

They are still placeholders. DESIGN.md asks for authentic photography, and a manufacturer, a developer and a food producer are all judged on showing their *own* plant, properties and products. Replace these with client photography before launch.

## How to replace one

Drop a new file at the same path with the same name and aspect ratio. Everything else is automatic — `lib/images.ts` maps each file to its alt text, and Next generates the responsive AVIF/WebP variants and blur placeholder at build time.

If the subject of a photo changes, update its `alt` text in `lib/images.ts` to describe what the new photo actually shows.

## Slots

| File | Where it appears | Aspect | Min size |
| --- | --- | --- | --- |
| `hero-industry.webp` | Home hero background | 16:9 | 2400×1350 |
| `about-aerial.webp` | About section, main image | 4:3 | 1200×900 |
| `about-operations.webp` | About section, inset square | 1:1 | 1200×1200 |
| `company-chebez-global-venture.webp` | Company card | 4:3 | 1200×900 |
| `company-iga-global.webp` | Company card | 4:3 | 1200×900 |
| `company-body-plant.webp` | Company card | 4:3 | 1200×900 |
| `industries-backdrop.webp` | Industries section backdrop | 5:3 | 2000×1200 |
| `values-texture.webp` | Why Chebez backdrop | 8:5 | 1600×1000 |
| `leadership-office.webp` | Leadership section | 4:3 | 1400×1050 |
| `product-calcium-carbonate.webp` | Products grid | 4:3 | 1000×750 |
| `product-ac-gas.webp` | Products grid | 4:3 | 1000×750 |
| `product-copper-wire.webp` | Products grid | 4:3 | 1000×750 |
| `product-residential-properties.webp` | Products grid | 4:3 | 1000×750 |
| `product-land.webp` | Products grid | 4:3 | 1000×750 |
| `product-date-syrup.webp` | Products grid | 4:3 | 1000×750 |
| `product-date-tea.webp` | Products grid | 4:3 | 1000×750 |

## Highest-priority replacements

1. **The seven product shots.** These stand in for real goods the client sells. Photograph the actual calcium carbonate, AC gas cylinders, copper wire, properties, land, date syrup and date tea.
2. **The three company cards.** Each should show that company's real site or work.
3. **The hero.** A real Chebez facility or site carries far more weight than generic industry.

## Leadership portraits

Gabriel Iweka and Chinazorkam Iweka-Obuge are rendered as initial monograms, not photographs. Using a stock portrait for a named, real person would misrepresent them. Add real headshots to `lib/site.ts` when the client supplies them.
