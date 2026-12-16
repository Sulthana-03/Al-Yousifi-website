// Generated from figures-src/shelving.js by scripts/build-figures.mjs. Edit the source.
import HL from "./kernel";

/**
 * Shelving: two bays of boltable shelving holding cartons. The carton under the
 * pointer slides off its shelf and its neighbours ease out after it.
 */
const {
  Cam, facing, fit, open, proj, rings, prism, seg, solid, put, tdone, tset, tval, tween,
  disposer, mk, pointer, register,
} = HL;

const W = 46, D = 26, BAYS = 2, LEVELS = 3, GAP = 28, TALL = 96, REST_OUT = 16, NUDGE = 3;
const HEIGHT = [[18, 13, 16], [12, 19, 10]];
const WIDTH = [[34, 26, 30], [28, 36, 24]];
const PICK = { bay: 0, level: 1 };

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let reach = value;
  const C = Cam(45, 0.5, 1.85);
  fit(C, [[0, 0, 0], [BAYS * W, 0, 0], [0, D + 26, 0], [BAYS * W, D + 26, 0], [0, 0, TALL], [BAYS * W, 0, TALL]], 200, 164);
  const P = proj(C), front = facing(C);
  const root = mk("g", {}, svg);
  const layer = () => mk("g", {}, root);

  const box = (parent, x0, y0, x1, y1, z0, z1, r = 0.8, b = 0.6) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b);
    const s = solid(parent);
    put(s, prism(P, front, ring, inner, z0, z1));
    return s;
  };
  const upright = (parent, x, y) => {
    box(parent, x - 1.3, y - 1.3, x + 1.3, y + 1.3, 0, TALL, 0.5, 0.3);
    // the slot pattern that takes the bolts
    for (let z = 8; z < TALL - 4; z += 10) mk("path", { d: seg(P(x, y + 1.3, z), P(x, y + 1.3, z + 3)), class: "nf lo" }, parent);
  };

  const back = layer();
  for (let i = 0; i <= BAYS; i++) upright(back, i * W, 0);

  // each level: its shelf, then what stands on it, so a higher shelf covers a lower carton
  const items = [];
  for (let l = 0; l <= LEVELS; l++) {
    const shelf = layer();
    for (let b = 0; b < BAYS; b++) box(shelf, b * W + 1.5, 1, (b + 1) * W - 1.5, D - 1, l * GAP + 2, l * GAP + 5, 0.6, 0.5);
    if (l === LEVELS) break;
    const hold = layer();
    for (let b = 0; b < BAYS; b++) {
      const home = mk("g", {}, hold);
      const g = mk("g", {}, home);
      items.push({ b, l, g, home, out: false, t: tween(b === PICK.bay && l === PICK.level ? REST_OUT : 0) });
    }
  }
  const frontLayer = layer(), outLayer = layer();
  for (let i = 0; i <= BAYS; i++) upright(frontLayer, i * W, D);

  function draw(p, y) {
    p.g.replaceChildren();
    const w = WIDTH[p.b][p.l], h = HEIGHT[p.b][p.l];
    const x0 = p.b * W + (W - w) / 2, x1 = x0 + w, y0 = 3 + y, y1 = D - 3 + y, z = p.l * GAP + 5;
    const carton = box(p.g, x0, y0, x1, y1, z, z + h, 1.4, 0.9);
    const mid = (x0 + x1) / 2;
    const tape = mk("path", { d: open([P(mid, y1, z + h * 0.55), P(mid, y1, z + h), P(mid, y0, z + h)]), class: "nf lo" }, p.g);
    p.marks = [carton.sil, tape];
  }

  const spots = items.map((p) => P(p.b * W + W / 2, D, p.l * GAP + 14));
  function hit([x, y]) {
    let best = -1, near = 34;
    spots.forEach(([sx, sy], i) => {
      const d = Math.hypot(x - sx, y - sy);
      if (d < near) { near = d; best = i; }
    });
    return best;
  }

  let act = -1;
  const rest = (p) => (p.b === PICK.bay && p.l === PICK.level ? REST_OUT : 0);

  const B = register(stage, (_dt, now) => {
    let moving = false;
    const lit = act >= 0 ? act : items.findIndex((p) => rest(p) > 0);
    items.forEach((p, i) => {
      const y = tval(p.t, now);
      if (p.y !== y) { draw(p, y); p.y = y; }
      p.marks[0].classList.toggle("hi", i === lit);
      const out = y > 12;
      if (out !== p.out) { (out ? outLayer : p.home).appendChild(p.g); p.out = out; }
      if (!tdone(p.t, now)) moving = true;
    });
    return moving;
  });
  bag.add(B.unregister);

  function setActive(a) {
    if (a === act) return;
    act = a;
    const now = performance.now();
    items.forEach((p, i) => {
      let target = rest(p), delay = 0;
      if (a >= 0) {
        const q = items[a];
        const d = Math.abs(p.b - q.b) + Math.abs(p.l - q.l);
        target = i === a ? reach : d === 1 ? NUDGE : 0;
        delay = d * 45;
      }
      tset(p.t, target, now, delay);
    });
    read.textContent = a < 0 ? "rest" : `${items[a].b + 1}·${items[a].l + 1}`;
    B.wake();
  }

  B.wake();
  bag.add(pointer(stage, { move: (pt) => setActive(hit(pt)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { reach = v; }, destroy: bag.dispose };
}

const figure = ({
  name: "shelving",
  means: "Boltable shelving: the carton under the pointer slides off its shelf.",
  rules: [1, 2, 4, 5],
  range: [16, 24, 30],
  tour: [[150, 180], [200, 140], [240, 200], null],
  mount,
});

export default figure;
