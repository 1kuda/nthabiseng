import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Heart, Sparkles, X } from "lucide-react";
import confetti from "canvas-confetti";
import { BIRTHDAY_INFO } from "../data/birthdayData";
import { romanticAudio } from "./RomanticAudioPlayer";

interface FlowerIntroProps {
  onComplete: () => void;
}

/* ==================================================================
   PETAL GEOMETRY
   A real curved petal surface: silhouette narrows at the base, swells
   through the middle and points at the tip. Edges cup inward, the body
   bends back, and a twist runs along its length. Vertex colours paint a
   deep-blue root that melts into a pale rose tip.
================================================================== */
function createPetalGeometry(
  length: number,
  width: number,
  cup: number,
  bend: number,
  twist: number,
  rootColor: THREE.Color,
  tipColor: THREE.Color
): THREE.BufferGeometry {
  const segU = 16;
  const segV = 10;
  const positions: number[] = [];
  const colors: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const c = new THREE.Color();

  for (let i = 0; i <= segU; i++) {
    const u = i / segU;
    const y = u * length;
    const halfWidth = width * Math.sin(Math.PI * Math.pow(u, 0.72)) * (1 - 0.16 * u);

    for (let j = 0; j <= segV; j++) {
      const v = j / segV;
      const vv = v * 2 - 1;
      const x = vv * halfWidth;
      const z =
        cup * halfWidth * 0.9 * (vv * vv) -
        bend * length * u * u +
        twist * halfWidth * u * vv;

      positions.push(x, y, z);
      uvs.push(v, u);

      // Root → tip gradient, slightly brighter along the centre rib
      c.copy(rootColor).lerp(tipColor, Math.pow(u, 0.85));
      const ribLight = 1 - Math.abs(vv) * 0.16;
      colors.push(c.r * ribLight, c.g * ribLight, c.b * ribLight);
    }
  }

  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * (segV + 1) + j;
      const b = a + segV + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/* Delicate vein + sheen texture so petals read as organic, not plastic */
function createPetalTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  if (ctx) {
    const g = ctx.createLinearGradient(0, 256, 0, 0);
    g.addColorStop(0, "#c9dcff");
    g.addColorStop(0.45, "#ffffff");
    g.addColorStop(1, "#ffffff");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);

    // Radiating veins
    for (let i = 0; i < 15; i++) {
      ctx.beginPath();
      ctx.lineWidth = 1.1;
      const alpha = 0.14 + Math.random() * 0.16;
      ctx.strokeStyle = `rgba(140,178,235,${alpha})`;
      const spread = (i - 7) * 5;
      ctx.moveTo(128, 258);
      ctx.quadraticCurveTo(128 + spread * 0.55, 150, 128 + spread * 1.9, 6);
      ctx.stroke();
    }

    // Soft speckle for subsurface texture
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.14})`;
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

/* Soft radial halo used for glow sprites and light shafts */
function createGlowTexture(inner: string, mid: string, outer: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, inner);
    grad.addColorStop(0.4, mid);
    grad.addColorStop(1, outer);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(c);
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOutBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const GOLDEN_ANGLE = 2.399963;

export const FlowerIntro: React.FC<FlowerIntroProps> = ({ onComplete }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const leavingRef = useRef(false);
  const [leaving, setLeaving] = useState(false);
  const [showTitle, setShowTitle] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const t1 = window.setTimeout(() => setShowTitle(true), 2300);
    const t2 = window.setTimeout(() => setShowButton(true), 4200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  const handleEnter = () => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    setLeaving(true);

    romanticAudio.play();
    romanticAudio.playTwinkleChime();

    confetti({
      particleCount: 110,
      spread: 90,
      origin: { y: 0.55 },
      colors: ["#93c5fd", "#f472b6", "#bfdbfe", "#fbcfe8", "#ffffff"],
    });

    window.setTimeout(() => onComplete(), 1100);
  };

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    mount.appendChild(renderer.domElement);

    /* ------------------------------ LIGHTING ------------------------------ */
    scene.add(new THREE.AmbientLight(0x5b83c9, 0.7));

    const blueKey = new THREE.DirectionalLight(0xd6e9ff, 2.1);
    blueKey.position.set(5, 9, 8);
    scene.add(blueKey);

    const pinkRim = new THREE.DirectionalLight(0xf472b6, 1.6);
    pinkRim.position.set(-7, -3, 5);
    scene.add(pinkRim);

    const violetFill = new THREE.DirectionalLight(0x7dd3fc, 0.7);
    violetFill.position.set(0, -6, -6);
    scene.add(violetFill);

    const underGlow = new THREE.PointLight(0xf9a8d4, 2.4, 14);
    underGlow.position.set(0, -2.6, 2.6);
    scene.add(underGlow);

    const coreLight = new THREE.PointLight(0xfff1f7, 2.0, 7);
    coreLight.position.set(0, 0.4, 0.8);
    scene.add(coreLight);

    /* ------------------------- SHARED PETAL ASSETS ------------------------- */
    const petalTex = createPetalTexture();
    const disposables: Array<{ dispose: () => void }> = [petalTex];

    const petalMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      vertexColors: true,
      map: petalTex,
      roughness: 0.3,
      metalness: 0.02,
      clearcoat: 1,
      clearcoatRoughness: 0.24,
      sheen: 1,
      sheenColor: new THREE.Color(0xffffff),
      sheenRoughness: 0.35,
      iridescence: 0.55,
      iridescenceIOR: 1.35,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.98,
      emissive: new THREE.Color(0x1b3a7a),
      emissiveIntensity: 0.14,
    });
    disposables.push(petalMaterial);

    /* Every layer gets its own geometry (different shape + colour ramp) */
    interface PetalRig {
      mesh: THREE.Mesh;
      closed: number;
      open: number;
      delay: number;
      spin: number;
    }
    const petalRigs: PetalRig[] = [];
    const flowerGroup = new THREE.Group();
    scene.add(flowerGroup);

    /* Blue roots fading to rose tips — the site's exact palette */
    const blueDeep = new THREE.Color(0x1e4fd0);
    const blueMid = new THREE.Color(0x5fa3f7);
    const blueSoft = new THREE.Color(0x93c5fd);
    const roseMid = new THREE.Color(0xf472b6);
    const roseSoft = new THREE.Color(0xfbcfe8);
    const cream = new THREE.Color(0xfff1f7);

    /* ---------------- LAYERED BLOOM: outer rings + rose heart ---------------- */
    const layers = [
      // Outermost grand petals — splayed wide, deep blue
      {
        type: "ring" as const,
        count: 9,
        length: 1.85,
        width: 0.72,
        cup: 0.95,
        bend: 0.17,
        twist: 0.1,
        closed: 0.06,
        open: 1.42,
        root: blueDeep,
        tip: blueSoft,
        delay: 0.5,
        yOffset: 0,
      },
      {
        type: "ring" as const,
        count: 8,
        length: 1.5,
        width: 0.6,
        cup: 0.9,
        bend: 0.15,
        twist: 0.12,
        closed: 0.14,
        open: 1.08,
        root: blueMid,
        tip: roseSoft,
        delay: 0.95,
        yOffset: 0.06,
      },
      {
        type: "ring" as const,
        count: 7,
        length: 1.15,
        width: 0.5,
        cup: 0.85,
        bend: 0.14,
        twist: 0.14,
        closed: 0.22,
        open: 0.78,
        root: roseMid,
        tip: cream,
        delay: 1.4,
        yOffset: 0.12,
      },
      {
        type: "ring" as const,
        count: 6,
        length: 0.88,
        width: 0.4,
        cup: 0.8,
        bend: 0.12,
        twist: 0.15,
        closed: 0.3,
        open: 0.52,
        root: roseSoft,
        tip: cream,
        delay: 1.8,
        yOffset: 0.18,
      },
    ];

    layers.forEach((layer, li) => {
      const geo = createPetalGeometry(
        layer.length,
        layer.width,
        layer.cup,
        layer.bend,
        layer.twist,
        layer.root,
        layer.tip
      );
      disposables.push(geo);

      for (let i = 0; i < layer.count; i++) {
        const pivot = new THREE.Group();
        pivot.rotation.y = (i / layer.count) * Math.PI * 2 + li * 0.4;
        pivot.position.y = layer.yOffset;
        pivot.rotation.z = (Math.random() - 0.5) * 0.07;

        const mesh = new THREE.Mesh(geo, petalMaterial);
        mesh.rotation.x = layer.closed;
        mesh.scale.setScalar(0.45);
        pivot.add(mesh);
        flowerGroup.add(pivot);

        petalRigs.push({
          mesh,
          closed: layer.closed,
          open: layer.open,
          delay: layer.delay + Math.random() * 0.3,
          spin: Math.random() * Math.PI * 2,
        });
      }
    });

    /* ---------- ROSE-HEART: golden-angle spiral of cupped petals ---------- */
    const heartCount = 13;
    const heartGeo = createPetalGeometry(0.72, 0.33, 0.78, 0.1, 0.18, roseMid, cream);
    disposables.push(heartGeo);

    for (let i = 0; i < heartCount; i++) {
      const r = 0.14 + 0.13 * Math.sqrt(i);
      const angle = i * GOLDEN_ANGLE;

      const pivot = new THREE.Group();
      pivot.position.set(Math.cos(angle) * r * 0.5, 0.2 + i * 0.018, Math.sin(angle) * r * 0.5);
      pivot.rotation.y = -angle;

      const mesh = new THREE.Mesh(heartGeo, petalMaterial);
      mesh.rotation.x = 0.52;
      mesh.scale.setScalar(0.4);
      pivot.add(mesh);
      flowerGroup.add(pivot);

      petalRigs.push({
        mesh,
        closed: 0.52,
        open: 1.0 + (i % 3) * 0.12,
        delay: 2.1 + i * 0.06,
        spin: Math.random() * Math.PI * 2,
      });
    }

    /* ------------------------------ SEPALS ------------------------------ */
    const sepalGeo = createPetalGeometry(1.15, 0.3, 0.62, 0.32, 0.05, new THREE.Color(0x0b5f7a), new THREE.Color(0x22b8cf));
    disposables.push(sepalGeo);
    const sepalMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.48,
      metalness: 0.12,
      side: THREE.DoubleSide,
    });
    disposables.push(sepalMat);

    for (let i = 0; i < 6; i++) {
      const pivot = new THREE.Group();
      pivot.rotation.y = (i / 6) * Math.PI * 2 + 0.28;
      const mesh = new THREE.Mesh(sepalGeo, sepalMat);
      mesh.rotation.x = 2.0;
      pivot.add(mesh);
      flowerGroup.add(pivot);
    }

    /* ------------------- STAMEN FILAMENTS + ANTHERS ------------------- */
    const coreGroup = new THREE.Group();
    coreGroup.position.y = 0.34;
    flowerGroup.add(coreGroup);

    const coreGeo = new THREE.IcosahedronGeometry(0.26, 3);
    disposables.push(coreGeo);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xfde2ef,
      emissive: 0xf9a8d4,
      emissiveIntensity: 1.0,
      roughness: 0.22,
      metalness: 0.08,
      clearcoat: 1,
      iridescence: 0.8,
    });
    disposables.push(coreMat);
    const core = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(core);

    const antherGeo = new THREE.SphereGeometry(0.06, 10, 10);
    disposables.push(antherGeo);
    const antherMat = new THREE.MeshStandardMaterial({
      color: 0xfff7d6,
      emissive: 0xbfdbfe,
      emissiveIntensity: 0.85,
      roughness: 0.28,
      metalness: 0.65,
    });
    disposables.push(antherMat);

    const filamentMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      emissive: 0x93c5fd,
      emissiveIntensity: 0.35,
      roughness: 0.4,
      metalness: 0.3,
    });
    disposables.push(filamentMat);

    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const radius = 0.22 + (i % 4) * 0.055;
      const height = 0.24 + (i % 3) * 0.07;

      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(Math.cos(angle) * 0.08, 0, Math.sin(angle) * 0.08),
        new THREE.Vector3(Math.cos(angle) * radius * 1.3, height * 0.7, Math.sin(angle) * radius * 1.3),
        new THREE.Vector3(Math.cos(angle) * radius * 1.9, height, Math.sin(angle) * radius * 1.9)
      );
      const tube = new THREE.TubeGeometry(curve, 8, 0.016, 6, false);
      disposables.push(tube);
      coreGroup.add(new THREE.Mesh(tube, filamentMat));

      const anther = new THREE.Mesh(antherGeo, antherMat);
      anther.position.copy(curve.getPoint(1));
      coreGroup.add(anther);
    }

    /* ------------------- DEW DROPS (soap-bubble iridescence) ------------------- */
    const dewGeo = new THREE.SphereGeometry(0.055, 12, 12);
    disposables.push(dewGeo);
    const dewMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.02,
      metalness: 0.0,
      clearcoat: 1,
      iridescence: 1,
      iridescenceIOR: 1.4,
      iridescenceThicknessRange: [100, 500],
      transparent: true,
      opacity: 0.82,
      emissive: 0x93c5fd,
      emissiveIntensity: 0.25,
    });
    disposables.push(dewMat);

    petalRigs.forEach((rig, idx) => {
      if (idx % 3 !== 0) return;
      const count = 2;
      for (let d = 0; d < count; d++) {
        const dew = new THREE.Mesh(dewGeo, dewMat);
        const u = 0.35 + Math.random() * 0.4;
        const v = Math.random() * 2 - 1;
        const halfWidth = 0.5 * Math.sin(Math.PI * Math.pow(u, 0.72));
        dew.position.set(v * halfWidth * 0.8, u * 0.8, 0.06);
        dew.scale.setScalar(0.6 + Math.random() * 0.7);
        rig.mesh.add(dew);
      }
    });

    /* ---------------------- BACKDROP GLOW + LIGHT SHAFTS ---------------------- */
    const glowTex = createGlowTexture(
      "rgba(255,255,255,0.9)",
      "rgba(244,114,182,0.42)",
      "rgba(3,12,29,0)"
    );
    disposables.push(glowTex);

    const glowSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
      })
    );
    glowSprite.scale.set(10, 10, 1);
    glowSprite.position.z = -2.6;
    scene.add(glowSprite);

    const shaftTex = createGlowTexture(
      "rgba(255,255,255,0.5)",
      "rgba(191,219,254,0.22)",
      "rgba(3,12,29,0)"
    );
    disposables.push(shaftTex);

    const shafts = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: shaftTex,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.075,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      disposables.push(mat);
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 14), mat);
      disposables.push(plane.geometry);
      plane.rotation.z = (i / 3) * Math.PI + 0.3;
      plane.position.z = -1.6;
      shafts.add(plane);
    }
    scene.add(shafts);

    /* ------------------------- MIRRORING LIGHT POOL ------------------------- */
    const poolTex = createGlowTexture(
      "rgba(147,197,253,0.5)",
      "rgba(59,130,246,0.2)",
      "rgba(2,7,18,0)"
    );
    disposables.push(poolTex);
    const poolGeo = new THREE.CircleGeometry(4.6, 48);
    disposables.push(poolGeo);
    const pool = new THREE.Mesh(
      poolGeo,
      new THREE.MeshBasicMaterial({
        map: poolTex,
        transparent: true,
        opacity: 0.4,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    disposables.push(pool.material as THREE.Material);
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = -2.7;
    scene.add(pool);

    /* --------------------------- ORBITING FIREFLIES --------------------------- */
    const flyCount = 110;
    const flyBase: number[] = [];
    const flyPos = new Float32Array(flyCount * 3);
    const flyCol = new Float32Array(flyCount * 3);
    for (let i = 0; i < flyCount; i++) {
      const r = 1.7 + Math.random() * 3.6;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 5.5;
      flyBase.push(r, theta, y, Math.random() * Math.PI * 2, 0.4 + Math.random() * 0.9);

      const pick = Math.random();
      if (pick < 0.36) {
        flyCol[i * 3] = 1;
        flyCol[i * 3 + 1] = 1;
        flyCol[i * 3 + 2] = 1;
      } else if (pick < 0.72) {
        flyCol[i * 3] = 0.6;
        flyCol[i * 3 + 1] = 0.82;
        flyCol[i * 3 + 2] = 1;
      } else {
        flyCol[i * 3] = 1;
        flyCol[i * 3 + 1] = 0.7;
        flyCol[i * 3 + 2] = 0.85;
      }
    }
    const flyGeo = new THREE.BufferGeometry();
    flyGeo.setAttribute("position", new THREE.BufferAttribute(flyPos, 3));
    flyGeo.setAttribute("color", new THREE.BufferAttribute(flyCol, 3));
    const flyMat = new THREE.PointsMaterial({
      size: 0.09,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposables.push(flyGeo, flyMat);
    const fireflies = new THREE.Points(flyGeo, flyMat);
    scene.add(fireflies);

    /* ------------------------- FALLING PETALS DRIFTING DOWN ------------------------- */
    const fallGeo = createPetalGeometry(0.55, 0.26, 0.7, 0.12, 0.1, blueSoft, cream);
    disposables.push(fallGeo);
    interface FallingPetal {
      mesh: THREE.Mesh;
      x: number;
      z: number;
      y: number;
      speed: number;
      sway: number;
      phase: number;
    }
    const fallingPetals: FallingPetal[] = [];
    for (let i = 0; i < 10; i++) {
      const mesh = new THREE.Mesh(fallGeo, petalMaterial);
      mesh.scale.setScalar(0.6 + Math.random() * 0.6);
      scene.add(mesh);
      fallingPetals.push({
        mesh,
        x: (Math.random() - 0.5) * 9,
        z: (Math.random() - 0.5) * 5 - 1,
        y: 4 + Math.random() * 6,
        speed: 0.35 + Math.random() * 0.45,
        sway: 0.6 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
      });
    }

    /* ------------------ ONE-TIME SPARKLE BURST AT FULL BLOOM ------------------ */
    const burstCount = 140;
    const burstDir = new Float32Array(burstCount * 3);
    const burstPos = new Float32Array(burstCount * 3);
    const burstCol = new Float32Array(burstCount * 3);
    for (let i = 0; i < burstCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      burstDir[i * 3] = Math.sin(phi) * Math.cos(theta);
      burstDir[i * 3 + 1] = Math.cos(phi) * 0.8;
      burstDir[i * 3 + 2] = Math.sin(phi) * Math.sin(theta);
      const pick = Math.random();
      const col = pick < 0.4 ? [1, 1, 1] : pick < 0.75 ? [0.62, 0.83, 1] : [1, 0.72, 0.86];
      burstCol[i * 3] = col[0];
      burstCol[i * 3 + 1] = col[1];
      burstCol[i * 3 + 2] = col[2];
    }
    const burstGeo = new THREE.BufferGeometry();
    burstGeo.setAttribute("position", new THREE.BufferAttribute(burstPos, 3));
    burstGeo.setAttribute("color", new THREE.BufferAttribute(burstCol, 3));
    const burstMat = new THREE.PointsMaterial({
      size: 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposables.push(burstGeo, burstMat);
    const burst = new THREE.Points(burstGeo, burstMat);
    scene.add(burst);

    /* ---------------------- PARALLAX FROM HER FINGER ---------------------- */
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const onPointer = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.85;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.55;
    };
    const onTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        targetX = (e.touches[0].clientX / window.innerWidth - 0.5) * 0.95;
        targetY = (e.touches[0].clientY / window.innerHeight - 0.5) * 0.6;
      }
    };
    window.addEventListener("mousemove", onPointer);
    window.addEventListener("touchmove", onTouch, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    };
    window.addEventListener("resize", onResize);

    /* ---------------------------- ANIMATION LOOP ---------------------------- */
    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      curX += (targetX - curX) * 0.04;
      curY += (targetY - curY) * 0.04;

      const bloom = clamp01((t - 0.45) / 3.5);

      /* Flower: slow turn, gentle bob, and a soft lean toward her finger */
      flowerGroup.rotation.y = t * 0.16 + curX * 0.55;
      flowerGroup.rotation.x = curY * 0.3;
      flowerGroup.rotation.z = Math.sin(t * 0.4) * 0.03;
      flowerGroup.position.y = Math.sin(t * 0.65) * 0.14 - 0.18;
      flowerGroup.scale.setScalar(0.72 + 0.28 * easeOutCubic(bloom));

      /* Petals unfurl with organic overshoot + breathing twist */
      petalRigs.forEach((rig) => {
        const p = clamp01((t - rig.delay) / 2.6);
        const e = easeOutBack(p);
        rig.mesh.rotation.x = rig.closed + (rig.open - rig.closed) * e;
        rig.mesh.scale.setScalar(0.45 + 0.55 * easeOutCubic(p));
        rig.mesh.rotation.z = Math.sin(t * 0.8 + rig.spin) * 0.03;
      });

      /* Glowing rose heart */
      const pulse = 1 + Math.sin(t * 2.1) * 0.08;
      core.scale.setScalar(pulse * (0.65 + 0.35 * bloom));
      coreMat.emissiveIntensity = 0.5 + bloom * 0.85 + Math.sin(t * 2.1) * 0.12;
      coreGroup.rotation.y = -t * 0.45;

      /* Light sweep across the petals */
      petalMaterial.emissiveIntensity = 0.1 + Math.sin(t * 0.6) * 0.06 + bloom * 0.1;

      /* Backdrop halo */
      glowSprite.material.opacity = 0.12 + bloom * 0.42;
      const gs = 9.5 + bloom * 3.4 + Math.sin(t * 1.2) * 0.3;
      glowSprite.scale.set(gs, gs, 1);
      glowSprite.position.y = flowerGroup.position.y;

      /* Light shafts drift */
      shafts.rotation.y = t * 0.05;
      shafts.children.forEach((s, i) => {
        const m = (s as THREE.Mesh).material as THREE.MeshBasicMaterial;
        m.opacity = 0.05 + Math.sin(t * 0.5 + i * 2) * 0.03 + bloom * 0.03;
      });

      /* Reflective pool breathes with the bloom */
      (pool.material as THREE.MeshBasicMaterial).opacity = 0.22 + bloom * 0.35;
      pool.scale.setScalar(0.7 + bloom * 0.35);

      /* Fireflies orbit and shimmer */
      for (let i = 0; i < flyCount; i++) {
        const o = i * 5;
        const r = flyBase[o];
        const theta = flyBase[o + 1] + t * flyBase[o + 4] * 0.28;
        const y = flyBase[o + 2] + Math.sin(t * 0.8 + flyBase[o + 3]) * 0.45;
        flyPos[i * 3] = Math.cos(theta) * r + curX * 0.6;
        flyPos[i * 3 + 1] = y;
        flyPos[i * 3 + 2] = Math.sin(theta) * r * 0.7 - 0.5;
      }
      flyGeo.attributes.position.needsUpdate = true;
      flyMat.opacity = 0.35 + bloom * 0.55;

      /* Falling petals spiral down and respawn above */
      fallingPetals.forEach((p) => {
        p.y -= p.speed * 0.016;
        if (p.y < -3.4) {
          p.y = 4.5 + Math.random() * 3;
          p.x = (Math.random() - 0.5) * 9;
        }
        p.mesh.position.set(
          p.x + Math.sin(t * p.sway + p.phase) * 0.7,
          p.y,
          p.z + Math.cos(t * p.sway * 0.7 + p.phase) * 0.4
        );
        p.mesh.rotation.x += 0.012;
        p.mesh.rotation.y += 0.017;
        p.mesh.rotation.z += 0.009;
      });

      /* Sparkle burst fires once as the bloom completes */
      const burstP = clamp01((t - 3.5) / 2.2);
      if (burstP > 0 && burstP < 1) {
        const dist = easeOutCubic(burstP) * 4.2;
        for (let i = 0; i < burstCount; i++) {
          burstPos[i * 3] = burstDir[i * 3] * dist;
          burstPos[i * 3 + 1] = burstDir[i * 3 + 1] * dist + 0.3;
          burstPos[i * 3 + 2] = burstDir[i * 3 + 2] * dist;
        }
        burstGeo.attributes.position.needsUpdate = true;
        burstMat.opacity = Math.sin(burstP * Math.PI) * 0.95;
      } else {
        burstMat.opacity = 0;
      }

      /* Cinematic orbit + dolly-in */
      const ce = easeInOutCubic(clamp01(t / 4.6));
      const orbitAngle = -0.45 + t * 0.075;
      const radius = 9.4 - 3.4 * ce;
      camera.position.set(
        Math.sin(orbitAngle) * radius + curX * 0.9,
        2.5 - 1.5 * ce + curY * 0.7,
        Math.cos(orbitAngle) * radius
      );
      camera.lookAt(0, -0.15, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onPointer);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("resize", onResize);

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-between overflow-hidden bg-[#020712] transition-opacity duration-1000 pt-16 sm:pt-20 pb-9 sm:pb-12 ${
        leaving ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Deep twilight backdrop matching the site gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 44%, rgba(96,165,250,0.24) 0%, transparent 56%), radial-gradient(ellipse at 50% 78%, rgba(244,114,182,0.2) 0%, transparent 56%), linear-gradient(180deg, #01050e 0%, #04132c 34%, #082552 68%, #0d3872 100%)",
        }}
      />

      {/* Three.js flower */}
      <div ref={mountRef} className="absolute inset-0" />

      {/* Soft vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_32%,rgba(1,5,14,0.88)_100%)] pointer-events-none" />

      <button onClick={handleEnter} aria-label="Enter" className="absolute inset-0 cursor-pointer" />

      <button
        onClick={handleEnter}
        className="absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-blue border border-sky-400/30 text-[11px] text-sky-200 hover:text-white transition-colors cursor-pointer"
      >
        <X className="w-3 h-3" />
        <span>Skip</span>
      </button>

      {/* Title block */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 pointer-events-none">
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-blue border border-pink-300/35 text-[10px] sm:text-xs text-sky-100 tracking-widest uppercase mb-3 transition-all duration-1000 ${
            showTitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-pink-300" />
          <span>{BIRTHDAY_INFO.birthDate} • A Dream Made For You</span>
          <Sparkles className="w-3.5 h-3.5 text-sky-300" />
        </div>

        <h1
          className={`font-script text-5xl sm:text-7xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-sky-200 via-pink-200 to-sky-300 font-bold transition-all duration-1000 glow-blue-intense ${
            showTitle ? "opacity-100 scale-100" : "opacity-0 scale-90"
          }`}
        >
          {BIRTHDAY_INFO.herName}
        </h1>

        <p
          className={`mt-1.5 font-serif-romantic text-base sm:text-2xl text-sky-100 font-semibold tracking-wide transition-all duration-1000 delay-150 ${
            showTitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Happy 16th Birthday
        </p>
      </div>

      {/* Enter button */}
      <div className="absolute bottom-9 sm:bottom-13 z-20 flex flex-col items-center gap-2.5 px-6">
        <button
          onClick={handleEnter}
          className={`group relative inline-flex items-center gap-3 px-7 py-3.5 sm:px-10 sm:py-4 rounded-full bg-gradient-to-r from-blue-600 via-pink-500 to-blue-600 hover:from-blue-500 hover:via-pink-400 hover:to-blue-500 text-white font-semibold text-sm sm:text-base shadow-[0_0_35px_rgba(244,114,182,0.55)] hover:shadow-[0_0_55px_rgba(244,114,182,0.8)] transition-all duration-700 hover:scale-105 active:scale-95 cursor-pointer border border-pink-200/40 ${
            showButton ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"
          }`}
        >
          <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-white group-hover:scale-125 transition-transform" />
          <span>Tap to Enter Your Dream World 💙🌸</span>
          <Sparkles
            className="w-4 h-4 sm:w-5 sm:h-5 animate-spin"
            style={{ animationDuration: "5s" }}
          />
        </button>

        <p
          className={`text-[10px] sm:text-xs text-sky-300/70 transition-all duration-1000 delay-300 ${
            showButton ? "opacity-100" : "opacity-0"
          }`}
        >
          From {BIRTHDAY_INFO.myName} — with every bit of my heart
        </p>
      </div>
    </div>
  );
};
