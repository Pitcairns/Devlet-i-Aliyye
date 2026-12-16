function worldPage(h,en,still){
 h.innerHTML=`<div class="shelf"><button class="prev round" aria-label="${tr('Önceki','Previous')}"><svg><use href="#next"/></svg></button><select aria-label="${tr('Yılı seç','Select year')}">${worldDates.map(([y,t,,e],i)=>`<option value="${i}">${y} · ${tr(t,e)}</option>`).join('')}</select><button class="next round" aria-label="${tr('Sonraki','Next')}"><svg><use href="#next"/></svg></button></div><div class="volume"></div><input id="folioSlider" type="range" min="0" max="${worldDates.length-1}" aria-label="${tr('Yıl','Year')}"><small>${tr('Olaylar takvim yılına göre eşleştirildi. Aralarında neden sonuç ilişkisi olmayabilir.','Entries share a calendar year. They may be unrelated.')}</small>`
 let i=0
 function turn(n){
 const dir=n<i?-1:1
 i=(n+worldDates.length)%worldDates.length
 const [year,t,w,a,b]=worldDates[i],book=$('.volume')
 $('.shelf select').value=$('#folioSlider').value=i;$('#folioSlider').setAttribute('aria-valuetext',year)
 book.innerHTML=[tr(t,a),tr(w,b)].map((s,j)=>`<article><div>${j?tr('Dünya','World'):year>=1923?tr('Türkiye','Türkiye'):tr('Osmanlı','Ottomans')}</div><strong>${year}</strong><p>${s}</p><small>${seq(i*2+j)}</small></article>`).join('')
 if(!still&&book.animate)book.children[dir<0?0:1].animate([{transform:'perspective(1200px) rotateY('+dir*-86+'deg)',opacity:.4},{transform:'none',opacity:1}],{duration:480,easing:'ease-out'})
 }
 $('.shelf select').onchange=e=>turn(+e.target.value);$('#folioSlider').oninput=e=>turn(+e.target.value)
 $('.shelf .prev').onclick=()=>turn(i-1);$('.shelf .next').onclick=()=>turn(i+1)
 turn(worldDates.findIndex(r=>r[0]===1453))
}
function almanac(h){
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Istanbul'}).format(new Date())
 let date=new Date(today+'T12:00Z'),controller
 const dated=[...events.filter(e=>e.iso).map(e=>[e.iso,e.name,'event'+e.id]),...dailyDates.map(([iso,t,e])=>[iso,tr(t,e)])].sort((a,b)=>a[0].localeCompare(b[0]))
 h.innerHTML=`<div class="day-page"><div class="shelf"><button class="round prev" aria-label="${tr('Önceki gün','Previous day')}"><svg><use href="#next"/></svg></button><input id="almanac" aria-label="${tr('Tarih','Date')}" type="date"><button class="round next" aria-label="${tr('Sonraki gün','Next day')}"><svg><use href="#next"/></svg></button></div><button id="nowDay">${tr('Bugüne dön','Today')}</button><div id="daylist"></div></div>`
 async function render(){
 controller?.abort();controller=new AbortController()
 const iso=date.toISOString().slice(0,10),day=iso.slice(5),name=d=>d.toLocaleDateString(EN?'en-GB':'tr-TR',{day:'numeric',month:'long',timeZone:'UTC'})
 $('#almanac').value=iso
 const local=dated.filter(x=>x[0].endsWith(day)),host=$('#daylist')
 const line=([iso,title,key])=>key?row(key,title,iso.slice(0,4)):`<div class="row">${safeText(title)}<span>${iso.slice(0,4)}</span></div>`
 const around=[]
 for(let offset=1;offset<=18&&around.length<3;offset++){
 const next=new Date(+date+offset*86400000),d=next.toISOString().slice(5,10)
 for(let x of dated.filter(a=>a[0].endsWith(d)).slice(0,1))around.push(`<h4>${name(next)}</h4>`+line(x))
 }
 host.innerHTML=`<h3>${name(date)}</h3>${local.map(line).join('')}<div id="worldFeed" aria-live="polite"></div><div class="kicker">${tr('Yaklaşan yıl dönümleri','Upcoming anniversaries')}</div>${around.join('')}`
 const feed=$('#worldFeed'),url='https://api.wikimedia.org/feed/v1/wikipedia/'+tr('tr','en')+'/onthisday/'
 const fallback=()=>{feed.innerHTML=`<small>${tr('Günün ek kayıtları için','More entries for this date')} <a href="https://${tr('tr','en')}.wikipedia.org/wiki/${encodeURIComponent(name(date).replace(' ','_'))}" target="_blank" rel="noopener">Wikipedia ↗</a></small>`}
 if(typeof fetch!=='function')return fallback()
 const signal=controller.signal
 const parts=await Promise.all(['selected','births'].map(async(kind,j)=>{
 try{
 const res=await fetch(url+kind+'/'+day.replace('-','/'),{signal,referrerPolicy:'no-referrer'})
 const data=await res.json(),entries=data[kind].filter(x=>x.year>0&&x.year<=1938&&x.text&&x.pages?.length&&!local.some(l=>+l[0].slice(0,4)===x.year)).sort((a,b)=>b.year-a.year).slice(0,2)
 return entries.length?`<h4>${j?tr('Bugün doğanlar','Born on this day'):tr('Dünya tarihinden','World history')}</h4>`+entries.map(x=>`<p><b>${+x.year}</b>　${safeText(x.text)} <a target="_blank" rel="noopener" href="https://${tr('tr','en')}.wikipedia.org/wiki/${encodeURIComponent(x.pages[0].title)}">↗</a></p>`).join(''):''
 }catch{return ''}
 }))
 if(signal.aborted)return
 if(parts.join(''))feed.innerHTML=parts.join('')+'<small>Wikipedia · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></small>';else fallback()
 }
 function dayStep(n){date.setUTCDate(date.getUTCDate()+n);render()}
 $('.shelf .prev').onclick=()=>dayStep(-1);$('.shelf .next').onclick=()=>dayStep(1)
 $('#nowDay').onclick=()=>{date=new Date(today+'T12:00Z');render()}
 $('#almanac').onchange=e=>{if(e.target.valueAsDate){date=e.target.valueAsDate;render()}}
 render()
 return ()=>controller?.abort()
}
function statistics(h){
 const labels=tr(['Nüfus','Toprak','Ekonomi','Saltanat','Ticaret','Başkentler'],['Population','Territory','Economy','Reigns','Trade','Capitals'])
 const notes=tr([
 'Milyon kişi. İlk üç kayıt Osmanlı nüfus sayımlarından, son ikisi Türkiye sayımlarından. Sınırlar ve sayım kapsamı değiştiği için bu seri nüfus artışını tek başına göstermez.',
 'Milyon km². Bağlı devletlerin ve çöl bölgelerinin hesaba katılması sonucu değiştirir. Değerler yalnızca ölçek karşılaştırması içindir.',
 'Bir akçedeki yaklaşık gümüş miktarı, gram. Paranın gümüş içeriği zamanla düştü. Alım gücünü karşılaştırmak için ücretlere ve fiyatlara da bakmak gerekir.',
 'Tahta çıkış ve saltanat bitiş yıllarının farkı. Birden çok saltanat toplandı. Bir yıldan kısa dönemler yuvarlandı. Bir padişah seçerek profiline gidin.',
 'Başlıca ticaret hatlarından seçilmiş duraklar. Bir mal farklı kervanlar ve gemilerle yolculuk edebilirdi.',
 'Yönetim merkezlerinin değişimi. Erken dönemde hükümdarlar birden fazla şehirde saray ve yönetim merkezi kullandı.'
 ],[
 'Millions of inhabitants. The first three figures come from Ottoman counts and the last two from Turkish censuses. Changing borders and coverage prevent direct comparison.',
 'Million km². Rough estimates depend on how dependent states and deserts are counted. Use for scale only.',
 'Approximate grams of silver per akçe. Silver content declined over time. Purchasing power also depends on wages and prices.',
 'Difference between accession and end years. Multiple reigns are added and short periods rounded. Select a sultan to read more.',
 'Selected stops along trade networks. Goods often changed hands and travelled on multiple caravans and ships.',
 'Shifts in political centres. Early Ottoman rulers maintained residences in several cities.'
 ])
 const sources=['Kemal Karpat, Ottoman Population 1830–1914 · TÜİK, 1927 / 1935','Rein Taagepera, Expansion and Contraction Patterns of Large Polities · 1997','Şevket Pamuk, A Monetary History of the Ottoman Empire','TDV İslâm Ansiklopedisi','Halil İnalcık, An Economic and Social History of the Ottoman Empire','TDV İslâm Ansiklopedisi · TBMM']
 const data=[[['1881–93',17.39],['1905–06',20.88],['1914',18.52],['1927',13.65],['1935',16.16]],
 [['1451',.7],['1520',3.4],['1683',5.2],['1914',1.8]],
 [['1477',.68],['1586',.38],['1600',.32],['1640',.26],['1700',.13]],
 dynasty.map((k,i)=>[k.name,Array.from(k.years.matchAll(/(\d{4})–(\d{4})/g)).reduce((sum,m)=>sum+(m[2]-m[1]),0)||.25,i]).sort((a,b)=>b[1]-a[1])]
 h.innerHTML=`<div class="trail-tabs">${labels.map((s,i)=>`<button data-chart="${i}">${s}</button>`).join('')}</div><div class="chart"></div>`
 function graph(i){
 h.querySelectorAll('[data-chart]').forEach((el,j)=>el.setAttribute('aria-pressed',j===i))
 const rows=data[i],max=rows&&Math.max(...rows.map(x=>x[1]))
 const plot=rows?rows.map(([t,v,j])=>{
 let tag=j==null?'div':'button',n=v===.25?'< 1':v.toLocaleString(EN?'en-GB':'tr-TR')
 return `<${tag} ${j==null?'':'data-go="king'+j+'"'} class="barline"><span>${t}</span><i style="--v:${100*v/max}%"></i><b>${n}</b></${tag}>`
 }).join(''):(i===4?[
 [tr('İpek','Silk'),'Tebriz → Erzurum → Tokat → Bursa'],
 [tr('Baharat','Spices'),'Aden → Cidde → Kahire → İskenderiye → Venedik'],
 [tr('Tahıl','Grain'),'Kefe → İstanbul'],[tr('Kahve','Coffee'),'Moha → Cidde → Süveyş → Kahire']
 ]:[['1326','Bursa'],['1360–70','Edirne'],['1453','İstanbul'],['1923','Ankara']]).map(([a,b])=>`<div class="row">${b}<span>${a}</span></div>`).join('')
 $('.chart').innerHTML=`<h3>${labels[i]}</h3><p>${notes[i]}</p>${plot}<small>${sources[i]}</small>`+row(i===4||i===1?'map':'chrono',placeName(i===4||i===1?'map':'chrono'),'↗')
 }
 h.querySelectorAll('[data-chart]').forEach((el,i)=>el.onclick=()=>graph(i));graph(0)
}
