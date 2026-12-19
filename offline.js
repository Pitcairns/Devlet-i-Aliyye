// Optional, project-scoped reading pack. Never cache requests outside this allowlist.
const name='devlet-i-aliyye-reading-v4'
const root=self.registration.scope
const pack=["", "index.html", "dist/app.js?v=fix3", "dist/ata/0-2.webp", "dist/ata/exhibit.css", "dist/ata/exhibit.js", "dist/ata/reader.js", "dist/ata/refs.js", "dist/ata/sources.js", "dist/ata/topics.js", "dist/bio0.webp", "dist/bio1.webp", "dist/city/city.css", "dist/city/city.js", "dist/cormorant-garamond-latin-500-italic.woff2", "dist/cormorant-garamond-latin-500-normal.woff2", "dist/cormorant-garamond-latin-ext-500-italic.woff2", "dist/cormorant-garamond-latin-ext-500-normal.woff2", "dist/divan/ar.json", "dist/divan/credits.js", "dist/divan/cues.js", "dist/divan/de.json", "dist/divan/es.json", "dist/divan/explore-locale.js?v=fix3", "dist/divan/fr.json", "dist/divan/gazette.js", "dist/divan/ja.json", "dist/divan/lang.js?v=languages2", "dist/divan/models/foyer.webp", "dist/divan/musicroom.js", "dist/divan/pages.js", "dist/divan/prices.js", "dist/divan/rooms.css", "dist/divan/rooms.js", "dist/documents/collection.js", "dist/documents/data.js", "dist/edition.css", "dist/edition/app.webmanifest", "dist/edition/collection.css?v=contrast1", "dist/edition/credits.js", "dist/edition/icon-192.png", "dist/edition/icon-512.png", "dist/edition/mark.svg", "dist/edition/studio.css?v=j1", "dist/edition/studio.js?v=c3", "dist/features.css", "dist/features.js?v=c3", "dist/games.css?v=languages2", "dist/games.js?v=fix3", "dist/hanedan.js", "dist/history.js?v=fix3", "dist/horizons/collections.js", "dist/horizons/family.js", "dist/horizons/globe.css", "dist/horizons/horizon.css", "dist/horizons/istanbul.css", "dist/horizons/lives/data.js", "dist/horizons/private.js", "dist/horizons/street.webp", "dist/horizons/study.js", "dist/house0.webp", "dist/house1.webp", "dist/house2.webp", "dist/house3.webp", "dist/index.html", "dist/inside/archive.js", "dist/inside/daily.js", "dist/inside/galata.webp", "dist/inside/read.css", "dist/inside/sources.js", "dist/language.js", "dist/manrope-latin-400-normal.woff2", "dist/manrope-latin-600-normal.woff2", "dist/manrope-latin-ext-400-normal.woff2", "dist/manrope-latin-ext-600-normal.woff2", "dist/maps/map.css", "dist/maps/map.js", "dist/masters.js", "dist/meclis.webp", "dist/museum.js?v=c3", "dist/national.js", "dist/new/bursa.webp", "dist/new/chronicles.js", "dist/new/council.js", "dist/new/discover.css?v=languages2", "dist/new/discover.js?v=j1", "dist/new/exhibits.js", "dist/new/guide.js", "dist/new/ink.webp", "dist/new/monuments.css", "dist/new/music.css", "dist/new/music.js", "dist/new/palace.css", "dist/new/paths.css", "dist/new/paths.js?v=j1", "dist/new/reading.js", "dist/new/room.webp", "dist/new/script.css", "dist/new/script.js?v=j1", "dist/payitaht.webp", "dist/phone.webp", "dist/quiz.js?v=fix3", "dist/reel.js", "dist/reel3.webp", "dist/rider.webp", "dist/salon.webp", "dist/sea.webp", "dist/style.css", "dist/tile.webp", "dist/translations.js", "dist/tugra.svg", "dist/worlds/pairs.js"]
const files=new Set(pack.map(path=>new URL(path,root).href))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name)
 for(let i=0;i<pack.length;i+=6)await cache.addAll(pack.slice(i,i+6).map(path=>new URL(path,root).href))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const old of await caches.keys())if(old.startsWith('devlet-i-aliyye-reading-')&&old!==name)await caches.delete(old)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==location.origin||!req.url.startsWith(root))return
 if(req.mode==='navigate')u.search=''
 if(!files.has(u.href))return
 event.respondWith(fetch(req).catch(async()=>await (await caches.open(name)).match(u.href)||Response.error()))
})
