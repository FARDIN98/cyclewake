# Cyclewake Landing Page — Design Spec

**Date:** 2026-07-13
**Status:** Approved (design signed off from interactive preview; implementation authorized)

## 1. Purpose

A marketing landing page for **Cyclewake**, a sleep-cycle smart alarm Android app,
to accompany its Google Play Store listing. Single job: convince a visitor that waking
at a sleep-cycle boundary beats waking mid-cycle, and get them to want the app
(currently "coming soon" to Google Play).

The app itself (`../bettersleep/`) is Expo / React Native, Android-first, fully
offline, privacy-first (no account, no servers, no tracking). The landing page must
echo that identity.

## 2. Design direction (approved)

A committed single-theme **dark "night" aesthetic** — this is deliberately a
single-visual-world design, not a light/dark toggle, because the subject is sleep.

- **Color narrative — night → dawn.** Violet (`#7C3AED`, night/sleep) is the primary;
  a warm dawn accent (`#FF5A2C`, refreshed morning) appears as you scroll toward the
  bottom, mirroring a night resolving into morning.
- **Typography.** Inter (body / UI) paired with Instrument Serif (italic accent used
  only on emphasis words — "refreshed", "long", "when", "yours"). The serif italic is
  the page's signature typographic move.
- **Motif.** The ~90-minute sleep-cycle sine wave is the connective visual: it appears
  as the hero product art's countdown ring and as the literal graph in "Why cycles".
- **Restraint.** Animation is curated, not scattered — appropriate for a sleep app and
  to avoid an "AI-generated" feel.

### Color tokens
| Token | Value | Role |
|---|---|---|
| `--void` | `#050507` | page ground |
| `--surface` / `--surface-2` | `#141414` / `#1b1a22` | cards, inputs |
| `--violet` / `--violet-2` / `--violet-glow` / `--violet-soft` | `#7C3AED` / `#8b5cf6` / `#a78bfa` / `#DDD6FE` | primary scale |
| `--dawn` / `--dawn-soft` | `#FF5A2C` / `#ffb27a` | warm accent |
| `--text` / `--muted` / `--muted-2` | `#F5F3FF` / `#9491a3` / `#6f6c7e` | text scale |

## 3. Content structure (in order)

1. **Atmosphere** (fixed, behind everything): radial night sky, canvas starfield,
   scroll-driven dawn glow, two drifting aurora blobs.
2. **Nav** — brand + section links (scrollspy) + Google Play badge + "Coming soon".
3. **Hero** — headline "Wake up *refreshed*, not groggy.", value prop, trust chips,
   Google Play CTA, and an iPhone mockup showing the alarm-setup screen (countdown
   ring, cycle picker). iPhone tilts in 3D toward the cursor over a breathing glow.
4. **Trust bar** — 100% on-device · no tracking · no ads · reliable overnight alarm · free.
5. **Why cycles** — the science, with an animated sleep-cycle graph (draw-on-scroll +
   a light pulse that travels the curve to the "Refreshed" boundary point).
6. **Features** — 8-card bento grid (cursor-spotlight): perfect alarm, learns your
   fall-asleep time, Fajr/split-sleep aware, Sleep Mode/DND, weekly sleep debt + CSV,
   Sunset Wind-Down (warm-accent card), 5 wake sounds, home-screen widget.
7. **How it works** — 4 numbered steps.
8. **Showcase** — 3 iPhone mockups (wake screen / tonight / history).
9. **Privacy** — "Your sleep stays *yours*." + 4 guarantee pills.
10. **FAQ** — 5 native `<details>` accordions.
11. **Final CTA** — "Better mornings *start tonight*." + Google Play.
12. **Footer** — brand, product/trust/get link columns, copyright.

## 4. Technical approach

- **Framework:** Next.js **16.2.10** (App Router, React 19.2, Turbopack, React
  Compiler on), TypeScript, Tailwind CSS v4. Project lives at `cyclewake/`,
  a **sibling** of `bettersleep/` (never inside it).
- **Fonts:** `next/font/google` self-hosts Inter (variable) + Instrument Serif
  (400, normal+italic), exposed as CSS variables wired into `--sans` / `--serif`.
  No runtime Google Fonts request.
- **Styling:** The approved preview's hand-authored CSS is the source of truth and is
  ported into `app/globals.css` as design tokens + semantic component classes
  (`.card`, `.phone`, `.bento`, `.wave-panel`, …). Rationale: the approved look is
  already expressed as robust CSS with pseudo-elements, keyframes, and radial-gradient
  spotlights that would be lossy and verbose to re-express as Tailwind utilities.
  Tailwind remains available for incidental layout.
- **Animation:** **Motion** (`motion/react`) replaces the preview's hand-rolled
  IntersectionObserver/JS: a `<Reveal>` wrapper (`whileInView` blur/translate),
  hero 3D tilt (pointer-driven), the sleep-wave draw + traveling pulse, scroll-driven
  dawn glow. All respect `prefers-reduced-motion`.
- **Icons:** the preview's bespoke inline SVGs are ported verbatim as small components
  to preserve pixel fidelity (no icon-library drift).
- **Metadata:** file-based `app/icon.png` + `app/apple-icon.png` (from the real app
  icon) and a param-less `app/opengraph-image` for a branded 1200×630 card — all
  avoiding the v16 async-image-params breaking change.

### Component boundaries
```
app/layout.tsx      fonts, <html>/<body>, metadata, Atmosphere, Nav, Footer
app/page.tsx        composes the section components
app/globals.css     tokens + ported component styles
app/privacy/page.tsx  standalone privacy route
app/opengraph-image.tsx  branded OG card (ImageResponse)
components/
  atmosphere/  Atmosphere, Starfield
  layout/      Nav, Footer
  sections/    Hero, TrustBar, WhyCycles, Features, HowItWorks, Showcase, Privacy, Faq, FinalCta
  ui/          PhoneFrame, screens/*, Reveal, MoonMark, GooglePlayBadge, StatusBar, SleepWave, icons
```
Each section is understandable and editable in isolation; shared visuals (phone frame,
moon mark, reveal, play badge) are single-source primitives.

## 5. Non-goals (YAGNI)

- No CMS, no i18n, no blog, no analytics.
- No app-store deep links beyond the "coming soon" Google Play affordance.
- No light theme (single committed night aesthetic is intentional).

## 6. Success criteria

- `next build` passes clean; page renders at parity with the approved preview.
- Responsive down to 360px; keyboard-focusable; `prefers-reduced-motion` honored.
- Fonts self-hosted (no external font request); favicon/OG reflect the real app icon.
- Ready to deploy to Vercel.
