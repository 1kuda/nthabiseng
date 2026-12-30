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
    text: "Your beauty is something else. Your eyes draw me towards you. With the way I love braces, they would probably be my fav thing about you, but your eyes, man, your eyes. Looking at them.",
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
   Petal geometry — the SAME curved petal surface as the welcoming
   FlowerIntro. Silhouette narrows at the base, swells mid, points at
   the tip. Vertex colours paint a deep-blue root melting into a pale
   rose tip.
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

/* Delicate vein + sheen texture — same organic petal texture as welcome flower */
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

/* Soft radial halo for glow sprites */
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

/* A single 3D flower — layered petal rings + glowing core, matching the
   welcoming flower. Returns the group plus an update(bloom) for animation. */
interface FlowerRig {
  group: THREE.Group;
  update: (t: number, bloom: number) => void;
  petalMeshes: THREE.Mesh[];
  core: THREE.Mesh;
  coreMat: THREE.MeshBasicMaterial;
}

interface FlowerColors {
  root: THREE.Color;
  tip: THREE.Color;
}

function buildFlower(colors: FlowerColors, scale: number): FlowerRig {
  const group = new THREE.Group();
  const petalMeshes: THREE.Mesh[] = [];

  const layers = [
    { count: 9, length: 1.85, width: 0.72, cup: 0.95, bend: 0.17, twist: 0.1, closed: 0.06, open: 1.42, delay: 0.0 },
    { count: 8, length: 1.5, width: 0.6, cup: 0.9, bend: 0.15, twist: 0.12, closed: 0.14, open: 1.08, delay: 0.15 },
    { count: 7, length: 1.15, width: 0.5, cup: 0.85, bend: 0.14, twist: 0.14, closed: 0.22, open: 0.78, delay: 0.3 },
    { count: 6, length: 0.88, width: 0.4, cup: 0.8, bend: 0.12, twist: 0.15, closed: 0.3, open: 0.52, delay: 0.45 },
  ];

  layers.forEach((layer, li) => {
    const root = li === 0 ? colors.root : colors.root.clone().lerp(colors.tip, li * 0.18);
    const tip = li >= 2 ? colors.tip : colors.root.clone().lerp(colors.tip, 0.5 + li * 0.15);
    const geo = createPetalGeometry(layer.length, layer.width, layer.cup, layer.bend, layer.twist, root, tip);
    const mesh = new THREE.Mesh(geo, petalMaterial);
    mesh.position.y = layer.length * 0.5 + li * 0.04;
    mesh.userData = { closed: layer.closed, open: layer.open, delay: layer.delay, spin: li * 0.7 };
    group.add(mesh);
    petalMeshes.push(mesh);
  });

  group.scale.setScalar(scale);
  return { group, update: () => {}, petalMeshes, core: new THREE.Mesh(), coreMat: new THREE.MeshBasicMaterial() };
}

/* Shared physical petal material — same glossy look as the welcome flower */
const petalMaterial = new THREE.MeshPhysicalMaterial({
  color: 0xffffff,
  vertexColors: true,
  map: createPetalTexture(),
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

export const FlowerNotesSection: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [bloomed, setBloomed] = useState(false);
  const [activeNote, setActiveNote] = useState<Note | null>(null);

  const bloomedRef = useRef(false);
  const flowersRef = useRef<FlowerRig[]>([]);
  const coresRef = useRef<THREE.Mesh[]>([]);
  const coreMatsRef = useRef<THREE.MeshBasicMaterial[]>([]);
  const glowSpritesRef = useRef<THREE.Sprite[]>([]);
  const noteIndexRef = useRef<number[]>([]);

  useEffect(() => {
    bloomedRef.current = bloomed;
  }, [bloomed]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 1.4, 7.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    mount.appendChild(renderer.domElement);

    /* ---- Lighting — matching the welcoming flower ---- */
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

    /* ---- 4 flowers: 1 main center + 3 around ---- */
    const blueDeep = new THREE.Color(0x1e4fd0);
    const blueMid = new THREE.Color(0x5fa3f7);
    const blueSoft = new THREE.Color(0x93c5fd);
    const roseMid = new THREE.Color(0xf472b6);
    const roseSoft = new THREE.Color(0xfbcfe8);
    const cream = new THREE.Color(0xfff1f7);

    const palettes: FlowerColors[] = [
      { root: roseMid, tip: cream },
      { root: blueMid, tip: roseSoft },
      { root: blueDeep, tip: blueSoft },
      { root: blueMid, tip: roseSoft },
    ];
    // positions: center + 3 around in a triangle
    const positions = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-2.1, 0.1, -0.6),
      new THREE.Vector3(2.1, 0.1, -0.6),
      new THREE.Vector3(0, 0.1, 1.6),
    ];
    const scales = [1.0, 0.62, 0.62, 0.62];

    const glowTex = createGlowTexture("rgba(244,114,182,0.55)", "rgba(147,197,253,0.25)", "rgba(147,197,253,0)");
    const coreGlowTex = createGlowTexture("rgba(255,241,247,0.9)", "rgba(251,207,232,0.4)", "rgba(251,207,232,0)");

    flowersRef.current = [];
    coresRef.current = [];
    coreMatsRef.current = [];
    glowSpritesRef.current = [];

    palettes.forEach((colors, i) => {
      const rig = buildFlower(colors, scales[i]);
      rig.group.position.copy(positions[i]);
      scene.add(rig.group);
      flowersRef.current.push(rig);

      /* glowing core */
      const coreGeo = new THREE.SphereGeometry(0.22, 24, 24);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xfff1f7,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      core.position.copy(positions[i]);
      core.position.y += 0.55;
      scene.add(core);
      coresRef.current.push(core);
      coreMatsRef.current.push(coreMat);

      /* back halo sprite */
      const spriteMat = new THREE.SpriteMaterial({ map: glowTex, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.copy(positions[i]);
      sprite.scale.setScalar(3.2);
      scene.add(sprite);
      glowSpritesRef.current.push(sprite);

      noteIndexRef.current.push(i);
    });

    /* ---- Raycasting: tap a flower to open its note ---- */
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hovered = -1;

    const onPointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (!bloomedRef.current) return;
      raycaster.setFromCamera(pointer, camera);
      const targets = flowersRef.current.map((f) => f.group);
      const hits = raycaster.intersectObjects(targets, true);
      if (hits.length > 0) {
        const obj = hits[0].object;
        let idx = -1;
        flowersRef.current.forEach((f, i) => {
          f.group.traverse((o) => {
            if (o === obj) idx = i;
          });
        });
        if (idx >= 0) {
          setActiveNote(NOTES[noteIndexRef.current[idx]]);
        }
      }
    };
    renderer.domElement.addEventListener("pointerdown", onPointer);

    /* ---- Animation loop ---- */
    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const bloomTarget = bloomedRef.current ? 1 : 0;
      const bloom = clamp01((t * 0.4 - 0.2) * bloomTarget + (bloomedRef.current ? 0 : 0));
      const b = bloomedRef.current ? easeOutCubic(clamp01((t - 0.2) / 2.6)) : 0;

      flowersRef.current.forEach((rig, i) => {
        const baseY = positions[i].y;
        const bob = Math.sin(t * 0.65 + i) * 0.12;
        rig.group.position.y = baseY + bob;
        rig.group.rotation.y = t * 0.16 + i * 0.3;
        rig.group.rotation.z = Math.sin(t * 0.4 + i) * 0.03;
        rig.group.scale.setScalar(scales[i] * (0.55 + 0.45 * easeOutCubic(clamp01((t - 0.3) / 2.6))));

        rig.petalMeshes.forEach((mesh) => {
          const ud = mesh.userData as { closed: number; open: number; delay: number; spin: number };
          const p = clamp01((t - ud.delay) / 2.6);
          const e = easeOutBack(p);
          mesh.rotation.x = ud.closed + (ud.open - ud.closed) * e * (bloomedRef.current ? 1 : 0.0);
          mesh.scale.setScalar(0.45 + 0.55 * easeOutCubic(p) * (bloomedRef.current ? 1 : 0.2));
          mesh.rotation.z = Math.sin(t * 0.8 + ud.spin) * 0.03;
        });
      });

      /* cores pulse */
      coresRef.current.forEach((core, i) => {
        const pulse = 1 + Math.sin(t * 2.1 + i) * 0.08;
        const scale = scales[i] * pulse * (0.65 + 0.35 * b);
        core.scale.setScalar(scale);
        coreMatsRef.current[i].opacity = 0.5 + b * 0.85 + Math.sin(t * 2.1 + i) * 0.12;
        coresRef.current[i].rotation.y = -t * 0.45;
      });

      /* halos */
      glowSpritesRef.current.forEach((sprite, i) => {
        sprite.material.opacity = 0.12 + b * 0.42;
        const gs = (i === 0 ? 4.2 : 2.6) + b * 1.2 + Math.sin(t * 1.2) * 0.3;
        sprite.scale.set(gs, gs, 1);
        sprite.position.y = positions[i].y + Math.sin(t * 0.65 + i) * 0.12;
      });

      /* subtle camera sway */
      camera.position.x = Math.sin(t * 0.12) * 0.3;
      camera.position.y = 1.4 + Math.sin(t * 0.18) * 0.12;
      camera.lookAt(0, 0.1, 0);

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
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

  const main = NOTES.find((n) => n.isMain) ?? NOTES[0];
  const others = NOTES.filter((n) => !n.isMain);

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
        Tap the flower below and it will open into four — one for each note I wrote for you.
      </p>

      {/* The 3D flower garden */}
      <div
        ref={mountRef}
        className="relative mx-auto w-full aspect-[4/3] sm:aspect-square max-w-xl rounded-3xl overflow-hidden bg-[radial-gradient(ellipse_at_50%_44%,rgba(96,165,250,0.18)_0%,transparent_56%),radial-gradient(ellipse_at_50%_78%,rgba(244,114,182,0.16)_0%,transparent_56%),linear-gradient(180deg,#04132c_0%,#082552_100%)] cursor-pointer"
      />

      {/* Tap hint (shown until bloomed) */}
      {!bloomed && (
        <button
          onClick={() => setBloomed(true)}
          className="block mx-auto mt-2 text-sm text-sky-200/90 font-light animate-pulse"
          aria-label="Bloom the flowers"
        >
          Tap the garden to bloom 🌹
        </button>
      )}

      {/* Note modal */}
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
