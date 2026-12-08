import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { ThemeZone } from '../data/curriculumTypes';
import { makeSignTexture } from './textures';
import { compactToy,toyMaterial } from './toyAssets';
export function createZoneGateway(zone:ThemeZone,index:number){
 const root=new THREE.Group();root.name=`cong-${zone.id}`;
 const white=toyMaterial('#fffcf2'),color=toyMaterial(zone.colorHex),gold=toyMaterial('#ffd477'),dark=toyMaterial('#233f59');
 const add=(geo:THREE.BufferGeometry,mat:THREE.Material,x:number,y:number,z:number)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);root.add(m);return m;};
 const box=(w:number,h:number,d:number,mat:THREE.Material,x:number,y:number,z:number)=>add(new RoundedBoxGeometry(w,h,d,2,Math.min(.17,w/3,h/3,d/3)),mat,x,y,z);
 const sphere=new THREE.SphereGeometry(1,16,10);
 for(const side of [-1,1]){
  add(new THREE.CylinderGeometry(.62,.75,.23,20),white,side*3,.12,0);
  box(.78,3.65,.85,color,side*3,2,0);
  box(.12,2.7,.08,gold,side*3,2,.47);
  for(let k=0;k<3;k++)box(.93,.1,.96,white,side*3,.55+k*.25,0);
 }
 if(index===0){ // Observatory: scalloped arch, binocular eyes, orbiting stars.
  add(new THREE.TorusGeometry(3,.3,8,32,Math.PI),white,0,3.65,0);
  add(new THREE.TorusGeometry(3,.1,6,32,Math.PI),color,0,3.65,.31);
  for(const side of [-1,1]){
   add(new THREE.CylinderGeometry(.48,.48,.28,24),gold,side*.6,7.0,0).rotation.x=Math.PI/2;
   add(new THREE.CylinderGeometry(.32,.32,.3,24),dark,side*.6,7.0,.17).rotation.x=Math.PI/2;
   const glint=add(sphere,white,side*.6-.08,7.1,.35);glint.scale.set(.11,.11,.04);
  }
  for(const side of [-1,1]){const star=add(new THREE.OctahedronGeometry(.29),gold,side*2.52,5.85,0);star.scale.z=.3;}
 }else if(index===1){ // Dialogue laboratory: twin speech bubbles and signal towers.
  box(6.6,.6,1.1,white,0,4,0);
  for(const side of [-1,1]){
   box(2,1,.4,side===1?color:gold,side*1.05,6.05,0);
   const tail=box(.4,.42,.28,side===1?color:gold,side*1.4,5.48,0);tail.rotation.z=side*.5;
   for(let j=0;j<3;j++){const dot=add(sphere,white,side*1.05-.45+j*.45,6.05,.25);dot.scale.setScalar(.095);}
   add(new THREE.CylinderGeometry(.04,.04,.8,8),gold,side*3,4.3,0);
   const cap=add(sphere,white,side*3,4.8,0);cap.scale.setScalar(.24);
  }
 }else{ // Caring citadel: pitched roof, shield, welcoming heart.
  box(6.6,.5,1,white,0,4,0);
  const roof=new THREE.Shape();roof.moveTo(-3.8,0);roof.lineTo(0,1.7);roof.lineTo(3.8,0);roof.closePath();
  add(new THREE.ExtrudeGeometry(roof,{depth:.8,bevelEnabled:true,bevelSegments:1,bevelSize:.08,bevelThickness:.06}),color,0,5.55,-.4);
  for(const side of [-1,1]){const fin=add(sphere,gold,side*3,5.55,0);fin.scale.set(.45,.45,.45);}
  const shield=new THREE.Shape();shield.moveTo(-.63,.55);shield.lineTo(.63,.55);shield.lineTo(.5,-.15);shield.quadraticCurveTo(0,-1,-.5,-.15);shield.closePath();
  add(new THREE.ExtrudeGeometry(shield,{depth:.2,bevelEnabled:false}),white,0,7.55,0);
  for(const side of [-1,1]){const heart=add(sphere,color,side*.15,7.65,.23);heart.scale.set(.24,.25,.09);}
  add(new THREE.ConeGeometry(.32,.4,3),color,0,7.41,.23).rotation.z=Math.PI;
 }
 box(6.35,1.25,.5,white,0,4.82,0);
 compactToy(root);
 const tex=makeSignTexture(zone.shortTitle,zone.title,'#fffcf2',zone.colorHex,'#17334f');
 const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,toneMapped:false});
 for(const side of [-1,1]){const sign=new THREE.Mesh(new THREE.PlaneGeometry(6.15,1.18),mat);sign.position.set(0,4.82,side*.28);if(side<0)sign.rotation.y=Math.PI;root.add(sign);}
 return root;
}
