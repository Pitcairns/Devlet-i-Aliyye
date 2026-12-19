const edition=(()=>{

 const esc=s=>safeText(s),lang=chosenLanguage
 const i18n=(...names)=>names[['tr','en','de','ar','fr','es','ja'].indexOf(lang)]||names[1]
 const phrases=new Map([
  ["Rule the empire", ["Regiere das Reich", "احكم الإمبراطورية", "Gouvernez l’empire", "Gobierna el imperio", "帝国を治めよう"]],
  ["History detective", ["Geschichtsdetektiv", "محقق التاريخ", "Détective de l’histoire", "Detective de historia", "歴史探偵"]],
  ["Lost objects", ["Verlorene Schätze", "القطع المفقودة", "Objets perdus", "Objetos perdidos", "失われた品々"]],
  ["Architect’s apprentice", ["Architektenlehrling", "متدرب المعمار", "Apprenti architecte", "Aprendiz de arquitecto", "建築家の弟子"]],
  ["Caravan routes", ["Karawanenwege", "طرق القوافل", "Routes caravanières", "Rutas de caravanas", "キャラバンの道"]],
  ["Daily word", ["Wort des Tages", "كلمة اليوم", "Mot du jour", "Palabra del día", "今日の言葉"]],
  ["Who is this?", ["Wer ist das?", "من هذا؟", "Qui est-ce ?", "¿Quién es?", "この人物は誰？"]],
  ["Which year?", ["Welches Jahr?", "في أي عام؟", "Quelle année ?", "¿En qué año?", "何年？"]],
  ["Map challenge", ["Kartenquiz", "تحدي الخريطة", "Défi cartographique", "Reto geográfico", "地図クイズ"]],
  ["Two-device quiz", ["Quiz auf zwei Geräten", "مسابقة على جهازين", "Quiz sur deux appareils", "Concurso en dos dispositivos", "2台で対戦"]],
  ["Treasury", ["Staatskasse", "الخزانة", "Trésor", "Tesoro", "国庫"]],
  ["Diplomacy", ["Diplomatie", "الدبلوماسية", "Diplomatie", "Diplomacia", "外交"]],
  ["Defence", ["Verteidigung", "الدفاع", "Défense", "Defensa", "防衛"]],
  ["Welfare", ["Wohlstand", "الرفاه", "Prospérité", "Bienestar", "福祉"]],
  ["Famine", ["Hungersnot", "مجاعة", "Famine", "Hambruna", "飢饉"]],
  ["Distribute grain", ["Getreide verteilen", "توزيع الحبوب", "Distribuer des céréales", "Repartir grano", "穀物を配る"]],
  ["Import", ["Importieren", "استيراد", "Importer", "Importar", "輸入する"]],
  ["Border crisis", ["Grenzkrise", "أزمة حدودية", "Crise frontalière", "Crisis fronteriza", "国境危機"]],
  ["Send envoys", ["Gesandte schicken", "إرسال مبعوثين", "Envoyer des émissaires", "Enviar emisarios", "使節を送る"]],
  ["Fortify", ["Befestigen", "تعزيز الحصون", "Fortifier", "Fortificar", "防備を固める"]],
  ["Ports", ["Häfen", "الموانئ", "Ports", "Puertos", "港"]],
  ["Raise tariffs", ["Zölle erhöhen", "رفع الرسوم", "Augmenter les droits", "Subir aranceles", "関税を上げる"]],
  ["Trade treaty", ["Handelsvertrag", "معاهدة تجارية", "Traité commercial", "Tratado comercial", "通商条約"]],
  ["Campaign costs", ["Feldzugskosten", "نفقات الحملة", "Coût de la campagne", "Coste de la campaña", "遠征費"]],
  ["Collect taxes", ["Steuern erheben", "تحصيل الضرائب", "Lever des impôts", "Recaudar impuestos", "徴税する"]],
  ["Truce", ["Waffenruhe", "هدنة", "Trêve", "Tregua", "休戦"]],
  ["Rebuilding", ["Wiederaufbau", "إعادة الإعمار", "Reconstruction", "Reconstrucción", "再建"]],
  ["Aqueduct", ["Aquädukt", "قناة مياه", "Aqueduc", "Acueducto", "水道橋"]],
  ["Shipyard", ["Werft", "حوض سفن", "Chantier naval", "Astillero", "造船所"]],
  ["Balanced", ["Im Gleichgewicht", "توازن ناجح", "Équilibre atteint", "Equilibrio logrado", "均衡を達成"]],
  ["Unbalanced", ["Ungleichgewicht", "اختلال التوازن", "Déséquilibre", "Desequilibrio", "均衡が崩れた"]],
  ["Fiction · 5 decisions · keep each measure at 40 or higher", ["Simulation · 5 Entscheidungen · jeder Wert mindestens 40", "محاكاة · 5 قرارات · أبقِ كل مؤشر عند 40 أو أعلى", "Simulation · 5 décisions · gardez chaque indicateur à 40 ou plus", "Simulación · 5 decisiones · mantén cada indicador en 40 o más", "シミュレーション・5つの決定で各指標を40以上に保とう"]],
  ["Continue", ["Weiter", "متابعة", "Continuer", "Continuar", "次へ"]],
  ["Restart", ["Neu starten", "إعادة البدء", "Recommencer", "Reiniciar", "やり直す"]],
  ["Play again", ["Noch einmal", "العب مجددًا", "Rejouer", "Jugar de nuevo", "もう一度"]],
  ["Study notes", ["Lernnotizen", "ملاحظات الدرس", "Notes de cours", "Apuntes", "学習ノート"]],
  ["Student", ["Schüler", "طالب", "Élève", "Estudiante", "生徒"]],
  ["Teacher", ["Lehrkraft", "معلم", "Enseignant", "Docente", "教師"]],
  ["Print / Save PDF", ["Drucken / PDF speichern", "طباعة أو حفظ PDF", "Imprimer / Enregistrer en PDF", "Imprimir / Guardar PDF", "印刷・PDF保存"]],
  ["Reading and accessibility", ["Lesen und Barrierefreiheit", "القراءة وإمكانية الوصول", "Lecture et accessibilité", "Lectura y accesibilidad", "読書とアクセシビリティ"]],
  ["Save reading pack", ["Lesepaket speichern", "حفظ حزمة القراءة", "Enregistrer le dossier", "Guardar paquete", "読書パックを保存"]],
  ["Install app", ["App installieren", "تثبيت التطبيق", "Installer l’application", "Instalar aplicación", "アプリをインストール"]],
  ["Offline reading", ["Offline lesen", "القراءة دون اتصال", "Lecture hors ligne", "Lectura sin conexión", "オフライン読書"]],
  ["Ambient sound", ["Umgebungsgeräusche", "الصوت المحيط", "Ambiance sonore", "Sonido ambiente", "環境音"]],
  ["Mute", ["Stummschalten", "كتم الصوت", "Couper le son", "Silenciar", "消音"]],
  ["Music", ["Musik", "موسيقى", "Musique", "Música", "音楽"]],
  ["Light", ["Licht", "إضاءة", "Lumière", "Luz", "光"]],
  ["Ask", ["Fragen", "اسأل", "Demander", "Preguntar", "質問する"]],
  ["Source", ["Quelle", "المصدر", "Source", "Fuente", "出典"]],
  ["Resume", ["Fortsetzen", "متابعة", "Reprendre", "Reanudar", "再開"]]
 ])
 const column=['de','ar','fr','es','ja'].indexOf(lang)
 const localizeTerm=value=>Array.isArray(value)?value.map(localizeTerm):phrases.get(value)?.[column]??value
 const t=(a,b)=>EN?localizeTerm(b):a
 const title=i18n('Yeni Deneyimler','New experiences','Neue Erlebnisse','تجارب جديدة','Nouvelles expériences','Nuevas experiencias','新しい体験')
 const lead=i18n('','Pick a year, enter a city or explore a turning point.','Wähle ein Jahr, eine Stadt oder einen Wendepunkt.','اختر سنة أو مدينة أو نقطة تحول.','Choisissez une année, une ville ou un tournant.','Elige un año, una ciudad o un momento decisivo.','年や街、歴史の転換点を選んでみよう。')
 const cta=i18n('Aç','Explore','Entdecken','استكشف','Explorer','Explorar','体験する')
 const titles=[
  i18n('Tarih Makinesi','Time machine','Zeitmaschine','آلة الزمن','Machine à remonter le temps','Máquina del tiempo','タイムマシン'),
  i18n('Savaş atlası','Battle atlas','Schlachtenatlas','أطلس المعارك','Atlas des batailles','Atlas de batallas','戦いの地図'),
  i18n('Tarihte yürü','Walk through history','Zeitreise in 3D','جولة عبر التاريخ','Promenade historique','Paseo histórico','歴史散歩'),
  i18n('Hanedan arşivi','Dynasty archive','Dynastiearchiv','أرشيف السلالة','Archives dynastiques','Archivo dinástico','王朝の記録'),
  'Mustafa Kemal Atatürk',
  i18n('İki zaman, bir şehir','One city, two eras','Eine Stadt, zwei Zeiten','مدينة في زمنين','Une ville, deux époques','Una ciudad, dos épocas','二つの時代の街'),
  i18n('Eser laboratuvarı','Object lab','Objektlabor','مختبر القطع','Laboratoire des objets','Laboratorio de objetos','工芸品の研究室'),
  i18n('Oyun odası','Game room','Spielzimmer','غرفة الألعاب','Salle de jeux','Sala de juegos','ゲーム室'),
  i18n('Belgesel salonu','Documentary theatre','Dokumentarkino','قاعة الأفلام الوثائقية','Cinéma documentaire','Cine documental','記録映画館'),
  i18n('Araştırma asistanı','Research assistant','Forschungsassistent','مساعد البحث','Assistant de recherche','Asistente de investigación','調査アシスタント'),
  i18n('Derslik ve ayarlar','Classroom and settings','Unterricht und Einstellungen','الدروس والإعدادات','Cours et réglages','Aula y ajustes','授業と設定')
 ]
 const search=titles.join(' ')+' tarih makinesi savaş simülasyon oyunlar arşiv PWA çevrimdışı PDF VR AI yapay zeka'
 const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('da.'+k))??d}catch{return d}}
 const set=(k,v)=>{try{localStorage.setItem('da.'+k,JSON.stringify(v));return true}catch{return false}}
 let selected
 function film(){
  const b=selected??get('film',{})
  selected=null
  return {index:reels[b.index]&&Number.isInteger(b.index)?b.index:0,ratio:b.ratio>0&&b.ratio<1?+b.ratio:0}
 }
 function saveFilm(index,ratio){set('film',{index,ratio})}
 const go=(k,label)=>`<button data-go="${k}">${label||placeName(k)} <span class="ed-arrow">↗</span></button>`
 const link=(url,caption)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(caption)} ↗</a>`
 const options=arr=>arr.map((x,i)=>`<option value="${i}">${esc(x)}</option>`).join('')
 const choose=(arr,text,id='pickOne')=>`<select id="${id}" aria-label="${text}">${options(arr)}</select>`
 const sub=(i,caption=titles[i])=>`<button data-ed="${i}">${caption} →</button>`
 const art=['payitaht','rider','horizons/street','salon','ata/0-2','inside/galata','tile','sea','reel3','new/ink','new/room']
 const keys=['time','battles','walk','court','ata','photos','objects','games','films','research','class']
 function open(host){
  const sections=[time,battles,walk,court,ata,photos,objects,games,films,research,school]
  const head=host.parentElement.querySelector('.toolbar h2')
  let release,prev=-1
  host.innerHTML='<section class="ed"></section>'
  const el=host.firstChild
  function page(i){
   release?.();release=null
   head.textContent=titles[i]||title
   host.scrollTop=0
   if(!sections[i]){
    el.innerHTML=`<div class="ed-cover"><img src="payitaht.webp" alt=""><article><small>1299　—　1938</small><h3>${titles[0]}</h3><button data-ed="0">${cta}　→</button></article></div>
    <div class="ed-index">${titles.slice(1).map((s,j)=>`<button data-ed="${j+1}"><img src="${art[j+1]}.webp" alt="" loading="lazy"><small>${seq(j)}</small><span>${s}</span><b>↗</b></button>`).join('')}</div>`
    if(prev>=0)el.querySelector(`[data-ed="${prev}"]`)?.focus()
    return
   }
   prev=i
   el.innerHTML=`<nav><button data-ed="-1">‹ ${title}</button>${choose(titles,title,'edSelect')}</nav><div class="ed-page"></div>`
   const sel=el.querySelector('select')
   sel.value=i;sel.onchange=()=>page(+sel.value)
   const root=el.lastElementChild
   release=sections[i](root,s=>root.querySelector(s))
   host.focus({preventScroll:true})
  }
  el.onclick=e=>{const b=e.target.closest('[data-ed]');if(b)page(+b.dataset.ed)}
  page(keys.indexOf(new URLSearchParams(location.search).get('room')))
  return ()=>{release?.();el.onclick=null}
 }
 function time(h,q){
  const was=playing
  h.innerHTML=`<div class="ed-year"><button data-shift="-1" aria-label="−1">−</button><input id="edYear" aria-label="${t('Yıl','Year')}" type="number" min="1299" max="1938"><button data-shift="1" aria-label="+1">+</button>
  <input type="range" min="1299" max="1938" aria-label="${t('Yıl','Year')}"><button id="theme"></button></div>
  <div class="ed-actions">${[1299,1453,1526,1683,1839,1915,1919,1923,1938].map(y=>`<button data-year="${y}">${y}</button>`).join('')}</div>
  <div class="ed-grid"><div><div id="edMap"></div><small id="sample"></small></div><article id="edStory"></article></div>
  <div class="ed-actions">${go('world')}${go('purse')}${sub(1)}${sub(2)}${go('chrono')}</div>`
  const stop=window.mountMap(q('#edMap'),EN,true),slider=q('#edMap input')
  const years=[1299,1326,1453,1520,1566,1683,1699,1878,1913,1923]
  const nearest=(a,y)=>a.reduce((p,c)=>Math.abs(p[0]-y)<=Math.abs(c[0]-y)?p:c)
  const theme=()=>q('#theme').textContent=playing?t('Sesi kapat','Mute'):t('Müzik','Music')
  theme();q('#theme').onclick=()=>{toggleAmbience();theme()}
  const rulers=()=>dynasty.flatMap((r,i)=>[...r.years.matchAll(/(\d{4})\s*[–-]\s*(\d{4})/g)].map(m=>[+m[1],+m[2],i])).concat([[1876,1876,32]]).sort((a,b)=>a[2]-b[2])
  function show(n){
   const year=Math.min(1938,Math.max(1299,Math.round(n)||1453))
   set('year',year)
   const j=years.findLastIndex(y=>y<=year)
   slider.value=j;slider.oninput()
   q('#sample').textContent=t(`Sınırlar ${years[j]} haritasına göre yaklaşık olarak gösteriliyor.`,`Approximate boundaries from the ${years[j]} map.`)
   q('#edYear').value=q('[type=range]').value=year
   soundtrack=[1453,1520,1914,1919,1923].filter(y=>y<=year).length
   const leaders=rulers().filter(([a,b])=>year>=a&&year<=b).map(x=>x[2])
   const king=year>=1923?go('ataturk','Mustafa Kemal Atatürk')+(year===1938?' · İsmet İnönü':''):year>1402&&year<1413?t('Fetret Devri','Interregnum'):[...new Set(leaders)].map(i=>go('king'+i,dynasty[i].name)).join(' ')||go('rulers')
   const yr=nearest(events.map(x=>[x.year]),year)[0],world=nearest(worldDates,year),rate=nearest(marketRates,year)
   const capital=year>=1923?'Ankara':year>=1453?'İstanbul':year>=1369?'Edirne':year>=1326?'Bursa':'Söğüt'
   q('#edStory').innerHTML=`<small>${capital}　·　${year}</small><h3>${king}</h3>
   ${events.filter(x=>x.year===yr).map(x=>`<button class="ed-row" data-go="event${x.id}">${x.date}　${x.name} ↗</button>`).join('')}
   <h4>${t('Dünyada','World')} · ${world[0]}</h4><p>${world[EN?4:2]}</p>
   ${year===1453?`<p>${t('Çin’de Ming, Japonya’da Muromachi dönemi sürüyordu. Floransa, İtalyan Rönesansı’nın merkezlerindendi.','Ming China and Muromachi Japan were contemporaries of Renaissance Florence.')}</p>`:''}
   <small>${t('İstanbul’da işçi yevmiyesi','Istanbul labourer’s daily wage')} · ${rate[0]} · ${rate[7]} akçe</small>
   <p>${t('Kayıt olmayan yıllarda en yakın örnek kendi tarihiyle gösterilir. Müzik temsili bir düzenlemedir.','Nearest records are shown with their own dates. Music is illustrative.')}</p>`
  }
  h.querySelectorAll('[data-year]').forEach(b=>b.onclick=()=>show(+b.dataset.year))
  h.querySelectorAll('[data-shift]').forEach(b=>b.onclick=()=>show(+q('#edYear').value+Number(b.dataset.shift)))
  q('#edYear').onchange=q('[type=range]').oninput=e=>show(+e.target.value)
  show(+get('year',1453))
  return ()=>{stop();soundtrack=null;if(was!==playing)toggleAmbience()}
 }


 const campaigns=[
  [1453,'İstanbul',28.97,41.01,'6 IV · 22 IV · 29 V','Kara surları kuşatıldı.|Gemiler karadan Haliç’e indirildi.|Son hücumla şehir alındı.','The land walls were besieged.|Ships were hauled into the Golden Horn.|The final assault took the city.','Haliç’e gemi indir|Yalnız kara surlarına odaklan','Move ships into the Golden Horn|Focus on the land walls','Savunma daha uzun bir hatta yayıldı.','The defenders had to cover a longer line.',0],
  [1526,'Mohaç',18.68,45.99,'29 VIII','Osmanlı ordusu ovada mevzilendi.|Macar süvarisi hücuma geçti.|Osmanlı zaferiyle II. Lajos’un saltanatı sona erdi.','The Ottoman army deployed on the plain.|Hungarian cavalry charged.|Ottoman victory ended the reign of Louis II.','Bütün kuvveti öne çıkar|Merkezde topçu desteğini koru','Commit every unit|Keep artillery support in the centre','Top ve tüfek ateşi süvari hücumuna karşı etkili oldu.','Guns and musketry were effective against cavalry.',1],
  [1538,'Preveze',20.74,38.94,'28 IX','Donanmalar Arta Körfezi yakınında karşılaştı.|Barbaros’un kadırgaları kıyıya yakın manevra yaptı.|Andrea Doria’nın donanması çekildi.','Fleets met off the Gulf of Arta.|Barbarossa’s galleys manoeuvred close to shore.|Andrea Doria’s fleet withdrew.','Kadırgaların manevrasını kullan|Açık denizde rüzgâr bekle','Use galley manoeuvrability|Wait offshore for wind','Kürekli gemiler hafif rüzgârda da hareket edebiliyordu.','Oared ships could move in light winds.',0],
  [1683,'Viyana',16.37,48.21,'VII · IX · 12 IX','Kuşatma temmuzda başladı.|Yardım ordusu Kahlenberg’e ulaştı.|Osmanlı kuvvetleri geri çekildi.','The siege began in July.|The relief army reached Kahlenberg.|Ottoman forces withdrew.','Kuşatmayı kaldır|Yardım ordusu yaklaşırken kuşatmayı sürdür','Lift the siege|Maintain the siege as relief approaches','Ordu iki cephe arasında kaldı.','The army was caught between two fronts.',1],
  [1915,'Çanakkale',26.4,40.15,'8 III · 18 III · 25 IV','Nusret, Erenköy Koyu’na mayın döktü.|Donanmanın geçiş girişimi başarısız oldu.|Gelibolu’ya asker çıkarıldı.','Nusret laid mines in Erenköy Bay.|The fleet failed to force the strait.|Troops landed on Gallipoli.','Koyda gizli bir hat kur|Sadece mevcut hatları güçlendir','Lay a concealed line in the bay|Reinforce only existing lines','Manevra sahasındaki mayınlar ve kıyı ateşi geçişi zorlaştırdı.','Mines in the turning area and shore fire impeded passage.',0],
  [1921,'Sakarya',32.1,39.58,'23 VIII · 10 IX · 13 IX','Yunan taarruzu başladı.|Türk ordusu karşı taarruza geçti.|Yunan birlikleri Sakarya’nın batısına çekildi.','The Greek offensive began.|Turkish forces counterattacked.|Greek troops withdrew west of the Sakarya.','Tek bir mevziye bağlı kal|Savunmayı derinliğe yay','Hold one position|Defend in depth','Kaybedilen mevzilerin gerisinde yeni savunma düzenleri kuruldu.','New positions were established behind lost ground.',1],
  [1922,t('Büyük Taarruz','Great Offensive'),29.98,38.86,'26 VIII · 30 VIII · 9 IX','Kocatepe’den taarruz başladı.|Dumlupınar’da Başkomutanlık Meydan Muharebesi kazanıldı.|Türk birlikleri İzmir’e girdi.','The offensive opened from Kocatepe.|Turkish forces won at Dumlupınar.|Troops entered İzmir.','Afyon güneyinde yoğunlaş|Kuvveti eşit dağıt','Concentrate south of Afyon|Distribute forces evenly','Sıklet merkezi Afyon’un güneyinde kuruldu.','The main effort was concentrated south of Afyon.',0]
 ]
 function geo(lon,lat,caption){
  const x=(lon+12)*16,y=(56-lat)*20
  return `<svg class="ed-geo" viewBox="${x-165} ${y-95} 330 190" role="img" aria-label="${esc(caption)}"><path d="${window.divanCoast}" fill="#465440" stroke="#938566" stroke-width=".6"/><path d="M${x-165} ${y}h330M${x} ${y-95}v190" stroke="#f7d391" stroke-dasharray="2 4" opacity=".6"/><circle cx="${x}" cy="${y}" r="8" fill="none" stroke="#ffdda5"/><circle cx="${x}" cy="${y}" r="3" fill="#ffdda5"/><text x="${x}" y="${y-15}" text-anchor="middle" fill="#fff5df" stroke="#182018" stroke-width="2.5" paint-order="stroke" font-size="12">${esc(caption)}</text></svg>`
 }
 function battles(h,q){
  h.innerHTML=`${choose(campaigns.map(c=>c[0]+' · '+c[1]),titles[1])}<div class="ed-grid"><div><div id="geo"></div><small>Natural Earth · ${t('Muharebe bölgesi','Battle region')}</small></div><article></article></div>`
  function show(){
   let [year,name,lon,lat,date,a,b,c,d,e,f,answer]=campaigns[+q('#pickOne').value]
   const steps=t(a,b).split('|'),choices=t(c,d).split('|')
   q('#geo').innerHTML=geo(lon,lat,name)
   let pick=-1,phase=0
   function draw(){
    const dates=date.split(' · ')
    q('article').innerHTML=`<small>${dates[phase]||date} · ${year}</small><h3>${name}</h3>
    <div class="ed-actions">${steps.map((s,i)=>`<button data-phase="${i}" aria-pressed="${phase===i}">${seq(i)}</button>`).join('')}</div>
    <p aria-live="polite">${steps[phase]}</p><h4>${t('Sen ne yapardın?','What would you do?')}</h4>${choices.map((s,i)=>`<button class="ed-row" data-decision="${i}" aria-pressed="${pick===i}">${s}</button>`).join('')}
    <div role="status">${pick<0?'':`<p>${pick===answer?t('Tarihî kararla örtüşüyor.','Matches the historical choice.'):t('Alternatif bir karar. Sonucu kesin olarak bilemeyiz.','An alternative. Its outcome is uncertain.')}</p><small>${t('Gerçekte','Historically')} · ${choices[answer]}</small><p>${t(e,f)} ${steps[2]}</p>`}</div>
    ${events.filter(x=>x.year===year).map(x=>go('event'+x.id,x.name)).join(' ')}`
    h.querySelectorAll('[data-phase]').forEach(b=>b.onclick=()=>{phase=+b.dataset.phase;draw()})
    h.querySelectorAll('[data-decision]').forEach(b=>b.onclick=()=>{pick=+b.dataset.decision;draw()})
   }
   draw()
  }
  q('select').onchange=show;show()
 }
 function cityArchive(h,q){
  const cities=towns.map(x=>x[+EN]).concat('İstanbul')
  h.innerHTML=`${choose(cities,titles[5],'oldCities')}<div id="proof"></div><p>${t('Aynı şehirde farklı tarihlerde çekilen görüntüler ve gravürler. Bakış açıları ve konumlar değişebilir.','Images and engravings from different years in each city. Viewpoints and locations may differ.')}</p>${go('compare')}`
  function show(){
   const i=+q('select').value,b=recentViews[i],a=documentsData[cityPlates[i]??documentsData.findIndex(x=>x.img==='documents/p5.webp')]
   q('#proof').innerHTML=`<div class="ed-proof"><img src="worlds/photo${i}.webp" alt="${esc(b[+EN])}"><img src="${a.img}" alt="${esc(a[EN?'enTitle':'title'])}"><i></i><b>${a.year}</b><b>${b[2]}</b><input type="range" min="0" max="100" value="50" aria-label="${titles[5]}"></div>
   <div class="ed-grid"><small>${a[EN?'enTitle':'title']} · ${link(a.source,a.credit)}</small><small>${b[+EN]} · ${recentCredit(i)}</small></div>`
   q('input').oninput=e=>q('.ed-proof').style.setProperty('--pos',e.target.value+'%')
  }
  q('select').value=9;q('select').onchange=show;show()
 }

 const collection='edition/collection/'
 function credit(k){
  const [name,lic,url,src]=historicalFiles[k]
  const mode=k==='film5'?'MP3':k.startsWith('film')?'MP4':'WebP'
  return `<small>${link(src,esc(name||'Wikimedia Commons'))} · ${url?link(url,lic):lic==='Public domain'?t('Kamu malı','Public domain'):esc(lic)} · ${mode}</small>`
 }
 function photos(h,q){
  const pairs=[
   ['Galata Köprüsü','Galata Bridge','a5','1890–1900','altb4',2023],
   ['Taksim Meydanı','Taksim Square','c0',1930,'d2',2023],
   ['Sultanahmet · Dikilitaş','Sultanahmet · Obelisk','e2','≈ 1854','f0',2022],
   ['Üsküdar · Kız Kulesi','Üsküdar · Maiden’s Tower','g0','1900–1920','g1',2018],
   ['İzmir · Kordon','İzmir · Waterfront','i0',1900,'altj4',2017],
   ['Ankara · Ulus','Ankara · Ulus','altk2',1922,'kk0',2022],
   ['Bursa · Ulu Cami','Bursa · Grand Mosque','mm0',1896,'altm2',2023],
   ['Edirne · Selimiye','Edirne · Selimiye','o1',1930,'p2',2016],
   ['Selanik · Beyaz Kule','Thessaloniki · White Tower','q3','< 1919','r0',2023],
   ['Çanakkale · Seddülbahir','Gallipoli · Seddülbahir','s2','≈ 1915','sed0',2023]
  ]
  h.innerHTML=`<div class="ed-actions"><button id="older" aria-label="${t('Önceki','Previous')}">←</button>${choose(pairs.map(p=>p[+EN]),titles[5])}<button id="newer" aria-label="${t('Sonraki','Next')}">→</button><button id="fitPair" aria-pressed="false">${t('Tam kare','Full frames')}</button></div><div id="proof"></div><p>${t('Ortadaki çizgiyi sürükle veya ok tuşlarını kullan. Çekim açıları farklıdır. Tam kare seçeneği iki fotoğrafı kırpmadan gösterir.','Drag the divider or use the arrow keys. Viewpoints differ. Full frames shows both photographs without cropping.')}</p><details><summary>${t('Diğer şehirler ve gravürler','More cities and engravings')}</summary><section id="morePairs"></section></details>`
  const menu=q('#pickOne')
  function show(step=0){
   const i=(+menu.value+step+pairs.length)%pairs.length
   menu.value=i
   const pair=pairs[i],name=pair[+EN], [,,a,y,b,z]=pair
   const photo=(k,date)=>`<img alt="${name} · ${esc(String(date))}" src="${collection}${k}.webp">`
   q('#proof').innerHTML=`<div class="ed-proof">${photo(b,z)}${photo(a,y)}<i></i><b>${esc(String(y))}</b><b>${z}</b><input type="range" min="0" max="100" value="50" aria-label="${name}"></div><div class="ed-grid"><div>${credit(a)}</div><div>${credit(b)}</div></div>`
   const bar=q('input'),panel=q('.ed-proof')
   bar.oninput=()=>panel.style.setProperty('--pos',bar.value+'%')
   bar.onpointerdown=e=>{if(e.button===0){bar.setPointerCapture(e.pointerId);shift(e)}}
   function shift(e){
    const r=bar.getBoundingClientRect()
    bar.value=Math.round((e.clientX-r.left)*100/r.width);bar.oninput()
   }
   bar.onpointermove=e=>{if(bar.hasPointerCapture(e.pointerId))shift(e)}
  }
  q('#fitPair').onclick=e=>e.currentTarget.setAttribute('aria-pressed',q('#proof').classList.toggle('whole'))
  q('#older').onclick=()=>show(-1);q('#newer').onclick=()=>show(1);menu.onchange=()=>show();show()
  const more=q('#morePairs')
  q('details').ontoggle=()=>{if(!more.children.length)cityArchive(more,s=>more.querySelector(s))}
 }
 function films(h,q){
  const b=film(),x=reels[b.index],pct=Math.round(b.ratio*100)
  h.innerHTML=`<div class="ed-cover screen"><img src="${x[1]}.webp" alt=""><article><small>${x[0]}　/　${seq(b.index)} · 06</small><h3>${x[EN?3:2]}</h3><button id="resume">▷　${b.ratio?t('Devam et','Resume')+' · '+pct+'%':t('İzle','Watch')}</button></article></div>
  ${[0,3].map(n=>`<h4>${n?t('Cepheden Cumhuriyet’e','From the front to the Republic'):t('Beylikten imparatorluğa','From principality to empire')}</h4><div class="ed-posters">${reels.slice(n,n+3).map(([d,img,a,b],i)=>`<button data-film="${n+i}"><img src="${img}.webp" alt=""><span>${seq(n+i)}　·　${d}　▷</span>${t(a,b)}</button>`).join('')}</div>`).join('')}`
  q('#resume').onclick=()=>openPage('cinema')
  h.querySelectorAll('[data-film]').forEach(btn=>btn.onclick=()=>{selected={index:+btn.dataset.film,ratio:0};openPage('cinema')})
 }
 function relief(points,idx,route=false){
  const xy=points.map(([,lon,lat])=>[(lon+12)*16,(56-lat)*20])
  const xs=xy.map(a=>a[0]),ys=xy.map(a=>a[1])
  const px=route?17:50,py=route?21:43,w=Math.max(...xs)-Math.min(...xs)+2*px,hh=Math.max(...ys)-Math.min(...ys)+2*py
  const x0=Math.min(...xs)-px,y0=Math.min(...ys)-py

  const pins=xy.map(v=>[...v])
  const gap=.099*w
  for(let pass=0;pass<14;pass++){
   pins.forEach((a,i)=>pins.slice(i+1).forEach(b=>{
    const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)
    if(d>=gap||!d)return
    const ratio=(gap-d)/d*.5
    a[0]-=dx*ratio;a[1]-=dy*ratio;b[0]+=dx*ratio;b[1]+=dy*ratio
   }))
  }
  const leaders=pins.map(([x,y],j)=>`<line x1="${x}" y1="${y}" x2="${xy[j][0]}" y2="${xy[j][1]}" stroke="#ffdfaa" stroke-width="1"/><circle cx="${xy[j][0]}" cy="${xy[j][1]}" r="1.5" fill="#ffdfaa"/>`).join('')

  const line=xy.slice(0,idx+1)
  return `<div class="relief" style="aspect-ratio:${w}/${hh}" dir="ltr"><svg viewBox="${x0} ${y0} ${w} ${hh}" aria-hidden="true"><path d="${window.divanCoast}" fill="#475847" stroke="#97835f" stroke-width=".65"/>
  ${route&&idx>0?`<polyline points="${line.join(' ')}" fill="none" stroke="#ffdfaa" stroke-width="2"/><path class="inkRoute" pathLength="1" d="M${xy[idx-1]} L${xy[idx]}" stroke="#eb9953" stroke-width="3"/>`:''}${leaders}</svg>
  ${pins.map(([x,y],j)=>`<button data-pin="${j}" aria-label="${idx<0?seq(j):points[j][0]}" aria-pressed="${j===idx}" style="left:${100*(x-x0)/w}%;top:${100*(y-y0)/hh}%">${j+1}</button>`).join('')}</div>`
 }


 function ata(h,q){
  const sections=t(['Hayatı ve tanıklıklar','Kitaplar ve kenar notları','Askerî eğitim','Cepheler atlası','Kişisel eşyalar · 3B','Özgün ses ve film','El yazıları','İnkılaplardan önce ve sonra','Yurt gezileri','Çankaya ve Dolmabahçe · 3B','10 Kasım','Anıtkabir’in inşası','Doğru bilinen yanlışlar'],['Life and testimony','Books and annotations','Military education','Fronts atlas','Personal objects · 3D','Original sound and film','Handwriting','Before and after reforms','Journeys','Çankaya and Dolmabahçe · 3D','10 November','Building Anıtkabir','Myths and evidence'])
  h.innerHTML=`<div class="ed-actions">${choose(sections,'Atatürk','sectionAta')}<button id="nextAta">${t('Sonraki','Next')} →</button>${go('ataturk',t('Ana sergi','Main exhibit'))}</div><div class="ed-folio"></div>`
  const out=q('.ed-folio'),find=s=>out.querySelector(s),menu=q('#sectionAta')
  const src=k=>link(ataReading[k][1],ataReading[k][0])
  const plate=k=>{const f=ataPhotos.find(r=>r.key===k);return `<img class="ed-photo" src="ata/${k}.webp" alt="${esc(f.title[+EN])}"><small>${link(f.url,f.credit+' · '+f.license)}</small>`}
  const column=(list,ref)=>`<div class="ed-grid"><aside>${plate('0-2')}</aside><article>${list.map(([a,b,c])=>`<h4>${a}</h4><p>${t(b,c)}</p>`).join('')}<small>${ref}</small></article></div>`
  let release
  function read(){
   release?.();release=null
   const k=+menu.value
   out.innerHTML=''
   if(k===0){release=biography(out,find);return}
   if(k===1)out.innerHTML=column([
    ['Rıza Nur · Türk Tarihi, II, s. 8','Uygurlara ayrılan sayfada heykel ve mimarlığın gelişimine ilişkin paragrafın kenarında Atatürk’ün okuma işareti var.','He marked the passage on sculpture and architecture among the Uyghurs.'],
    ['Türk Tarihi, III, s. 131','Selçuklu yapılarındaki figürleri anlatan cümlenin altını çizdi. “Koç başları” sözlerine ayrıca dikkat çekti.','He underlined the sentence on figures in Seljuk buildings and singled out the words “rams’ heads”.'],
    ['Ahmet Refik · Umumi Tarih, s. 622','Turfan kazılarındaki sanat buluntularını anlatan paragrafı işaretledi. Kâğıt ve deri üzerine yazılmış renkli kitaplara özellikle dikkat çekti.','He marked the passage on art found at Turfan, highlighting illustrated books on paper and leather.'],
    [t('Tarihsiz çalışma defteri','Undated notebook'),'Eski mezar taşları ve heykel geleneği üzerine çalışırken “Bunlara balbal denir” diye not aldı. Alıntının ilk kaynağı kesin olarak bilinmiyor.','While studying sculpture and burials he wrote “These are called balbal.” His immediate source remains uncertain.']
   ],link('https://katalog.marmara.edu.tr/veriler/yordambt/cokluortam/2A/66d5a8edf2edc.pdf#page=58',t('Okuma izleri ve defter · fotoğraf 15–16','Reading marks and notes · figs. 15–16'))+' · '+src('book'))
   if(k===2)out.innerHTML=column([
    ['1893–1895 · Selânik','Askerî Rüştiye’de matematiğe ilgi duydu. Matematik öğretmeni Mustafa Bey’in ona Kemal adını verdiği anlatılır.','He studied mathematics at the military middle school. His teacher Mustafa is credited with giving him the name Kemal.'],
    ['1896–1898 · Manastır','Askerî İdadi’de Ömer Naci ile dostluğu edebiyata ilgisini artırdı. Fransızcasını geliştirdi.','Friendship with Ömer Naci at military high school deepened his interest in literature. He developed his French.'],
    ['1899–1902 · Harbiye','İstanbul’da Harp Okulunu piyade teğmeni olarak bitirdi.','In Istanbul he graduated from the Military Academy as an infantry lieutenant.'],
    ['1902–1905 · Erkân-ı Harbiye','Kurmay yüzbaşı olarak mezun oldu ve Şam’daki 5. Orduya atandı.','He qualified as a staff captain and joined the Fifth Army in Damascus.']
   ],src('edu'))
   if(k===3||k===8){release=routes(out,find,k===8);return}
   if([4,9,11].includes(k)){release=models(out,find,k);return}
   if(k===5){
    const files=[[5,'1930 · Atatürk & Joseph C. Grew',t('Orman Çiftliği’nde kabul · özgün ses','Forest Farm reception · original soundtrack')],[11,'1934 · İnönü',t('Şah’ın ziyareti · sesli','Visit of the Shah · sound')],[2,'1937 · Ülkü',t('Alfabe çalışması · sessiz','Alphabet lesson · silent')],[7,t('1930’lar · Anadolu','1930s · Anatolia'),t('Yurt gezisi · sessiz','Provincial visit · silent')]]
    out.innerHTML=`<small>${t('Wikimedia Commons · Arşiv filmlerinden dönüştürülen kopyalar. Her kaydın özgün dosyasını kaynak bağlantısından açabilirsin.','Wikimedia Commons · Converted copies of archive films. Follow the credits to see the originals.')}</small><div class="ed-grid clips">${files.map(([j,title,d])=>`<article><h4>${title}</h4><p>${d}</p>${j===5?`<audio aria-label="${title}" src="${collection}grew.mp3" preload="metadata" controls></audio>`:`<video aria-label="${title}" controls playsinline preload="metadata" src="${collection}clip${j}.mp4"></video>`}${credit('film'+j)}</article>`).join('')}</div><p>${link('https://filmmirasim.ktb.gov.tr/tr/film/10--yil-nutku-3','Film Mirasım · 10. Yıl Nutku')}</p>`
    const players=[...out.querySelectorAll('audio,video')]
    const restore=playing
    players.forEach(a=>a.onplay=()=>{players.forEach(b=>{if(a!==b)b.pause()});if(playing)toggleAmbience()})
    release=()=>{players.forEach(a=>{a.onplay=null;a.pause()});if(restore&&!playing)toggleAmbience()}
   }
   if(k===6)out.innerHTML=`<div class="ed-grid">${[['note1',t('Dil üzerine · 2 Eylül 1930','On language · 2 September 1930')],['note4','Sümerbank']].map(([key,title])=>`<article><h4>${title}</h4><a href="${collection}${key}.webp" target="_blank" rel="noopener"><img class="ed-photo" src="${collection}${key}.webp" alt="${title}"></a>${credit(key)}</article>`).join('')}</div><p>${src('civ')}</p>`
   if(k===7){
    const rows=[
     [1924,'Tevhid-i Tedrisat','Farklı idarelere bağlı okullar','Eğitim kurumlarının Maarif Vekâletine bağlanması','Schools under separate authorities','Schools brought under the Ministry of Education'],
     [1926,t('Medeni Kanun','Civil Code'),'Dinî topluluklara göre değişen aile hukuku','Medeni nikâh ve tek eşlilik esası','Family law varied between religious communities','Civil marriage and monogamy'],
     [1928,t('Harfler','Alphabet'),'Arap harflerine dayanan Osmanlı yazısı','Latin kökenli Türk harfleri ve Millet Mektepleri','Arabic-based Ottoman script','Latin-based alphabet and national schools'],
     [1934,t('Siyasi haklar','Political rights'),'Kadınlar belediye seçimlerine katılabiliyordu','Kadınlar milletvekili seçme ve seçilme hakkını kazandı','Women could vote in municipal elections','Women gained the right to vote and stand for parliament']
    ]
    out.innerHTML=rows.map(([y,n,a,b,c,d])=>`<h4>${y} · ${n}</h4><div class="ed-grid"><p><small>${t('Önce','Before')}</small>${t(a,c)}</p><p><small>${t('Sonra','After')}</small>${t(b,d)}</p></div>`).join('')+src('reforms')
   }
   if(k===10){
    const restore=playing
    out.innerHTML=`<div class="ed-grid remembrance"><aside>${plate('0-1')}</aside><article><small>1881 — 1938</small><h3>10 ${t('Kasım','November')}<br>09.05</h3><button>${t('Bir dakikalık saygı duruşu','One minute of silence')}</button><p role="status"></p></article></div>`
    let timer
    function stop(){clearInterval(timer);timer=null;if(restore&&!playing)toggleAmbience()}
    find('button').onclick=()=>{
     if(timer){stop();read();return}
     if(playing)toggleAmbience()
     const until=Date.now()+60000
     find('button').textContent=t('Bitir','End')
     timer=setInterval(()=>{const n=Math.ceil((until-Date.now())/1000);find('[role=status]').textContent=n>0?n+' s':t('Saygı ve özlemle','In remembrance');if(n<=0){stop();find('button').textContent=t('Tekrar','Repeat')}},240)
    }
    release=stop
   }
   if(k===12)out.innerHTML=[
    [t('19 Mayıs kesin doğum günü mü?','Was he born on 19 May?'),t('1881 yılı biliniyor. Gün ve ay kesinleşmiş değil. 19 Mayıs simgesel bir tarihtir.','The year is 1881. The day and month remain unknown. 19 May is symbolic.'),'bio'],
    [t('Nutuk 1919’da mı okundu?','Was Nutuk delivered in 1919?'),t('Anlatı 19 Mayıs 1919’da başlar. Konuşma 15–20 Ekim 1927’de yapıldı.','The account opens on 19 May 1919. The speech was delivered on 15–20 October 1927.'),'nutuk'],
    [t('1938’de Anıtkabir’e mi defnedildi?','Was he buried at Anıtkabir in 1938?'),t('İlk kabri Ankara Etnografya Müzesi’ndeydi. Anıtkabir’e 10 Kasım 1953’te nakledildi.','His first tomb was in the Ethnography Museum. He was transferred on 10 November 1953.'),'burial']
   ].map(([a,b,r],j)=>`<details ${j?'':'open'}><summary>${a}</summary><p>${b}</p><small>${src(r)}</small></details>`).join('')
  }
  menu.onchange=read
  q('#nextAta').onclick=()=>{menu.selectedIndex=(menu.selectedIndex+1)%sections.length;read()}
  const now=new Date()
  const tabs=['life','books','school','fronts','items','media','notes','reforms','routes','tours','memory','construction','facts']
  const chosen=tabs.indexOf(new URLSearchParams(location.search).get('tab'))
  if(chosen>=0)menu.value=chosen
  else if(now.getMonth()===10&&now.getDate()===10)menu.value=10
  read();return ()=>release?.()
 }


 function routes(host,q,travel){
  const battles=[
   ['Tobruk · Derne',22.64,32.76,'1911–12',t('Trablusgarp · İtalyan çıkarmalarına karşı yerel direnişin örgütlenmesine katıldı.','Tripolitania · He helped organise resistance to the Italian landings.')],
   ['Bolayır · Edirne',26.76,40.52,'1912–13',t('Balkan savaşları · Akdeniz Boğazı Kuvayı Mürettebesi kurmay heyetinde görev aldı.','Balkan Wars · Staff responsibilities in the Dardanelles defence force.')],
   ['Arıburnu · Anafartalar',26.28,40.24,'1915',t('Çanakkale · 19. Tümen komutanı olarak Arıburnu’nda, ardından Anafartalar Grup Komutanı olarak savaştı.','Gallipoli · He led the 19th Division at Arıburnu and later commanded the Anafartalar Group.')],
   ['Muş · Bitlis',41.49,38.74,'1916',t('Kafkas cephesi · 16. Kolordu komutasında Muş ve Bitlis’i geri aldı.','Caucasus · The XVI Corps under his command retook Muş and Bitlis.')],
   ['Nablus',35.26,32.22,'1918',t('Filistin · 7. Ordu komutanı olarak kuvvetlerini Şeria üzerinden kuzeye çekti.','Palestine · He withdrew the Seventh Army north across the Jordan.')],
   ['Halep',37.16,36.2,'1918',t('Suriye · Halep’in kuzeyinde savunma hattı kurdu. Mondros sonrasında Yıldırım Orduları Grup Komutanlığına getirildi.','Syria · He established a defensive line north of Aleppo and assumed command of the Yıldırım Army Group after Mudros.')],
   ['Sakarya · Polatlı',32.14,39.58,'1921',t('Batı cephesi · Başkomutan olarak Sakarya Meydan Muharebesi’ni yönetti.','Western front · He led the Battle of Sakarya as commander-in-chief.')],
   ['Kocatepe · Dumlupınar',29.98,38.86,'1922',t('Batı cephesi · Büyük Taarruz Kocatepe’de başladı. 30 Ağustos’ta Başkomutanlık Meydan Muharebesi kazanıldı.','Western front · The Great Offensive opened at Kocatepe. The decisive battle was won on 30 August.')]
  ]
  const paths=[
   [['Samsun',36.34,41.29,t('19 Mayıs','19 May')],['Havza',35.67,40.97,t('25 Mayıs','25 May')],['Amasya',35.83,40.65,t('12 Haziran','12 June')],['Erzurum',41.27,39.9,t('3 Temmuz','3 July')],['Sivas',37.02,39.75,t('2 Eylül','2 September')],['Ankara',32.85,39.94,t('27 Aralık','27 December')]],
   [['Ankara',32.85,39.94],['Çankırı',33.62,40.6],['Kastamonu',33.78,41.38],['İnebolu',33.76,41.98],['Küre',33.71,41.8],['Devrekâni',33.84,41.6]],
   [['Sinop',35.15,42.03],['Samsun',36.34,41.29],['Amasya',35.83,40.65],['Tokat',36.55,40.32],['Sivas',37.02,39.75],['Kayseri',35.48,38.73],['Ankara',32.85,39.94]]
  ]
  const refs=[ataReading.milli[1],'https://www.ataturkansiklopedisi.gov.tr/detay/9712/Mustafa-Kemal-Atat%C3%BCrk%E2%80%99%C3%BCn-Kastamonu-Gezisi','https://ataturkansiklopedisi.gov.tr/bilgi/harf-devrimi/?pdf=3622#page=2']
  const names=t(['1919 · Millî Mücadele','1925 · Kastamonu gezisi','1928 · Harf Devrimi'],['1919 · National struggle','1925 · Kastamonu tour','1928 · Alphabet reform'])
  let path=0,i=0,timer
  host.innerHTML=`${travel?choose(names,t('Gezi','Journey'),'tour'):''}<div class="ed-grid"><aside></aside><article></article></div>`
  function halt(){clearInterval(timer);timer=null}
  function draw(){
   const list=travel?paths[path]:battles,[name,,,date,story]=list[i]
   q('aside').innerHTML=relief(list,i,travel)+`<small>${travel?t('Seçilmiş duraklar düz çizgilerle bağlanır.','Selected stops are connected by straight lines.'):t('Her harekât için bir temsilî odak işaretlendi.','Each marker represents one theatre or operation.')}</small>`
   q('article').innerHTML=`<small>${seq(i)} / ${list.length}　·　${date?(travel?'1919 · ':'')+date:names[path]}</small><h3>${name}</h3>${story?`<p>${story}</p>`:''}${choose(list.map(x=>x[0]),t('Konum','Location'),'mark')}<div class="ed-actions"><button id="advance">${t('İlerle','Next')} →</button>${travel?`<button id="ride">${timer?t('Durdur','Stop'):t('Rotayı oynat','Play route')}</button>`:''}</div>${link(travel?refs[path]:ataReading.bio[1],t('Kaynak','Source'))}`
   function focus(n){halt();i=n%list.length;draw()}
   host.querySelectorAll('[data-pin]').forEach(btn=>btn.onclick=()=>focus(+btn.dataset.pin))
   q('#mark').value=i;q('#mark').onchange=e=>focus(+e.target.value)
   q('#advance').onclick=()=>focus(i+1)
   if(travel)q('#ride').onclick=()=>{
    if(timer){halt();draw();return}
    if(i===list.length-1)i=0
    timer=setInterval(()=>{if(++i===list.length-1)halt();draw()},1700);draw()
   }
  }
  if(travel)q('#tour').onchange=e=>{halt();i=0;path=+e.target.value;draw()}
  draw();return halt
 }
 function models(host,q,k){
  const lab=k===4,build=k===11
  const info=lab?[
   [-1,t('Cep saati','Pocket watch'),t('10 Ağustos 1915’te Conkbayırı’nda bir şarapnel parçası Mustafa Kemal’in cebindeki saati parçaladı. Model, bir cep saatinin iç katmanlarını gösterir.','At Chunuk Bair on 10 August 1915 shrapnel struck his pocket watch. Explore the layers of a period watch.')],
   [-2,t('Baston','Cane'),t('Müzelerde korunan bastonlarının sap, bilezik ve gövde ayrıntılarını incele.','Explore the handle, collar and shaft typical of his surviving canes.')],
   [-3,t('Tespih','Prayer beads'),t('Tanelerin dizilişini, imameyi ve püskülü döndürerek incele.','Rotate to inspect the beads, terminal piece and tassel.')]
  ]:build?[
   [7,'1944–1945',t('Rasattepe düzleştirildi. Aslanlı Yol’un istinat duvarları yapıldı.','Rasattepe was levelled and the retaining walls built.')],
   [7,'1945–1950',t('Mozole temelleri ve taşıyıcı yapı yükseldi. Çevredeki binaların yapımına başlandı.','Foundations, structural work and adjoining buildings took shape.')],
   [7,'1950',t('Yaklaşım yolları, tören meydanı, basamaklar ve taş kaplamalar üzerinde çalışıldı.','Crews worked on access roads, paving, steps and stone facing.')],
   [7,'1950–1953',t('Şeref Holü ve çevre düzenlemesi tamamlandı. Naaş 10 Kasım 1953’te taşındı.','The Hall of Honour and landscaping were completed. The transfer took place on 10 November 1953.')]
  ]:[
   [5,'Çankaya',t('1921’den 1932’ye kadar kullanılan bağ evi.','The vineyard house served as a residence from 1921 to 1932.')],
   [8,'Çankaya · '+t('Çalışma odası','Study'),t('Köşk hem konut hem çalışma mekânıydı. Kütüphane ve çalışma masasına yaklaş.','The house doubled as an office. Move towards the library and desk.')],
   [9,'Çankaya · '+t('Yemek odası','Dining room'),t('Sofra sohbetlerinde siyaset, dil ve tarih tartışılırdı.','Dinner discussions touched on politics, language and history.')],
   [6,'Dolmabahçe',t('1927’de İstanbul’a döndüğünde sarayda kaldı.','He stayed at the palace on his return to Istanbul in 1927.')],
   [10,'Dolmabahçe · '+t('Muayede Salonu','Ceremonial Hall'),t('Devlet törenlerinin yapıldığı salonda yüksek sütunlara ve avizeye bak.','Look at the columns and chandelier of the ceremonial hall.')],
   [11,'Dolmabahçe · 71',t('Atatürk 10 Kasım 1938 sabahı saat 09.05’te bu odada hayata veda etti.','Atatürk died in this room at 9.05 a.m. on 10 November 1938.')]
  ]
  let item,amb,i=0,angle=0
  function stop(){item?.dispose();item=null;amb?.close();amb=null}
  function draw(){
   stop()
   angle=0
   const [id,title,copy]=info[i]
   const url=build?'https://www.anitkabir.tsk.tr/02_insaasi/insaat_asamalari.html':lab?i?'https://akmb.gov.tr/wp-content/uploads/2025/07/12-asli-sagiroglu-nevin-melisa-gundogdu-1.pdf':'https://www.anitkabir.tsk.tr/03_muzeler/panoramalar_ve_yagli_boya_tablolar.html':i<3?'https://okuldisiogrenme.eba.gov.tr/mekan-detay/cumhurbaskanligi-ataturk-muze-kosku-1937':'https://www.tursab.org.tr/apps/OldFiles/yayin/95/kasim_tursab_95_551233.pdf#page=10'
   host.innerHTML=`<div class="ed-grid"><aside><canvas class="memory3" tabindex="0" aria-label="${title}"></canvas><div class="ed-actions">${[-2,-1,1,2].map((n,j)=>`<button data-step="${n}" aria-label="${t(['Sola','Yaklaş','Uzaklaş','Sağa'],['Left','Closer','Further','Right'])[j]}">${['↶','＋','−','↷'][j]}</button>`).join('')}${id===-1?`<button id="gears">${t('Katmanlar','Layers')}</button>`:''}<button aria-pressed="false" id="space">♫ ${t('Ortam','Ambience')}</button></div></aside><article>
   <small>${seq(i)} / ${info.length}　·　${t('Temsili 3B model · ölçeksiz','Illustrative 3D model · not to scale')}</small><h3>${title}</h3><p>${copy}</p>${choose(info.map(x=>x[1]),t('Görünüm','View'),'scene')}<div class="ed-actions"><button id="stepScene">${t('İlerle','Next')} →</button>${link(url,t('Kaynak','Source'))}</div></article></div>`
   q('#scene').value=i;q('#scene').onchange=e=>{i=+e.target.value;draw()}
   q('#stepScene').onclick=()=>{i=(i+1)%info.length;draw()}
   try{item=window.openDiorama(q('canvas'),id,i)}catch{
    q('aside').innerHTML=`<img class="caseFile" src="${collection}m${k}-${i}.jpg" alt="${title}"><p>${t('3B görünüm için WebGL gerekiyor.','The model requires WebGL.')}</p>`;return
   }
   host.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{const n=+b.dataset.step;item.move(n);if(Math.abs(n)===2)angle-=n*.15;amb?.turn(angle)})
   if(id===-1)q('#gears').onclick=e=>{e.currentTarget.classList.toggle('split');item.split(+e.currentTarget.classList.contains('split'))}
   q('#space').onclick=e=>{if(amb){amb.close();amb=null}else amb=soundscape(lab?3:build?7:[5,3,4,6,0,1][i]);e.currentTarget.setAttribute('aria-pressed',!!amb)}
  }
  draw();return stop
 }


 function dailyTerm(box){
  const day=dateSeed(),[answer,hint,gloss]=dailyWords[day%dailyWords.length]
  const saved=get('terms',{})||{}
  const valid=s=>typeof s==='string'&&s.length===answer.length&&/^[A-ZİĞŞÇÖÜ]+$/.test(s)
  const tries=saved.day===day&&Array.isArray(saved.list)?saved.list.filter(valid).slice(0,5):[]
  const at=s=>box.querySelector(s)
  function score(word){
   const rest=answer.split('')
   const marks=[...word].map((c,i)=>{if(c===rest[i]){rest[i]=null;return '✓'}return ''})
   return [...word].map((c,i)=>{
    const j=rest.indexOf(c)
    if(!marks[i]&&j>=0){marks[i]='↔';rest[j]=null}
    return `<b>${c}<small>${marks[i]||'–'}</small></b>`
   }).join('')
  }
  function draw(){
   const solved=tries.includes(answer),done=solved||tries.length>=5
   box.innerHTML=`<div class="ed-grid"><aside><small>${t('Günün tarih terimi','Daily Turkish term')} · ${tries.length}/5</small><h3>${t(hint,gloss)}</h3><p>${answer.length} ${t('harf · sözcüğü tahmin et','letters · guess the Turkish word')}</p>
    ${done?`<h4>${solved?'✓ ':''}${answer}</h4><small>${t('Yeni terim İstanbul saatiyle gece yarısında.','New term at midnight in Istanbul.')}</small>`:`<form class="ed-actions"><input class="guessTerm" name="term" autocomplete="off" lang="tr" maxlength="${answer.length}" aria-label="${t('Tahmin','Guess')}" required><button>${t('Dene','Try')}</button></form><p role="status"></p>`}</aside>
    <article><p>${t('✓ Doğru yerde　↔ Başka yerde　– Yok','✓ In place　↔ Elsewhere　– Absent')}</p>${tries.map(w=>`<div class="termLine" dir="ltr">${score(w)}</div>`).join('')}</article></div>`
   if(!done)at('form').onsubmit=e=>{
    e.preventDefault()
    const w=at('input').value.trim().toLocaleUpperCase('tr')
    if(!valid(w)||tries.includes(w)){at('[role=status]').textContent=t('Aynı uzunlukta farklı bir sözcük dene.','Try another word of the indicated length.');return}
    tries.push(w);set('terms',{day,list:tries});draw();at('input')?.focus()
   }
  }
  draw()
 }
 function fieldGame(box,game,done){
  const shuffle=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])
  const pick=a=>shuffle(a).slice(0,5)
  const labels=t(['Bir beylerbeyinin atanması','Okyanus kıyılarının haritalanması','Tuzla işçileri için vergi kararı','İlk Osmanlı anayasasının ilanı','Meclis çalışma yılının açılması','Millî marşın resmî yayımı','Millî Mücadele basını','Samsun’a çıkışın Nutuk’ta anlatılması'],['A provincial appointment','Charting ocean coasts','Taxes on salt workers','The first Ottoman constitution','Opening of a parliamentary year','Official publication of the national anthem','The national struggle in the press','Recounting the landing at Samsun in Nutuk'])
  const docs=documentsData.slice(0,8).map((d,j)=>({img:d.img,year:d.year,src:d.source,title:EN?d.enTitle:d.title,clue:EN?d.enModern:d.modern,info:EN?d.enInfo:d.info,event:labels[j]}))
  const photos=ataPhotos.filter(x=>/^(?:\d\d\.){0,2}\d{4}$/.test(x.date)).map(x=>({img:'ata/'+x.key+'.webp',year:+x.date.slice(-4),src:x.url,title:x.title[+EN]}))
  const bank=game===1?docs:[...docs,...photos],rounds=game===7?shuffle([...pick(docs).slice(0,2),...pick(photos).slice(0,3)]):pick(docs)
  const points=[['İzmir',27.14,38.43],['Ankara',32.85,39.94],['Selânik',22.94,40.62],['Şam',36.29,33.51],['Kahire',31.23,30.04],['Saraybosna',18.42,43.86],['Trabzon',39.72,41],['İstanbul',28.98,41.01],['Halep',37.16,36.2],['Erzurum',41.27,39.9]]
  const places=game===8?[points[0],points[3],points[4],points[5],points[6]]:[points[1],points[2],points[4],points[8],points[9]]
  const regions=t(['Aydın Vilayeti · İzmir','Şam','Kahire','Bosna Vilayeti · Saraybosna','Trabzon Vilayeti · Trabzon'],['Aydın Vilayet · İzmir','Damascus','Cairo','Bosnia Vilayet · Sarajevo','Trabzon Vilayet · Trabzon'])
  const hints=t(['İç Anadolu’da, Kızılırmak’ın batısında','Ege’nin kuzey kıyısında','Nil üzerinde, deltanın güney ucunda','Şam’ın kuzeyinde, Anadolu’nun güneyinde','Doğu Anadolu’da, en doğudaki işaret'],['Central Anatolia, west of the Kızılırmak','Northern Aegean coast','On the Nile at the head of the delta','North of Damascus, south of Anatolia','Eastern Anatolia, the easternmost marker'])
  const order=shuffle([0,1,2,3,4]),loot=pick(samples.map((_,j)=>j))
  let turn=0,score=0
  function ask(){
   if(turn===5){done(score);return}
   const target=order[turn],d=rounds[turn],doc=game===1,map=game===2||game===8
   const label=row=>doc?row.event:row.year
   const opts=shuffle([label(d),...shuffle([...new Set(bank.map(label))].filter(x=>x!==label(d))).slice(0,3)])
   const choices=opts.map((a,j)=>`<button data-guess="${j}" class="ed-row" ${doc?'disabled':''}>${a}</button>`).join('')
   const clues=doc?`<details class="evidence"><summary>${t('İpucunu incele','Inspect clue')}</summary><p>${d.clue}</p><small>${d.year} · ${d.title}</small></details>`:''
   box.innerHTML=`<small>${seq(turn)} / 05　·　${score} ${t('doğru','correct')}</small><div class="ed-grid"><aside>${map?relief(places,-1):`<img class="caseFile" src="${d.img}" alt="${t('Arşiv görüntüsü','Archive image')}">`}</aside><article>
   ${map?game===8?`<h4>${regions[target]}</h4><p>${t('Şehri veya vilayet merkezini haritada işaretle.','Mark the city or provincial capital on the map.')}</p>`:`<h4>${sampleNames[loot[turn]]}</h4><p>${hints[target]}</p><small>${t('Kurgusal saklama yerini seç.','Pick the fictional hiding place.')}</small>`:`<h4>${doc?t('Belge hangi olaya ışık tutuyor?','What does this document record?'):t('Hangi yıl?','Which year?')}</h4>${clues}${choices}`}
   <div role="status"></div></article></div>`
   const buttons=[...box.querySelectorAll(map?'[data-pin]':'[data-guess]')]
   if(doc)box.querySelector('details').ontoggle=()=>{if(box.querySelector('.evidence[open]'))buttons.forEach(b=>b.disabled=false)}
   buttons.forEach((b,j)=>b.onclick=()=>{
    const right=map?target:opts.indexOf(label(d))
    buttons.forEach(x=>x.disabled=true);buttons[right].setAttribute('aria-pressed','true')
    if(j===right)score++
    const out=box.querySelector('[role=status]')
    out.innerHTML=`<p>${j===right?'✓':'×'} ${map?places[target][0]:d.year+' · '+link(d.src,d.title)}</p>${game===2?`<img class="found" src="vault/${samples[loot[turn]]}.webp" alt="${sampleNames[loot[turn]]}">`:doc?`<p>${d.info}</p>`:''}<button>${t('İlerle','Continue')} →</button>`
    out.querySelector('button').onclick=()=>{turn++;ask()}
    if(doc)box.querySelector('details').ontoggle=null
   })
  }
  ask()
 }

 function court(h,q){
  const categories=t(['Taht ve aile','Sarayda özel hayat','Devlet adamları','Bilim, denizcilik ve mimari','Tuğralar ve belgeler'],['Throne and family','Private lives','Statesmen','Science, sea and architecture','Monograms and documents'])
  const figures=[
   ['Çandarlı Halil Paşa','1439–1453','II. Murad ve II. Mehmed dönemlerinde sadrazamlık yaptı. İstanbul’un fethinden sonra görevden alındı.','Grand vizier under Murad II and Mehmed II. Dismissed after the conquest.','candarli-halil-pasa'],
   ['Sokullu Mehmed Paşa','1565–1579','Kanûnî, II. Selim ve III. Murad devirlerinde sadrazamdı. Don ve Volga arasında kanal projesi gündeme geldi.','Served three sultans. The Don–Volga canal project was pursued during his tenure.','sokullu-mehmed-pasa'],
   ['Köprülü Mehmed Paşa','1656–1661','IV. Mehmed döneminde sadrazam oldu. Boğaz ablukasını kaldırmak için deniz seferleri düzenlendi.','Grand vizier under Mehmed IV. Naval campaigns sought to break the blockade of the Dardanelles.','koprulu-mehmed-pasa']
  ]
  h.innerHTML=`${choose(categories,titles[3])}<div id="dyn"></div>`
  function show(){
   const i=+q('#pickOne').value,r=q('#dyn')
   if(i===2){r.innerHTML=figures.map(([n,d,a,b,s])=>`<h4>${n} · ${d}</h4><p>${t(a,b)} ${link('https://islamansiklopedisi.org.tr/'+s,'TDV')}</p>`).join('');return}
   if(i===4){r.innerHTML=`<img class="ed-sign" alt="Tuğra" src="tugra.svg"><h3>Kanûnî Sultan Süleyman</h3><p>${t('Üstte üç tuğ, solda iç içe iki beyze bulunur. Alt kısımdaki sere hükümdarın ve babasının adını içerir.','Three shafts rise above two loops on the left. The base bears the names of the sultan and his father.')}</p>${go('records')} ${go('vault')} ${go('script')}`;return}
   if(i===3){r.innerHTML=luminaries.map(([n,years,a,b,slug,,p,,en])=>`<details><summary>${n} · ${t(a,b)}</summary><p>${t(p,en)}</p>${link('https://islamansiklopedisi.org.tr/'+slug,'TDV')}</details>`).join('')+go('masters');return}
   r.innerHTML=choose(dynasty.map(x=>x.name),titles[3],'monarch')+'<article></article>'
   function profile(){
    const j=+q('#monarch').value,k=dynasty[j]
    q('article').innerHTML=`<div class="ed-king">${picture(j)}<div><small>${k.years}</small><h3>${k.name}</h3></div></div><p>${i?courtLives[j][EN?3:2]:k.intro}</p>
    ${i?go('court'):go('tree')} ${go('king'+j,k.name)} ${link(i?courtLives[j][4]:k.url,t('Kaynak','Source'))}
    <h4>${t('Taht sırası · ilk cülûsa göre','Succession by first accession')}</h4>${[j-1,j+1].filter(n=>dynasty[n]).map(n=>`<button data-monarch="${n}">${dynasty[n].name}</button>`).join(' ')}`
    r.querySelectorAll('[data-monarch]').forEach(b=>b.onclick=()=>{q('#monarch').value=b.dataset.monarch;profile()})
   }
   q('#monarch').onchange=profile;profile()
  }
  q('select').onchange=show;show()
 }


 function biography(h,q){
  const stops=[['Selânik',22.94,40.64],['Manastır',21.33,41.03],['Şam',36.29,33.51],['Sofya',23.32,42.7],['Gelibolu',26.27,40.27],['Muş',41.49,38.74],['Samsun',36.34,41.29],['Sivas',37.02,39.75],['Ankara',32.85,39.94],['Dumlupınar',29.98,38.86],['Ankara',32.85,39.94],['Çankaya',32.86,39.89],['Ankara',32.85,39.94],['Dolmabahçe',29,41.03]]
  const rows=[...ataStory.life,...ataStory.ideas,...ataStory.personal]
  h.innerHTML=`${choose(rows.map(r=>r[1]+' · '+r[4]),titles[4])}<div class="ed-grid"><aside></aside><article></article></div>
  <h4>${t('Belgeye sor','Check the evidence')}</h4>
  ${[[t('19 Mayıs doğum kaydında mı?','Is 19 May a documented birthday?'),t('Doğum yılı 1881. Gün ve ay kesin olarak bilinmiyor.','The year is 1881. The day and month remain uncertain.'),'bio'],
  [t('Anıtkabir’e 1938’de mi defnedildi?','Was he interred at Anıtkabir in 1938?'),t('Önce Ankara Etnografya Müzesi’nde geçici kabre kondu. Anıtkabir’in inşası 1944’te başladı. Naaşı 10 Kasım 1953’te taşındı.','A temporary tomb at the Ethnography Museum preceded Anıtkabir. Construction began in 1944. The transfer took place on 10 November 1953.'),'burial'],
  [t('Atatürk’ün el yazılarını nerede görebilirim?','Where can I see his handwriting?'),t('Medeni Bilgiler ve M. Kemal Atatürk’ün El Yazıları derlemesinde.','See the collected notes for Medeni Bilgiler.'),'civ']].map(([a,b,k])=>`<details><summary>${a}</summary><p>${b} ${link(ataReading[k][1],ataReading[k][0])}</p></details>`).join('')}
  <div class="ed-actions">${go('ataturk')}${sub(2)}<button id="remember">10 Kasım · 09.05</button></div><div id="silence" role="status"></div>`
  function show(){
   const i=+q('select').value,[,date,img,refs,title,lead,...body]=rows[i],photo=ataPhotos.find(r=>r.key===img),place=stops[i]
   q('aside').innerHTML=`<img class="ed-photo" src="ata/${img}.webp" alt="${esc(photo?.title[+EN]||title)}"><small>${photo?link(photo.url,photo.credit+' · '+photo.license):''}</small>${place?geo(place[1],place[2],place[0]):''}`
   q('article').innerHTML=`<small>${date}</small><h3>${title}</h3><h4>${lead}</h4>${body.map(p=>`<p>${p}</p>`).join('')}<small>${refs.split(' ').map(k=>ataReading[k]?link(ataReading[k][1],ataReading[k][0]):ataLaws[k]?link(ataLaws[k],'TBMM'):null).filter(Boolean).join(' · ')}</small>`
  }
  let clock
  q('select').onchange=show;show()
  q('#remember').onclick=()=>{
   clearInterval(clock)
   let n=60
   const tick=()=>{if(!n)clearInterval(clock);q('#silence').textContent=n?`${t('Saygı duruşu','Silence in remembrance')} · ${n--} s`:'1881 — 1938'}
   tick();clock=setInterval(tick,1000)
  }
  return ()=>clearInterval(clock)
 }
 const samples=['sikke','mezar','lamp','hat','candle','tile','bowl','watch','seat','stamp','jewel','firin']
 const sampleNames=t(['Sikke','Mezar taşı','Kandil','Tuğra','Şamdan','Çini','Kâse','Cep saati','Sedir','Mühür','Bilezik','Fırın'],['Coin','Gravestone','Lamp','Monogram','Candlestick','Tile','Bowl','Watch','Divan','Seal','Bracelet','Kiln'])
 async function vector(src){
  const img=new Image()
  img.src=src;await img.decode()
  const c=document.createElement('canvas');c.width=c.height=16
  const g=c.getContext('2d')
  g.drawImage(img,0,0,16,16)
  return g.getImageData(0,0,16,16).data
 }
 function research(h,q){
  const texts=documentsData.filter(d=>d.original&&d.modern)
  const model=historyModel??=createModel()
  h.innerHTML=`<div class="ed-grid"><article><h3>${titles[9]}</h3>
  <form><input type="search" required maxlength="200" placeholder="${t('İstanbul ne zaman fethedildi?','When was Constantinople taken?')}" aria-label="${titles[9]}">
  <div class="ed-actions">${choose(t(['Kısa','Ayrıntılı'],['Brief','Detailed']),t('Düzey','Level'))}<button>${t('Sor','Ask')}</button></div></form><div id="hits" aria-live="polite"></div>
  <div id="deviceVoice"></div><div id="lexicon"></div>${go('guide',t('Sesle sor ve dinle','Voice questions and answers'))}</article><aside>
  <h4>${t('Eser fotoğrafı karşılaştır','Compare an object photo')}</h4>
  <p>${t('Görsel cihazda kalır. Renk ve şekil bakımından arşivdeki en yakın üç örneği gösterir. Eserin kimliği veya özgünlüğü doğrulanmaz.','The image stays on this device. Compare colour and shape with three close matches. This cannot authenticate an object.')}</p>
  <input type="file" accept="image/*" aria-label="${t('Fotoğraf seç','Choose a photo')}"><div id="matches" role="status"></div>${go('vault')}
  <h4>${t('Osmanlıca okuma','Ottoman reading')}</h4>
  ${choose(texts.map(d=>d[EN?'enTitle':'title']),titles[9],'docSelect')}<div id="gloss"></div>${go('script')}
  </aside></div>`
  const releaseVoice=voiceTools(q('#deviceVoice'),q)
  localReading(q('#lexicon'))
  function ask(){
   const hits=model(q('input').value)
   q('#hits').innerHTML=hits.slice(0,+q('select').value?3:1).map(d=>`<h4>${esc(d.title)}</h4><p>${esc(+q('select').value?d.answer:d.answer.split(/(?<=[.!?])\s+(?=[A-ZİŞÇÖÜ])/)[0])}</p><small>${link(d.url,t('Kaynak','Source'))}</small> ${go(d.key,t('İncele','Read'))}`).join('')||t('Arşivde eşleşme yok. Başka bir isim veya yıl dene.','No match. Try a name or year.')
  }
  q('form').onsubmit=e=>{e.preventDefault();ask()};q('select').onchange=ask
  function gloss(){
   const d=texts[+q('#docSelect').value]
   q('#gloss').innerHTML=d?`<p dir="auto">${esc(d.original)}</p><p>${esc(d[EN?'enModern':'modern'])}</p>${link(d.source,t('Belge','Document'))}`:''
  }
  q('#docSelect').onchange=gloss;gloss()
  let serial=0
  q('[type=file]').onchange=async e=>{
   const f=e.target.files[0],out=q('#matches'),run=++serial
   if(!f)return
   if(f.size>10000000){out.textContent=t('En fazla 10 MB','10 MB maximum');return}
   const url=URL.createObjectURL(f)
   try{
    out.textContent='…'
    const a=await vector(url),rank=await Promise.all(samples.map(async(k,i)=>{
     const v=await vector('vault/'+k+'.webp')
     return [i,v.reduce((s,n,j)=>s+Math.abs(a[j]-n),0)]
    }))
    if(serial===run)out.innerHTML=rank.sort((a,b)=>a[1]-b[1]).slice(0,3).map(([i])=>`<figure><img alt="" src="vault/${samples[i]}.webp"><figcaption>${sampleNames[i]}</figcaption></figure>`).join('')
   }catch{out.textContent=t('Görsel açılamadı. JPG veya PNG dene.','Image unavailable. Try JPG or PNG.')}finally{URL.revokeObjectURL(url)}
  }
  return ()=>{serial++;releaseVoice?.()}
 }


 const dailyWords=[
 ['AKÇE','Gümüş para','Silver currency'],['BERAT','Görev veya imtiyaz belgesi','Patent of office'],['TUĞRA','Padişahın işareti','Sultan’s monogram'],['DİVAN','Devlet işlerinin görüşüldüğü kurul','Imperial council'],['ÇİNİ','Sırlı bezeme levhası','Glazed decorative tile'],['KAFTAN','Uzun dış giysi','Long outer robe'],['FERMAN','Hükümdar buyruğu','Imperial edict'],['LONCA','Esnaf teşkilatı','Craft guild'],['SANCAK','Bayrak ve yönetim birimi','Banner and province'],['KADIRGA','Kürekli savaş gemisi','Oared warship'],['YAZMA','Elle çoğaltılan kitap','Handwritten volume'],['VAKIF','Geliri bir amaca ayrılan kurum','Charitable foundation'],
 ['MEDRESE','Yüksek dinî eğitim kurumu','College of religious learning'],['SİPAHİ','Atlı asker','Cavalry soldier'],['KETHÜDA','Bir topluluğun işlerini yürüten vekil','Steward or guild representative'],
 ['RUMELİ','Osmanlı’nın Avrupa’daki toprakları','Ottoman lands in Europe'],['İMARET','Yemek dağıtılan hayır kurumu','Public kitchen'],['MEHTER','Osmanlı askerî müzik topluluğu','Ottoman military band'],
 ['MİNYATÜR','Yazma eserlerde ince işçilikli resim','Illustration in a manuscript'],['TİMAR','Hizmet karşılığında ayrılan vergi geliri','Tax revenue assigned for service'],['KADI','Mahkemede hüküm veren görevli','Judge'],
 ['SALTANAT','Hükümdarlık makamı','Sovereign rule'],['VEZİR','Divanda görev alan üst düzey devlet adamı','High minister of the imperial council'],['ELÇİ','Devletini başka bir ülkede temsil eder','Diplomatic envoy'],
 ['SADRAZAM','Padişahın başvekili','Grand vizier'],['ARŞIN','Eski uzunluk ölçüsü','Old unit of length'],['OKKA','Eski ağırlık ölçüsü','Old unit of weight'],
 ['TERSANE','Gemi inşa edilen yer','Shipyard'],['DARPHANE','Sikke basılan yer','Mint'],['SEFER','Ordunun çıktığı askerî yolculuk','Military campaign'],
 ['HATTAT','Güzel yazı sanatçısı','Calligrapher'],['TEZHİP','Altınla el yazması süsleme sanatı','Manuscript illumination'],['HİSAR','Savunma amaçlı kale','Fortress'],
 ['ENDERUN','Sarayın iç teşkilatı ve okulu','Inner palace school'],['KERVAN','Birlikte yol alan tüccar kafilesi','Travelling group of merchants'],['MECLİS','Temsilcilerin karar aldığı kurul','Assembly of representatives']
 ]
 const dateSeed=()=>Math.floor(Date.parse(new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Istanbul'}))/86400000)

 function blueprint(box){
  const paths=[
   'M60 209H360V221H60Z',
   'M96 115H118V209H96ZM275 115H297V209H275ZM145 115H160V209H145ZM242 115H257V209H242Z',
   'M105 115Q122 74 152 114Q200 50 250 114Q275 73 288 115',
   'M105 99V79H288V99Z',
   'M108 79Q196 -53 285 79ZM196 14V5',
   'M113 209V157Q133 118 153 157Q175 118 196 157Q220 118 242 157Q262 118 282 157V209M153 157V209M196 157V209M242 157V209',
   'M322 209V61L318 53H342L338 61V209ZM322 53V35L330 4L338 35V53'
  ]
  let n=0,errors=0
  const order=paths.map((_,j)=>j).sort(()=>Math.random()-.5)
  function draw(){
   box.innerHTML=`<div class="ed-grid"><div><svg class="ed-plan" viewBox="0 0 420 240" aria-label="${t('Cami kesiti','Mosque cross-section')}">${paths.map((d,i)=>`<path d="${d}" opacity="${i<n?1:.13}"/>`).join('')}</svg>
   <small>${t('Temsili kesit','Illustrative section')} · ${n} / 7</small></div><article>
   ${n<7?`<h4>${t('Sıradaki yapı öğesini bul','Choose the next element')}</h4><p>${buildSteps[n][EN?3:2]}</p><div class="ed-actions">${order.filter(j=>j>=n).map(j=>`<button data-part="${j}">${buildSteps[j][+EN]}</button>`).join('')}</div>`:
    `<h3>${t('Yapı tamamlandı','Building complete')}</h3>${go('build',t('3B aşamaları izle','View 3D stages'))}<button id="restartPlan">${t('Yeniden','Restart')}</button>`}
    <p role="status">${t('Yanlış deneme','Mistakes')} · ${errors}</p></article></div>`
   box.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>{
    if(+b.dataset.part===n){n++;draw()}
    else {b.disabled=true;box.querySelector('[role=status]').textContent=t('İpucunu yeniden oku. ','Read the clue again. ')+t('Yanlış deneme','Mistakes')+' · '+(++errors)}
   })
   const retry=box.querySelector('#restartPlan')
   if(retry)retry.onclick=()=>blueprint(box)
  }
  draw()
 }
 function localReading(box){
  const words=window.ottomanLexicon||[]
  const foldWord=s=>fold(s).replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[َ-ْـ]/g,'')
  box.innerHTML=`<h4>${t('Sözcük çözümle','Look up a word')}</h4><label>${t('Osmanlıca veya Latin harfleriyle yaz','Type in Ottoman or Latin script')}<input type="search" dir="auto" maxlength="160" placeholder="استقلال · istiklâl"></label><p aria-live="polite"></p>`
  const input=box.querySelector('input')
  input.oninput=()=>{
   const entries=input.value.trim().split(/[^\p{L}\p{M}]+/u).filter(Boolean).slice(0,20)
   box.querySelector('p').textContent=entries.map(w=>{
    const term=words.find(a=>a.slice(0,2).some(x=>foldWord(w)===foldWord(x)))
    return term?`${term[0]} · ${term[1]} → ${term[EN?3:2]}`:w+' · '+t('sözlükte yok','not in glossary')
   }).join('\n')
  }
 }
 function voiceTools(box,q){
  const synth=window.speechSynthesis
  if(!synth)return
  box.innerHTML=`<div class="ed-actions"><select aria-label="${t('Cihazdaki sesler','Device voices')}"></select><button type="button">${t('Yanıtı dinle','Listen to answer')}</button></div><small role="status"></small>`
  const sel=box.querySelector('select'),play=box.querySelector('button'),msg=box.querySelector('small')
  let voices=[],speech
  function load(){
   voices=synth.getVoices().filter(v=>v.localService&&v.lang.toLowerCase().startsWith(EN?'en':'tr'))
   sel.innerHTML=options(voices.map(v=>v.name))
   sel.hidden=!voices.length
   play.disabled=!voices.length
   msg.textContent=voices.length?'':t('Bu cihazda çevrimdışı okuma sesi bulunamadı.','No offline voice available on this device.')
  }
  load();synth.addEventListener('voiceschanged',load)
  const stop=()=>{if(speech){speech.onend=speech.onerror=null;synth.cancel();speech=null};play.textContent=t('Yanıtı dinle','Listen to answer')}
  play.onclick=()=>{
   if(speech)return stop()
   const p=q('#hits p')
   if(!p){msg.textContent=t('Önce bir soru sor.','Ask a question first.');return}
   msg.textContent=''
   speech=new SpeechSynthesisUtterance(p.textContent)
   speech.voice=voices[+sel.value];speech.lang=speech.voice.lang
   speech.onend=speech.onerror=stop;play.textContent=t('Durdur','Stop');synth.speak(speech)
  }
  return ()=>{stop();synth.removeEventListener('voiceschanged',load)}
 }


 function games(h,q){
  const names=t(['İmparatorluğu yönet','Tarih dedektifi','Kaybolan eserler','Mimar Sinan’ın çırağı','Osmanlı tüccarı','Günün tarih terimi','Bu kim?','Hangi yıl?','Harita yarışması','İki cihazda yarış'],['Rule the empire','History detective','Lost objects','Architect’s apprentice','Caravan routes','Daily word','Who is this?','Which year?','Map challenge','Two-device quiz'])
  h.innerHTML=`${choose(names,titles[7])}<section id="playground"></section><div class="ed-actions">${go('gamehub')}${go('duel')}</div>`
  const box=q('#playground')
  let end
  function play(){
   end?.();end=null
   const game=+q('#pickOne').value
   let i=0,score=0
   function finish(){
    const best=Math.max(score,+get('best'+game,0)||0)
    set('best'+game,best)
    box.innerHTML=`<h3>${score} / 5</h3><p>${t('Rekor','Best')} · ${best}</p><button>${t('Tekrar oyna','Play again')}</button>`
    box.querySelector('button').onclick=play
   }
   if(!game){
    const labels=t(['Hazine','Diplomasi','Savunma','Refah'],['Treasury','Diplomacy','Defence','Welfare'])
    let stats=[60,50,45,55]
    const situations=[
     ['Kıtlık','Famine','Tahıl dağıt','Distribute grain',[-22,0,-3,25],'İthal et','Import',[-10,9,0,9]],
     ['Sınır krizi','Border crisis','Elçi gönder','Send envoys',[-6,18,-6,3],'Kaleleri güçlendir','Fortify',[-16,-6,25,-5]],
     ['Limanlar','Ports','Gümrüğü artır','Raise tariffs',[25,-12,0,-9],'Ticaret antlaşması','Trade treaty',[10,12,0,6]],
     ['Sefer masrafı','Campaign costs','Vergi topla','Collect taxes',[18,0,10,-20],'Ateşkes','Truce',[-5,14,-10,10]],
     ['İmar','Rebuilding','Su kemeri','Aqueduct',[-19,0,0,26],'Tersane','Shipyard',[-15,4,22,0]]
    ]
    function reign(){
     const v=situations[i]
     box.innerHTML=`<small>${t('Kurgu · 5 karar · her ölçütü 40 ve üzerinde tut','Fiction · 5 decisions · keep each measure at 40 or higher')}</small>
      <h3>${v?t(v[0],v[1]):stats.every(x=>x>=40)?t('Denge sağlandı','Balanced'):t('Denge bozuldu','Unbalanced')}</h3>${labels.map((s,j)=>`<label class="ed-stat">${s}<progress max="100" value="${stats[j]}"></progress>${stats[j]}</label>`).join('')}
      ${v?[2,5].map(k=>`<button data-policy="${k}" class="ed-row">${t(v[k],v[k+1])} <small>${v[k+2].map((n,j)=>n?labels[j]+' '+(n>0?'+':'')+n:'').filter(Boolean).join(' · ')}</small></button>`).join(''):'<button id="restartRule">'+t('Tekrar','Restart')+'</button>'}`
     if(!v){q('#restartRule').onclick=play;return}
     box.querySelectorAll('button').forEach(b=>b.onclick=()=>{stats=stats.map((n,j)=>Math.max(0,Math.min(100,n+v[+b.dataset.policy+2][j])));i++;reign()})
    }
    reign();return
   }
   if(game===3)return blueprint(box)
   if(game===4){
    box.innerHTML=`<img class="ed-banner" alt="" src="${'sea'}.webp"><h3>${names[game]}</h3><p>${t('Alım satım yaparak 180 akçeye ulaş.','Trade your way to 180 akçe.')}</p>${go('trade',t('Başla','Start'))}`;return
   }
   if(game===5)return dailyTerm(box)
   if([1,2,7,8].includes(game))return fieldGame(box,game,n=>{score=n;finish()})
   if(game===9){end=peer(box);return}
   const shuffle=arr=>arr.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])
   const bank=dynasty,label=j=>bank[j].name
   const pool=shuffle(bank.map((_,j)=>j))
   function turn(){
    if(i===5)return finish()
    const n=pool[i],a=bank[n]
    const picks=shuffle([n,...shuffle(pool.filter(j=>label(j)!==label(n)&&pool.find(k=>label(k)===label(j))===j)).slice(0,3)])
    const prompt=picture(n)+'<p>'+a.years+' · '+t('Temsili portre','Illustrative portrait')+'</p>'
    box.innerHTML=`<small>${seq(i)} / 05　·　${score} ${t('doğru','correct')}</small><div class="ed-grid"><div>${prompt}</div><article>${picks.map(j=>`<button class="ed-row" data-guess="${j}">${label(j)}</button>`).join('')}<div role="status"></div></article></div>`
    box.querySelectorAll('[data-guess]').forEach(b=>b.onclick=()=>{
     box.querySelectorAll('[data-guess]').forEach(x=>x.disabled=true)
     const ok=+b.dataset.guess===n
     if(ok)score++
     q('[role=status]').innerHTML=`<p>${ok?'✓':'×'} ${label(n)}</p><button>${t('İlerle','Continue')} →</button>`
     q('[role=status] button').onclick=()=>{i++;turn()}
    })
   }
   turn()
  }
  q('select').onchange=play;play()
  return ()=>end?.()
 }


 function peer(h){
  const q=s=>h.querySelector(s)
  if(!window.RTCPeerConnection){h.innerHTML=go('duel');return}
  h.innerHTML=`<h4>${t('Aynı ağda iki cihaz','Two devices on one network')}</h4>
  <p>${t('Birinci cihazda davet oluştur. Daveti ikinci cihaza yapıştırıp yanıt üret. Yanıtı birinci cihaza yapıştırıp bağlan. Kodlar ağ bilgisi içerebilir. Yalnızca güvendiğin kişiyle paylaş.','Create an invitation, paste it on the other device and generate a reply. Paste that reply on the first device to connect. Codes may contain network information. Only share with a trusted player.')}</p>
  <textarea aria-label="${t('Bağlantı kodu','Connection code')}" maxlength="16000"></textarea>
  <div class="ed-actions"><button id="offer">${t('Davet oluştur','Invite')}</button><button id="answer">${t('Yanıt üret','Reply')}</button><button id="connect" disabled>${t('Bağlan','Connect')}</button><button id="copyCode">${t('Kopyala','Copy')}</button></div><p role="status"></p>`
  const pc=new RTCPeerConnection({iceServers:[]}),code=q('textarea'),status=q('[role=status]')
  let channel,closed=false,round=0,local=[],remote=[],seed,bus,deadline
  const fail=()=>{if(!closed)status.textContent=t('Kod veya bağlantı geçersiz. Aynı ağda tekrar dene.','Invalid code or connection. Retry on the same network.')}
  const encode=async desc=>{
   status.textContent='…'
   await pc.setLocalDescription(desc)
   await new Promise(resolve=>{
    if(pc.iceGatheringState==='complete')resolve()
    pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')resolve()}
    setTimeout(resolve,4500)
   })
   code.value=btoa(JSON.stringify(pc.localDescription));code.select()
   status.textContent=t('Kodu diğer cihaza ilet.','Pass this code to the other device.')
  }
  // A browser may withhold LAN candidates. In this case a second tab can still join.
  function sameBrowser(offer,host){
   if(!window.BroadcastChannel||offer.sdp.includes('a=candidate:'))return
   status.textContent=t('Bu tarayıcı ağ adresi sunmadı. Daveti aynı tarayıcıdaki diğer sekmeye ilet.','No network address available. Pass the invitation to a second tab in this browser.')
   const id=offer.sdp.match(/a=ice-ufrag:([^\s]+)/)?.[1]
   if(!id)return
   bus=new BroadcastChannel('devlet-tab-'+id)
   const tab={readyState:'open',send:m=>bus.postMessage(m),close:()=>bus.close()}
   const join=()=>{
    channel?.close()
    channel=null
    attach(tab,host)
    tab.onopen()
   }
   bus.onmessage=e=>{
    if(host&&e.data==='join'&&channel!==tab){bus.postMessage('ready');join()}
    else if(!host&&e.data==='ready'&&channel!==tab)join()
    else tab.onmessage?.(e)
   }
   if(!host){bus.postMessage('join');deadline=setTimeout(()=>{if(!closed&&channel!==tab)fail()},8000)}
   return true
  }
  const parse=kind=>{
   const data=JSON.parse(atob(code.value.trim()))
   if(data.type!==kind||typeof data.sdp!=='string')throw Error()
   return {type:kind,sdp:data.sdp}
  }
  const question=i=>campaigns[(i+seed)%campaigns.length]
  function render(){
   const points=x=>x.filter((y,i)=>question(i)[0]===y).length
   if(round===5){
    h.innerHTML=`<h3>${t('Sen','You')} ${points(local)} · ${points(remote)} ${t('Rakip','Opponent')}</h3>${local.map((x,i)=>`<p>${question(i)[1]} · ${question(i)[0]}　${x===question(i)[0]?'✓':'×'}</p>`).join('')}`;return
   }
   h.innerHTML=`<small>${round+1} / 5</small><h3>${question(round)[1]}</h3><div class="ed-actions">${[0,1,2,3].map(d=>question(round+d)[0]).sort((a,b)=>a-b).map(y=>`<button>${y}</button>`).join('')}</div><p></p>`
   h.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    if(channel.readyState!=='open')return
    const year=+b.textContent
    channel.send(JSON.stringify({round,year}));local.push(year)
    h.querySelectorAll('button').forEach(x=>x.disabled=true)
    q('p').textContent=t('Rakip bekleniyor…','Waiting for opponent…')
    advance()
   })
  }
  function advance(){if(local.length>round&&remote.length>round){round++;render()}}
  function attach(c,first){
   if(channel){c.close();return}
   channel=c
   c.onopen=()=>{if(first){seed=Math.floor(Math.random()*7);c.send(JSON.stringify({seed}));render()}}
   c.onmessage=e=>{
    if(typeof e.data!=='string'||e.data.length>100)return
    try{
     const m=JSON.parse(e.data)
     if(!first&&seed==null&&Number.isInteger(m.seed)&&m.seed>=0&&m.seed<7){seed=m.seed;render()}
     else if(seed!=null&&m.round===round&&remote.length===round&&round<5&&campaigns.some(x=>x[0]===m.year)){remote.push(m.year);advance()}
    }catch{}
   }
   c.onclose=()=>{if(channel===c&&!closed&&round<5)h.textContent=t('Bağlantı kapandı.','Connection closed.')}
  }
  pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed')fail()}
  q('#copyCode').onclick=async()=>{code.select();try{await navigator.clipboard.writeText(code.value)}catch{status.textContent=t('Seçili kodu kopyala.','Copy the selected code.')}}
  q('#offer').onclick=async()=>{try{attach(pc.createDataChannel('quiz'),true);await encode(await pc.createOffer());q('#connect').disabled=!!sameBrowser(pc.localDescription,true);q('#offer').disabled=q('#answer').disabled=true}catch{fail()}}
  q('#answer').onclick=async()=>{try{const offer=parse('offer');if(sameBrowser(offer,false))return;pc.ondatachannel=e=>attach(e.channel,false);await pc.setRemoteDescription(offer);await encode(await pc.createAnswer());q('#answer').disabled=q('#offer').disabled=true}catch{fail()}}
  q('#connect').onclick=async()=>{try{await pc.setRemoteDescription(parse('answer'));status.textContent=t('Bağlanıyor…','Connecting…');deadline=setTimeout(()=>{if(!closed&&channel?.readyState!=='open')fail()},15000)}catch{fail()}}
  return ()=>{closed=true;clearTimeout(deadline);bus?.close();channel?.close();pc.close()}
 }


 function walk(h,q){return showroom(h,q,false)}
 function objects(h,q){return showroom(h,q,true)}
 function soundscape(id){
  const audio=new AudioContext(),level=audio.createGain()
  const pan=audio.createPanner()
  pan.panningModel='HRTF'
  pan.positionZ.value=-1
  pan.connect(level);level.connect(audio.destination)
  level.gain.setValueAtTime(0,audio.currentTime)
  level.gain.linearRampToValueAtTime(.14,audio.currentTime+1)
  const buffer=audio.createBuffer(1,4*audio.sampleRate,audio.sampleRate)
  const data=buffer.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  const breeze=audio.createBufferSource(),filter=audio.createBiquadFilter()
  filter.type='lowpass';filter.frequency.value=[530,385,800,195,510,420,710,400][id]
  breeze.buffer=buffer;breeze.loop=true;breeze.connect(filter);filter.connect(pan);breeze.start()
  const swell=audio.createOscillator(),depth=audio.createGain()
  swell.frequency.value=id===2?.18:.09;depth.gain.value=filter.frequency.value*.47
  swell.connect(depth);depth.connect(filter.frequency);swell.start()
  const tone=()=>{
   const at=audio.currentTime,voice=audio.createOscillator(),gain=audio.createGain()
   voice.frequency.value=[264,110,147,196,392,330,294,220][id]
   voice.connect(gain);gain.connect(pan)
   gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(.21,at+.08)
   gain.gain.exponentialRampToValueAtTime(.0001,at+2.7);voice.start();voice.stop(at+3)
  }
  tone()
  const repeat=setInterval(tone,5400+id*170)
  return {turn:yaw=>{
   pan.positionX.setTargetAtTime(Math.sin(yaw),audio.currentTime,.12)
   pan.positionZ.setTargetAtTime(-Math.cos(yaw),audio.currentTime,.12)
  },close:()=>{clearInterval(repeat);audio.close()}}
 }

 function showroom(h,q,lab){
  const sites=t(['1453 · İstanbul surları','1915 · Çanakkale siperleri','1919 · Samsun ve Bandırma','1923 · Birinci Meclis','Bir çarşıda sabah','Çankaya Köşkü','Dolmabahçe Sarayı','Anıtkabir'],['1453 · City walls','1915 · Gallipoli trenches','1919 · Samsun and Bandırma','1923 · First Assembly','Market morning','Çankaya Mansion','Dolmabahçe Palace','Anıtkabir'])
  const labels=t(['Kara surlarındaki burçların görüş alanını incele.','Siperlerin toprak duvarlarına ve ahşap desteklere bak.','19 Mayıs 1919’da Mustafa Kemal ve heyeti Samsun’a çıktı.','29 Ekim 1923’te Meclis Cumhuriyet’i ilan etti.','Sabah pazarındaki tezgâhları incele.','Köşk ve bahçe, Cumhuriyet’in ilk yıllarında görüşmelere ev sahipliği yaptı.','Atatürk 10 Kasım 1938’de burada hayatını kaybetti.','Rasattepe’deki anıt mezar 1953’te tamamlandı.'],['Study the view from the towers.','Look at the timber supports along the trench.','Mustafa Kemal landed at Samsun on 19 May 1919.','Parliament declared the Republic on 29 October 1923.','Explore stalls in a morning market.','The mansion hosted meetings in the early Republic.','Atatürk died here on 10 November 1938.','The mausoleum was completed in 1953.'])
  h.innerHTML=`${lab?`<h3>${t('Cep saatinin içinde','Inside a pocket watch')}</h3>`:choose(sites,titles[2])}
   <div id="ed-view"></div><small id="ed-note"></small>
   <div id="ed-tools"><div class="ed-actions">${[-2,-1,1,2,0].map((k,i)=>`<button data-move="${k}" aria-label="${t(['Sola','Yaklaş','Uzaklaş','Sağa','Sıfırla'],['Left','Closer','Back','Right','Reset'])[i]}">${['←','＋','−','→','↺'][i]}</button>`).join('')}<button hidden id="ed-xr">${lab?'AR':'VR'}</button>
   <label>${t('Işık','Light')} <input id="ed-light" type="range" min="-12" max="12" value="6"></label></div>
   ${lab?`<div class="ed-actions"><label>${t('Parçalara ayır','Separate parts')} <input id="ed-split" type="range" min="0" max="100" value="0"></label>
   <label><input id="ed-age" type="checkbox"> ${t('Patina','Patina')}</label><label><input id="ed-hd" type="checkbox"> 4K</label></div>`:''}</div>
   <p role="status"></p><div class="ed-actions">${lab?go('vault')+go('museum')+go('repair'):go('istanbul')+go('palace')+sub(1)}</div>`
  let model,serial=0,ambience,angle=0
  function mount(){
   const i=lab?-1:+q('select').value,v=q('#ed-view'),n=++serial
   ambience?.close();ambience=null;angle=0;model?.dispose();model=null
   v.innerHTML=`<canvas tabindex="0" aria-label="${lab?titles[6]:sites[i]}"></canvas>`
   q('#ed-note').textContent=lab?t('50 mm çapında temsili model. Arka kapak, mekanizma, kadran ve ibreleri ayırıp sürükleyerek incele.','Illustrative 50 mm model. Separate the case, movement, dial and hands. Drag to turn.'):t('Şematik canlandırma · Sürükle veya ok tuşlarını kullan. ','Schematic scene · Drag or use arrow keys. ')+labels[i]
   q('#ed-tools').hidden=false
   q('#ed-light').value=6
   q('#ed-xr').hidden=true
   try{model=window.openDiorama(q('canvas'),i)}catch{
    v.innerHTML=`<img class="ed-banner" alt="" src="${lab?'vault/watch':['reel1','reel2','reel3','meclis','horizons/street','new/ankara','payitaht','new/ankara'][i]}.webp">`
    q('#ed-tools').hidden=true;q('[role=status]').textContent=t('3B görünüm için WebGL 2 gerekli. Temsili önizleme gösteriliyor.','WebGL 2 required. Showing an illustrative preview.');return
   }
   q('[role=status]').textContent=''
   if(!lab&&window.AudioContext){
    let audioBtn=q('#placeSound')
    if(!audioBtn){
     audioBtn=document.createElement('button');audioBtn.id='placeSound'
     q('#ed-tools .ed-actions').append(audioBtn)
    }
    const label=()=>{audioBtn.textContent=ambience?t('Sesi kapat','Mute'):t('Ortam sesi','Ambient sound');audioBtn.setAttribute('aria-pressed',String(!!ambience))}
    label()
    audioBtn.onclick=()=>{
     if(ambience){ambience.close();ambience=null}
     else{ambience=soundscape(i);ambience.turn(angle)}
     label()
    }
    q('canvas').addEventListener('pointermove',e=>{if(e.buttons){angle+=e.movementX*.009;ambience?.turn(angle)}})
   }
   h.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>{
    const k=+b.dataset.move
    if(!k)angle=0
    if(Math.abs(k)===2)angle-=k*.15
    ambience?.turn(angle);model.move(k)
   })
   q('#ed-light').oninput=e=>model.light(+e.target.value)
   if(lab){
    q('#ed-split').oninput=e=>model.split(+e.target.value/100)
    q('#ed-age').onchange=e=>model.patina(e.target.checked)
    q('#ed-hd').onchange=e=>model.precision(e.target.checked?4096:1024)
   }
   const mode=lab?'immersive-ar':'immersive-vr'
   navigator.xr?.isSessionSupported(mode).then(ok=>{
    if(!ok||serial!==n)return
    q('#ed-xr').hidden=false;q('#ed-xr').onclick=()=>model.enter(mode).catch(()=>q('[role=status]').textContent=t('Oturum başlatılamadı.','Session unavailable.'))
   }).catch(()=>{})
  }
  if(!lab)q('select').onchange=mount
  mount();return ()=>{serial++;ambience?.close();model?.dispose()}
 }


 let install,elapsed=0,since=Date.now()
 const rootURL=new URL('../',document.baseURI)
 const workerURL=new URL('offline.js',rootURL)
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();install=e})
 function tally(){
  const now=Date.now()
  elapsed+=Math.max(0,now-since)
  since=now
  if(elapsed>=1000){set('time',(+get('time',0)||0)+Math.floor(elapsed/1000));elapsed%=1000}
 }
 setInterval(()=>{if(!document.hidden)tally()},20000)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)tally();else{since=Date.now();notifyDay()}})
 function notifyDay(){
  const day=dateSeed()
  if(get('notify')!==true||window.Notification?.permission!=='granted'||get('notified')===day)return
  const d=new Date(),date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Istanbul'}).format(d).slice(5)
  const ev=events.find(e=>e.iso?.endsWith(date))||events[day%events.length]
  try{const msg=new Notification(t('Günün okuması','Daily reading'),{body:ev.date+' · '+ev.name,tag:'devlet-daily'})
   msg.onclick=()=>{window.focus();openPage('event'+ev.id);msg.close()}
   set('notified',day)
  }catch{}
 }
 setTimeout(notifyDay,4000);setInterval(()=>{if(!document.hidden)notifyDay()},60000)
 document.documentElement.classList.toggle('ed-contrast',get('contrast')===true)
 document.documentElement.classList.toggle('ed-large',get('large')===true)
 function school(h,q){
  tally()
  h.innerHTML=`<div class="ed-grid"><article><small>${Math.floor(get('time',0)/60)} ${t('dk etkin süre','min active')} · ${profileState.seen.length} ${t('ziyaret','visited')} · ${profileState.stars.length} ★</small>
   <h3>${t('Ders notlarım','Study notes')}</h3>
   ${choose(t(['Öğrenci','Öğretmen'],['Student','Teacher']),titles[10])}
   ${choose(periods.map(x=>x[2]),t('Dönem','Period'),'lesson')}
   <div id="worksheet"></div>
   <textarea rows="4" maxlength="5000" aria-label="${t('Notlar','Notes')}" placeholder="${t('Not ekle…','Add a note…')}"></textarea>
   <div class="ed-actions"><button id="printEd">${t('Yazdır / PDF kaydet','Print / Save PDF')}</button>${go('profile')}${go('study')}</div></article>
   <aside><h4>${t('Okuma ve erişilebilirlik','Reading and accessibility')}</h4>
   ${[['contrast',t('Yüksek kontrast · renk ayrımı','High contrast · colour distinction')],['large',t('Büyük yazı','Large text')],['notify',t('Site açıkken günlük bildirim','Daily reminder while open')]].map(([k,s])=>`<label class="ed-row"><input data-setting="${k}" type="checkbox" ${get(k)===true?'checked':''}> ${s}</label>`).join('')}
   <h4>${t('Cihazlar arasında aktar','Transfer between devices')}</h4><p>${t('Defter, favoriler, puanlar ve ders notları tek dosyada. Diğer cihazda açtığında kayıtlar birleştirilir.','Export your notebook, favourites, scores and notes. Import to merge with another device.')}</p>
   <div class="ed-actions"><button id="out">${t('İndir','Export')}</button><label>${t('İçe aktar','Import')} <input type="file" id="in" accept=".json"></label></div>
   <h4>${t('Çevrimdışı okuma','Offline reading')}</h4><p>${t('Tarih şeridini, profilleri ve dersliği bu cihaza indir. Ek sesler, videolar ve bazı görseller internet gerektirir.','Save timeline, profiles and classroom on this device. Some images and media require a connection.')}</p>
   <div class="ed-actions"><button id="offline">${t('Okuma paketini indir','Save reading pack')}</button><button id="install">${t('Uygulamayı yükle','Install app')}</button></div><p role="status"></p></aside></div>`
  const status=s=>q('[role=status]').textContent=s
  const key=()=>`lesson${q('#lesson').value}.${q('select').value}`
  function sheet(){
   const i=+q('#lesson').value,teacher=+q('select').value
   const slice=events.filter(e=>e.period===i)
   const picks=[slice[0],slice[Math.floor(slice.length/2)],slice.at(-1)].filter(Boolean)
   q('#worksheet').innerHTML=`<h4>${periods[i][2]}</h4><p>${teacher?t('Etkinlik · Olayları karışık verin. Öğrencilerden sıralamalarını ve iki sonuç bulmalarını isteyin. Aşağıda cevap anahtarı var.','Activity · Shuffle the events. Ask learners to put them in order and discuss two consequences. Answer key below.'):t('Üç olaydan ikisini seç. Aralarında ne değişti?','Pick two events. What changed between them?')}</p>${picks.map(e=>`<p><b>${e.date} · ${e.name}</b><br>${e.text}</p>`).join('')}`
   q('textarea').value=get(key(),'')
  }
  q('select').onchange=q('#lesson').onchange=sheet;sheet()
  q('textarea').oninput=e=>{if(!set(key(),e.target.value))status(t('Depolama izni gerekli.','Storage permission required.'))}
  q('#printEd').onclick=()=>{
   const page=window.open('','_blank')
   if(!page){status(t('Yazdırmak için açılır pencerelere izin ver.','Allow pop-ups to print.'));return}
   page.opener=null
   page.document.title='Devlet-i Aliyye'
   page.document.body.innerHTML=`<style>body{margin:8%;font:16px/1.6 Georgia}p{white-space:pre-wrap;overflow-wrap:anywhere;break-inside:avoid}</style><h2>Devlet-i Aliyye</h2>${q('#worksheet').innerHTML}<hr><p>${esc(q('textarea').value)}</p>`
   page.print()
  }
  h.querySelectorAll('[data-setting]').forEach(x=>x.onchange=async()=>{
   const k=x.dataset.setting
   if(k==='notify'&&x.checked){
    try{if(await Notification.requestPermission()!=='granted')throw Error()}catch{x.checked=false;status(t('Bildirim izni alınamadı.','Notifications unavailable.'))}
   }
   set(k,x.checked)
   if(k!=='notify')document.documentElement.classList.toggle('ed-'+k,x.checked)
   else notifyDay()
  })
  const noteKeys=periods.flatMap((_,i)=>[`lesson${i}.0`,`lesson${i}.1`])
  q('#out').onclick=()=>{
   const data={version:1,profile:profileState,notes:Object.fromEntries(noteKeys.map(k=>[k,get(k,'')]))}
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download='devlet-defter.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
  }
  q('#in').onchange=async e=>{
   try{
    const f=e.target.files[0];if(!f||f.size>500000)throw Error()
    const d=JSON.parse(await f.text())
    if(d?.version!==1||!Array.isArray(d.profile?.seen)||!d.notes)throw Error()
    const v=normalizeNotebook(d.profile)
    for(const k of ['stars','medals','seen'])profileState[k]=[...new Set(profileState[k].concat(v[k]))]
    if(!profileState.name&&/^[\p{L}\p{M}0-9 ._-]{2,28}$/u.test(v.name))profileState.name=v.name
    profileState.scores=profileState.scores.map((n,i)=>Math.max(n,v.scores[i]))
    if(!persist(false))throw Error()
    for(const k of noteKeys){
     const n=d.notes[k],s=get(k,'')
     if(typeof n==='string'&&n&&!s.includes(n)&&!set(k,[s,n].filter(Boolean).join('\n')))throw Error()
    }
    sheet();status(t('Kayıtlar birleştirildi.','Records merged.'))
   }catch{status(t('Aktarılamadı. Dosyayı ve boş alanı kontrol et.','Import failed. Check file and storage.'))}
  }
  q('#offline').onclick=async e=>{
   const btn=e.target;btn.disabled=true;status(t('Okuma paketi hazırlanıyor…','Saving…'))
   try{
    const r=await navigator.serviceWorker.register(workerURL,{scope:rootURL.pathname,updateViaCache:'none'})
    const sw=r.installing||r.waiting||r.active
    if(sw.state!=='activated')await new Promise((ok,no)=>{
     const timer=setTimeout(no,110000)
     sw.addEventListener('statechange',()=>{if(['activated','redundant'].includes(sw.state)){clearTimeout(timer);sw.state==='activated'?ok():no()}})
    })
    status(t('Okuma paketi hazır.','Reading pack ready.'))
   }catch{status(t('Paket kaydedilemedi. Bağlantını ve boş alanı kontrol et.','Unable to save. Check connection and storage.'))}
   finally{btn.disabled=false}
  }
  q('#install').onclick=async()=>{
   if(install){await install.prompt();install=null}
   else status(t('Tarayıcının paylaşım veya menü düğmesinden “Ana ekrana ekle” seçeneğini kullan.','Choose Add to Home Screen from your browser menu or share sheet.'))
  }
 }
 return {open,film,saveFilm,soundscape,title,lead,cta,search}

})()
