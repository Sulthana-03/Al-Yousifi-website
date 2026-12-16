// Generated from figures-src/racking.js by scripts/build-figures.mjs. Edit the source.
import HL from "./kernel";

/**
 * Racking: a two-bay, three-level pallet rack. The pallet under the pointer
 * slides out into the aisle and its neighbours follow a little, in turn.
 */
const {
  Cam, facing, fit, open, proj, rings, prism, seg, solid, put, tdone, tset, tval, tween,
  disposer, mk, pointer, register,
} = HL;

const W = 52, D = 30, U = 3, BEAM = 4, LEVEL = 34, TALL = 98;
const BAYS = 2, LEVELS = 3, REST_OUT = 19, NUDGE = 4;
// Load heights differ so the rest pose is not a regular grid. Indexed [bay][level].
const LOAD = [[22, 17, 20], [16, 21, 13]];
const PICK = { bay: 1, level: 1 };

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let reach = value;

  const C = Cam(45, 0.5, 1.68);
  fit(C, [
    [0, 0, 0], [BAYS * W, 0, 0], [0, D + 30, 0], [BAYS * W, D + 30, 0],
    [0, 0, TALL], [BAYS * W, 0, TALL],
  ], 200, 164);
  const P = proj(C), front = facing(C);
  const root = mk("g", {}, svg);
  const layer = () => mk("g", {}, root);
  const floorLayer = layer(), backLayer = layer(), loadLayer = layer(), frontLayer = layer(), outLayer = layer();

  const box = (parent, x0, y0, x1, y1, z0, z1, r = 0.8, b = 0.6) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b);
    const s = solid(parent);
    put(s, prism(P, front, ring, inner, z0, z1));
    return s;
  };
  const line = (parent, a, b, cls = "nf lo") => mk("path", { d: seg(P(...a), P(...b)), class: cls }, parent);

  // the aisle markings on the floor
  line(floorLayer, [-10, D + 36, 0], [BAYS * W + 10, D + 36, 0], "nf lo dash");

  const upright = (parent, x, y) => box(parent, x - U / 2, y - U / 2, x + U / 2, y + U / 2, 0, TALL, 0.6, 0.4);
  const beams = (parent, y) => {
    for (let l = 1; l < LEVELS; l++) {
      for (let b = 0; b < BAYS; b++) box(parent, b * W + U / 2, y - 1.2, (b + 1) * W - U / 2, y + 1.2, l * LEVEL - BEAM, l * LEVEL, 0.5, 0.4);
    }
  };
  const bracing = (parent, x) => {
    for (let l = 0; l < LEVELS; l++) {
      const z0 = l * LEVEL, z1 = Math.min(TALL, z0 + LEVEL);
      line(parent, [x, 0, z0 + 3], [x, D, z1 - 3]);
      line(parent, [x, 0, z1 - 3], [x, D, z1 - 3]);
    }
  };

  // back frame first, then the pallets, then the front frame
  bracing(backLayer, 0);
  for (let i = 0; i <= BAYS; i++) upright(backLayer, i * W, 0);
  beams(backLayer, 0);

  const pallets = [];
  for (let b = 0; b < BAYS; b++) {
    for (let l = 0; l < LEVELS; l++) {
      const g = mk("g", {}, loadLayer);
      pallets.push({ b, l, g, out: false, t: tween(b === PICK.bay && l === PICK.level ? REST_OUT : 0) });
    }
  }

  /** Redraws one pallet, pushed `y` units into the aisle. */
  function draw(p, y) {
    p.g.replaceChildren();
    const x0 = p.b * W + 5, x1 = (p.b + 1) * W - 5, y0 = 2 + y, y1 = D - 2 + y, z = p.l * LEVEL;
    const h = LOAD[p.b][p.l];
    const deck = box(p.g, x0, y0, x1, y1, z, z + 5, 1, 0.8);
    // the two fork openings that make a pallet a pallet
    const slots = [[x0 + 5, x0 + 17], [x1 - 17, x1 - 5]].map(([a, c]) =>
      mk("path", { d: open([P(a, y1, z + 0.6), P(a, y1, z + 2.8), P(c, y1, z + 2.8), P(c, y1, z + 0.6)]), class: "nf lo" }, p.g));
    const load = box(p.g, x0 + 2, y0 + 2, x1 - 2, y1 - 2, z + 5, z + 5 + h, 1.6, 1);
    const mid = (x0 + x1) / 2;
    const strap = mk("path", { d: open([P(mid, y1 - 2, z + 5), P(mid, y1 - 2, z + 5 + h), P(mid, y0 + 2, z + 5 + h)]), class: "nf lo" }, p.g);
    p.marks = [deck.sil, load.sil, strap, ...slots];
  }

  function paint(p, on) {
    p.marks[0].classList.toggle("hi", on);
    p.marks[1].classList.toggle("hi", on);
  }

  bracing(frontLayer, BAYS * W);
  for (let i = 0; i <= BAYS; i++) upright(frontLayer, i * W, D);
  beams(frontLayer, D);

  // hit points: the middle of each pallet's face in its stored position, which never moves
  const spots = pallets.map((p) => P(p.b * W + W / 2, D, p.l * LEVEL + 14));
  function hit([x, y]) {
    let best = -1, near = 34;
    spots.forEach(([sx, sy], i) => {
      const d = Math.hypot(x - sx, y - sy);
      if (d < near) { near = d; best = i; }
    });
    return best;
  }

  let act = -1;
  const chosen = () => (act >= 0 ? act : pallets.findIndex((p) => p.b === PICK.bay && p.l === PICK.level));

  const B = register(stage, (_dt, now) => {
    let moving = false;
    const lit = chosen();
    pallets.forEach((p, i) => {
      const y = tval(p.t, now);
      if (p.y !== y) {
        draw(p, y);
        p.y = y;
      }
      paint(p, i === lit);
      // a pallet well into the aisle is nearer than the front frame, so it moves above it
      const out = y > 14;
      if (out !== p.out) { (out ? outLayer : loadLayer).appendChild(p.g); p.out = out; }
      if (!tdone(p.t, now)) moving = true;
    });
    return moving;
  });
  bag.add(B.unregister);

  function setActive(a) {
    if (a === act) return;
    act = a;
    const now = performance.now();
    pallets.forEach((p, i) => {
      let target = p.b === PICK.bay && p.l === PICK.level ? REST_OUT : 0;
      let delay = 0;
      if (a >= 0) {
        const q = pallets[a];
        const d = Math.abs(p.b - q.b) + Math.abs(p.l - q.l);
        target = i === a ? reach : d === 1 ? NUDGE : 0;
        delay = d * 45;
      }
      tset(p.t, target, now, delay);
    });
    read.textContent = a < 0 ? "rest" : `${pallets[a].b + 1}·${pallets[a].l + 1}`;
    B.wake();
  }

  B.wake();
  bag.add(pointer(stage, { move: (pt) => setActive(hit(pt)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { reach = v; },
    destroy: bag.dispose,
  };
}

const figure = ({
  name: "racking",
  means: "A pallet rack: the pallet under the pointer slides into the aisle, and its neighbours follow in turn.",
  rules: [1, 2, 4, 5],
  range: [20, 30, 36],
  tour: [[150, 190], [190, 140], [250, 200], null],
  mount,
});

export default figure;
