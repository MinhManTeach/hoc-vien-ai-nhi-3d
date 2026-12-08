import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {getBounds} from '@gltf-transform/functions';
import {MeshoptDecoder} from 'meshoptimizer';
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const robots=JSON.parse(await fs.readFile('src/data/robotModels.json','utf8'));
assert.equal(robots.length,60);assert.ok(new Set(robots.map(r=>r.body)).size>=8);
const report=[];
for(const group of ['robots','gates','nature','mascot'])for(const name of (await fs.readdir(`public/models/${group}`)).filter(p=>p.endsWith('.glb'))){
 const path=`public/models/${group}/${name}`,data=await fs.readFile(path);assert.equal(data.toString('utf8',0,4),'glTF');
 const doc=await io.read(path);const bounds=getBounds(doc.getRoot().listScenes()[0]);
 assert.ok([...bounds.min,...bounds.max].every(Number.isFinite));
 const height=bounds.max[1]-bounds.min[1];assert.ok(height>.05&&height<12,`${path}: invalid height ${height}`);
 let triangles=0,colorVertices=0,nonDegenerate=0;
 for(const mesh of doc.getRoot().listMeshes())for(const p of mesh.listPrimitives()){
  const pos=p.getAttribute('POSITION'),idx=p.getIndices();assert.ok(pos);assert.ok(idx);assert.equal(p.getMode(),4);assert.ok(p.getAttribute('NORMAL'));
  colorVertices+=p.getAttribute('COLOR_0')?.getCount()??0;
  triangles+=idx.getCount()/3;
  const a=[0,0,0],b=[0,0,0],c=[0,0,0];
  for(let i=0;i<idx.getCount();i+=3){pos.getElement(idx.getScalar(i),a);pos.getElement(idx.getScalar(i+1),b);pos.getElement(idx.getScalar(i+2),c);const u=b.map((n,j)=>n-a[j]),v=c.map((n,j)=>n-a[j]);const cross=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];if(cross.some(n=>Math.abs(n)>1e-12))nonDegenerate++;}
 }
 assert.ok(triangles>10);assert.ok(nonDegenerate/triangles>.9,`${path}: degenerate faces`);assert.ok(colorVertices>0,`${path}: missing baked AO colors`);
 const jsonLength=data.readUInt32LE(12),j=JSON.parse(data.subarray(20,20+jsonLength).toString());assert.ok(j.extensionsRequired.includes('EXT_meshopt_compression'));
 if(group==='robots'){assert.ok(Math.abs(height-2.55)<.02,`${name}: ${height}`);assert.ok(Math.abs(bounds.min[1])<.02);}
 report.push({path,bytes:data.length,triangles,nonDegenerate,colorVertices,height,bounds,sha256:crypto.createHash('sha256').update(data).digest('hex')});
}
assert.equal(report.filter(r=>r.path.includes('/robots/')).length,60);assert.equal(report.filter(r=>r.path.includes('/gates/')).length,3);
assert.equal(new Set(report.filter(r=>r.path.includes('/robots/')).map(r=>r.sha256)).size,60);
const totalBytes=report.reduce((n,r)=>n+r.bytes,0);assert.ok(totalBytes<20_000_000);
const result={models:report.length,robots:60,silhouettes:[...new Set(robots.map(r=>r.body))],totalBytes,report};
await fs.writeFile('evidence/asset-3d/glb-audit.json',JSON.stringify(result,null,2));console.log(JSON.stringify({models:result.models,robots:60,silhouettes:result.silhouettes.length,totalBytes}));
