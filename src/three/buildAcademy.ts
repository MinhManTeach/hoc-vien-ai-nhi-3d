import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createToyRobot, createToyTree, createFlowerBed, addToySky, compactToy, toyMaterial } from './toyAssets';
import type { GradeConfig } from '../data/curriculumTypes';
import { createLessonStationVisual, type StationVisualHandle } from './stationModels';
import {
  makeMeadowGrassTexture,
  makePlazaTileTexture,
  makeSignTexture,
  makeVietnamFlagTexture
} from './textures';

export interface AABB {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface AcademyWorld {
  stationHandles: Map<string, StationVisualHandle>;
  hitBoxes: THREE.Object3D[];
  colliders: AABB[];
  bibiGroup: THREE.Group;
  clouds: THREE.Group[];
  flagMesh: THREE.Mesh;
  flagBasePos: Float32Array;
}

function addCuteTree(scene: THREE.Scene, blossom: boolean, x: number, z: number, scale = 1) {
  const tree = createToyTree(blossom, scale);
  tree.position.set(x, 0, z); scene.add(tree);
}

function addCuteBush(scene: THREE.Scene, x: number, z: number, scale = 1) {
  const bed = createFlowerBed('#ec85a7', Math.round(Math.abs(x)));
  bed.scale.setScalar(scale); bed.position.set(x, 0, z); scene.add(bed);
}

function addFlowerPatch(scene: THREE.Scene, x: number, z: number) {
  const bed = createFlowerBed(Math.abs(x) % 3 === 0 ? '#ec85a7' : '#f5c45d', Math.abs(z));
  bed.scale.setScalar(.75); bed.position.set(x,0,z); scene.add(bed);
}

function addSteppingStones(
  scene: THREE.Scene,
  from: [number, number],
  to: [number, number],
  count: number,
  colors: number[]
) {
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const x = from[0] + (to[0] - from[0]) * t + (i % 2 === 0 ? 0.35 : -0.35);
    const z = from[1] + (to[1] - from[1]) * t;
    const stone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.72, 0.06, 16),
      new THREE.MeshStandardMaterial({
        color: colors[i % colors.length],
        roughness: 0.75
      })
    );
    stone.position.set(x, 0.03, z);
    stone.receiveShadow = true;
    scene.add(stone);
  }
}

function addPicketFenceLine(
  scene: THREE.Scene,
  start: [number, number],
  end: [number, number],
  posts: number
) {
  const fenceGroup = new THREE.Group();
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
  const dx = end[0] - start[0];
  const dz = end[1] - start[1];
  const len = Math.hypot(dx, dz);
  const angle = Math.atan2(dx, dz);

  for (let i = 0; i <= posts; i++) {
    const t = i / posts;
    const px = start[0] + dx * t;
    const pz = start[1] + dz * t;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.95, 0.18), whiteMat);
    post.position.set(px, 0.475, pz);
    post.castShadow = true;
    fenceGroup.add(post);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.2, 4), whiteMat);
    cap.position.set(px, 1.05, pz);
    cap.rotation.y = Math.PI / 4;
    fenceGroup.add(cap);
  }

  const rail1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, len), whiteMat);
  rail1.position.set((start[0] + end[0]) / 2, 0.72, (start[1] + end[1]) / 2);
  rail1.rotation.y = angle;
  fenceGroup.add(rail1);

  const rail2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, len), whiteMat);
  rail2.position.set((start[0] + end[0]) / 2, 0.35, (start[1] + end[1]) / 2);
  rail2.rotation.y = angle;
  fenceGroup.add(rail2);

  scene.add(fenceGroup);
}

function addArchway(
  scene: THREE.Scene, x: number, z: number, rotY: number,
  title: string, subtitle: string, colorHex: string
) {
  const arch = new THREE.Group(); arch.name = 'cong-khu-3d';
  const shell = toyMaterial('#faf9f0', .65), accent = toyMaterial(colorHex, .4);
  const stone = toyMaterial('#d6e3da', .85);
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, px:number, py:number, pz:number) => {
    const mesh = new THREE.Mesh(geo,mat);mesh.position.set(px,py,pz);arch.add(mesh);return mesh;
  };
  for(const side of [-1,1]) {
    add(new RoundedBoxGeometry(.7,2.9,.7,2,.2),shell,side*2.7,1.5,0);
    add(new RoundedBoxGeometry(.18,2.3,.1,2,.06),accent,side*2.7,1.65,.36);
    add(new RoundedBoxGeometry(.96,.28,.96,2,.1),stone,side*2.7,.14,0);
  }
  add(new THREE.TorusGeometry(2.7,.35,10,36,Math.PI),shell,0,2.9,0);
  add(new THREE.TorusGeometry(2.7,.12,8,36,Math.PI),accent,0,2.9,.31);
  add(new RoundedBoxGeometry(5.4,1.35,.36,2,.2),shell,0,4.6,0);
  // Mảng màu ở đỉnh cổng thống nhất với nút chuyển khu và bản đồ.
  add(new THREE.SphereGeometry(.35,16,10),accent,0,5.85,0);
  compactToy(arch);
  const signTex = makeSignTexture(title, subtitle, '#fafbf7', colorHex, '#163451');
  const mat = new THREE.MeshBasicMaterial({map: signTex,transparent:true,toneMapped:false});
  for(const side of [-1,1]) {
    const sign=new THREE.Mesh(new THREE.PlaneGeometry(5.15,1.28),mat);
    sign.position.set(0,4.6,side*.2);if(side<0)sign.rotation.y=Math.PI;arch.add(sign);
  }
  arch.position.set(x,0,z);arch.rotation.y=rotY;scene.add(arch);
}

function buildBibiMascot(gradeLabel: string): THREE.Group {
  const bibi = new THREE.Group(); bibi.position.set(0,0,1.5);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(1.12,1.25,.25,32),toyMaterial('#f4f7ee',.65));
  base.position.y=.125;base.receiveShadow=true;bibi.add(base);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(1.1,.055,8,32),toyMaterial('#65bbd2'));
  rim.rotation.x=Math.PI/2;rim.position.y=.25;bibi.add(rim);
  const robot=createToyRobot('#5cb6d4',0);robot.position.y=.26;robot.scale.setScalar(1.02);bibi.add(robot);
  const tex=makeSignTexture('Mình là Tít!',`Cùng khám phá 12 bài AI ${gradeLabel}`,'#ffffff','#1173b9','#163451');
  const sign=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,toneMapped:false}));
  sign.position.set(0,3.4,0);sign.scale.set(3.3,.825,1);bibi.add(sign);
  return bibi;
}

function buildVietnamFlagpole(scene: THREE.Scene): {
  flagMesh: THREE.Mesh;
  flagBasePos: Float32Array;
} {
  const group = new THREE.Group();
  group.position.set(-6.5, 0, 7);

  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xda251d, roughness: 0.4 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    roughness: 0.25,
    metalness: 0.35
  });
  const poleMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.25,
    metalness: 0.5
  });

  // 2-tier ceremonial pedestal
  const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.65, 0.32, 28), stoneMat);
  tier1.position.y = 0.16;
  tier1.receiveShadow = true;
  group.add(tier1);

  const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.15, 0.28, 28), trimMat);
  tier2.position.y = 0.46;
  tier2.receiveShadow = true;
  group.add(tier2);

  // Tall flagpole + golden finial
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 8.2, 16), poleMat);
  pole.position.y = 4.55;
  pole.castShadow = true;
  group.add(pole);

  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 14), goldMat);
  finial.position.y = 8.72;
  group.add(finial);

  // Waving Vietnam National Flag (left edge pinned to pole)
  const flagGeo = new THREE.PlaneGeometry(3.2, 2.1, 24, 14);
  flagGeo.translate(1.6, 0, 0);
  const flagBasePos = new Float32Array(flagGeo.attributes.position.array as Float32Array);

  const flagTex = makeVietnamFlagTexture();
  const flagMat = new THREE.MeshStandardMaterial({
    map: flagTex,
    side: THREE.DoubleSide,
    roughness: 0.65
  });
  const flagMesh = new THREE.Mesh(flagGeo, flagMat);
  flagMesh.position.set(0.06, 7.35, 0);
  flagMesh.castShadow = true;
  group.add(flagMesh);

  scene.add(group);
  return { flagMesh, flagBasePos };
}

export function buildAcademyWorld(
  scene: THREE.Scene,
  completedIds: Set<string>,
  gradeConfig: GradeConfig
): AcademyWorld {
  const colliders: AABB[] = [];
  const clouds: THREE.Group[] = [];

  addToySky(scene);

  // Sunny pastel sky background
  scene.background = new THREE.Color(0xe8f3ef);
  scene.fog = new THREE.Fog(0xe8f3ef, 48, 120);

  // Bright cheerful lighting
  const hemiLight = new THREE.HemisphereLight(0xeaf5ff, 0xb2bfa3, 1.5);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff1d6, 2.1);
  sunLight.position.set(-18, 30, 14);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 5;
  sunLight.shadow.camera.far = 95;
  const d = 40;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = d;
  sunLight.shadow.camera.bottom = -d;
  sunLight.shadow.normalBias = 0.035;
  sunLight.shadow.bias = -0.0001;
  scene.add(sunLight);

  // Soft cheerful textured meadow grass
  const grassTex = makeMeadowGrassTexture();
  const grass = new THREE.Mesh(
    new THREE.PlaneGeometry(115, 115),
    new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.92 })
  );
  grass.rotation.x = -Math.PI / 2;
  grass.receiveShadow = true;
  scene.add(grass);

  // Central Plaza & Golden Border Ring
  const tileTex = makePlazaTileTexture('#f3f5ed', '#dce5df');
  const plaza = new THREE.Mesh(
    new THREE.CircleGeometry(10.5, 48),
    new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.78 })
  );
  plaza.rotation.x = -Math.PI / 2;
  plaza.position.set(0, 0.012, 3.5);
  plaza.receiveShadow = true;
  scene.add(plaza);

  const plazaRim = new THREE.Mesh(
    new THREE.RingGeometry(10.2, 10.75, 48),
    new THREE.MeshBasicMaterial({ color: 0xfbbf24, side: THREE.DoubleSide })
  );
  plazaRim.rotation.x = -Math.PI / 2;
  plazaRim.position.set(0, 0.016, 3.5);
  scene.add(plazaRim);

  // Stepping-stone colorful paths connecting Plaza to the 3 Zones
  const stoneColors = [0xfef08a, 0xfecdd3, 0xbae6fd, 0xbbf7d0];
  addSteppingStones(scene, [0, -2], [0, -20], 9, stoneColors);
  addSteppingStones(scene, [-3, -5.5], [-13, -6], 6, stoneColors);
  addSteppingStones(scene, [3, -5.5], [13, -6], 6, stoneColors);

  // 3 Theme Zone Colored Pads + Border Rings
  for (const zone of gradeConfig.zones) {
    const pad = new THREE.Mesh(
      new THREE.CircleGeometry(11.8, 48),
      new THREE.MeshStandardMaterial({ color: zone.floorColor, roughness: 0.85 })
    );
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(zone.center[0], 0.018, zone.center[2]);
    pad.receiveShadow = true;
    scene.add(pad);

    const rim = new THREE.Mesh(
      new THREE.RingGeometry(11.45, 11.95, 48),
      new THREE.MeshBasicMaterial({
        color: parseInt(zone.colorHex.replace('#', ''), 16),
        side: THREE.DoubleSide
      })
    );
    rim.rotation.x = -Math.PI / 2;
    rim.position.set(zone.center[0], 0.022, zone.center[2]);
    scene.add(rim);
  }

  // Entrance & Zone Archways
  addArchway(
    scene,
    0,
    12.0,
    0,
    'HỌC VIỆN AI NHÍ 3D',
    `Chương trình ${gradeConfig.label} · Bộ GD&ĐT (QĐ 2422)`,
    '#0284c7'
  );
  addArchway(
    scene,
    -9.5,
    -5.5,
    Math.PI / 2,
    gradeConfig.zones[0].shortTitle,
    gradeConfig.zones[0].title,
    gradeConfig.zones[0].colorHex
  );
  addArchway(
    scene,
    0,
    -20.5,
    0,
    gradeConfig.zones[1].shortTitle,
    gradeConfig.zones[1].title,
    gradeConfig.zones[1].colorHex
  );
  addArchway(
    scene,
    9.5,
    -5.5,
    -Math.PI / 2,
    gradeConfig.zones[2].shortTitle,
    gradeConfig.zones[2].title,
    gradeConfig.zones[2].colorHex
  );

  // Illustrated Mascot Tít & Central Vietnam Flagpole
  const bibiGroup = buildBibiMascot(gradeConfig.label);
  scene.add(bibiGroup);
  const { flagMesh, flagBasePos } = buildVietnamFlagpole(scene);

  // Fluffy 3D Clouds
  const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
  const cloudCoords: [number, number, number][] = [
    [-25, 12, -45],
    [20, 15, -60],
    [0, 10, -65],
    [-30, 10, -20],
    [30, 12, -28]
  ];
  for (const [cx, cy, cz] of cloudCoords) {
    const cg = new THREE.Group();
    cg.position.set(cx, cy, cz);
    const s1 = new THREE.Mesh(new THREE.SphereGeometry(2.2, 12, 10), cloudMat);
    const s2 = new THREE.Mesh(new THREE.SphereGeometry(1.7, 12, 10), cloudMat);
    s2.position.set(1.8, -0.3, 0);
    const s3 = new THREE.Mesh(new THREE.SphereGeometry(1.5, 12, 10), cloudMat);
    s3.position.set(-1.7, -0.4, 0.2);
    s1.scale.set(1.6,.72,1);s2.scale.set(1.5,.7,1);s3.scale.set(1.4,.7,1);
    cg.add(s1, s2, s3);
    compactToy(cg);
    scene.add(cg);
    clouds.push(cg);
  }

  // Cute Illustrated Cartoon Trees around campus
  const treeCoords: [number, number, number][] = [
    [-8.5, 12.2, 1.15],
    [8.5, 12.2, 1.1],
    [-12, 6, 1.05],
    [12, 6, 1.05],
    [-28, -4, 1.25],
    [-29, -15, 1.15],
    [-26, -25, 1.1],
    [-14, -32, 1.2],
    [14, -32, 1.2],
    [26, -25, 1.1],
    [29, -15, 1.15],
    [28, -4, 1.25],
    [-10, -38, 1.2],
    [10, -38, 1.2]
  ];
  for (let i = 0; i < treeCoords.length; i++) {
    const [tx, tz, ts] = treeCoords[i];
    addCuteTree(scene, i % 3 === 1, tx, tz, ts);
  }

  // Cute Flowering Bushes beside archways & plazas
  const bushCoords: [number, number, number][] = [
    [-4.2, 11.8, 1.0],
    [4.2, 11.8, 1.0],
    [-4.5, 2.5, 0.85],
    [4.5, 2.5, 0.85],
    [-9.5, -1.8, 0.9],
    [-9.5, -9.2, 0.9],
    [9.5, -1.8, 0.9],
    [9.5, -9.2, 0.9],
    [-4.0, -20.5, 0.95],
    [4.0, -20.5, 0.95]
  ];
  for (const [bx, bz, bs] of bushCoords) {
    addCuteBush(scene, bx, bz, bs);
  }

  // Cheerful Bunting Flags & Meadow Flower Patches
  const flowerCoords: [number, number][] = [
    [-6, 8], [6, 8], [-7.5, 0], [7.5, 0],
    [-14, -12], [-18, -15], [14, -12], [18, -15],
    [-4, -24], [4, -24]
  ];
  for (const [fx, fz] of flowerCoords) {
    addFlowerPatch(scene, fx, fz);
  }

  // Cute White Picket Fences around perimeter
  addPicketFenceLine(scene, [-30, 15.5], [-4.5, 15.5], 12);
  addPicketFenceLine(scene, [4.5, 15.5], [30, 15.5], 12);
  addPicketFenceLine(scene, [-30, -39], [30, -39], 24);
  addPicketFenceLine(scene, [-30, -39], [-30, 15.5], 22);
  addPicketFenceLine(scene, [30, -39], [30, 15.5], 22);

  // Outer campus bounds are clamped smoothly in AcademyCanvas so the player
  // can never walk outside the fence or get stuck on a perimeter collider.

  // Build all 12 Lesson Stations for active grade
  const stationHandles = new Map<string, StationVisualHandle>();
  const hitBoxes: THREE.Object3D[] = [];

  for (const station of gradeConfig.stations) {
    const handle = createLessonStationVisual(
      station,
      completedIds.has(station.id),
      gradeConfig.zones
    );
    scene.add(handle.root);
    stationHandles.set(station.id, handle);
    hitBoxes.push(handle.hitBox);
  }

  return {
    stationHandles,
    hitBoxes,
    colliders,
    bibiGroup,
    clouds,
    flagMesh,
    flagBasePos
  };
}
