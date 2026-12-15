# Zemmer logo kit

**The idea:** an EZ curl bar, the zig-zag barbell found in every gym, bent into a Z and loaded with
plates at both ends. It reads as the letter Z, and to anyone who trains it reads as a loaded bar.
The mark looks the same turned upside down (180° symmetry), so it stays balanced at every size.

## Files

| File | Use it for |
|---|---|
| `svg/zemmer-logo.svg` | **Main logo.** Website header, documents, invoices (light backgrounds) |
| `svg/zemmer-logo-on-dark.svg` | Footer and dark bands (white mark + white wordmark) |
| `svg/zemmer-logo-mono-ink.svg` / `-mono-white.svg` | One-colour printing, stamps, embossing |
| `svg/zemmer-logo-stacked.svg` / `-stacked-on-dark.svg` | Square spaces: social profile banners, merch, signage |
| `svg/zemmer-mark-blue.svg` / `-ink.svg` / `-white.svg` | The symbol alone: avatars, loaders, small spaces |
| `svg/zemmer-mark-loaded.svg` | Playful version with real plate colours (red 25 kg, yellow 15 kg). Merch, 404 page, launch posts. Never as the main logo. |
| `svg/zemmer-wordmark.svg` | Wordmark alone, when the mark is already nearby |
| `svg/zemmer-app-icon.svg`, `png/zemmer-app-icon-1024.png` | App icon tile (store listings, PWA, social avatars) |
| `png/zemmer-logo@2x.png`, `png/zemmer-logo-on-dark@2x.png` | Where SVG is not accepted (email signatures, some tools) |
| `png/zemmer-og-1200x630.png` | Default social sharing image (Open Graph / Twitter) |
| `favicon/*` | Browser tab and home-screen icons (see below) |
| `source/` | The script that drew everything, if you ever need to regenerate |

## Next.js (App Router) placement

| File | Put it at |
|---|---|
| `favicon/favicon.ico` | `app/favicon.ico` |
| `favicon/favicon.svg` | `app/icon.svg` |
| `favicon/apple-touch-icon.png` | `app/apple-icon.png` |
| `png/zemmer-og-1200x630.png` | `app/opengraph-image.png` (and `twitter-image.png`) |
| `favicon/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | `public/` and list them in the web manifest (`purpose: "maskable"` for the last one) |

Next.js generates the `<link>` tags for the `app/` files automatically.

## Colours

| Name | Hex | Where |
|---|---|---|
| Plate blue | `#204289` | The mark on light backgrounds, app icon tile |
| Ink | `#14181F` | The wordmark on light backgrounds |
| White | `#FFFFFF` | Everything on dark (rubber `#16181D`) or on plate blue |
| Plate red / yellow | `#D7262E` / `#F2C230` | Only in the "loaded" version |

On dark backgrounds use the white version: plate blue on rubber is too low in contrast.

## Rules

- **Clear space:** keep empty space around the logo at least the height of one big plate's width (1/8 of the mark's height) on every side.
- **Minimum size:** full logo 96 px wide on screen (25 mm in print). Mark alone 16 px (the favicon uses a simplified drawing at that size).
- **Don't:** recolour the mark outside the colours above, stretch or rotate it, add shadows or gradients, put the blue mark on photos or dark colours, rearrange the mark and wordmark, or retype the wordmark in a font (it is drawn as outlines).

## Typeface

The wordmark is drawn from **Big Shoulders ExtraBold** (SIL Open Font License), outlined, so it needs no font installed.
The same family is the website's display face.

## Before you register it

This mark was designed from scratch, but no trademark search has been run. Before printing or filing, search the
Indian trademark registry (IP India public search) for similar marks in **classes 9 and 42** (software), and do a
reverse image search for Z-shaped barbell marks.
