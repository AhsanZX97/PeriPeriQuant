## Design inspiration scan: `pepes.co.uk` (design only)

Reference site: [`https://pepes.co.uk/`](https://pepes.co.uk/)

Scope: **design patterns only** (layout, UI components, styling, interaction). No content/copy reuse.

### Overall look & feel

- **High-saturation brand palette**: deep reds + warm yellows with high contrast.
- **Big “hero poster” aesthetic**: feels like a billboard—large type over a strong background image.
- **Bold, confident hierarchy**: oversized headings, simple supporting text, obvious calls to action.

### Layout patterns to borrow

- **Sticky-ish top header**: logo left, navigation centered/right, and a **single standout CTA button** (e.g., “Order Online”) in a contrasting color.
- **Hero structure**:
  - Big stacked headline over a full-bleed background image
  - A strong “proof/credibility” line directly underneath (e.g., big number / claim)
  - One primary CTA below the hero copy
- **Section rhythm**: the page alternates between
  - hero/statement sections,
  - a slim signup/CTA band,
  - large image-heavy blocks (carousel / collage),
  - then a footer “connect” block.

### Typography & hierarchy

- **All-caps headings** used heavily for punch.
- Mixed heading styles: a “script-ish” accent word + bold block words underneath (creates a layered logo/poster vibe).
- Headings are short; supporting text is kept in compact paragraphs.

How we can translate this to PPP Quant:

- Use **short, punchy all-caps headings** (“TO THE MOON”, “MEMECOIN MASTERS”, “VIBE CODE SHIPPING”).
- Add a secondary accent style for 1–2 words (optional), but keep most text simple and readable.

### CTA & button styles

- **Primary CTA button**: rectangular, solid fill, high-contrast, visually “clickable”.
- CTAs repeat in multiple places (header + hero + mid-page band + footer).
- Secondary actions are present but visually quieter (link-like or smaller buttons).

PPP Quant translation:

- Make “**Join the Discord**” the always-visible top CTA (header).
- Repeat “Join the Discord” as the “Order Online equivalent” across pages.

### Component ideas (React-friendly)

- **Header/Nav**
  - Brand mark left
  - Nav links (5–6)
  - One highlighted CTA button
  - Social icons cluster (top right) as quick links (optional)
- **Hero (Home)**
  - Full-bleed background image/gradient
  - Centered stacked headline + subhead
  - Big CTA
- **Signup/announcement band**
  - Full-width thin bar with icon + short text + input/button (or just CTA button)
  - Works well as a reusable “sticky promo” component
- **Carousel / featured tiles**
  - Horizontal slider with large image tiles
  - Dots navigation
  - Prev/Next arrows
  - Each tile has an overlay title + a small CTA button
- **“Connect” block**
  - Two-column layout: left statement, right list of quick links

### Mobile responsiveness cues

- Header collapses to a **hamburger menu**.
- Hero remains extremely readable: large centered headline + visible CTA.
- Big touch targets; minimal clutter above the fold.

PPP Quant translation:

- Prioritize mobile: Discord CTA should be above the fold, single tap.
- Keep hero copy to 1–2 lines + one value/claim line.

### Visual motifs worth emulating (without copying)

- **Gradient overlays** on top of photography to guarantee text contrast.
- **Repeated “band” sections** (promo bars) to keep momentum.
- **High contrast** between background and headline.
- **Image-first tiles** with short labels and a clear affordance (button).

### Concrete takeaways for our build

- **Choose a strong brand palette** (dark background + one high-energy accent + one CTA accent).
- **Make the nav simple** (5–6 links max) and reserve a single button CTA for Discord.
- **Use a hero with a bold claim line**:
  - e.g., “MEMECOIN MASTERS” + “GREATEST FIFA PRO CLUBS TEAM” + “BEST VIBE CODE DEVELOPERS”
- **Add at least one mid-page “band” component** that can become our reusable “Join the Discord” promo strip.
- **Use a tile grid or carousel** for “What we’re known for” or “Highlights”.

