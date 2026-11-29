#!/usr/bin/env python3
"""2D men's haircut geometry diagram: three views (perfil, costas, frente) on a REAL head base.

The head base (outlines, ears, jaw line and landmark heights) comes from base_cranio.json, extracted
from a 3D scan of a real adult male head (HUTUBS database, TU Berlin, CC BY 4.0) by base_cranio.py.
The three views share the same scale and the same landmark heights.

Draws black dashed division lines and blue dashed projection lines. Projection lines are COMPUTED
from the head outline outward, so they always start on the contour, point away from the head and
never cross the skull or the ears. A validator checks every blue line and reports violations.

Usage:
  python3 diagrama.py --base base_cranio.json --geometria quadrada --saida diagrama.svg
  python3 diagrama.py --base base_cranio.json --geometria redonda  --saida diagrama.svg
Pure standard library. Render to PNG with render.js (Playwright).
"""
import argparse
import json
import math
import os
import sys

PANEL_W, PANEL_H = 600, 600
STEP = 13          # px between blue lines
MARGIN = 58        # px from the head to the cut line (square) / length of the round lines
ANG_UP, ANG_OUT = 45, 60   # normal angle from vertical: < ANG_UP -> up, >= ANG_OUT -> out, between -> corner

# ---------------------------------------------------------------- geometry helpers


def catmull(pts, closed=True, samples=6):
    """Smooth path (SVG d) and dense polyline through the points."""
    n = len(pts)
    seg = n if closed else n - 1
    d = [f"M{pts[0][0]:.1f},{pts[0][1]:.1f}"]
    dense = []
    for i in range(seg):
        p1, p2 = pts[i], pts[(i + 1) % n]
        p0 = pts[(i - 1) % n] if (closed or i > 0) else p1
        p3 = pts[(i + 2) % n] if (closed or i + 2 < n) else p2
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d.append(f"C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}")
        for k in range(samples):
            t = k / samples
            mt = 1 - t
            dense.append((mt**3 * p1[0] + 3 * mt * mt * t * c1[0] + 3 * mt * t * t * c2[0] + t**3 * p2[0],
                          mt**3 * p1[1] + 3 * mt * mt * t * c1[1] + 3 * mt * t * t * c2[1] + t**3 * p2[1]))
    if not closed:
        dense.append(tuple(pts[-1]))
    else:
        d.append("Z")
    return " ".join(d), dense


def polyline(pts, closed=True, step=1.5):
    """SVG d of the dense outline (already smooth) and a resampled copy every `step` px."""
    d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + (" Z" if closed else "")
    dense = []
    seq = pts + pts[:1] if closed else pts
    for (x1, y1), (x2, y2) in zip(seq, seq[1:]):
        n = max(int(math.dist((x1, y1), (x2, y2)) / step), 1)
        dense += [(x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n) for i in range(n)]
    return d, dense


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


def outward_normal(poly, k, w=4):
    n = len(poly)
    a, b = poly[(k - w) % n], poly[(k + w) % n]
    tx, ty = b[0] - a[0], b[1] - a[1]
    L = math.hypot(tx, ty) or 1
    nx, ny = ty / L, -tx / L
    x, y = poly[k]
    if inside(poly, x + nx * 2, y + ny * 2):
        nx, ny = -nx, -ny
    return nx, ny


def ray_rect(p, d, rect):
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


def x_on_contour(poly, y, side, cx):
    """x of the outline at height y on one side (side=-1 left/front, +1 right/back)."""
    best = None
    for (x1, y1), (x2, y2) in zip(poly, poly[1:] + poly[:1]):
        if (y1 - y) * (y2 - y) <= 0 and y1 != y2:
            x = x1 + (x2 - x1) * (y - y1) / (y2 - y1)
            if (x - cx) * side > 0 and (best is None or abs(x - cx) > abs(best - cx)):
                best = x
    return best

# ---------------------------------------------------------------- projection lines


def hair_zone(view, poly, mk):
    """Indices of the outline that carry hair and are projected in this view (see the skill, item 5)."""
    cx = mk.get("center_x", mk.get("ear_x"))
    zone = []
    for k, (x, y) in enumerate(poly):
        if view == "perfil":       # profile: top + back
            front = x < mk["ear_x"]
            ok = (y <= mk["hairline_z"]) if front else (y <= mk["nape_z"])
        elif view == "frente":     # front: sides above the ears + top
            ok = y <= mk["ear_top_z"] - 4
        else:                      # back: sides above the ears + top, and the nape below the ears
            ok = y <= mk["ear_top_z"] - 4 or (mk["ear_bottom_z"] + 6 <= y <= mk["nape_z"])
        if ok:
            zone.append(k)
    return zone


def mode_for(view, p, nrm, mk, geometria):
    if geometria == "redonda":
        return "normal"
    ang = math.degrees(math.atan2(abs(nrm[0]), -nrm[1]))     # 0 = up, 90 = horizontal
    if view == "perfil" and p[0] < mk["vertex_x"]:
        return "up"                                         # top, face side: lifted straight up
    if ang < ANG_UP:
        return "up"
    if ang < ANG_OUT:
        return "normal"
    return "out"


def projections(view, poly, mk, geometria):
    zone = set(hair_zone(view, poly, mk))
    xs = [p[0] for p in poly]
    if view == "perfil":
        rect = (-1e4, mk["vertex_z"] - MARGIN, max(xs) + MARGIN, 1e4)
    else:
        hw = max(abs(x - mk["center_x"]) for x in xs)
        rect = (mk["center_x"] - hw - MARGIN, mk["vertex_z"] - MARGIN, mk["center_x"] + hw + MARGIN, 1e4)
    lines, acc, prev = [], STEP, None
    n = len(poly)
    start = next(k for k in range(n) if k not in zone)        # begin outside the hair zone (no wrap-around)
    for k in [(start + i) % n for i in range(n)]:
        if k not in zone:
            prev = None
            acc = STEP
            continue
        p = poly[k]
        nrm = outward_normal(poly, k)
        mode = mode_for(view, p, nrm, mk, geometria)
        if prev is not None:
            dx, dy = abs(p[0] - prev[0]), abs(p[1] - prev[1])
            acc += dx if mode == "up" else dy if mode == "out" else math.hypot(dx, dy)
        prev = p
        if acc < STEP:
            continue
        acc = 0.0
        d = (0.0, -1.0) if mode == "up" else ((1.0 if nrm[0] > 0 else -1.0), 0.0) if mode == "out" else nrm
        e = (p[0] + d[0] * MARGIN, p[1] + d[1] * MARGIN) if geometria == "redonda" else ray_rect(p, d, rect)
        lines.append((p, e))
    return lines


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

# ---------------------------------------------------------------- divisions and face details


def divisions(view, poly, mk, ears):
    cx = mk.get("center_x", 300)
    y_par = mk["parietal_z"] - 8
    out = []
    if view == "perfil":
        xf = x_on_contour(poly, mk["hairline_z"] + 6, -1, mk["ear_x"])
        xb = x_on_contour(poly, y_par + 10, 1, mk["ear_x"])
        A, B = (xf + 16, mk["hairline_z"] + 10), (xb - 1, y_par + 10)
        out.append([A, (A[0] + 0.3 * (B[0] - A[0]), y_par + 2), (A[0] + 0.62 * (B[0] - A[0]), y_par),
                    (A[0] + 0.88 * (B[0] - A[0]), y_par + 3), B])                       # parietal (horseshoe)
        ear = ears[0]
        ex = max(p[0] for p in ear)
        ey = min(p[1] for p in ear)
        out.append([(ex + 14, y_par + 1), (ex + 12, (y_par + ey) / 2 + 4), (ex + 2, ey + 10)])  # behind the ear
    elif view == "costas":
        xl, xr = x_on_contour(poly, y_par, -1, cx), x_on_contour(poly, y_par, 1, cx)
        dip = 16
        out.append([(xl + 1, y_par), (cx - 0.55 * (cx - xl), y_par + dip * 0.7), (cx, y_par + dip),
                    (cx + 0.55 * (xr - cx), y_par + dip * 0.7), (xr - 1, y_par)])           # horseshoe, back arc
        out.append([(cx, y_par + dip), (cx, (y_par + mk["nape_z"]) / 2), (cx, mk["nape_z"])])  # centre back
        for s in (-1, 1):
            xe = x_on_contour(poly, mk["ear_top_z"] - 6, s, cx) - s * 16
            out.append([(xe + s * 4, y_par + dip * 0.35), (xe + s * 2, (y_par + mk["ear_top_z"]) / 2),
                        (xe, mk["ear_top_z"] - 4)])                                          # behind the ears
    else:
        for s in (-1, 1):
            x0 = cx + s * mk["eye_half_px"] * 1.2
            xc = x_on_contour(poly, y_par, s, cx)
            out.append([(x0, mk["hairline_z"] + 4), (x0 + s * 0.5 * abs(xc - x0), mk["hairline_z"] + 12),
                        (xc - s * 1, y_par)])                                                # parietal from the front
    return out


def face_front(mk):
    cx, ey, eh = mk["center_x"], mk["eye_z"], mk["eye_half_px"]
    by, ty, sy = mk["brow_z"], mk["tip_z"], mk["subnasale_z"]
    my = sy + 0.33 * (mk["chin_z"] - sy)
    f = []
    for s in (-1, 1):
        ex = cx + s * eh
        f.append([(ex - s * 21, by + 4), (ex - s * 4, by - 2), (ex + s * 22, by + 2)])       # brow
        f.append([(ex - s * 17, ey + 1), (ex, ey - 5), (ex + s * 17, ey + 1)])               # upper lid
        f.append([(ex - s * 13, ey + 3), (ex, ey + 5), (ex + s * 13, ey + 3)])               # lower lid
        f.append([(cx + s * 21, sy - 9), (cx + s * 16, sy - 1), (cx + s * 7, sy)])           # nose wing
    f.append([(cx - 7, sy), (cx, sy + 2), (cx + 7, sy)])                                     # nose base
    f.append([(cx - 31, my), (cx - 12, my + 1.5), (cx, my + 2), (cx + 12, my + 1.5), (cx + 31, my)])  # mouth
    return f

# ---------------------------------------------------------------- SVG

STYLE = """
.base{fill:#fff;stroke:#111;stroke-width:3;stroke-linejoin:round}
.det{fill:none;stroke:#111;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.ear{fill:#fff;stroke:#111;stroke-width:2.4;stroke-linejoin:round}
.div{fill:none;stroke:#111;stroke-width:2.2;stroke-dasharray:7 6;stroke-linecap:round}
.proj{stroke:#1565d8;stroke-width:2.2;stroke-dasharray:6 5;stroke-linecap:round}
"""


def render(base, geometria):
    W = PANEL_W * 3
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{PANEL_H}" viewBox="0 0 {W} {PANEL_H}">',
           f"<style>{STYLE}</style>", f'<rect width="{W}" height="{PANEL_H}" fill="#fff"/>']
    report = []
    for i, view in enumerate(["perfil", "costas", "frente"]):
        b = base["views"][view]
        mk = dict(b["marks"])
        head_d, poly = polyline(b["head"])
        top = min(poly, key=lambda p: p[1])
        mk["vertex_x"] = top[0]
        ears = [polyline(e) if view != "perfil" else catmull(e) for e in b["ears"]]
        lines = projections(view, poly, mk, geometria)
        ear_polys = [] if view == "perfil" else [e[1] for e in ears]
        bad = validate(poly, ear_polys, lines)
        report.append(f"{view}: {len(lines)} linhas azuis, {bad} violacoes")
        g = [f'<g transform="translate({i * PANEL_W},0)">']
        if view != "perfil":
            g += [f'<path class="ear" d="{e[0]}"/>' for e in ears]       # ears behind the head outline
        g.append(f'<path class="base" d="{head_d}"/>')
        for dv in divisions(view, poly, mk, b["ears"]):
            g.append(f'<path class="div" d="{catmull(dv, closed=False)[0]}"/>')
        if view == "perfil":
            g.append(f'<path class="ear" d="{ears[0][0]}"/>')
            g.append(f'<path class="det" d="{catmull(b["ear_inner"], closed=False)[0]}"/>')
        if view == "frente":
            if b["jaw"]:
                g.append(f'<path class="det" d="{catmull(b["jaw"], closed=False)[0]}"/>')
            for fl in face_front(mk):
                g.append(f'<path class="det" d="{catmull(fl, closed=False)[0]}"/>')
        for p, e in lines:
            g.append(f'<line class="proj" x1="{p[0]:.1f}" y1="{p[1]:.1f}" x2="{e[0]:.1f}" y2="{e[1]:.1f}"/>')
        g.append("</g>")
        out += g
    out.append("</svg>")
    return "\n".join(out), report


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default=os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "base_cranio.json"))
    ap.add_argument("--geometria", choices=["quadrada", "redonda"], default="quadrada")
    ap.add_argument("--saida", required=True)
    a = ap.parse_args()
    svg, report = render(json.load(open(a.base)), a.geometria)
    open(a.saida, "w", encoding="utf-8").write(svg)
    print("\n".join(report))
    if any(not r.endswith(" 0 violacoes") for r in report):
        sys.exit(1)
