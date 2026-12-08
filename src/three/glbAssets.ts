import * as THREE from 'three';
import {createModelSlot,type ModelSlot,disposeLocal} from './modelLibrary';
import {createZoneGateway} from './zoneGateways';
import {createToyTree,createFlowerBed} from './toyAssets';
import {createToyCloud} from './worldScenery';
import {makeSignTexture} from './textures';
import type {ThemeZone} from '../data/curriculumTypes';
export interface LazyModel{slot:ModelSlot;position:THREE.Vector3;}
export function robotSlot(id:string){return createModelSlot(`robots/${id}.glb`,()=>{
 // Distant/error LOD is the exact portrait of this GLB, never a repeated robot body.
 const texture=new THREE.TextureLoader().load(`${import.meta.env.BASE_URL}assets/robots/${id}.webp`);texture.colorSpace=THREE.SRGBColorSpace;
 const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,alphaTest:.03,toneMapped:false,depthWrite:false}));sprite.position.y=1.27;sprite.scale.set(2.9,2.9,1);sprite.name=`LOD:${id}`;return sprite;
});}
export function gateSlot(zone:ThemeZone,index:number){
 const slot=createModelSlot(`gates/zone-${index+1}.glb`,()=>createZoneGateway(zone,index));
 // Labels are runtime Vietnamese textures so every grade retains its actual zone names.
 // The fallback already has labels; attach these only when the GLB is installed.
 const texture=makeSignTexture(zone.shortTitle,zone.title,'#fffdf3',zone.colorHex,'#15384d');
 const mat=new THREE.MeshBasicMaterial({map:texture,transparent:true,toneMapped:false});
 void slot.load().then(()=>{
  if(slot.state!=='ready'||slot.group.userData.canceled){mat.dispose();texture.dispose();return;}
  const imported=slot.group.children[0];
  imported.traverse(o=>{if(o instanceof THREE.Mesh){const materials=Array.isArray(o.material)?o.material:[o.material];const tinted=materials.map(m=>{if(!m.name.startsWith('Enamel candy'))return m;const copy=m.clone();if(copy instanceof THREE.MeshStandardMaterial)copy.color.set(zone.colorHex);return copy;});o.material=Array.isArray(o.material)?tinted:tinted[0];o.userData.localMaterials=tinted.filter((m,i)=>m!==materials[i]);}});
  for(const side of [-1,1]){const label=new THREE.Mesh(new THREE.PlaneGeometry(5.86,1.08),mat);label.position.set(0,4.6,side*.425);if(side<0)label.rotation.y=Math.PI;slot.group.add(label);}
 });
 return slot;
}
export function scenerySlot(name:string,seed=0){return createModelSlot(`nature/${name}.glb`,()=>{
 if(name.startsWith('tree'))return createToyTree(name==='tree-pink');
 if(name.startsWith('flower')||name==='bush')return createFlowerBed(name==='flower-yellow'?'#f5c45d':'#df87b8',seed);
 if(name==='cloud')return createToyCloud(seed);
 const fallback=new THREE.Group();
 if(name==='fence'){const plank=new THREE.Mesh(new THREE.BoxGeometry(1.8,.12,.12),new THREE.MeshStandardMaterial({color:'#fcf9ef'}));plank.position.y=.65;fallback.add(plank);}
 return fallback;
});}
export function disposeWorld(scene:THREE.Scene,slots:ModelSlot[]){slots.forEach(s=>s.cancel());disposeLocal(scene);scene.clear();}
// Identical catalog meshes share a single GPU draw across the entire campus.
export function instanceStaticScenery(scene:THREE.Scene,slots:ModelSlot[]){
 scene.updateMatrixWorld(true);
 const batches=new Map<THREE.BufferGeometry,Map<THREE.Material,THREE.Mesh[]>>();
 for(const slot of slots){if(slot.state!=='ready'||!slot.group.userData.staticScenery)continue;slot.group.traverse(o=>{if(!(o instanceof THREE.Mesh)||Array.isArray(o.material)||!o.userData.sharedGLB)return;let byMaterial=batches.get(o.geometry);if(!byMaterial){byMaterial=new Map();batches.set(o.geometry,byMaterial);}const list=byMaterial.get(o.material)??[];list.push(o);byMaterial.set(o.material,list);});}
 for(const [geometry,materials] of batches)for(const [material,meshes] of materials){
  if(meshes.length<2)continue;
  const batch=new THREE.InstancedMesh(geometry,material,meshes.length);batch.name='CC0 scenery instances';batch.userData.sharedGLB=true;batch.castShadow=true;batch.receiveShadow=true;
  meshes.forEach((mesh,i)=>{batch.setMatrixAt(i,mesh.matrixWorld);mesh.visible=false;});batch.instanceMatrix.needsUpdate=true;batch.computeBoundingSphere();scene.add(batch);
 }
}
