# SAFE — Design System (v2 · "Ice & Midnight")

> Sodhani Academy of Fintech Enablers Ltd. — the design rules for the website, taken from the code as it is **today** (Dec 2026).
> Visual version: [`SAFE-Brandbook.pdf`](SAFE-Brandbook.pdf).
> This v2 replaces the v1 brandbook (9 Dec 2026), which described the earlier ivory-and-gold look.

**Source of truth:** `tailwind.config.ts`, `src/index.css`, and the landing components in `src/components/landing/*`. If the code changes, update this file and the brandbook.

---

## 0. What changed since v1

| Area | v1 (old brandbook) | v2 (current site) |
|---|---|---|
| Header | Ivory bar, 3px gold hairline, ink "active" pill | **Ice-blue bar** `#EEF3FF` + `#DCE5F7` bottom border, white nav pill, hover `#123FA8` |
| Hero | Ivory paper, rotating photos in arch frames | **Full-bleed photo carousel** under a **Midnight** `#0B1630` gradient, gold 3px rule, marquee photo strip |
| Main light surface | Ivory `#FBF7EF` + paper dots | **Ice** `#EEF3FF` for cards, tiles, course section; White for section bands |
| Primary button hover | `hover:bg-ink` | `hover:bg-[#285DB7]` (lighter blue) |
| Section eyebrow (dot + gold line + label) | On every section | **Removed** from home sections. Only a plain gold label on About (`tracking-[0.3em]`) |
| Feature icons | Lucide in gold chips | **Custom duotone SVG icons** in Icon Blue `#1E60D5` / `#285DB7` |
| Paper dots | Every light section | Only on `.ir-page` and admin screens |
| Tile radius | 28px | 28px cards, **32px** bento tiles |
| Hero carousel | 6s | **5s** per slide |

---

## 1. Brand essence

SAFE is a financial-education brand. The site should feel **as trustworthy as a bank and as clear as a classroom.**

- **Clarity:** cool ice-blue surfaces, lots of white, crisp navy type.
- **Trust:** deep Ink / Midnight navy for the hero, testimonials and footer.
- **Prestige:** a Fraunces serif for headlines, with gold used sparingly as a highlight.
- **Real people:** photos of real SAFE classrooms, events and CSR work.

---

## 2. Logo

- File: `public/safe_logo.png` (layered sails + italic "SAFE"). Logo-only colours: Steel `#3A86AD`, Deep `#155892`. Don't use them in the UI.
- **Header:** `h-9 sm:h-10 md:h-11 w-auto`, top-left, links to `/`, `hover:scale-105`. It sits on the ice-blue header, which was picked so the blue logo stays easy to read.
- **On dark (footer, 404):** always inside a white circle: `grid h-20 w-20 place-items-center rounded-full bg-white`, with the logo at `h-12 w-12`.
- Clear space: at least the height of the "S" on every side. Minimum height: 32px.
- **Never:** recolour, stretch, rotate, add shadows, put the bare logo on navy or photos, or retype the wordmark.

---

## 3. Colour

### 3.1 Core palette

| Token (proposed) | Hex | Tailwind today | Role |
|---|---|---|---|
| **Ink** | `#0E1A35` | `ink` | Headings, body text, testimonials + footer background, dark buttons |
| **Midnight** | `#0B1630` | `bg-[#0B1630]` | Hero/About photo overlays, dark hero base |
| **Brand Blue** | `#1D63EB` | `brand` | Primary CTA, links, active states |
| **Brand Hover** | `#285DB7` | `hover:bg-[#285DB7]` | Hover of primary buttons; secondary icon colour |
| **Royal** | `#123FA8` | `bg-[#123FA8]` | Nav-item hover fill; end of the brand gradient |
| **Icon Blue** | `#1E60D5` | `text-[#1E60D5]` | Custom feature icons (WhyUs) |
| **Ice** | `#EEF3FF` | `bg-[#EEF3FF]` | Header, course section, cards, bento tiles, icon chips, stat chips |
| **Ice Line** | `#DCE5F7` | `border-[#DCE5F7]` | Header bottom border, dividers on ice |
| **White** | `#FFFFFF` | `white` | Section bands (WhyUs, LearnPractically, Trust strip), nav pill, dropdowns |
| **Gold** | `#D99A2B` | `gold` | Hero rule, slide indicator, timeline, star accents, icon on hover |
| **Gold Light** | `#F2D49A` | `gold-light` | Stars, labels and step numbers on navy, footer headings |
| **Gold Dark** | `#9A6A12` | `gold-dark` | Small gold text on white (badges, partner names, About eyebrow) |
| Ivory | `#FBF7EF` | `ivory` | Secondary warm band (Mentors), `.ir-page` background |
| Sand | `#F3ECDF` | `sand` | Second stat chip, table row hover |
| Sage | `#2F7D62` | `sage` | Reserved: success and positive numbers only. Not used on the site yet |

### 3.2 Text hierarchy (opacity on Ink)

`text-ink` headings → `text-ink/80` sub-heads → `text-ink/60–65` body → `text-ink/45` meta labels → `border-ink/10` dividers → `ring-ink/5` card edges.
On navy, use white instead: `text-white` → `white/75–85` body → `white/60` lead → `white/40` fine print; `ring-white/10` edges; glass cards `bg-white/[0.06]` (hover `[0.09]`).

### 3.3 Usage ratio per page

White + Ice ≈ **55%** · Ink/Midnight ≈ **25%** · Brand blues ≈ **12%** · Gold ≈ **5%** · Ivory/Sand ≈ **3%**.
**Blue is for action and gold is a highlight.** Gold should never take up a large area.

### 3.4 Gradients & overlays

| Name | Value | Use |
|---|---|---|
| Hero overlay (horizontal) | `bg-[linear-gradient(90deg,rgba(11,22,48,0.92)_0%,rgba(11,22,48,0.75)_45%,rgba(11,22,48,0.25)_100%)]` | Home hero, About sliders |
| Hero overlay (vertical) | `rgba(11,22,48,.55) → .65 → .95` at 0/60/100% | About hero |
| Bottom fade | `bg-gradient-to-t from-[#0B1630] via-[#0B1630]/80 to-transparent` | Photo strip, image captions |
| Card photo caption | `bg-gradient-to-t from-ink/85 to-transparent` | LearnPractically photos |
| Brand feature | `bg-gradient-to-br from-brand to-[#123FA8]` | Feature cards |
| Timeline line | `bg-gradient-to-b from-gold via-brand/40 to-gold` | Process timeline |
| Navy glows | `bg-brand/30 blur-[140px]` + `bg-gold/15 blur-[120px]` | Testimonials, mega-menu |

### 3.5 Contrast (WCAG 2.1)

| Text | Background | Ratio | Result |
|---|---|---|---|
| Ink | White / Ice | 17.6 / 15.8 | AAA |
| White | Brand `#1D63EB` | 5.2 | AA |
| White | Brand Hover `#285DB7` | 6.3 | AA |
| Gold | Midnight | 7.3 | AAA |
| Ink | Gold | 7.0 | AAA |
| Icon Blue `#1E60D5` | White | 5.7 | AA |
| Gold Dark | White | 4.7 | AA |
| Gold Dark | **Ice** | 4.3 | ⚠ large/bold text only |
| Gold | White / Ivory | 2.6 | ✕ decoration only, never text |

### 3.6 Legacy colours. Don't use these on new marketing pages

`primary` (shadcn, `hsl(221 83% 53%)`), `emerald-brand #10B981`, `accent-gold #F6B900`, `accent-gradient #E8621A` (orange, registration portal only), `slate-dark #0F172A`, `pearl-*`, `navy`/`slate-blue` HSL vars, `#001540` (certificates, 404, social button). Raw `slate-*` utilities are acceptable inside menus and the About team grid, but new pages should use `ink/xx`.

### 3.7 Recommended Tailwind tokens (not added yet)

The v2 colours are hard-coded hex values in about 40 places. Registering them in `tailwind.config.ts` would let the code use names instead:

```ts
colors: {
  ink: "#0E1A35",
  midnight: "#0B1630",
  brand: { DEFAULT: "#1D63EB", hover: "#285DB7", deep: "#123FA8", icon: "#1E60D5" },
  ice: { DEFAULT: "#EEF3FF", line: "#DCE5F7" },
  ivory: "#FBF7EF",
  sand: "#F3ECDF",
  gold: { DEFAULT: "#D99A2B", light: "#F2D49A", dark: "#9A6A12" },
  sage: "#2F7D62",
}
```

After that: `bg-[#EEF3FF]` → `bg-ice`, `hover:bg-[#285DB7]` → `hover:bg-brand-hover`, `bg-[#0B1630]` → `bg-midnight`, and so on.

---

## 4. Typography

| | Display | Body (default) |
|---|---|---|
| Family | **Fraunces** (`font-display`), fallback Georgia, serif | **Plus Jakarta Sans** (`font-sans`), fallback system-ui |
| Weights | 400 · 500 · **600** · 700 + italic 400/500 | 300–800 |
| Use for | H1–H3, card titles, step numbers, stat values, mentor quote titles, footer brand name | Body, nav, buttons, labels, forms, tables |

Loaded via Google Fonts at the top of `src/index.css`.

### Type scale

| Role | Classes |
|---|---|
| Hero company line | `font-display text-lg sm:text-xl lg:text-5xl font-semibold tracking-[-0.01em] text-white/90` |
| Hero H1 (slide) | `font-display text-[2.4rem] sm:text-5xl lg:text-[2.4rem] font-semibold leading-[1.08] tracking-[-0.02em] text-white` |
| Page H1 (About) | `font-display text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.02em]` |
| Section H2 | `font-display text-4xl lg:text-[3.6rem] font-semibold leading-[1.05] tracking-[-0.02em] text-ink` |
| Strip H2 (Trust) | `font-display text-2xl font-semibold leading-tight` |
| Tile title (large) | `font-display text-3xl font-semibold leading-tight` |
| Tile / card title | `font-display text-2xl` or `text-[1.3rem] font-semibold leading-snug` |
| Quote title | `font-display text-3xl font-medium italic` |
| Lead | `text-lg lg:text-xl leading-relaxed text-ink/60` (navy: `text-white/75`) |
| Body | `text-[15px] leading-relaxed text-ink/65` |
| Badge label | `text-xs font-bold uppercase tracking-[0.18em] text-gold-dark` |
| Eyebrow (About) | `text-xs font-semibold uppercase tracking-[0.3em] text-gold-dark` (navy: `text-gold-light`) |
| Meta label | `text-xs font-semibold uppercase tracking-widest text-ink/45` |
| Nav item | `text-[13px] xl:text-sm font-semibold` |

**Headline rule:** keep headings short (2–5 words) and set entirely in Ink. v2 no longer colours an accent word blue. If a heading needs emphasis, use at most **one italic word** (`<em>` in Fraunces), as the mega-menu does.

---

## 5. Layout & spacing

- **Container:** `mx-auto max-w-[1320px] px-5 lg:px-10`
- **Grid:** `grid lg:grid-cols-12 gap-5`. Bento split is **5 / 7 + 4 / 3** (WhyUs); heading split is 7 / 5.
- **Section rhythm:** `py-20 lg:py-28`. Heading block → content `mb-10…mb-14`. Heading → paragraph `mt-3…mt-5`.
- **Header:** `fixed h-16` (64px). Leave `pt-16` under it on pages that don't start with a hero.
- **Hero:** `h-[680px] sm:h-[760px] lg:h-[100svh] lg:min-h-[680px] lg:max-h-[900px]`
- **Breakpoints:** Tailwind defaults. `lg` (1024) is the main desktop switch. Design mobile-first.

### Radius

| Radius | Use |
|---|---|
| `rounded-full` | Buttons, nav pill, chips, avatars, icon buttons |
| `rounded-[32px]` | Bento tiles (WhyUs) |
| `rounded-[28px]` | Course cards, dropdown panels, photo frames, footer panel |
| `rounded-[20px]` | Testimonial glass cards |
| `rounded-2xl` (16px) | Stat chips, icon tiles, mobile items |
| `rounded-xl` (12px) | Menu icon chips, photo-strip thumbs, inputs (`--radius: 0.75rem`) |

### Elevation. Always tinted with Ink, never black

| Level | Shadow |
|---|---|
| Header (scrolled) | `shadow-[0_8px_24px_-16px_rgba(14,26,53,0.5)]` |
| Nav pill | `shadow-[0_10px_30px_-14px_rgba(14,26,53,0.35)] ring-1 ring-slate-200` |
| Menu card hover | `shadow-[0_14px_30px_-18px_rgba(14,26,53,0.45)]` |
| Card hover | `shadow-[0_34px_60px_-30px_rgba(14,26,53,0.45)]` |
| Photo / video | `shadow-[0_30px_60px_-30px_rgba(14,26,53,0.5)]` |
| Dropdown | `shadow-[0_40px_80px_-30px_rgba(14,26,53,0.55)]` |

Cards at rest usually have **no shadow**, just `ring-1 ring-ink/5`. Shadow appears on hover together with `-translate-y-1.5`.

---

## 6. Components

### Buttons

| Variant | Classes |
|---|---|
| Primary | `rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#285DB7]` |
| Primary + arrow chip | `rounded-full bg-brand pl-7 pr-2 py-2 font-semibold text-white` + `<span class="grid h-10 w-10 place-items-center rounded-full bg-white text-ink">→</span>` |
| Outline (View More) | `rounded-full border-2 border-ink px-8 py-3.5 text-sm sm:text-base font-semibold text-ink hover:bg-ink hover:text-white` |
| Dark | `rounded-full bg-ink text-white hover:bg-ink/90` (mobile menu trigger `h-11 w-11`) |
| Icon (light) | `h-10 w-10 rounded-full border border-slate-200 text-ink/80 hover:text-brand hover:bg-slate-100` |
| Social (on navy) | `h-9 w-9 rounded-full ring-1 ring-white/20 text-white/80 hover:bg-gold hover:text-ink hover:ring-gold` |

Buttons with icons: Lucide `ArrowRight` 15–16px, `group-hover:translate-x-0.5`.

### Header

- Bar: `fixed inset-x-0 top-0 z-50 h-16 bg-[#EEF3FF] border-b border-[#DCE5F7]`. Adds the header shadow on scroll.
- Nav pill: `rounded-full bg-white p-1 ring-1 ring-slate-200` + nav-pill shadow.
- Item: `rounded-full px-3.5 py-2 xl:px-5`. Hover `bg-[#123FA8] text-white`. Active/open `text-ink`. Chevron `text-slate-400`, rotates 180° when open.
- **Mega menu (Investors):** 230px **Ink title panel** (brand glow, ring circles, Fraunces title with italic last word, diamond + line) + `bg-slate-50` grid of menu cards.
- **Menu card:** `rounded-2xl p-2.5`, icon chip `h-10 w-10 rounded-xl bg-[#EEF3FF] text-brand` → hover `bg-ink text-white`, with an arrow that slides in.
- Mobile: `bg-slate-50` sheet, `max-h-[calc(100dvh-64px)]`, icon chips `bg-brand/10 text-brand`.

### Cards

| Card | Recipe |
|---|---|
| **Course card** | `rounded-[28px] bg-[#EEF3FF] ring-1 ring-ink/5 overflow-hidden`. 3:2 image (`group-hover:scale-[1.04]`, 700ms). White pill badge `bg-white/95 text-xs font-bold` with brand Shield icon. Fraunces title `line-clamp-2`. `border-t border-ink/10` footer with gold Clock icon + meta label + Primary button |
| **Bento tile** | `rounded-[32px] bg-[#EEF3FF] p-8 lg:p-10 text-ink hover:-translate-y-1`. Duotone icon `text-[#285DB7]`, Fraunces `text-2xl` title, `text-[15px] text-ink/65` body |
| **Glass (on navy)** | `rounded-[20px] bg-white/[0.06] p-6 ring-1 ring-white/10 hover:bg-white/[0.09]`. Stars `fill-gold-light`, avatar initial `h-9 w-9 rounded-full bg-white/10`, "Read more" `text-gold-light` |
| **Stat chip** | `rounded-2xl px-5 py-3`. First chip `bg-[#EEF3FF]`, second `bg-sand`. Label `text-[11px] uppercase tracking-widest text-ink/45`, value `font-display text-xl font-semibold` |
| **Footer panel** | `rounded-[28px] bg-white/[0.04] p-8 lg:p-10 ring-1 ring-white/10 lg:grid-cols-3` |
| **Video card** | `aspect-video rounded-[28px]` + photo shadow, play button `h-20 w-20 rounded-full bg-white/90 ring-8 ring-white/30` → hover `bg-gold`. Below: `h-12 w-1 bg-gold` bar + italic Fraunces title |

### Process timeline (LearnPractically)

Step node `h-14 w-14 rounded-full bg-ink text-gold-light font-display text-xl ring-8 ring-white`. Vertical line uses the timeline gradient. Photo + text alternate sides on desktop and the section scroll-pins.

### Data tables & inner pages (`.ir-page`)

Wrap Investor Relations, policy and other document pages in `<div className="ir-page">`. That one class gives you the navy banner with glows, a gold arch outline, a centred Fraunces H1 with a gold diamond divider, white `rounded-3xl` cards with a navy-gold-navy 4px top bar, `th` in Ink with Gold-Light text, even rows Ivory, hover Sand, and outline buttons that fill with Ink on hover.

### Forms

Use the shadcn `Input`, `Select`, `Textarea` and `Button` from `src/components/ui`. Radius 12px, `border-input`, focus ring brand blue. Labels go above the field at weight 600. Error text is `text-sm text-destructive`. Submit buttons are `w-full bg-ink hover:bg-ink/90` on mobile.

---

## 7. Section patterns

**Home page order:** Hero (Midnight photo) → Why Us (White) → Trust strip (White/80) → Courses (Ice) → Learn Practically (White) → Testimonials (Ink) → Mentors (Ivory) → Footer (Ink).

| Band | Classes | Used for |
|---|---|---|
| Midnight photo | `bg-[#0B1630] text-white` + full-bleed image + overlay | Hero, About |
| White | `bg-white` | Feature grids, process |
| White strip | `border-y border-ink/10 bg-white/80 py-8` | Partner logo marquee |
| Ice | `bg-[#EEF3FF]` | Course listings |
| Ink | `bg-ink text-white` + brand/gold glows | Testimonials, footer |
| Ivory | `bg-ivory` | Mentor videos (warm break before the footer) |

Don't put two dark bands next to each other. Ivory or White separates Testimonials from the Footer.

**Motifs:**
- **Gold rule:** `h-[3px] w-14–16 rounded-full bg-gold` under hero titles.
- **Slide indicators:** active `h-1.5 w-10 bg-gold`, idle `w-5 bg-white/40`.
- **Photo marquee:** `animate-marquee` 50s, edge mask `[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]`, pauses on hover.
- **Diamond:** `h-[9px] w-[9px] rotate-45 border` + fading line. Used in the mega-menu and the `.ir-page` divider.
- **Arch** `.arch` and **paper dots** `.paper-dots`: only for inner/IR/admin pages.

---

## 8. Icons, imagery & motion

**Icons**
- UI icons: `lucide-react`, 14–18px inline, `strokeWidth 1.8` in menus.
- Feature icons: custom 64×64 SVGs (`WhyUs.tsx`), stroke 3.2 outer / 1.8 inner at 50% opacity + filled detail, colour `#1E60D5` / `#285DB7`. New feature icons should follow this duotone line style.
- Font Awesome is used only in the registration portal.

**Photography**
- Real SAFE classrooms, trading desks, auditoriums, CSR and Masti Ki Pathshala sessions. Warm, natural, with people.
- `.webp` in `src/assets/home/`, always `object-cover`.
- On photos, text always sits on a Midnight overlay. Never put text on a raw photo.
- Partner logos: `grayscale-[30%]` → full colour on hover, with the name in `text-gold-dark`.

**Motion (framer-motion)**

| | Value |
|---|---|
| Easing | `[0.22, 1, 0.36, 1]` |
| Fade-up on view | `y: 20–24 → 0`, 0.5–0.6s, `viewport={{ once: true }}` |
| Stagger | `+0.06–0.08s` per item |
| Hero image | cross-fade + `scale 1.06 → 1`, 1s. Slides every **5s**, paused off-screen |
| Card hover | `-translate-y-1` / `-translate-y-1.5`, 500ms |
| Image hover | `scale-[1.04]` – `scale-105`, 700ms |
| Dropdown | `y 12 → 0`, 0.22s easeOut |
| Marquee | 30s (logos), 50s (photos) |

Always respect `useReducedMotion()` / `motion-reduce:animate-none`.

---

## 9. Voice

Confident, encouraging and clear, like a mentor, never a salesman. Headlines should be short and plain ("Why Choose Us", "Our Courses", "What Our Learners Say"). Hinglish and Devanagari course names are welcome (मस्ती की पाठशाला). The philosophy lines are *"Padhega India to Badhega India"* and *"Kaushal Bharat – Kushal Bharat"*.

---

## 10. Do / Don't

**Do**
- Use Fraunces for headings and Plus Jakarta Sans for everything else.
- Use White and Ice for light surfaces, Ink/Midnight for dark ones, and keep alternating.
- Use `rounded-full` buttons, 28–32px cards and Ink-tinted shadows.
- Use Brand Blue for actions and keep gold to thin rules, stars and indicators.
- Put a Midnight overlay on every photo that carries text.
- Wrap document pages in `.ir-page`.

**Don't**
- Don't add new hex values. Use the palette above (and register tokens).
- Don't use orange `#E8621A`, emerald, `#001540` or slate-dark on new marketing pages.
- Don't use pure black text or black shadows.
- Don't put small gold text on White/Ice (use Gold Dark, bold).
- Don't use square buttons or sharp corners.
- Don't use bouncy or springy animations.
- Don't bring back the old dot-and-line eyebrow on home sections.

---

## 11. Starter template: new section

```tsx
<section className="relative w-full overflow-hidden bg-white py-20 lg:py-28">
  <div className="mx-auto max-w-[1320px] px-5 lg:px-10">
    <div className="mb-12 grid items-end gap-6 lg:grid-cols-12">
      <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-ink lg:col-span-7 lg:text-[3.6rem]">
        Section title
      </h2>
      <p className="text-lg leading-relaxed text-ink/60 lg:col-span-5">Supporting copy in one or two lines.</p>
    </div>

    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <article className="rounded-[28px] bg-[#EEF3FF] p-8 ring-1 ring-ink/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_34px_60px_-30px_rgba(14,26,53,0.45)]">
        <h3 className="font-display text-2xl font-semibold leading-snug text-ink">Card title</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/65">Card description.</p>
      </article>
    </div>

    <div className="mt-10 flex justify-center">
      <a className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#285DB7]">
        Call to action
      </a>
    </div>
  </div>
</section>
```
