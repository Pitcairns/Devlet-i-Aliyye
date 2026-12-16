import {createHash} from 'node:crypto'
import {mkdirSync,cpSync,readdirSync,readFileSync,writeFileSync} from 'node:fs'
const bundle='dist/museum.js'
writeFileSync(bundle,readFileSync(bundle,'utf8').replace(/[ \t]+$/gm,''))
mkdirSync('dist/server' ,{recursive:true})
mkdirSync('dist/client',{recursive:true})
for (const n of readdirSync('dist'))if(!['server','client'].includes(n))cpSync('dist/'+n,'dist/client/'+n,{recursive:true})
cpSync('src/server.mjs','dist/server/index.js')

// Keep the Atatürk content, UI and player on the same release. A cached
// pre-player index may still request ata/exhibit.js by its original name.
const client='dist/client/'
const files=['sources','refs','topics','reader','exhibit'].map(n=>'ata/'+n+'.js')
const collection=';(() => {\n'+files.map(f=>readFileSync(client+f,'utf8')).join('\n;\n')+'\nwindow.ataturkRoom=ataturkRoom\n})();\n'
const tags=files.map(f=>'<script src="'+f+'"></script>').join('')
const html=readFileSync(client+'index.html','utf8')
if(!html.includes(tags))throw Error('Atatürk script list changed')
const revision=createHash('sha256').update(collection).update(readFileSync(client+'new/paths.js')).digest('hex').slice(0,12)
writeFileSync(client+'ata/exhibit.js',collection)
writeFileSync(client+'ata/collection-'+revision+'.js',collection)
writeFileSync(client+'index.html',html.replace(tags,'<script src="ata/collection-'+revision+'.js"></script>')
 .replace('src="new/paths.js"','src="new/paths.js?v='+revision+'"'))
