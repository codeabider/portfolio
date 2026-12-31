// "Pastel Journey" — a top-down low-poly world driven by the home page scroll.
// Everything is procedural (no external models/textures) so the whole scene
// is a few KB of code plus three.js. The module is loaded lazily by
// JourneyScene.svelte and exposes one factory.
import * as THREE from 'three';
import { clampSetting, DEFAULT_JOURNEY_SETTINGS, type JourneySettings } from './settings';

const ROUTE_END_Z = -520;
const ROAD_HALF = 2.6;
const ROAD_LIFT = 0.15;
const CAR_LIFT = 0.19;
// Coastal finale: sea sits to the right (+X) of the road with a sand beach between.
const COAST_Z = -430;
const BEACH_INLAND = 30;
const SEA_BASE_X = 15;

// [x, z] control points, from the country lane to the beach lookout.
const ROUTE_POINTS: [number, number][] = [
  [0, 12],
  [0, -12],
  [-7, -44],
  [-15, -84],
  [-13, -122],
  [-2, -152],
  [11, -180],
  [16, -214],
  [10, -248],
  [-4, -276],
  [-14, -308],
  [-12, -342],
  [-1, -372],
  [11, -398],
  [10, -424],
  [4, -444],
  [1, -466],
  [0, -490],
  [1, ROUTE_END_Z]
];

// Pastel material palette (faceted lighting does the rest).
const PAL = {
  meadow: ['#8fcb88', '#9dd494', '#84c280', '#a9da9c'],
  fields: ['#f5d88c', '#f6c8b0', '#d9c8f3', '#b9e2c4', '#f5bcc7', '#f2d596'],
  forest: ['#69b38c', '#74ba94', '#5da884', '#7fc09a'],
  hills: ['#9fca8d', '#acd298', '#93c188'],
  flowers: ['#d9c6f4', '#f5bfc9', '#f7d992', '#bfe3c4'],
  coast: ['#a3ce96', '#b1d6a0', '#98c78f'],
  sandDry: ['#f8e3bd', '#f4dab0', '#fae9c7', '#f1d6a8'],
  sandWet: ['#e7c99d', '#e2c294', '#ebd0a6'],
  seabed: ['#5fc3c9', '#6acbd1', '#56b8c0'],
  seaShallow: '#a6ede2',
  seaMid: '#7fdcd8',
  seaDeep: '#3fc4cf',
  road: '#b7b4c3',
  roadLine: '#fff8ea',
  dash: '#fff6e4',
  pine: ['#6fb88f', '#7cc49a', '#64ad88', '#8ad0a2', '#76bd95'],
  roundTree: ['#8fca96', '#9dd4a3', '#84c190'],
  blossom: ['#f3b3c6', '#eac2ee', '#f7ccb8'],
  trunk: '#b98a6c',
  palmTrunk: '#c99a76',
  palmFrond: ['#7cc59a', '#72bc92', '#88cda2'],
  rock: ['#cfc7e0', '#c1b8d8', '#dad3e8'],
  umbrella: ['#f6a48f', '#f7d98f', '#b7a5e8', '#9ed6cf', '#f3b3c4'],
  cloudDay: '#ffffff',
  cloudNight: '#8f8cc4'
};

type DayKey = {
  p: number;
  dir: string;
  di: number;
  sky: string;
  gnd: string;
  hi: number;
  bg: string;
  dawn: number;
  dusk: number;
  night: number;
};

// Time-of-day keys along page progress: sunrise → day → sunset → night.
const DAY_KEYS: DayKey[] = [
  {
    p: 0.0,
    dir: '#ffd0a4',
    di: 2.05,
    sky: '#ffe3cf',
    gnd: '#c7b4e2',
    hi: 1.55,
    bg: '#f7d9cf',
    dawn: 1,
    dusk: 0,
    night: 0
  },
  {
    p: 0.16,
    dir: '#ffe2c4',
    di: 2.15,
    sky: '#fff0e1',
    gnd: '#d4e2d2',
    hi: 1.85,
    bg: '#e6edf0',
    dawn: 0.5,
    dusk: 0,
    night: 0
  },
  {
    p: 0.3,
    dir: '#fff6e9',
    di: 2.1,
    sky: '#e8f5ff',
    gnd: '#d3e9d8',
    hi: 2.0,
    bg: '#dceff5',
    dawn: 0,
    dusk: 0,
    night: 0
  },
  {
    p: 0.58,
    dir: '#fff2df',
    di: 2.05,
    sky: '#eaf4ff',
    gnd: '#d6e8d8',
    hi: 1.95,
    bg: '#e0eef3',
    dawn: 0,
    dusk: 0,
    night: 0
  },
  {
    p: 0.7,
    dir: '#ffc59a',
    di: 2.1,
    sky: '#ffe0d2',
    gnd: '#c2aedd',
    hi: 1.55,
    bg: '#f2d1ce',
    dawn: 0,
    dusk: 0.7,
    night: 0.04
  },
  {
    p: 0.8,
    dir: '#ffa98d',
    di: 1.95,
    sky: '#f4c6d8',
    gnd: '#a193cf',
    hi: 1.45,
    bg: '#d6b0c9',
    dawn: 0,
    dusk: 1,
    night: 0.36
  },
  {
    p: 0.9,
    dir: '#c7b9ff',
    di: 1.45,
    sky: '#a58ff0',
    gnd: '#7a5fb8',
    hi: 1.35,
    bg: '#241738',
    dawn: 0,
    dusk: 0.2,
    night: 0.9
  },
  {
    p: 1.0,
    dir: '#d0c4ff',
    di: 1.55,
    sky: '#a693f2',
    gnd: '#775dbb',
    hi: 1.45,
    bg: '#1b1029',
    dawn: 0,
    dusk: 0,
    night: 1
  }
];

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(ix: number, iz: number) {
  let h = Math.imul(ix, 374761393) ^ Math.imul(iz, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

const colorCache = new Map<string, THREE.Color>();
function C(hex: string) {
  let c = colorCache.get(hex);
  if (!c) {
    c = new THREE.Color(hex);
    colorCache.set(hex, c);
  }
  return c;
}
function pick(hexes: string[], r: number) {
  return hexes[Math.min(hexes.length - 1, Math.floor(r * hexes.length))] as string;
}
function smooth(e0: number, e1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}
function clamp01(x: number) {
  return Math.min(1, Math.max(0, x));
}
// Shoreline x at a given z: far outside the map north of the hills, sweeping
// in from the right as the road reaches the coast, then running parallel to
// the final coastal leg with a gentle wave.
function seaEdgeX(z: number) {
  if (z >= -350) return 102;
  if (z >= COAST_Z) return SEA_BASE_X + 78 * (1 - smooth(-350, COAST_Z, z));
  return SEA_BASE_X + 1.8 * Math.sin(z * 0.07);
}
function roadBase(u: number) {
  return 0.75 + 0.32 * Math.sin(u * 13 + 0.4) + 0.16 * Math.sin(u * 29 + 1.2);
}

class TriBag {
  pos: number[] = [];
  col: number[] = [];
  tri(
    a: [number, number, number],
    b: [number, number, number],
    c: [number, number, number],
    hex: string
  ) {
    const k = C(hex);
    this.pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    for (let i = 0; i < 3; i++) this.col.push(k.r, k.g, k.b);
  }
  quad(
    a: [number, number, number],
    b: [number, number, number],
    c: [number, number, number],
    d: [number, number, number],
    hex: string
  ) {
    this.tri(a, b, c, hex);
    this.tri(a, c, d, hex);
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.computeVertexNormals();
    return g;
  }
}

export type JourneyOptions = {
  /** Reduced motion: no ambient animation, render only when progress changes. */
  reduced?: boolean;
  /** Initial camera settings (defaults to the owner-approved framing). */
  settings?: JourneySettings;
  /** Called after the first frame has been drawn. */
  onReady?: () => void;
};

export type JourneyController = {
  /** Update camera framing live; values are clamped to the supported ranges. */
  setSettings: (next: Partial<JourneySettings>) => void;
  dispose: () => void;
};

export function createJourney(
  canvas: HTMLCanvasElement,
  stage: HTMLElement,
  options: JourneyOptions = {}
): JourneyController {
  const reduced = Boolean(options.reduced);
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, reduced ? 1.25 : 1.75));
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setClearColor('#f7d9cf', 1);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#f7d9cf');
  const camera = new THREE.PerspectiveCamera(36, 1, 1, 280);

  // ---------------------------------------------------------------- route
  const curve = new THREE.CatmullRomCurve3(
    ROUTE_POINTS.map(([x, z]) => new THREE.Vector3(x, 0, z)),
    false,
    'centripetal',
    0.5
  );
  curve.arcLengthDivisions = 1000;

  const ROAD_N = 880;
  const coarse: { x: number; y: number; z: number }[] = [];
  const tmpV = new THREE.Vector3();
  const tmpT = new THREE.Vector3();
  for (let i = 0; i <= ROAD_N; i += 3) {
    const u = i / ROAD_N;
    curve.getPointAt(u, tmpV);
    coarse.push({ x: tmpV.x, y: roadBase(u), z: tmpV.z });
  }
  function nearest(x: number, z: number) {
    let best = 1e9;
    let by = 0;
    for (let i = 0; i < coarse.length; i++) {
      const c = coarse[i]!;
      const dx = x - c.x;
      const dz = z - c.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < best) {
        best = d2;
        by = c.y;
      }
    }
    return { dist: Math.sqrt(best), y: by };
  }

  // ------------------------------------------------------------- terrain
  function hills(x: number, z: number) {
    return (
      1.1 * Math.sin(x * 0.055 + 1.3) * Math.cos(z * 0.043 + 0.4) +
      0.7 * Math.sin(x * 0.11 + z * 0.07) +
      0.9 * Math.sin(x * 0.021 + 2.1) * Math.sin(z * 0.017 + 0.7)
    );
  }
  function terrainHeight(x: number, z: number, nearArg?: { dist: number; y: number }) {
    const d = seaEdgeX(z) - x;
    if (d < 0) return Math.max(-3.2, -0.45 + d * 0.2);
    const near = nearArg ?? nearest(x, z);
    let h: number;
    if (d < BEACH_INLAND) {
      const t = d / BEACH_INLAND;
      h = -0.25 + t * 1.35 + 0.09 * Math.sin(x * 0.21 + z * 0.17) * t;
    } else {
      let land: number;
      if (z > -148) land = 1.0 + hills(x, z) * 0.5;
      else if (z > -322) land = 1.15 + hills(x, z) * 0.85;
      else if (z > COAST_Z) {
        const away = smooth(8, 38, near.dist);
        land =
          1.1 +
          hills(x, z) * 0.7 +
          away * 6.2 * (0.55 + 0.45 * Math.sin(x * 0.08 + z * 0.05 + 1.1));
      } else land = 1.0 + hills(x, z) * 0.5;
      if (d < BEACH_INLAND + 10) {
        const bh = -0.25 + 1.35 + 0.09 * Math.sin(x * 0.21 + z * 0.17);
        h = bh + (land - bh) * smooth(0, 1, (d - BEACH_INLAND) / 10);
      } else h = land;
    }
    const k = smooth(5.6, 11.5, near.dist) * smooth(-2, 2, d);
    return (near.y - 0.07) * (1 - k) + h * k;
  }

  function groundColor(cx: number, cz: number, roadDist: number) {
    const d = seaEdgeX(cz) - cx;
    const ix = Math.round(cx / 2.7);
    const iz = Math.round(cz / 2.7);
    if (d < 0) return pick(PAL.seabed, hash2(ix, iz));
    if (d < BEACH_INLAND) {
      return pick(d < 8 ? PAL.sandWet : PAL.sandDry, hash2(ix, iz));
    }
    if (cz > -148) {
      if (roadDist < 12) return pick(PAL.meadow, hash2(ix, iz));
      const cell = hash2(Math.floor((cx + 90) / 14), Math.floor((cz + 90) / 14));
      if (cell < 0.64) return pick(PAL.fields, hash2(Math.floor(cx / 5.2), Math.floor(cz / 5.2)));
      return pick(PAL.meadow, hash2(ix, iz));
    }
    if (cz > -322) return pick(PAL.forest, hash2(ix, iz));
    if (cz > COAST_Z) {
      const patch = hash2(Math.floor(cx / 7) + 5, Math.floor(cz / 7) + 3);
      if (patch > 0.73) return pick(PAL.flowers, hash2(ix, iz));
      return pick(PAL.hills, hash2(ix, iz));
    }
    return pick(PAL.coast, hash2(ix, iz));
  }

  const X0 = -62;
  const X1 = 62;
  const Z0 = 46;
  const Z1 = -668;
  const NX = 48;
  const NZ = 270;
  const gdx = (X1 - X0) / NX;
  const gdz = (Z1 - Z0) / NZ;
  const gw = NX + 1;
  const heights = new Float32Array(gw * (NZ + 1));
  const rdist = new Float32Array(gw * (NZ + 1));
  for (let iz = 0; iz <= NZ; iz++) {
    const z = Z0 + iz * gdz;
    for (let ix = 0; ix <= NX; ix++) {
      const x = X0 + ix * gdx;
      const near = nearest(x, z);
      const idx = iz * gw + ix;
      rdist[idx] = near.dist;
      heights[idx] = terrainHeight(x, z, near);
    }
  }
  const ground = new TriBag();
  const H = (ix: number, iz: number) => heights[iz * gw + ix]!;
  const GX = (ix: number) => X0 + ix * gdx;
  const GZ = (iz: number) => Z0 + iz * gdz;
  for (let iz = 0; iz < NZ; iz++) {
    const z0 = GZ(iz);
    const z1 = GZ(iz + 1);
    const cz = (z0 + z1) / 2;
    for (let ix = 0; ix < NX; ix++) {
      const x0 = GX(ix);
      const x1 = GX(ix + 1);
      const cx = (x0 + x1) / 2;
      const rd =
        (rdist[iz * gw + ix]! +
          rdist[iz * gw + ix + 1]! +
          rdist[(iz + 1) * gw + ix]! +
          rdist[(iz + 1) * gw + ix + 1]!) /
        4;
      const hex = groundColor(cx, cz, rd);
      const a: [number, number, number] = [x0, H(ix, iz), z0];
      const b: [number, number, number] = [x1, H(ix + 1, iz), z0];
      const c: [number, number, number] = [x1, H(ix + 1, iz + 1), z1];
      const d: [number, number, number] = [x0, H(ix, iz + 1), z1];
      if ((ix + iz) % 2 === 0) {
        ground.tri(a, b, c, hex);
        ground.tri(a, c, d, hex);
      } else {
        ground.tri(a, b, d, hex);
        ground.tri(b, c, d, hex);
      }
    }
  }
  const groundMesh = new THREE.Mesh(
    ground.geometry(),
    new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })
  );
  groundMesh.frustumCulled = false;
  scene.add(groundMesh);

  // ----------------------------------------------------------------- sea
  const SEA_CX = 56;
  const SEA_CZ = -515;
  const seaGeo = new THREE.PlaneGeometry(132, 392, 26, 30);
  seaGeo.rotateX(-Math.PI / 2);
  const seaPos = seaGeo.attributes.position as THREE.BufferAttribute;
  {
    const colors = new Float32Array(seaPos.count * 3);
    for (let i = 0; i < seaPos.count; i++) {
      const wx = seaPos.getX(i) + SEA_CX;
      const wz = seaPos.getZ(i) + SEA_CZ;
      // 0 at the waterline → 1 out at sea (east of the shoreline).
      const deep = smooth(1, 30, wx - seaEdgeX(wz));
      const c = C(PAL.seaShallow).lerp(C(PAL.seaDeep), smooth(0.06, 0.85, deep));
      // quantise a touch so low-poly facets read as colour tiles
      const n = (hash2(Math.round(wx / 8), Math.round(wz / 8)) - 0.5) * 0.08;
      colors[i * 3] = Math.min(1, Math.max(0, c.r + n * 0.4));
      colors[i * 3 + 1] = Math.min(1, Math.max(0, c.g + n));
      colors[i * 3 + 2] = Math.min(1, Math.max(0, c.b + n));
    }
    seaGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  }
  const seaMesh = new THREE.Mesh(
    seaGeo,
    new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })
  );
  seaMesh.position.set(SEA_CX, 0.02, SEA_CZ);
  seaMesh.frustumCulled = false;
  scene.add(seaMesh);

  // ---------------------------------------------------------------- road
  const roadBag = new TriBag();
  const dashBag = new TriBag();
  const offsets = [-ROAD_HALF, -2.17, -2.02, 2.02, 2.17, ROAD_HALF];
  const stripHex = [PAL.road, PAL.roadLine, PAL.road, PAL.road, PAL.roadLine];
  const rPts: { x: number; y: number; z: number; nx: number; nz: number }[] = [];
  for (let i = 0; i <= ROAD_N; i++) {
    const u = i / ROAD_N;
    curve.getPointAt(u, tmpV);
    curve.getTangentAt(u, tmpT);
    const len = Math.hypot(tmpT.x, tmpT.z) || 1;
    rPts.push({
      x: tmpV.x,
      y: roadBase(u) + ROAD_LIFT,
      z: tmpV.z,
      nx: -tmpT.z / len,
      nz: tmpT.x / len
    });
  }
  for (let i = 0; i < ROAD_N; i++) {
    const a = rPts[i]!;
    const b = rPts[i + 1]!;
    for (let s = 0; s < 5; s++) {
      const o0 = offsets[s]!;
      const o1 = offsets[s + 1]!;
      const p0: [number, number, number] = [a.x + a.nx * o0, a.y, a.z + a.nz * o0];
      const p1: [number, number, number] = [a.x + a.nx * o1, a.y, a.z + a.nz * o1];
      const p2: [number, number, number] = [b.x + b.nx * o1, b.y, b.z + b.nz * o1];
      const p3: [number, number, number] = [b.x + b.nx * o0, b.y, b.z + b.nz * o0];
      roadBag.quad(p0, p1, p2, p3, stripHex[s]!);
    }
    // centre dashes: 4 samples on, 7 off
    if (i % 11 < 4) {
      const da = rPts[i]!;
      const db = rPts[i + 1]!;
      const w = 0.1;
      const dy = 0.035;
      dashBag.quad(
        [da.x - da.nx * w, da.y + dy, da.z - da.nz * w],
        [da.x + da.nx * w, da.y + dy, da.z + da.nz * w],
        [db.x + db.nx * w, db.y + dy, db.z + db.nz * w],
        [db.x - db.nx * w, db.y + dy, db.z - db.nz * w],
        PAL.dash
      );
    }
  }
  // Rounded beach lookout pad where the road ends.
  {
    const end = rPts[ROAD_N]!;
    const segs = 22;
    for (let s = 0; s < segs; s++) {
      const a0 = (s / segs) * Math.PI * 2;
      const a1 = ((s + 2) / segs) * Math.PI * 2;
      const r = 4.4;
      const c: [number, number, number] = [end.x, end.y, end.z];
      const pa: [number, number, number] = [
        end.x + Math.cos(a0) * r,
        end.y,
        end.z + Math.sin(a0) * r
      ];
      const pb: [number, number, number] = [
        end.x + Math.cos(a1) * r,
        end.y,
        end.z + Math.sin(a1) * r
      ];
      roadBag.tri(c, pb, pa, PAL.road);
    }
  }
  const roadMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const roadMesh = new THREE.Mesh(roadBag.geometry(), roadMat);
  roadMesh.frustumCulled = false;
  scene.add(roadMesh);
  const dashMesh = new THREE.Mesh(
    dashBag.geometry(),
    new THREE.MeshLambertMaterial({ vertexColors: true })
  );
  dashMesh.frustumCulled = false;
  scene.add(dashMesh);

  // ------------------------------------------------------------- scatter
  const dummy = new THREE.Object3D();
  type Placement = { x: number; y: number; z: number; s: number; rot: number; tint: number };

  function scatter(
    count: number,
    zMin: number,
    zMax: number,
    opts: { minRoad: number; minD: number; xSpread: number; seed: number; minZ?: number }
  ) {
    const r = mulberry32(opts.seed);
    const out: Placement[] = [];
    let guard = 0;
    while (out.length < count && guard++ < count * 40) {
      const x = (r() * 2 - 1) * opts.xSpread;
      const z = zMin + r() * (zMax - zMin);
      const d = seaEdgeX(z) - x;
      if (d < opts.minD) continue;
      const near = nearest(x, z);
      if (near.dist < opts.minRoad) continue;
      out.push({
        x,
        y: terrainHeight(x, z, near),
        z,
        s: 0.8 + r() * 0.6,
        rot: r() * Math.PI * 2,
        tint: r()
      });
    }
    return out;
  }

  function instanced(
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    items: Placement[],
    yOff: (p: Placement) => number,
    scaleFn: (p: Placement, d: THREE.Object3D) => void,
    colorFn?: (p: Placement) => string
  ) {
    const mesh = new THREE.InstancedMesh(geo, mat, items.length);
    items.forEach((p, i) => {
      dummy.position.set(p.x, p.y + yOff(p), p.z);
      dummy.rotation.set(0, p.rot, 0);
      dummy.scale.set(1, 1, 1);
      scaleFn(p, dummy);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      if (colorFn) mesh.setColorAt(i, C(colorFn(p)));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (colorFn && mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  }

  const foliageMat = new THREE.MeshLambertMaterial({ flatShading: true });
  const trunkMat = new THREE.MeshLambertMaterial({ flatShading: true, color: '#b98a6c' });
  const rockMat = new THREE.MeshLambertMaterial({ flatShading: true });

  // Pines — forest belt plus a few country/coast accents.
  const pines = [
    ...scatter(170, -332, -148, { minRoad: 5.8, minD: 46, xSpread: 46, seed: 11 }),
    ...scatter(16, -140, -40, { minRoad: 6.4, minD: 60, xSpread: 40, seed: 12 }),
    ...scatter(14, -470, -420, { minRoad: 6.4, minD: 52, xSpread: 38, seed: 13 })
  ];
  const pineCone = new THREE.ConeGeometry(1.12, 3.0, 6);
  const pineTrunk = new THREE.CylinderGeometry(0.2, 0.28, 1.0, 5);
  instanced(
    pineCone,
    foliageMat,
    pines,
    () => 1.95,
    (p, d) => d.scale.set(p.s, p.s * 1.05, p.s),
    (p) => pick(PAL.pine, p.tint)
  );
  instanced(
    pineTrunk,
    trunkMat,
    pines,
    () => 0.45,
    (p, d) => d.scale.set(p.s, p.s, p.s)
  );

  // Round (and blossom) trees — country lanes, hills and a few at the coast.
  const roundTrees = [
    ...scatter(44, -146, 40, { minRoad: 6.2, minD: 46, xSpread: 44, seed: 21 }),
    ...scatter(22, -448, -326, { minRoad: 6.6, minD: 50, xSpread: 42, seed: 22 }),
    ...scatter(10, -484, -452, { minRoad: 6.6, minD: 48, xSpread: 36, seed: 23 })
  ];
  const blob = new THREE.IcosahedronGeometry(1.4, 0);
  const roundTrunk = new THREE.CylinderGeometry(0.22, 0.3, 1.3, 5);
  instanced(
    blob,
    foliageMat,
    roundTrees,
    () => 2.0,
    (p, d) => d.scale.set(p.s, p.s * 1.05, p.s),
    (p) =>
      p.tint > 0.62 ? pick(PAL.blossom, (p.tint - 0.62) / 0.38) : pick(PAL.roundTree, p.tint / 0.62)
  );
  instanced(
    roundTrunk,
    trunkMat,
    roundTrees,
    () => 0.55,
    (p, d) => d.scale.set(p.s, p.s, p.s)
  );

  // Rocks in the hills.
  const rocks = scatter(34, -450, -322, { minRoad: 5.6, minD: 50, xSpread: 40, seed: 31 });
  const rockGeo = new THREE.DodecahedronGeometry(0.9, 0);
  instanced(
    rockGeo,
    rockMat,
    rocks,
    () => 0.28,
    (p, d) => d.scale.set(p.s * 1.15, p.s * 0.8, p.s),
    (p) => pick(PAL.rock, p.tint)
  );

  // Wildflower beds along the road (echoing pastel garden borders).
  {
    const flowerCols = ['#f27d6c', '#f6c95f', '#6fb7e8', '#f39ab8', '#fff7ea', '#a98be6'];
    const r = mulberry32(404);
    const items: Placement[] = [];
    for (let i = 0; i < 190; i++) {
      const u = r();
      curve.getPointAt(u, tmpV);
      curve.getTangentAt(u, tmpT);
      const len = Math.hypot(tmpT.x, tmpT.z) || 1;
      const nx = -tmpT.z / len;
      const nz = tmpT.x / len;
      const side = r() < 0.5 ? -1 : 1;
      const lat = (3.9 + r() * 3.6) * side;
      const cx = tmpV.x + nx * lat;
      const cz = tmpV.z + nz * lat;
      if (seaEdgeX(cz) - cx < 5) continue;
      const gy = terrainHeight(cx, cz);
      const n = 2 + Math.floor(r() * 4);
      for (let k = 0; k < n; k++) {
        items.push({
          x: cx + (r() - 0.5) * 2.2,
          y: gy,
          z: cz + (r() - 0.5) * 2.2,
          s: 0.55 + r() * 0.6,
          rot: r() * 6.28,
          tint: r()
        });
      }
    }
    instanced(
      new THREE.IcosahedronGeometry(0.42, 0),
      new THREE.MeshLambertMaterial({ flatShading: true }),
      items,
      () => 0.02,
      (p, d) => {
        d.scale.set(p.s, p.s * 0.7, p.s);
      },
      (p) => pick(flowerCols, p.tint)
    );
  }

  // Palms near the beach + hillside.
  const palmSpots: { x: number; z: number; s: number }[] = [];
  {
    const r = mulberry32(77);
    let guard = 0;
    while (palmSpots.length < 14 && guard++ < 3000) {
      const z = -436 - r() * 82;
      // Most palms line the strip between the road and the sea; a few sit
      // on the landward side of the road.
      const d = r() < 0.78 ? 4.6 + r() * 5.2 : 11 + r() * 8;
      const x = seaEdgeX(z) - d;
      const near = nearest(x, z);
      if (near.dist < 5.4) continue;
      if (palmSpots.some((p) => Math.hypot(p.x - x, p.z - z) < 4.2)) continue;
      palmSpots.push({ x, z, s: 0.85 + r() * 0.35 });
    }
  }
  const palmTrunks: Placement[] = palmSpots.map((p, i) => ({
    x: p.x,
    y: terrainHeight(p.x, p.z),
    z: p.z,
    s: p.s,
    rot: i,
    tint: 0
  }));
  instanced(
    new THREE.CylinderGeometry(0.16, 0.3, 3.3, 6),
    new THREE.MeshLambertMaterial({ flatShading: true, color: PAL.palmTrunk }),
    palmTrunks,
    () => 1.65,
    (p, d) => {
      d.rotation.set(0, p.rot, 0.09);
      d.scale.set(p.s, p.s, p.s);
    }
  );
  const frondGeo = new THREE.ConeGeometry(0.36, 2.5, 4);
  const fronds = new THREE.InstancedMesh(frondGeo, foliageMat, palmSpots.length * 7);
  {
    const m = new THREE.Matrix4();
    const base = new THREE.Matrix4();
    const rotY = new THREE.Matrix4();
    const tilt = new THREE.Matrix4();
    const out = new THREE.Matrix4();
    const sc = new THREE.Matrix4();
    let idx = 0;
    palmSpots.forEach((p, pi) => {
      const gy = terrainHeight(p.x, p.z);
      base.makeTranslation(p.x, gy + 3.32 * p.s, p.z);
      for (let k = 0; k < 7; k++) {
        const ang = (k / 7) * Math.PI * 2 + pi * 0.7;
        rotY.makeRotationY(ang);
        tilt.makeRotationZ(-1.18 - 0.18 * ((k + pi) % 3));
        out.makeTranslation(0, 1.0, 0);
        sc.makeScale(p.s, p.s, p.s);
        m.copy(base).multiply(rotY).multiply(tilt).multiply(out).multiply(sc);
        fronds.setMatrixAt(idx, m);
        fronds.setColorAt(idx, C(pick(PAL.palmFrond, (k % 3) / 3)));
        idx++;
      }
    });
    fronds.instanceMatrix.needsUpdate = true;
    if (fronds.instanceColor) fronds.instanceColor.needsUpdate = true;
    fronds.frustumCulled = false;
    scene.add(fronds);
  }

  // Beach umbrellas + towels.
  const umbrellaSpots: { x: number; z: number; s: number; tint: number; rot: number }[] = [];
  {
    const r = mulberry32(99);
    let guard = 0;
    while (umbrellaSpots.length < 11 && guard++ < 3000) {
      const z = -438 - r() * 76;
      const d = 4.8 + r() * 4.6; // the sand strip between road and waterline
      const x = seaEdgeX(z) - d;
      const near = nearest(x, z);
      if (near.dist < 5.6) continue;
      if (palmSpots.some((p) => Math.hypot(p.x - x, p.z - z) < 4)) continue;
      if (umbrellaSpots.some((p) => Math.hypot(p.x - x, p.z - z) < 4.5)) continue;
      umbrellaSpots.push({ x, z, s: 0.85 + r() * 0.25, tint: r(), rot: r() * Math.PI });
    }
  }
  const umbItems: Placement[] = umbrellaSpots.map((p) => ({
    x: p.x,
    y: terrainHeight(p.x, p.z),
    z: p.z,
    s: p.s,
    rot: p.rot,
    tint: p.tint
  }));
  instanced(
    new THREE.ConeGeometry(1.55, 0.62, 8),
    foliageMat,
    umbItems,
    () => 2.0,
    (p, d) => {
      d.scale.set(p.s, p.s, p.s);
    },
    (p) => pick(PAL.umbrella, p.tint)
  );
  instanced(
    new THREE.CylinderGeometry(0.05, 0.05, 2.0, 5),
    trunkMat,
    umbItems,
    () => 1.0,
    (p, d) => d.scale.set(p.s, p.s, p.s)
  );
  const towelItems: Placement[] = umbrellaSpots.map((p, i) => ({
    x: p.x - 1.6 * p.s,
    y: terrainHeight(p.x + 1.6 * p.s, p.z + 0.6),
    z: p.z + 0.6,
    s: p.s,
    rot: p.rot + 0.3,
    tint: (i % 4) / 4
  }));
  instanced(
    new THREE.BoxGeometry(1.05, 0.06, 2.0),
    new THREE.MeshLambertMaterial({ flatShading: true }),
    towelItems,
    () => 0.05,
    (p, d) => d.scale.set(p.s, 1, p.s),
    (p) => pick(['#fff1e0', '#f9cfd3', '#d9cdf3', '#c9e8dd'], p.tint)
  );

  // Hay bales in the country fields.
  const bales = scatter(12, -130, 10, { minRoad: 8, minD: 60, xSpread: 36, seed: 41 });
  instanced(
    new THREE.CylinderGeometry(0.6, 0.6, 0.9, 8),
    new THREE.MeshLambertMaterial({ flatShading: true, color: '#f6d88e' }),
    bales,
    () => 0.32,
    (p, d) => {
      d.rotation.set(Math.PI / 2, p.rot, 0);
      d.scale.set(p.s, p.s, p.s);
    }
  );

  // ------------------------------------------------------------- clouds
  const CLOUDS = 6;
  const PUFFS = 4;
  const cloudRng = mulberry32(5);
  const cloudDefs = Array.from({ length: CLOUDS }, (_, i) => {
    const puffs = Array.from({ length: PUFFS }, (_, k) => ({
      ox: (k - 1.5) * 1.9 + (cloudRng() - 0.5) * 0.8,
      oy: (cloudRng() - 0.5) * 0.5,
      oz: (cloudRng() - 0.5) * 1.6,
      s: 1.1 + cloudRng() * 0.7
    }));
    return {
      x0: (i / CLOUDS) * 150 - 75 + cloudRng() * 10,
      z: -20 - i * 78 - cloudRng() * 20,
      y: 18 + cloudRng() * 3.5,
      speed: 0.5 + cloudRng() * 0.45,
      puffList: puffs
    };
  });
  const cloudMat = new THREE.MeshLambertMaterial({
    flatShading: true,
    transparent: true,
    opacity: 0.88
  });
  const cloudMesh = new THREE.InstancedMesh(
    new THREE.IcosahedronGeometry(1.35, 0),
    cloudMat,
    CLOUDS * PUFFS
  );
  cloudMesh.frustumCulled = false;
  const cloudShadowMat = new THREE.MeshBasicMaterial({
    color: '#2b2447',
    transparent: true,
    opacity: 0.11,
    depthWrite: false
  });
  const shadowGeo = new THREE.CircleGeometry(1, 18);
  const cloudShadowMesh = new THREE.InstancedMesh(shadowGeo, cloudShadowMat, CLOUDS);
  cloudShadowMesh.frustumCulled = false;
  scene.add(cloudMesh, cloudShadowMesh);

  // ----------------------------------------------------------- fireflies
  const FIRE_N = 70;
  const fireBase = new Float32Array(FIRE_N * 3);
  {
    const r = mulberry32(303);
    for (let i = 0; i < FIRE_N; i++) {
      const z = -60 - r() * 360;
      const x = (r() * 2 - 1) * 26;
      fireBase[i * 3] = x;
      fireBase[i * 3 + 1] = Math.max(terrainHeight(x, z), 0.8) + 1.6 + r() * 2.2;
      fireBase[i * 3 + 2] = z;
    }
  }
  const fireGeo = new THREE.BufferGeometry();
  fireGeo.setAttribute('position', new THREE.BufferAttribute(fireBase.slice(), 3));
  const fireMat = new THREE.PointsMaterial({
    color: '#ffe7a0',
    size: 0.34,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0,
    depthWrite: false
  });
  const fireflies = new THREE.Points(fireGeo, fireMat);
  fireflies.frustumCulled = false;
  scene.add(fireflies);

  // -------------------------------------------------------------- lights
  const hemi = new THREE.HemisphereLight('#ffe3cf', '#c7b4e2', 1.55);
  const sun = new THREE.DirectionalLight('#ffd0a4', 2.05);
  sun.position.set(26, 48, 18);
  scene.add(hemi, sun);

  // ----------------------------------------------------------------- car
  const car = buildCar();
  scene.add(car.group);

  function buildCar() {
    const g = new THREE.Group();
    const lam = (hex: string, extra: Partial<THREE.MeshLambertMaterialParameters> = {}) =>
      new THREE.MeshLambertMaterial({ color: hex, flatShading: true, ...extra });
    const body = lam('#ef8a76');
    const cream = lam('#fff3e2');
    const glass = lam('#3b2a4a', { emissive: new THREE.Color('#3b2a4a'), emissiveIntensity: 0.25 });
    const tire = lam('#39344e');
    const add = (
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      x: number,
      y: number,
      z: number,
      rx = 0,
      ry = 0,
      rz = 0
    ) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, rz);
      g.add(m);
      return m;
    };
    // Shadow pool
    const shadow = add(
      new THREE.CircleGeometry(1, 18),
      new THREE.MeshBasicMaterial({
        color: '#2a1533',
        transparent: true,
        opacity: 0.24,
        depthWrite: false
      }),
      0.18,
      0.02,
      0.25,
      -Math.PI / 2,
      0,
      0
    );
    shadow.scale.set(1.5, 2.7, 1);
    // Wheels (visible at the corners from above)
    const wheel = new THREE.CylinderGeometry(0.38, 0.38, 0.3, 10);
    for (const [wx, wz] of [
      [-1.02, -1.32],
      [1.02, -1.32],
      [-1.02, 1.36],
      [1.02, 1.36]
    ] as const) {
      add(wheel, tire, wx, 0.38, wz, 0, 0, Math.PI / 2);
    }
    // Lower body, hood and trunk
    add(new THREE.BoxGeometry(2.0, 0.52, 4.3), body, 0, 0.62, 0);
    add(new THREE.BoxGeometry(1.82, 0.2, 1.2), body, 0, 0.96, -1.42);
    add(new THREE.BoxGeometry(1.82, 0.2, 0.86), body, 0, 0.96, 1.6);
    // Racing stripe (front to back)
    add(new THREE.BoxGeometry(0.44, 0.03, 1.2), cream, 0, 1.075, -1.42);
    add(new THREE.BoxGeometry(0.44, 0.03, 0.86), cream, 0, 1.075, 1.6);
    // Greenhouse: glass base + cream roof
    add(new THREE.BoxGeometry(1.76, 0.42, 2.1), glass, 0, 1.06, 0.12);
    add(new THREE.BoxGeometry(1.46, 0.1, 1.42), cream, 0, 1.3, 0.16);
    add(new THREE.BoxGeometry(0.44, 0.02, 1.42), body, 0, 1.355, 0.16);
    // Bumpers
    add(new THREE.BoxGeometry(2.06, 0.24, 0.28), cream, 0, 0.5, -2.1);
    add(new THREE.BoxGeometry(2.06, 0.24, 0.28), cream, 0, 0.5, 2.1);
    // Headlights + taillights (unlit so they glow at night)
    const headMat = new THREE.MeshBasicMaterial({ color: '#ffe9a8' });
    const tailMat = new THREE.MeshBasicMaterial({ color: '#f26d7d' });
    for (const sx of [-0.66, 0.66]) {
      add(new THREE.BoxGeometry(0.42, 0.16, 0.1), headMat, sx, 0.72, -2.18);
      add(new THREE.BoxGeometry(0.42, 0.14, 0.1), tailMat, sx, 0.72, 2.18);
    }
    // Headlight beams on the road (opacity driven by night)
    const beamMat = new THREE.MeshBasicMaterial({
      color: '#ffe9a8',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    for (const sx of [-0.62, 0.62]) {
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 0.2, 8.0, 14, 1, true), beamMat);
      beam.position.set(sx * 0.92, 0.16, -6.2);
      beam.rotation.x = -Math.PI / 2;
      g.add(beam);
    }
    return { group: g, beamMat };
  }

  // -------------------------------------------------------- time of day
  const keyColors = DAY_KEYS.map((k) => ({
    dir: new THREE.Color(k.dir),
    sky: new THREE.Color(k.sky),
    gnd: new THREE.Color(k.gnd),
    bg: new THREE.Color(k.bg)
  }));
  const cur = {
    dir: new THREE.Color(),
    sky: new THREE.Color(),
    gnd: new THREE.Color(),
    bg: new THREE.Color(),
    di: 2,
    hi: 1.6,
    dawn: 1,
    dusk: 0,
    night: 0
  };
  function sampleDay(p: number) {
    let i = 0;
    while (i < DAY_KEYS.length - 2 && p > DAY_KEYS[i + 1]!.p) i++;
    const a = DAY_KEYS[i]!;
    const b = DAY_KEYS[i + 1]!;
    const t = clamp01((p - a.p) / (b.p - a.p));
    const ka = keyColors[i]!;
    const kb = keyColors[i + 1]!;
    cur.dir.lerpColors(ka.dir, kb.dir, t);
    cur.sky.lerpColors(ka.sky, kb.sky, t);
    cur.gnd.lerpColors(ka.gnd, kb.gnd, t);
    cur.bg.lerpColors(ka.bg, kb.bg, t);
    cur.di = a.di + (b.di - a.di) * t;
    cur.hi = a.hi + (b.hi - a.hi) * t;
    cur.dawn = a.dawn + (b.dawn - a.dawn) * t;
    cur.dusk = a.dusk + (b.dusk - a.dusk) * t;
    cur.night = a.night + (b.night - a.night) * t;
  }

  // -------------------------------------------------------------- camera
  // Owner-tunable framing (see settings.ts + the Scene tuner in JourneyScene).
  const settings: JourneySettings = { ...DEFAULT_JOURNEY_SETTINGS, ...(options.settings ?? {}) };
  // Narrow viewports (the full-screen mobile stage) pull the camera up so the
  // horizontal view stays wide and the car rides in the upper third.
  let camK = 1;
  let narrow = false;
  function placeCamera(px: number, pz: number, p: number) {
    // On the coastal finale the camera drifts right so the road stays on the
    // left, the beach runs through the middle and the sea fills the right.
    const cx = px * 0.5 + settings.shift * smooth(0.62, 0.9, p);
    camera.position.set(cx, settings.height * camK, pz + settings.back * camK);
    // On the tall mobile stage aim behind the car so it rides in the top band.
    camera.lookAt(cx, 0.4, pz + (narrow ? -settings.look * camK * 1.45 : settings.look));
  }

  // --------------------------------------------------------------- state
  let targetP = 0;
  let curP = 0;
  let elapsed = 0;
  let width = 1;
  let height = 1;
  let ready = false;
  let disposed = false;
  let raf = 0;
  let lastT = 0;
  let visible = true;
  const cloudM = new THREE.Matrix4();
  const cloudQ = new THREE.Quaternion();
  const cloudS = new THREE.Vector3();
  const cloudP = new THREE.Vector3();
  const flatQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));

  function readScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    targetP = max > 0 ? clamp01(window.scrollY / max) : 0;
  }

  function resize() {
    const r = stage.getBoundingClientRect();
    width = Math.max(1, Math.round(r.width));
    height = Math.max(1, Math.round(r.height));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camK = Math.min(1.9, Math.max(1, 0.92 / camera.aspect));
    narrow = camera.aspect < 0.8;
    camera.fov = settings.fov;
    camera.updateProjectionMatrix();
  }

  function updateGrade(p: number) {
    const t = clamp01(p / 0.82);
    const sunO = 1 - smooth(0.7, 0.86, p);
    const moonO = smooth(0.76, 0.92, p);
    stage.style.setProperty('--dawn', cur.dawn.toFixed(3));
    stage.style.setProperty('--dusk', cur.dusk.toFixed(3));
    stage.style.setProperty('--night', cur.night.toFixed(3));
    stage.style.setProperty('--sun-x', (26 + 58 * t).toFixed(2) + '%');
    stage.style.setProperty('--sun-y', (60 - 4 * 46 * t * (1 - t)).toFixed(2) + '%');
    stage.style.setProperty('--sun-o', sunO.toFixed(3));
    stage.style.setProperty('--moon-x', (73 - 5 * moonO).toFixed(2) + '%');
    stage.style.setProperty('--moon-y', (25 - 12 * moonO).toFixed(2) + '%');
    stage.style.setProperty('--moon-o', moonO.toFixed(3));
  }

  function paint(time: number) {
    const p = curP;
    sampleDay(p);
    scene.background = cur.bg;
    renderer.setClearColor(cur.bg, 1);
    hemi.color.copy(cur.sky);
    hemi.groundColor.copy(cur.gnd);
    hemi.intensity = cur.hi;
    sun.color.copy(cur.dir);
    sun.intensity = cur.di;

    // Car along the arc-length route.
    curve.getPointAt(p, tmpV);
    curve.getTangentAt(p, tmpT);
    const cy = roadBase(p) + CAR_LIFT;
    car.group.position.set(tmpV.x, cy, tmpV.z);
    car.group.rotation.y = Math.atan2(-tmpT.x, -tmpT.z);
    placeCamera(tmpV.x, tmpV.z, p);

    // Night-driven materials.
    car.beamMat.opacity = cur.night * 0.26;
    fireMat.opacity = cur.night * 0.95;
    cloudMat.color.copy(C(PAL.cloudDay)).lerp(C(PAL.cloudNight), cur.night);
    cloudShadowMat.opacity = 0.11 * (1 - cur.night * 0.85);

    // Fireflies drift.
    if (!reduced) {
      const fpos = fireGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < FIRE_N; i++) {
        const bx = fireBase[i * 3]!;
        const by = fireBase[i * 3 + 1]!;
        const bz = fireBase[i * 3 + 2]!;
        fpos.setXYZ(
          i,
          bx + Math.sin(time * 0.6 + i * 1.7) * 0.9,
          by + Math.sin(time * 0.9 + i * 2.3) * 0.35,
          bz + Math.cos(time * 0.5 + i) * 0.9
        );
      }
      fpos.needsUpdate = true;
    }

    // Sea swell.
    if (!reduced) {
      for (let i = 0; i < seaPos.count; i++) {
        const sx = seaPos.getX(i);
        const sz = seaPos.getZ(i) + SEA_CZ;
        seaPos.setY(
          i,
          0.04 + 0.13 * Math.sin(sx * 0.16 + time * 0.85) + 0.08 * Math.sin(sz * 0.23 - time * 0.6)
        );
      }
      seaPos.needsUpdate = true;
    }

    // Cloud drift + ground shadows.
    for (let c = 0; c < CLOUDS; c++) {
      const def = cloudDefs[c]!;
      const cx = ((((def.x0 + 75 + (reduced ? 0 : time * def.speed)) % 150) + 150) % 150) - 75;
      for (let k = 0; k < PUFFS; k++) {
        const puff = def.puffList[k]!;
        cloudP.set(cx + puff.ox, def.y + puff.oy, def.z + puff.oz);
        cloudS.set(puff.s * 1.15, puff.s * 0.42, puff.s * 0.85);
        cloudM.compose(cloudP, cloudQ, cloudS);
        cloudMesh.setMatrixAt(c * PUFFS + k, cloudM);
      }
      cloudP.set(cx + 1.4, terrainHeight(cx + 1.4, def.z + 1.0) + 0.35, def.z + 1.0);
      cloudS.set(5.6, 4.4, 1);
      cloudM.compose(cloudP, flatQ, cloudS);
      cloudShadowMesh.setMatrixAt(c, cloudM);
    }
    cloudMesh.instanceMatrix.needsUpdate = true;
    cloudShadowMesh.instanceMatrix.needsUpdate = true;

    updateGrade(p);
    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      options.onReady?.();
    }
  }

  function tick(now: number) {
    raf = 0;
    if (disposed) return;
    const dt = lastT ? Math.min(64, now - lastT) : 16.7;
    lastT = now;
    elapsed += dt / 1000;
    // Follow the scroll target smoothly (~120ms time constant).
    curP += (targetP - curP) * (1 - Math.exp(-dt / 120));
    if (Math.abs(targetP - curP) < 0.0004) curP = targetP;
    if (visible) paint(elapsed);
    raf = requestAnimationFrame(tick);
  }

  function onScroll() {
    readScroll();
    if (reduced) {
      curP = targetP;
      paint(elapsed);
    }
  }
  function onResize() {
    resize();
    paint(elapsed);
  }
  function onVisibility() {
    if (document.hidden) visible = false;
    else {
      visible = true;
      readScroll();
    }
  }

  resize();
  readScroll();
  curP = targetP;
  paint(0);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', onVisibility);
  if (!reduced) {
    lastT = 0;
    raf = requestAnimationFrame(tick);
  }
  // Re-evaluate once layout settles (fonts/images can change page height).
  const settle = window.setTimeout(() => {
    readScroll();
    if (reduced) {
      curP = targetP;
      paint(elapsed);
    }
  }, 600);

  return {
    setSettings(next: Partial<JourneySettings>) {
      (Object.keys(settings) as (keyof JourneySettings)[]).forEach((key) => {
        const v = next[key];
        if (typeof v === 'number') settings[key] = clampSetting(key, v);
      });
      camera.fov = settings.fov;
      camera.updateProjectionMatrix();
      if (disposed) return;
      if (reduced) paint(elapsed);
      // The rAF loop picks the new framing up on its next frame otherwise.
    },
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      scene.traverse((o: THREE.Object3D) => {
        const mesh = o as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat?.dispose();
      });
      renderer.dispose();
    }
  };
}
