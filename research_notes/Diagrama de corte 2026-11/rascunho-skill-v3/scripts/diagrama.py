#!/usr/bin/env python3
"""2D men's haircut geometry diagram: three views (perfil, costas, frente).

Draws a clean head base (black outline), black dashed division lines and blue dashed
projection lines. Projection lines are COMPUTED from the head outline outward, so they
always start on the contour, point away from the head and never cross the skull or ears.
A validator checks every blue line and reports violations.

Usage:
  python3 diagrama.py --geometria quadrada --saida diagrama.svg
  python3 diagrama.py --geometria redonda  --saida diagrama.svg
Pure standard library. Render to PNG with render.js (Playwright).
"""
import argparse
import math
import sys

# ---------------------------------------------------------------- spline helpers

def catmull_rom(points, closed=True, corners=(), samples=24):
    """points: list of (name, (x, y)). Returns (bezier path d, dense polyline, index of each named point)."""
    pts = [p for _, p in points]
    names = [n for n, _ in points]
    n = len(pts)
    seg_count = n if closed else n - 1
    d = [f"M{pts[0][0]:.1f},{pts[0][1]:.1f}"]
    dense, idx = [], {}
    for i in range(seg_count):
        p1, p2 = pts[i], pts[(i + 1) % n]
        p0 = pts[(i - 1) % n] if (closed or i > 0) else p1
        p3 = pts[(i + 2) % n] if (closed or i + 2 < n) else p2
        if names[i] in corners:
            p0 = p1
        if names[(i + 1) % n] in corners:
            p3 = p2
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d.append(f"C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}")
        idx[names[i]] = len(dense)
        for k in range(samples):
            t = k / samples
            mt = 1 - t
            x = mt**3 * p1[0] + 3 * mt * mt * t * c1[0] + 3 * mt * t * t * c2[0] + t**3 * p2[0]
            y = mt**3 * p1[1] + 3 * mt * mt * t * c1[1] + 3 * mt * t * t * c2[1] + t**3 * p2[1]
            dense.append((x, y))
    if not closed:
        idx[names[-1]] = len(dense)
        dense.append(pts[-1])
    if closed:
        d.append("Z")
    return " ".join(d), dense, idx


def inside(poly, x, y):
    c = False
    j = len(poly) - 1
    for i in range(len(poly)):
        xi, yi = poly[i]
        xj, yj = poly[j]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi + 1e-12) + xi:
            c = not c
        j = i
    return c


def outward_normal(poly, k):
    n = len(poly)
    a, b = poly[(k - 2) % n], poly[(k + 2) % n]
    tx, ty = b[0] - a[0], b[1] - a[1]
    L = math.hypot(tx, ty) or 1
    nx, ny = ty / L, -tx / L
    x, y = poly[k]
    if inside(poly, x + nx * 3, y + ny * 3):
        nx, ny = -nx, -ny
    return nx, ny


def walk(n, a, b):
    """indices from a to b (inclusive) going forward around a closed polyline."""
    out, k = [], a
    while True:
        out.append(k)
        if k == b:
            return out
        k = (k + 1) % n


def resample(poly, ids, step, mode="normal"):
    """pick indices along ids roughly every `step` px: horizontal spacing for vertical lines,
    vertical spacing for horizontal lines, arc length otherwise (keeps the comb even)."""
    picked, acc = [ids[0]], 0.0
    for a, b in zip(ids, ids[1:]):
        dx, dy = abs(poly[a][0] - poly[b][0]), abs(poly[a][1] - poly[b][1])
        acc += dx if mode == "up" else dy if mode == "out" else math.hypot(dx, dy)
        if acc >= step:
            picked.append(b)
            acc = 0.0
    return picked

# ---------------------------------------------------------------- envelopes (where the hair is cut)

def ray_rect(p, d, rect):
    """first exit of ray p + t*d from inside the rectangle (x0, y0, x1, y1)."""
    x0, y0, x1, y1 = rect
    ts = []
    if d[0] > 1e-9:
        ts.append((x1 - p[0]) / d[0])
    if d[0] < -1e-9:
        ts.append((x0 - p[0]) / d[0])
    if d[1] > 1e-9:
        ts.append((y1 - p[1]) / d[1])
    if d[1] < -1e-9:
        ts.append((y0 - p[1]) / d[1])
    t = min(t for t in ts if t > 0)
    return (p[0] + d[0] * t, p[1] + d[1] * t)

# ---------------------------------------------------------------- the three bases

def mirror(right, cx=300):
    """right half (top -> bottom) to full closed outline, clockwise from the vertex."""
    left = [(n.replace("_r", "_l"), (2 * cx - x, y)) for n, (x, y) in reversed(right[1:])]
    return right + left


PROFILE = [
    ("vertex", (330, 150)), ("crown_a", (384, 164)), ("crown", (424, 198)), ("occ_up", (444, 248)),
    ("occiput", (447, 300)), ("occ_bone", (436, 352)), ("nape", (404, 404)), ("neck_b1", (398, 446)),
    ("neck_b2", (400, 540)), ("bust_b", (450, 606)), ("bust_f", (220, 606)), ("neck_f2", (262, 548)),
    ("neck_f1", (268, 488)), ("under_chin", (232, 470)), ("chin", (206, 452)), ("chin_dip", (209, 432)),
    ("lip_low", (198, 419)), ("mouth", (204, 408)), ("lip_up", (196, 397)), ("subnasal", (204, 381)),
    ("nose_base", (191, 375)), ("nose_tip", (172, 359)), ("nose_bridge", (190, 320)), ("nasion", (199, 301)),
    ("brow", (193, 285)), ("forehead", (195, 246)), ("hairline", (212, 205)), ("front_top", (256, 166)),
]
PROFILE_CORNERS = ("bust_b", "bust_f")
PROFILE_EAR = [("e1", (338, 290)), ("e2", (362, 287)), ("e3", (378, 304)), ("e4", (379, 334)),
               ("e5", (368, 366)), ("e6", (350, 380)), ("e7", (338, 368)), ("e8", (334, 330))]
PROFILE_EAR_INNER = [("i1", (346, 302)), ("i2", (364, 302)), ("i3", (369, 326)), ("i4", (358, 350)), ("i5", (349, 342))]

BACK_R = [("vertex", (300, 150)), ("top_r", (345, 155)), ("ca_r", (377, 172)), ("cb_r", (396, 203)),
          ("par_r", (404, 240)), ("se_r", (402, 281)), ("ear_lo_r", (393, 340)), ("mast_r", (381, 382)),
          ("nape_r", (364, 412)), ("neck1_r", (353, 444)), ("neck2_r", (351, 540)), ("bust_r", (404, 606))]
FRONT_R = [("vertex", (300, 150)), ("top_r", (345, 155)), ("ca_r", (377, 172)), ("cb_r", (396, 203)),
           ("par_r", (404, 240)), ("se_r", (402, 281)), ("temple_r", (400, 305)), ("cheek_r", (395, 345)),
           ("jaw_r", (385, 395)), ("jawang_r", (371, 423)), ("neckjaw_r", (353, 447)), ("neck2_r", (351, 540)),
           ("bust_r", (404, 606))]
EAR_R_FRONT = [("a", (398, 290)), ("b", (412, 286)), ("c", (421, 306)), ("d", (418, 338)),
               ("e", (408, 366)), ("f", (394, 376))]
EAR_R_BACK = [("a", (399, 291)), ("b", (414, 287)), ("c", (423, 308)), ("d", (419, 340)),
              ("e", (406, 368)), ("f", (390, 374))]


def ear_pair(right):
    left = [(n + "l", (600 - x, y)) for n, (x, y) in right]
    return right, left


# ---------------------------------------------------------------- geometry recipes per view
# mode: "up" (vertical), "out" (horizontal, away from the head), "normal" (perpendicular to the head)
# envelope: square -> rectangle; round -> constant length along the normal

def plan(view, geometria):
    if view == "perfil":   # profile directs TOP + BACK
        regions = [("hairline", "crown_a", "up"), ("crown_a", "occ_up", "normal"), ("occ_up", "nape", "out")]
        rect = (120, 92, 512, 700)
    else:                  # back and front direct SIDES + TOP
        regions = [("cb_l", "cb_r", "up"), ("cb_r", "par_r", "normal"), ("par_r", "se_r", "out"),
                   ("par_l", "cb_l", "normal"), ("se_l", "par_l", "out")]
        if view == "costas":
            regions += [("mast_r", "nape_r", "out"), ("nape_l", "mast_l", "out")]
        rect = (138, 92, 462, 700)
    if geometria == "redonda":
        regions = [(a, b, "normal") for a, b, _ in regions]
    return regions, rect


def build_view(view, geometria):
    if view == "perfil":
        outline, corners = PROFILE, PROFILE_CORNERS
        ears = [PROFILE_EAR]
    else:
        outline, corners = mirror(BACK_R if view == "costas" else FRONT_R), ("bust_r", "bust_l")
        ears = list(ear_pair(EAR_R_BACK if view == "costas" else EAR_R_FRONT))
    head_d, poly, idx = catmull_rom(outline, closed=True, corners=corners)
    ear_shapes = [catmull_rom(e, closed=(view == "perfil")) for e in ears]

    regions, rect = plan(view, geometria)
    lines = []
    for a, b, mode in regions:
        for k in resample(poly, walk(len(poly), idx[a], idx[b]), step=13, mode=mode):
            p = poly[k]
            nx, ny = outward_normal(poly, k)
            if mode == "up":
                d = (0.0, -1.0)
            elif mode == "out":
                d = (1.0 if nx > 0 else -1.0, 0.0)
            else:
                d = (nx, ny)
            if geometria == "redonda":
                e = (p[0] + d[0] * 62, p[1] + d[1] * 62)
            else:
                e = ray_rect(p, d, rect)
            lines.append((p, e))
    return head_d, poly, idx, ear_shapes, lines


# ---------------------------------------------------------------- division lines (black dashed, on the scalp)

DIVISIONS = {
    "perfil": [[(228, 212), (276, 222), (330, 228), (386, 230), (424, 236), (443, 247)],   # parietal (horseshoe)
               [(392, 231), (389, 260), (381, 288)]],                                     # behind the ear
    "costas": [[(197, 236), (242, 248), (300, 254), (358, 248), (403, 236)],               # horseshoe, back arc
               [(300, 254), (300, 300), (300, 352), (301, 408)],                           # centre back
               [(222, 246), (220, 270), (218, 296)], [(378, 246), (380, 270), (382, 296)]],  # behind the ears
    "frente": [[(258, 191), (230, 201), (205, 222)], [(342, 191), (370, 201), (395, 222)]],  # parietal from front
}

FACE_FRONT = [
    [(254, 290), (268, 284), (286, 288)], [(346, 290), (332, 284), (314, 288)],          # brows
    [(258, 306), (271, 301), (284, 306)], [(342, 306), (329, 301), (316, 306)],          # eyes
    [(296, 322), (293, 352), (288, 366)], [(284, 372), (300, 377), (316, 372)],          # nose
    [(282, 406), (300, 409), (318, 406)],                                                # mouth
    [(353, 447), (330, 456), (300, 459), (270, 456), (247, 447)],                        # chin / jaw underside
]


def open_path(pts):
    named = [(str(i), p) for i, p in enumerate(pts)]
    return catmull_rom(named, closed=False)[0]


# ---------------------------------------------------------------- validation (the main rule of the skill)

def validate(poly, ear_polys, lines):
    bad = 0
    for p, e in lines:
        L = math.dist(p, e)
        steps = max(int(L / 2), 2)
        for s in range(2, steps + 1):
            t = s / steps
            x, y = p[0] + (e[0] - p[0]) * t, p[1] + (e[1] - p[1]) * t
            if inside(poly, x, y) or any(inside(ep, x, y) for ep in ear_polys):
                bad += 1
                break
    return bad


# ---------------------------------------------------------------- SVG

STYLE = """
.base{fill:#fff;stroke:#111;stroke-width:3;stroke-linejoin:round}
.det{fill:none;stroke:#111;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.ear{fill:#fff;stroke:#111;stroke-width:2.6;stroke-linejoin:round}
.div{fill:none;stroke:#111;stroke-width:2.2;stroke-dasharray:7 6;stroke-linecap:round}
.proj{stroke:#1565d8;stroke-width:2.2;stroke-dasharray:6 5;stroke-linecap:round}
"""


def render(geometria):
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="660" viewBox="0 0 1800 660">',
           f"<style>{STYLE}</style>", '<rect width="1800" height="660" fill="#fff"/>']
    report = []
    for i, view in enumerate(["perfil", "costas", "frente"]):
        head_d, poly, idx, ears, lines = build_view(view, geometria)
        ear_polys = [e[1] for e in ears] if view == "perfil" else []
        if view != "perfil":   # front/back ears: close against the head for the check
            ear_polys = [e[1] + [e[1][0]] for e in ears]
        bad = validate(poly, ear_polys, lines)
        report.append(f"{view}: {len(lines)} linhas azuis, {bad} violacoes")
        g = [f'<g transform="translate({i * 600},0)">']
        if view != "perfil":
            for e in ears:
                g.append(f'<path class="ear" d="{e[0]}"/>')
        g.append(f'<path class="base" d="{head_d}"/>')
        for dv in DIVISIONS[view]:
            g.append(f'<path class="div" d="{open_path(dv)}"/>')
        if view == "frente":
            for f in FACE_FRONT:
                g.append(f'<path class="det" d="{open_path(f)}"/>')
        if view == "perfil":
            g.append(f'<path class="ear" d="{ears[0][0]}"/>')
            g.append(f'<path class="det" d="{open_path([p for _, p in PROFILE_EAR_INNER])}"/>')
        for p, e in lines:
            g.append(f'<line class="proj" x1="{p[0]:.1f}" y1="{p[1]:.1f}" x2="{e[0]:.1f}" y2="{e[1]:.1f}"/>')
        g.append("</g>")
        out += g
    out.append("</svg>")
    return "\n".join(out), report


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--geometria", choices=["quadrada", "redonda"], default="quadrada")
    ap.add_argument("--saida", required=True)
    a = ap.parse_args()
    svg, report = render(a.geometria)
    open(a.saida, "w", encoding="utf-8").write(svg)
    print("\n".join(report))
    if any(not r.endswith(" 0 violacoes") for r in report):
        sys.exit(1)
