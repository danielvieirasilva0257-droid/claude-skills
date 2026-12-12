// Runs inside the page (Playwright) before each print: for every paragraph with a doodle,
// underline the marked word in blue pen and draw a pen arrow from it to the doodle.
// The line never crosses letters: it runs in the gap under the word's line, then turns
// in the white gutter beside the doodle. The paragraph cannot break across pages
// (break-inside: avoid), so what is measured here is what prints.
module.exports = function drawArrows() {
  const MM = 96 / 25.4, NS = 'http://www.w3.org/2000/svg', PEN = '#2747A0';
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const jit = a => (rnd() - 0.5) * 2 * a;
  const f = n => n.toFixed(1);
  const mk = (svg, d, extra = {}) => {
    const el = document.createElementNS(NS, 'path');
    el.setAttribute('d', d); el.setAttribute('fill', 'none'); el.setAttribute('stroke', PEN);
    el.setAttribute('stroke-width', extra.w || 1.25); el.setAttribute('stroke-linecap', 'round'); el.setAttribute('stroke-linejoin', 'round');
    if (extra.dash) el.setAttribute('stroke-dasharray', extra.dash);
    if (extra.op) el.setAttribute('opacity', extra.op);
    svg.appendChild(el);
  };
  // hand-drawn straight-ish line (drawn twice, like a pen going over it)
  const handLine = (svg, x0, y0, x1, y1, o = {}) => {
    for (let k = 0; k < (o.once ? 1 : 2); k++) {
      const mx = (x0 + x1) / 2 + jit(0.6), my = (y0 + y1) / 2 + jit(0.9);
      mk(svg, `M${f(x0 + jit(0.5))} ${f(y0 + jit(0.4))} Q${f(mx)} ${f(my)} ${f(x1 + jit(0.5))} ${f(y1 + jit(0.4))}`, { ...o, op: k ? 0.55 : o.op });
    }
  };
  const arrowTo = (svg, x0, y0, c1, c2, x1, y1) => {
    mk(svg, `M${f(x0)} ${f(y0)} C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(x1)} ${f(y1)}`, { w: 1.3 });
    const a = Math.atan2(y1 - c2[1], x1 - c2[0]), l = 2.3 * MM;
    for (const s of [1, -1]) handLine(svg, x1, y1, x1 + l * Math.cos(a + Math.PI - s * 0.45), y1 + l * Math.sin(a + Math.PI - s * 0.45), { once: true, w: 1.3 });
  };
  const report = [];
  document.querySelectorAll('[data-cg]').forEach(p => {
    const w = p.querySelector('.cw'), dd = p.querySelector('.dd'), art = dd && dd.querySelector('svg');
    if (!w || !art) return;
    const pr = p.getBoundingClientRect(), rs = w.getClientRects(), wr = rs[rs.length - 1], fr = dd.getBoundingClientRect();
    // aim at the ink, not at the svg box: the drawing rarely fills its square viewBox
    const bb = art.getBBox(), m = art.getScreenCTM(), P = (x, y) => { const q = art.createSVGPoint(); q.x = x; q.y = y; return q.matrixTransform(m); };
    const a0 = P(bb.x, bb.y), a1 = P(bb.x + bb.width, bb.y + bb.height);
    const dr = { left: a0.x, top: a0.y, right: a1.x, bottom: a1.y };
    const X = x => x - pr.left, Y = y => y - pr.top;
    const lh = parseFloat(getComputedStyle(p).lineHeight) || 25;
    const side = dd.classList.contains('dd-l') ? -1 : 1;
    const yu = Y(wr.bottom) + Math.max(1.4, (lh - wr.height) * 0.42);
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'cg-ov'); svg.setAttribute('width', pr.width); svg.setAttribute('height', pr.height);
    svg.setAttribute('viewBox', `0 0 ${f(pr.width)} ${f(pr.height)}`);
    // the word: a pen underline
    handLine(svg, X(wr.left) - 1, yu, X(wr.right) + 1, yu, { w: 1.35 });
    const start = side > 0 ? X(wr.right) + 1 : X(wr.left) - 1;
    const dl = X(dr.left), drr = X(dr.right), dt = Y(dr.top), db = Y(dr.bottom), dh = db - dt, dw = drr - dl;
    const edge = side > 0 ? dl : drr;
    let kind;
    if (yu < dt - 1) {            // the word's line runs above the doodle: go along, then down into it
      kind = 'above';
      const tx = side > 0 ? dl + dw * 0.3 : drr - dw * 0.3, turn = tx - side * 5 * MM;
      if ((turn - start) * side > 2) mk(svg, `M${f(start + side * 2)} ${f(yu)} L${f(turn)} ${f(yu)}`, { dash: '0.1 3.6', w: 1.5 });
      const from = (turn - start) * side > 2 ? turn : start + side * 2;
      arrowTo(svg, from, yu, [from + side * 3 * MM, yu], [tx, yu + 1.5 * MM], tx, dt + dh * 0.06);
    } else if (yu <= db + 4 * MM) { // beside the doodle (or just under its ink): along the gap to the gutter, then into the drawing
      kind = 'beside';
      const xe = edge - side * 3.2 * MM, ty = Math.min(Math.max(yu - 0.6 * MM, dt + dh * 0.25), db - dh * 0.25), tx = edge + side * dw * 0.06;
      if ((xe - start) * side > 2) mk(svg, `M${f(start + side * 2)} ${f(yu)} L${f(xe)} ${f(yu)}`, { dash: '0.1 3.6', w: 1.5 });
      const from = (xe - start) * side > 2 ? xe : start + side * 2;
      arrowTo(svg, from, yu, [from + side * 1.6 * MM, yu], [tx - side * 1.6 * MM, ty], tx, ty);
    } else if (yu <= Y(fr.bottom) + 1) { // under the ink but still inside the float's empty box: along the gap, then up into it
      kind = 'under';
      const cx = (dl + drr) / 2, fx = side > 0 ? X(fr.left) : X(fr.right);
      const xs = (fx - start) * side > 2 * MM ? fx - side * 1 * MM : start + side * 2;
      if ((xs - start) * side > 2) mk(svg, `M${f(start + side * 2)} ${f(yu)} L${f(xs)} ${f(yu)}`, { dash: '0.1 3.6', w: 1.5 });
      const tx = cx - side * dw * 0.12, ty = db + 0.8 * MM;
      arrowTo(svg, xs, yu, [(xs + tx) / 2, yu], [tx, yu - (yu - ty) * 0.35], tx, ty);
    } else {                      // below the doodle: out to the margin, then up
      kind = 'below';
      const xm = side > 0 ? Math.max(pr.width, drr - dw * 0.3) + 2 * MM : Math.min(0, dl + dw * 0.3) - 2 * MM;
      mk(svg, `M${f(start + side * 2)} ${f(yu)} L${f(xm - side * 3 * MM)} ${f(yu)}`, { dash: '0.1 3.6', w: 1.5 });
      const tx = side > 0 ? Math.min(drr - dw * 0.2, xm) : Math.max(dl + dw * 0.2, xm);
      arrowTo(svg, xm - side * 3 * MM, yu, [xm, yu], [tx, yu - 4 * MM], tx, db - dh * 0.02);
    }
    p.appendChild(svg);
    report.push(kind + ':' + w.textContent.trim());
  });
  return report;
};
