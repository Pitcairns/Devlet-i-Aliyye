const respond=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store'}})
function clean(payload) {
 const filter=s=>typeof s==='string' && /^[a-zA-Z0-9]{1,34}$/.test(s)
 const keys=xs=>Array.isArray(xs)?[...new Set(xs.filter(filter))].slice(0,600):[]
 const name=String(payload?.name||'').trim().normalize('NFC')
 const scores=[0,1,2].map(i=>Math.max(0,Math.min(6,Math.floor((Number(payload?.scores?.[i])||0)/10)))*10)
 const state={medals:keys(payload?.medals),last:filter(payload?.last)?payload.last:'',seen:keys(payload?.seen),stars:keys(payload?.stars),scores}
 return {state,points:scores.reduce((a,b)=>a+b),name,share:payload?.share===true}
}
export default {
 async fetch(request,env){
  const u=new URL(request.url)
  if(!u.pathname.startsWith('/api/')) return env.ASSETS.fetch(request)
  const id=request.headers.get('oai-authenticated-user-id')
  if(!id)return respond({error:'signin'},401)
  const db=env.DB
  if(!db)return respond({error:'storage'},503)
  if(u.pathname==='/api/match')return match(request,u,db,id)
  if(request.method==='GET'&&u.pathname==='/api/rank'){
   const {results}=await db.prepare('select nickname,points from visitors where ranking=1 order by points desc,modified asc limit 20').all()
   return respond(results)
  }
  if(u.pathname!=='/api/profile')return respond({},404)
  if(request.method==='GET'){
   const row=await db.prepare('select nickname,ranking,progress from visitors where uid=?').bind(id).first()
   return respond(row?{...JSON.parse(row.progress),name:row.nickname,share:!!row.ranking}:null)
  }
  if(request.method!=='PUT')return respond({},405)
  if(!request.headers.get('Content-Type')?.startsWith('application/json')||request.headers.get('sec-fetch-site')==='cross-site')return respond({},403)
  const raw=await request.text()
  if(raw.length>64000)return respond({},413)
  let record
  try{record=clean(JSON.parse(raw))}catch{return respond({},400)}
  const {name,state,points,share}=record
  if(!/^[\p{L}\p{M}0-9 ._-]{2,28}$/u.test(name))return respond({},422)
  await db.prepare('insert into visitors(uid,nickname,progress,ranking,points,modified) values(?,?,?,?,?,?) on conflict(uid) do update set nickname=excluded.nickname,progress=excluded.progress,ranking=excluded.ranking,points=excluded.points,modified=excluded.modified')
   .bind(id,name,JSON.stringify(state),Number(share),points,Date.now()).run()
  return respond({ok:true})
 }
}

// A match holds two immutable submissions. Dates stay on the server until both are in.
const quizDates=[
 [1326,'Bursa’nın Osmanlı yönetimine girmesi','Bursa came under Ottoman rule'],
 [1402,'Ankara Savaşı','Battle of Ankara'],[1413,'Fetret Devri’nin sonu','End of the Interregnum'],
 [1453,'İstanbul’un fethi','Conquest of Constantinople'],[1517,'Mısır’ın Osmanlı yönetimine girmesi','Egypt came under Ottoman rule'],
 [1557,'Süleymaniye Camii’nin açılışı','Opening of the Süleymaniye Mosque'],
 [1699,'Karlofça Antlaşması','Treaty of Karlowitz'],[1727,'İbrahim Müteferrika’ya matbaa izni','Printing permit for İbrahim Müteferrika'],
 [1839,'Tanzimat Fermanı','Edict of Gülhane'],[1876,'İlk Osmanlı anayasasının ilanı','First Ottoman constitution'],
 [1908,'II. Meşrutiyet','Second Constitutional Era began'],[1920,'Ankara’da Büyük Millet Meclisinin açılışı','Opening of the Grand National Assembly in Ankara'],
 [1923,'Cumhuriyetin ilanı','Proclamation of the Republic']
]
function mix(items){
 const a=items.slice()
 for(let n=a.length-1;n>0;n--){
  const k=crypto.getRandomValues(new Uint32Array(1))[0]%(n+1)
  ;[a[k],a[n]]=[a[n],a[k]]
 }
 return a
}
function rounds(){
 return mix(quizDates).slice(0,6).map(([year,tr,en])=>{
  const choices=mix([year,...mix(quizDates.filter(([y])=>y!==year)).slice(0,3).map(([y])=>y)])
  return {q:[tr,en],choices,key:choices.indexOf(year)}
 })
}
async function match(request,url,db,id){
 const read=request.method==='GET'
 let body={code:url.searchParams.get('code')}
 if(!read){
  if(request.method!=='POST')return respond({},405)
  if(request.headers.get('sec-fetch-site')==='cross-site'||!request.headers.get('content-type')?.startsWith('application/json'))return respond({},403)
  const raw=await request.text()
  if(raw.length>1024)return respond({},413)
  try{body=JSON.parse(raw)}catch{return respond({},400)}
  if(!['create','join','submit'].includes(body?.action))return respond({},400)
 }
 const now=Date.now(),{action,answers}=body
 let code=body.code
 if(action==='create'){
  code=crypto.randomUUID().slice(0,8).toUpperCase()+crypto.randomUUID().slice(0,4).toUpperCase()
  await db.batch([db.prepare('DELETE FROM matches WHERE expires<=?').bind(now),
   db.prepare('INSERT INTO matches(code,host,rounds,expires) VALUES(?,?,?,?)').bind(code,id,JSON.stringify(rounds()),now+86400000)])
 }
 if(typeof code!=='string'||!/^[A-F0-9]{12}$/.test(code))return respond({},400)
 if(action==='join')await db.prepare('UPDATE matches SET guest=? WHERE code=? AND guest IS NULL AND host<>? AND expires>?').bind(id,code,id,now).run()
 const lookup=()=>db.prepare('SELECT * FROM matches WHERE code=? AND (host=? OR guest=?) AND expires>?').bind(code,id,id,now).first()
 let r=await lookup()
 if(!r)return respond({},404)
 const host=id===r.host,field=host?'first':'second',list=JSON.parse(r.rounds)
 if(action==='submit'){
  if(!Array.isArray(answers)||answers.length!==list.length||!answers.every(n=>Number.isInteger(n)&&n>=0&&n<4))return respond({},400)
  const score=list.filter((v,i)=>v.key===answers[i]).length
  if(r[field]===-1){
   await db.prepare('UPDATE matches SET '+field+'=? WHERE code=? AND '+field+'=-1 AND '+(host?'host':'guest')+'=? AND expires>?').bind(score,code,id,now).run()
   r=await lookup()
   if(!r)return respond({},404)
  }
 }
 const done=r.first>=0&&r.second>=0
 return respond({code,host,joined:!!r.guest,expires:r.expires,submitted:r[field]>=0,done,
  questions:list.map(({q,choices,key})=>done?{q,choices,key}:{q,choices}),
  ...(done?{mine:r[field],other:host?r.second:r.first}:{})})
}
