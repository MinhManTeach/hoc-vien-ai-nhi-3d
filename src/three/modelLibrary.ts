import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const cache=new Map<string,Promise<THREE.Group>>();
export const modelMetrics={loaded:0,failed:0,active:0,peakConcurrent:0};
let active=0;const queue:(()=>void)[]=[];
async function permit(){if(active>=3)await new Promise<void>(resolve=>queue.push(resolve));else active++;modelMetrics.active=active;modelMetrics.peakConcurrent=Math.max(active,modelMetrics.peakConcurrent);}
function release(){const next=queue.shift();if(next)next();else active--;modelMetrics.active=active;}
export async function loadModel(path:string){
 let promise=cache.get(path);
 if(!promise){promise=(async()=>{await permit();try{const gltf=await loader.loadAsync(`${import.meta.env.BASE_URL}models/${path}`);modelMetrics.loaded++;return gltf.scene;}finally{release();}})();cache.set(path,promise);promise.catch(()=>{modelMetrics.failed++;cache.delete(path);});}
 const source=await promise;const copy=source.clone(true);
 copy.name=path;copy.userData.assetURL=path;
 copy.traverse(o=>{if(o instanceof THREE.Mesh){o.castShadow=true;o.receiveShadow=true;o.userData.sharedGLB=true;}});
 return copy;
}
export interface ModelSlot{group:THREE.Group;state:'idle'|'loading'|'ready'|'error';load:()=>Promise<void>;cancel:()=>void;}
export function createModelSlot(path:string,fallback:()=>THREE.Object3D):ModelSlot{
 const group=new THREE.Group();group.name=`slot:${path}`;group.userData.modelState='idle';let canceled=false;let pending:Promise<void>|undefined;
 const backup=fallback();group.add(backup);
 const slot:ModelSlot={group,state:'idle',cancel(){canceled=true;group.userData.canceled=true;},load(){
  if(pending)return pending;
  slot.state='loading';group.userData.modelState='loading';
  pending=loadModel(path).then(model=>{if(canceled)return;group.remove(backup);disposeLocal(backup);group.add(model);slot.state='ready';group.userData.modelState='ready';}).catch(()=>{if(canceled)return;slot.state='error';group.userData.modelState='error';});
  return pending;
 }};return slot;
}
export function disposeLocal(root:THREE.Object3D){
 const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>(),textures=new Set<THREE.Texture>();
 root.traverse(o=>{if(o instanceof THREE.Mesh||o instanceof THREE.Sprite){if(Array.isArray(o.userData.localMaterials))o.userData.localMaterials.forEach((m:THREE.Material)=>materials.add(m));if(o instanceof THREE.InstancedMesh)o.dispose();if(o.userData.sharedGLB)return;if(o instanceof THREE.Mesh)geometries.add(o.geometry);const mats=Array.isArray(o.material)?o.material:[o.material];mats.forEach(m=>{materials.add(m);for(const v of Object.values(m))if(v instanceof THREE.Texture)textures.add(v);});}});
 geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());
}
