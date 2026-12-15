# Extract outlined SVG paths for a word from a font file.
import sys, json
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
def word_path(font_path, text, size, tracking=0.0):
    f = TTFont(font_path)
    gs = f.getGlyphSet(); cmap = f.getBestCmap(); upm = f['head'].unitsPerEm
    hmtx = f['hmtx']; scale = size / upm
    asc = f['hhea'].ascent
    x = 0; paths = []
    for ch in text:
        gn = cmap[ord(ch)]
        pen = SVGPathPen(gs)
        tp = TransformPen(pen, (scale, 0, 0, -scale, x, 0))
        gs[gn].draw(tp)
        paths.append(pen.getCommands())
        x += hmtx[gn][0] * scale + tracking * size
    xh = f['OS/2'].sxHeight * scale if hasattr(f['OS/2'], 'sxHeight') else None
    capH = f['OS/2'].sCapHeight * scale
    return {"d": " ".join(paths), "width": x - tracking * size, "xHeight": xh, "capHeight": capH}
if __name__ == "__main__":
    print(json.dumps(word_path(sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]) if len(sys.argv) > 4 else 0)))
