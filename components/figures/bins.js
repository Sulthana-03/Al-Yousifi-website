// Generated from figures-src/bins.js by scripts/build-figures.mjs. Edit the source.
import HL from "./kernel";

/**
 * Bins: plastic bins stacked on a plastic pallet. The top bin of the stack under
 * the pointer lifts, and the stacks beside it rise a little after.
 */
const {
  Cam, facing, fit, open, proj, rings, prism, solid, put, tdone, tset, tval, tween,
  disposer, mk, pointer, register,
} = HL;

const COLS = 3, ROWS = 2, W = 30, D = 28, H = 16, BASE = 9, REST_LIFT = 12, NUDGE = 3;
const COUNT = [[3, 2], [2, 3], [1, 2]];
const PICK = { c: 1, r: 1 };

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let reach = value;
  const C = Cam(45, 0.5, 1.9);
  fit(C, [[0, 0, 0], [COLS * W, 0, 0], [0, ROWS * D, 0], [COLS * W, ROWS * D, 0], [0, 0, BASE + 3 * H + 20], [COLS * W, 0, BASE + 3 * H]], 200, 164);
  const P = proj(C), front = facing(C);
  const root = mk("g", {}, svg);
  const layer = () => mk("g", {}, root);

  const box = (parent, x0, y0, x1, y1, z0, z1, r = 0.8, b = 0.6) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b);
    const s = solid(parent);
    put(s, prism(P, front, ring, inner, z0, z1));
    return s;
  };

  // the pallet: three blocks and a deck
  const base = layer();
  for (const x of [0, COLS * W / 2 - 6, COLS * W - 12]) box(base, x, 1, x + 12, ROWS * D - 1, 0, BASE - 3, 1, 0.6);
  box(base, -1, -1, COLS * W + 1, ROWS * D + 1, BASE - 3, BASE, 2, 1);

  const stacks = [];
  // nearest last: ascending x + y
  const order = [];
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) order.push({ c, r });
  order.sort((a, b) => a.c * W + a.r * D - (b.c * W + b.r * D));

  for (const { c, r } of order) {
    const x0 = c * W + 2, x1 = x0 + W - 4, y0 = r * D + 2, y1 = y0 + D - 4;
    const n = COUNT[c][r];
    const g = layer();
    const bin = (parent, z) => {
      // a rim set well in from the edge reads as an open bin, the scoop as its pick face
      const s = box(parent, x0, y0, x1, y1, z, z + H - 2, 2.5, 2.4);
      mk("path", { d: open([P(x0 + 6, y1, z + H - 3), P(x0 + 9, y1, z + 6), P(x1 - 9, y1, z + 6), P(x1 - 6, y1, z + H - 3)]), class: "nf lo" }, parent);
      return s;
    };
    for (let k = 0; k < n - 1; k++) bin(g, BASE + k * H);
    const top = mk("g", {}, g);
    stacks.push({ c, r, n, top, bin, t: tween(c === PICK.c && r === PICK.r ? REST_LIFT : 0) });
  }

  function draw(p, lift) {
    p.top.replaceChildren();
    p.mark = p.bin(p.top, BASE + (p.n - 1) * H + lift).sil;
  }

  const spots = stacks.map((p) => P(p.c * W + W / 2, p.r * D + D / 2, BASE + p.n * H - 2));
  function hit([x, y]) {
    let best = -1, near = 28;
    spots.forEach(([sx, sy], i) => {
      const d = Math.hypot(x - sx, y - sy);
      if (d < near) { near = d; best = i; }
    });
    return best;
  }

  let act = -1;
  const rest = (p) => (p.c === PICK.c && p.r === PICK.r ? REST_LIFT : 0);
  const B = register(stage, (_dt, now) => {
    let moving = false;
    const lit = act >= 0 ? act : stacks.findIndex((p) => rest(p) > 0);
    stacks.forEach((p, i) => {
      const v = tval(p.t, now);
      if (p.v !== v) { draw(p, v); p.v = v; }
      p.mark.classList.toggle("hi", i === lit);
      if (!tdone(p.t, now)) moving = true;
    });
    return moving;
  });
  bag.add(B.unregister);

  function setActive(a) {
    if (a === act) return;
    act = a;
    const now = performance.now();
    stacks.forEach((p, i) => {
      let target = rest(p), delay = 0;
      if (a >= 0) {
        const q = stacks[a];
        const d = Math.abs(p.c - q.c) + Math.abs(p.r - q.r);
        target = i === a ? reach : d === 1 ? NUDGE : 0;
        delay = d * 45;
      }
      tset(p.t, target, now, delay);
    });
    read.textContent = a < 0 ? "rest" : `${stacks[a].c + 1}·${stacks[a].r + 1}`;
    B.wake();
  }

  B.wake();
  bag.add(pointer(stage, { move: (pt) => setActive(hit(pt)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { reach = v; }, destroy: bag.dispose };
}

const figure = ({
  name: "bins",
  means: "Plastic bins on a pallet: the top bin of the stack under the pointer lifts.",
  rules: [1, 2, 4, 5],
  range: [12, 18, 22],
  tour: [[160, 130], [200, 170], [250, 150], null],
  mount,
});

export default figure;
