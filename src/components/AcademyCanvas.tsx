import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import type { GradeConfig, LessonStation } from '../data/curriculumTypes';
import { buildAcademyWorld, type AcademyWorld } from '../three/buildAcademy';

interface AcademyCanvasProps {
  gradeConfig: GradeConfig;
  completedIds: Set<string>;
  activeModalOpen: boolean;
  teleportTarget: { x: number; z: number; yaw: number; seq: number } | null;
  onSelectStation: (station: LessonStation) => void;
  onPlayerMove: (x: number, z: number, yaw: number) => void;
}

export const AcademyCanvas: React.FC<AcademyCanvasProps> = ({
  gradeConfig,
  completedIds,
  activeModalOpen,
  teleportTarget,
  onSelectStation,
  onPlayerMove
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<AcademyWorld | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  const playerRef = useRef({
    x: 0,
    y: 1.65,
    z: 8.5,
    yaw: 0,
    pitch: -0.04,
    walkTarget: null as { x: number; z: number } | null
  });

  const keysRef = useRef<Record<string, boolean>>({});
  const dpadRef = useRef({ forward: false, back: false, left: false, right: false });
  const modalOpenRef = useRef(activeModalOpen);
  const onSelectRef = useRef(onSelectStation);
  const onMoveRef = useRef(onPlayerMove);

  const [hoveredStation, setHoveredStation] = useState<LessonStation | null>(null);
  const [nearbyStation, setNearbyStation] = useState<LessonStation | null>(null);

  useEffect(() => {
    modalOpenRef.current = activeModalOpen;
    if (activeModalOpen) {
      keysRef.current = {};
      dpadRef.current = { forward: false, back: false, left: false, right: false };
      playerRef.current.walkTarget = null;
    }
  }, [activeModalOpen]);

  useEffect(() => {
    onSelectRef.current = onSelectStation;
  }, [onSelectStation]);

  useEffect(() => {
    onMoveRef.current = onPlayerMove;
  }, [onPlayerMove]);

  // Sync completed station visuals
  useEffect(() => {
    const world = worldRef.current;
    if (!world) return;
    for (const [id, handle] of world.stationHandles.entries()) {
      handle.setCompleted(completedIds.has(id));
    }
  }, [completedIds]);

  // Handle teleport requests (e.g. clicking a Zone or Lesson in HUD)
  useEffect(() => {
    if (!teleportTarget) return;
    playerRef.current.x = teleportTarget.x;
    playerRef.current.z = teleportTarget.z;
    playerRef.current.yaw = teleportTarget.yaw;
    playerRef.current.pitch = -0.05;
    playerRef.current.walkTarget = null;
    onMoveRef.current(teleportTarget.x, teleportTarget.z, teleportTarget.yaw);
  }, [teleportTarget]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      62,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      150
    );
    camera.rotation.order = 'YXZ';
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const world = buildAcademyWorld(scene, completedIds, gradeConfig);
    worldRef.current = world;
    const pmrem=new THREE.PMREMGenerator(renderer);const room=new RoomEnvironment();
    const environment=pmrem.fromScene(room,.05).texture;scene.environment=environment;scene.environmentIntensity=.4;room.dispose();pmrem.dispose();
    world.updateModels(playerRef.current.x,playerRef.current.z);

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

    let isDragging = false;
    let dragDistance = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;

    const updateNdc = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (modalOpenRef.current) return;
      isDragging = true;
      dragDistance = 0;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (modalOpenRef.current) return;
      updateNdc(e.clientX, e.clientY);

      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        dragDistance += Math.hypot(dx, dy);
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;

        playerRef.current.yaw -= dx * 0.0045;
        playerRef.current.pitch = Math.max(
          -0.65,
          Math.min(0.55, playerRef.current.pitch - dy * 0.0035)
        );
      } else {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(world.hitBoxes, false);
        if (hits.length > 0 && hits[0].distance < 26) {
          const stId = hits[0].object.userData.stationId as string;
          const found = gradeConfig.stations.find((s) => s.id === stId) || null;
          setHoveredStation(found);
          renderer.domElement.style.cursor = found ? 'pointer' : 'grab';
        } else {
          setHoveredStation(null);
          renderer.domElement.style.cursor = 'grab';
        }
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      if (modalOpenRef.current) return;

      // Short tap / click -> interact with station or walk to ground point
      if (dragDistance < 8) {
        updateNdc(e.clientX, e.clientY);
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(world.hitBoxes, false);
        if (hits.length > 0 && hits[0].distance < 28) {
          const stId = hits[0].object.userData.stationId as string;
          const found = gradeConfig.stations.find((s) => s.id === stId);
          if (found) {
            onSelectRef.current(found);
            return;
          }
        }
        // Otherwise click-to-walk on ground
        const groundPt = new THREE.Vector3();
        if (raycaster.ray.intersectPlane(groundPlane, groundPt)) {
          const dist = Math.hypot(groundPt.x - playerRef.current.x, groundPt.z - playerRef.current.z);
          if (dist > 0.6 && dist < 35) {
            playerRef.current.walkTarget = {
              x: Math.max(-28.8, Math.min(28.8, groundPt.x)),
              z: Math.max(-37.8, Math.min(14.5, groundPt.z))
            };
          }
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalOpenRef.current) return;
      const k = e.key.toLowerCase();
      if (k === 'arrowup' || k === 'arrowdown' || k === 'arrowleft' || k === 'arrowright') {
        e.preventDefault();
      }
      keysRef.current[k] = true;
      if (k === 'e' || k === 'enter') {
        // Open nearest station if close
        let best: LessonStation | null = null;
        let bestDist = 4.5;
        for (const st of gradeConfig.stations) {
          const d = Math.hypot(st.position[0] - playerRef.current.x, st.position[2] - playerRef.current.z);
          if (d < bestDist) {
            bestDist = d;
            best = st;
          }
        }
        if (best) {
          onSelectRef.current(best);
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };

    const handleBlur = () => {
      keysRef.current = {};
      dpadRef.current = { forward: false, back: false, left: false, right: false };
    };

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('resize', handleResize);

    const isBlocked = (nx: number, nz: number) => {
      const r = 0.55;
      for (const c of world.colliders) {
        if (nx + r > c.minX && nx - r < c.maxX && nz + r > c.minZ && nz - r < c.maxZ) {
          return true;
        }
      }
      return false;
    };

    let lastShadow=0;
    let lastRender=-Infinity;
    let lastModelSync=0;
    let rafId = 0;
    let lastTime = performance.now();
    let lastHudSync = 0;
    let prevNearbyId: string | null = null;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Gentle ambient animations
      world.bibiGroup.position.y = Math.sin(now * 0.003) * 0.08;
      world.bibiGroup.rotation.y = Math.sin(now * 0.0012) * 0.22;
      for (let i = 0; i < world.clouds.length; i++) {
        const cloud=world.clouds[i];
        cloud.position.x = Number(cloud.userData.originX) + Math.sin(now*.00005+i)*4;
      }
      for (const handle of world.stationHandles.values()) {
        handle.modelGroup.position.y =
          0.38 + Math.sin(now * 0.0028 + handle.station.lessonNumber) * 0.06;
      }

      // Waving Vietnam National Flag in the breeze
      const flagPos = world.flagMesh.geometry.attributes.position;
      const basePos = world.flagBasePos;
      const tFlag = now * 0.001;
      for (let i = 0; i < flagPos.count; i++) {
        const bx = basePos[i * 3];
        const by = basePos[i * 3 + 1];
        const u = bx / 3.2; // 0 at flagpole, 1 at flying tip
        const wave =
          Math.sin(u * 4.8 - tFlag * 4.4) * 0.22 * u +
          Math.sin(u * 2.4 - tFlag * 2.8 + by * 1.4) * 0.08 * u;
        flagPos.setZ(i, wave);
        flagPos.setY(i, by + Math.sin(u * 3.2 - tFlag * 3.4) * 0.05 * u);
      }
      flagPos.needsUpdate = true;
      world.flagMesh.geometry.computeVertexNormals();

      if (!modalOpenRef.current) {
        const p = playerRef.current;
        const speed = 7.8 * dt;
        let moveF = 0;
        let moveR = 0;

        if (keysRef.current['w'] || keysRef.current['arrowup'] || dpadRef.current.forward) moveF += 1;
        if (keysRef.current['s'] || keysRef.current['arrowdown'] || dpadRef.current.back) moveF -= 1;
        if (keysRef.current['a'] || keysRef.current['arrowleft'] || dpadRef.current.left) moveR -= 1;
        if (keysRef.current['d'] || keysRef.current['arrowright'] || dpadRef.current.right) moveR += 1;

        let dx = 0;
        let dz = 0;

        if (moveF !== 0 || moveR !== 0) {
          p.walkTarget = null;
          const sinY = Math.sin(p.yaw);
          const cosY = Math.cos(p.yaw);
          dx = (-sinY * moveF + cosY * moveR);
          dz = (-cosY * moveF - sinY * moveR);
          const len = Math.hypot(dx, dz) || 1;
          dx = (dx / len) * speed;
          dz = (dz / len) * speed;
        } else if (p.walkTarget) {
          const tx = p.walkTarget.x - p.x;
          const tz = p.walkTarget.z - p.z;
          const dist = Math.hypot(tx, tz);
          if (dist < 0.35) {
            p.walkTarget = null;
          } else {
            dx = (tx / dist) * speed;
            dz = (tz / dist) * speed;
          }
        }

        if (dx !== 0 || dz !== 0) {
          const nextX = Math.max(-28.8, Math.min(28.8, p.x + dx));
          const nextZ = Math.max(-37.8, Math.min(14.5, p.z + dz));
          if (!isBlocked(nextX, p.z)) p.x = nextX;
          if (!isBlocked(p.x, nextZ)) p.z = nextZ;
        }

        camera.position.set(p.x, p.y, p.z);
        camera.rotation.set(p.pitch, p.yaw, 0);

        if (now - lastHudSync > 120) {
          lastHudSync = now;
          onMoveRef.current(p.x, p.z, p.yaw);

          let closest: LessonStation | null = null;
          let bestDist = 4.2;
          for (const st of gradeConfig.stations) {
            const d = Math.hypot(st.position[0] - p.x, st.position[2] - p.z);
            if (d < bestDist) {
              bestDist = d;
              closest = st;
            }
          }
          if ((closest?.id ?? null) !== prevNearbyId) {
            prevNearbyId = closest?.id ?? null;
            setNearbyStation(closest);
          }
        }
      }

      world.updateModels(playerRef.current.x,playerRef.current.z);
      if(now-lastModelSync>500){
        lastModelSync=now;
        container.dataset.readyModels=String(world.modelSlots.filter(s=>s.state==='ready').length);
        container.dataset.readyRobots=String([...world.stationHandles.values()].filter(h=>h.modelSlot.state==='ready').length);
        container.dataset.failedModels=String(world.modelSlots.filter(s=>s.state==='error').length);
      }
      // Dialogs pause play; avoid spending GPU time on an obscured background.
      // During play render every frame, refreshing subtle bobbing shadows at 8 Hz.
      if(!modalOpenRef.current||now-lastRender>200){
        if(now-lastShadow>120){renderer.shadowMap.needsUpdate=true;lastShadow=now;}
        renderer.render(scene, camera);lastRender=now;
      }
      if(!performance.getEntriesByName('academy-first-frame').length)performance.mark('academy-first-frame');
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('resize', handleResize);
      world.dispose();environment.dispose();renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const bindDpad = (dir: 'forward' | 'back' | 'left' | 'right') => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.stopPropagation();
      dpadRef.current[dir] = true;
    },
    onPointerUp: () => {
      dpadRef.current[dir] = false;
    },
    onPointerLeave: () => {
      dpadRef.current[dir] = false;
    },
    onPointerCancel: () => {
      dpadRef.current[dir] = false;
    }
  });

  const activePrompt = hoveredStation || nearbyStation;

  return (
    <div className="academy-canvas-wrap">
      <div ref={containerRef} className="academy-canvas-mount" />

      {activePrompt && !activeModalOpen && (
        <button
          type="button"
          className="station-interact-pill"
          onClick={() => onSelectStation(activePrompt)}
        >
          <span className="pill-emoji">{activePrompt.emoji}</span>
          <span>
            Chạm để học: <strong>{activePrompt.title}</strong>
          </span>
          <span className="pill-cta">Mở bài (E) →</span>
        </button>
      )}

      {!activeModalOpen && (
        <div className="dpad-cluster" aria-label="Điều khiển di chuyển">
          <button type="button" className="dpad-btn dpad-up" {...bindDpad('forward')}>
            ▲
          </button>
          <div className="dpad-mid">
            <button type="button" className="dpad-btn" {...bindDpad('left')}>
              ◀
            </button>
            <button type="button" className="dpad-btn" {...bindDpad('back')}>
              ▼
            </button>
            <button type="button" className="dpad-btn" {...bindDpad('right')}>
              ▶
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
