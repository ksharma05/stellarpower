---
name: stellar-chapter-assets
description: Generate Stellar's scroll-chapter image assets (chapter WebP backgrounds, fallback hero, OG image, service SVG icons) with a consistent cinematic art direction tied to brand colors. Use when generating, regenerating, or grading any asset under public/images/ or public/icons/ for the Stellar solar scroll site.
disable-model-invocation: false
---

# Stellar Chapter Assets

Produce the Agent-generatable visual assets for the Stellar Hybrid Premium Scroll site. The 3D scene is procedural (R3F code); these 2D assets carry the cinematic mood behind it. All assets must share one color grade so chapter art and the shader sky stay coherent.

Source of truth: `content/site-content.ts` (`brand.colors`), `.cursor/rules/generatable-assets.mdc`.

## When to use

- Creating or regenerating any `public/images/chapters/*.webp`
- Creating `fallback-hero.webp` or `og-image.jpg`
- Creating service/trust SVG icons in `public/icons/`
- Re-grading existing art after a brand color change

## Workflow

```
- [ ] 1. Confirm brand colors + active phase
- [ ] 2. Generate the chapter image(s) for that phase only
- [ ] 3. Verify mood, aspect, and grade consistency
- [ ] 4. Convert/compress to target format + budget
- [ ] 5. Confirm filename + path match the manifest
```

**Step 1 — Confirm inputs.** Read `brand.colors` from `content/site-content.ts`. If absent, ask for hex values before generating (never invent brand colors). Only generate assets for the current phase (see `.cursor/rules/phased-delivery.mdc`).

**Step 2 — Generate.** Use the chapter manifest and prompt recipe below. Generate at 16:9, high resolution (target ~2560x1440), then downscale on compression.

**Step 3 — Verify.** Check: correct mood, no text/logos baked in, no literal photoreal house that fights the procedural 3D, horizon roughly centered so the R3F scene composites cleanly.

**Step 4 — Compress.** Phase 1 image payload budget: <= 1.5 MB total. Prefer WebP (quality ~80). OG image is JPG at 1200x630. Add AVIF variants only in Phase 5.

**Step 5 — Place.** Save to the exact path in the manifest. Do not rename.

## Chapter manifest

| File | Phase | Mood | Grade direction |
|------|-------|------|-----------------|
| `public/images/chapters/hero.webp` | 1 | Dawn, modern home, cinematic | Warm low sun, soft gradient |
| `public/images/chapters/problem.webp` | 1 | Overcast, muted | Desaturated, cool greys |
| `public/images/chapters/solution.webp` | 1 | Bright sun, optimistic | Clean, high-key, blue sky |
| `public/images/chapters/services.webp` | 2 | Technical, clean | Neutral, slight cool |
| `public/images/chapters/packages.webp` | 3 | Premium product | Rich, controlled contrast |
| `public/images/chapters/proof.webp` | 4 | Community / neighborhood | Warm, inviting |
| `public/images/chapters/contact.webp` | 4 | Golden hour, welcoming | Warm gold, soft |
| `public/images/fallback-hero.webp` | 1 | Composite hero | Match `hero.webp` grade |
| `public/images/og-image.jpg` | 4 | Branded social preview (1200x630) | Match brand palette |

## Prompt recipe

Build each generation prompt from this template, substituting the row's mood and brand accent:

```
Cinematic atmospheric background for a premium solar-energy website scroll chapter.
[MOOD]. Wide 16:9, soft depth, generous negative space in the upper third for
overlay typography. Stylized editorial lighting, subtle film grain. Color grade
built around [BRAND_PRIMARY_HEX] as accent. No text, no logos, no UI, no people
in focus, no detailed foreground house (a procedural 3D house composites on top).
```

## Art direction rules

- Stylized editorial, not photoreal — the 3D house is the focal subject; art is mood/atmosphere
- One consistent grade across all chapters; derive accents from brand hex
- Keep the upper third visually calm for headline overlays
- No baked-in text, logos, watermarks, or sharp foreground objects near center
- Sky tones in each image should be reachable by the `SkyAtmosphere` shader for that chapter

## Icons (`public/icons/`)

Inline-ready SVGs, single-color (currentColor), 24x24 viewBox, consistent stroke weight:

- `install.svg`, `maintenance.svg`, `battery.svg`, `monitoring.svg` (Phase 2)
- Trust badges (Phase 4) — generic placeholders; client replaces

## Do not produce

Outside Agent asset scope for Phases 1–5 (see `.cursor/rules/r3f-procedural-scene.mdc`):

- `.glb` / `.gltf` models
- `.hdr` / HDRI environment maps
- Anything requiring Blender or `@gltf-transform`
