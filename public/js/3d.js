import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { $, $$, addStrings, DEFAULT_ITEMS, initLang, onLang, rs, t } from "./common.js";

addStrings({
  n_3d: ["3D Maize", "تھری ڈی مکئی", "3D Makai"],
  m3d_h: ["Interactive 3D Maize", "انٹرایکٹو تھری ڈی مکئی", "Interactive 3D Makai"],
  m3d_p: ["Rotate, peel the husks, tap kernels, and inspect whole, cracked, and ground maize.", "گھمائیں، چھلکا اتاریں، دانوں پر کلک کریں اور ثابت، دلیہ یا پاؤڈر مکئی دیکھیں۔", "Ghumayein, chhilka utarein, daanon par click karein aur sabut, dalya ya powder makai dekhein."],
  m3d_stage_cob: ["Whole Maize Cob", "ثابت مکئی کا بھٹہ", "Sabut Makai Bhutta"],
  m3d_stage_grain: ["Shelled Maize Grain", "ثابت مکئی کے دانے", "Sabut Makai Daane"],
  m3d_stage_dalya: ["Cracked Maize (Dalya)", "مکئی دلیہ", "Makai Dalya"],
  m3d_stage_powder: ["Ground Maize Powder", "مکئی پاؤڈر", "Makai Powder"],
  m3d_tap_hint: ["Tap kernels to pop", "دانوں پر کلک کریں", "Daanon par click karein"],
  m3d_popped: ["kernels popped", "دانے اچھلے", "daane uchhle"],
  m3d_controls: ["Drag to rotate · Scroll to zoom · Click maize to interact", "گھمانے کے لیے کھینچیں · زوم کریں · مکئی پر کلک کریں", "Ghumane ke liye drag karein · Zoom karein · Makai par click karein"],
  m3d_form: ["Maize Form", "مکئی کی قسم", "Makai ki Qism"],
  m3d_m_cob: ["Whole Cob", "ثابت بھٹہ", "Sabut Bhutta"],
  m3d_m_grain: ["Shelled Grain", "ثابت دانے", "Sabut Daane"],
  m3d_m_dalya: ["Cracked (Dalya)", "مکئی دلیہ", "Makai Dalya"],
  m3d_m_powder: ["Ground Powder", "مکئی پاؤڈر", "Makai Powder"],
  m3d_interact: ["Controls", "کنٹرولز", "Controls"],
  m3d_peel: ["Peel Husk", "چھلکا کھولیں", "Chhilka Kholein"],
  m3d_explode: ["Explode Layers", "حصے الگ کریں", "Hisse Alag Karein"],
  m3d_spin: ["Auto Rotate", "خودکار گھماؤ", "Auto Rotate"],
  m3d_ripple: ["Ripple Wave", "لہر چلائیں", "Wave Chalayein"],
  m3d_reset: ["Reset View", "ری سیٹ", "Reset"],
  m3d_nutr: ["Maize Feed Profile", "مکئی کی غذائیت", "Makai Feed Profile"],
  m3d_rate: ["Today's Rate", "آج کا ریٹ", "Aaj ka Rate"],
  m3d_bag: ["Standard Bag", "بوری وزن", "Bori Wazan"],
  m3d_err_h: ["3D view unavailable", "تھری ڈی دستیاب نہیں", "3D view unavailable"],
  m3d_err_p: ["Please enable WebGL or check your internet connection.", "براہ کرم WebGL یا انٹرنیٹ چیک کریں۔", "WebGL ya internet connection check karein."],
  tagline: ["Livestock & Dairy Feed Raw Material Supplier", "مویشی اور ڈیری فیڈ خام مال سپلائر", "Maveshi aur Dairy Feed Raw Material Supplier"],
  h_admin: ["Admin", "ایڈمن", "Admin"],
});

initLang();

/* ---------- Load live maize rate from API (fallback to defaults) ---------- */
async function loadMaizeStats() {
  let items = DEFAULT_ITEMS;
  try {
    const r = await fetch("/api/items");
    if (r.ok) {
      const d = await r.json();
      if (Array.isArray(d.items) && d.items.length) items = d.items;
    }
  } catch { /* use defaults */ }
  const makai = items.find((x) => x.id === "makai") || DEFAULT_ITEMS.find((x) => x.id === "makai");
  if (!makai) return;
  $("#stat-rate").textContent = makai.cash > 0 ? `${rs(makai.cash)} / ${makai.mode === "bag" ? "bori" : "kg"}` : t("c_pending");
  $("#stat-bag").textContent = `${makai.bagKg || 40} kg`;
  $("#stat-tdn").textContent = makai.tdn ? `${makai.tdn}%` : "—";
  $("#stat-cp").textContent = makai.cp ? `${makai.cp}%` : "—";
}
loadMaizeStats();
onLang(() => {
  updateModeHud();
  loadMaizeStats();
});

/* ---------- 3D Maize Scene ---------- */
const canvas = $("#canvas3d");
const errBox = $("#webgl-err");

let renderer, scene, camera, controls;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
} catch {
  errBox.hidden = false;
  throw new Error("WebGL unavailable");
}

scene = new THREE.Scene();
camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
camera.position.set(0, 1.4, 7.2);

controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 3.2;
controls.maxDistance = 13;
controls.autoRotate = true;
controls.autoRotateSpeed = 1.4;

/* Lighting */
scene.add(new THREE.AmbientLight(0xfff5db, 0.75));
const keyLight = new THREE.DirectionalLight(0xfff1c9, 2.2);
keyLight.position.set(5, 8, 6);
keyLight.castShadow = true;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x6bd490, 1.1);
rimLight.position.set(-6, 3, -5);
scene.add(rimLight);

const fillLight = new THREE.PointLight(0xe3ae2b, 1.2, 18);
fillLight.position.set(0, -4, 3);
scene.add(fillLight);

/* Groups */
const rootGroup = new THREE.Group();
scene.add(rootGroup);

/* 1. Central Cob Core */
const coreGeo = new THREE.CylinderGeometry(0.46, 0.58, 4.1, 24, 1);
const coreMat = new THREE.MeshStandardMaterial({ color: 0xf4e3b2, roughness: 0.85, metalness: 0.02 });
const cobCore = new THREE.Mesh(coreGeo, coreMat);
cobCore.castShadow = true;
cobCore.receiveShadow = true;
rootGroup.add(cobCore);

/* Stem at bottom */
const stemGeo = new THREE.CylinderGeometry(0.24, 0.3, 0.85, 14);
const stemMat = new THREE.MeshStandardMaterial({ color: 0x4c7c3b, roughness: 0.8 });
const stem = new THREE.Mesh(stemGeo, stemMat);
stem.position.y = -2.35;
rootGroup.add(stem);

/* 2. Individual 3D Maize Kernels */
const kernelGroup = new THREE.Group();
rootGroup.add(kernelGroup);

const kernelGeo = new THREE.SphereGeometry(0.145, 14, 12);
kernelGeo.scale(1.05, 0.86, 1.22);

const KERNEL_COLORS = [0xe3ae2b, 0xf2c144, 0xd89c1c, 0xf6cf65, 0xe8b532];
const kernelMats = KERNEL_COLORS.map((c) => new THREE.MeshStandardMaterial({
  color: c,
  roughness: 0.28,
  metalness: 0.06,
}));

const kernels = [];
const ROWS = 22;
const COLS = 16;

for (let r = 0; r < ROWS; r++) {
  const tRow = r / (ROWS - 1);
  const y = -1.78 + tRow * 3.56;
  const taper = 1 - Math.pow(Math.max(0, (tRow - 0.55) / 0.45), 1.8) * 0.28 - Math.pow(Math.max(0, (0.25 - tRow) / 0.25), 1.6) * 0.1;
  const radius = 0.62 * taper;
  const rowTwist = r * 0.19;

  for (let c = 0; c < COLS; c++) {
    const angle = (c / COLS) * Math.PI * 2 + rowTwist;
    const mat = kernelMats[(r * 7 + c * 3) % kernelMats.length].clone();
    const mesh = new THREE.Mesh(kernelGeo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    const bx = Math.cos(angle) * radius;
    const bz = Math.sin(angle) * radius;
    mesh.position.set(bx, y, bz);
    mesh.lookAt(bx * 2, y, bz * 2);

    // Precompute scatter positions for Shelled Grain / Dalya / Powder modes
    const seed1 = Math.sin(r * 12.9898 + c * 78.233) * 43758.5453;
    const rand1 = seed1 - Math.floor(seed1);
    const seed2 = Math.sin(r * 39.123 + c * 17.71) * 21345.123;
    const rand2 = seed2 - Math.floor(seed2);

    mesh.userData = {
      basePos: new THREE.Vector3(bx, y, bz),
      normal: new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle)).normalize(),
      angle,
      y,
      tRow,
      pop: 0,
      popVel: 0,
      scatterPos: new THREE.Vector3(
        (rand1 - 0.5) * 4.4,
        (rand2 - 0.5) * 3.8,
        Math.sin(angle + rand1 * 6) * (1.2 + rand2 * 1.8)
      ),
      phase: rand1 * Math.PI * 2,
    };

    kernelGroup.add(mesh);
    kernels.push(mesh);
  }
}

/* 3. Green Husk Leaves (Chhilka) */
const huskGroup = new THREE.Group();
rootGroup.add(huskGroup);

function createHuskLeaf(index, total) {
  const pivot = new THREE.Group();
  const angle = (index / total) * Math.PI * 2 + (index % 2 ? 0.12 : 0);
  pivot.rotation.y = angle;

  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(0.55, 1.4, 0.36, 3.2);
  shape.quadraticCurveTo(0.08, 4.35, 0, 4.65);
  shape.quadraticCurveTo(-0.08, 4.35, -0.36, 3.2);
  shape.quadraticCurveTo(-0.55, 1.4, 0, 0);

  const geo = new THREE.ShapeGeometry(shape, 16);
  // Curve leaf slightly around cob
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const curveZ = -Math.pow(x, 2) * 0.45 + Math.sin((y / 4.65) * Math.PI) * 0.12;
    pos.setZ(i, curveZ);
  }
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    color: index % 2 === 0 ? 0x3b7d3c : 0x4d9447,
    roughness: 0.62,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });

  const leaf = new THREE.Mesh(geo, mat);
  leaf.position.set(0, -2.05, 0.72 + (index % 2) * 0.06);
  pivot.add(leaf);
  huskGroup.add(pivot);
  return { pivot, leaf, baseZ: leaf.position.z };
}

const husks = Array.from({ length: 6 }, (_, i) => createHuskLeaf(i, 6));

/* 4. Corn Silk (Baal) at top */
const silkGroup = new THREE.Group();
silkGroup.position.y = 1.95;
rootGroup.add(silkGroup);
const silkMat = new THREE.LineBasicMaterial({ color: 0xf0d68a, transparent: true, opacity: 0.78 });
for (let i = 0; i < 28; i++) {
  const a = (i / 28) * Math.PI * 2;
  const r = 0.08 + (i % 4) * 0.06;
  const pts = [
    new THREE.Vector3(Math.cos(a) * r, -0.1, Math.sin(a) * r),
    new THREE.Vector3(Math.cos(a) * (r + 0.14), 0.35, Math.sin(a) * (r + 0.14)),
    new THREE.Vector3(Math.cos(a + 0.4) * (r + 0.25), 0.72 + (i % 3) * 0.12, Math.sin(a + 0.4) * (r + 0.25)),
  ];
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  silkGroup.add(new THREE.Line(geo, silkMat));
}

/* 5. Dalya & Powder Particle Clouds */
function createParticleCloud(count, size, color) {
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const rad = 0.4 + Math.random() * 2.2;
    positions[i * 3] = Math.cos(theta) * rad;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
    positions[i * 3 + 2] = Math.sin(theta) * rad;
    speeds[i] = 0.4 + Math.random() * 1.2;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
  const mat = new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.92, sizeAttenuation: true });
  const pts = new THREE.Points(geo, mat);
  pts.visible = false;
  rootGroup.add(pts);
  return pts;
}

const dalyaCloud = createParticleCloud(480, 0.14, 0xe8b532);
const powderCloud = createParticleCloud(1400, 0.06, 0xf7db7c);

/* ---------- State & UI Controls ---------- */
let mode = "cob"; // cob | grain | dalya | powder
let peelAmount = 0.35;
let explodeAmount = 0;
let poppedCount = 0;
let rippleTime = -10;

const peelInput = $("#peel");
const explodeInput = $("#explode");
const peelVal = $("#peel-val");
const explodeVal = $("#explode-val");
const btnSpin = $("#btn-spin");
const hudSub = $("#hud-sub");
const hudInfo = $("#hud-info b");
const hudPop = $("#hud-pop");
const popCountEl = $("#pop-count");

function updateModeHud() {
  const keyMap = {
    cob: "m3d_stage_cob",
    grain: "m3d_stage_grain",
    dalya: "m3d_stage_dalya",
    powder: "m3d_stage_powder",
  };
  hudInfo.dataset.t = keyMap[mode];
  hudInfo.textContent = t(keyMap[mode]);
  hudSub.textContent = t("m3d_tap_hint");
}

function setMode(next) {
  mode = next;
  $$(".m3d-mode").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
  const isCob = mode === "cob";
  cobCore.visible = isCob;
  stem.visible = isCob;
  huskGroup.visible = isCob;
  silkGroup.visible = isCob;
  kernelGroup.visible = mode === "cob" || mode === "grain";
  dalyaCloud.visible = mode === "dalya";
  powderCloud.visible = mode === "powder";
  peelInput.disabled = !isCob;
  updateModeHud();
}

$$(".m3d-mode").forEach((btn) => btn.addEventListener("click", () => setMode(btn.dataset.mode)));

peelInput.addEventListener("input", () => {
  peelAmount = Number(peelInput.value) / 100;
  peelVal.textContent = `${peelInput.value}%`;
});

explodeInput.addEventListener("input", () => {
  explodeAmount = Number(explodeInput.value) / 100;
  explodeVal.textContent = `${explodeInput.value}%`;
});

btnSpin.addEventListener("click", () => {
  controls.autoRotate = !controls.autoRotate;
  btnSpin.setAttribute("aria-pressed", String(controls.autoRotate));
});

$("#btn-ripple").addEventListener("click", () => {
  rippleTime = performance.now() * 0.001;
});

$("#btn-reset").addEventListener("click", () => {
  camera.position.set(0, 1.4, 7.2);
  controls.target.set(0, 0, 0);
  controls.update();
  peelAmount = 0.35;
  explodeAmount = 0;
  peelInput.value = "35";
  explodeInput.value = "0";
  peelVal.textContent = "35%";
  explodeVal.textContent = "0%";
  setMode("cob");
});

/* ---------- Raycasting (Click/Tap Kernels) ---------- */
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPos = { x: 0, y: 0 };

canvas.addEventListener("pointerdown", (e) => {
  downPos = { x: e.clientX, y: e.clientY };
});

canvas.addEventListener("pointerup", (e) => {
  const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
  if (dist > 8) return; // drag, not click

  const rect = canvas.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  if (kernelGroup.visible) {
    const hits = raycaster.intersectObjects(kernels, false);
    if (hits.length) {
      const hitMesh = hits[0].object;
      const hitPos = hitMesh.position;
      kernels.forEach((k) => {
        const d = k.position.distanceTo(hitPos);
        if (d < 0.75) {
          k.userData.popVel += (1 - d / 0.75) * 0.14;
        }
      });
      hitMesh.material.emissive.setHex(0x5a3e00);
      setTimeout(() => hitMesh.material.emissive.setHex(0x000000), 260);
      poppedCount += 1;
      popCountEl.textContent = String(poppedCount);
      hudPop.hidden = false;
    }
  } else {
    rippleTime = performance.now() * 0.001;
  }
});

/* ---------- Resize & Animation Loop ---------- */
function resize() {
  const box = canvas.parentElement;
  const w = box.clientWidth;
  const h = box.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);
resize();

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const now = performance.now() * 0.001;

  // Husk peel + explode animation
  husks.forEach((h, idx) => {
    const targetTilt = 0.08 + peelAmount * 1.18 + explodeAmount * 0.35;
    h.leaf.rotation.x += (targetTilt - h.leaf.rotation.x) * 0.12;
    const targetZ = h.baseZ + explodeAmount * (0.9 + (idx % 2) * 0.2);
    h.leaf.position.z += (targetZ - h.leaf.position.z) * 0.12;
  });

  // Gentle cob float
  rootGroup.position.y = Math.sin(now * 1.3) * 0.08;

  // Kernels update (cob vs shelled grain + pop spring + ripple)
  if (kernelGroup.visible) {
    const rippleAge = now - rippleTime;
    for (let i = 0; i < kernels.length; i++) {
      const k = kernels[i];
      const u = k.userData;

      // Spring physics for popped kernels
      if (u.pop > 0.0005 || Math.abs(u.popVel) > 0.0005) {
        u.pop += u.popVel;
        u.popVel -= u.pop * 0.18;
        u.popVel *= 0.84;
        if (u.pop < 0) { u.pop = 0; u.popVel = 0; }
      }

      // Ripple wave along cob
      let wave = 0;
      if (rippleAge >= 0 && rippleAge < 2.2) {
        const waveY = -2.2 + rippleAge * 2.4;
        const dist = Math.abs(u.y - waveY);
        if (dist < 0.65) wave = Math.cos((dist / 0.65) * Math.PI * 0.5) * 0.22;
      }

      if (mode === "cob") {
        const offset = explodeAmount * 0.55 + u.pop + wave;
        const tx = u.basePos.x + u.normal.x * offset;
        const ty = u.basePos.y;
        const tz = u.basePos.z + u.normal.z * offset;
        k.position.x += (tx - k.position.x) * 0.16;
        k.position.y += (ty - k.position.y) * 0.16;
        k.position.z += (tz - k.position.z) * 0.16;
        k.scale.setScalar(1 + u.pop * 0.5);
      } else {
        // Shelled grain floating cloud
        const floatY = Math.sin(now * 1.6 + u.phase) * 0.18;
        const tx = u.scatterPos.x * (1 + explodeAmount * 0.5) + u.normal.x * u.pop;
        const ty = u.scatterPos.y + floatY;
        const tz = u.scatterPos.z * (1 + explodeAmount * 0.5) + u.normal.z * u.pop;
        k.position.x += (tx - k.position.x) * 0.08;
        k.position.y += (ty - k.position.y) * 0.08;
        k.position.z += (tz - k.position.z) * 0.08;
        k.rotation.x += dt * 0.9;
        k.rotation.y += dt * 1.1;
      }
    }
  }

  // Particle clouds rotation for Dalya & Powder
  if (dalyaCloud.visible) {
    dalyaCloud.rotation.y += dt * 0.45;
    dalyaCloud.scale.setScalar(1 + explodeAmount * 0.4);
  }
  if (powderCloud.visible) {
    powderCloud.rotation.y -= dt * 0.35;
    powderCloud.scale.setScalar(1 + explodeAmount * 0.45);
  }

  controls.update();
  renderer.render(scene, camera);
}
animate();
