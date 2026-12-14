// Générateurs de formes : chaque fonction renvoie `count` positions (x,y,z).
// Les particules passent d'une forme à l'autre et « se reconstruisent ».

const TAU = Math.PI * 2;
const rand = (a = -1, b = 1) => a + Math.random() * (b - a);

function randomInSphere(r: number): [number, number, number] {
  const u = Math.random();
  const v = Math.random();
  const th = u * TAU;
  const ph = Math.acos(2 * v - 1);
  const rr = r * Math.cbrt(Math.random());
  return [rr * Math.sin(ph) * Math.cos(th), rr * Math.sin(ph) * Math.sin(th), rr * Math.cos(ph)];
}

export function chaos(count: number) {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) out.set(randomInSphere(11), i * 3);
  return out;
}

/** Planète : sphère + anneau incliné */
export function planet(count: number) {
  const out = new Float32Array(count * 3);
  const ringTilt = 0.42;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const sphereCount = Math.floor(count * 0.72);
  for (let i = 0; i < count; i++) {
    let x: number, y: number, z: number;
    if (i < sphereCount) {
      const yy = 1 - (i / (sphereCount - 1)) * 2;
      const r = Math.sqrt(1 - yy * yy);
      const th = golden * i;
      const R = 2.05 + rand(-0.03, 0.03);
      x = Math.cos(th) * r * R;
      y = yy * R;
      z = Math.sin(th) * r * R;
    } else {
      const a = Math.random() * TAU;
      const R = 2.9 + Math.pow(Math.random(), 1.6) * 1.3;
      x = Math.cos(a) * R;
      y = rand(-0.03, 0.03);
      z = Math.sin(a) * R;
      // inclinaison de l'anneau
      const y2 = y * Math.cos(ringTilt) - z * Math.sin(ringTilt);
      const z2 = y * Math.sin(ringTilt) + z * Math.cos(ringTilt);
      y = y2;
      z = z2;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

/** Nœud torique (architecture / flux) */
export function torusKnot(count: number) {
  const out = new Float32Array(count * 3);
  const p = 2;
  const q = 3;
  const curve = (t: number) => {
    const r = Math.cos(q * t) + 2;
    return [r * Math.cos(p * t), r * Math.sin(p * t), -Math.sin(q * t)];
  };
  for (let i = 0; i < count; i++) {
    const t = Math.random() * TAU;
    const c = curve(t);
    const c2 = curve(t + 0.001);
    const T = [c2[0] - c[0], c2[1] - c[1], c2[2] - c[2]];
    const tl = Math.hypot(T[0], T[1], T[2]);
    T[0] /= tl; T[1] /= tl; T[2] /= tl;
    // vecteur arbitraire -> base orthonormée
    let N = [T[1], -T[0], 0];
    const nl = Math.hypot(N[0], N[1], N[2]) || 1;
    N = [N[0] / nl, N[1] / nl, N[2] / nl];
    const B = [T[1] * N[2] - T[2] * N[1], T[2] * N[0] - T[0] * N[2], T[0] * N[1] - T[1] * N[0]];
    const a = Math.random() * TAU;
    const tube = 0.42 * (0.85 + Math.random() * 0.15);
    const s = 0.82;
    out[i * 3] = (c[0] + tube * (Math.cos(a) * N[0] + Math.sin(a) * B[0])) * s;
    out[i * 3 + 1] = (c[1] + tube * (Math.cos(a) * N[1] + Math.sin(a) * B[1])) * s;
    out[i * 3 + 2] = (c[2] + tube * (Math.cos(a) * N[2] + Math.sin(a) * B[2])) * s;
  }
  return out;
}

/** Base de données : 3 disques empilés (icône PostgreSQL / SGBD) */
export function database(count: number) {
  const out = new Float32Array(count * 3);
  const R = 1.75;
  const h = 0.72;
  const gap = 0.32;
  const total = 3 * h + 2 * gap;
  for (let i = 0; i < count; i++) {
    const level = Math.floor(Math.random() * 3);
    const y0 = -total / 2 + level * (h + gap);
    const a = Math.random() * TAU;
    const pick = Math.random();
    let x: number, y: number, z: number;
    if (pick < 0.55) {
      // paroi latérale
      x = Math.cos(a) * R;
      z = Math.sin(a) * R;
      y = y0 + Math.random() * h;
    } else if (pick < 0.85) {
      // couvercle (ellipse pleine)
      const rr = R * Math.sqrt(Math.random());
      x = Math.cos(a) * rr;
      z = Math.sin(a) * rr;
      y = y0 + h;
    } else {
      // arêtes nettes
      x = Math.cos(a) * R;
      z = Math.sin(a) * R;
      y = Math.random() < 0.5 ? y0 : y0 + h;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

/** Grille de cubes : microservices */
export function cubes(count: number) {
  const out = new Float32Array(count * 3);
  const n = 3;
  const size = 0.62;
  const spacing = 1.18;
  const off = ((n - 1) * spacing) / 2;
  for (let i = 0; i < count; i++) {
    const cx = Math.floor(Math.random() * n) * spacing - off;
    const cy = Math.floor(Math.random() * n) * spacing - off;
    const cz = Math.floor(Math.random() * n) * spacing - off;
    const hs = size / 2;
    let x: number, y: number, z: number;
    if (Math.random() < 0.7) {
      // arêtes
      const axis = Math.floor(Math.random() * 3);
      const s1 = Math.random() < 0.5 ? -hs : hs;
      const s2 = Math.random() < 0.5 ? -hs : hs;
      const t = rand(-hs, hs);
      if (axis === 0) [x, y, z] = [t, s1, s2];
      else if (axis === 1) [x, y, z] = [s1, t, s2];
      else [x, y, z] = [s1, s2, t];
    } else {
      // faces
      const face = Math.floor(Math.random() * 3);
      const s = Math.random() < 0.5 ? -hs : hs;
      const u = rand(-hs, hs);
      const v = rand(-hs, hs);
      if (face === 0) [x, y, z] = [s, u, v];
      else if (face === 1) [x, y, z] = [u, s, v];
      else [x, y, z] = [u, v, s];
    }
    out[i * 3] = cx + x;
    out[i * 3 + 1] = cy + y;
    out[i * 3 + 2] = cz + z;
  }
  return out;
}

/** Double hélice (parcours / évolution) */
export function helix(count: number) {
  const out = new Float32Array(count * 3);
  const H = 6.2;
  const R = 1.25;
  const turns = 2.4;
  for (let i = 0; i < count; i++) {
    const t = Math.random();
    const a = t * turns * TAU;
    const y = (t - 0.5) * H;
    let x: number, z: number;
    const pick = Math.random();
    if (pick < 0.78) {
      const strand = Math.random() < 0.5 ? 0 : Math.PI;
      const j = 0.09;
      x = Math.cos(a + strand) * R + rand(-j, j);
      z = Math.sin(a + strand) * R + rand(-j, j);
    } else {
      // barreaux
      const step = Math.round(t * 34) / 34;
      const a2 = step * turns * TAU;
      const k = rand(-1, 1);
      x = Math.cos(a2) * R * k;
      z = Math.sin(a2) * R * k;
      out[i * 3 + 1] = (step - 0.5) * H;
      out[i * 3] = x;
      out[i * 3 + 2] = z;
      continue;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  // incliner l'hélice
  const tilt = 0.5;
  for (let i = 0; i < count; i++) {
    const x = out[i * 3];
    const y = out[i * 3 + 1];
    out[i * 3] = x * Math.cos(tilt) - y * Math.sin(tilt);
    out[i * 3 + 1] = x * Math.sin(tilt) + y * Math.cos(tilt);
  }
  return out;
}

/** Galaxie spirale */
export function galaxy(count: number) {
  const out = new Float32Array(count * 3);
  const arms = 4;
  const R = 4.6;
  for (let i = 0; i < count; i++) {
    const r = Math.pow(Math.random(), 1.4) * R;
    const arm = (i % arms) / arms * TAU;
    const spin = r * 1.05;
    const spread = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.55 * (1 + r * 0.25);
    const spread2 = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.55 * (1 + r * 0.25);
    const a = arm + spin;
    const x = Math.cos(a) * r + spread;
    const y = rand(-0.12, 0.12) * (1.2 - r / R) * 2;
    const z = Math.sin(a) * r + spread2;
    // inclinaison pour voir la spirale
    const tilt = 1.05;
    out[i * 3] = x;
    out[i * 3 + 1] = y * Math.cos(tilt) - z * Math.sin(tilt);
    out[i * 3 + 2] = y * Math.sin(tilt) + z * Math.cos(tilt);
  }
  return out;
}
