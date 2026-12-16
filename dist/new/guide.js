// A multinomial text classifier trained locally on title, date, aliases and article terms.
// Return verbatim evidence and a link rather than generating unsupported historical claims.
let historyModel
function createModel(){
 const corpus=[],df=new Map()
 const stop=new Set('ile ve de da bir olan ne oldu zaman hangi nasil kim kimdir nedir neden nerede kac kimin var bana misin anlat hakkinda bilgi ver acikla the was were how what about tell who did when in which of an by on is and for'.split(' '))
 const tokenize=s=>fold(s).replace(/feth\w*|fetih\w*|fethe\w*|conquer\w*|conquest/g,'fetih').replace(/constantinople|konstantinopolis/g,'istanbul').replace(/kuruld\w*|kurdu|kurulus\w*|founding|founded/g,'kurul').replace(/cumhuriyet\w*|republic\w*/g,'republic').replace(/ilan\w*|declar\w*|proclaim\w*/g,'ilan').replace(/\b(\d{4})[a-z]+/g,'$1').split(/[^a-z0-9]+/).filter(w=>w.length>1&&!stop.has(w))
 function add(key,title,answer,url,extra='',date='',meta={}){
 const words=new Map()
 for(const [text,weight] of [[title,7],[date,6],[extra,4],[answer,1]])for(const t of tokenize(text)){
 for(const w of t.length>5?[t,'~'+t.slice(0,5)]:[t]){
 if(!words.has(w))df.set(w,(df.get(w)||0)+1)
 words.set(w,(words.get(w)||0)+weight)
 }}
 corpus.push({...meta,key,title,answer,url,words,date,total:[...words.values()].reduce((s,w)=>s+w,0)})
 }
 const islam='https://islamansiklopedisi.org.tr/',republic='https://ataturkansiklopedisi.gov.tr/'
 events.forEach(e=>add('event'+e.id,e.name,e.text,e.source||dynasty[e.r]?.url||(e.iso?republic:islam+'osmanlilar'),({1453:'istanbul fetih fatih mehmed',1299:'osmanli kurul osman bey ottoman empire',1839:'tanzimat fermani',1923:e.iso==='1923-10-29'?'cumhuriyet ilani republic ilan':''})[e.year]||'',e.date,{event:e.id}))
 dynasty.forEach((s,i)=>add('king'+i,s.name,s.intro,s.url,(patronAliases[i]||'')+(i===0?' ilk padisah first sultan':i===35?' son padisah last sultan':''),s.years))
 people.forEach(([name,life,role,a,b],i)=>add('person'+i,name,a+' '+b,photoCredits[i][1],role,life))
 luminaries.forEach(([name,life,t,e,slug,k,a,b,c,d],masterId)=>add('masters',name,tr(a+' '+b,c+' '+d),islam+slug,tr(t,e),life,{masterId}))
 documentsData.forEach((r,record)=>add('records',EN?r.enTitle:r.title,(EN?r.enInfo:r.info)+' '+(EN?r.enModern:r.modern),r.source,[r.kind,r.enKind,r.original,r.town!=null?towns[r.town][+EN]:''].filter(Boolean).join(' '),String(r.year),{record}))
 galleryItems.forEach(([file,t,en,year,a,b],exhibit)=>add('hall',tr(t,en),tr(a,b),objectCredits[file].url,'3b 3d model muze museum',year,{exhibit}))
 arts.forEach(([t,,p])=>add('culture',t,p,islam+'osmanlilar'))
 living.forEach(x=>add('life',x[EN?2:1],x[EN?4:3]+' '+x[EN?8:7],islam+'osmanlilar',x[EN?6:5]))
 return (input,index)=>{
 if(index!=null)return [corpus[index]]
 const normalized=fold(input)
 const artifact=/\b(belge|fotograf|arsiv|gravur|ferman|photo|archive|document|resmi|tugra)/.test(normalized)
 const biography=/\b(kim|who)/.test(normalized)
 const when=/ne zaman|when|hangi yil|kac yil/.test(normalized)
 const object=/\b(3b|3d|model|muze|museum)/.test(normalized)
 // Image type is an intent, not the subject. Require the named city in a view search.
 const views=/\b(foto|gravur|photo|engraving|gorunum|manzara|city view)/.test(normalized)
 const cities=[...towns.map(t=>t.slice(0,2)),['İstanbul','Istanbul']]
 const places=views?cities.map((names,i)=>names.some(n=>new RegExp('(?:^| )'+fold(n)+'(?:$|[^a-z])').test(normalized))?i:-1).filter(i=>i>=0):[]
 if(places.length)return places.map(i=>corpus.find(d=>d.record===(cityPlates[i]??cityPlates.at(-1)+1))).filter(Boolean)
 const terms=tokenize(input)
 const q=terms.flatMap(t=>t.length>5?[t,'~'+t.slice(0,5)]:[t]).filter(t=>df.has(t))
 if(!q.length)return []
 const subjects=terms.filter(t=>t.length>=4&&!/^(yasi|yili|yilin|yapt|yapi|yasa|hakk|kurd|anla|acik|veri|nedi|foto|belge|olar|olmu|oldu|gost|edil|kisi|nered|kimd|hang|daha|goru|what|that|does|from|show|tell)/.test(t))
 const known=subjects.filter(t=>df.has(t)||(t.length>5&&df.has('~'+t.slice(0,5))))
 if(subjects.length&&(!known.length||(known.length<subjects.length&&known.every(t=>t.length<=4||df.get(t)>14))))return []
 const evidence=corpus.map(d=>{
 let score=0,matched=0
 for(const t of new Set(q)){
 const count=d.words.get(t)||0
 const w=(t.startsWith('~')?.42:1)*Math.log(1+corpus.length/df.get(t))
 score+=w*Math.log((count+.08)/(.08*(1+d.total/(df.size*.08))))
 if(count)matched+=w
 }
 if(!matched)return {...d,score:0}
 const boost=(artifact&&d.record!=null?10:0)+(object&&d.exhibit!=null?13:0)
  +(when&&d.event!=null?5:0)+(biography&&/^(king|person|masters)/.test(d.key)?6:0)
 return {...d,score:score+matched+boost}
 }).filter(d=>d.score>3).sort((a,b)=>b.score-a.score)
 return evidence.filter(r=>r.score>=evidence[0].score*.4).slice(0,3)
 }
}
// Device voices belong to the browser. The documentary uses independent, pre-recorded tracks.
function readingVoice(box,initial,onChange){
 const synth=window.speechSynthesis
 if(!synth){box.hidden=true;return {set(){},apply(){},dispose(){}}}
 let lang=initial.slice(0,2),options=[]
 box.innerHTML=`<select class="device-reader no-trans" aria-label="${tr('Cihazdaki sesler','Device voices')}"></select>
 <select aria-label="${tr('Okuma hızı','Reading speed')}">${[.8,1,1.15,1.3,1.5].map(r=>`<option value="${r}">${r}×</option>`).join('')}</select>`
 const [voices,rate]=box.querySelectorAll('select')
 rate.value='1'
 function load(){
  options=(synth.getVoices?.()||[]).filter(v=>v.lang.toLowerCase().startsWith(lang))
  voices.replaceChildren(new Option(tr('Cihazın sesi','Device voice')+' · '+lang.toUpperCase(),''))
  options.forEach(v=>voices.add(new Option(v.name,v.voiceURI)))
  voices.disabled=options.length===0
  try{
   const saved=localStorage.getItem('reader.'+lang)
   if(options.some(v=>v.voiceURI===saved))voices.value=saved
   const speed=localStorage.getItem('reader.speed')
   if([...rate.options].some(o=>o.value===speed))rate.value=speed
  }catch{}
 }
 voices.onchange=rate.onchange=()=>{
  try{localStorage.setItem('reader.'+lang,voices.value);localStorage.setItem('reader.speed',rate.value)}catch{}
  onChange()
 }
 load();synth.addEventListener?.('voiceschanged',load)
 return {
  set(code){lang=code.slice(0,2);load()},
  apply(msg){msg.rate=Number(rate.value);const v=options.find(v=>v.voiceURI===voices.value);if(v){msg.voice=v;msg.lang=v.lang}},
  dispose(){synth.removeEventListener?.('voiceschanged',load)}
 }
}
function guidePage(h){
 historyModel??=createModel()
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
 const suggest=tr(['İstanbul ne zaman fethedildi?','Mimar Sinan kimdir?','Cumhuriyet ne zaman ilan edildi?','Hatay sorunu'],['When was Istanbul conquered?','Who was Mimar Sinan?','When was the Republic declared?','Hatay'])
 h.innerHTML=`<div class="historian"><div class="kicker">${tr('Kaynaklı yanıtlar','Answers with sources')}</div><h3>${tr('Tarihe bir soru sor','Ask about history')}</h3>
 <p>${tr('Rehber, sorunuzu bu cihazda tarar ve koleksiyondan ilgili metinleri getirir. Bir olaydan sonra “Sonra ne oldu?” diye sorabilirsiniz.','The guide matches your question to passages in the collection on this device. After an event, try asking “What happened next?”')}</p>
 <form><input type="search" aria-label="${tr('Sorunuz','Your question')}" required maxlength="250" placeholder="${suggest[0]}"><button class="gold">${tr('Sor','Ask')} →</button></form>
 <div class="prompts"><button id="speakQuestion" type="button" ${Speech?'':'disabled'}>${Speech?tr('◉ Sesle sor','◉ Voice input'):tr('Bu tarayıcıda sesli giriş yok','Voice input unavailable')}</button>${suggest.map(s=>`<button data-q>${s}</button>`).join('')}</div>
 <div class="research-controls"></div><div class="questions"></div><div id="reply" aria-live="polite"></div></div>`
 const input=h.querySelector('input'),reply=$('#reply'),mic=$('#speakQuestion'),trail=$('.questions')
 let listener,closed=false,msg
 const language=EN?'en-GB':'tr-TR',history=[]
 const listen=tr('▷ Dinle','▷ Listen')
 function stop(){
  if(!msg)return
  msg.onend=msg.onerror=null;msg=null;window.speechSynthesis.cancel()
  if($('#say'))$('#say').textContent=listen
 }
 const voice=readingVoice($('.research-controls'),language,stop)
 function go(hit){
  if(hit.record!=null)return visitRecord(hit.record)
  openPage(hit.key)
  if(hit.masterId!=null)$(`[data-bio="${hit.masterId}"]`)?.click()
  if(hit.exhibit!=null){
   const menu=$('.walk-info select');menu.value=hit.exhibit;menu.onchange()
  }
 }
 function render(hits){
  stop()
  const [d,...rest]=hits
  if(!d){reply.textContent=tr('Bu soruya uygun bir kayıt bulamadım. Bir kişi, yer ya da yıl ekleyin.','No matching entry. Add a person, place or year.');return}
  const doc=documentsData[d.record],event=d.event!=null?events[d.event]:null
  const label=doc?tr('Arşiv kaydı','Archive entry'):d.exhibit!=null?tr('3B model','3D model'):tr('Kaydı aç','View entry')
  const excerpt=doc?.original||''
  const reference=event?({'1919-05-19':7,'1921-03-12':5,'1919-05-15':cityPlates[7]})[event.iso]??(event.year===1839?9:event.year===1876&&event.r===33?3:null):null
  const companion=documentsData[reference]
  const related=event?[event.id-1,event.id+1].filter(i=>events[i]):[]
  reply.innerHTML=`<div class="kicker">${d.date||tr('Koleksiyondan','From the collection')}</div>
  ${doc?`<button id="inspect"><img src="${doc.img}" alt="${safeText(d.title)}"></button>`:''}
  <h3>${safeText(d.title)}</h3><p>${safeText(d.answer)}</p>
  ${excerpt?`<blockquote lang="tr" class="no-trans">${safeText(excerpt)}</blockquote>`:''}
  <div class="answer-tools">${window.speechSynthesis?`<button id="say">${listen}</button>`:''}<button id="hit">${label} →</button>
  <a href="${safeText(d.url)}" target="_blank" rel="noopener">${doc?tr('Görsel kaynağı','Image source'):d.exhibit!=null?tr('Model kaynağı','Model source'):tr('İlgili kaynak','Related reading')} ↗</a>
  ${doc?.textSource?`<a href="${doc.textSource}" target="_blank" rel="noopener">${tr('Metin kaynağı','Text source')} ↗</a>`:''}</div>
  ${companion?`<button class="row companion">${tr('Arşiv','Archive')} · ${companion[EN?'enTitle':'title']}<span>${companion.year} →</span></button>`:''}
  ${related.length?`<div class="prompts">${related.map(j=>`<button data-near="${j}">${j<event.id?tr('‹ Önceki olay','‹ Earlier event'):tr('Sonraki olay ›','Next event ›')} · ${events[j].year}</button>`).join('')}</div>`:''}
  ${rest.length?'<h4>'+tr('İlgili kayıtlar','Related entries')+'</h4>'+rest.map((r,j)=>`<button class="row" data-related="${j}">${safeText(r.title)}<span>${r.date||'→'}</span></button>`).join(''):''}`
  $('#hit').onclick=()=>go(d)
  if(companion)$('.companion').onclick=()=>visitRecord(reference)
  if(doc)$('#inspect').onclick=()=>visitRecord(d.record)
  reply.querySelectorAll('[data-related]').forEach(b=>b.onclick=()=>{
   const r=rest[+b.dataset.related];post(r.title,[r,d])
  })
  reply.querySelectorAll('[data-near]').forEach(b=>b.onclick=()=>jump(+b.dataset.near))
  const say=$('#say')
  if(say)say.onclick=()=>{
   if(msg){stop();return}
   msg=new SpeechSynthesisUtterance([d.title,d.date,d.answer].filter(Boolean).join('. '));msg.lang=language;voice.apply(msg)
   say.textContent=tr('Durdur','Stop')
   msg.onend=()=>{msg=null;say.textContent=listen}
   msg.onerror=()=>{msg=null;say.textContent=tr('Ses kullanılamıyor','Speech unavailable')}
   window.speechSynthesis.speak(msg)
  }
 }
 function post(question,hits){
  if(!hits.length){render(hits);return}
  history.unshift({question,hits});if(history.length>8)history.pop()
  trail.replaceChildren()
  history.forEach(({question,hits},i)=>{
   const b=document.createElement('button');b.textContent=question;b.setAttribute('aria-pressed',!i)
   b.onclick=()=>{history.splice(i,1);post(question,hits)};trail.append(b)
  })
  const clear=document.createElement('button')
  clear.textContent=tr('Temizle','Clear history')
  clear.onclick=()=>{stop();history.length=0;trail.replaceChildren();reply.replaceChildren();input.value='';input.focus()}
  trail.append(clear)
  input.value='';render(hits)
  h.scrollTop=Math.max(0,trail.getBoundingClientRect().top-h.getBoundingClientRect().top+h.scrollTop-80)
 }
 function jump(n){
  if(!events[n]){stop();reply.textContent=tr('Tarih şeridinin sınırına geldiniz.','You reached the end of the timeline.');return}
  post(events[n].name,historyModel('',n))
 }
 function answer(){
  const q=input.value.trim(),last=history[0]?.hits[0],text=fold(q)
  if(last?.event!=null&&/^(peki |ve |and )?(sonra|once|daha sonra|bundan sonra|daha once|what happened (next|before)|next|previous)\b/.test(text)){
   jump(last.event+(/once|before|previous/.test(text)?-1:1));return
  }
  post(q,historyModel(q))
 }
 h.querySelector('form').onsubmit=e=>{e.preventDefault();answer()}
 h.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{input.value=b.textContent;answer()})
 mic.onclick=()=>{
 if(!Speech||listener)return
 try{
 stop();listener=new Speech();listener.lang=language
 listener.onresult=e=>{if(!closed){input.value=e.results[0][0].transcript;answer()}}
 listener.onend=()=>{listener=null;mic.textContent=tr('◉ Sesle sor','◉ Voice input')}
 listener.onerror=()=>{if(!closed)reply.textContent=tr('Ses alınamadı. Mikrofon iznini kontrol edin.','Check microphone access.')}
 listener.start();mic.textContent=tr('Dinliyorum…','Listening…')
 }catch{listener=null;reply.textContent=tr('Mikrofon açılamadı.','Microphone unavailable.')}
 }
 return ()=>{closed=true;listener?.abort();stop();voice.dispose()}
}
