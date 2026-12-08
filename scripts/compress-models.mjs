import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {dedup,prune,weld,meshopt,textureCompress} from '@gltf-transform/functions';
import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
await MeshoptEncoder.ready;
const source='source-assets/raw-glb';
const groups=process.argv.slice(2).length?process.argv.slice(2):['robots','gates','nature','mascot'];
const report=[];
for(const group of groups){
 let files;try{files=await fs.readdir(path.join(source,group));}catch{continue;}
 await fs.mkdir(`public/models/${group}`,{recursive:true});
 for(const file of files.filter(f=>f.endsWith('.glb'))){
  const src=`${source}/${group}/${file}`,dst=`public/models/${group}/${file}`;
  const doc=await io.read(src);
  await doc.transform(dedup(),weld(),prune(),textureCompress({encoder:sharp,targetFormat:'webp',resize:[256,256]}),meshopt({encoder:MeshoptEncoder,level:'medium'}));
  // Quantization can collapse micro bevels in CC0 foliage. Remove zero-area faces.
  for(const m of doc.getRoot().listMeshes())for(const p of m.listPrimitives()){
   const pos=p.getAttribute('POSITION'),idx=p.getIndices();if(!pos||!idx)continue;const keep=[],a=[0,0,0],b=[0,0,0],c=[0,0,0];
   for(let i=0;i<idx.getCount();i+=3){const ids=[idx.getScalar(i),idx.getScalar(i+1),idx.getScalar(i+2)];pos.getElement(ids[0],a);pos.getElement(ids[1],b);pos.getElement(ids[2],c);const u=b.map((n,j)=>n-a[j]),v=c.map((n,j)=>n-a[j]);if([u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]].some(n=>Math.abs(n)>1e-12))keep.push(...ids);}
   if(keep.length!==idx.getCount()){const clean=doc.createAccessor().setType('SCALAR').setBuffer(idx.getBuffer()).setArray(new (idx.getArray().constructor)(keep));p.setIndices(clean);}
  }
  await doc.transform(prune());
  await io.write(dst,doc);
  let triangles=0;for(const mesh of doc.getRoot().listMeshes())for(const p of mesh.listPrimitives())triangles+=(p.getIndices()?.getCount()??p.getAttribute('POSITION').getCount())/3;
  report.push({path:dst,bytes:(await fs.stat(dst)).size,triangles,meshes:doc.getRoot().listMeshes().length,hasAO:doc.getRoot().listAccessors().some(a=>a.getName()==='AO')});
  console.log(file,report.at(-1).bytes,Math.round(triangles));
 }
}
await fs.writeFile('evidence/asset-3d/model-sizes.json',JSON.stringify(report,null,2));
