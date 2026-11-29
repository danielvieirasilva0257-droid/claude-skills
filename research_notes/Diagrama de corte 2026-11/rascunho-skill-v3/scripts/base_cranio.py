#!/usr/bin/env python3
"""Build the head base for the haircut diagram from a real 3D head scan (HUTUBS, CC BY 4.0).

Outputs base_cranio.json with, for each view (perfil, costas, frente):
  head  : closed outline (px) of the head without ears, neck completed and cut flat
  ears  : closed outlines of the visible ears
  jaw   : open polyline of the chin/jaw edge over the neck (front view)
  marks : landmark heights / points (px) used for divisions, regions and facial features
All three views share the same scale and the same vertical position (vertex at the same y).

Usage: python3 base_cranio.py --malha pp76_3DheadMesh.ply --saida base_cranio.json [--debug prefix]

Meshes: HUTUBS mirror on Hugging Face (needs huggingface.co + its CDN hosts allowed):
  curl -L -o meshes.zip https://huggingface.co/datasets/Emulated-Inc/hrtf-from-head-meshes/resolve/main/meshes.zip
  curl -L -o anthro.zip https://huggingface.co/datasets/Emulated-Inc/hrtf-from-head-meshes/resolve/main/anthro.zip
Needs numpy + opencv-python-headless (pip install opencv-python-headless).
"""
import argparse
import json
import numpy as np
import cv2
from mesh_tools import read_ply, align, face_landmarks, ear_centroids, project

EAR = {"h": 0.0608, "w": 0.0299, "rot": 16.9}   # HUTUBS R_d5, R_d6 (m) and R_theta1 (deg) of the subject
S = 1250.0           # px per metre in the final drawing (head height ~ 300 px)
SS = 4               # supersampling for the masks
VERTEX_Y = 140       # y of the top of the head in every panel
PANEL_W = 600


def face_normals(v, f):
    t = v[f]
    n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
    n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12
    c = t.mean(1)
    if (n * (c - v.mean(0))).sum() < 0:
        n = -n
    return n, c


def split_ears(v, f, c, margin=0.003):
    """Return boolean masks of faces belonging to the right ear and the left ear."""
    out = []
    for side in (-1, 1):
        R, L = ear_centroids(v)
        e = R if side < 0 else L
        box = (np.abs(c[:, 0] - e[0]) < 0.045) & (np.abs(c[:, 2] - e[2]) < 0.05) & (np.sign(c[:, 1]) == side)
        # head side half-width just above and below the ear, interpolated across the ear height
        near = (np.abs(v[:, 0] - e[0]) < 0.03) & (np.sign(v[:, 1]) == side)
        up = v[near & (v[:, 2] > e[2] + 0.045) & (v[:, 2] < e[2] + 0.055)]
        dn = v[near & (v[:, 2] < e[2] - 0.045) & (v[:, 2] > e[2] - 0.055)]
        tu, td = np.abs(up[:, 1]).max(), np.abs(dn[:, 1]).max()
        zu, zd = e[2] + 0.05, e[2] - 0.05
        T = td + (tu - td) * (c[:, 2] - zd) / (zu - zd)
        out.append(box & (np.abs(c[:, 1]) > T + margin))
    return out


def mask_of(v, f, sel, view, frame):
    u, w, _ = project(v, view)
    ox, oy = frame
    pts = np.stack([(u * S + ox) * SS, (oy - w * S) * SS], 1)
    H, W = 700 * SS, PANEL_W * SS
    m = np.zeros((H, W), np.uint8)
    tri = np.round(pts[f[sel]] * 4).astype(np.int32)
    for t in tri:
        cv2.fillConvexPoly(m, t, 255, shift=2)
    return m


def contour(m, eps=0.5, smooth=3):
    """Largest outer contour of a mask, smoothed and simplified, in final px."""
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    c = max(cs, key=cv2.contourArea)[:, 0, :].astype(float) / SS
    if smooth:
        k = np.ones(2 * smooth + 1) / (2 * smooth + 1)
        c = np.stack([np.convolve(np.r_[c[-smooth:, i], c[:, i], c[:smooth, i]], k, "valid") for i in range(2)], 1)
    c = cv2.approxPolyDP(c.astype(np.float32).reshape(-1, 1, 2), eps, True)[:, 0, :]
    return [[round(float(x), 1), round(float(y), 1)] for x, y in c]


def dense_contour(m):
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    return max(cs, key=cv2.contourArea)[:, 0, :].astype(float) / SS


def simplify(c, eps=0.5, smooth=3, closed=True):
    if smooth:
        k = np.ones(2 * smooth + 1) / (2 * smooth + 1)
        if closed:
            c = np.stack([np.convolve(np.r_[c[-smooth:, i], c[:, i], c[:smooth, i]], k, "valid") for i in range(2)], 1)
        else:
            c = np.stack([np.r_[c[:smooth, i], np.convolve(c[:, i], k, "valid"), c[-smooth:, i]] for i in range(2)], 1)
    c = cv2.approxPolyDP(c.astype(np.float32).reshape(-1, 1, 2), eps, closed)[:, 0, :]
    return [[round(float(x), 1), round(float(y), 1)] for x, y in c]


def hermite(p0, t0, p1, t1, n=24):
    s = np.linspace(0, 1, n)[:, None]
    h00, h10, h01, h11 = 2*s**3 - 3*s**2 + 1, s**3 - 2*s**2 + s, -2*s**3 + 3*s**2, s**3 - s**2
    return h00 * p0 + h10 * t0 + h01 * p1 + h11 * t1


def remove_ears_2d(m, ya, yb):
    """Front/back views: cut the ear bumps out of the outline (smooth head side under the ear)
    and return (head outline, [ear outlines]) where each ear is closed against that head side."""
    c = dense_contour(m)
    cx = PANEL_W / 2
    head = c.copy()
    keep = np.ones(len(c), bool)
    ears, patches = [], []
    for side in (-1, 1):
        run = np.where((c[:, 1] > ya) & (c[:, 1] < yb) & (np.sign(c[:, 0] - cx) == side))[0]
        # the run is contiguous along the contour (maybe wrapping); order it
        run = np.sort(run)
        gaps = np.where(np.diff(run) > 1)[0]
        if len(gaps):
            run = np.r_[run[gaps[0] + 1:], run[:gaps[0] + 1]]
        a, b = run[0] - 1, (run[-1] + 1) % len(c)
        pa, pb = c[a], c[b]
        ta = (c[a] - c[a - 6]) / 6 * len(run) * 0.9
        tb = (c[(b + 6) % len(c)] - c[b]) / 6 * len(run) * 0.9
        side_curve = hermite(pa, ta, pb, tb, n=max(len(run) // 3, 12))
        ear = np.vstack([c[run], side_curve[::-1]])
        ears.append(simplify(ear, eps=0.4, smooth=2))
        keep[run] = False
        patches.append((run[0], side_curve))
    out = []
    starts = {r0: sc for r0, sc in patches}
    for i in range(len(c)):
        if i in starts:
            out.extend(starts[i].tolist())
        if keep[i]:
            out.append(c[i].tolist())
    return simplify(np.array(out)), ears


def jaw_line(v, f, sel, view, frame, marks):
    """Chin/jaw edge over the neck in the front view: where depth jumps by more than 12 mm."""
    u, w, dep = project(v, view)
    ox, oy = frame
    k = 2
    pts = np.stack([(u * S + ox) * k, (oy - w * S) * k], 1)
    H, W = 700 * k, PANEL_W * k
    D = np.full((H, W), -1.0, np.float32)
    ff = f[sel]
    td = dep[ff].mean(1)
    for i in np.argsort(td):
        cv2.fillConvexPoly(D, np.round(pts[ff[i]] * 4).astype(np.int32), float(td[i]), shift=2)
    y0 = int((marks["subnasale_z"] + 0.45 * (marks["chin_z"] - marks["subnasale_z"])) * k)
    y1 = int((marks["neck_cut_y"] + 4) * k)
    line = []
    for x in range(W):
        col = D[y0:y1, x]
        d = col[:-2] - col[2:]
        hit = np.where((d > 0.008) & (col[2:] > -1) & (col[:-2] > -1))[0]
        if len(hit):
            line.append((x / k, (y0 + hit[-1] + 1) / k))
    self_D = D
    if not line:
        return []
    line = np.array(line)
    # keep the longest run of neighbouring columns
    # keep columns between the neck lines, drop outliers with a running median, join into one line
    cx, nh = PANEL_W / 2, marks.get("neck_half_px", 75)
    line = line[np.abs(line[:, 0] - cx) < nh + 4]
    med = np.array([np.median(line[max(0, i - 6):i + 7, 1]) for i in range(len(line))])
    line = line[np.abs(line[:, 1] - med) < 3]
    left = line[line[:, 0] <= cx]
    if len(left) < len(line[line[:, 0] > cx]):
        left = line[line[:, 0] > cx]; left = np.c_[2 * cx - left[:, 0], left[:, 1]]
    left = left[np.argsort(left[:, 0])]
    both = np.vstack([left, np.c_[2 * cx - left[::-1, 0], left[::-1, 1]]])
    return simplify(both, eps=0.6, smooth=3, closed=False)


def smooth_sides(m, ya, yb):
    """Replace the outline between rows ya..yb (ear zone) on both sides by a smooth Hermite curve."""
    cx = m.shape[1] // 2
    a, b = int(ya * SS), int(yb * SS)
    def ext(y):
        r = np.where(m[y] > 0)[0]
        return r.min(), r.max()
    for side in (0, 1):
        xa, xb = ext(a)[side], ext(b)[side]
        sa = (ext(a)[side] - ext(a - 12)[side]) / 12.0
        sb = (ext(b + 12)[side] - ext(b)[side]) / 12.0
        n = b - a
        for i, y in enumerate(range(a, b + 1)):
            s = i / n
            h00, h10, h01, h11 = 2*s**3 - 3*s**2 + 1, s**3 - 2*s**2 + s, -2*s**3 + 3*s**2, s**3 - s**2
            x = int(round(h00 * xa + h10 * sa * n + h01 * xb + h11 * sb * n))
            if side == 0:
                m[y, :x] = 0; m[y, x:cx] = 255
            else:
                m[y, x + 1:] = 0; m[y, cx:x + 1] = 255


def ear_outline(em):
    """Solid ear silhouette: close small gaps, fill holes, keep the biggest piece."""
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (29, 29))
    em = cv2.morphologyEx(em, cv2.MORPH_CLOSE, k)
    ff = em.copy(); h, w = em.shape
    cv2.floodFill(ff, np.zeros((h + 2, w + 2), np.uint8), (0, 0), 255)
    em = em | cv2.bitwise_not(ff)
    return contour(em, eps=0.4, smooth=3)


def symmetrize(m):
    """Average the left and right half-widths of every row around the panel centre."""
    cx = m.shape[1] / 2
    for y in range(m.shape[0]):
        r = np.where(m[y] > 0)[0]
        if len(r):
            hw = ((cx - r.min()) + (r.max() - cx)) / 2
            m[y] = 0
            m[y, int(round(cx - hw)):int(round(cx + hw)) + 1] = 255


# clean ear glyph in a unit box (x: 0 = front/face side, 1 = back; y: 0 = top, 1 = bottom)
EAR_OUT = [(0.20, 0.10), (0.45, 0.00), (0.74, 0.03), (0.93, 0.20), (0.98, 0.40), (0.90, 0.60), (0.74, 0.76),
           (0.62, 0.92), (0.46, 1.00), (0.30, 0.95), (0.22, 0.82), (0.18, 0.68), (0.06, 0.56), (0.04, 0.42),
           (0.10, 0.30)]
EAR_IN = [(0.30, 0.22), (0.52, 0.14), (0.74, 0.24), (0.78, 0.42), (0.66, 0.58), (0.48, 0.64), (0.34, 0.58)]


def ear_glyph(center, height_px, width_px, angle_deg):
    """Ear drawing sized and rotated with the measured pinna height, width and rotation (profile, facing left)."""
    a = np.radians(angle_deg)          # top of the ear leans back (to the right in the profile)
    rot = np.array([[np.cos(a), np.sin(a)], [-np.sin(a), np.cos(a)]])
    def tf(pts):
        p = (np.array(pts) - 0.5) * [width_px, height_px]
        p = p @ rot.T
        return [[round(float(x + center[0]), 1), round(float(y + center[1]), 1)] for x, y in p]
    return tf(EAR_OUT), tf(EAR_IN)


def row_extent(m, y):
    r = np.where(m[int(y * SS)] > 0)[0]
    return r.min() / SS, r.max() / SS


def build(path, debug=None):
    v, f = read_ply(path)
    v, pitch = align(v)
    n, c = face_normals(v, f)
    lm = face_landmarks(v)
    R, L = ear_centroids(v)
    earR, earL = split_ears(v, f, c)
    earR_big, earL_big = split_ears(v, f, c, margin=-0.004)    # generous: used to hide/draw ears in front/back
    earR_mid, _ = split_ears(v, f, c, margin=0.0015)           # position of the ear in the profile
    head_sel = ~(earR | earL)
    z_top = v[:, 2].max()
    oy = VERTEX_Y + z_top * S                       # same vertical frame for every view
    sub_z = lm["subnasale"][1]
    # chin = lowest point of the face in front of the neck
    face_strip = v[(np.abs(v[:, 1]) < 0.01) & (v[:, 0] > lm["subnasale"][0] - 0.03)]
    chin_z = face_strip[:, 2].min()
    marks_world = {
        "vertex_z": z_top, "nasion_z": lm["nasion"][1], "tip_z": lm["tip"][1], "subnasale_z": sub_z,
        "chin_z": chin_z, "ear_top_z": float(v[f[earR]][:, :, 2].max()),
        "ear_bottom_z": float(v[f[earR]][:, :, 2].min()),
    }
    # widest point of the cranium above the ears (parietal) and back-most point (occipital)
    cran = v[v[:, 2] > marks_world["ear_top_z"]]
    zb = np.round(cran[:, 2], 3)
    widths = {z: np.abs(cran[zb == z][:, 1]).max() for z in np.unique(zb)}
    marks_world["parietal_z"] = float(max(widths, key=widths.get))
    back = v[(np.abs(v[:, 1]) < 0.01) & (v[:, 2] > chin_z) & (v[:, 0] < 0)]
    marks_world["occiput_z"] = float(back[np.argmin(back[:, 0]), 2])
    marks_world["occiput_x"] = float(back[:, 0].min())
    marks_world["front_x"] = float(v[:, 0].max())
    marks_world["half_width"] = float(max(widths.values()))

    marks_world["brow_z"] = marks_world["nasion_z"] + 0.012
    marks_world["hairline_z"] = marks_world["brow_z"] + 0.5 * (z_top - marks_world["brow_z"])   # Loomis
    marks_world["nape_z"] = marks_world["ear_bottom_z"] - 0.025                                  # nape hairline
    # eyes: deepest points of the face (sockets) around the nasion height, one per side
    reg = v[(v[:, 2] > marks_world["nasion_z"] - 0.025) & (v[:, 2] < marks_world["nasion_z"] + 0.005) &
            (np.abs(v[:, 1]) > 0.018) & (np.abs(v[:, 1]) < 0.05) & (v[:, 0] > lm["nasion"][0] - 0.04)]
    eyes = []
    for side in (-1, 1):
        s = reg[np.sign(reg[:, 1]) == side]
        # socket = front-most surface is the most recessed: pick the bin with the smallest max-x
        best = None
        for yy in np.arange(0.02, 0.048, 0.002):
            for zz in np.arange(marks_world["nasion_z"] - 0.024, marks_world["nasion_z"] + 0.004, 0.002):
                b = s[(np.abs(np.abs(s[:, 1]) - yy) < 0.0015) & (np.abs(s[:, 2] - zz) < 0.0015)]
                if len(b) and (best is None or b[:, 0].max() < best[0]):
                    best = (b[:, 0].max(), side * yy, zz)
        eyes.append(best)
    marks_world["eye_z"] = float(np.mean([e[2] for e in eyes]))
    eye_half = 0.0315          # half of the mean adult male interpupillary distance (63 mm)

    def Y(z):
        return round(float(oy - z * S), 1)

    # flat cap that closes the scanned neck: the plane of the lowest faces (the chin underside is not planar)
    # seed: faces facing down AND backwards below the chin (the chin underside faces down-forward)
    seed = (n[:, 2] < -0.55) & (n[:, 0] < -0.25) & (c[:, 2] < chin_z - 0.005)
    A = np.c_[c[seed, 0], c[seed, 1], np.ones(seed.sum())]
    coef, *_ = np.linalg.lstsq(A, c[seed, 2], rcond=None)        # z = a x + b y + d
    n_cap = np.array([coef[0], coef[1], -1.0]); n_cap /= np.linalg.norm(n_cap)
    dist = (c[:, 2] - (coef[0] * c[:, 0] + coef[1] * c[:, 1] + coef[2])) * abs(n_cap[2])
    cap = (np.abs(dist) < 0.005) & (n @ n_cap > 0.8)
    cap_top_z = v[f[cap]][:, :, 2].max()                    # the neck is complete above this height
    views = {}
    for view in ("perfil", "costas", "frente"):
        u, w, dep = project(v, view)
        hu = u[np.isin(np.arange(len(v)), f[~cap & ~earR & ~earL].ravel())]
        ox = PANEL_W / 2 - (hu.min() + hu.max()) / 2 * S
        frame = (ox, oy)
        X = lambda uu: ox + uu * S
        # ---- neck: complete above the cap; cut there and extend straight down to a common bottom
        bottom = Y(chin_z) + 95
        r = Y(cap_top_z) - 1
        m = mask_of(v, f, ~cap & ~earR & ~earL, view, frame)
        x0, x1 = row_extent(m, r)
        m[int(r * SS):, :] = 0
        flare = (3, 8) if view == "perfil" else (6, 6)
        poly = [(x0, r - 1), (x1, r - 1), (x1 + flare[1], bottom), (x0 - flare[0], bottom)]
        cv2.fillConvexPoly(m, np.round(np.array(poly) * SS).astype(np.int32), 255)
        neck_cut = r
        if view != "perfil":
            zt = max(v[f[earR_big]][:, :, 2].max(), v[f[earL_big]][:, :, 2].max())
            zb = min(v[f[earR_big]][:, :, 2].min(), v[f[earL_big]][:, :, 2].min())
            smooth_sides(m, Y(zt) - 6, Y(zb) + 4)
        if view != "perfil":
            symmetrize(m)                                   # training template: left = right
        marks = {k: Y(val) for k, val in marks_world.items() if k.endswith("_z")}
        marks.update({"neck_cut_y": round(float(neck_cut), 1), "bottom_y": round(float(bottom), 1)})
        head = contour(m)
        if view == "perfil":
            em = mask_of(v, f, earR_mid, view, frame)
            ys, xs = np.where(em > 0)
            ctr = ((xs.min() + xs.max()) / 2 / SS, (ys.min() + ys.max()) / 2 / SS)
            outer, inner = ear_glyph(ctr, EAR["h"] * S, EAR["w"] * S, EAR["rot"])
            ears = [outer]
            marks.update({"front_x": round(float(ox - marks_world["front_x"] * S), 1),
                          "occiput_x": round(float(ox - marks_world["occiput_x"] * S), 1),
                          "ear_x": round(float(ox - R[0] * S), 1)})
            jaw = []
        else:
            em = [mask_of(v, f, sel, view, frame) for sel in (earR_big, earL_big)]
            big = max(em, key=lambda e: (e > 0).sum())
            # keep only the visible part of the ear (outside the head), overlapping the head by 3 px
            inner = cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (4 * SS, 4 * SS)))
            vis = [cv2.bitwise_and(e, cv2.bitwise_not(inner)) for e in (big, np.ascontiguousarray(big[:, ::-1]))]
            ko = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3 * SS, 3 * SS))
            ears = [ear_outline(cv2.morphologyEx(e, cv2.MORPH_OPEN, ko)) for e in vis]   # drop thin slivers
            marks.update({"center_x": PANEL_W / 2, "neck_half_px": round(float((x1 - x0) / 2), 1),
                          "eye_half_px": round(eye_half * S, 1)})
            jaw = []
            if view == "frente":
                jaw = jaw_line(v, f, ~cap & ~earR_big & ~earL_big, view, frame, marks)
        if debug:
            cv2.imwrite(f"{debug}_{view}.png", cv2.resize(m, (PANEL_W, 700)))
        views[view] = {"head": head, "ears": ears, "jaw": jaw, "marks": marks}
        if view == "perfil":
            views[view]["ear_inner"] = inner
    meta = {"fonte": "HUTUBS HRTF database, TU Berlin (Brinkmann et al., 2019), CC BY 4.0, malha " + path.split("/")[-1],
            "pitch_aplicado_graus": float(pitch), "px_por_metro": S}
    return {"meta": meta, "views": views}


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--malha", required=True)
    ap.add_argument("--saida", required=True)
    ap.add_argument("--debug")
    ap.add_argument("--orelha", nargs=3, type=float, metavar=("ALTURA_CM", "LARGURA_CM", "ROTACAO_GRAUS"),
                    help="medidas da orelha (HUTUBS R_d5, R_d6, R_theta1); padrao: as do pp76")
    a = ap.parse_args()
    if a.orelha:
        EAR.update(h=a.orelha[0] / 100, w=a.orelha[1] / 100, rot=a.orelha[2])
    data = build(a.malha, a.debug)
    json.dump(data, open(a.saida, "w"), indent=1)
    for k, vw in data["views"].items():
        print(k, len(vw["head"]), "pontos no contorno,", len(vw["ears"]), "orelha(s)")
