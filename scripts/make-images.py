"""Generates the local illustrations in public/images/area-*.svg (one per area of work).
Usage: python3 scripts/make-images.py"""
import math, os, random

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "images")
W, H = 1200, 900
BG1, BG2 = "#4A3629", "#251D18"
OR, TE, YE, CR, BL, RE = "#DA4E1B", "#2A9D8F", "#E9C46A", "#FAF6F0", "#6FA8C7", "#C0392B"


def frame(body, seed):
    rnd = random.Random(seed)
    dots = "".join(f'<circle cx="{rnd.randint(0,W)}" cy="{rnd.randint(0,H)}" r="{rnd.choice([1.5,2,3])}" fill="{CR}" opacity="{rnd.choice([.12,.2,.3])}"/>' for _ in range(70))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-hidden="true">'
            f'<defs><radialGradient id="bg" cx="50%" cy="45%" r="80%"><stop offset="0" stop-color="{BG1}"/><stop offset="1" stop-color="{BG2}"/></radialGradient></defs>'
            f'<rect width="{W}" height="{H}" fill="url(#bg)"/><circle cx="600" cy="450" r="400" fill="#3A2B22"/>{dots}{body}</svg>')


def policy():  # building with columns and policy sheets
    cols = "".join(f'<rect x="{390+i*84}" y="400" width="48" height="240" rx="6" fill="{CR}"/>' for i in range(6))
    b = (f'<polygon points="600,190 880,370 320,370" fill="{OR}"/><rect x="320" y="370" width="560" height="30" fill="{YE}"/>{cols}'
         f'<rect x="300" y="640" width="600" height="28" rx="6" fill="{YE}"/><rect x="270" y="668" width="660" height="28" rx="6" fill="{CR}" opacity=".85"/>'
         f'<g transform="rotate(-8 160 520)"><rect x="90" y="400" width="170" height="220" rx="10" fill="{CR}"/>' +
         "".join(f'<rect x="112" y="{430+i*30}" width="{126 if i%3 else 80}" height="10" rx="5" fill="{TE}"/>' for i in range(6)) + '</g>'
         f'<g transform="rotate(7 1040 520)"><rect x="960" y="410" width="170" height="220" rx="10" fill="{CR}"/>' +
         "".join(f'<rect x="982" y="{440+i*30}" width="{126 if i%2 else 90}" height="10" rx="5" fill="{OR}"/>' for i in range(6)) + '</g>')
    return frame(b, 1)


def strategy():  # winding path to a flag, with waypoints
    pts = [(170, 700), (380, 520), (560, 640), (760, 400), (960, 300)]
    path = "M" + " L".join(f"{x},{y}" for x, y in pts)
    way = "".join(f'<circle cx="{x}" cy="{y}" r="26" fill="{c}"/><circle cx="{x}" cy="{y}" r="10" fill="{BG2}"/>' for (x, y), c in zip(pts[:-1], [TE, YE, BL, TE]))
    fx, fy = pts[-1]
    b = (f'<path d="{path}" fill="none" stroke="{CR}" stroke-width="10" stroke-dasharray="4 26" stroke-linecap="round" opacity=".8"/>{way}'
         f'<rect x="{fx-4}" y="{fy-170}" width="9" height="190" rx="4" fill="{CR}"/><polygon points="{fx+5},{fy-170} {fx+130},{fy-130} {fx+5},{fy-90}" fill="{OR}"/>'
         f'<circle cx="{fx}" cy="{fy+22}" r="16" fill="{YE}"/>'
         f'<circle cx="300" cy="260" r="90" fill="none" stroke="{YE}" stroke-width="6" opacity=".7"/><circle cx="300" cy="260" r="55" fill="none" stroke="{OR}" stroke-width="6" opacity=".8"/><circle cx="300" cy="260" r="18" fill="{OR}"/>')
    return frame(b, 2)


def audits():  # checklist with magnifier
    rows = ""
    for i, ok in enumerate([1, 1, 0, 1, 1]):
        y = 250 + i * 100
        mark = (f'<path d="M{330},{y+8} l22,24 l44,-46" fill="none" stroke="{TE}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>' if ok
                else f'<circle cx="352" cy="{y+14}" r="22" fill="none" stroke="{OR}" stroke-width="10"/>')
        rows += f'{mark}<rect x="440" y="{y-2}" width="{300 if i%2 else 360}" height="16" rx="8" fill="{CR}" opacity=".9"/><rect x="440" y="{y+26}" width="{200 if i%2 else 240}" height="10" rx="5" fill="{CR}" opacity=".4"/>'
    b = (f'<rect x="270" y="150" width="560" height="620" rx="24" fill="#33261E" stroke="{CR}" stroke-opacity=".25" stroke-width="3"/>'
         f'<rect x="460" y="120" width="180" height="60" rx="16" fill="{YE}"/>{rows}'
         f'<circle cx="840" cy="560" r="105" fill="{BL}" fill-opacity=".18" stroke="{YE}" stroke-width="20"/><line x1="915" y1="640" x2="1010" y2="740" stroke="{YE}" stroke-width="26" stroke-linecap="round"/>')
    return frame(b, 3)


def evaluation():  # rising bars and trend line
    vals = [160, 230, 210, 330, 420, 520]
    cols = [TE, TE, YE, YE, OR, OR]
    bars = "".join(f'<rect x="{220+i*130}" y="{720-v}" width="86" height="{v}" rx="12" fill="{c}"/>' for i, (v, c) in enumerate(zip(vals, cols)))
    line = " ".join(f"{263+i*130},{690-v-40}" for i, v in enumerate(vals))
    dots = "".join(f'<circle cx="{263+i*130}" cy="{690-v-40}" r="13" fill="{CR}"/>' for i, v in enumerate(vals))
    b = (f'<line x1="170" y1="722" x2="1040" y2="722" stroke="{CR}" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/>'
         + "".join(f'<line x1="170" y1="{722-i*150}" x2="1040" y2="{722-i*150}" stroke="{CR}" stroke-opacity=".1" stroke-width="3"/>' for i in range(1, 4))
         + bars + f'<polyline points="{line}" fill="none" stroke="{CR}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>{dots}')
    return frame(b, 4)


def research():  # network of nodes / survey dots
    rnd = random.Random(9)
    nodes = [(600, 450)] + [(600 + int(r * math.cos(a)), 450 + int(r * math.sin(a))) for r, n in ((190, 6), (340, 10)) for a in [2 * math.pi * k / n + (0.3 if r > 200 else 0) for k in range(n)]]
    lines = "".join(f'<line x1="{600}" y1="{450}" x2="{x}" y2="{y}" stroke="{CR}" stroke-opacity=".25" stroke-width="3"/>' for x, y in nodes[1:7])
    lines += "".join(f'<line x1="{nodes[1+i%6][0]}" y1="{nodes[1+i%6][1]}" x2="{x}" y2="{y}" stroke="{CR}" stroke-opacity=".18" stroke-width="3"/>' for i, (x, y) in enumerate(nodes[7:]))
    pal = [TE, YE, BL, OR, CR]
    dots = "".join(f'<circle cx="{x}" cy="{y}" r="{rnd.choice([18,24,30])}" fill="{pal[i%5]}"/>' for i, (x, y) in enumerate(nodes[1:]))
    b = lines + dots + f'<circle cx="600" cy="450" r="62" fill="{OR}"/><circle cx="600" cy="450" r="28" fill="{CR}"/>'
    return frame(b, 5)


def training():  # circle of people around a flipchart
    ppl = ""
    for k in range(8):
        a = 2 * math.pi * k / 8 + 0.4
        x, y = 600 + 300 * math.cos(a), 470 + 230 * math.sin(a)
        c = [OR, TE, YE, BL][k % 4]
        ppl += f'<circle cx="{x:.0f}" cy="{y-34:.0f}" r="26" fill="{CR}"/><path d="M{x-40:.0f},{y+46:.0f} q40,-84 80,0 z" fill="{c}"/>'
    b = (f'<ellipse cx="600" cy="480" rx="330" ry="250" fill="none" stroke="{CR}" stroke-opacity=".18" stroke-width="3" stroke-dasharray="3 16" stroke-linecap="round"/>{ppl}'
         f'<rect x="505" y="330" width="190" height="130" rx="10" fill="{CR}"/><rect x="530" y="358" width="110" height="12" rx="6" fill="{OR}"/><rect x="530" y="384" width="140" height="10" rx="5" fill="{TE}"/><rect x="530" y="408" width="90" height="10" rx="5" fill="{YE}"/>'
         f'<line x1="570" y1="460" x2="545" y2="540" stroke="{CR}" stroke-width="8" stroke-linecap="round"/><line x1="630" y1="460" x2="655" y2="540" stroke="{CR}" stroke-width="8" stroke-linecap="round"/>')
    return frame(b, 6)


for name, fn in [("policy", policy), ("strategy", strategy), ("audits", audits), ("evaluation", evaluation), ("research", research), ("training", training)]:
    with open(os.path.join(OUT, f"area-{name}.svg"), "w") as f:
        f.write(fn())
print("ok")
