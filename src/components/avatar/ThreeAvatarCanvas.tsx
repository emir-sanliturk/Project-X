import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { UserAvatarData, Engine3DConfig } from '../../types';
import { telemetryService } from '../../services/telemetryService';
import { Eye, RotateCw, Sparkles, Sun, ZoomIn, ZoomOut, Layers, AlertTriangle } from 'lucide-react';

interface ThreeAvatarCanvasProps {
  avatarData?: UserAvatarData;
  avatarUrl?: string; // Optional .glb model URL
  height?: string | number;
  className?: string;
  showControls?: boolean;
  interactive?: boolean;
  autoRotateDefault?: boolean;
  cameraDistanceDefault?: number;
  auraColorOverride?: string;
  characterName?: string;
}

export const ThreeAvatarCanvas: React.FC<ThreeAvatarCanvasProps> = ({
  avatarData,
  avatarUrl,
  height = '100%',
  className = '',
  showControls = true,
  interactive = true,
  autoRotateDefault = true,
  cameraDistanceDefault = 4.2,
  auraColorOverride,
  characterName,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [config, setConfig] = useState<Engine3DConfig>({
    wireframe: false,
    autoRotate: autoRotateDefault,
    rotationSpeed: 0.008,
    glowIntensity: 1.5,
    lightingPreset: 'cyberpunk',
    cameraDistance: cameraDistanceDefault,
    auraEffect: true,
  });

  // Scene references
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const avatarGroupRef = useRef<THREE.Group | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const ringsRef = useRef<THREE.Group | null>(null);
  const plasmaCoreRef = useRef<THREE.Mesh | null>(null);
  const katanaBladeRef = useRef<THREE.Mesh | null>(null);

  // Interaction dragging
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });

  // Map avatar colors to THREE.Color
  const getThemeColors = () => {
    let auraColorStr = auraColorOverride || '#9d4edd';
    let hairColorStr = '#00f0ff';
    let armorColorStr = '#181b2a';
    let accentColorStr = '#ff006e';

    if (avatarData?.aura) {
      if (avatarData.aura.includes('Cyan') || avatarData.aura.includes('pixel') || avatarData.aura === 'electric') {
        auraColorStr = '#00f0ff';
      } else if (avatarData.aura.includes('Crimson') || avatarData.aura === 'nebula') {
        auraColorStr = '#ff006e';
      } else if (avatarData.aura.includes('Green') || avatarData.aura.includes('toxic') || avatarData.aura.includes('lime')) {
        auraColorStr = '#39ff14';
      } else if (avatarData.aura.includes('Gold') || avatarData.aura.includes('solar')) {
        auraColorStr = '#ffd700';
      } else if (avatarData.aura.includes('Frost')) {
        auraColorStr = '#90e0ef';
      } else if (avatarData.auraColor) {
        auraColorStr = avatarData.auraColor;
      }
    }

    if (avatarData?.hairColor) {
      if (avatarData.hairColor.includes('cyan')) hairColorStr = '#00f0ff';
      if (avatarData.hairColor.includes('purple')) hairColorStr = '#9d4edd';
      if (avatarData.hairColor.includes('orange') || avatarData.hairColor.includes('flame')) hairColorStr = '#ff7700';
      if (avatarData.hairColor.includes('silver') || avatarData.hairColor.includes('white')) hairColorStr = '#e2e8f0';
    }

    const auraColor = new THREE.Color(auraColorStr);
    const hairColor = new THREE.Color(hairColorStr);
    const armorColor = new THREE.Color(armorColorStr);
    const accentColor = new THREE.Color(accentColorStr);

    return { auraColor, hairColor, armorColor, accentColor, auraColorStr };
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationFrameId: number;
    let resizeObserver: ResizeObserver | null = null;

    try {
      const width = container.clientWidth || 400;
      const heightVal = container.clientHeight || 500;

      // 1. Initialize Scene & Camera
      const scene = new THREE.Scene();
      sceneRef.current = scene;

      const camera = new THREE.PerspectiveCamera(45, width / heightVal, 0.1, 100);
      camera.position.set(0, 0.9, config.cameraDistance);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, heightVal);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.35;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.domElement.setAttribute('data-webgl-canvas', 'hologram-avatar');
      renderer.domElement.style.outline = 'none';
      renderer.domElement.style.touchAction = 'none';
      rendererRef.current = renderer;

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const { auraColor, hairColor, armorColor, accentColor, auraColorStr } = getThemeColors();

      // 2. Reference Cyberpunk Lighting (image_4.png style)
      // Deep moody ambient light
      const ambientLight = new THREE.AmbientLight(0x110826, 1.6);
      scene.add(ambientLight);

      // Top Key Light
      const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
      keyLight.position.set(2, 6, 4);
      keyLight.castShadow = true;
      scene.add(keyLight);

      // Neon Purple Light (Right Key/Fill)
      const purpleLight = new THREE.PointLight(0x9d4edd, 4.8, 12);
      purpleLight.position.set(3.5, 3, 3);
      scene.add(purpleLight);

      // Neon Cyan Light (Left Fill)
      const cyanLight = new THREE.PointLight(0x00f0ff, 4.2, 12);
      cyanLight.position.set(-3.5, 2, 2.5);
      scene.add(cyanLight);

      // Aura Rim Light (Backlight)
      const rimLight = new THREE.PointLight(auraColor, 5.0, 10);
      rimLight.position.set(0, 3.5, -3.5);
      scene.add(rimLight);

      // Upward Floor Glow Light
      const floorLight = new THREE.PointLight(auraColor, 3.0, 6);
      floorLight.position.set(0, -1.3, 0);
      scene.add(floorLight);

      // 3. Cybernetic Pedestal & Hologram Floor Rings
      const ringsGroup = new THREE.Group();

      // Grid Floor
      const gridHelper = new THREE.GridHelper(7, 24, 0x00f0ff, 0x571bc1);
      gridHelper.position.y = -1.4;
      ringsGroup.add(gridHelper);

      // Outer Glowing Ring
      const ringGeo = new THREE.RingGeometry(1.5, 1.56, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: auraColor,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2;
      ringMesh.position.y = -1.38;
      ringsGroup.add(ringMesh);

      // Inner Concentric Hex Ring
      const hexRingGeo = new THREE.RingGeometry(1.0, 1.05, 6);
      const hexRingMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7,
      });
      const hexRingMesh = new THREE.Mesh(hexRingGeo, hexRingMat);
      hexRingMesh.rotation.x = Math.PI / 2;
      hexRingMesh.position.y = -1.37;
      ringsGroup.add(hexRingMesh);

      scene.add(ringsGroup);
      ringsRef.current = ringsGroup;

      // 4. Detailed 3D Cyberpunk Character Model Construction
      const avatarGroup = new THREE.Group();

      // Cyberpunk Materials
      const darkCarbonMat = new THREE.MeshStandardMaterial({
        color: 0x12141d,
        roughness: 0.35,
        metalness: 0.85,
      });

      const titaniumArmorMat = new THREE.MeshStandardMaterial({
        color: 0x222638,
        roughness: 0.25,
        metalness: 0.9,
      });

      const goldTrimMat = new THREE.MeshStandardMaterial({
        color: 0xffb703,
        roughness: 0.2,
        metalness: 0.95,
        emissive: 0x3d2900,
      });

      const neonCyanEmissiveMat = new THREE.MeshStandardMaterial({
        color: 0x00f0ff,
        emissive: 0x00f0ff,
        emissiveIntensity: 1.8,
        roughness: 0.1,
      });

      const auraEmissiveMat = new THREE.MeshStandardMaterial({
        color: auraColor,
        emissive: auraColor,
        emissiveIntensity: 2.0,
        roughness: 0.1,
      });

      const hudVisorMat = new THREE.MeshPhysicalMaterial({
        color: 0x00f0ff,
        emissive: 0x00d4ff,
        emissiveIntensity: 1.2,
        roughness: 0.1,
        metalness: 0.1,
        transparent: true,
        opacity: 0.82,
        transmission: 0.6,
      });

      // Character Group Subtree
      const characterMeshGroup = new THREE.Group();

      // === HEAD & HELMET ===
      const headGroup = new THREE.Group();
      headGroup.position.set(0, 0.95, 0);

      // Inner Head Base
      const headGeo = new THREE.SphereGeometry(0.32, 32, 32);
      const headMesh = new THREE.Mesh(headGeo, titaniumArmorMat);
      headMesh.scale.set(0.9, 1.05, 0.95);
      headGroup.add(headMesh);

      // Samurai / Cyber Helmet Shell (Top Plate)
      const helmetShellGeo = new THREE.CylinderGeometry(0.36, 0.38, 0.28, 16);
      const helmetShell = new THREE.Mesh(helmetShellGeo, darkCarbonMat);
      helmetShell.position.set(0, 0.15, -0.02);
      headGroup.add(helmetShell);

      // Helmet Crest (Samurai Maedate Crest)
      const crestGeo = new THREE.ConeGeometry(0.12, 0.35, 4);
      const crestMesh = new THREE.Mesh(crestGeo, goldTrimMat);
      crestMesh.position.set(0, 0.36, 0.22);
      crestMesh.rotation.x = -Math.PI / 6;
      headGroup.add(crestMesh);

      // Glowing Visor HUD (Optic Strip)
      const visorGeo = new THREE.CylinderGeometry(0.33, 0.33, 0.09, 24, 1, false, -Math.PI * 0.45, Math.PI * 0.9);
      const visorMesh = new THREE.Mesh(visorGeo, hudVisorMat);
      visorMesh.position.set(0, 0.05, 0.05);
      headGroup.add(visorMesh);

      // Cyber Oni / Respirator Mask
      const maskGeo = new THREE.BoxGeometry(0.34, 0.22, 0.28);
      const maskMesh = new THREE.Mesh(maskGeo, darkCarbonMat);
      maskMesh.position.set(0, -0.12, 0.15);
      maskMesh.rotation.x = 0.15;
      headGroup.add(maskMesh);

      // Mask Respirator Vents (Left & Right)
      const ventGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.14, 16);
      const ventL = new THREE.Mesh(ventGeo, auraEmissiveMat);
      ventL.rotation.z = Math.PI / 2;
      ventL.position.set(-0.16, -0.14, 0.22);
      const ventR = new THREE.Mesh(ventGeo, auraEmissiveMat);
      ventR.rotation.z = Math.PI / 2;
      ventR.position.set(0.16, -0.14, 0.22);
      headGroup.add(ventL);
      headGroup.add(ventR);

      // Cybernetic Head Cables / Energy Hair
      const hairCount = 7;
      for (let i = 0; i < hairCount; i++) {
        const angle = (i / (hairCount - 1) - 0.5) * 1.8;
        const cableGeo = new THREE.CylinderGeometry(0.02, 0.035, 0.55, 8);
        const cableMesh = new THREE.Mesh(cableGeo, i % 2 === 0 ? neonCyanEmissiveMat : auraEmissiveMat);
        cableMesh.position.set(Math.sin(angle) * 0.28, 0.1 - Math.abs(angle) * 0.1, -0.2 - Math.cos(angle) * 0.1);
        cableMesh.rotation.x = -0.6;
        cableMesh.rotation.z = -angle * 0.6;
        headGroup.add(cableMesh);
      }

      characterMeshGroup.add(headGroup);

      // === TORSO & ARMOR (Cyber Samurai Do) ===
      const torsoGroup = new THREE.Group();
      torsoGroup.position.set(0, 0.35, 0);

      // Chestplate
      const chestGeo = new THREE.BoxGeometry(0.72, 0.65, 0.44);
      const chestMesh = new THREE.Mesh(chestGeo, titaniumArmorMat);
      torsoGroup.add(chestMesh);

      // Angular Armor Facets
      const abPlateGeo = new THREE.BoxGeometry(0.55, 0.38, 0.38);
      const abPlate = new THREE.Mesh(abPlateGeo, darkCarbonMat);
      abPlate.position.set(0, -0.38, 0.02);
      torsoGroup.add(abPlate);

      // Glowing Plasma Arc Reactor Core
      const coreRingGeo = new THREE.TorusGeometry(0.12, 0.03, 16, 32);
      const coreRing = new THREE.Mesh(coreRingGeo, goldTrimMat);
      coreRing.position.set(0, 0.08, 0.23);
      torsoGroup.add(coreRing);

      const coreSphereGeo = new THREE.SphereGeometry(0.08, 16, 16);
      const coreSphere = new THREE.Mesh(coreSphereGeo, auraEmissiveMat);
      coreSphere.position.set(0, 0.08, 0.23);
      torsoGroup.add(coreSphere);
      plasmaCoreRef.current = coreSphere;

      // Collar Guard (Neck Protector)
      const collarGeo = new THREE.CylinderGeometry(0.26, 0.32, 0.18, 16, 1, true);
      const collarMesh = new THREE.Mesh(collarGeo, goldTrimMat);
      collarMesh.position.set(0, 0.38, 0);
      torsoGroup.add(collarMesh);

      // === SHOULDERS (Samurai Sode Armor) ===
      const shoulderGeo = new THREE.BoxGeometry(0.34, 0.38, 0.32);
      const shoulderL = new THREE.Mesh(shoulderGeo, titaniumArmorMat);
      shoulderL.position.set(-0.54, 0.22, 0);
      shoulderL.rotation.z = -0.22;
      const shoulderR = new THREE.Mesh(shoulderGeo, titaniumArmorMat);
      shoulderR.position.set(0.54, 0.22, 0);
      shoulderR.rotation.z = 0.22;

      // Shoulder Gold & Neon Trim
      const trimGeo = new THREE.BoxGeometry(0.36, 0.05, 0.34);
      const trimL = new THREE.Mesh(trimGeo, auraEmissiveMat);
      trimL.position.set(-0.54, 0.35, 0);
      trimL.rotation.z = -0.22;
      const trimR = new THREE.Mesh(trimGeo, auraEmissiveMat);
      trimR.position.set(0.54, 0.35, 0);
      trimR.rotation.z = 0.22;

      torsoGroup.add(shoulderL);
      torsoGroup.add(shoulderR);
      torsoGroup.add(trimL);
      torsoGroup.add(trimR);

      // === ARMS & GAUNTLETS ===
      const armGeo = new THREE.CylinderGeometry(0.09, 0.08, 0.45, 16);
      const armL = new THREE.Mesh(armGeo, darkCarbonMat);
      armL.position.set(-0.48, -0.15, 0);
      const armR = new THREE.Mesh(armGeo, darkCarbonMat);
      armR.position.set(0.48, -0.15, 0);

      const gauntletGeo = new THREE.BoxGeometry(0.18, 0.38, 0.18);
      const gauntletL = new THREE.Mesh(gauntletGeo, titaniumArmorMat);
      gauntletL.position.set(-0.48, -0.5, 0.04);
      const gauntletR = new THREE.Mesh(gauntletGeo, titaniumArmorMat);
      gauntletR.position.set(0.48, -0.5, 0.04);

      torsoGroup.add(armL);
      torsoGroup.add(armR);
      torsoGroup.add(gauntletL);
      torsoGroup.add(gauntletR);

      // === NEON PLASMA KATANA (Back-Mounted Energy Sword) ===
      const katanaGroup = new THREE.Group();
      katanaGroup.position.set(0.2, 0.1, -0.32);
      katanaGroup.rotation.z = 0.55;
      katanaGroup.rotation.y = 0.2;

      // Scabbard (Saya)
      const sayaGeo = new THREE.BoxGeometry(0.06, 1.4, 0.08);
      const sayaMesh = new THREE.Mesh(sayaGeo, darkCarbonMat);
      katanaGroup.add(sayaMesh);

      // Katana Handle (Tsuka) & Guard (Tsuba)
      const tsubaGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.02, 16);
      const tsubaMesh = new THREE.Mesh(tsubaGeo, goldTrimMat);
      tsubaMesh.position.set(0, 0.72, 0);
      katanaGroup.add(tsubaMesh);

      const tsukaGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.35, 8);
      const tsukaMesh = new THREE.Mesh(tsukaGeo, titaniumArmorMat);
      tsukaMesh.position.set(0, 0.9, 0);
      katanaGroup.add(tsukaMesh);

      // Glowing Neon Energy Blade Line
      const bladeGeo = new THREE.CylinderGeometry(0.015, 0.015, 1.3, 8);
      const bladeMesh = new THREE.Mesh(bladeGeo, auraEmissiveMat);
      bladeMesh.position.set(0, 0, 0.045);
      katanaGroup.add(bladeMesh);
      katanaBladeRef.current = bladeMesh;

      torsoGroup.add(katanaGroup);

      // === LEGS & GREAVES ===
      const waistGeo = new THREE.BoxGeometry(0.6, 0.2, 0.38);
      const waistMesh = new THREE.Mesh(waistGeo, titaniumArmorMat);
      waistMesh.position.set(0, -0.62, 0);
      torsoGroup.add(waistMesh);

      const legGeo = new THREE.BoxGeometry(0.22, 0.65, 0.24);
      const legL = new THREE.Mesh(legGeo, darkCarbonMat);
      legL.position.set(-0.2, -1.02, 0);
      const legR = new THREE.Mesh(legGeo, darkCarbonMat);
      legR.position.set(0.2, -1.02, 0);

      // Glowing Knee Guards
      const kneeGeo = new THREE.BoxGeometry(0.24, 0.12, 0.1);
      const kneeL = new THREE.Mesh(kneeGeo, auraEmissiveMat);
      kneeL.position.set(-0.2, -0.92, 0.13);
      const kneeR = new THREE.Mesh(kneeGeo, auraEmissiveMat);
      kneeR.position.set(0.2, -0.92, 0.13);

      torsoGroup.add(legL);
      torsoGroup.add(legR);
      torsoGroup.add(kneeL);
      torsoGroup.add(kneeR);

      characterMeshGroup.add(torsoGroup);

      // Enable shadows and matrix traversal
      characterMeshGroup.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });

      avatarGroup.add(characterMeshGroup);

      // Try loading external GLTF model if available
      const candidateGlbUrl = avatarUrl || `/models/${(characterName || 'cyber-samurai').toLowerCase().replace(/\s+/g, '-')}.glb`;
      const gltfLoader = new GLTFLoader();
      gltfLoader.load(
        candidateGlbUrl,
        (gltf) => {
          // Replace procedural mesh with GLTF if successfully found
          const loadedScene = gltf.scene;
          const box = new THREE.Box3().setFromObject(loadedScene);
          const size = box.getSize(new THREE.Vector3());
          const center = box.getCenter(new THREE.Vector3());
          const maxDim = Math.max(size.x, size.y, size.z);
          const scale = 2.0 / (maxDim || 1);
          loadedScene.scale.set(scale, scale, scale);
          loadedScene.position.x = -center.x * scale;
          loadedScene.position.y = -box.min.y * scale - 1.25;
          loadedScene.position.z = -center.z * scale;

          loadedScene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
            }
          });

          avatarGroup.remove(characterMeshGroup);
          avatarGroup.add(loadedScene);
        },
        undefined,
        () => {
          // Keep procedural high-fidelity 3D model if external file is unavailable
        }
      );

      scene.add(avatarGroup);
      avatarGroupRef.current = avatarGroup;

      // 5. Floating Aura Particle Field
      const particleCount = 220;
      const particleGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 3.2;
        positions[i * 3 + 1] = Math.random() * 2.8 - 1.2;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 3.2;
      }

      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: auraColor,
        size: 0.05,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
      });

      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);
      particlesRef.current = particles;

      setIsLoaded(true);

      // 6. Animation Loop
      let lastTime = performance.now();

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const currentTime = performance.now();
        const delta = (currentTime - lastTime) / 1000;
        lastTime = currentTime;
        const elapsedTime = currentTime / 1000;

        // Auto-rotation
        if (config.autoRotate && avatarGroupRef.current && !isDraggingRef.current) {
          avatarGroupRef.current.rotation.y += config.rotationSpeed;
        }

        // Concentric Rings Rotation
        if (ringsRef.current && ringsRef.current.children.length > 2) {
          ringsRef.current.children[2].rotation.z += 0.012;
        }

        // Breathing & Floating Hover
        if (avatarGroupRef.current) {
          avatarGroupRef.current.position.y = Math.sin(elapsedTime * 2.2) * 0.035;
        }

        // Plasma Core Pulsing Glow
        if (plasmaCoreRef.current) {
          const pulseScale = 1.0 + Math.sin(elapsedTime * 4.0) * 0.15;
          plasmaCoreRef.current.scale.set(pulseScale, pulseScale, pulseScale);
        }

        // Floating Aura Particles
        if (particlesRef.current) {
          particlesRef.current.rotation.y += 0.003;
          const posAttr = particlesRef.current.geometry.attributes.position;
          const array = posAttr.array as Float32Array;
          for (let i = 1; i < array.length; i += 3) {
            array[i] += delta * 0.25;
            if (array[i] > 2.0) array[i] = -1.2;
          }
          posAttr.needsUpdate = true;
        }

        renderer.render(scene, camera);
      };

      animate();

      // 7. Interactive Drag & Orbit Controls
      const handleMouseDown = (e: MouseEvent) => {
        if (!interactive) return;
        isDraggingRef.current = true;
        previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
      };

      const handleMouseMove = (e: MouseEvent) => {
        if (!isDraggingRef.current || !avatarGroupRef.current) return;
        const deltaX = e.clientX - previousMousePositionRef.current.x;
        const deltaY = e.clientY - previousMousePositionRef.current.y;

        avatarGroupRef.current.rotation.y += deltaX * 0.01;
        camera.position.y = Math.max(0.2, Math.min(2.2, camera.position.y - deltaY * 0.005));

        previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
      };

      const handleMouseUp = () => {
        isDraggingRef.current = false;
      };

      const handleTouchStart = (e: TouchEvent) => {
        if (!interactive || e.touches.length === 0) return;
        isDraggingRef.current = true;
        previousMousePositionRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      };

      const handleTouchMove = (e: TouchEvent) => {
        if (!isDraggingRef.current || !avatarGroupRef.current || e.touches.length === 0) return;
        const deltaX = e.touches[0].clientX - previousMousePositionRef.current.x;
        const deltaY = e.touches[0].clientY - previousMousePositionRef.current.y;

        avatarGroupRef.current.rotation.y += deltaX * 0.01;
        camera.position.y = Math.max(0.2, Math.min(2.2, camera.position.y - deltaY * 0.005));

        previousMousePositionRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      };

      const handleTouchEnd = () => {
        isDraggingRef.current = false;
      };

      const dom = renderer.domElement;
      dom.addEventListener('mousedown', handleMouseDown);
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      dom.addEventListener('touchstart', handleTouchStart, { passive: true });
      window.addEventListener('touchmove', handleTouchMove, { passive: true });
      window.addEventListener('touchend', handleTouchEnd);

      // Resize observer
      resizeObserver = new ResizeObserver(() => {
        if (!container || !renderer) return;
        const newW = container.clientWidth || 300;
        const newH = container.clientHeight || 400;
        camera.aspect = newW / newH;
        camera.updateProjectionMatrix();
        renderer.setSize(newW, newH);
      });
      resizeObserver.observe(container);

      return () => {
        cancelAnimationFrame(animationFrameId);
        if (resizeObserver) resizeObserver.disconnect();
        dom.removeEventListener('mousedown', handleMouseDown);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
        dom.removeEventListener('touchstart', handleTouchStart);
        window.removeEventListener('touchmove', handleTouchMove);
        window.removeEventListener('touchend', handleTouchEnd);
        renderer.dispose();
      };
    } catch (err) {
      console.error('Three.js initialization error:', err);
    }
  }, [config.cameraDistance, auraColorOverride, avatarData, avatarUrl, characterName]);

  return (
    <div
      ref={mountRef}
      className={`relative w-full overflow-hidden cursor-grab active:cursor-grabbing ${className}`}
      style={{ height }}
    />
  );
};
