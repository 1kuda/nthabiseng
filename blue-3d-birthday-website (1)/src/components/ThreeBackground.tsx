import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export const ThreeBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020712, 0.022);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 22;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Realistic Dual-Tone Lighting: Dreamy Blue & Soft Romantic Blush Pink
    const ambientLight = new THREE.AmbientLight(0x4a72b2, 0.85);
    scene.add(ambientLight);

    // Main sky blue directional light
    const blueKeyLight = new THREE.DirectionalLight(0xbae6fd, 1.5);
    blueKeyLight.position.set(12, 22, 16);
    scene.add(blueKeyLight);

    // Warm romantic blush pink rim/accent light
    const pinkRimLight = new THREE.DirectionalLight(0xf472b6, 1.4);
    pinkRimLight.position.set(-16, -10, 12);
    scene.add(pinkRimLight);

    // Soft point light glowing in center
    const pointLight = new THREE.PointLight(0x93c5fd, 2.2, 55);
    pointLight.position.set(0, 2, 12);
    scene.add(pointLight);

    // Group for floating 3D shapes
    const floatersGroup = new THREE.Group();
    scene.add(floatersGroup);

    // Create 3D Heart Shape with realistic curvature
    const createHeartShape = () => {
      const shape = new THREE.Shape();
      const x = 0, y = 0;
      shape.moveTo(x + 0.25, y + 0.25);
      shape.bezierCurveTo(x + 0.25, y + 0.25, x + 0.2, y, x, y);
      shape.bezierCurveTo(x - 0.3, y, x - 0.3, y + 0.35, x - 0.3, y + 0.35);
      shape.bezierCurveTo(x - 0.3, y + 0.55, x - 0.1, y + 0.77, x + 0.25, y + 0.95);
      shape.bezierCurveTo(x + 0.6, y + 0.77, x + 0.8, y + 0.55, x + 0.8, y + 0.35);
      shape.bezierCurveTo(x + 0.8, y + 0.35, x + 0.8, y, x + 0.5, y);
      shape.bezierCurveTo(x + 0.35, y, x + 0.25, y + 0.25, x + 0.25, y + 0.25);
      return shape;
    };

    const heartShape = createHeartShape();
    const extrudeSettings = {
      depth: 0.28,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.09,
      bevelThickness: 0.09,
    };
    const heartGeometry = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
    heartGeometry.center();

    // 3D Star & Bubble Geometries
    const starGeometry = new THREE.IcosahedronGeometry(0.55, 0);
    const bubbleGeometry = new THREE.SphereGeometry(0.68, 28, 28);

    // Realistic Materials in Blue, Blush Pink, and Glossy Silver
    const blueGlassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x60a5fa,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.25,
      roughness: 0.12,
      metalness: 0.15,
      transmission: 0.65,
      transparent: true,
      opacity: 0.88,
      reflectivity: 0.85,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
    });

    const blushPinkGlassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf472b6,
      emissive: 0x9d174d,
      emissiveIntensity: 0.28,
      roughness: 0.14,
      metalness: 0.12,
      transmission: 0.62,
      transparent: true,
      opacity: 0.86,
      reflectivity: 0.88,
      clearcoat: 0.85,
      clearcoatRoughness: 0.1,
    });

    const skyBlueMetallicMaterial = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      roughness: 0.2,
      metalness: 0.45,
    });

    const silverRoseMaterial = new THREE.MeshStandardMaterial({
      color: 0xfce7f3,
      roughness: 0.15,
      metalness: 0.75,
    });

    interface FloatingItem {
      mesh: THREE.Mesh;
      baseY: number;
      speedY: number;
      rotSpeedX: number;
      rotSpeedY: number;
      rotSpeedZ: number;
      amplitude: number;
      offset: number;
    }

    const floatingItems: FloatingItem[] = [];

    // Create 20 floating hearts (mix of blue & soft blush pink)
    for (let i = 0; i < 20; i++) {
      const mat = i % 3 === 0 ? blushPinkGlassMaterial : i % 3 === 1 ? blueGlassMaterial : skyBlueMetallicMaterial;
      const mesh = new THREE.Mesh(heartGeometry, mat);
      const scale = 0.8 + Math.random() * 0.95;
      mesh.scale.set(scale, scale, scale);
      mesh.position.set(
        (Math.random() - 0.5) * 38,
        (Math.random() - 0.5) * 42,
        (Math.random() - 0.5) * 20 - 2
      );
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.PI);
      floatersGroup.add(mesh);

      floatingItems.push({
        mesh,
        baseY: mesh.position.y,
        speedY: 0.3 + Math.random() * 0.5,
        rotSpeedX: (Math.random() - 0.5) * 0.012,
        rotSpeedY: (Math.random() - 0.5) * 0.018,
        rotSpeedZ: (Math.random() - 0.5) * 0.008,
        amplitude: 0.8 + Math.random() * 1.3,
        offset: Math.random() * Math.PI * 2,
      });
    }

    // Create 16 3D crystal stars (silver and soft rose)
    for (let i = 0; i < 16; i++) {
      const mat = i % 2 === 0 ? silverRoseMaterial : skyBlueMetallicMaterial;
      const mesh = new THREE.Mesh(starGeometry, mat);
      const scale = 0.65 + Math.random() * 0.85;
      mesh.scale.set(scale, scale, scale);
      mesh.position.set(
        (Math.random() - 0.5) * 38,
        (Math.random() - 0.5) * 44,
        (Math.random() - 0.5) * 18 - 1
      );
      floatersGroup.add(mesh);

      floatingItems.push({
        mesh,
        baseY: mesh.position.y,
        speedY: 0.22 + Math.random() * 0.4,
        rotSpeedX: (Math.random() - 0.5) * 0.02,
        rotSpeedY: (Math.random() - 0.5) * 0.022,
        rotSpeedZ: (Math.random() - 0.5) * 0.018,
        amplitude: 0.7 + Math.random() * 1.1,
        offset: Math.random() * Math.PI * 2,
      });
    }

    // Create 20 glowing translucent bubbles with realistic reflections
    for (let i = 0; i < 20; i++) {
      const mat = i % 2 === 0 ? blueGlassMaterial : blushPinkGlassMaterial;
      const mesh = new THREE.Mesh(bubbleGeometry, mat);
      const scale = 0.5 + Math.random() * 1.1;
      mesh.scale.set(scale, scale, scale);
      mesh.position.set(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 46,
        (Math.random() - 0.5) * 16 - 3
      );
      floatersGroup.add(mesh);

      floatingItems.push({
        mesh,
        baseY: mesh.position.y,
        speedY: 0.35 + Math.random() * 0.55,
        rotSpeedX: 0.004,
        rotSpeedY: 0.007,
        rotSpeedZ: 0.004,
        amplitude: 1.0 + Math.random() * 1.4,
        offset: Math.random() * Math.PI * 2,
      });
    }

    // Particle Sparkle Starfield (stardust in sky blue, soft white, and baby pink)
    const starCount = 380;
    const starCoords = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      starCoords[i * 3] = (Math.random() - 0.5) * 85;
      starCoords[i * 3 + 1] = (Math.random() - 0.5) * 85;
      starCoords[i * 3 + 2] = (Math.random() - 0.5) * 42 - 10;

      const r = Math.random();
      if (r < 0.35) {
        // Soft white / diamond
        starColors[i * 3] = 0.98;
        starColors[i * 3 + 1] = 0.98;
        starColors[i * 3 + 2] = 1.0;
      } else if (r < 0.7) {
        // Sky baby blue
        starColors[i * 3] = 0.62;
        starColors[i * 3 + 1] = 0.82;
        starColors[i * 3 + 2] = 1.0;
      } else {
        // Romantic soft blush pink
        starColors[i * 3] = 0.98;
        starColors[i * 3 + 1] = 0.68;
        starColors[i * 3 + 2] = 0.82;
      }
    }

    const starParticlesGeometry = new THREE.BufferGeometry();
    starParticlesGeometry.setAttribute("position", new THREE.BufferAttribute(starCoords, 3));
    starParticlesGeometry.setAttribute("color", new THREE.BufferAttribute(starColors, 3));

    const starParticlesMaterial = new THREE.PointsMaterial({
      size: 0.38,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });

    const starPoints = new THREE.Points(starParticlesGeometry, starParticlesMaterial);
    scene.add(starPoints);

    // Parallax mouse/touch tracking
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handlePointerMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 3;
      targetY = (e.clientY / window.innerHeight - 0.5) * 3;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        targetX = (e.touches[0].clientX / window.innerWidth - 0.5) * 3.5;
        targetY = (e.touches[0].clientY / window.innerHeight - 0.5) * 3.5;
      }
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      targetY = (scrollY * 0.0025) % 4;
    };

    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Handle Window Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth parallax
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      floatersGroup.rotation.y = currentX * 0.14;
      floatersGroup.rotation.x = currentY * 0.14;

      starPoints.rotation.y = elapsedTime * 0.02;
      starPoints.rotation.x = elapsedTime * 0.01;

      // Animate floating items
      floatingItems.forEach((item) => {
        item.mesh.rotation.x += item.rotSpeedX;
        item.mesh.rotation.y += item.rotSpeedY;
        item.mesh.rotation.z += item.rotSpeedZ;

        item.mesh.position.y =
          item.baseY + Math.sin(elapsedTime * item.speedY + item.offset) * item.amplitude;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }

      heartGeometry.dispose();
      starGeometry.dispose();
      bubbleGeometry.dispose();
      starParticlesGeometry.dispose();
      blueGlassMaterial.dispose();
      blushPinkGlassMaterial.dispose();
      skyBlueMetallicMaterial.dispose();
      silverRoseMaterial.dispose();
      starParticlesMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};
