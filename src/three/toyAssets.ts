import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Các chi tiết dùng cùng vật liệu được gộp, giảm lượt vẽ trên điện thoại.
export function compactToy(group: THREE.Group) {
  group.updateMatrixWorld(true);
  const inverse = group.matrixWorld.clone().invert();
  const batches = new Map<THREE.Material, THREE.BufferGeometry[]>();
  const originals = new Set<THREE.BufferGeometry>();
  group.traverse(object => {
    if (!(object instanceof THREE.Mesh) || Array.isArray(object.material)) return;
    const geometry = object.geometry.clone().applyMatrix4(inverse.clone().multiply(object.matrixWorld));
    // RoundedBoxGeometry có index khác các primitive; thống nhất trước khi gộp.
    const flat = geometry.index ? geometry.toNonIndexed() : geometry;
    if (flat !== geometry) geometry.dispose();
    const list = batches.get(object.material) ?? [];
    list.push(flat); batches.set(object.material, list); originals.add(object.geometry);
  });
  group.clear();
  for (const [material, geometries] of batches) {
    const merged = mergeGeometries(geometries);
    if (merged) {
      const mesh = new THREE.Mesh(merged, material);
      mesh.castShadow = true; mesh.receiveShadow = true; group.add(mesh);
    }
    geometries.forEach(g => g.dispose());
  }
  originals.forEach(g => g.dispose());
  return group;
}

export const toyMaterial = (color: THREE.ColorRepresentation, roughness = .4) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness: .03 });

function piece(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material,
  x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z); mesh.scale.set(sx, sy, sz);
  mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
}
function rounded(w: number, h: number, d: number, radius = .15) {
  return new RoundedBoxGeometry(w, h, d, 2, radius);
}

export function createToyRobot(accent: THREE.ColorRepresentation, variant = 0) {
  const robot = new THREE.Group(); robot.name = 'robot-3d';
  const shell = toyMaterial('#f6f8f5', .32);
  const color = toyMaterial(accent, .3);
  const joints = toyMaterial('#b3cad4', .48);
  const visor = toyMaterial('#102d49', .2);
  const light = new THREE.MeshBasicMaterial({ color: '#75e7ff', toneMapped: false });
  const cheeks = toyMaterial('#ffa3a2');
  const gold = toyMaterial('#ffcf69', .32);
  const ball = new THREE.SphereGeometry(1, 16, 10);
  // Chân và thân bo tròn, nhận ra được từ mọi phía.
  for (const side of [-1, 1]) {
    piece(robot, rounded(.43,.26,.64,.12), color, side*.29,.15,.11);
    piece(robot, new THREE.CapsuleGeometry(.125,.2,3,10), joints, side*.27,.42,0);
  }
  piece(robot, rounded(.9,.84,.64,.24), shell, 0,.92,0);
  piece(robot, rounded(.55,.46,.08,.12), color, 0,.97,.33);
  piece(robot, new THREE.CylinderGeometry(.16,.16,.14,12), joints, 0,1.4,0);
  // Mặt kính và hai mắt sáng. Nhóm có 4 kiểu tai / ăng-ten / phụ kiện.
  const headWidth = variant % 4 === 1 ? 1.16 : 1.24;
  piece(robot, rounded(headWidth,.87,.8,.24), shell, 0,1.86,0);
  piece(robot, rounded(headWidth-.14,.63,.16,.17), visor, 0,1.87,.39);
  for (const side of [-1,1]) {
    piece(robot, new THREE.CapsuleGeometry(.065,.12,3,8), light, side*.23,1.94,.482);
    piece(robot, ball, cheeks, side*.36,1.75,.475,.075,.035,.012);
    const ear = piece(robot, new THREE.CylinderGeometry(.18,.18,.12,16), color, side*(headWidth/2+.03),1.89,0);
    ear.rotation.z = Math.PI/2;
  }
  const smile = piece(robot, new THREE.TorusGeometry(.12,.022,6,12,Math.PI), light, 0,1.79,.485);
  smile.rotation.z = Math.PI;
  // Tư thế tay nhẹ nhàng, không đổi tương tác của trò chơi.
  for (const side of [-1,1]) {
    const arm = new THREE.Group(); arm.position.set(side*.56,1.17,0);
    arm.rotation.z = side*(variant === 0 ? .8 : .3 + (variant%3)*.13);
    piece(arm, new THREE.CapsuleGeometry(.14,.25,3,10), shell, 0,-.18,0);
    piece(arm, ball, color, 0,-.43,0,.18,.18,.17);
    robot.add(arm);
  }
  if (variant % 4 === 1) {
    piece(robot, rounded(.6,.14,.22,.05), color, 0,2.34,0);
    for(const side of [-1,1]) piece(robot, ball, gold, side*.33,2.4,0,.09,.09,.09);
  } else {
    piece(robot, new THREE.CylinderGeometry(.035,.035,.22,8), joints, 0,2.4,0);
    piece(robot, ball, variant%4 === 2 ? gold : color, 0,2.54,0,.115,.115,.115);
  }
  if (variant % 4 === 2) {
    // Ống kính của rô-bốt quan sát.
    piece(robot, new THREE.CylinderGeometry(.15,.15,.1,16), visor, 0,.99,.42).rotation.x = Math.PI/2;
    piece(robot, ball, light, 0,.99,.48,.075,.075,.015);
  } else if (variant % 4 === 3) {
    for(let i=0;i<3;i++) piece(robot, rounded(.05,.1+i*.06,.025,.01), light, -.13+i*.13,.99,.39);
  } else {
    // Huy hiệu ngôi sao của Tít, dựng bằng hình khối.
    const star = new THREE.Shape();
    for(let i=0;i<10;i++) { const a=-Math.PI/2+i*Math.PI/5,r=i%2 ? .09:.19; const x=Math.cos(a)*r,y=-Math.sin(a)*r; if(i===0)star.moveTo(x,y);else star.lineTo(x,y); }
    star.closePath();
    piece(robot, new THREE.ExtrudeGeometry(star,{depth:.04,bevelEnabled:true,bevelSize:.018,bevelThickness:.012,bevelSegments:1,steps:1}), gold, 0,.97,.38);
  }
  return compactToy(robot);
}

export function createToyTree(blossom = false, scale = 1) {
  const tree = new THREE.Group(); tree.name = 'cay-3d';
  const trunk = toyMaterial('#ba8d68', .85);
  const leaf = toyMaterial(blossom ? '#f7b8c8' : '#7eb992', .8);
  const lightLeaf = toyMaterial(blossom ? '#ffd5df' : '#a5d2a4', .8);
  piece(tree,new THREE.CylinderGeometry(.19,.31,2,10),trunk,0,1,0);
  const ball = new THREE.SphereGeometry(1,16,12);
  piece(tree,ball,leaf,0,2.8,0,1.1,1.35,.95);
  piece(tree,ball,lightLeaf,-.65,2.5,.1,.75,.9,.72);
  piece(tree,ball,leaf,.65,2.6,.1,.82,1,.76);
  const crown = piece(tree,ball,lightLeaf,.22,3.45,.05,.72,.85,.7); crown.rotation.z=-.2;
  compactToy(tree); tree.scale.setScalar(scale); return tree;
}

export function createFlowerBed(color: THREE.ColorRepresentation, seed = 0) {
  const bed = new THREE.Group(); bed.name = 'bon-hoa-3d';
  const pot = toyMaterial('#e9eee6', .8), rim = toyMaterial('#fcfaf3', .65);
  const soil = toyMaterial('#798f70', 1), stem = toyMaterial('#528969', .75);
  const petal = toyMaterial(color, .6), center = toyMaterial('#f3bd56', .5);
  piece(bed,new THREE.CylinderGeometry(.67,.53,.48,24),pot,0,.24,0);
  const lip=piece(bed,new THREE.TorusGeometry(.64,.08,6,24),rim,0,.48,0);lip.rotation.x=Math.PI/2;
  piece(bed,new THREE.CylinderGeometry(.59,.59,.06,24),soil,0,.47,0);
  const sphere=new THREE.SphereGeometry(1,10,8);
  for(let i=0;i<5;i++) {
    const a=i*Math.PI*2/5+seed*.4, x=Math.cos(a)*.34, z=Math.sin(a)*.34, h=.55+(i%3)*.12;
    piece(bed,new THREE.CylinderGeometry(.025,.035,h,6),stem,x,.48+h/2,z);
    const leaf=piece(bed,sphere,stem,x+.1,.65,z,.2,.045,.09);leaf.rotation.z=.35;
    // Hoa hướng ra ngoài, năm cánh dày và nhụy vàng.
    const flower=new THREE.Group();flower.position.set(x,.48+h,z);flower.rotation.set(.3, a,.2);
    for(let j=0;j<5;j++){
      const angle=j*Math.PI*2/5;
      const p=piece(flower,sphere,petal,Math.sin(angle)*.13,Math.cos(angle)*.13,0,.1,.14,.055);p.rotation.z=-angle;
    }
    piece(flower,sphere,center,0,0,.055,.085,.085,.055);bed.add(flower);
  }
  return compactToy(bed);
}

export function addToySky(scene: THREE.Scene) {
  const geometry = new THREE.SphereGeometry(130,32,16);
  const positions = geometry.attributes.position;
  const colors = new Float32Array(positions.count*3);
  const top = new THREE.Color('#78b8e0'), horizon = new THREE.Color('#e5f1f2');
  for(let i=0;i<positions.count;i++) {
    const t=THREE.MathUtils.clamp(positions.getY(i)/85,0,1);
    const c=horizon.clone().lerp(top,t);
    colors[i*3]=c.r;colors[i*3+1]=c.g;colors[i*3+2]=c.b;
  }
  geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
  const dome=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,toneMapped:false,depthWrite:false}));
  dome.name='bau-troi';dome.renderOrder=-1;scene.add(dome);
  const sun=new THREE.Mesh(new THREE.SphereGeometry(4,20,12),new THREE.MeshBasicMaterial({color:'#fff1bc',fog:false,toneMapped:false}));
  sun.position.set(-40,27,-78);scene.add(sun);
  // Three atmospheric distance bands, wrapping the academy rather than one flat row.
  for(let layer=0;layer<3;layer++){
    const mat=toyMaterial(['#c6d9d5','#adc9bd','#90b7a1'][layer],1);
    const hills=new THREE.Group();
    for(let i=0;i<14;i++) {
      const a=i*Math.PI*2/14, radius=105-layer*17;
      const hill=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),mat);
      hill.position.set(Math.cos(a)*radius,-5,Math.sin(a)*radius-12);
      hill.scale.set(19,12+(i%3)*3-layer*2,15);hills.add(hill);
    }
    compactToy(hills);hills.traverse(o=>{if(o instanceof THREE.Mesh){o.castShadow=false;o.receiveShadow=false;}});scene.add(hills);
  }
}
