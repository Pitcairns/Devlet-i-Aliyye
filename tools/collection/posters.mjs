import fs from 'node:fs'
import sharp from 'sharp'
const cfg=JSON.parse(fs.readFileSync('web.json'))
for(const key of Object.values(cfg.sections))await sharp('checkpost/'+key+'.png').webp({quality:90}).toFile(cfg.target+'/'+key+'.webp')
