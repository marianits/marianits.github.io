// A waving 3D lucky cat built from simple shapes with Three.js.
// Toon shading + dark "inverted hull" outlines give it a flat, printed look.
import * as THREE from "./vendor/three.module.min.js";

const canvas = document.getElementById("cat");
const C = {
  fur: 0x17121c, white: 0xffffff, blood: 0x9c0f4c, fruit: 0xd97352, opal: 0x6850ad,
  thorn: 0x2d1036, gold: 0xe8b04a, pink: 0xf08fa8,
};
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ── Renderer / scene / camera ──────────────────────────────
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
camera.position.set(0, 1.2, 10.5);
camera.lookAt(0, 0.75, 0);

scene.add(new THREE.AmbientLight(0xffffff, 1.6));
const key = new THREE.DirectionalLight(0xffffff, 2.2);
key.position.set(3, 5, 6);
scene.add(key);

// 3-step toon ramp
const ramp = new THREE.DataTexture(new Uint8Array([120, 120, 120, 255, 200, 200, 200, 255, 255, 255, 255, 255]), 3, 1);
ramp.minFilter = ramp.magFilter = THREE.NearestFilter;
ramp.needsUpdate = true;

const mat = (color) => new THREE.MeshToonMaterial({ color, gradientMap: ramp });
const outlineMat = new THREE.MeshBasicMaterial({ color: C.thorn, side: THREE.BackSide });

function part(geo, color, { pos = [0, 0, 0], scale = [1, 1, 1], rot = [0, 0, 0], outline = 0.035 } = {}) {
  const m = new THREE.Mesh(geo, mat(color));
  m.position.set(...pos);
  m.scale.set(...scale);
  m.rotation.set(...rot);
  if (outline) {
    const o = new THREE.Mesh(geo, outlineMat);
    o.scale.setScalar(1 + outline);
    m.add(o);
  }
  return m;
}
const sphere = (r = 1, d = 40) => new THREE.SphereGeometry(r, d, d / 2);

// A soft limb: overlapping balls along a curve, so it can bend anywhere
function limb(from, to, count = 18) {
  const balls = Array.from({ length: count }, (_, i) => {
    const b = part(sphere(from + ((to - from) * i) / (count - 1), 24), C.fur);
    cat.add(b);
    return b;
  });
  const curve = new THREE.CubicBezierCurve3();
  return (...points) => {
    [curve.v0, curve.v1, curve.v2, curve.v3].forEach((v, i) => v.set(...points[i]));
    balls.forEach((b, i) => curve.getPoint(i / (count - 1), b.position));
  };
}

// ── Build the cat ──────────────────────────────────────────
const cat = new THREE.Group();
scene.add(cat);

// Body
const bodyGeo = new THREE.LatheGeometry(
  new THREE.SplineCurve([[0, -1.14], [0.42, -1.1], [0.7, -0.85], [0.72, -0.5], [0.6, 0], [0.47, 0.5], [0.42, 1]].map((p) => new THREE.Vector2(...p))).getPoints(48), 48);
cat.add(part(bodyGeo, C.fur, { scale: [1, 1, 0.9] }));
// Feet
for (const x of [-0.33, 0.33]) {
  const foot = part(sphere(0.3), C.fur, { pos: [x, -1.05, 0.55], scale: [1, 0.55, 1.1] });
  cat.add(foot);
  for (const t of [-0.12, 0, 0.12]) foot.add(part(sphere(0.05, 12), C.pink, { pos: [t, 0.2, 0.28], outline: 0 }));
}
// Tail
const poseTail = limb(0.14, 0.1, 44);

// Collar + bell
cat.add(part(new THREE.TorusGeometry(0.47, 0.08, 16, 48), C.blood, { pos: [0, 0.82, 0.05], rot: [Math.PI / 2 - 0.12, 0, 0], scale: [1.1, 1, 1] }));
const bell = part(sphere(0.17, 24), C.gold, { pos: [0, 0.62, 0.6] });
bell.add(part(sphere(0.03, 8), C.thorn, { pos: [0, -0.07, 0.15], outline: 0 }));
cat.add(bell);

// Head
const head = new THREE.Group();
head.position.set(0, 1.55, 0.05);
cat.add(head);
head.add(part(sphere(0.85), C.fur, { scale: [1.18, 0.98, 0.95] }));
// Ears: tall, with soft rounded tips
const earGeo = new THREE.LatheGeometry(
  new THREE.SplineCurve([[0.4, -0.5], [0.34, -0.15], [0.23, 0.2], [0.11, 0.45], [0, 0.53]].map((p) => new THREE.Vector2(...p))).getPoints(32), 40);
const ears = [], eyes = [];
for (const s of [-1, 1]) {
  const ear = part(earGeo, C.fur, { pos: [0.55 * s, 0.93, -0.05], rot: [0, 0, -0.1 * s], scale: [1, 1.1, 0.6], outline: 0.05 });
  ear.userData.rest = ear.rotation.z;
  head.add(ear);
  ears.push(ear);
}
// Face: big white eyes with small pupils, and a tiny mouth
const flat = (geo, color) => new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color }));
for (const s of [-1, 1]) {
  const eye = new THREE.Group();
  eye.position.set(0.41 * s, 0.02, 0.7);
  eye.rotation.y = 0.38 * s;
  const white = flat(sphere(0.29), C.white);
  white.scale.set(1, 1.08, 0.3);
  const pupil = flat(sphere(0.075, 24), C.fur);
  pupil.position.set(-0.05 * s, 0, 0.08);
  pupil.scale.set(0.85, 1.45, 0.3);
  const smile = flat(new THREE.TorusGeometry(0.2, 0.035, 10, 32, Math.PI), C.white); // happy closed eye
  smile.position.set(0, -0.08, 0.1);
  eye.add(white, pupil, smile);
  eye.userData = { open: [white, pupil], smile };
  head.add(eye);
  eyes.push(eye);
  // Whiskers stick out from the cheeks
  for (const [y, tilt] of [[-0.2, 0.06], [-0.3, -0.16], [-0.4, -0.4]]) {
    const w = flat(new THREE.CapsuleGeometry(0.014, 0.42, 4, 8).rotateZ(Math.PI / 2).translate(0.21, 0, 0), C.fur);
    w.position.set(0.88 * s, y, 0.3);
    w.rotation.z = s > 0 ? tilt : Math.PI - tilt;
    head.add(w);
  }
}
const mouth = flat(sphere(0.05, 16), C.white);
mouth.position.set(0, -0.2, 0.79);
mouth.scale.set(1.3, 0.55, 0.4);
head.add(mouth);

// Waving arm: bends at the elbow, and the paw trails behind
const poseArm = limb(0.2, 0.18, 28);
const paw = part(sphere(0.3), C.fur, { pos: [-0.2, 0.98, 0.02], scale: [1, 1.05, 0.85] });
for (const [x, y] of [[-0.12, 0.1], [0, 0.15], [0.12, 0.1]]) paw.add(part(sphere(0.055, 12), C.pink, { pos: [x, y, 0.24], scale: [1, 1.3, 0.5], outline: 0 }));
paw.add(part(sphere(0.11, 16), C.pink, { pos: [0, -0.05, 0.25], scale: [1.2, 1, 0.4], outline: 0 }));
cat.add(paw);

// Other arm rests softly on the tummy
limb(0.18, 0.17)([0.36, 0.42, 0.15], [0.6, 0.2, 0.2], [0.66, -0.35, 0.4], [0.3, -0.32, 0.62]);

// ── Floating sparkles (the ✦ from the palette card) ────────
const starShape = new THREE.Shape();
for (let i = 0; i < 8; i++) {
  const r = i % 2 ? 0.28 : 1, a = (i / 8) * Math.PI * 2 + Math.PI / 2;
  i ? starShape.lineTo(Math.cos(a) * r, Math.sin(a) * r) : starShape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
}
const starGeo = new THREE.ShapeGeometry(starShape);
const sparkles = [];
const palette = [C.fruit, C.opal, C.blood];
for (let i = 0; i < 7; i++) {
  const s = new THREE.Mesh(starGeo, new THREE.MeshBasicMaterial({ color: palette[i % 3], transparent: true }));
  const a = (i / 7) * Math.PI * 2;
  s.userData = { a, r: 2.3 + (i % 2) * 0.4, y: 0.2 + (i % 3) * 0.9, speed: 0.15 + (i % 3) * 0.05, size: 0.1 + (i % 3) * 0.05 };
  s.scale.setScalar(s.userData.size);
  scene.add(s);
  sparkles.push(s);
}

// Burst stars when petted
const bursts = [];
function burst() {
  for (let i = 0; i < 10; i++) {
    const s = new THREE.Mesh(starGeo, new THREE.MeshBasicMaterial({ color: palette[i % 3], transparent: true }));
    s.position.set(0, 2.2, 0.5);
    s.userData = { v: new THREE.Vector3((Math.random() - 0.5) * 3, 2 + Math.random() * 2, (Math.random() - 0.2) * 2), life: 1 };
    s.scale.setScalar(0.12);
    scene.add(s);
    bursts.push(s);
  }
}

// ── Interaction: drag to spin, click to pet, head follows pointer ──
let targetRot = -0.25, dragging = false, lastX = 0, moved = 0, petT = 0;
const lookAt = new THREE.Vector2();
canvas.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; moved = 0; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  const dx = e.clientX - lastX;
  lastX = e.clientX; moved += Math.abs(dx);
  targetRot += dx * 0.012;
});
canvas.addEventListener("pointerup", () => {
  dragging = false;
  if (moved < 5) { petT = 1; burst(); }
});
addEventListener("pointermove", (e) => {
  const r = canvas.getBoundingClientRect();
  lookAt.set(((e.clientX - r.left) / r.width - 0.5) * 2, ((e.clientY - r.top) / r.height - 0.5) * 2);
});

// ── Resize + loop ──────────────────────────────────────────
function resize() {
  const { clientWidth: w, clientHeight: h } = canvas;
  if (canvas.width !== Math.floor(w * renderer.getPixelRatio())) {
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
}

const clock = new THREE.Clock();
let rot = targetRot, lid = 1, nextBlink = 2.5;
renderer.setAnimationLoop(() => {
  resize();
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;
  const speed = reduceMotion ? 0.35 : 1;

  // Everything follows one slow sway; each part lags a little behind the last
  const sway = t * 1.3 * speed;
  const wave = t * 2.5 * speed;

  // Waving arm: the forearm follows the shoulder, the paw follows the forearm
  const a1 = 1.25 + Math.sin(wave) * 0.12, a2 = 0.5 + Math.sin(wave - 0.6) * 0.36;
  const ex = -0.36 - Math.sin(a1) * 0.72, ey = 0.36 + Math.cos(a1) * 0.72;
  const hx = ex - Math.sin(a2) * 0.55, hy = ey + Math.cos(a2) * 0.55;
  poseArm([-0.3, 0.42, 0.15], [-0.75, 0.38, 0.22], [ex - 0.08, ey, 0.3], [hx, hy, 0.3]);
  paw.position.set(hx - 0.03, hy + 0.12, 0.32);
  paw.rotation.z = 0.3 + Math.sin(wave - 1.1) * 0.3;

  // Spin with easing; idle slow sway
  if (!dragging) targetRot += Math.sin(t * 0.5) * 0.0008;
  rot += (targetRot - rot) * 0.08;
  cat.rotation.y = rot;

  // Head looks toward the pointer
  head.rotation.y += (lookAt.x * 0.35 - head.rotation.y) * 0.06;
  head.rotation.x += (lookAt.y * 0.2 - head.rotation.x) * 0.06;
  head.rotation.z = 0.04 + Math.sin(sway - 0.7) * 0.075;
  ears.forEach((ear, i) => { ear.rotation.z = ear.userData.rest + Math.sin(sway - 1.3 - i * 0.3) * 0.05; });

  // Slow blinks, and happy closed eyes while being petted
  const happy = petT > 0;
  let open = 1;
  if (!happy && t > nextBlink) {
    open = 0.06;
    if (t > nextBlink + 0.16) nextBlink = t + 2.5 + Math.random() * 3.5;
  }
  lid += (open - lid) * Math.min(1, dt * 16);
  for (const eye of eyes) {
    eye.scale.y = happy ? 1 : lid;
    eye.userData.smile.visible = happy;
    for (const m of eye.userData.open) m.visible = !happy;
  }

  // Breathing + pet squash
  petT = Math.max(0, petT - dt * 1.6);
  const squash = Math.sin(petT * Math.PI * 3) * petT * 0.12;
  const breath = Math.sin(t * 1.9 * speed) * 0.018;
  cat.scale.set(1 + squash - breath * 0.6, 1 - squash + breath, 1 + squash - breath * 0.6);
  cat.rotation.z = Math.sin(sway) * 0.04;
  cat.position.x = -1.1 * Math.sin(cat.rotation.z); // sway from the feet, not the waist
  cat.position.y = Math.abs(Math.sin(petT * Math.PI)) * 0.3 - 0.1;
  bell.rotation.z = Math.sin(t * 6) * 0.2 * (0.3 + petT);
  poseTail(
    [0.35, -0.85, -0.45],
    [1.25, -1.05, -0.5],
    [1.05 + Math.sin(sway - 0.5) * 0.22, 0.05, -0.5],
    [1.4 + Math.sin(sway - 1.3) * 0.32, 0.3 + Math.cos(sway - 1.3) * 0.08, -0.45]
  );

  // Sparkles orbit and twinkle
  for (const s of sparkles) {
    const u = s.userData;
    const a = u.a + t * u.speed * speed;
    s.position.set(Math.cos(a) * u.r, u.y + Math.sin(t + u.a) * 0.15, Math.sin(a) * u.r * 0.6 - 0.5);
    s.rotation.z = t * 0.5 + u.a;
    s.scale.setScalar(u.size * (0.8 + Math.sin(t * 2 + u.a * 3) * 0.3));
  }
  for (let i = bursts.length - 1; i >= 0; i--) {
    const s = bursts[i];
    s.userData.life -= dt * 1.1;
    s.userData.v.y -= dt * 5;
    s.position.addScaledVector(s.userData.v, dt);
    s.rotation.z += dt * 4;
    s.material.opacity = Math.max(0, s.userData.life);
    if (s.userData.life <= 0) { scene.remove(s); bursts.splice(i, 1); }
  }

  renderer.render(scene, camera);
});
