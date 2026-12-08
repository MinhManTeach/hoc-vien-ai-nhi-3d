import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { compactToy, toyMaterial } from './toyAssets';
import type { LessonStation } from '../data/curriculumTypes';

// Explicit curriculum mapping: never infer identity from lessonNumber alone.
const toolsByGrade = [
 ['gear','bulb','camera','microphone','headphones','key','speaker','chat','script','shield','heart','book'],
 ['cards','shapes','stack','camera','sort','check','wrench','cat','recycle','lock','balance','clock'],
 ['database','chip','radar','chart','branch','magnifier','question','upload','code','target','shield','link'],
 ['globe','book','medical','rocket','clock','lock','school','bulb','chip','tag','wrench','podium'],
 ['medical','magnifier','heart','balance','compass','code','speaker','camera','target','chart','link','graduate'],
] as const;
export const robotCatalog = toolsByGrade.flatMap((row,g)=>row.map((tool,i)=>({
 id:g===0?`bai-${i+1}`:`g${g+1}-bai-${i+1}`, grade:g+1, lesson:i+1, tool,
 hue:(190+g*43+i*29)%360, head:(g+i)%5, body:(g*2+i)%4, expression:(g+i*2)%5,
})));
export function createLessonRobot(station: Pick<LessonStation,'id'>) {
 const spec=robotCatalog.find(r=>r.id===station.id);
 if(!spec) throw new Error(`Missing robot: ${station.id}`);
 const {grade,lesson,head,body,expression,tool}=spec;
 const root=new THREE.Group(); root.name=`robot-${spec.id}`;root.userData.robot={...spec};
 const shell=toyMaterial('#f6f8f4',.3), trim=toyMaterial(new THREE.Color().setHSL(spec.hue/360,.55,.59),.28);
 const dark=toyMaterial('#17334f',.23), joint=toyMaterial('#91aabb',.5), gold=toyMaterial('#ffd16c',.35);
 const glow=new THREE.MeshBasicMaterial({color:'#8af2ff',toneMapped:false});
 const blush=toyMaterial('#ff9dac');
 const ball=new THREE.SphereGeometry(1,12,8);
 const add=(geo:THREE.BufferGeometry,mat:THREE.Material,x:number,y:number,z:number,sx=1,sy=1,sz=1)=>{
  const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);root.add(m);return m;
 };
 const box=(w:number,h:number,d:number,mat:THREE.Material,x:number,y:number,z:number,r=.1)=>add(new RoundedBoxGeometry(w,h,d,2,r),mat,x,y,z);
 const orb=(mat:THREE.Material,x:number,y:number,z:number,xs:number,ys=xs,zs=xs)=>add(ball,mat,x,y,z,xs,ys,zs);
 const ring=(r:number,t:number,mat:THREE.Material,x:number,y:number,z:number)=>add(new THREE.TorusGeometry(r,t,6,20),mat,x,y,z);
 // Four chassis silhouettes: boots, rover, hovering saucer, chunky explorer.
 if(body===1){
  box(1.12,.24,.7,trim,0,.22,0);
  for(const s of [-1,1]) for(const z of [-.23,.23]) add(new THREE.CylinderGeometry(.2,.2,.16,12),dark,s*.49,.2,z).rotation.z=Math.PI/2;
 }else if(body===2){
  add(new THREE.CylinderGeometry(.46,.32,.18,20),trim,0,.25,0);
  ring(.35,.045,glow,0,.12,0).rotation.x=Math.PI/2;
 }else for(const s of [-1,1]){
  box(.38,.25,.62,trim,s*.26,.15,.12);
  orb(joint,s*.25,.4,0,.12,.2,.12);
 }
 if(body===3) orb(shell,0,.9,0,.56,.54,.38);
 else box(body===2?.76:.9,.76,.62,shell,0,.88,0,.2);
 box(.58,.43,.07,trim,0,.9,.33);
 for(let i=0;i<grade;i++) orb(gold,-.17+i*.085,.76,.38,.027);
 orb(joint,0,1.35,0,.16,.12,.16);
 const hw=[1.2,1.04,1.28,1.05,1.18][head], hy=[.82,1.02,.72,.88,.9][head];
 if(head===3) orb(shell,0,1.86,0,.65,.5,.44);
 else box(hw,hy,.76,shell,0,1.85,0,head===4?.3:.2);
 box(hw-.15,hy-.2,.14,dark,0,1.87,.36,.15);
 for(const s of [-1,1]){
  if(expression===1) { const e=ring(.078,.025,glow,s*.22,1.94,.45);e.scale.y=.6; }
  else if(expression===2 && s===1) box(.15,.035,.025,glow,s*.22,1.94,.45,.01);
  else orb(glow,s*.22,1.94,.445,.058,expression===3?.11:.08,.025);
  orb(blush,s*.35,1.75,.44,.065,.025,.012);
  add(new THREE.CylinderGeometry(.16,.16,.12,12),trim,s*(hw/2+.03),1.87,0).rotation.z=Math.PI/2;
  const arm=add(new THREE.CapsuleGeometry(.115,.28,3,8),shell,s*.59,1.03,0);
  arm.rotation.z=s*(.25+lesson%3*.17);
  orb(trim,s*.69,.79,0,.15);
 }
 const smile=add(new THREE.TorusGeometry(.11,.018,6,14,Math.PI),glow,0,1.78,.45);smile.rotation.z=Math.PI;
 // Layered chest emblem, fasteners and rear power pack preserve Tít's toy identity.
 const star=new THREE.Shape();
 for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.055:.12;const px=Math.cos(a)*r,py=Math.sin(a)*r;if(i===0)star.moveTo(px,py);else star.lineTo(px,py);}star.closePath();
 add(new THREE.ExtrudeGeometry(star,{depth:.025,bevelEnabled:false}),gold,0,.99,.38);
 for(const side of [-1,1]){orb(joint,side*.23,1.05,.38,.025,.025,.015);box(.18,.055,.3,dark,side*.26,.08,.16,.02);}
 box(.47,.47,.17,trim,0,.96,-.38);
 for(let j=0;j<3;j++)box(.27,.035,.025,dark,0,.85+j*.1,-.48,.01);
 // Grade-specific crown silhouettes, plus lesson-specific asymmetry.
 if(grade===1){box(.05,.22,.05,joint,.2,2.32,0);orb(gold,.2,2.47,0,.09);}
 if(grade===2) for(const s of [-1,1]){const e=add(new THREE.ConeGeometry(.14,.3,4),trim,s*.42,2.4,0);e.rotation.y=Math.PI/4;}
 if(grade===3){ring(.4,.035,gold,0,2.42,0).rotation.x=Math.PI/2;orb(trim,0,2.42,0,.1);}
 if(grade===4){box(.8,.1,.64,trim,0,2.3,0);orb(shell,0,2.34,0,.33,.2,.3);}
 if(grade===5)for(const s of [-1,1]){const wing=box(.2,.43,.1,trim,s*.69,2.15,-.1);wing.rotation.z=s*-.45;}
 // Purpose-built handheld teaching tools, visibly separated from face.
 const x=.84,y=1.06,z=.4;
 const panel=()=>box(.55,.61,.1,trim,x,y,z);
 const lens=()=>{add(new THREE.CylinderGeometry(.21,.23,.19,20),dark,x,y,z+.1).rotation.x=Math.PI/2;orb(glow,x,y,z+.21,.13,.13,.025);ring(.16,.025,gold,x,y,z+.23);};
 switch(tool){
 case 'camera': box(.62,.44,.22,trim,x,y,z);lens();box(.2,.09,.14,gold,x+.12,y+.26,z);break;
 case 'microphone': box(.07,.55,.07,joint,x,y-.05,z);orb(dark,x,y+.23,z,.17,.23,.15);for(let j=0;j<3;j++)box(.22,.025,.03,glow,x,y+.14+j*.07,z+.14);break;
 case 'headphones': ring(.66,.065,trim,0,1.88,0);for(const s of [-1,1])box(.17,.4,.32,gold,s*.68,1.87,0);lens();break;
 case 'speaker': panel();for(const dy of [-.15,.15]){orb(dark,x,y+dy,z+.07,.16,.16,.03);ring(.1,.024,glow,x,y+dy,z+.11);}break;
 case 'heart': for(const s of [-1,1])orb(blush,x+s*.1,y+.07,z,.17,.18,.07);add(new THREE.ConeGeometry(.25,.31,3),blush,x,y-.14,z).rotation.z=Math.PI;break;
 case 'shield': case 'lock': case 'medical': {const sh=new THREE.Shape();sh.moveTo(-.29,.3);sh.lineTo(.29,.3);sh.lineTo(.26,-.08);sh.quadraticCurveTo(0,-.48,-.26,-.08);sh.closePath();add(new THREE.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false}),trim,x,y,z);if(tool==='medical'){box(.1,.35,.06,shell,x,y,z+.1);box(.32,.1,.06,shell,x,y,z+.1);}else if(tool==='lock'){ring(.1,.035,gold,x,y+.09,z+.11);box(.27,.21,.05,gold,x,y-.08,z+.11);}else{box(.08,.25,.06,gold,x,y,z+.1).rotation.z=-.5;box(.08,.14,.06,gold,x-.09,y-.05,z+.1).rotation.z=.7;}break;}
 case 'book': case 'script':case 'cards':case 'stack':case 'database':case 'tag':case 'upload':{
  for(let i=0;i<(tool==='stack'||tool==='database'?3:2);i++)box(.49,.55,.06,i%2?shell:trim,x+i*.06,y+i*.06,z-i*.08);
  for(let j=0;j<3;j++)box(.29,.03,.02,dark,x+.04,y+.14-j*.1,z+.04);
  if(tool==='book')box(.025,.51,.03,gold,x,y,z+.06);break;}
 case 'magnifier':case 'question': ring(.23,.06,gold,x,y+.15,z);box(.08,.34,.08,trim,x-.17,y-.16,z).rotation.z=-.5;orb(glow,x,y+.15,z,.15,.15,.015);break;
 case 'bulb':orb(gold,x,y+.15,z,.24,.29,.2);box(.24,.14,.22,joint,x,y-.14,z);for(let s=0;s<3;s++)box(.025,.15,.03,gold,x-.32+s*.32,y+.5,z);break;
 case 'gear':case 'wrench':ring(.2,.07,trim,x,y+.18,z);box(.12,.48,.1,gold,x,y-.12,z);for(let i=0;i<6;i++){const a=i*Math.PI/3;box(.1,.1,.12,trim,x+Math.cos(a)*.27,y+.18+Math.sin(a)*.27,z);}break;
 case 'balance':box(.06,.64,.06,gold,x,y,z);box(.7,.06,.06,gold,x,y+.23,z);for(const s of [-1,1]){box(.025,.28,.025,joint,x+s*.29,y+.06,z);add(new THREE.CylinderGeometry(.16,.08,.09,12),trim,x+s*.29,y-.1,z);}break;
 case 'rocket':add(new THREE.CapsuleGeometry(.17,.36,3,12),shell,x,y,z);add(new THREE.ConeGeometry(.17,.24,12),trim,x,y+.4,z);add(new THREE.ConeGeometry(.12,.25,8),gold,x,y-.4,z).rotation.z=Math.PI;orb(glow,x,y+.06,z+.16,.09,.09,.03);break;
 case 'cat':orb(trim,x,y,z,.29,.25,.1);for(const s of [-1,1]){add(new THREE.ConeGeometry(.11,.2,3),trim,x+s*.18,y+.25,z);orb(dark,x+s*.1,y+.04,z+.1,.035);}break;
 case 'graduate':case 'school':case 'podium':box(.55,.38,.18,trim,x,y,z);box(.68,.08,.34,gold,x,y+.23,z);if(tool==='graduate'){box(.1,.3,.04,gold,x+.28,y+.08,z+.2);orb(gold,x+.28,y-.12,z+.2,.07);}else for(const s of [-1,1])box(.09,.2,.03,shell,x+s*.14,y,z+.11);break;
 case 'globe':case 'radar':case 'target':case 'compass':case 'clock':orb(trim,x,y,z,.3,.3,.09);for(const r of [.12,.23])ring(r,.017,gold,x,y,z+.09);box(.025,.22,.025,dark,x,y+.08,z+.12).rotation.z=.7;orb(glow,x,y,z+.12,.05);break;
 case 'chat':panel();box(.39,.4,.04,shell,x,y+.03,z+.08);for(let i=0;i<3;i++)orb(trim,x-.12+i*.12,y+.04,z+.12,.035);box(.12,.13,.05,shell,x-.12,y-.22,z+.08).rotation.z=.5;break;
 case 'shapes':case 'sort':case 'recycle':{
 panel();orb(gold,x-.12,y+.13,z+.12,.09);box(.16,.16,.05,shell,x+.12,y+.13,z+.12);add(new THREE.ConeGeometry(.12,.2,3),glow,x,y-.14,z+.1);break;}
 case 'check':panel();box(.07,.32,.04,gold,x+.07,y,z+.1).rotation.z=-.6;box(.07,.17,.04,gold,x-.08,y-.07,z+.1).rotation.z=.7;break;
 case 'key':ring(.16,.05,gold,x,y+.17,z);box(.07,.4,.07,gold,x,y-.12,z);box(.18,.06,.07,gold,x+.06,y-.28,z);break;
 case 'link':for(const s of [-1,1]){const r=ring(.17,.05,s===1?gold:trim,x+s*.1,y+s*.12,z);r.scale.x=.65;r.rotation.z=-.6;}break;
 default:panel();for(let i=0;i<3;i++){box(.08,.14+i*.1,.03,i%2?gold:glow,x-.16+i*.16,y-.14+i*.05,z+.08);}if(['code','branch','chip'].includes(tool))for(const s of [-1,1])for(let j=0;j<3;j++)box(.12,.035,.04,gold,x+s*.32,y-.18+j*.16,z);break;
 }
 compactToy(root);root.userData.robot={...spec};return root;
}
