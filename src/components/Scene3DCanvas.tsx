import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { STORY_SCENES } from '../data/curriculumData';
import { CameraPreset, Clue3D, GraphicsQuality } from '../types/game';

interface Scene3DCanvasProps {
  mode: 'hub' | 'story';
  activeSceneId: number;
  cameraPreset: CameraPreset;
  quality: GraphicsQuality;
  isPaused: boolean;
  onClueClick: (sceneId: number, clue: Clue3D) => void;
}

interface CharacterRigRefs {
  rig: THREE.Group;
  torsoGroup: THREE.Group;
  headGroup: THREE.Group;
  leftArm: { shoulderJoint: THREE.Group; elbowJoint: THREE.Group };
  rightArm: { shoulderJoint: THREE.Group; elbowJoint: THREE.Group };
  eyeLids: THREE.Mesh[];
}

// Pre-allocated math helpers outside render loop (zero GC)
const _targetCamPos = new THREE.Vector3();
const _currentLookAt = new THREE.Vector3(0, 1.2, 0);

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const Scene3DCanvas: React.FC<Scene3DCanvasProps> = ({
  mode,
  activeSceneId,
  cameraPreset,
  quality,
  isPaused,
  onClueClick,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  // Store latest props in refs so WebGL context never tears down on UI updates
  const propsRef = useRef({ mode, activeSceneId, isPaused, onClueClick });
  propsRef.current = { mode, activeSceneId, isPaused, onClueClick };

  const engineRef = useRef<{
    applyQuality: (q: GraphicsQuality) => void;
    buildHubWorld: () => void;
    loadStoryScene: (id: number) => void;
    setCameraPreset: (preset: CameraPreset) => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060b16);
    scene.fog = new THREE.FogExp2(0x060b16, 0.028);

    const camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      120
    );

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    // Studio environment reflection for metallic swords, brass pocket watches, and crystal clues
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // 3-Point Studio Lighting + Hemisphere Fill
    const hemiLight = new THREE.HemisphereLight(0x7dd3fc, 0x0f172a, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
    keyLight.position.set(5, 9, 6);
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x00e5ff, 1.4, 24);
    rimLight.position.set(-4, 4, -3);
    scene.add(rimLight);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Ambient crystal particles (Instanced / Points)
    const particleCount = 260;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    const pCol = new Float32Array(particleCount * 3);
    const palette = [new THREE.Color(0x00e5ff), new THREE.Color(0xf8fafc), new THREE.Color(0xf59e0b)];
    for (let i = 0; i < particleCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 28;
      pPos[i * 3 + 1] = Math.random() * 14 - 1.5;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 24;
      const c = palette[i % palette.length];
      pCol[i * 3] = c.r;
      pCol[i * 3 + 1] = c.g;
      pCol[i * 3 + 2] = c.b;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
    const pMat = new THREE.PointsMaterial({ size: 0.1, vertexColors: true, transparent: true, opacity: 0.8 });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Cardinal Navigation Pixie Drone
    const aiDrone = new THREE.Group();
    const droneCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.2, 1),
      new THREE.MeshStandardMaterial({
        color: 0x00e5ff,
        emissive: 0x00e5ff,
        emissiveIntensity: 0.65,
        metalness: 0.65,
        roughness: 0.15,
      })
    );
    const droneRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.34, 0.02, 10, 32),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.85, roughness: 0.2 })
    );
    droneRing.rotation.x = Math.PI / 2.2;
    const wingMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
    });
    const wingL = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.12), wingMat);
    wingL.position.set(-0.22, 0.04, -0.04);
    wingL.rotation.y = 0.4;
    const wingR = wingL.clone();
    wingR.position.set(0.22, 0.04, -0.04);
    wingR.rotation.y = -0.4;
    aiDrone.add(droneCore, droneRing, wingL, wingR);
    aiDrone.position.set(3.0, 2.55, 1.3);
    scene.add(aiDrone);

    let clueMeshes: THREE.Mesh[] = [];
    let characters: Record<string, CharacterRigRefs> = {};
    let aincradCastle: THREE.Group | null = null;

    // Camera spherical target + current state for smooth damping
    const targetSpherical = { theta: 0.05, phi: 1.32, radius: 6.4 };
    const currentSpherical = { theta: 0.05, phi: 1.32, radius: 6.4 };
    const targetLookAt = new THREE.Vector3(0, 1.2, 0);

    const disposeObjectTree = (root: THREE.Object3D) => {
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
    };

    const clearStage = () => {
      while (stageGroup.children.length > 0) {
        const child = stageGroup.children[0];
        stageGroup.remove(child);
        disposeObjectTree(child);
      }
      clueMeshes = [];
      characters = {};
      aincradCastle = null;
    };

    const createLimbSegment = (rTop: number, rBottom: number, length: number, material: THREE.Material) => {
      const group = new THREE.Group();
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, length, 14), material);
      cyl.position.y = -length / 2;
      cyl.castShadow = true;
      const topCap = new THREE.Mesh(new THREE.SphereGeometry(rTop, 12, 12), material);
      const botCap = new THREE.Mesh(new THREE.SphereGeometry(rBottom, 12, 12), material);
      botCap.position.y = -length;
      group.add(cyl, topCap, botCap);
      return group;
    };

    const createHumanCharacter = (archetype: 'raka' | 'nadia' | 'hendra', x: number, z: number, rotY = 0) => {
      const rig = new THREE.Group();
      rig.position.set(x, 0, z);
      rig.rotation.y = rotY;
      const scaleFactor = archetype === 'hendra' ? 1.07 : 0.96;
      rig.scale.set(scaleFactor, scaleFactor, scaleFactor);

      // Grounding Contact Shadow
      const shadowDisc = new THREE.Mesh(
        new THREE.CircleGeometry(0.42, 24),
        new THREE.MeshBasicMaterial({ color: 0x020617, transparent: true, opacity: 0.45, depthWrite: false })
      );
      shadowDisc.rotation.x = -Math.PI / 2;
      shadowDisc.position.y = 0.015;
      rig.add(shadowDisc);

      const skinColor = archetype === 'nadia' ? 0xffe4d6 : archetype === 'hendra' ? 0xe5b899 : 0xf6d0ba;
      const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.58, metalness: 0.04 });

      let coatColor = 0x111827;
      let trimColor = 0x38bdf8;
      let pantsColor = 0x0f172a;
      let bootColor = 0x1e293b;
      let hairColor = 0x090d16;
      let eyeIrisColor = 0x38bdf8;

      if (archetype === 'nadia') {
        coatColor = 0xf8fafc;
        trimColor = 0xdc2626;
        pantsColor = 0x991b1b;
        bootColor = 0xe2e8f0;
        hairColor = 0xb45309;
        eyeIrisColor = 0xd97706;
      } else if (archetype === 'hendra') {
        coatColor = 0x1e3a8a;
        trimColor = 0xcbd5e1;
        pantsColor = 0x1e293b;
        bootColor = 0x0f172a;
        hairColor = 0x334155;
        eyeIrisColor = 0x0284c7;
      }

      const coatMat = new THREE.MeshStandardMaterial({ color: coatColor, roughness: 0.5, metalness: 0.16 });
      const trimMat = new THREE.MeshStandardMaterial({ color: trimColor, roughness: 0.25, metalness: 0.6 });
      const pantsMat = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.68 });
      const bootMat = new THREE.MeshStandardMaterial({ color: bootColor, roughness: 0.3, metalness: 0.35 });
      const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.65, metalness: 0.08 });

      // Pelvis & Belt
      const pelvisGroup = new THREE.Group();
      pelvisGroup.position.set(0, 0.94, 0);
      const pelvisMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.165, 0.18, 16), pantsMat);
      pelvisMesh.scale.set(1.12, 1, 0.78);
      pelvisMesh.castShadow = true;
      const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.045, 18), bootMat);
      belt.scale.set(1.13, 1, 0.8);
      belt.position.y = 0.07;
      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.03), trimMat);
      buckle.position.set(0, 0.07, 0.135);
      pelvisGroup.add(pelvisMesh, belt, buckle);

      if (archetype === 'nadia') {
        const skirtMat = new THREE.MeshStandardMaterial({
          color: coatColor,
          roughness: 0.5,
          side: THREE.DoubleSide,
        });
        const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.27, 0.34, 22, 1, true), skirtMat);
        skirt.position.y = -0.11;
        const skirtTrim = new THREE.Mesh(new THREE.TorusGeometry(0.268, 0.012, 8, 24), trimMat);
        skirtTrim.rotation.x = Math.PI / 2;
        skirtTrim.position.y = -0.28;
        pelvisGroup.add(skirt, skirtTrim);
      } else {
        const tailMat = new THREE.MeshStandardMaterial({
          color: coatColor,
          roughness: 0.55,
          side: THREE.DoubleSide,
        });
        const coatTail = new THREE.Mesh(
          new THREE.CylinderGeometry(0.17, 0.25, 0.56, 20, 1, true, Math.PI * 0.18, Math.PI * 1.64),
          tailMat
        );
        coatTail.position.y = -0.22;
        pelvisGroup.add(coatTail);
      }
      rig.add(pelvisGroup);

      // Legs
      [-1, 1].forEach((sideSign) => {
        const hipJoint = new THREE.Group();
        hipJoint.position.set(sideSign * 0.095, 0.88, 0);
        const thigh = createLimbSegment(0.082, 0.064, 0.42, pantsMat);
        const kneeJoint = new THREE.Group();
        kneeJoint.position.set(0, -0.42, 0);
        const calf = createLimbSegment(0.062, 0.048, 0.4, bootMat);
        const kneePad = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), trimMat);
        kneePad.scale.set(0.9, 1.1, 0.6);
        kneePad.position.set(0, -0.02, 0.045);
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.065, 0.21), bootMat);
        foot.position.set(0, -0.43, 0.045);
        foot.castShadow = true;
        kneeJoint.add(calf, kneePad, foot);
        hipJoint.add(thigh, kneeJoint);
        rig.add(hipJoint);
      });

      // Torso
      const torsoGroup = new THREE.Group();
      torsoGroup.position.set(0, 1.02, 0);
      const chestWidth = archetype === 'nadia' ? 0.175 : 0.205;
      const waistWidth = archetype === 'nadia' ? 0.135 : 0.155;
      const torsoMesh = new THREE.Mesh(new THREE.CylinderGeometry(chestWidth, waistWidth, 0.44, 18), coatMat);
      torsoMesh.scale.set(1.12, 1, 0.72);
      torsoMesh.position.y = 0.22;
      torsoMesh.castShadow = true;
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.46, 0.26), trimMat);
      strap.position.set(0, 0.23, 0);
      strap.rotation.z = 0.42;
      const collarMat = new THREE.MeshStandardMaterial({
        color: trimColor,
        roughness: 0.35,
        metalness: 0.5,
        side: THREE.DoubleSide,
      });
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 0.08, 16, 1, true), collarMat);
      collar.position.set(0, 0.45, 0);
      torsoGroup.add(torsoMesh, strap, collar);

      if (archetype === 'raka') {
        const swordGroup = new THREE.Group();
        swordGroup.position.set(0.02, 0.24, -0.15);
        swordGroup.rotation.z = -0.52;
        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(0.075, 0.92, 0.018),
          new THREE.MeshStandardMaterial({
            color: 0x0f172a,
            emissive: 0x0284c7,
            emissiveIntensity: 0.35,
            metalness: 0.9,
            roughness: 0.15,
          })
        );
        const guard = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.04), trimMat);
        guard.position.y = 0.34;
        const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.022, 0.22, 10), bootMat);
        hilt.position.y = 0.46;
        swordGroup.add(blade, guard, hilt);
        torsoGroup.add(swordGroup);
      } else if (archetype === 'nadia') {
        const rapierGroup = new THREE.Group();
        rapierGroup.position.set(-0.2, 0.02, 0.02);
        rapierGroup.rotation.x = 0.45;
        const rapierBlade = new THREE.Mesh(
          new THREE.CylinderGeometry(0.008, 0.018, 0.85, 10),
          new THREE.MeshStandardMaterial({
            color: 0xf8fafc,
            emissive: 0x38bdf8,
            emissiveIntensity: 0.2,
            metalness: 0.95,
            roughness: 0.1,
          })
        );
        const rapierGuard = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), trimMat);
        rapierGuard.position.y = 0.42;
        rapierGroup.add(rapierBlade, rapierGuard);
        pelvisGroup.add(rapierGroup);
      }

      // Arms
      const buildArm = (sideSign: number) => {
        const shoulderJoint = new THREE.Group();
        shoulderJoint.position.set(sideSign * (chestWidth + 0.045), 0.4, 0);
        const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 12), trimMat);
        pauldron.scale.set(1.05, 0.9, 1.0);
        const upperArm = createLimbSegment(0.052, 0.044, 0.26, coatMat);
        const elbowJoint = new THREE.Group();
        elbowJoint.position.set(0, -0.26, 0);
        const forearm = createLimbSegment(0.043, 0.034, 0.24, skinMat);
        const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.036, 0.08, 12), bootMat);
        cuff.position.y = -0.21;
        const hand = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), bootMat);
        hand.scale.set(0.75, 1.25, 0.95);
        hand.position.y = -0.265;
        elbowJoint.add(forearm, cuff, hand);
        shoulderJoint.add(pauldron, upperArm, elbowJoint);
        torsoGroup.add(shoulderJoint);
        return { shoulderJoint, elbowJoint };
      };
      const leftArm = buildArm(-1);
      const rightArm = buildArm(1);

      // Head & Face
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, 0.11, 12), skinMat);
      neck.position.set(0, 0.48, 0.01);
      torsoGroup.add(neck);

      const headGroup = new THREE.Group();
      headGroup.position.set(0, 0.62, 0.015);
      const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.118, 20, 20), skinMat);
      cranium.scale.set(0.92, 1.06, 0.98);
      cranium.castShadow = true;
      const chin = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.09, 14), skinMat);
      chin.rotation.x = Math.PI;
      chin.scale.set(1.05, 1.0, 0.85);
      chin.position.set(0, -0.085, 0.02);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.032, 8), skinMat);
      nose.rotation.x = 0.35;
      nose.position.set(0, -0.015, 0.118);
      headGroup.add(cranium, chin, nose);

      const eyeLids: THREE.Mesh[] = [];
      [-1, 1].forEach((side) => {
        const eyeSocket = new THREE.Group();
        eyeSocket.position.set(side * 0.042, 0.005, 0.104);
        eyeSocket.rotation.y = side * 0.14;
        const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffffff }));
        sclera.scale.set(1.15, 0.82, 0.45);
        const iris = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 10), new THREE.MeshBasicMaterial({ color: eyeIrisColor }));
        iris.scale.set(0.95, 1.05, 0.5);
        iris.position.set(0, -0.001, 0.006);
        const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.007, 8, 8), new THREE.MeshBasicMaterial({ color: 0x050a14 }));
        pupil.position.set(0, -0.001, 0.011);
        const brow = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.006, 0.008), hairMat);
        brow.position.set(0, 0.026, 0.005);
        brow.rotation.z = side * -0.08;
        const lid = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.032, 0.014), skinMat);
        lid.position.set(0, 0.018, 0.008);
        lid.scale.y = 0.05;
        eyeSocket.add(sclera, iris, pupil, brow, lid);
        eyeLids.push(lid);
        headGroup.add(eyeSocket);
      });

      const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.005, 0.006), new THREE.MeshBasicMaterial({ color: 0xb91c1c }));
      mouth.position.set(0, -0.052, 0.106);
      headGroup.add(mouth);

      const hairCrown = new THREE.Mesh(
        new THREE.SphereGeometry(0.126, 18, 18, 0, Math.PI * 2, 0, Math.PI * 0.62),
        hairMat
      );
      hairCrown.scale.set(0.96, 1.08, 1.04);
      hairCrown.rotation.x = -0.22;
      headGroup.add(hairCrown);

      for (let b = -2; b <= 2; b++) {
        const bang = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.11, 8), hairMat);
        bang.position.set(b * 0.036, 0.055, 0.105 - Math.abs(b) * 0.012);
        bang.rotation.x = 0.35;
        bang.rotation.z = b * -0.14;
        headGroup.add(bang);
      }

      if (archetype === 'nadia') {
        const backHairMat = new THREE.MeshStandardMaterial({
          color: hairColor,
          roughness: 0.65,
          side: THREE.DoubleSide,
        });
        const backHair = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.145, 0.44, 14, 1, true, Math.PI * 0.65, Math.PI * 0.7),
          backHairMat
        );
        backHair.position.set(0, -0.16, -0.03);
        const braid = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.016, 8, 22, Math.PI), trimMat);
        braid.position.set(0, 0.04, 0.01);
        headGroup.add(backHair, braid);
      }

      torsoGroup.add(headGroup);
      rig.add(torsoGroup);
      stageGroup.add(rig);

      characters[archetype] = { rig, torsoGroup, headGroup, leftArm, rightArm, eyeLids };
    };

    const createInteractiveClue = (clueData: Clue3D) => {
      const group = new THREE.Group();
      group.position.set(...clueData.pos);
      const mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 0),
        new THREE.MeshStandardMaterial({
          color: 0x00e5ff,
          emissive: 0x00e5ff,
          emissiveIntensity: 0.7,
          metalness: 0.65,
          roughness: 0.12,
        })
      );
      mesh.scale.set(0.85, 1.35, 0.85);
      mesh.userData = { isClue: true, clueData };

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.32, 0.38, 24),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
      );
      ring.userData = { isClue: true, clueData };
      group.add(mesh, ring);
      stageGroup.add(group);
      clueMeshes.push(mesh, ring);
    };

    const buildHubWorld = () => {
      clearStage();
      scene.background = new THREE.Color(0x060b16);
      scene.fog = new THREE.FogExp2(0x060b16, 0.026);
      hemiLight.color.setHex(0x7dd3fc);
      hemiLight.intensity = 0.8;
      keyLight.color.setHex(0xfef3c7);
      keyLight.intensity = 1.35;

      // Floating Castle Aincrad Multi-Part Composite Group
      const castle = new THREE.Group();
      castle.position.set(0, 1.45, -1.6);
      const lowerCone = new THREE.Mesh(
        new THREE.ConeGeometry(1.6, 2.1, 24),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.35 })
      );
      lowerCone.rotation.x = Math.PI;
      lowerCone.position.y = -0.8;
      castle.add(lowerCone);

      [1.52, 1.22, 0.92, 0.62, 0.34].forEach((rad, idx) => {
        const floorRing = new THREE.Mesh(
          new THREE.CylinderGeometry(rad, rad * 1.05, 0.17, 24),
          new THREE.MeshStandardMaterial({
            color: idx % 2 === 0 ? 0x334155 : 0x0284c7,
            emissive: 0x00e5ff,
            emissiveIntensity: 0.14,
            metalness: 0.72,
            roughness: 0.22,
          })
        );
        floorRing.position.y = 0.35 + idx * 0.25;
        castle.add(floorRing);
      });

      const spire = new THREE.Mesh(
        new THREE.ConeGeometry(0.26, 0.85, 16),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, emissive: 0xf59e0b, emissiveIntensity: 0.28, metalness: 0.5, roughness: 0.2 })
      );
      spire.position.y = 1.9;
      castle.add(spire);
      aincradCastle = castle;
      stageGroup.add(castle);

      // Pedestal
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(2.6, 2.9, 0.25, 32),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8, roughness: 0.22 })
      );
      base.position.y = -0.125;
      base.receiveShadow = true;
      const glowRing = new THREE.Mesh(
        new THREE.TorusGeometry(2.68, 0.035, 10, 48),
        new THREE.MeshBasicMaterial({ color: 0x00e5ff })
      );
      glowRing.rotation.x = Math.PI / 2;
      glowRing.position.y = 0.02;
      stageGroup.add(base, glowRing);

      createHumanCharacter('raka', -1.25, 0.75, 0.35);
      createHumanCharacter('nadia', 1.25, 0.75, -0.35);

      targetSpherical.theta = 0.05;
      targetSpherical.phi = 1.32;
      targetSpherical.radius = 6.4;
      targetLookAt.set(0, 1.2, 0);
    };

    const loadStoryScene = (sceneId: number) => {
      clearStage();
      const sceneData = STORY_SCENES.find((s) => s.id === sceneId) || STORY_SCENES[0];

      const floorColors: Record<number, number> = {
        1: 0x292524,
        2: 0x1e293b,
        3: 0x0f172a,
        4: 0x1e1b4b,
        5: 0x14532d,
      };
      const floor = new THREE.Mesh(
        new THREE.BoxGeometry(12, 0.3, 10),
        new THREE.MeshStandardMaterial({ color: floorColors[sceneId] || 0x1e293b, roughness: 0.65, metalness: 0.15 })
      );
      floor.position.y = -0.15;
      floor.receiveShadow = true;
      stageGroup.add(floor);

      const wallColor = sceneId === 5 ? 0x0369a1 : sceneId === 3 ? 0x050a14 : 0x0f172a;
      const backWall = new THREE.Mesh(
        new THREE.BoxGeometry(12, 5.2, 0.3),
        new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.85 })
      );
      backWall.position.set(0, 2.45, -4.5);
      stageGroup.add(backWall);

      if (sceneId === 1) {
        scene.background = new THREE.Color(0x1c1219);
        scene.fog = new THREE.FogExp2(0x1c1219, 0.036);
        hemiLight.color.setHex(0xf97316);
        hemiLight.intensity = 0.78;
        keyLight.color.setHex(0xfdba74);
        keyLight.intensity = 1.45;

        for (const bx of [-3.5, 0, 3.5]) {
          const shelf = new THREE.Mesh(
            new THREE.BoxGeometry(2.2, 3.5, 0.6),
            new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.72 })
          );
          shelf.position.set(bx, 1.75, -3.8);
          shelf.castShadow = true;
          stageGroup.add(shelf);
        }

        const table = new THREE.Mesh(
          new THREE.BoxGeometry(2.4, 0.82, 1.4),
          new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.55 })
        );
        table.position.set(0, 0.41, 0.4);
        stageGroup.add(table);

        // Multi-part Pocket Watch Artifact
        const watchGroup = new THREE.Group();
        watchGroup.position.set(0, 0.86, 0.4);
        const watchBody = new THREE.Mesh(
          new THREE.CylinderGeometry(0.24, 0.24, 0.07, 20),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9, roughness: 0.18 })
        );
        const watchLens = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.18, 0.085, 20),
          new THREE.MeshStandardMaterial({
            color: 0x38bdf8,
            emissive: 0x00e5ff,
            emissiveIntensity: 0.35,
            metalness: 0.2,
            roughness: 0.1,
          })
        );
        watchGroup.add(watchBody, watchLens);
        stageGroup.add(watchGroup);

        createHumanCharacter('raka', -1.15, 0.85, 0.65);
        createHumanCharacter('nadia', 1.2, 0.9, -0.7);
        createHumanCharacter('hendra', 0.15, 1.85, Math.PI);
      } else if (sceneId === 2) {
        scene.background = new THREE.Color(0x0b132b);
        scene.fog = new THREE.FogExp2(0x0b132b, 0.034);
        hemiLight.color.setHex(0x00e5ff);
        hemiLight.intensity = 0.78;
        keyLight.color.setHex(0xfef08a);

        const desk = new THREE.Mesh(
          new THREE.BoxGeometry(3.5, 0.85, 1.7),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.35, roughness: 0.45 })
        );
        desk.position.set(0, 0.425, 0.3);
        const blueprint = new THREE.Mesh(
          new THREE.BoxGeometry(1.5, 0.03, 1.0),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x00e5ff, emissiveIntensity: 0.25 })
        );
        blueprint.position.set(0.4, 0.865, 0.35);
        stageGroup.add(desk, blueprint);

        createHumanCharacter('raka', -1.1, 1.15, 2.5);
        createHumanCharacter('nadia', 1.25, 1.1, -2.5);
        createHumanCharacter('hendra', -0.2, -0.85, 0);
      } else if (sceneId === 3) {
        scene.background = new THREE.Color(0x050a14);
        scene.fog = new THREE.FogExp2(0x050a14, 0.048);
        hemiLight.color.setHex(0x0284c7);
        hemiLight.intensity = 0.55;
        keyLight.color.setHex(0x38bdf8);
        keyLight.intensity = 1.05;

        for (const lx of [-3.1, 3.1]) {
          const pillar = new THREE.Mesh(
            new THREE.BoxGeometry(1.1, 3.6, 1.1),
            new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.3 })
          );
          pillar.position.set(lx, 1.8, -2.2);
          stageGroup.add(pillar);
        }

        // Mechanical Gear Vault on Floor 3
        const gearRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.7, 0.12, 12, 24),
          new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.25 })
        );
        gearRing.position.set(0, 1.8, -4.25);
        stageGroup.add(gearRing);

        createHumanCharacter('raka', -0.45, 0.65, 0.25);
        createHumanCharacter('nadia', 0.95, 0.75, -0.45);
        createHumanCharacter('hendra', 0.1, -1.3, 0);
      } else if (sceneId === 4) {
        scene.background = new THREE.Color(0x0f172a);
        scene.fog = new THREE.FogExp2(0x0f172a, 0.03);
        hemiLight.color.setHex(0xf59e0b);
        hemiLight.intensity = 0.85;
        keyLight.color.setHex(0xfbbf24);
        keyLight.intensity = 1.5;

        const altar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.95, 1.15, 0.95, 24),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.25 })
        );
        altar.position.set(0, 0.475, 0.2);
        const holoBook = new THREE.Mesh(
          new THREE.BoxGeometry(0.85, 0.08, 0.6),
          new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0x00e5ff, emissiveIntensity: 0.55 })
        );
        holoBook.position.set(0, 1.05, 0.2);
        stageGroup.add(altar, holoBook);

        createHumanCharacter('raka', -1.1, 0.85, 0.85);
        createHumanCharacter('nadia', 1.1, 0.85, -0.85);
        createHumanCharacter('hendra', 0, -1.1, 0);
      } else {
        scene.background = new THREE.Color(0x0284c7);
        scene.fog = new THREE.FogExp2(0x0284c7, 0.02);
        hemiLight.color.setHex(0xfef9c3);
        hemiLight.intensity = 1.0;
        keyLight.color.setHex(0xffffff);
        keyLight.intensity = 1.55;

        for (const tx of [-3.6, 3.6]) {
          const monument = new THREE.Mesh(
            new THREE.CylinderGeometry(0.28, 0.38, 2.8, 16),
            new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.45, roughness: 0.25 })
          );
          monument.position.set(tx, 1.4, -2.4);
          stageGroup.add(monument);
        }

        createHumanCharacter('raka', -1.05, 0.75, 0.25);
        createHumanCharacter('nadia', 0.95, 0.75, -0.25);
        createHumanCharacter('hendra', 0, -0.55, 0);
      }

      sceneData.clues3D.forEach((clue) => createInteractiveClue(clue));
      setCameraPreset('wide');
    };

    const setCameraPreset = (preset: CameraPreset) => {
      if (preset === 'wide') {
        targetSpherical.theta = 0.12;
        targetSpherical.phi = 1.32;
        targetSpherical.radius = 6.8;
        targetLookAt.set(0, 1.2, 0);
      } else if (preset === 'closeup') {
        targetSpherical.theta = -0.2;
        targetSpherical.phi = 1.38;
        targetSpherical.radius = 3.9;
        targetLookAt.set(0, 1.38, 0.4);
      } else {
        targetSpherical.theta = 0.45;
        targetSpherical.phi = 1.15;
        targetSpherical.radius = 4.8;
        targetLookAt.set(0, 1.1, 0);
      }
    };

    const applyQuality = (q: GraphicsQuality) => {
      const dpr = window.devicePixelRatio || 1;
      if (isSoftwareGl || q === 'low') {
        renderer.setPixelRatio(1);
        renderer.shadowMap.enabled = false;
      } else if (q === 'high') {
        renderer.setPixelRatio(Math.min(dpr, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      } else {
        renderer.setPixelRatio(Math.min(dpr, 1.5));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.BasicShadowMap;
      }
    };

    engineRef.current = { applyQuality, buildHubWorld, loadStoryScene, setCameraPreset };
    applyQuality(quality);
    buildHubWorld();
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting & Smooth Drag Orbit
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let isDragging = false;
    let pointerDownPos = { x: 0, y: 0 };
    let prevMouse = { x: 0, y: 0 };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      pointerDownPos = { x: e.clientX, y: e.clientY };
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;
      targetSpherical.theta -= dx * 0.0065;
      targetSpherical.phi = Math.max(0.65, Math.min(1.5, targetSpherical.phi - dy * 0.005));
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      const moveDist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moveDist < 8 && propsRef.current.mode === 'story' && clueMeshes.length > 0) {
        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObjects(clueMeshes, false);
        if (hits.length > 0 && hits[0].object.userData?.isClue) {
          propsRef.current.onClueClick(
            propsRef.current.activeSceneId,
            hits[0].object.userData.clueData as Clue3D
          );
        }
      }
    };

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    const handleContextLost = (ev: Event) => {
      ev.preventDefault();
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('resize', handleResize);

    // Animation loop with delta damping & software-WebGL pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      if (!propsRef.current.isPaused) {
        particles.rotation.y = t * 0.025;
        aiDrone.position.y = 2.55 + Math.sin(t * 2.2) * 0.14;
        aiDrone.rotation.y = Math.sin(t * 0.9) * 0.35;

        if (aincradCastle) {
          aincradCastle.rotation.y = t * 0.14;
          aincradCastle.position.y = 1.45 + Math.sin(t * 1.1) * 0.1;
        }

        clueMeshes.forEach((mesh, idx) => {
          mesh.rotation.y = t * 1.9 + idx;
          mesh.position.y = Math.sin(t * 2.8 + idx) * 0.05;
        });

        const isBlinking = Math.sin(t * 1.35) > 0.985;
        Object.values(characters).forEach((c, idx) => {
          const phase = t * 1.75 + idx * 1.6;
          c.torsoGroup.position.y = 1.02 + Math.sin(phase) * 0.011;
          c.torsoGroup.rotation.z = Math.sin(phase * 0.5) * 0.02;
          c.headGroup.rotation.y = Math.sin(t * 0.9 + idx * 2.0) * 0.2;
          c.headGroup.rotation.x = Math.sin(t * 1.3 + idx) * 0.04;

          c.leftArm.shoulderJoint.rotation.z = -0.14 + Math.sin(phase) * 0.03;
          c.leftArm.shoulderJoint.rotation.x = Math.sin(phase * 0.7) * 0.07;
          c.leftArm.elbowJoint.rotation.x = -0.22 + Math.cos(phase * 0.7) * 0.05;

          c.rightArm.shoulderJoint.rotation.z = 0.14 - Math.sin(phase) * 0.03;
          c.rightArm.shoulderJoint.rotation.x = -Math.sin(phase * 0.7) * 0.07;
          c.rightArm.elbowJoint.rotation.x = -0.25 + Math.sin(phase * 0.7) * 0.05;

          c.eyeLids.forEach((lid) => {
            lid.scale.y = isBlinking ? 1.0 : 0.04;
          });
        });

        if (propsRef.current.mode === 'story' && propsRef.current.activeSceneId === 3) {
          keyLight.intensity = 0.8 + Math.sin(t * 14) * 0.22;
        }
      }

      // Exponential damping for camera smoothness
      currentSpherical.theta = THREE.MathUtils.damp(currentSpherical.theta, targetSpherical.theta, 6, dt);
      currentSpherical.phi = THREE.MathUtils.damp(currentSpherical.phi, targetSpherical.phi, 6, dt);
      currentSpherical.radius = THREE.MathUtils.damp(currentSpherical.radius, targetSpherical.radius, 6, dt);

      const sinPhi = Math.sin(currentSpherical.phi);
      const cosPhi = Math.cos(currentSpherical.phi);
      const sinTheta = Math.sin(currentSpherical.theta);
      const cosTheta = Math.cos(currentSpherical.theta);

      _targetCamPos.set(
        targetLookAt.x + currentSpherical.radius * sinPhi * sinTheta,
        targetLookAt.y + currentSpherical.radius * cosPhi,
        targetLookAt.z + currentSpherical.radius * sinPhi * cosTheta
      );

      camera.position.lerp(_targetCamPos, 1 - Math.exp(-7 * dt));
      _currentLookAt.lerp(targetLookAt, 1 - Math.exp(-7 * dt));
      camera.lookAt(_currentLookAt);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      clearStage();
      pGeo.dispose();
      pMat.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    if (!engineRef.current) return;
    if (mode === 'hub') {
      engineRef.current.buildHubWorld();
    } else {
      engineRef.current.loadStoryScene(activeSceneId);
    }
  }, [mode, activeSceneId]);

  useEffect(() => {
    engineRef.current?.setCameraPreset(cameraPreset);
  }, [cameraPreset]);

  useEffect(() => {
    engineRef.current?.applyQuality(quality);
  }, [quality]);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 w-full h-full cursor-grab active:cursor-grabbing"
      aria-label="Ruang 3D Interaktif Cerita Aincrad"
    />
  );
};
