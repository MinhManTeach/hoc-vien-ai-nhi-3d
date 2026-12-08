import * as THREE from 'three';
import { gateSlot, scenerySlot, disposeWorld, instanceStaticScenery, type LazyModel } from './glbAssets';
import {createModelSlot,type ModelSlot} from './modelLibrary';
import { createToyRobot, addToySky, toyMaterial } from './toyAssets';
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
  updateModels: (x:number,z:number)=>void;
  dispose: ()=>void;
  modelSlots: ModelSlot[];
}

function placeScenery(scene:THREE.Scene,slots:ModelSlot[],name:string,x:number,z:number,scale=1){
 const slot=scenerySlot(name,Math.abs(x));slot.group.userData.staticScenery=true;slot.group.position.set(x,0,z);slot.group.scale.setScalar(scale);scene.add(slot.group);slots.push(slot);void slot.load();return slot.group;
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

function addPicketFenceLine(scene:THREE.Scene,slots:ModelSlot[],start:[number,number],end:[number,number],posts:number){
 const angle=Math.atan2(end[0]-start[0],end[1]-start[1]);
 const length=Math.hypot(end[0]-start[0],end[1]-start[1]);
 for(let i=0;i<posts;i++){
  const t=(i+.5)/posts;const group=placeScenery(scene,slots,'fence',start[0]+(end[0]-start[0])*t,start[1]+(end[1]-start[1])*t);
  // Fence export has normalized height 1.2; original asset width is measured in the loader.
  const slot=slots[slots.length-1];void slot.load().then(()=>{if(slot.state==='ready'){const box=new THREE.Box3().setFromObject(group);const width=box.max.x-box.min.x;group.scale.x=(length/posts)/Math.max(.1,width);group.rotation.y=angle-Math.PI/2;}});
 }
}

function buildBibiMascot(gradeLabel: string,slots:ModelSlot[]): THREE.Group {
  const bibi = new THREE.Group(); bibi.position.set(0,0,1.5);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(1.12,1.25,.25,32),toyMaterial('#f4f7ee',.65));
  base.position.y=.125;base.receiveShadow=true;bibi.add(base);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(1.1,.055,8,32),toyMaterial('#65bbd2'));
  rim.rotation.x=Math.PI/2;rim.position.y=.25;bibi.add(rim);
  const slot=createModelSlot('mascot/tit.glb',()=>createToyRobot('#5cb6d4',0));slots.push(slot);void slot.load();const robot=slot.group;robot.position.y=.26;robot.scale.setScalar(1.02);bibi.add(robot);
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
  const modelSlots:ModelSlot[]=[];
  const lazyModels:LazyModel[]=[];
  let disposed=false;

  addToySky(scene);

  // Sunny pastel sky background
  scene.background = new THREE.Color(0xe8f3ef);
  scene.fog = new THREE.Fog(0xddebe8, 65, 220);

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
  const tileTex = makePlazaTileTexture('#efd8b8', '#c6ac8e');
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
      new THREE.MeshStandardMaterial({ color: zone.floorColor, map: makePlazaTileTexture('#f3e4cf', '#c6b69e'), roughness: 0.85 })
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
  const entryZone={...gradeConfig.zones[0],shortTitle:'HỌC VIỆN AI NHÍ 3D',title:`Chương trình ${gradeConfig.label} · Cùng Tít khám phá AI`,colorHex:'#0284c7'};
  const entrance=gateSlot(entryZone,0);entrance.group.position.set(0,0,12);modelSlots.push(entrance);scene.add(entrance.group);
  const gateways = [[-9.5,-5.5,Math.PI/2],[0,-20.5,0],[9.5,-5.5,-Math.PI/2]];
  gradeConfig.zones.forEach((zone,i)=>{
    const slot=gateSlot(zone,i);modelSlots.push(slot);const gate=slot.group;
    gate.position.set(gateways[i][0],0,gateways[i][1]);
    gate.rotation.y=gateways[i][2];scene.add(gate);
  });

  // Illustrated Mascot Tít & Central Vietnam Flagpole
  const bibiGroup = buildBibiMascot(gradeConfig.label,modelSlots);
  scene.add(bibiGroup);
  const { flagMesh, flagBasePos } = buildVietnamFlagpole(scene);

  // Layered cloud banks. Merged per cloud; no extra textures or network assets.
  for(let i=0;i<16;i++) {
    const angle=i*Math.PI*2/16;
    const radius=i%2?74:48;
    const slot=scenerySlot('cloud',i);modelSlots.push(slot);void slot.load().then(()=>slot.group.traverse(o=>{if(o instanceof THREE.Mesh){o.castShadow=false;o.receiveShadow=false;}}));const cloud=slot.group;
    cloud.position.set(Math.cos(angle)*radius,14+(i%4)*3,Math.sin(angle)*radius-15);
    cloud.scale.setScalar(i%2?1.6:1);
    cloud.userData.originX=cloud.position.x;scene.add(cloud);clouds.push(cloud);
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
    placeScenery(scene,modelSlots,['tree-round','tree-pink','tree-tall','tree-pine'][i%4],tx,tz,ts);
  }

  // Cute Flowering Bushes beside archways & plazas
  const bushCoords: [number, number, number][] = [
    [-9, 9, 0.35],
    [9, 9, 0.35],
    [-11.2, 2.5, 0.35],
    [11.2, 2.5, 0.35],
    [-9.5, -1.8, 0.9],
    [-9.5, -9.2, 0.9],
    [9.5, -1.8, 0.9],
    [9.5, -9.2, 0.9],
    [-4.0, -20.5, 0.95],
    [4.0, -20.5, 0.95]
  ];
  for (const [bx, bz, bs] of bushCoords) {
    placeScenery(scene,modelSlots,'bush',bx,bz,Math.min(bs, .4));
  }

  // Cheerful Bunting Flags & Meadow Flower Patches
  const flowerCoords: [number, number][] = [
    [-10, 7], [10, 7], [-7.5, 0], [7.5, 0],
    [-14, -12], [-18, -15], [14, -12], [18, -15],
    [-4, -24], [4, -24]
  ];
  for (const [fx, fz] of flowerCoords) {
    for(let j=0;j<3;j++)placeScenery(scene,modelSlots,j%2?'flower-purple':'flower-yellow',fx+j*.32-.32,fz+(j%2)*.3,.28);
    if(Math.abs(fx)>10)placeScenery(scene,modelSlots,'rock',fx+.9,fz+.3,.7);
  }

  // Cute White Picket Fences around perimeter
  addPicketFenceLine(scene,modelSlots, [-30, 15.5], [-4.5, 15.5], 12);
  addPicketFenceLine(scene,modelSlots, [4.5, 15.5], [30, 15.5], 12);
  addPicketFenceLine(scene,modelSlots, [-30, -39], [30, -39], 24);
  addPicketFenceLine(scene,modelSlots, [-30, -39], [-30, 15.5], 22);
  addPicketFenceLine(scene,modelSlots, [30, -39], [30, 15.5], 22);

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
    modelSlots.push(handle.modelSlot);lazyModels.push({slot:handle.modelSlot,position:handle.root.position});
    scene.add(handle.root);
    stationHandles.set(station.id, handle);
    hitBoxes.push(handle.hitBox);
  }

  void Promise.all(modelSlots.filter(s=>s.group.userData.staticScenery).map(s=>s.load())).then(()=>{if(!disposed)instanceStaticScenery(scene,modelSlots);});
  return {
    stationHandles,
    hitBoxes,
    colliders,
    bibiGroup,
    clouds,
    flagMesh,
    flagBasePos,
    modelSlots,
    updateModels(x,z){for(const {slot,position} of lazyModels)if(slot.state==='idle'&&Math.hypot(position.x-x,position.z-z)<21)void slot.load();},
    dispose(){disposed=true;disposeWorld(scene,modelSlots);}
  };
}
