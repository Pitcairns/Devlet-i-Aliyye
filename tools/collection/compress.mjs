import fs from 'node:fs'
import {NodeIO} from '@gltf-transform/core'
import {ALL_EXTENSIONS} from '@gltf-transform/extensions'
import {dedup,prune,meshopt,textureCompress,weld} from '@gltf-transform/functions'
import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer'
import sharp from 'sharp'
await Promise.all([MeshoptEncoder.ready,MeshoptDecoder.ready])
const read=f=>JSON.parse(fs.readFileSync(f))
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder})
const cfg=read('web.json'),out=cfg.target,entries=read(out+'/credits.json')
for(const [id,key] of Object.entries(cfg.sections)){
 if(!['iznik','selimiye','asariye','eyup','izmir','galata','cezve','cesme','selanik'].includes(key)) continue
 const doc=await io.read('prep/'+key+'.glb')
 const size=key==='iznik'||key==='selimiye'?2048:key==='selanik'||key==='izmir'?1024:1536
 await doc.transform(dedup(),prune(),weld(),textureCompress({encoder:sharp,targetFormat:'webp',resize:[size,size],quality:85}),meshopt({encoder:MeshoptEncoder,level:'medium',quantizePosition:15,quantizeTexcoord:14}))
 const file=out+'/'+key+'.glb'
 await io.write(file,doc)
 const verify=await io.read(file)
 let triangles=0
 for(const mesh of verify.getRoot().listMeshes())for(const p of mesh.listPrimitives())triangles+=p.getIndices().getCount()/3
 Object.assign(entries[key],{bytes:fs.statSync(file).size,triangles})
 console.log(key,triangles,fs.statSync(file).size)
}
fs.writeFileSync(out+'/credits.json',JSON.stringify(entries,null,2))
fs.writeFileSync(out+'/../credits.js','const objectCredits='+JSON.stringify(entries,null,2))

for(const k of Object.keys(read(out+'/credits.json'))){
 const doc=await io.read(out+'/'+k+'.glb')
 for(const e of doc.getRoot().listExtensionsUsed())if(e.extensionName==='EXT_meshopt_compression'||e.extensionName==='EXT_texture_webp')e.dispose()
 for(const t of doc.getRoot().listTextures()){const img=await sharp(t.getImage()).png().toBuffer();t.setImage(img);t.setMimeType('image/png')}
 await io.write('check/'+k+'.glb',doc)
}
