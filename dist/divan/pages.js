const bookList=[
 ['ev3','Seyahatnâme II','Evliya Çelebi · Joseph von Hammer','en','https://www.gutenberg.org/ebooks/54255'],
 ['ev2','Seyahatnâme I','Evliya Çelebi · Joseph von Hammer','en','https://www.gutenberg.org/ebooks/53597'],
 ['nutuk','Nutuk · I','Mustafa Kemal Atatürk · 1927','tr','https://tr.wikisource.org/wiki/Nutuk/1._bölüm'],
 ['naima','Târîh-i Naîmâ','Mustafa Naîmâ · Charles Fraser','en','https://www.gutenberg.org/ebooks/60151']]
let wantedPassage='',wantedVolume=0
function readingRoom(h,en,still){
 const q=s=>h.querySelector(s),t=tr
 let pages=[],p=0,search=[],book=0,speech,request=0,closed=false,passage=wantedPassage
 wantedPassage=''
 h.innerHTML=`<div class="bookcase"><aside><small>${t('Dört cilt','Four volumes')}</small>
 ${bookList.map(([key,title,by,lang],j)=>`<button data-vol="${j}"><b class="no-trans">${title}</b><small class="no-trans">${by} · ${lang.toUpperCase()}</small></button>`).join('')}
 <div class="research-controls"></div>
 <label>${t('Bu ciltte ara','Search this volume')}<input type="search"></label><div class="matches"><output></output><button class="match">${t('Sonraki sonuç','Next match')} ›</button></div>
 <small>${t('Nutuk’un ilk bölümünden 16 kısım Türkçe. Seyahatnâme ve Naîmâ, tarihî İngilizce çevirilerin dijital metinleridir. Sayfalar ekran için yeniden bölündü.','Sixteen sections of Nutuk are in Turkish. The other volumes are historic English translations. Pages have been reflowed for the screen.')}</small></aside>
 <section class="book"><div class="book-head"><a target="_blank" rel="noopener"></a><button class="read-aloud"></button></div><div class="volume-paper"><div class="book-leaf no-trans" tabindex="0"></div></div>
 <div class="book-foot"><button class="before">‹ ${t('Önceki','Previous')}</button><input type="number" min="1" aria-label="${t('Sayfa','Page')}"><span></span><button class="after">${t('Sonraki','Next')} ›</button></div></section></div>`
 const leaf=q('.book-leaf'),say=q('.read-aloud'),query=q('input[type=search]'),number=q('input[type=number]')
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i')
 function stop(){if(speech){speech.onend=speech.onerror=null;window.speechSynthesis?.cancel();speech=null}say.textContent=t('▷ Sesli oku','▷ Read aloud')}
 const voice=readingVoice(q('.research-controls'),'en',stop)
 function show(j){
 if(!pages.length)return
 stop();const back=j<p;p=Math.min(pages.length-1,Math.max(0,j))
 const s=pages[p],needle=norm(query.value.trim()),txt=norm(s)
 leaf.replaceChildren()
 let start=0,pos=0
 while(needle&&(pos=txt.indexOf(needle,start))>=0){
 const m=document.createElement('mark');m.textContent=s.slice(pos,pos+needle.length)
 leaf.append(s.slice(start,pos),m);start=pos+needle.length
 }
 leaf.append(s.slice(start));leaf.scrollTop=0
 if(leaf.querySelector('mark'))leaf.scrollTop=Math.max(0,leaf.querySelector('mark').offsetTop-60)
 if(!still)leaf.animate([{transform:'perspective(900px) rotateY('+(back?26:-26)+'deg)',opacity:.43},{transform:'none',opacity:1}],{duration:420,easing:'ease-out'})
 number.value=p+1;number.max=pages.length;q('.book-foot span').textContent='/ '+pages.length
 q('.before').disabled=!p;q('.after').disabled=p===pages.length-1
 try{localStorage.setItem('page-'+bookList[book][0],p)}catch{}
 }
 function find(){
 const key=norm(query.value.trim())
 search=key?pages.map((s,i)=>norm(s).includes(key)?i:-1).filter(x=>x>=0):[]
 q('output').textContent=key?search.length+t(' sayfa',' pages'):''
 q('.match').hidden=search.length===0;show(search[0]??p)
 }
 async function load(j){
 const task=++request;book=j;stop();pages=[];query.value='';find()
 const [file,title,,lang,link]=bookList[j]
 voice.set(lang);leaf.lang=lang;leaf.textContent=t('Cilt açılıyor…','Opening volume…')
 h.querySelectorAll('[data-vol]').forEach((el,k)=>el.setAttribute('aria-pressed',j===k))
 q('.book-head a').href=link;q('.book-head a').textContent=j===2?'Vikikaynak · CC BY-SA ↗':'Project Gutenberg ↗'
 try{
 const r=await fetch('divan/'+file+'.json');if(!r.ok)throw Error()
 const list=await r.json();if(task!==request||closed)return
 pages=list;let prev=0
 try{prev=Number(localStorage.getItem('page-'+file))||0}catch{}
 if(passage){query.value=passage;passage='';find();if(innerWidth<761)q('.book').scrollIntoView?.({block:'start'})}else show(prev)
 }catch{if(task===request&&!closed)leaf.textContent=t('Bu cilt yüklenemedi. Kaynak bağlantısını kullanın.','Volume unavailable. Open the source above.')}
 }
 query.oninput=find;q('.match').onclick=()=>show(search.find(n=>n>p)??search[0]??p)
 q('.before').onclick=()=>show(p-1);q('.after').onclick=()=>show(p+1);number.onchange=()=>show(number.value-1)
 h.querySelectorAll('[data-vol]').forEach((el,j)=>el.onclick=()=>load(j))
 say.onclick=()=>{
 if(!pages.length)return
 if(speech){stop();return}
 if(!window.speechSynthesis){say.textContent=t('Ses desteklenmiyor','Speech not supported');return}
 speech=new SpeechSynthesisUtterance(pages[p]);speech.lang=bookList[book][3]==='tr'?'tr-TR':'en-GB'
 voice.apply(speech);speech.onend=stop;speech.onerror=()=>{stop();say.textContent=t('Bu dilde ses yok','No voice available')}
 say.textContent=t('Durdur','Stop');window.speechSynthesis.speak(speech)
 }
 const initial=wantedVolume;wantedVolume=0;load(initial);return ()=>{closed=true;stop();voice.dispose()}
}
const voyages=[
 [['İstanbul',28.986,41.02,'the place of my birth','Ailesine haber vermeden Bursa’ya doğru yola çıkar. Bugün Marmara’yı hızlı feribotlar geçiyor.','He slips away to Bursa without telling his family. Fast ferries cross the Marmara today.'],
 ['Heybeliada',29.09,40.875,'the island of Heibelí','Teknede yolcular şarkı söyler. Bugün adaya şehir hatları vapuruyla gidilebiliyor.','Passengers sing on the boat. Today scheduled ferries serve the island.'],
 ['Mudanya',28.88,40.375,'It is the port of Brússa','Bahçeleri, gümrüğü ve limanı anlatır. Tarihî kıyı evleri hâlâ görülebiliyor.','He describes gardens, customs and the harbour. Historic waterfront homes still stand.'],
 ['Bursa',29.06,40.19,'the emporium of silk','Bağlar arasından ipek ticaretinin merkezine gelir. Bugün Koza Han’da ipek dükkânları var.','He reaches the silk market through vineyards. Silk is still sold at Koza Han.']],
 [['Sinop',35.15,42.026,'The inhabitants are a commercial people','Esnaf ve tüccarları anlatır. Tarihî liman bugün balıkçı teknelerine de ev sahipliği yapıyor.','He describes merchants and artisans. Fishing boats now share the old harbour.'],
 ['Bafra',35.9,41.56,'a bridge of fir-trees','Kızılırmak üzerindeki ahşap köprüye dikkat çeker. Delta bugün kuş gözlemcilerini çekiyor.','He notes a timber bridge over the Kızılırmak. Birders visit the delta today.'],
 ['Samsun',36.33,41.29,'The inhabitants are all packers and boatmen','Kayıkçılar anlatıda öne çıkar. Bugün kent Karadeniz’in ana yük limanlarından biridir.','Boatmen stand out in his account. The city is now a major freight port.'],
 ['Trabzon',39.72,41,'The water of Trebisonde is fresh','Kentin suyunu över. Bugün Boztepe’den modern liman ve kentin genişleyen kıyısı izlenebilir.','He praises the water. From Boztepe today one can see the modern port and expanding waterfront.']]]
function routeBook(h,en,still){
 const t=tr,q=s=>h.querySelector(s)
 let route=0,i=0,timer
 h.innerHTML=`<div class="expedition"><div class="travel-map"></div><article><select aria-label="${t('Rota','Route')}"><option>Marmara · 1640</option><option>${t('Karadeniz','Black Sea')}</option></select><div class="walk-copy"></div><div class="walk-nav"><button class="back-stop" aria-label="${t('Önceki durak','Previous stop')}">‹</button><button class="journey"></button><button class="next-stop" aria-label="${t('Sonraki durak','Next stop')}">›</button></div>
 <button class="passage">${t('Kitapta bul','Find in volume')} ↗</button><small>${t('Seçili durakları birleştiren çizgi şematiktir. Alıntılar II. cildin Joseph von Hammer çevirisinden Türkçeye aktarıldı.','The line connects selected stops schematically. Quotes from Joseph von Hammer’s English translation, volume II.')}</small></article></div>`
 const xy=([,x,y])=>[(x+12)*16,(56-y)*20]
 function draw(){
 const list=voyages[route],v=list[i],scale=route?1:.27
 const extracts=['doğduğum yer','Heybeliada','Bursa’nın limanıdır','ipek ticaretinin merkezi','Halkı ticaretle uğraşır','köknar ağaçlarından bir köprü','Halkın hepsi yükçü ve kayıkçıdır','Trabzon’un suyu tazedir']
 q('.travel-map').innerHTML=`<svg viewBox="${route?'742 196 105 170':'640 260 30 95'}" preserveAspectRatio="xMidYMid slice"><path class="land" d="${window.divanCoast}"/></svg>`
 const svg=q('svg'),pts=list.map(xy)
 const w=route?103:22,H=route?46:25,left=route?739:645,top=route?269:296
 svg.setAttribute('viewBox',[left,top,w,H].join(' '));svg.setAttribute('preserveAspectRatio','xMidYMid slice')
 const box=q('.travel-map')
 function fit(){const ar=box.clientWidth/(box.clientHeight||1)||1,bw=Math.max(w,H*ar),bh=bw/ar
 svg.setAttribute('viewBox',[left-(bw-w)/2,top-(bh-H)/2,bw,bh].join(' '))
 box.querySelectorAll('button').forEach((b,j)=>{b.style.left=50+100*(pts[j][0]-left-w/2)/bw+'%';b.style.top=50+100*(pts[j][1]-top-H/2)/bh+'%'})}
 svg.insertAdjacentHTML('beforeend',`<polyline points="${pts.join(' ')}" fill="none" stroke="#1b262f" stroke-width="${scale*.5}" stroke-dasharray="${scale}"/><polyline class="road" pathLength="1" points="${pts.slice(0,i+1).join(' ')}" fill="none" stroke="#921f11" stroke-width="${scale*.75}"/>`)
 if(i&&!still)q('.road').animate([{strokeDasharray:'1',strokeDashoffset:1},{strokeDasharray:'1',strokeDashoffset:0}],{duration:980})
 list.forEach((s,j)=>{const b=document.createElement('button');b.textContent=j+1;b.title=s[0];b.setAttribute('aria-label',s[0]);b.setAttribute('aria-pressed',i===j);b.onclick=()=>{stop();i=j;draw()};box.append(b)})
 fit();observer.disconnect();observer=new ResizeObserver(fit);observer.observe(box)
 q('.walk-copy').innerHTML=`<small>0${i+1} / 04 · Evliya Çelebi</small><h3>${v[0]}</h3><blockquote class="no-trans" lang="${en?'en':'tr'}">“${en?v[3]:extracts[route*4+i]}”</blockquote><p>${v[en?5:4]}</p>`
 q('.journey').textContent=timer?t('Duraklat','Pause'):t('Rotayı izle','Follow route')
 }
 let observer=new ResizeObserver(()=>{})
 function stop(){clearInterval(timer);timer=null}
 q('select').onchange=e=>{stop();route=e.target.selectedIndex;i=0;draw()}
 q('.back-stop').onclick=()=>{stop();i=(i+3)%4;draw()}
 q('.next-stop').onclick=()=>{stop();i=(i+1)%4;draw()}
 q('.journey').onclick=()=>{if(timer)stop();else{if(i===3)i=0;timer=setInterval(()=>{if(document.hidden)return;if(++i===3)stop();draw()},4500)}draw()}
 q('.passage').onclick=()=>{wantedPassage=voyages[route][i][3];openPage('books')}
 draw();return ()=>{stop();observer.disconnect()}
}
function pursePage(h,en){
 const t=tr,q=s=>h.querySelector(s)
 const labels=[t('Ekmek','Bread'),t('Tereyağı','Butter'),t('Koyun eti','Mutton'),t('Bal','Honey'),t('Kahve','Coffee'),t('Sabun','Soap')]
 const years=marketRates.map(([y],i)=>`<option value="${i}">${y}</option>`).join('')
 h.innerHTML=`<div class="purse"><div class="purse-input">
 <small>${t('İstanbul · İnşaat ücretleri','Istanbul · Construction wages')}</small><h3>${t('Bir yevmiye','A day’s wage')}</h3>
 <div class="pairs"><label>${t('Yıl','Year')}<select id="when">${years}</select></label><label>${t('Karşılaştır','Compare')}<select id="base">${years}</select></label></div>
 <select id="job" aria-label="${t('İş','Job')}"><option>${t('Vasıfsız işçi','Unskilled labourer')}</option><option>${t('Usta','Skilled worker')}</option></select>
 <label>${t('Çalışılan gün','Days worked')} <output></output><input type="range" min="1" max="30" value="1"></label>
 <div class="wage"></div><label>${t('Senaryo · 1 altın kaç akçe?','Scenario · akçes per gold coin')}<input id="gold-rate" type="number" min="1" value="360"></label>
 <small>${t('Kuruş hesabı 120 akçelik standartla yapılır. Erken dönemler için karşılaştırma birimidir. Altın kuru varsayımdır.','The kuruş uses a 120-akçe standard for comparison, including early dates. The gold rate is hypothetical.')}</small></div>
 <div class="purse-output"><div id="market"></div>
 <details><summary>${t('Bir ev ne kadardı?','How much was a house?')}</summary><p>${t('17. yüzyıl İstanbul’unda Rumeli Mahkemesi’nin 139 numaralı sicilinde Yorgi’nin evi açık artırmada 250 guruşa satıldı. Bu tek satış kent ortalamasını göstermez.','Register 139 of the Rumeli court records the auction of Yorgi’s house for 250 guruş in seventeenth-century Istanbul. This is a single sale, not a city average.')}</p><a href="https://www.az.itu.edu.tr/jfa/article/download/179/184/258" rel="noopener" target="_blank">H. G. Özkaya · 2019 ↗</a></details>
 <small>${t('Fiyatlar okka başına akçedir. Boş kayıtlar gösterilmez. Sabit sepet birer okka et ve tereyağından oluşur. Değişim iki yıl arasındaki toplam farktır, yıllık genel enflasyon oranı değildir.','Prices in akçes per okka. Missing prices are omitted. The basket contains one okka each of mutton and butter. Its price change spans both dates and is not annual headline inflation.')}</small>
 <a href="https://gpih.ucdavis.edu/files/Istanbul_1469-1914.xls" target="_blank" rel="noopener">Pamuk · Arroyo Abad · UC Davis, GPIH ↗</a></div></div>`
 q('#when').value='20';q('#base').value='6'
 const fmt=n=>n.toLocaleString(en?'en-GB':'tr-TR',{maximumFractionDigits:2})
 function calc(){
 const r=marketRates[+q('#when').value],b=marketRates[+q('#base').value],days=+q('[type=range]').value,rate=+q('#gold-rate').value
 const w=days*r[7+q('#job').selectedIndex],basket=x=>x[2]+x[3],delta=(basket(r)/basket(b)-1)*100
 q('output').textContent=days
 q('.wage').innerHTML=`<strong>${fmt(w)} ${t('akçe','akçes')}</strong><span>${fmt(w/120)} kuruş · ${rate>0?fmt(w/rate):'—'} ${t('altın','gold coins')}</span>`
 q('#market').innerHTML=`<small>${b[0]} → ${r[0]} · ${t('Sepet fiyatı','Basket cost')}</small><h3>${delta>0?'+':''}${fmt(delta)}%</h3><p>${fmt(basket(b))} → ${fmt(basket(r))} akçe</p><small>${t('Ücretin tamamıyla alınabilecekler','What your entire wage could buy')}</small>`+labels.map((n,j)=>r[j+1]?`<div class="goods"><span>${n} · ${fmt(r[j+1])} akçe</span><strong>${fmt(w/r[j+1])} okka</strong></div>`:'').join('')
 }
 h.oninput=calc;h.onchange=calc;calc()
}
