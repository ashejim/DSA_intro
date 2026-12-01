"""Home-page animation: insertion sort with its code, a line arrow, and i/j values.

    python insertion_sort_anim.py        -> ../sorting_hero.gif

Left: the bars (sorted section shaded, the moving bar in orange). Right: the code,
with an arrow at the line being run. The last frame shows a bracket for each loop
("<= N times") and O(N^2) above them, then holds. Plays once (no loop).
Rendered at 2x and scaled down for clean text.
"""
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parent.parent / "src" / "images" / "sorting_hero.gif"
FONTS = Path("C:/Windows/Fonts")
S = 2                                   # render scale
W, H = 1080 * S, 330 * S

BG = (250, 250, 248)
INK = (30, 30, 30)
MUTED = (120, 118, 112)
BLUE = (42, 120, 214)
ORANGE = (235, 104, 52)
DONE = (24, 79, 149)
SHADE = (221, 233, 248)
CODE_BG = (240, 240, 236)

code_f = ImageFont.truetype(str(FONTS / "consola.ttf"), 19 * S)
lab_f = ImageFont.truetype(str(FONTS / "segoeui.ttf"), 20 * S)
lab_b = ImageFont.truetype(str(FONTS / "segoeuib.ttf"), 20 * S)
small_f = ImageFont.truetype(str(FONTS / "segoeuib.ttf"), 16 * S)
math_f = ImageFont.truetype(str(FONTS / "cambria.ttc"), 34 * S, index=1)

CODE = [
    "for i in range(1, len(a)):",
    "    j = i",
    "    while j > 0 and a[j] < a[j-1]:",
    "        a[j], a[j-1] = a[j-1], a[j]",
    "        j = j - 1",
]
CODE_X, CODE_Y, LH = 400 * S, 78 * S, 34 * S
BAR_X0, BAR_X1, BAR_TOP, BAR_BOT = 24 * S, 340 * S, 70 * S, 272 * S
CODE_W = max(code_f.getbbox(t)[2] for t in CODE)
BOX_R = CODE_X + CODE_W + 22 * S        # right edge of the code box

random.seed(11)
N = 7
vals = random.sample(range(15, 100), N)


def bars(d, a, cur=None, cmp=None, sorted_to=None, done=False):
    n = len(a)
    gap = 10 * S
    bw = (BAR_X1 - BAR_X0 - gap * (n - 1)) / n
    if sorted_to is not None and not done:      # the sorted section so far
        d.rounded_rectangle([BAR_X0 - 6 * S, BAR_TOP - 6 * S,
                             BAR_X0 + (sorted_to + 1) * (bw + gap) - gap + 6 * S,
                             BAR_BOT + 4 * S], radius=8 * S, fill=SHADE)
    xs = []
    for k, v in enumerate(a):
        x0 = BAR_X0 + k * (bw + gap)
        h = v / 100 * (BAR_BOT - BAR_TOP)
        col = DONE if done else (ORANGE if k == cur else BLUE)
        d.rounded_rectangle([x0, BAR_BOT - h, x0 + bw, BAR_BOT], radius=5 * S, fill=col)
        if k == cmp and not done:
            d.rounded_rectangle([x0, BAR_BOT - h, x0 + bw, BAR_BOT], radius=5 * S,
                                outline=ORANGE, width=3 * S)
        xs.append(x0 + bw / 2)
    return xs


def marker(d, x, text, col):
    d.text((x, BAR_BOT + 20 * S), text, font=small_f, fill=col, anchor="mm")


def code(d, line=None):
    d.rounded_rectangle([CODE_X - 40 * S, CODE_Y - 18 * S,
                         BOX_R, CODE_Y + LH * len(CODE) + 4 * S],
                        radius=10 * S, fill=CODE_BG)
    for k, txt in enumerate(CODE):
        y = CODE_Y + k * LH
        d.text((CODE_X, y), txt, font=code_f, fill=INK)
        if k == line:
            cy = y + 12 * S
            d.polygon([(CODE_X - 30 * S, cy - 9 * S), (CODE_X - 30 * S, cy + 9 * S),
                       (CODE_X - 14 * S, cy)], fill=ORANGE)


def bracket(d, x, line_a, line_b, label):
    y0 = CODE_Y + line_a * LH - 2 * S
    y1 = CODE_Y + line_b * LH + 26 * S
    t = 8 * S
    d.line([(x, y0), (x + t, y0), (x + t, y1), (x, y1)], fill=INK, width=3 * S)
    d.line([(x + t, (y0 + y1) / 2), (x + 2 * t, (y0 + y1) / 2)], fill=INK, width=3 * S)
    d.text((x + 2 * t + 6 * S, (y0 + y1) / 2), label, font=lab_f, fill=INK, anchor="lm")


def frame(a, line=None, i=None, j=None, cmp=None, done=False, sorted_to=None):
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    xs = bars(d, a, cur=j, cmp=cmp, sorted_to=sorted_to, done=done)
    code(d, None if done else line)
    if done:
        d.text((BAR_X0, 26 * S), "Sorted!", font=lab_b, fill=DONE, anchor="lm")
        inner = BOX_R + 12 * S
        outer = inner + 140 * S
        bracket(d, inner, 2, 4, "≤ N times")
        bracket(d, outer, 0, 4, "≤ N times")
        mid = (inner + outer + 130 * S) / 2
        d.text((mid, 36 * S), "𝒪(N²)", font=math_f, fill=INK, anchor="mm")
        d.text((mid, 300 * S), "N × N steps in the worst case", font=lab_f,
               fill=MUTED, anchor="mm")
    else:
        if i is not None:
            d.text((BAR_X0, 26 * S), f"i = {i}", font=lab_b, fill=INK, anchor="lm")
            marker(d, xs[i], "i", INK)
        if j is not None:
            d.text((BAR_X0 + 110 * S, 26 * S), f"j = {j}", font=lab_b, fill=ORANGE,
                   anchor="lm")
            if j != i:
                marker(d, xs[j], "j", ORANGE)
            else:
                marker(d, xs[j], "i, j", INK)
    return im.resize((W // S, H // S), Image.LANCZOS)


def main():
    a = vals[:]
    frames, durs = [frame(a)], [800]
    for i in range(1, len(a)):
        frames.append(frame(a, line=0, i=i, sorted_to=i - 1)); durs.append(220)
        j = i
        frames.append(frame(a, line=1, i=i, j=j, sorted_to=i)); durs.append(140)
        while True:
            frames.append(frame(a, line=2, i=i, j=j, cmp=j - 1 if j > 0 else None,
                                sorted_to=i)); durs.append(180)
            if j > 0 and a[j] < a[j - 1]:
                a[j], a[j - 1] = a[j - 1], a[j]
                frames.append(frame(a, line=3, i=i, j=j - 1, sorted_to=i))
                durs.append(160)
                j -= 1
                frames.append(frame(a, line=4, i=i, j=j, sorted_to=i))
                durs.append(100)
            else:
                break
    frames.append(frame(a, done=True)); durs.append(8000)
    pal = [f.convert("P", palette=Image.ADAPTIVE, colors=96) for f in frames]
    for p in pal:
        p.info = {}                          # no 'loop' key = play once
    pal[0].save(OUT, save_all=True, append_images=pal[1:], duration=durs)
    print(f"{OUT.name}: {len(pal)} frames, {sum(durs) / 1000:.1f} s, "
          f"{OUT.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
