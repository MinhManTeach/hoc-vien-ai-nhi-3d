// Standalone review surface, excluded from the production application's entry.
import * as THREE from 'three';
import { createLessonRobot, robotCatalog } from './three/lessonRobots';
import { createZoneGateway } from './three/zoneGateways';
import { buildAcademyWorld } from './three/buildAcademy';
import { GRADE_1_CONFIG } from './data/grade1Curriculum';
import { GRADE_2_CONFIG } from './data/grade2Curriculum';
import { GRADE_3_CONFIG } from './data/grade3Curriculum';
import { GRADE_4_CONFIG } from './data/grade4Curriculum';
import { GRADE_5_CONFIG } from './data/grade5Curriculum';
const configs=[GRADE_1_CONFIG,GRADE_2_CONFIG,GRADE_3_CONFIG,GRADE_4_CONFIG,GRADE_5_CONFIG];
const params=new URLSearchParams(location.search);
const scene=new THREE.Scene();scene.background=new THREE.Color('#e7eef0');
const camera=new THREE.PerspectiveCamera(35,innerWidth/innerHeight,.1,250);
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:true});
renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(1);renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.1;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
document.querySelector('#studio')!.append(renderer.domElement);
scene.add(new THREE.HemisphereLight('#ecf6ff','#a1b5a7',2));
const light=new THREE.DirectionalLight('#fff2de',2.4);light.position.set(-3,7,6);light.castShadow=true;light.shadow.mapSize.set(1024,1024);scene.add(light);
const mode=params.get('mode')||'robots';
const dispose=(group:THREE.Object3D)=>group.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const mats=Array.isArray(o.material)?o.material:[o.material];mats.forEach(m=>m.dispose());}});
function renderRobot(id:string,transparent=false){
 if(transparent){renderer.setSize(320,320);camera.aspect=1;}else{renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;}
 for(const obj of [...scene.children])if(obj.userData.preview){scene.remove(obj);dispose(obj);}
 scene.background=transparent?null:new THREE.Color('#e7eef0');
 const robot=createLessonRobot({id});robot.userData.preview=true;scene.add(robot);
 camera.position.set(transparent?2.4:3.5,transparent?2.3:2.6,transparent?5.3:7.5);camera.lookAt(.15,1.3,0);camera.fov=30;camera.updateProjectionMatrix();renderer.render(scene,camera);
 return renderer.domElement.toDataURL('image/png');
}
if(mode==='robots'){
 renderRobot(params.get('id')||'bai-1',params.has('transparent'));
}else if(mode==='gates'){
 configs[0].zones.forEach((z,i)=>{const gate=createZoneGateway(z,i);gate.position.x=(i-1)*9;scene.add(gate);});
 camera.position.set(0,8,35);camera.lookAt(0,3.3,0);renderer.render(scene,camera);
}else if(mode==='world'){
 scene.remove(light);scene.children.filter(o=>o instanceof THREE.HemisphereLight).forEach(o=>scene.remove(o));
 const world=buildAcademyWorld(scene,new Set(),configs[Number(params.get('grade')||1)-1]);
 const angle=params.get('view');
 if(angle==='front'){camera.position.set(0,5,23);camera.lookAt(0,4,-18);}else{camera.position.set(46,37,55);camera.lookAt(0,1,-10);}
 renderer.render(scene,camera);
 let triangles=0;world.stationHandles.forEach(h=>h.modelGroup.traverse(o=>{if(o instanceof THREE.Mesh)triangles+=o.geometry.index?o.geometry.index.count/3:o.geometry.attributes.position.count/3;}));
 document.body.dataset.robotTriangles=String(triangles);
}
const caption=document.createElement('div');caption.style.cssText='position:fixed;left:32px;bottom:24px;font:600 19px system-ui;color:#17334f;background:#fffffff0;padding:12px 20px;border-radius:20px';
const id=params.get('id')||'bai-1';const cfg=configs.find(c=>c.stations.some(s=>s.id===id));
caption.textContent=mode==='robots'?`${cfg?.label} · ${cfg?.stations.find(s=>s.id===id)?.shortTitle}`:mode==='gates'?'Ba cổng khu • Quan sát / Trò chuyện / An toàn':'Học Viện AI Nhí • Bầu trời mây nhiều lớp';
if(!params.has('transparent'))document.body.append(caption);
Object.assign(window,{assetStudio:{renderRobot,robotCatalog,configs,stats:()=>({...renderer.info.render,memory:renderer.info.memory})}});
document.body.dataset.ready='true';

if(mode==='gallery'){
 renderer.domElement.style.display='none';caption.remove();
 document.body.style.cssText='margin:0;padding:28px;background:#e8f1f1;font-family:system-ui;color:#17334f';
 const header=document.createElement('h1');header.textContent=params.has('all')?'60 người bạn robot • 5 lớp × 12 bài':'Những người bạn mới tại Học Viện AI Nhí';header.style.cssText='font-size:27px;margin:0 0 22px';document.body.append(header);
 const grid=document.createElement('main');grid.style.cssText=`display:grid;grid-template-columns:repeat(${params.has('all')?6:3},1fr);gap:16px`;
 const ids=params.has('all')?robotCatalog.map(r=>r.id):['bai-3','bai-4','g2-bai-8','g3-bai-4','g4-bai-4','g5-bai-12'];
 for(const id of ids){const cfg=configs.find(c=>c.stations.some(s=>s.id===id))!;const st=cfg.stations.find(s=>s.id===id)!;
 const card=document.createElement('article');card.style.cssText='background:#ffffffd9;border-radius:22px;padding:12px;text-align:center;border:1px solid #d8e5e7';
 const img=document.createElement('img');img.src=st.robotImage;img.alt=st.shortTitle;img.style.cssText=`display:block;width:100%;height:${params.has('all')?170:235}px;object-fit:contain`;
 const title=document.createElement('div');title.textContent=`Lớp ${cfg.grade} · Bài ${st.lessonNumber}`;title.style.cssText='font-size:12px;color:#50758b';
 const text=document.createElement('strong');text.textContent=st.shortTitle;text.style.fontSize=params.has('all')?'12px':'17px';card.append(img,title,text);grid.append(card);}
 document.body.append(grid);
}
