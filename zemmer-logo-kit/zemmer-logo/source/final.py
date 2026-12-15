"""Builds every Zemmer logo asset as SVG. Rasters are made by render.cjs."""
import json, os, subprocess, sys
BLUE="#204289"; INK="#14181F"; RUBBER="#16181D"; CONCRETE="#E8EAED"; WHITE="#FFFFFF"
RED="#D7262E"; YELLOW="#F2C230"
OUT="out/zemmer-logo"; os.makedirs(OUT+"/svg", exist_ok=True); os.makedirs(OUT+"/png", exist_ok=True); os.makedirs(OUT+"/favicon", exist_ok=True)

# ---- The mark: an EZ curl bar bent into a Z, loaded with plates at both ends (64-unit grid, 180° symmetric)
def mark(bar=INK, big=None, small=None):
    big = big or bar; small = small or bar
    return (f'<rect x="17" y="12" width="41" height="8" fill="{bar}"/>'
            f'<polygon points="42,20 58,20 22,44 6,44" fill="{bar}"/>'
            f'<rect x="6" y="44" width="41" height="8" fill="{bar}"/>'
            f'<rect x="2" y="2" width="8" height="28" rx="2" fill="{big}"/>'
            f'<rect x="11" y="7" width="5" height="18" rx="1.5" fill="{small}"/>'
            f'<rect x="48" y="39" width="5" height="18" rx="1.5" fill="{small}"/>'
            f'<rect x="54" y="34" width="8" height="28" rx="2" fill="{big}"/>')
# Simplified mark for 16 px: one plate per end, heavier bar
def mark_small(c):
    return (f'<rect x="14" y="11" width="44" height="10" fill="{c}"/>'
            f'<polygon points="40,21 58,21 24,43 6,43" fill="{c}"/>'
            f'<rect x="6" y="43" width="44" height="10" fill="{c}"/>'
            f'<rect x="2" y="3" width="12" height="26" rx="2" fill="{c}"/>'
            f'<rect x="50" y="35" width="12" height="26" rx="2" fill="{c}"/>')

def svg(body, w, h, title="Zemmer"):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:g} {h:g}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{body}</svg>\n')

F="fonts/fontsource-big-shoulders-5.3.0/package/files/big-shoulders-latin-800-normal.woff2"
def word(size, tracking=0.02):
    return json.loads(subprocess.check_output([sys.executable, "tools/glyphs.py", F, "zemmer", str(size), str(tracking)]))

# Wordmark sized so its x-height equals the Z body (y 12..52 = 40 units)
XH = 40; SIZE = XH / 0.6; GAP = 20
W = word(SIZE)
ww = W["width"]

def lockup(mark_body, text_fill):
    total = 64 + GAP + ww
    body = f'<g>{mark_body}</g><path transform="translate({64+GAP} 52)" d="{W["d"]}" fill="{text_fill}"/>'
    return svg(body, round(total + 0.5, 1), 64)

def stacked(mark_body, text_fill):
    # mark centred above the wordmark
    width = max(ww, 64) ; mx = (width - 64) / 2
    h = 64 + 18 + XH + 2
    body = f'<g transform="translate({mx:.2f} 0)">{mark_body}</g><path transform="translate({(width-ww)/2:.2f} {64+18+XH})" d="{W["d"]}" fill="{text_fill}"/>'
    return svg(body, round(width, 1), round(h, 1))

def tile(inner, bg=BLUE, rx=14, scale=0.72):
    off = 32 - 32 * scale
    return f'<rect width="64" height="64" rx="{rx}" fill="{bg}"/><g transform="translate({off:.2f} {off:.2f}) scale({scale})">{inner}</g>'

files = {
  # marks
  "svg/zemmer-mark-blue.svg": svg(mark(BLUE), 64, 64),
  "svg/zemmer-mark-ink.svg": svg(mark(INK), 64, 64),
  "svg/zemmer-mark-white.svg": svg(mark(WHITE), 64, 64),
  "svg/zemmer-mark-loaded.svg": svg(mark(INK, big=RED, small=YELLOW), 64, 64, "Zemmer (loaded colour version)"),
  # horizontal lockups
  "svg/zemmer-logo.svg": lockup(mark(BLUE), INK),
  "svg/zemmer-logo-on-dark.svg": lockup(mark(WHITE), WHITE),
  "svg/zemmer-logo-mono-ink.svg": lockup(mark(INK), INK),
  "svg/zemmer-logo-mono-white.svg": lockup(mark(WHITE), WHITE),
  # stacked
  "svg/zemmer-logo-stacked.svg": stacked(mark(BLUE), INK),
  "svg/zemmer-logo-stacked-on-dark.svg": stacked(mark(WHITE), WHITE),
  # wordmark only
  "svg/zemmer-wordmark.svg": svg(f'<path transform="translate(0 {XH+0.5})" d="{W["d"]}" fill="{INK}"/>', round(ww, 1), XH + 1),
  # app icon tile + favicon
  "svg/zemmer-app-icon.svg": svg(tile(mark(WHITE)), 64, 64),
  "favicon/favicon.svg": svg(tile(mark(WHITE)), 64, 64),
  "favicon/_tile-16.svg": svg(tile(mark_small(WHITE), rx=12, scale=0.8), 64, 64),
  "favicon/_tile-32.svg": svg(tile(mark(WHITE), rx=13, scale=0.78), 64, 64),
  # maskable: full-bleed background, mark inside the 80% safe zone
  "favicon/_maskable.svg": svg(f'<rect width="64" height="64" fill="{BLUE}"/><g transform="translate(16 16) scale(0.5)">{mark(WHITE)}</g>', 64, 64),
  "favicon/_apple.svg": svg(f'<rect width="64" height="64" fill="{BLUE}"/><g transform="translate(12.8 12.8) scale(0.6)">{mark(WHITE)}</g>', 64, 64),
}
for name, content in files.items():
    open(f"{OUT}/{name}", "w").write(content)

# Social / Open Graph card 1200x630: concrete background, big lockup, one line
og_mark = mark(BLUE)
og = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="{CONCRETE}"/>'
      f'<g transform="translate({(1200-(64+GAP+ww)*3)/2:.1f} {(630-64*3)/2:.1f}) scale(3)">{og_mark}<path transform="translate({64+GAP} 52)" d="{W["d"]}" fill="{INK}"/></g>'
      '</svg>\n')
open(f"{OUT}/png/_og.svg", "w").write(og)
print(json.dumps({"wordWidth": ww, "lockupWidth": 64 + GAP + ww}))
