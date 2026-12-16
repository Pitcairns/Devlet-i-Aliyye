// The family album never leaves this browser. Images are resampled locally.
const familyShelf='divan-family-1'
function albumPDF(pages){
 const encoder=new TextEncoder(),chunks=[],positions=[0]
 let bytes=0
 function emit(s){const c=typeof s==='string'?encoder.encode(s):s;chunks.push(c);bytes+=c.length}
 function obj(i,s){positions[i]=bytes;emit(i+' 0 obj\n'+s)}
 function end(){emit('\nendobj\n')}
 emit('%PDF-1.4\n')
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');end()
 obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids [ '+pages.map((_,i)=>3*i+3+' 0 R').join(' ')+' ] >>');end()
 pages.forEach((url,i)=>{
 const id=3+i*3,raw=Uint8Array.from(atob(url.split(',')[1]),x=>x.charCodeAt(0)),draw='q 595 0 0 842 0 0 cm /Leaf Do Q'
 obj(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Leaf '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>');end()
 obj(id+1,'<< /Type /XObject /Subtype /Image /ColorSpace /DeviceRGB /Width 1190 /Height 1684 /BitsPerComponent 8 /Filter /DCTDecode /Length '+raw.length+' >>\nstream\n')
 emit(raw);emit('\nendstream');end()
 obj(id+2,'<< /Length '+draw.length+' >>\nstream\n'+draw+'\nendstream');end()
 })
 const start=bytes;emit('xref\n0 '+positions.length+'\n0000000000 65535 f \n')
 positions.slice(1).forEach(n=>emit(String(n).padStart(10,'0')+' 00000 n \n'))
 emit('trailer\n<< /Size '+positions.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF')
 return new Blob(chunks,{type:'application/pdf'})
}
async function familyPrint(items,parents){
 const pages=[]
 for(let i=0;i<items.length;i+=4){
 const c=document.createElement('canvas');c.width=1190;c.height=1684
 const g=c.getContext('2d')
 g.fillStyle='#faf3e4';g.fillRect(0,0,c.width,c.height)
 g.strokeStyle='#b48a51';g.lineWidth=2;g.strokeRect(45,45,1100,1594)
 g.fillStyle='#1d3e48';g.font='62px Georgia';g.fillText(tr('Aile tarihimiz','Our family history'),88,157)
 g.font='24px Georgia';g.fillStyle='#806039';g.fillText('DEVLET-İ ALİYYE     /     '+String(1+i/4).padStart(2,'0'),88,1610)
 for(let [j,m] of items.slice(i,i+4).entries()){
 const y=223+338*j;g.strokeRect(90,y,1010,0)
 if(m.img){const img=new Image();img.src=m.img;try{await img.decode();g.drawImage(img,90,y+36,164,164)}catch{}}
 g.fillStyle='#15373d';g.font='42px Georgia';g.fillText(m.name,290,y+68,784)
 g.fillStyle='#77522b';g.font='24px sans-serif'
 g.fillText([m.year,parents(m)].filter(Boolean).join('     ·     '),290,y+112,790)
 g.fillText(m.stops.map(x=>x[0]).join(' → '),290,y+155,780)
 g.fillStyle='#212421';g.font='23px sans-serif'
 const lines=[]
 let words=m.notes.replace(/\s+/g,' ').trim()
 while(words&&lines.length<4){
  const limit=lines.length===3?words.length:Math.min(words.length,57)
  const boundary=words.lastIndexOf(' ',limit)
  const end=limit===words.length?limit:boundary>33?boundary:limit
  lines.push(words.slice(0,end));words=words.slice(end).trim()
 }
 lines.forEach((l,n)=>g.fillText(l,290,y+194+n*30,790))
 }
 pages.push(c.toDataURL('image/jpeg',.92))
 }
 const a=document.createElement('a');a.download='aile-tarihi.pdf';a.href=URL.createObjectURL(albumPDF(pages))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
function myFamily(h){
 let items=[],current='',stops=[],img='',region=true,dirty=false
 const get=id=>items.find(m=>m.id===id)
 const parents=m=>m.parent.map(id=>get(id)?.name).filter(Boolean).join(' & ')
 const esc=s=>safeText(s||'')
 try{items=JSON.parse(localStorage.getItem(familyShelf)||'[]')}catch{}
 function persist(){
 try{localStorage.setItem(familyShelf,JSON.stringify(items));dirty=false}catch{dirty=true}
 }
 const imageTag=m=>m.img?.startsWith('data:image/jpeg;base64,')?`<img src="${esc(m.img)}" alt="">`:`<span>${esc(m.name[0])}</span>`
 function edit(id=''){
 current=id
 const m=get(id)||{name:'',year:'',parent:[],notes:'',img:'',stops:[]}
 stops=[...m.stops];img=m.img
 const descends=a=>a.id===id||a.parent.some(k=>get(k)&&descends(get(k)))
 const options=i=>items.filter(a=>!descends(a)).map(a=>`<option value="${esc(a.id)}" ${m.parent[i]===a.id?'selected':''}>${esc(a.name)}</option>`).join('')
 function depth(a){return 1+Math.max(0,...a.parent.map(get).filter(Boolean).map(depth))}
 const groups=[...new Set(items.map(depth))].sort((a,b)=>a-b)
 h.innerHTML=`<div class="album-layout"><div><div class="shelf"><button class="gold" id="newRelative">＋ ${tr('Kişi ekle','Add person')}</button><button id="pdfAlbum" ${items.length?'':'disabled'}>PDF ↓</button></div>
 <small>${tr('Fotoğraflar ve aile bilgileri yalnızca bu tarayıcıda saklanır.','Photos and family records stay in this browser.')}</small>
 ${dirty?`<p role="alert">${tr('Depolama dolu. Kaybolmaması için PDF indirin.','Storage full. Download your PDF before leaving.')}</p>`:''}
 ${groups.length?groups.map(n=>`<h4>${n}. ${tr('kuşak','generation')}</h4><div class="kin-list">${items.filter(a=>depth(a)===n).map(a=>`<button data-kin="${esc(a.id)}" aria-pressed="${current===a.id}">${imageTag(a)}<span>${esc(a.name)}<small>${esc(a.year)} ${parents(a)?' ↑ '+esc(parents(a)):''}</small></span></button>`).join('')}</div>`).join(''):`<h3>${tr('İlk yaprağı yazın','Start your album')}</h3><p>${tr('Önce ailenizden birini ekleyin. Ardından anne ve babaları kaydedip kişiler arasında bağ kurun.','Add your first relative, then connect parents and children. Select a person to edit their entry.')}</p>`}
 </div><form id="albumForm"><div class="shelf"><label>${tr('Ad ve soyad','Full name')}<input name="fullname" required maxlength="45" value="${esc(m.name)}"></label><label>${tr('Yaşam yılları','Dates')}<input name="years" maxlength="24" value="${esc(m.year)}"></label></div>
 <div class="shelf">${[0,1].map(n=>`<label>${tr('Ebeveyn','Parent')} ${n+1}<select><option value="">—</option>${options(n)}</select></label>`).join('')}</div>
 <label>${tr('Fotoğraf','Photo')}<input id="kinPhoto" type="file" accept="image/png,image/jpeg,image/webp"></label>
 <div id="smallPhoto"></div>
 <label>${tr('Anı veya kısa hayat hikâyesi','Memory or short biography')}<textarea maxlength="220" rows="3">${esc(m.notes)}</textarea></label>
 <h4>${tr('Göç yolu','Migration route')}</h4><small>${tr('Durak adını yazıp haritada yerine dokunun.','Type a place name and tap its position on the map.')}</small>
 <input id="stopName" maxlength="28" placeholder="${tr('Örn. Selanik','e.g. Thessaloniki')}" aria-label="${tr('Durak','Place')}">
 <svg class="route-map" xmlns="http://www.w3.org/2000/svg" aria-label="${tr('Göç haritası','Migration map')}"></svg>
 <div class="route-tools"><button type="button" id="wideMap"></button><button type="button" id="undoStop">${tr('Son durağı sil','Undo stop')}</button></div>
 <p id="stops"></p><small role="status" id="kinStatus"></small><button class="gold" type="submit">${tr('Kaydet','Save')}</button>
 ${id?`<button id="forget" type="button">${tr('Kişiyi sil','Remove person')}</button>`:''}</form></div>`
 const form=$('#albumForm'),status=$('#kinStatus'),map=$('.route-map')
 function photo(){
 $('#smallPhoto').innerHTML=img?imageTag({img})+'<button type="button">'+tr('Fotoğrafı çıkar','Remove photo')+'</button>':''
 if(img)$('#smallPhoto button').onclick=()=>{img='';$('#kinPhoto').value='';photo()}
 }
 photo()
 $('#kinPhoto').onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 const b=form.querySelector('button[type=submit]');b.disabled=true
 try{
 const source=await createImageBitmap(file),size=Math.min(source.width,source.height)
 const c=document.createElement('canvas');c.width=c.height=288
 c.getContext('2d').drawImage(source,(source.width-size)/2,(source.height-size)/2,size,size,0,0,288,288)
 img=c.toDataURL('image/jpeg',.8);source.close();if(form.isConnected)photo()
 }catch{status.textContent=tr('Fotoğraf okunamadı.','Cannot read the photo.')}finally{b.disabled=false}
 }
 function plot(){
 const frame=region?'732 117 268 134':'0 0 1440 720',k=region?1:5
 $('#wideMap').textContent=region?tr('Dünya','World'):tr('Yakınlaş','Zoom in')
 map.setAttribute('viewBox',frame)
 map.innerHTML=`<image width="1440" height="720" href="horizons/coast.svg"/><polyline fill="none" stroke="#ffe199" stroke-width="${1.15*k}" points="${stops.map(a=>a.slice(1).join(',')).join(' ')}"/>${stops.map(([,x,y],j)=>`<circle cx="${x}" cy="${y}" r="${4.4*k}" fill="#f3c879"/><text x="${x}" y="${y+1.9*k}" font-size="${6*k}" stroke="none" fill="#14100d" text-anchor="middle">${j+1}</text>`).join('')}`
 $('#stops').textContent=stops.map(a=>a[0]).join(' → ')
 }
 plot()
 $('#wideMap').onclick=()=>{region=!region;plot()};$('#undoStop').onclick=()=>{stops.pop();plot()}
 map.onclick=e=>{
 const input=$('#stopName'),name=input.value.trim()
 if(!name){input.focus();return}
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(map.getScreenCTM().inverse())
 stops.push([name,Math.round(p.x*10)/10,Math.round(p.y*10)/10]);input.value='';plot()
 }
 form.onsubmit=e=>{
 e.preventDefault()
 const name=form.elements.fullname.value.trim()
 if(!name)return
 const parent=Array.from(form.querySelectorAll('select'),s=>s.value).filter(Boolean)
 if(new Set(parent).size!==parent.length){status.textContent=tr('İki farklı kişi seçin.','Choose two different people.');return}
 const record={id:id||Date.now().toString(36),name,year:form.elements.years.value,parent,stops,notes:form.querySelector('textarea').value,img}
 if(id)items[items.indexOf(get(id))]=record;else items.push(record)
 persist();edit(record.id);h.scrollTop=0
 }
 if(id)$('#forget').onclick=()=>{if(confirm(tr('Bu kişiyi ve aile bağlarını silmek istiyor musunuz?','Remove this person and their family links?'))){items=items.filter(a=>a.id!==id);items.forEach(a=>a.parent=a.parent.filter(k=>k!==id));persist();edit()}}
 h.querySelectorAll('[data-kin]').forEach(b=>b.onclick=()=>{edit(b.dataset.kin);$('#albumForm').scrollIntoView?.({block:'nearest'})})
 $('#newRelative').onclick=()=>{edit();$('#albumForm input').focus()}
 $('#pdfAlbum').onclick=()=>familyPrint(items,parents)
 }
 edit(items[0]?.id)
}
