import * as THREE from 'three';
import type { LessonStation, ThemeZone } from '../data/curriculumTypes';
import { makeLessonBadgeTexture } from './textures';
import { robotSlot } from './glbAssets';
import type { ModelSlot } from './modelLibrary';

export interface StationVisualHandle {
  station: LessonStation;
  root: THREE.Group;
  hitBox: THREE.Mesh;
  modelGroup: THREE.Group;
  ringMesh: THREE.Mesh;
  badgeSprite: THREE.Sprite;
  modelSlot: ModelSlot;
  setCompleted: (done: boolean) => void;
}

function addCylinder(
  parent: THREE.Object3D,
  rTop: number,
  rBot: number,
  h: number,
  color: number,
  x: number,
  y: number,
  z: number,
  emissive = 0x000000
): THREE.Mesh {
  const geo = new THREE.CylinderGeometry(rTop, rBot, h, 24);
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.4,
    metalness: 0.15,
    emissive,
    emissiveIntensity: emissive ? 0.35 : 0
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function createLessonStationVisual(
  station: LessonStation,
  initiallyCompleted: boolean,
  zones: ThemeZone[]
): StationVisualHandle {
  const theme = zones.find((t) => t.id === station.themeId) ?? zones[0];
  const accentNum = parseInt(theme.colorHex.replace('#', ''), 16);

  const root = new THREE.Group();
  root.position.set(...station.position);
  root.rotation.y = station.rotationY;

  // Bright circular pedestal
  addCylinder(root, 1.45, 1.6, 0.32, 0xffffff, 0, 0.16, 0);
  addCylinder(root, 1.32, 1.36, 0.08, accentNum, 0, 0.34, 0);

  // Glowing floor ring
  const ringGeo = new THREE.RingGeometry(1.65, 1.92, 36);
  const ringMat = new THREE.MeshBasicMaterial({
    color: initiallyCompleted ? 0x16a34a : accentNum,
    side: THREE.DoubleSide
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.rotation.x = -Math.PI / 2;
  ringMesh.position.y = 0.03;
  root.add(ringMesh);

  // Unique cute Robot character sprite standing on the pedestal
  const modelGroup = new THREE.Group();
  modelGroup.position.y = 0.38;

  const footShadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.75, 24),
    new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.16 })
  );
  footShadow.rotation.x = -Math.PI / 2;
  footShadow.position.y = 0.01;
  modelGroup.add(footShadow);

  const modelSlot = robotSlot(station.id);
  const robot = modelSlot.group;
  robot.scale.setScalar(.84);
  // Face the existing jump-to-lesson approach, even when the pedestal is rotated.
  robot.rotation.y = Math.atan2(station.position[0] > 0 ? -1.28 : 1.28, 3.2) - station.rotationY;
  modelGroup.add(robot);
  root.add(modelGroup);

  // Floating Vietnamese badge sprite above station
  let badgeTex = makeLessonBadgeTexture(
    station.lessonNumber,
    station.shortTitle,
    theme.colorHex,
    initiallyCompleted
  );
  const spriteMat = new THREE.SpriteMaterial({ map: badgeTex, transparent: true, toneMapped: false });
  const badgeSprite = new THREE.Sprite(spriteMat);
  badgeSprite.position.set(0, 3.18, 0);
  badgeSprite.scale.set(3.0, 1.1, 1);
  root.add(badgeSprite);

  // Invisible generous hitBox for easy clicking/tapping by Grade 1 kids
  const hitGeo = new THREE.BoxGeometry(2.8, 3.2, 2.8);
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const hitBox = new THREE.Mesh(hitGeo, hitMat);
  hitBox.position.set(0, 1.6, 0);
  hitBox.userData.stationId = station.id;
  root.add(hitBox);

  const setCompleted = (done: boolean) => {
    ringMat.color.setHex(done ? 0x16a34a : accentNum);
    badgeTex.dispose();
    badgeTex = makeLessonBadgeTexture(
      station.lessonNumber,
      station.shortTitle,
      theme.colorHex,
      done
    );
    spriteMat.map = badgeTex;
    spriteMat.needsUpdate = true;
  };

  return {
    station,
    root,
    hitBox,
    modelGroup,
    ringMesh,
    badgeSprite,
    modelSlot,
    setCompleted
  };
}
