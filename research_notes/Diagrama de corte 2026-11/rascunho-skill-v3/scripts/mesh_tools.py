"""Helpers to read HUTUBS binary PLY head meshes and render orthographic views (numpy + OpenCV)."""
import numpy as np
import cv2


def read_ply(path):
    with open(path, "rb") as f:
        header = b""
        while not header.endswith(b"end_header\n"):
            header += f.readline()
        h = header.decode("ascii", "replace").split("\n")
        nv = int([l for l in h if l.startswith("element vertex")][0].split()[-1])
        nf = int([l for l in h if l.startswith("element face")][0].split()[-1])
        if "format ascii" in h[0] + h[1]:
            nprop = sum(1 for l in h if l.startswith("property") and "list" not in l)
            data = f.read().split(b"\n")
            v = np.array([r.split()[:3] for r in data[:nv]], dtype=float)
            fl = np.array([r.split()[:4] for r in data[nv:nv + nf]], dtype=np.int64)
            assert (fl[:, 0] == 3).all()
            return v, fl[:, 1:]
        props = [l.split()[-1] for l in h if l.startswith("property float")]
        v = np.frombuffer(f.read(nv * 4 * len(props)), dtype="<f4").reshape(nv, len(props))[:, :3].astype(float)
        rest = f.read()
    # faces: uchar count (always 3 here) + 3 int32
    rec = np.dtype([("n", "u1"), ("i", "<i4", (3,))])
    fa = np.frombuffer(rest[: nf * rec.itemsize], dtype=rec)
    assert (fa["n"] == 3).all()
    return v, fa["i"].astype(np.int64)


def rotate(v, pitch=0.0, yaw=0.0, roll=0.0):
    """pitch: around the left-right axis (y), + tips the face down; yaw: around z; roll: around x. Degrees."""
    a, b, c = np.radians([pitch, yaw, roll])
    Ry = np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]])
    Rz = np.array([[np.cos(b), -np.sin(b), 0], [np.sin(b), np.cos(b), 0], [0, 0, 1]])
    Rx = np.array([[1, 0, 0], [0, np.cos(c), -np.sin(c)], [0, np.sin(c), np.cos(c)]])
    return v @ (Rz @ Ry @ Rx).T


def project(v, view):
    """Orthographic projection. Mesh axes (HUTUBS): x = front, y = left, z = up (checked visually).
    Returns (u, w, depth) with u to the right of the image, w up, depth toward the viewer."""
    x, y, z = v[:, 0], v[:, 1], v[:, 2]
    if view == "perfil":   # looking at the subject's right side, face to the left of the image
        return -x, z, -y
    if view == "frente":   # looking at the face
        return -y, z, x
    if view == "costas":   # looking at the back of the head
        return y, z, -x
    raise ValueError(view)


def shaded(v, f, view, scale=1400, pad=40):
    """Simple flat-shaded render (painter's algorithm) for visual inspection."""
    u, w, dep = project(v, view)
    P = np.stack([u, w, dep], 1)
    tri = P[f]
    n = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0])
    n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12
    if (n * (tri.mean(1) - P.mean(0))).sum() < 0:   # make normals point outward
        n = -n
    light = np.array([0.3, 0.4, 0.86]); light /= np.linalg.norm(light)
    shade = np.clip(n @ light, 0, 1)
    vis = n[:, 2] > 0
    order = np.argsort(tri[:, :, 2].mean(1))
    umin, umax, wmin, wmax = u.min(), u.max(), w.min(), w.max()
    W = int((umax - umin) * scale) + 2 * pad
    H = int((wmax - wmin) * scale) + 2 * pad
    img = np.full((H, W), 255, np.uint8)
    px = np.stack([(tri[:, :, 0] - umin) * scale + pad, (wmax - tri[:, :, 1]) * scale + pad], 2)
    for t in order:
        if vis[t]:
            cv2.fillConvexPoly(img, np.round(px[t] * 4).astype(np.int32), int(60 + 180 * shade[t]), lineType=cv2.LINE_AA, shift=2)
    return img


def silhouette(v, f, view, scale, origin):
    """Binary mask of the projected mesh. origin = (umin, wmax, pad) shared across views."""
    u, w, _ = project(v, view)
    umin, wmax, pad, W, H = origin
    pts = np.stack([(u - umin) * scale + pad, (wmax - w) * scale + pad], 1)
    img = np.zeros((H, W), np.uint8)
    tri = np.round(pts[f] * 4).astype(np.int32)
    for t in tri:
        cv2.fillConvexPoly(img, t, 255, shift=2)
    return img


def ear_centroids(v, band=0.015):
    y = v[:, 1]
    R = v[y < y.min() + band]
    L = v[y > y.max() - band]
    return R.mean(0), L.mean(0)


def face_landmarks(v):
    """From the mid-sagittal strip: nose tip, nasion, subnasale (in x,z)."""
    strip = v[np.abs(v[:, 1] - np.median(v[:, 1])) < 0.006]
    zs = np.arange(strip[:, 2].min(), strip[:, 2].max(), 0.002)
    front = []
    for z in zs:
        s = strip[np.abs(strip[:, 2] - z) < 0.0015]
        front.append(s[:, 0].max() if len(s) else np.nan)
    front = np.array(front)
    k_tip = np.nanargmax(front)
    up = slice(k_tip + 5, min(k_tip + 35, len(zs)))           # 1 to 7 cm above the tip
    k_nas = up.start + np.nanargmin(front[up])
    dn = slice(max(k_tip - 15, 0), k_tip - 2)
    k_sub = dn.start + np.nanargmin(front[dn])
    return {"tip": (front[k_tip], zs[k_tip]), "nasion": (front[k_nas], zs[k_nas]), "subnasale": (front[k_sub], zs[k_sub])}


def align(v):
    """Centre the head, level the ears (yaw, roll), then set the Frankfort plane horizontal (pitch)."""
    v = v - v.mean(0)
    for _ in range(3):
        R, L = ear_centroids(v)
        yaw = np.degrees(np.arctan2(L[0] - R[0], L[1] - R[1]))
        roll = np.degrees(np.arctan2(L[2] - R[2], L[1] - R[1]))
        v = rotate(v, yaw=yaw, roll=-roll)
    best = None
    for p in np.arange(-25, 25.5, 0.5):
        w = rotate(v, pitch=p)
        R, L = ear_centroids(w)
        trag = (R + L) / 2
        lm = face_landmarks(w)
        nz, sz = lm["nasion"][1], lm["subnasale"][1]
        orb_z = nz - 0.45 * (nz - sz)
        err = abs(orb_z - trag[2])
        if best is None or err < best[0]:
            best = (err, p)
    return rotate(v, pitch=best[1]), best[1]
