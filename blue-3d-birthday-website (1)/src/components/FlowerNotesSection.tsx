import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { X, Sparkles } from "lucide-react";

interface Note {
  id: string;
  title: string;
  text: string;
  isMain?: boolean;
}

const NOTES: Note[] = [
  {
    id: "love-all",
    title: "I Love Everything About You",
    text: "Yk I love everything about you and I don't want you to change a thing about yourself, but just keep growing to become a better person for yourself, me and your parents. I really love how you take care of yourself. You literally take advice and the way you want to change for the betterment of yourself is something that is really admirable, baby.",
  },
  {
    id: "beauty",
    title: "Your Beauty",
    text: "Your beauty is something else. Your eyes draw me towards you. With the way I love braces, they would probably be my fav thing about you, but your eyes, man, your eyes. Looking at them. Takes me to another place where only you and me belong.",
  },
  {
    id: "strength",
    title: "You Are So Strong",
    text: "You're also so strong. If some went through your life, they wouldn't be able to survive without vapes, soak and all, but there's you, queen. Remember you're not alone — you have a partner woven in the same manner, and I just want to reassure you that you will be successful. Just give your worries to God and I promise to love you along the way.",
    isMain: true,
  },
  {
    id: "here-to-stay",
    title: "I'm Here To Stay",
    text: "I also want to reassure you that we might fight and all, but I'm really here to stay, baby. I love you so much. Keep shining my queen, forever and always yours.",
  },
];

/* ==================================================================
   THE EXACT SAME FLOWER AS THE WELCOMING FlowerIntro.
   Real curved petal surfaces, vertex colours (blue root → rose tip),
   rose-heart spiral, stamen filaments + anthers, dew drops, and a
   glowing iridescent core. Reused verbatim so the note flowers look
   identical to the one she already loves.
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

    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.14})`;
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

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

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const GOLDEN_ANGLE = 2.399963;

/* Build ONE full welcome-style flower. Returns the group + per-petal rigs for bloom animation. */
function buildWelcomeFlower(petalTex: THREE.CanvasTexture): {
  group: THREE.Group;
  petalRigs: Array<{ mesh: THREE.Mesh; closed: number; open: number; delay: number; spin: number }>;
  core: THREE.Mesh;
  coreMat: THREE.MeshPhysicalMaterial;
} {
  const group = new THREE.Group();
  const petalRigs: Array<{ mesh: THREE.Mesh; closed: number; open: number; delay: number; spin: number }> = [];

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

  const blueDeep = new THREE.Color(0x1e4fd0);
  const blueMid = new THREE.Color(0x5fa3f7);
  const blueSoft = new THREE.Color(0x93c5fd);
  const roseMid = new THREE.Color(0xf472b6);
  const roseSoft = new THREE.Color(0xfbcfe8);
  const cream = new THREE.Color(0xfff1f7);

  /* Layered bloom rings — identical geometry + colour ramp to the welcome flower */
  const layers = [
    { count: 9, length: 1.85, width: 0.72, cup: 0.95, bend: 0.17, twist: 0.1, closed: 0.06, open: 1.42, delay: 0.5, yOffset: 0, root: blueDeep, tip: blueSoft },
    { count: 8, length: 1.5, width: 0.6, cup: 0.9, bend: 0.15, twist: 0.12, closed: 0.14, open: 1.08, delay: 0.95, yOffset: 0.06, root: blueMid, tip: roseSoft },
    { count: 7, length: 1.15, width: 0.5, cup: 0.85, bend: 0.14, twist: 0.14, closed: 0.22, open: 0.78, delay: 1.4, yOffset: 0.12, root: roseMid, tip: cream },
    { count: 6, length: 0.88, width: 0.4, cup: 0.8, bend: 0.12, twist: 0.15, closed: 0.3, open: 0.52, delay: 1.8, yOffset: 0.18, root: roseSoft, tip: cream },
  ];

  layers.forEach((layer, li) => {
    const geo = createPetalGeometry(layer.length, layer.width, layer.cup, layer.bend, layer.twist, layer.root, layer.tip);
    for (let i = 0; i < layer.count; i++) {
      const pivot = new THREE.Group();
      pivot.rotation.y = (i / layer.count) * Math.PI * 2 + li * 0.4;
      pivot.position.y = layer.yOffset;
      pivot.rotation.z = (Math.random() - 0.5) * 0.07;

      const mesh = new THREE.Mesh(geo, petalMaterial);
      mesh.rotation.x = layer.closed;
      mesh.scale.setScalar(0.45);
      pivot.add(mesh);
      group.add(pivot);

      petalRigs.push({
        mesh,
        closed: layer.closed,
        open: layer.open,
        delay: layer.delay + Math.random() * 0.3,
        spin: Math.random() * Math.PI * 2,
      });
    }
  });

  /* Rose-heart: golden-angle spiral of cupped petals */
  const heartCount = 13;
  const heartGeo = createPetalGeometry(0.72, 0.33, 0.78, 0.1, 0.18, roseMid, cream);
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
    group.add(pivot);

    petalRigs.push({
      mesh,
      closed: 0.52,
      open: 1.0 + (i % 3) * 0.12,
      delay: 2.1 + i * 0.06,
      spin: Math.random() * Math.PI * 2,
    });
  }

  /* Sepals */
  const sepalGeo = createPetalGeometry(1.15, 0.3, 0.62, 0.32, 0.05, new THREE.Color(0x0b5f7a), new THREE.Color(0x22b8cf));
  const sepalMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    vertexColors: true,
    roughness: 0.48,
    metalness: 0.12,
    side: THREE.DoubleSide,
  });
  for (let i = 0; i < 6; i++) {
    const pivot = new THREE.Group();
    pivot.rotation.y = (i / 6) * Math.PI * 2 + 0.28;
    const mesh = new THREE.Mesh(sepalGeo, sepalMat);
    mesh.rotation.x = 2.0;
    pivot.add(mesh);
    group.add(pivot);
  }

  /* Core: glowing iridescent heart + stamen filaments + anthers */
  const coreGroup = new THREE.Group();
  coreGroup.position.y = 0.34;
  group.add(coreGroup);

  const coreGeo = new THREE.IcosahedronGeometry(0.26, 3);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: 0xfde2ef,
    emissive: 0xf9a8d4,
    emissiveIntensity: 1.0,
    roughness: 0.22,
    metalness: 0.08,
    clearcoat: 1,
    iridescence: 0.8,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  coreGroup.add(core);

  const antherGeo = new THREE.SphereGeometry(0.06, 10, 10);
  const antherMat = new THREE.MeshStandardMaterial({
    color: 0xfff7d6,
    emissive: 0xbfdbfe,
    emissiveIntensity: 0.85,
    roughness: 0.28,
    metalness: 0.65,
  });
  const filamentMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    emissive: 0x93c5fd,
    emissiveIntensity: 0.35,
    roughness: 0.4,
    metalness: 0.3,
  });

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
    coreGroup.add(new THREE.Mesh(tube, filamentMat));

    const anther = new THREE.Mesh(antherGeo, antherMat);
    anther.position.copy(curve.getPoint(1));
    coreGroup.add(anther);
  }

  /* Dew drops on some petals */
  const dewGeo = new THREE.SphereGeometry(0.055, 12, 12);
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
  petalRigs.forEach((rig, idx) => {
    if (idx % 3 !== 0) return;
    for (let k = 0; k < 2; k++) {
      const drop = new THREE.Mesh(dewGeo, dewMat);
      drop.position.set(
        (Math.random() - 0.5) * 0.25,
        0.5 + Math.random() * 0.6,
        (Math.random() - 0.5) * 0.2
      );
      drop.scale.setScalar(0.6 + Math.random() * 0.8);
      rig.mesh.add(drop);
    }
  });

  return { group, petalRigs, core, coreMat };
}

export const FlowerNotesSection: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [bloomed, setBloomed] = useState(false);
  const [activeNote, setActiveNote] = useState<Note | null>(null);

  const bloomedRef = useRef(false);
  const flowerDataRef = useRef<Array<{ group: THREE.Group; petalRigs: any[]; core: THREE.Mesh; coreMat: THREE.MeshPhysicalMaterial; baseY: number; noteIdx: number }>>([]);
  const glowSpritesRef = useRef<THREE.Sprite[]>([]);

  useEffect(() => {
    bloomedRef.current = bloomed;
  }, [bloomed]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const width = mount.clientWidth || 400;
    const height = mount.clientHeight || 300;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 8.6);
    camera.lookAt(0, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    mount.appendChild(renderer.domElement);

    /* Lighting — same as welcome flower */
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

    const petalTex = createPetalTexture();
    const glowTex = createGlowTexture("rgba(244,114,182,0.55)", "rgba(147,197,253,0.25)", "rgba(147,197,253,0)");

    /* ONE big flower on top with 3 smaller ones branching down along a stem,
       like a real flower branch — main bloom up top, side blooms along the branch */
    const positions = [
      new THREE.Vector3(0, 1.9, 0),         // main big flower — top of the branch
      new THREE.Vector3(-1.9, 0.5, -0.3),  // branch out left
      new THREE.Vector3(1.9, 0.5, -0.3),   // branch out right
      new THREE.Vector3(-0.2, -1.3, 0.2),  // branch down the stem
    ];
    const scales = [1.3, 0.6, 0.6, 0.6];

    flowerDataRef.current = [];
    glowSpritesRef.current = [];

    positions.forEach((pos, i) => {
      const { group, petalRigs, core, coreMat } = buildWelcomeFlower(petalTex);
      group.position.copy(pos);
      group.scale.setScalar(scales[i]);
      scene.add(group);
      flowerDataRef.current.push({ group, petalRigs, core, coreMat, baseY: pos.y, noteIdx: i });

      const spriteMat = new THREE.SpriteMaterial({ map: glowTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.copy(pos);
      sprite.scale.setScalar(3.2);
      scene.add(sprite);
      glowSpritesRef.current.push(sprite);
    });

    /* Tap a flower to open its note */
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const onPointer = (e: PointerEvent) => {
      if (!bloomedRef.current) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const targets = flowerDataRef.current.map((f) => f.group);
      const hits = raycaster.intersectObjects(targets, true);
      if (hits.length > 0) {
        const obj = hits[0].object;
        let idx = -1;
        flowerDataRef.current.forEach((f, i) => {
          f.group.traverse((o) => { if (o === obj) idx = i; });
        });
        if (idx >= 0) setActiveNote(NOTES[idx]);
      }
    };
    renderer.domElement.addEventListener("pointerdown", onPointer);

    /* Animation loop */
    let frameId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const b = bloomedRef.current ? easeOutCubic(clamp01((t - 0.2) / 2.8)) : 0;

      flowerDataRef.current.forEach((f, i) => {
        f.group.position.y = f.baseY + Math.sin(t * 0.65 + i) * 0.12;
        f.group.rotation.y = t * 0.16 + i * 0.3;
        f.group.rotation.z = Math.sin(t * 0.4 + i) * 0.03;
        f.group.scale.setScalar(scales[i] * (0.55 + 0.45 * easeOutCubic(clamp01((t - 0.2) / 2.6))));

        f.petalRigs.forEach((rig) => {
          const p = clamp01((t - rig.delay) / 2.6);
          const e = easeOutBack(p);
          rig.mesh.rotation.x = rig.closed + (rig.open - rig.closed) * e * (bloomedRef.current ? 1 : 0);
          rig.mesh.scale.setScalar((0.45 + 0.55 * easeOutCubic(p)) * (bloomedRef.current ? 1 : 0.2));
          rig.mesh.rotation.z = Math.sin(t * 0.8 + rig.spin) * 0.03;
        });

        const pulse = 1 + Math.sin(t * 2.1 + i) * 0.08;
        f.core.scale.setScalar(pulse * (0.65 + 0.35 * b));
        f.coreMat.emissiveIntensity = 0.5 + b * 0.85 + Math.sin(t * 2.1 + i) * 0.12;
      });

      glowSpritesRef.current.forEach((sprite, i) => {
        sprite.material.opacity = 0.12 + b * 0.42;
        const gs = (i === 0 ? 4.2 : 2.6) + b * 1.2 + Math.sin(t * 1.2) * 0.3;
        sprite.scale.set(gs, gs, 1);
        sprite.position.y = flowerDataRef.current[i].baseY + Math.sin(t * 0.65 + i) * 0.12;
      });

      camera.position.x = Math.sin(t * 0.12) * 0.3;
      camera.position.y = 0.4 + Math.sin(t * 0.18) * 0.12;
      camera.lookAt(0, 0.2, 0);
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = mount.clientWidth || 400;
      const h = mount.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frameId);
      renderer.domElement.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("resize", onResize);
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="flower-notes"
      className="py-20 px-4 relative z-10 max-w-3xl mx-auto text-center scroll-mt-24"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/12 rounded-full blur-[130px] pointer-events-none" />

      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-blue border border-pink-400/30 text-sky-100 text-xs sm:text-sm mb-4">
        <Sparkles className="w-3.5 h-3.5 text-pink-300" />
        <span className="font-semibold uppercase tracking-widest text-[11px]">
          Words in Bloom
        </span>
      </div>

      <h2 className="text-3xl sm:text-5xl font-serif-romantic font-bold text-sky-100 mb-3 glow-blue-text">
        Notes For You, In Bloom 🌹💙
      </h2>
      <p className="text-sm sm:text-base text-sky-200/85 max-w-xl mx-auto mb-12 font-light leading-relaxed">
        Tap the garden below and it will open into four flowers — one for each note I wrote for you.
      </p>

      {/* The 3D flower garden — exact same flowers as the welcome screen.
          Translucent background so the blooms float beautifully against the page. */}
      <div
        ref={mountRef}
        className="relative mx-auto w-full aspect-square max-w-xl rounded-3xl overflow-hidden cursor-pointer bg-[radial-gradient(ellipse_at_50%_44%,rgba(96,165,250,0.10)_0%,transparent_58%),radial-gradient(ellipse_at_50%_78%,rgba(244,114,182,0.08)_0%,transparent_58%)] backdrop-blur-sm"
        style={{ backgroundColor: "rgba(4, 19, 44, 0.25)" }}
      />

      {!bloomed && (
        <button
          onClick={() => setBloomed(true)}
          className="block mx-auto mt-2 text-sm text-sky-200/90 font-light animate-pulse"
          aria-label="Bloom the flowers"
        >
          Tap the garden to bloom 🌹
        </button>
      )}

      {activeNote && (
        <div
          onClick={() => setActiveNote(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-blue max-w-md w-full p-6 sm:p-8 rounded-3xl border border-pink-300/40 shadow-[0_0_60px_rgba(244,114,182,0.4)] text-left relative animate-float-gentle"
          >
            <button
              onClick={() => setActiveNote(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full glass-blue hover:bg-pink-500/20 text-sky-200 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-pink-300" />
            </button>

            <div className="flex justify-center mb-4">
              <span className="text-3xl">🌹</span>
            </div>

            <h3 className="text-center font-serif-romantic font-bold text-xl sm:text-2xl text-sky-100 mb-3 glow-blue-text">
              {activeNote.title}
            </h3>
            <p className="text-sm sm:text-base text-sky-200/90 font-light leading-relaxed font-serif-romantic whitespace-pre-line">
              {activeNote.text}
            </p>

            {activeNote.isMain && (
              <p className="mt-4 text-center text-sm font-script text-amber-200 italic">
                “Ephesians 3:17 – Trusting in Christ lets His love take root in your
                heart and keep you grounded.”
              </p>
            )}

            <div className="mt-5 pt-4 border-t border-sky-400/20 flex items-center justify-center text-xs text-sky-300/70">
              <span className="font-script text-lg text-pink-200">
                With all my love, Kuda 💙🌸
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FlowerNotesSection;
