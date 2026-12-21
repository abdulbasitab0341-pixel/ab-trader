import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { $, $$, addStrings, DEFAULT_ITEMS, initLang, onLang, rs, t } from "./common.js";

addStrings({
  m3d_h: ["3D Farm to Bori", "تھری ڈی فارم سے بوری تک", "3D Farm se Bori tak"],
  m3d_p: ["Tap a plant in the field, drop grains, grind in the machine, and pack into an AB Trader bori.", "کھیت میں فصل پر کلک کریں، دانے گرائیں، مشین میں پیسیں اور اے بی ٹریڈر بوری میں پیک کریں۔", "Khet mein fasal par click karein, daane girayein, machine mein peesein aur AB Trader bori mein pack karein."],
  crop_makai: ["Maize (Makai)", "مکئی", "Makai"],
  crop_gandum: ["Wheat (Gandum)", "گندم", "Gandum"],
  crop_sarso: ["Mustard (Sarso)", "سرسوں", "Sarso"],
  crop_soy: ["Soybean", "سویابین", "Soybean"],
  st_fasal: ["Fasal", "فصل", "Fasal"],
  st_harvest: ["Drop Grains", "دانے گرائیں", "Daane Girayein"],
  st_grind: ["Grind Machine", "چکی مشین", "Chakki Machine"],
  st_pack: ["AB Trader Bori", "اے بی ٹریڈر بوری", "AB Trader Bori"],
  m3d_fallen: ["fallen", "گرے", "gire"],
  m3d_controls: ["Drag to rotate · Pinch/Scroll to zoom · Tap 3D objects to interact", "گھمانے کے لیے کھینچیں · زوم کریں · تھری ڈی پر کلک کریں", "Ghumane ke liye drag karein · Zoom karein · 3D par click karein"],
  m3d_interact: ["Controls", "کنٹرولز", "Controls"],
  m3d_peel: ["Open Husk / Pod", "چھلکا کھولیں", "Chhilka Kholein"],
  m3d_tap_act: ["Tap / Drop", "کلک / گرائیں", "Tap / Girayein"],
  m3d_spin: ["Auto Rotate", "خودکار گھماؤ", "Auto Rotate"],
  m3d_reset: ["Reset", "ری سیٹ", "Reset"],
  m3d_nutr: ["Feed Profile", "غذائیت", "Feed Profile"],
  m3d_rate: ["Today's Rate", "آج کا ریٹ", "Aaj ka Rate"],
  m3d_bag: ["Standard Bag", "بوری وزن", "Bori Wazan"],
  m3d_err_h: ["3D view unavailable", "تھری ڈی دستیاب نہیں", "3D view unavailable"],
  m3d_err_p: ["Please enable WebGL or check your internet connection.", "براہ کرم WebGL یا انٹرنیٹ چیک کریں۔", "WebGL ya internet connection check karein."],
  hud_fasal_t: ["Fasal Field", "پوری فصل", "Poori Fasal"],
  hud_fasal_d: ["Tap any plant to zoom in", "زوم کرنے کے لیے پودے پر کلک کریں", "Zoom ke liye kisi paude par click karein"],
  hud_harv_t: ["Tap Grains", "دانے گرائیں", "Daane Girayein"],
  hud_harv_d: ["Tap grains so they fall into the tray", "دانوں پر کلک کریں تاکہ نیچے گریں", "Daanon par click karein ke neeche girein"],
  hud_grind_t: ["Chakki Machine", "چکی مشین", "Chakki Machine"],
  hud_grind_d: ["Tap machine to grind into powder", "پیسنے کے لیے مشین پر کلک کریں", "Peesne ke liye machine par click karein"],
  hud_pack_t: ["AB Trader Bori", "اے بی ٹریڈر بوری", "AB Trader Bori"],
  hud_pack_d: ["Tap bori to fill, stitch & seal", "بھرنے اور سیل کرنے کے لیے بوری پر کلک کریں", "Bharne aur seal karne ke liye bori par click karein"],
  next_grind: ["Grind in Machine →", "مشین میں پیسیں →", "Machine mein Peesein →"],
  next_pack: ["Pack in AB Trader Bori →", "بوری میں پیک کریں →", "AB Trader Bori mein Pack Karein →"],
  next_again: ["Back to Fasal ↻", "دوبارہ فصل دیکھیں ↻", "Wapas Fasal par ↻"],
  tagline: ["Livestock & Dairy Feed Raw Material Supplier", "مویشی اور ڈیری فیڈ خام مال سپلائر", "Maveshi aur Dairy Feed Raw Material Supplier"],
  h_admin: ["Admin", "ایڈمن", "Admin"],
});

initLang();

const CROPS = {
  makai: {
    id: "makai",
    label: "MAKAI · MAIZE",
    grainColors: [0xe3ae2b, 0xf2c144, 0xd89c1c, 0xf6cf65],
    powderColor: 0xf4cf58,
    stalkColor: 0x3b7d3c,
    bagStripe: "#e3ae2b",
  },
  gandum: {
    id: "gandum",
    label: "GANDUM · WHEAT",
    grainColors: [0xdcb35c, 0xe8c472, 0xc99c42, 0xf0d284],
    powderColor: 0xf2dfb1,
    stalkColor: 0xc29e44,
    bagStripe: "#d4a64a",
  },
  sarso: {
    id: "sarso",
    label: "SARSO · MUSTARD",
    grainColors: [0x3b2b1e, 0x543c29, 0x261a12, 0x6b4e35],
    powderColor: 0xcfa434,
    stalkColor: 0x458038,
    bagStripe: "#d9b42b",
  },
  soybean: {
    id: "soybean",
    label: "SOYBEAN MEAL",
    grainColors: [0xdfc27d, 0xd1b066, 0xead298, 0xc8a458],
    powderColor: 0xe6cb8a,
    stalkColor: 0x3d8242,
    bagStripe: "#5ea352",
  },
};

let currentCrop = "makai";
let currentStage = "fasal"; // fasal | harvest | grind | pack
let liveItems = DEFAULT_ITEMS;

async function loadStats() {
  try {
    const r = await fetch("/api/items");
    if (r.ok) {
      const d = await r.json();
      if (Array.isArray(d.items) && d.items.length) liveItems = d.items;
    }
  } catch { /* fallback to DEFAULT_ITEMS */ }
  renderStats();
}

function renderStats() {
  const cfg = CROPS[currentCrop];
  const item = liveItems.find((x) => x.id === cfg.id)
    || liveItems.find((x) => x.id.startsWith(cfg.id))
    || DEFAULT_ITEMS.find((x) => x.id === cfg.id)
    || DEFAULT_ITEMS.find((x) => x.id.startsWith(cfg.id));
  if (!item) return;
  $("#stat-rate").textContent = item.cash > 0 ? `${rs(item.cash)} / ${item.mode === "bag" ? "bori" : "kg"}` : t("c_pending");
  $("#stat-bag").textContent = `${item.bagKg || 40} kg`;
  $("#stat-tdn").textContent = item.tdn ? `${item.tdn}%` : "—";
  $("#stat-cp").textContent = item.cp ? `${item.cp}%` : "—";
}
loadStats();

/* ---------- Three.js Setup ---------- */
const canvas = $("#canvas3d");
const errBox = $("#webgl-err");
let renderer, scene, camera, controls;

try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
} catch {
  errBox.hidden = false;
  throw new Error("WebGL unavailable");
}

scene = new THREE.Scene();
camera = new THREE.PerspectiveCamera(44, 1, 0.1, 120);
camera.position.set(0, 6.2, 13.5);

controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.minDistance = 2.8;
controls.maxDistance = 22;
controls.maxPolarAngle = Math.PI * 0.49;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.9;
controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

scene.add(new THREE.AmbientLight(0xfff6dc, 0.8));
const sun = new THREE.DirectionalLight(0xfff2cf, 2.2);
sun.position.set(7, 12, 8);
sun.castShadow = true;
scene.add(sun);
const rim = new THREE.DirectionalLight(0x6bd490, 1.0);
rim.position.set(-7, 4, -6);
scene.add(rim);

/* Smooth Camera Transition Targets */
let camGoalPos = new THREE.Vector3(0, 6.2, 13.5);
let camGoalTarget = new THREE.Vector3(0, 0.8, 0);
let camLerping = false;

function flyTo(px, py, pz, tx, ty, tz) {
  camGoalPos.set(px, py, pz);
  camGoalTarget.set(tx, ty, tz);
  camLerping = true;
}

/* Stage Root Groups */
const fasalGroup = new THREE.Group();
const harvestGroup = new THREE.Group();
const grindGroup = new THREE.Group();
const packGroup = new THREE.Group();
scene.add(fasalGroup, harvestGroup, grindGroup, packGroup);

/* Shared State */
let fieldPlants = [];
let grains = [];
let husks = [];
let peelAmount = 0.4;
let fallenCount = 0;
const DROP_GOAL = 10;

let rollerMeshes = [];
let grindSpinBoost = 0;
let grindParticles = null;
let grindSpeeds = null;
let powderMound = null;
let grindProgress = 0;

let boriGroup = null;
let boriBody = null;
let boriTop = null;
let boriFillLevel = 0;
let boriSealed = false;
let boriBounce = 0;
let boriSparkles = null;

function clearGroup(g) {
  while (g.children.length) {
    const child = g.children[0];
    g.remove(child);
  }
}

/* ---------- 1. BUILD FASAL (WHOLE CROP FIELD) ---------- */
function buildFasal() {
  clearGroup(fasalGroup);
  fieldPlants = [];
  const cfg = CROPS[currentCrop];

  // Soil patch
  const ground = new THREE.Mesh(
    new THREE.CylinderGeometry(7.2, 7.6, 0.5, 36),
    new THREE.MeshStandardMaterial({ color: 0x3b2a1c, roughness: 0.95 })
  );
  ground.position.y = -0.25;
  ground.receiveShadow = true;
  fasalGroup.add(ground);

  // Subtle green grass rim
  const rimRing = new THREE.Mesh(
    new THREE.RingGeometry(6.8, 7.3, 36),
    new THREE.MeshStandardMaterial({ color: 0x2c5e34, side: THREE.DoubleSide, roughness: 0.9 })
  );
  rimRing.rotation.x = -Math.PI / 2;
  rimRing.position.y = 0.01;
  fasalGroup.add(rimRing);

  const stalkMat = new THREE.MeshStandardMaterial({ color: cfg.stalkColor, roughness: 0.7 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x458b42, roughness: 0.65, side: THREE.DoubleSide });
  const headMat = new THREE.MeshStandardMaterial({ color: cfg.grainColors[0], roughness: 0.4 });

  // 4x4 grid of plants
  for (let gx = -1.5; gx <= 1.5; gx += 1) {
    for (let gz = -1.5; gz <= 1.5; gz += 1) {
      const plant = new THREE.Group();
      const px = gx * 2.2 + (Math.sin(gx * 5 + gz * 3) * 0.25);
      const pz = gz * 2.2 + (Math.cos(gx * 3 - gz * 7) * 0.25);
      plant.position.set(px, 0, pz);

      const h = currentCrop === "makai" ? 3.6 : currentCrop === "gandum" ? 2.6 : 2.3;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, h, 8), stalkMat);
      stem.position.y = h / 2;
      stem.castShadow = true;
      plant.add(stem);

      // Leaves
      for (let l = 0; l < 3; l++) {
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.9, 5), leafMat);
        leaf.position.set(Math.cos(l * 2.1) * 0.25, h * (0.35 + l * 0.18), Math.sin(l * 2.1) * 0.25);
        leaf.rotation.z = Math.cos(l * 2.1) * 0.9;
        leaf.rotation.x = Math.sin(l * 2.1) * 0.9;
        plant.add(leaf);
      }

      if (currentCrop === "makai") {
        // Side cob + top tassel
        const cob = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.55, 6, 8), headMat);
        cob.position.set(0.18, h * 0.56, 0);
        cob.rotation.z = -0.35;
        plant.add(cob);
        const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.45, 6), new THREE.MeshStandardMaterial({ color: 0xd9be6c }));
        tassel.position.y = h + 0.18;
        plant.add(tassel);
      } else if (currentCrop === "gandum") {
        const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.65, 6, 8), headMat);
        ear.position.y = h + 0.22;
        ear.rotation.z = 0.15;
        plant.add(ear);
      } else if (currentCrop === "sarso") {
        const flowerMat = new THREE.MeshStandardMaterial({ color: 0xf7d52a, roughness: 0.4 });
        for (let f = 0; f < 4; f++) {
          const fl = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), flowerMat);
          fl.position.set(Math.cos(f * 1.5) * 0.16, h - 0.1 + f * 0.1, Math.sin(f * 1.5) * 0.16);
          plant.add(fl);
        }
      } else {
        for (let p = 0; p < 4; p++) {
          const pod = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.3, 4, 6), headMat);
          pod.position.set(Math.cos(p * 1.6) * 0.18, h * (0.5 + p * 0.1), Math.sin(p * 1.6) * 0.18);
          pod.rotation.z = 0.6;
          plant.add(pod);
        }
      }

      plant.userData = { phase: px + pz, baseRotZ: 0 };
      fasalGroup.add(plant);
      fieldPlants.push(plant);
    }
  }
}

/* ---------- 2. BUILD HARVEST (SINGLE CROP + FALLING GRAINS) ---------- */
function buildHarvest() {
  clearGroup(harvestGroup);
  grains = [];
  husks = [];
  fallenCount = 0;
  updateCounterHud();

  const cfg = CROPS[currentCrop];

  // Collection Tray below
  const tray = new THREE.Mesh(
    new THREE.CylinderGeometry(2.1, 1.75, 0.22, 32),
    new THREE.MeshStandardMaterial({ color: 0x164a35, roughness: 0.6, metalness: 0.15 })
  );
  tray.position.y = -2.75;
  tray.receiveShadow = true;
  harvestGroup.add(tray);

  const trayRim = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.08, 12, 36),
    new THREE.MeshStandardMaterial({ color: 0xe3ae2b, roughness: 0.4, metalness: 0.3 })
  );
  trayRim.rotation.x = Math.PI / 2;
  trayRim.position.y = -2.64;
  harvestGroup.add(trayRim);

  // Core / Stem
  const coreRadius = currentCrop === "makai" ? 0.44 : 0.12;
  const coreLen = currentCrop === "makai" ? 3.5 : 3.2;
  const core = new THREE.Mesh(
    new THREE.CylinderGeometry(coreRadius * 0.82, coreRadius, coreLen, 20),
    new THREE.MeshStandardMaterial({ color: currentCrop === "makai" ? 0xf2dfb1 : cfg.stalkColor, roughness: 0.8 })
  );
  core.position.y = 0.25;
  harvestGroup.add(core);

  // Grains / Seeds
  const grainGeo = currentCrop === "makai"
    ? new THREE.SphereGeometry(0.14, 12, 10).scale(1.05, 0.85, 1.2)
    : currentCrop === "gandum"
      ? new THREE.SphereGeometry(0.12, 10, 10).scale(0.85, 1.45, 0.85)
      : currentCrop === "sarso"
        ? new THREE.SphereGeometry(0.1, 10, 10)
        : new THREE.SphereGeometry(0.14, 12, 10).scale(1.15, 0.85, 0.9);

  const mats = cfg.grainColors.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.3, metalness: 0.05 }));
  const rows = currentCrop === "makai" ? 18 : 16;
  const cols = currentCrop === "makai" ? 14 : 8;

  for (let r = 0; r < rows; r++) {
    const tRow = r / (rows - 1);
    const y = -1.25 + tRow * 2.95;
    const taper = 1 - Math.pow(Math.max(0, (tRow - 0.55) / 0.45), 1.8) * 0.3;
    const radius = (currentCrop === "makai" ? 0.58 : 0.26) * taper;
    for (let c = 0; c < cols; c++) {
      const a = (c / cols) * Math.PI * 2 + r * 0.24;
      const mesh = new THREE.Mesh(grainGeo, mats[(r * 5 + c * 3) % mats.length].clone());
      const bx = Math.cos(a) * radius;
      const bz = Math.sin(a) * radius;
      mesh.position.set(bx, y, bz);
      mesh.lookAt(bx * 2, y, bz * 2);
      mesh.castShadow = true;

      const landR = 0.25 + Math.random() * 1.35;
      const landA = Math.random() * Math.PI * 2;
      mesh.userData = {
        fallen: false,
        vx: 0,
        vy: 0,
        vz: 0,
        landY: -2.56 + Math.random() * 0.14,
        landX: Math.cos(landA) * landR,
        landZ: Math.sin(landA) * landR,
        normal: new THREE.Vector3(Math.cos(a), 0, Math.sin(a)).normalize(),
      };
      harvestGroup.add(mesh);
      grains.push(mesh);
    }
  }

  // Husks / Pods
  const leafCount = currentCrop === "makai" ? 5 : 4;
  for (let i = 0; i < leafCount; i++) {
    const pivot = new THREE.Group();
    pivot.rotation.y = (i / leafCount) * Math.PI * 2;
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(0.45, 1.2, 0.28, 2.8);
    shape.quadraticCurveTo(0, 3.6, 0, 3.7);
    shape.quadraticCurveTo(0, 3.6, -0.28, 2.8);
    shape.quadraticCurveTo(-0.45, 1.2, 0, 0);
    const leaf = new THREE.Mesh(
      new THREE.ShapeGeometry(shape, 12),
      new THREE.MeshStandardMaterial({ color: i % 2 ? 0x4d9447 : 0x3b7d3c, side: THREE.DoubleSide, roughness: 0.65 })
    );
    leaf.position.set(0, -1.5, currentCrop === "makai" ? 0.68 : 0.36);
    pivot.add(leaf);
    harvestGroup.add(pivot);
    husks.push({ leaf, baseZ: leaf.position.z });
  }
}

function dropGrainCluster(hitMesh) {
  const origin = hitMesh ? hitMesh.position.clone() : new THREE.Vector3(0, 0.4, 0.5);
  let droppedNow = 0;
  // Sort by distance so closest 5 unfallen grains drop together
  const candidates = grains
    .filter((g) => !g.userData.fallen)
    .sort((a, b) => a.position.distanceTo(origin) - b.position.distanceTo(origin))
    .slice(0, 5);

  candidates.forEach((g) => {
    const u = g.userData;
    u.fallen = true;
    u.vx = u.normal.x * (1.2 + Math.random() * 1.4);
    u.vy = 1.1 + Math.random() * 1.2;
    u.vz = u.normal.z * (1.2 + Math.random() * 1.4);
    droppedNow++;
  });

  if (droppedNow > 0) {
    fallenCount += droppedNow;
    updateCounterHud();
  }
}

/* ---------- 3. BUILD GRIND MACHINE (CHAKKI) ---------- */
function buildGrind() {
  clearGroup(grindGroup);
  rollerMeshes = [];
  grindProgress = 0;
  const cfg = CROPS[currentCrop];

  const greenMetal = new THREE.MeshStandardMaterial({ color: 0x14503a, roughness: 0.4, metalness: 0.45 });
  const goldMetal = new THREE.MeshStandardMaterial({ color: 0xe3ae2b, roughness: 0.35, metalness: 0.5 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xc8d0cc, roughness: 0.25, metalness: 0.8 });

  // Machine Stand
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.35, 2.0), greenMetal);
  base.position.y = -2.2;
  grindGroup.add(base);

  // Main Drum Housing
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 1.3, 28), greenMetal);
  drum.rotation.z = Math.PI / 2;
  drum.position.y = -0.3;
  grindGroup.add(drum);

  // Spinning Rollers / Gears on sides
  [-0.78, 0.78].forEach((x) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.2, 16), goldMetal);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, -0.3, 0);
    // Spokes
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.15, 0.14), steelMat);
    wheel.add(spoke);
    grindGroup.add(wheel);
    rollerMeshes.push(wheel);
  });

  // Top Hopper
  const hopper = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 0.45, 1.2, 24, 1, true), goldMetal);
  hopper.material.side = THREE.DoubleSide;
  hopper.position.y = 1.15;
  grindGroup.add(hopper);

  // Discharge Chute
  const chute = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.28, 1.3), steelMat);
  chute.position.set(0, -1.15, 0.95);
  chute.rotation.x = 0.45;
  grindGroup.add(chute);

  // Powder Mound below chute
  powderMound = new THREE.Mesh(
    new THREE.ConeGeometry(1.3, 0.9, 28),
    new THREE.MeshStandardMaterial({ color: cfg.powderColor, roughness: 0.95 })
  );
  powderMound.position.set(0, -1.9, 1.5);
  powderMound.scale.set(0.25, 0.25, 0.25);
  grindGroup.add(powderMound);

  // Powder Particle Stream
  const count = 360;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  grindSpeeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 0.35;
    pos[i * 3 + 1] = -1.2 - Math.random() * 1.1;
    pos[i * 3 + 2] = 1.25 + Math.random() * 0.45;
    grindSpeeds[i] = 1.4 + Math.random() * 1.8;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  grindParticles = new THREE.Points(
    geo,
    new THREE.PointsMaterial({ color: cfg.powderColor, size: 0.08, transparent: true, opacity: 0.9 })
  );
  grindGroup.add(grindParticles);
}

/* ---------- 4. BUILD AB TRADER BORI ---------- */
function createBoriTexture(cfg) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  // Woven cream PP sack background
  ctx.fillStyle = "#f4efe0";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle weave lines
  ctx.strokeStyle = "rgba(12,51,35,0.06)";
  ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Top & Bottom green stripes
  ctx.fillStyle = "#0c3323";
  ctx.fillRect(0, 26, 512, 26);
  ctx.fillRect(0, 460, 512, 26);
  ctx.fillStyle = cfg.bagStripe;
  ctx.fillRect(0, 56, 512, 12);
  ctx.fillRect(0, 444, 512, 12);

  // AB TRADER Logo Banner
  ctx.fillStyle = "#0c3323";
  ctx.fillRect(48, 130, 416, 110);
  ctx.strokeStyle = "#e3ae2b";
  ctx.lineWidth = 6;
  ctx.strokeRect(48, 130, 416, 110);

  ctx.fillStyle = "#e3ae2b";
  ctx.font = "900 54px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("AB TRADER", 256, 198);

  ctx.fillStyle = "#edf0e6";
  ctx.font = "700 20px sans-serif";
  ctx.fillText("DAIRY & LIVESTOCK FEED", 256, 228);

  // Crop name & weight
  ctx.fillStyle = "#0c3323";
  ctx.font = "800 34px sans-serif";
  ctx.fillText(cfg.label, 256, 315);

  ctx.fillStyle = "#b23a2a";
  ctx.font = "900 48px sans-serif";
  ctx.fillText("40 KG NET", 256, 385);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildPack() {
  clearGroup(packGroup);
  boriFillLevel = 0.2;
  boriSealed = false;
  boriBounce = 0;

  const cfg = CROPS[currentCrop];
  boriGroup = new THREE.Group();
  packGroup.add(boriGroup);

  const boriMat = new THREE.MeshStandardMaterial({
    map: createBoriTexture(cfg),
    roughness: 0.78,
    metalness: 0.04,
  });

  // Plump sack body
  boriBody = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.18, 2.7, 28, 8), boriMat);
  boriBody.scale.set(1.12, 1, 0.68);
  boriBody.position.y = -0.35;
  boriBody.castShadow = true;
  boriGroup.add(boriBody);

  // Stitched neck / top seal
  boriTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 1.05, 0.35, 24),
    new THREE.MeshStandardMaterial({ color: 0x0c3323, roughness: 0.7 })
  );
  boriTop.scale.set(1.05, 1, 0.35);
  boriTop.position.y = 1.12;
  boriGroup.add(boriTop);

  // Celebratory Golden Sparkles
  const spGeo = new THREE.BufferGeometry();
  const spPos = new Float32Array(120 * 3);
  for (let i = 0; i < 120; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 1.3 + Math.random() * 1.4;
    spPos[i * 3] = Math.cos(a) * r;
    spPos[i * 3 + 1] = (Math.random() - 0.3) * 3.0;
    spPos[i * 3 + 2] = Math.sin(a) * r;
  }
  spGeo.setAttribute("position", new THREE.BufferAttribute(spPos, 3));
  boriSparkles = new THREE.Points(
    spGeo,
    new THREE.PointsMaterial({ color: 0xe3ae2b, size: 0.1, transparent: true, opacity: 0 })
  );
  packGroup.add(boriSparkles);
}

/* ---------- Stage & Crop Switching ---------- */
const peelWrap = $("#peel-wrap");
const hudCounter = $("#hud-counter");
const dropCountEl = $("#drop-count");
const dropGoalEl = $("#drop-goal");
const btnNext = $("#btn-next");
const hudTitle = $("#hud-title");
const hudDesc = $("#hud-desc");

function updateCounterHud() {
  dropCountEl.textContent = String(fallenCount);
  dropGoalEl.textContent = String(DROP_GOAL);
  if (currentStage === "harvest" && fallenCount >= 4) {
    btnNext.hidden = false;
  }
}

function updateHudTexts() {
  if (currentStage === "fasal") {
    hudTitle.textContent = t("hud_fasal_t");
    hudDesc.textContent = t("hud_fasal_d");
    btnNext.hidden = true;
  } else if (currentStage === "harvest") {
    hudTitle.textContent = t("hud_harv_t");
    hudDesc.textContent = t("hud_harv_d");
    btnNext.textContent = t("next_grind");
    btnNext.hidden = fallenCount < 4;
  } else if (currentStage === "grind") {
    hudTitle.textContent = t("hud_grind_t");
    hudDesc.textContent = t("hud_grind_d");
    btnNext.textContent = t("next_pack");
    btnNext.hidden = false;
  } else {
    hudTitle.textContent = t("hud_pack_t");
    hudDesc.textContent = t("hud_pack_d");
    btnNext.textContent = t("next_again");
    btnNext.hidden = false;
  }
}

function setStage(stage) {
  currentStage = stage;
  $$(".m3d-stage-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.stage === stage)));

  fasalGroup.visible = stage === "fasal";
  harvestGroup.visible = stage === "harvest";
  grindGroup.visible = stage === "grind";
  packGroup.visible = stage === "pack";

  peelWrap.hidden = stage !== "harvest";
  hudCounter.hidden = stage !== "harvest";

  if (stage === "fasal") {
    buildFasal();
    flyTo(0, 6.2, 13.5, 0, 1.0, 0);
  } else if (stage === "harvest") {
    buildHarvest();
    flyTo(0, 0.8, 6.6, 0, -0.4, 0);
  } else if (stage === "grind") {
    buildGrind();
    flyTo(2.4, 1.2, 6.8, 0, -0.5, 0.3);
  } else {
    buildPack();
    flyTo(0, 0.8, 6.0, 0, -0.1, 0);
  }
  updateHudTexts();
}

function setCrop(crop) {
  currentCrop = crop;
  $$(".m3d-pill").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.crop === crop)));
  renderStats();
  setStage(currentStage);
}

/* ---------- UI Events ---------- */
$$(".m3d-pill").forEach((b) => b.addEventListener("click", () => setCrop(b.dataset.crop)));
$$(".m3d-stage-btn").forEach((b) => b.addEventListener("click", () => setStage(b.dataset.stage)));

$("#peel").addEventListener("input", (e) => {
  peelAmount = Number(e.target.value) / 100;
  $("#peel-val").textContent = `${e.target.value}%`;
});

$("#btn-spin").addEventListener("click", (e) => {
  controls.autoRotate = !controls.autoRotate;
  e.currentTarget.setAttribute("aria-pressed", String(controls.autoRotate));
});

$("#btn-action").addEventListener("click", () => {
  if (currentStage === "fasal") {
    setStage("harvest");
  } else if (currentStage === "harvest") {
    dropGrainCluster(null);
  } else if (currentStage === "grind") {
    grindSpinBoost = 1.0;
    grindProgress = Math.min(1, grindProgress + 0.35);
  } else {
    boriFillLevel = 1;
    boriSealed = true;
    boriBounce = 1.0;
  }
});

$("#btn-reset").addEventListener("click", () => setStage("fasal"));

btnNext.addEventListener("click", () => {
  if (currentStage === "harvest") setStage("grind");
  else if (currentStage === "grind") setStage("pack");
  else if (currentStage === "pack") setStage("fasal");
});

onLang(() => {
  renderStats();
  updateHudTexts();
});

/* ---------- 3D Pointer / Touch Raycasting ---------- */
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPt = { x: 0, y: 0 };

canvas.addEventListener("pointerdown", (e) => {
  downPt = { x: e.clientX, y: e.clientY };
  camLerping = false; // let user take manual camera control immediately
});

canvas.addEventListener("pointerup", (e) => {
  if (Math.hypot(e.clientX - downPt.x, e.clientY - downPt.y) > 12) return;

  const rect = canvas.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  if (currentStage === "fasal") {
    const hits = raycaster.intersectObjects(fasalGroup.children, true);
    if (hits.length) {
      setStage("harvest");
    }
  } else if (currentStage === "harvest") {
    const hits = raycaster.intersectObjects(grains, false);
    if (hits.length) {
      dropGrainCluster(hits[0].object);
    } else {
      dropGrainCluster(null);
    }
  } else if (currentStage === "grind") {
    const hits = raycaster.intersectObjects(grindGroup.children, true);
    if (hits.length) {
      grindSpinBoost = 1.0;
      grindProgress = Math.min(1, grindProgress + 0.35);
    }
  } else if (currentStage === "pack") {
    boriFillLevel = 1;
    boriSealed = true;
    boriBounce = 1.0;
  }
});

/* ---------- Resize & Render Loop ---------- */
function resize() {
  const box = canvas.parentElement;
  if (!box.clientWidth || !box.clientHeight) return;
  renderer.setSize(box.clientWidth, box.clientHeight, false);
  camera.aspect = box.clientWidth / box.clientHeight;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);
resize();

// Initialize first view
setStage("fasal");
renderStats();

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const now = performance.now() * 0.001;

  if (camLerping) {
    camera.position.lerp(camGoalPos, 0.08);
    controls.target.lerp(camGoalTarget, 0.08);
    if (camera.position.distanceTo(camGoalPos) < 0.06) camLerping = false;
  }

  // Stage 1: Swaying Fasal
  if (currentStage === "fasal") {
    for (let i = 0; i < fieldPlants.length; i++) {
      const p = fieldPlants[i];
      p.rotation.z = Math.sin(now * 1.6 + p.userData.phase) * 0.06;
    }
  }

  // Stage 2: Husks & Falling Grains with Gravity
  if (currentStage === "harvest") {
    husks.forEach((h) => {
      const targetTilt = 0.06 + peelAmount * 1.15;
      h.leaf.rotation.x += (targetTilt - h.leaf.rotation.x) * 0.14;
    });

    for (let i = 0; i < grains.length; i++) {
      const g = grains[i];
      const u = g.userData;
      if (!u.fallen) continue;

      if (g.position.y > u.landY) {
        u.vy -= 14.5 * dt; // Gravity
        g.position.x += u.vx * dt;
        g.position.y += u.vy * dt;
        g.position.z += u.vz * dt;
        g.rotation.x += dt * 5;
        g.rotation.y += dt * 4;
        if (g.position.y <= u.landY) {
          g.position.y = u.landY;
          u.vx = 0;
          u.vy = 0;
          u.vz = 0;
        }
      } else {
        // Settle neatly in tray
        g.position.x += (u.landX - g.position.x) * 0.08;
        g.position.z += (u.landZ - g.position.z) * 0.08;
      }
    }
  }

  // Stage 3: Grinding Machine & Powder Stream
  if (currentStage === "grind") {
    const spinSpeed = 2.5 + grindSpinBoost * 8.0;
    grindSpinBoost = Math.max(0, grindSpinBoost - dt * 0.9);
    rollerMeshes.forEach((r) => { r.rotation.x += dt * spinSpeed; });

    if (grindParticles) {
      const pos = grindParticles.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let y = pos.getY(i) - grindSpeeds[i] * dt * (1 + grindSpinBoost * 1.5);
        let z = pos.getZ(i) + dt * 0.35;
        if (y < -2.2) {
          y = -1.15;
          z = 1.2 + Math.random() * 0.35;
        }
        pos.setY(i, y);
        pos.setZ(i, z);
      }
      pos.needsUpdate = true;
    }

    grindProgress = Math.min(1, grindProgress + dt * 0.08);
    if (powderMound) {
      const s = 0.25 + grindProgress * 0.85;
      powderMound.scale.set(s, s, s);
    }
  }

  // Stage 4: AB Trader Bori Fill & Seal Bounce
  if (currentStage === "pack" && boriGroup) {
    boriFillLevel = Math.min(1, boriFillLevel + dt * 0.35);
    const plump = 0.85 + boriFillLevel * 0.3;
    boriBody.scale.set(1.12 * plump, 0.75 + boriFillLevel * 0.28, 0.68 * plump);

    if (boriBounce > 0) {
      boriGroup.position.y = Math.sin(boriBounce * Math.PI * 3) * 0.28 * boriBounce;
      boriBounce = Math.max(0, boriBounce - dt * 1.4);
    }
    if (boriTop) {
      boriTop.scale.z = boriSealed ? 0.16 : 0.35;
    }
    if (boriSparkles) {
      boriSparkles.rotation.y += dt * 0.7;
      boriSparkles.material.opacity = boriSealed ? 0.9 : 0.15;
    }
  }

  controls.update();
  renderer.render(scene, camera);
}
animate();
