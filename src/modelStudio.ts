import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {loadModel,modelMetrics} from './three/modelLibrary';
import {gateSlot} from './three/glbAssets';
import {buildAcademyWorld} from './three/buildAcademy';
import manifest from './data/robotModels.json';
import {GRADE_1_CONFIG} from './data/grade1Curriculum';
import {GRADE_2_CONFIG} from './data/grade2Curriculum';
import {GRADE_3_CONFIG} from './data/grade3Curriculum';
import {GRADE_4_CONFIG} from './data/grade4Curriculum';
import {GRADE_5_CONFIG} from './data/grade5Curriculum';
const configs=[GRADE_1_CONFIG,GRADE_2_CONFIG,GRADE_3_CONFIG,GRADE_4_CONFIG,GRADE_5_CONFIG];
const params=new URLSearchParams(location.search);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(1);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
document.querySelector('#studio')!.append(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#e9efed');
const pmrem=new THREE.PMREMGenerator(renderer);const room=new RoomEnvironment();scene.environment=pmrem.fromScene(room,.04).texture;scene.environmentIntensity=.5;room.dispose();pmrem.dispose();
scene.add(new THREE.HemisphereLight('#e2f5ff','#c4b9aa',1.3));
const sun=new THREE.DirectionalLight('#fff2d5',3);sun.position.set(-3,7,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.02;scene.add(sun);
const camera=new THREE.PerspectiveCamera(32,innerWidth/innerHeight,.05,250);
let model:THREE.Group|undefined;
const floor=new THREE.Mesh(new THREE.CircleGeometry(12,64),new THREE.MeshStandardMaterial({color:'#e9efed',roughness:1}));floor.rotation.x=-Math.PI/2;floor.position.y=-.01;floor.receiveShadow=true;scene.add(floor);
async function render(path:string,portrait=false,angle='front'){
 if(model)scene.remove(model);model=await loadModel(path);scene.add(model);
 if(portrait){renderer.setSize(320,320);camera.aspect=1;floor.visible=false;scene.background=null;}
 else{renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;floor.visible=true;scene.background=new THREE.Color('#e9efed');}
 const bounds=new THREE.Box3().setFromObject(model);const center=bounds.getCenter(new THREE.Vector3());const size=bounds.getSize(new THREE.Vector3());const span=Math.max(size.y,size.x*.8);
 const a=angle==='back'?Math.PI:angle==='side'?Math.PI/2:.25;
 const distance=span*(portrait?2.0:2.15);camera.position.set(center.x+Math.sin(a)*distance,center.y+span*.18,center.z+Math.cos(a)*distance);camera.lookAt(center);camera.updateProjectionMatrix();renderer.render(scene,camera);
 return renderer.domElement.toDataURL('image/webp',.9);
}
const label=document.createElement('div');label.style.cssText='position:fixed;bottom:22px;left:28px;background:#fff;padding:12px 18px;border-radius:16px;font:600 18px system-ui;color:#18374b';document.body.append(label);
const mode=params.get('mode')||'robot';
const path=params.get('path')||`robots/${params.get('id')||'bai-1'}.glb`;label.textContent=path;
Object.assign(window,{modelStudio:{render,manifest,configs,metrics:modelMetrics,stats:()=>({...renderer.info.render,memory:renderer.info.memory})}});
async function setup(){
 if(mode==='robot')await render(path,false,params.get('angle')||'front');
 if(mode==='gates'){
  const slots=configs[0].zones.map((zone,i)=>{const slot=gateSlot(zone,i);slot.group.position.x=(i-1)*8;scene.add(slot.group);return slot;});
  await Promise.all(slots.map(s=>s.load()));camera.position.set(0,7.5,26);camera.lookAt(0,3.7,0);renderer.render(scene,camera);label.textContent='Ba cổng GLB • Nhìn & Nghe / Trò chuyện / An toàn & Cảm xúc';
 }
 if(mode==='world'){
  scene.remove(floor);scene.remove(sun);scene.children.filter(o=>o instanceof THREE.HemisphereLight).forEach(o=>scene.remove(o));
  const world=buildAcademyWorld(scene,new Set(),configs[Number(params.get('grade')||1)-1]);
  await Promise.all(world.modelSlots.map(s=>s.load()));
  // Scenery is instanced in a microtask after its last load resolves.
  await Promise.resolve();
  camera.fov=45;camera.updateProjectionMatrix();camera.position.set(44,35,53);camera.lookAt(0,1,-10);renderer.render(scene,camera);label.textContent='Học Viện AI Nhí • Model GLB Blender và cảnh quan CC0';
 }
 if(mode==='gallery'){
  renderer.domElement.style.display='none';label.remove();document.body.style.cssText='margin:0;padding:24px;background:#e9efed;font-family:system-ui;color:#17384a';
  const h=document.createElement('h1');h.textContent=params.has('all')?'60 robot GLB • 5 lớp × 12 bài':'12 kiểu thân robot • Model GLB từ Blender';h.style.cssText='font-size:26px;margin:0 0 20px';document.body.append(h);
  const grid=document.createElement('main');grid.style.cssText=`display:grid;grid-template-columns:repeat(${params.has('all')?6:4},1fr);gap:14px`;
  const list=params.has('all')?manifest:manifest.slice(0,12);
  for(const r of list){const st=configs[r.grade-1].stations.find(s=>s.id===r.id)!;const card=document.createElement('article');card.style.cssText='background:#fff;border:1px solid #d9e4e5;border-radius:20px;padding:12px;text-align:center';const img=document.createElement('img');img.src=st.robotImage;img.alt=st.shortTitle;img.style.cssText=`width:100%;height:${params.has('all')?170:225}px;object-fit:contain;display:block`;const text=document.createElement('strong');text.style.fontSize='13px';text.textContent=`Lớp ${r.grade} · Bài ${r.lesson} — ${st.shortTitle}`;const body=document.createElement('div');body.textContent=r.body;body.style.cssText='font-size:11px;color:#6a8693;margin-top:5px';card.append(img,text,body);grid.append(card);}
  document.body.append(grid);await Promise.all([...document.images].map(i=>i.decode()));
 }
 document.body.dataset.ready='true';
}
setup().catch(e=>{label.textContent=`Không tải được model: ${e.message}`;document.body.dataset.error='true';});
