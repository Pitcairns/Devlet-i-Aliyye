function privateCourt(h,en,still){
 const lang=en?1:0
 h.innerHTML=`<div class="shelf"><button class="prev round" aria-label="${tr('Önceki','Previous')}"><svg><use href="#next"/></svg></button><select aria-label="${tr('Padişah','Sultan')}">${dynasty.map((s,i)=>`<option value="${i}">${seq(i)} · ${s.name}</option>`).join('')}</select><button class="round next" aria-label="${tr('Sonraki','Next')}"><svg><use href="#next"/></svg></button></div><div class="palaceLeaves"></div>`
 function select(n){
 rulerNo=(n+36)%36
 $('.shelf select').value=rulerNo
 const s=dynasty[rulerNo],rec=courtLives[rulerNo],doc=courtItems.find(r=>r.king===rulerNo)
 $('.palaceLeaves').innerHTML=`<div class="personal"><figure>${doc?`<a href="${doc.img}" target="_blank" rel="noopener"><img src="${doc.img}" alt="${doc.title[lang]}"></a><figcaption>${doc.title[lang]}　<a target="_blank" rel="noopener" href="${doc.source}">${doc.credit} ↗</a></figcaption>`:picture(rulerNo)+`<figcaption>${tr('Temsili portre','Illustrative portrait')}</figcaption>`}</figure>
 <article><div class="kicker">${s.name} · ${s.years}</div><h3>${rec[lang]}</h3><p>${rec[lang+2]}</p><a target="_blank" rel="noopener" href="${rec[4]}">${tr('İlgili okuma','Related reading')} ↗</a>
 ${doc?`<h4>${doc.title[lang]}</h4><p>${doc.info[lang]}</p>`:''}
 ${row('king'+rulerNo,s.name,tr('Biyografi','Biography'))}<button class="dl-link" data-go="daily">${tr('Saray ve gündelik yaşam','Court and daily life')} ↗</button></article></div>
 <div class="kicker">${tr('Saray arşivinden','From the palace archive')}</div>
 <div class="letters">${courtItems.map(r=>`<button data-document="${r.king}"><img loading="lazy" src="${r.img}" alt=""><span>${r.title[lang]}</span></button>`).join('')}</div>
 <details><summary>${tr('Saray sofrası hakkında ne biliyoruz?','What do we know about the royal table?')}</summary><p>${tr('Fatih’in mutfak defterlerinde balık, deniz ürünleri ve meyve alımları bulunur. Bu kayıtlar sarayda hangi yiyeceklerin tüketildiğini gösterir. Her satın almayı padişahın kişisel tercihi sayamayız.','Kitchen accounts from Mehmed II’s reign list fish, seafood and fruit. These purchases document palace provisions. They cannot establish the personal preferences of everyone who ate there.')}<br>Arif Bilgin, <i>Osmanlı Saray Mutfağı (1453–1650)</i>.</p></details>`
 h.querySelectorAll('[data-document]').forEach(x=>x.onclick=()=>select(+x.dataset.document))
 h.scrollTop=0
 }
 $('.shelf .prev').onclick=()=>select(rulerNo-1);$('.shelf .next').onclick=()=>select(rulerNo+1);$('.shelf select').onchange=e=>select(+e.target.value)
 select(rulerNo)
}
function questionsOfHistory(h,en){
 const l=Number(en)
 let current=0
 h.innerHTML=`<div class="inquiry"><div class="debate-list">${debates.map((item,i)=>`<button data-topic="${i}"><small>${seq(i)}</small>${item.name[l]}</button>`).join('')}</div><article></article></div>`
 function show(i){
 current=i
 h.querySelectorAll('[data-topic]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 const d=debates[i]
 $('.inquiry article').innerHTML=`<div class="kicker">${tr('İddia','Claim')} · ${seq(i)} / ${debates.length}</div><h3>${d.myth[l]}</h3><h4>${tr('Kayıtlar ne söylüyor?','What the records show')}</h4><p>${d.record[l]}</p>
 <h4>${tr('Tarihçiler nasıl yorumluyor?','Historical interpretations')}</h4><p>${d.scholars[l]}</p><a target="_blank" rel="noopener" href="${d.source}">${tr('Kaynak','Source')} ↗</a>
 <button class="row" id="nextClaim">${debates[(i+1)%debates.length].name[l]}<span>→</span></button>`
 $('#nextClaim').onclick=()=>show((current+1)%debates.length);h.scrollTop=0
 }
 h.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>show(+b.dataset.topic));show(0)
}
function conservation(h){
 let tile=447013,order=[],side=3,first=-1,steps=0
 h.innerHTML=`<div class="repair"><div class="turntable"><div class="tile-grid"></div></div><article><div class="kicker">İznik · ${tr('16. yüzyıl','16th century')}</div><h3>${tr('Çiniyi tamamla','Reassemble the panel')}</h3>
 <p>${tr('İki parçaya sırayla dokunarak yerlerini değiştirin. Kenar bordürünü ve dalların yönünü takip edin.','Select two pieces to swap them. Follow the border and the direction of the stems.')}</p>
 <div class="shelf"><select aria-label="${tr('Pano seç','Select panel')}" id="workPiece">${[447013,447014,447015].map((n,i)=>`<option value="${n}">${tr('Pano','Panel')} ${i+1} · Met ${n}</option>`).join('')}</select><select id="side" aria-label="${tr('Zorluk','Difficulty')}"><option value="3">3 × 3</option><option value="4">4 × 4</option></select></div>
 <label class="shelf">${tr('Eğim','Tilt')} <input type="range" min="0" max="52" value="18" id="slope"></label>
 <div id="placed" role="status"></div><div class="shelf"><button class="gold" id="glimpse">${tr('Örneği gör','Original')}</button><button id="restartTiles">${tr('Karıştır','Shuffle')} ↻</button></div>
 <a href="#" id="metLink" target="_blank" rel="noopener">The Met · Open Access ↗</a><small>${tr('Parçalar bu alıştırma için dijital olarak ayrıldı.','The panel has been digitally divided for this exercise.')}</small></article></div>
 <details><summary>${tr('Bir parçanın yerini nasıl anlarız?','How do we place a fragment?')}</summary><p>${tr('Arkeologlar parçanın bulunduğu tabakayı, hamur rengini, sırını ve kırık kenarlarını kaydeder. Koruma uzmanları önce birleşimi kuru olarak kontrol eder. Özgün parçalardan ayırt edilebilen ve gerektiğinde çıkarılabilen dolgular tercih edilir.','Archaeologists record the find layer, clay colour, glaze and broken edges. Conservators test the fit before joining. They favour fills that can be distinguished from the original material and removed if necessary.')}</p></details>${row('monuments',tr('Yapıların önceki hâllerini gör','Compare earlier buildings'),tr('Mimari galeri','Architecture'))}`
 const grid=$('.tile-grid')
 function draw(){
 const count=order.filter((a,j)=>a===j).length,done=count===order.length
 grid.classList.toggle('whole',done);grid.classList.remove('hint')
 grid.style.setProperty('--tile','url("'+new URL('horizons/'+tile+'.jpg',document.baseURI).href+'")')
 grid.style.setProperty('--n',side)
 grid.innerHTML=order.map((n,i)=>`<button data-fragment="${i}" style="--x:${100*(n%side)/(side-1)}%;--y:${100*Math.floor(n/side)/(side-1)}%" aria-pressed="${i===first}" aria-label="${tr('Parça','Piece')} ${n+1}" ${done?'disabled':''}></button>`).join('')
 $('#placed').textContent=(done?tr('Pano tamamlandı','Panel restored'):tr('Yerinde','In place'))+' · '+count+' / '+order.length+'　'+tr('Hamle','Moves')+' · '+steps
 $('#metLink').href='https://www.metmuseum.org/art/collection/search/'+tile
 $('#glimpse').textContent=tr('Örneği gör','Original')
 grid.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
 if(first<0)first=i
 else{if(first!==i){[order[first],order[i]]=[order[i],order[first]];steps++}first=-1}
 draw();grid.children[i]?.focus({preventScroll:true})
 })
 }
 function reset(){
 order=Array.from({length:side*side},(_,i)=>i)
 for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 if(order.every((x,j)=>x===j))order.reverse()
 first=-1;steps=0;draw()
 }
 $('#glimpse').onclick=()=>{$('#glimpse').textContent=grid.classList.toggle('hint')?tr('Geri dön','Back'):tr('Örneği gör','Original')}
 $('#workPiece').onchange=e=>{tile=+e.target.value;reset()};$('#side').onchange=e=>{side=+e.target.value;reset()}
 $('#restartTiles').onclick=reset;$('#slope').oninput=e=>grid.style.setProperty('--tilt',e.target.value+'deg')
 reset()
}
