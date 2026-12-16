// Generated from figures-src/cantilever.js by scripts/build-figures.mjs. Edit the source.
import HL from "./kernel";

/**
 * Cantilever: three posts with open arms carrying long stock. The level under
 * the pointer lifts its load and draws it forward, as a forklift would.
 */
const {
  Cam, facing, fit, proj, rings, prism, solid, put, tdone, tset, tval, tween,
  disposer, mk, pointer, register,
} = HL;

const POSTS = [8, 62, 116], LONG = 124, LEVELS = 3, GAP = 30, TALL = 100, ARM = 34, REST_LIFT = 8, PICK = 1;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let reach = value;
  const C = Cam(45, 0.5, 1.7);
  fit(C, [[0, 0, 0], [LONG, 0, 0], [0, ARM + 16, 0], [LONG, ARM + 16, 0], [0, 0, TALL], [LONG, 0, TALL]], 200, 164);
  const P = proj(C), front = facing(C);
  const root = mk("g", {}, svg);
  const layer = () => mk("g", {}, root);

  const box = (parent, x0, y0, x1, y1, z0, z1, r = 0.8, b = 0.6) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b);
    const s = solid(parent);
    put(s, prism(P, front, ring, inner, z0, z1));
    return s;
  };

  // posts and their floor feet
  const base = layer();
  for (const x of POSTS) box(base, x - 3, -4, x + 3, ARM + 4, 0, 5, 1, 0.6);
  for (const x of POSTS) box(base, x - 3, -4, x + 3, 3, 5, TALL, 1, 0.6);

  const loads = [];
  for (let l = 0; l < LEVELS; l++) {
    const z = 20 + l * GAP;
    const arms = layer();
    for (const x of POSTS) box(arms, x - 2, 3, x + 2, ARM, z, z + 3.5, 0.6, 0.4);
    const g = layer();
    loads.push({ l, z: z + 3.5, g, t: tween(l === PICK ? REST_LIFT : 0) });
  }

  /** A load: two lengths of timber on even levels, three of tube on odd ones. */
  function draw(p, lift) {
    p.g.replaceChildren();
    const z = p.z + lift, slide = lift * 0.6;
    const tube = p.l % 2 === 1;
    const n = tube ? 3 : 2, w = tube ? 7 : 11, h = tube ? 7 : 6;
    p.marks = [];
    for (let k = 0; k < n; k++) {
      const y0 = 7 + slide + k * (w + 1.6);
      const x0 = 1 + ((k * 5 + p.l * 3) % 9);
      p.marks.push(box(p.g, x0, y0, x0 + LONG - 12, y0 + w, z, z + h, tube ? 3 : 1, 1).sil);
    }
  }

  const spots = loads.map((p) => [P(10, ARM, p.z), P(LONG - 10, ARM, p.z)]);
  function hit([x, y]) {
    let best = -1, near = 20;
    spots.forEach(([[ax, ay], [bx, by]], i) => {
      const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
      const d = Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay));
      if (d < near) { near = d; best = i; }
    });
    return best;
  }

  let act = -1;
  const B = register(stage, (_dt, now) => {
    let moving = false;
    const lit = act >= 0 ? act : PICK;
    loads.forEach((p, i) => {
      const v = tval(p.t, now);
      if (p.v !== v) { draw(p, v); p.v = v; }
      p.marks.forEach((m) => m.classList.toggle("hi", i === lit));
      if (!tdone(p.t, now)) moving = true;
    });
    return moving;
  });
  bag.add(B.unregister);

  function setActive(a) {
    if (a === act) return;
    act = a;
    const now = performance.now();
    loads.forEach((p, i) => {
      const target = a < 0 ? (i === PICK ? REST_LIFT : 0) : i === a ? reach : 0;
      tset(p.t, target, now, a < 0 ? 0 : Math.abs(i - a) * 45);
    });
    read.textContent = a < 0 ? "rest" : `L${a + 1}`;
    B.wake();
  }

  B.wake();
  bag.add(pointer(stage, { move: (pt) => setActive(hit(pt)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { reach = v; }, destroy: bag.dispose };
}

const figure = ({
  name: "cantilever",
  means: "Cantilever racking: the level under the pointer lifts its long load off the arms.",
  rules: [1, 2, 4, 5],
  range: [9, 14, 18],
  tour: [[200, 210], [200, 170], [200, 130], null],
  mount,
});

export default figure;
