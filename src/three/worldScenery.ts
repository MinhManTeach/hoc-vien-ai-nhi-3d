import * as THREE from 'three';
import { compactToy, toyMaterial } from './toyAssets';
export function createToyCloud(seed:number) {
 const cloud=new THREE.Group();cloud.name=`may-bong-${seed}`;
 const light=toyMaterial('#fffaf1',1), shade=toyMaterial('#dce9f1',1);
 const ball=new THREE.SphereGeometry(1,12,8);
 for(let i=0;i<9;i++){
  const m=new THREE.Mesh(ball,i<3?shade:light);
  const t=i<3?i:i-3;
  m.position.set((t-(i<3?1:2.5))*1.35,i<3?-.65:Math.sin(t*1.3+seed)*.45+.15,(i%3-1)*.45);
  m.scale.set(1.5,i<3?.6:.8+(i%3)*.22,1.1);cloud.add(m);
 }
 compactToy(cloud);cloud.traverse(o=>{if(o instanceof THREE.Mesh){o.castShadow=false;o.receiveShadow=false;}});return cloud;
}
