function ataturkRoom(h,en){
 const t=tr,q=s=>h.querySelector(s),all=s=>[...h.querySelectorAll(s)]
 const screens={giris:t('Giriş','Start'),hayati:t('Hayatı','Life'),reformlar:t('Fikirleri ve reformlar','Ideas and reforms'),ozel:t('Özel hayatı','Private life'),rota:t('Harita','Map'),eserler:t('Eserleri','Writings'),belgeler:t('Belgeler','Records'),album:t('Albüm','Album'),test:t('Bilgi testi','Quiz')}
 const story={hayati:ataStory.life,reformlar:ataStory.ideas,ozel:ataStory.personal}
 const url=new URLSearchParams(location.search)
 const photo=k=>ataPhotos.find(r=>r.key===k),path=k=>'ata/'+k+'.webp'
 const href=(link,title)=>`<a href="${link}" target="_blank" rel="noopener">${title} ↗</a>`
 const src=k=>ataReading[k]||['TBMM · '+k.replace(/^l/,''),ataLaws[k]]
 const cite=keys=>`<div class="mk-cite"><small>${t('Kaynaklar ve okumalar','Sources and reading')}</small>${keys.split(' ').map(k=>href(src(k)[1],src(k)[0])).join('')}</div>`
 const nav=(s,n,label,cls='')=>`<button class="${cls}" data-mk="${s}" data-n="${n}">${label}</button>`
 const opt=(n,j)=>`aria-pressed="${n===j}"`
 const notes=t('Belgeye git','See document')
 let current='giris',at=0,release=()=>{},previous=null,zoomed=false,quizAt=0,score=0,answer=-1,best=0
 const visited=new Set()
 try{JSON.parse(localStorage.getItem('mk-pages')||'[]').forEach(k=>visited.add(k));best=Number(localStorage.getItem('mk-score'))||0}catch{}
 function meta(k){
  const r=photo(k)
  return `<span>${r.date} · ${r.title[+en]}</span>`
 }
 function intro(){
  const pages=Object.values(story).flat()
  const count=pages.filter(a=>visited.has(a[0])).length
  const last=Array.from(visited)[visited.size-1],rk=Object.keys(story).find(s=>story[s].some(a=>a[0]===last))
  return `<section class="mk-hero"><img class="mk-portrait" src="${path('0-2')}" alt="${photo('0-2').title[+en]}">
  <article><div class="mk-years">1881 <i></i> 1938</div>
  <h3>Mustafa Kemal<br><em>Atatürk</em></h3>
  <p>${t('Selânik’te bir okul sırasından Türkiye Cumhuriyeti’nin ilk cumhurbaşkanlığına. Kendi yazıları, fotoğrafları ve Meclis kayıtlarıyla bir yaşam.','From a school desk in Salonika to the first presidency of the Republic of Turkey. A life in his writings, photographs and parliamentary records.')}</p>
  <div class="mk-actions"><a class="mk-primary" href="${location.pathname}?bolum=experience&amp;room=ata&amp;lang=${encodeURIComponent(chosenLanguage)}">${t('Atatürk arşivi ve 3B geziler','Atatürk archive and 3D tours')} →</a>${nav('hayati',0,t('Hayatını keşfet','Explore his life')+' →','mk-primary')}${nav('album',1,t('Fotoğraf albümü','Photo album')+' ↗')}</div>
  </article>${nav('album',1,'Nationaal Archief · 1925–1938 ↗','mk-sign')}</section>
  <div class="mk-index"><div class="mk-heading"><h4>${t('Bölümler','Chapters')}</h4><small>${count} / ${pages.length} ${t('yazı açıldı','essays opened')}</small>${rk?nav(rk,story[rk].findIndex(x=>x[0]===last),t('Kaldığım yer','Resume')+' ↗'):''}</div>
  <input id="mk-find" type="search" autocomplete="off" placeholder="${t('Atatürk bölümünde ara · Örn. Hatay','Search this collection · e.g. Hatay')}" aria-label="${t('Atatürk bölümünde ara','Search the Atatürk collection')}" aria-controls="mk-hits">
  <small id="mk-total" role="status"></small><div id="mk-hits"></div>
  <div class="mk-tiles">${[['hayati','1-3',t('Selânik’ten Anıtkabir’e','From Salonika to Anıtkabir')],['reformlar','0-16',t('Bir ülkenin dönüşümü','A country transformed')],['ozel','0-32',t('Aile, müzik ve Çankaya','Family, music and Çankaya')],['rota','0-11',t('Hayatındaki şehirler','Cities of his life')],['eserler','0-14','Nutuk · Geometri'],['belgeler','l2587',t('Meclis ve kanunlar','Parliament and laws')],['album','1-19',t('20 tarihî fotoğraf','20 historical photographs')],['test','0-15',t('10 soru','10 questions')]].map(([k,p,sub])=>nav(k,0,`<img src="${path(p)}" alt="" loading="lazy"><span>${screens[k]}<small>${sub}</small></span><i>↗</i>`)).join('')}</div>
  <details class="mk-bib"><summary>${t('Kaynakça ve yayın notu','Bibliography and editorial note')}</summary>
  <p>${t('Metinler bu sergi için derlendi. Doğrudan alıntılar tırnak içindedir. Fotoğraf tarihleri anlatılan olaydan farklı olabilir. Albümde her karenin kaynak ve hak kaydı bulunur.','The essays were compiled for this exhibit. Direct quotations appear in quotation marks. Illustrations may date from a different event. Each photograph has its own credit and rights record in the album.')}</p>
  <p>${t('Hayatı bölümündeki ilk üç Türkçe kayıt, ElevenLabs ile Mehmet Arpali (Documentary TR) sesi kullanılarak oluşturuldu. Diğer yazılar cihazdaki seslerle okunur.','The first three Turkish life stories use the ElevenLabs voice Mehmet Arpali (Documentary TR). Other articles use device voices.')}</p>
  <p>${t('Piyano eşliği bu bölüm için bestelendi. Örnek sesler','Original piano score for this collection. Sampled notes by')} · Alexander Holm, <a href="https://freepats.zenvoid.org/Piano/acoustic-grand-piano.html#SalamanderGrandPiano" target="_blank" rel="noopener">Salamander Grand Piano</a> · <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a> · ${t('Sesler düzenlendi ve miksaj yapıldı.','Samples edited and mixed.')}</p>
  ${cite(Object.keys(ataReading).join(' '))}</details></div>`
 }
 const tied={meclis:0,cumhuriyet:1,ilkeler:7,egitim:3,haklar:6,hukuk:2,veda:8,samsun:9,zafer:10}
 // Reading must work even when a browser blocks speech synthesis or media.
 let narration,returnAmbience=false
 function mountReader(key,text){
  try{
   if(typeof ataturkAudio==='function'){
    narration??=ataturkAudio(en)
    release=narration.mount(h,key,text)
    return
   }
  }catch(err){console.warn('Atatürk audio unavailable',err)}
  const play=q('#mk-read')
  if(!play)return
  if(en||!['selanik','manastir','sam'].includes(key)){play.hidden=true;return}
  const audio=document.createElement('audio')
  audio.controls=true;audio.preload='none';audio.src='ata/ses/'+key+'.mp3'
  audio.style.maxWidth='100%'
  play.replaceWith(audio)
  release=()=>audio.pause()
 }
 const reader=`<button id="mk-read" aria-pressed="false">▷ ${t('Dinle','Listen')}</button><div class="mk-voice" hidden></div>`
 const prevNext=(s,n,num)=>`<div class="mk-turn">${nav(s,(n+num-1)%num,'← '+t('Önceki','Previous'))}<output>${seq(n)} / ${num}</output>${nav(s,(n+1)%num,t('Sonraki','Next')+' →')}</div>`
 function chapter(s,n){
  const list=story[s],a=list[n],[key,year,p,refs,title,lead,first,second]=a
  visited.delete(key);visited.add(key)
  try{localStorage.setItem('mk-pages',JSON.stringify([...visited]))}catch{}
  const yr=en?year.replace('Mayıs','May').replace('Haziran','June').replace('Temmuz','July').replace('Aralık','December'):year
  const prog=list.map(([k,d,,,name],i)=>`<button data-mk="${s}" data-n="${i}" ${opt(i,n)}><small>${s==='hayati'?d.match(/\d{4}/)[0]:seq(i)} ${visited.has(k)?'· ✓':''}</small>${name}</button>`).join('')
  return `<div class="mk-page"><aside class="mk-track">${prog}</aside><section class="mk-essay">
  <label class="mk-select"><select aria-label="${screens[s]}">${list.map((a,i)=>`<option value="${i}" ${n===i?'selected':''}>${seq(i)} · ${a[4]}</option>`).join('')}</select></label>
  <div class="mk-heading"><div class="mk-date">${yr}</div>${reader}</div>
  <h3>${title}</h3><div class="mk-lead">${lead}</div>
  <figure class="mk-inset">${nav('album',ataPhotos.indexOf(photo(p)),`<img src="${path(p)}" alt="${photo(p).title[+en]}"><span class="mk-caption">${meta(p)} ↗</span>`)}</figure>
  <p>${first}</p><p>${second}</p>
  <div class="mk-actions">${tied[key]!==undefined?nav('belgeler',tied[key],notes+' ↗'):''}${key==='ilkeler'?nav('belgeler',5,t('Atatürk soyadı','The surname Atatürk')+' ↗'):''}${key==='kultur'?nav('eserler',3,'Geometri ↗'):''}${key==='samsun'?nav('eserler',0,'Nutuk ↗'):''}</div>
  ${prevNext(s,n,list.length)}${cite(refs)}</section></div>`
 }
 const locations=[
  ['Selânik',22.94,40.64,'1881',0,t('Ailesinin evi ve ilk okulları. Bugün Yunanistan’ın Selanik kenti.','Family home and first schools in modern Thessaloniki, Greece.')],
  ['Manastır',21.33,41.03,'1896',1,t('Askerî idadi yılları. Bugünkü Bitola, Kuzey Makedonya.','Military secondary school in today’s Bitola, North Macedonia.')],
  ['İstanbul',28.97,41.008,'1899',1,t('Harp Okulu ve Harp Akademisi. 1919’da Bandırma vapuruna da buradan bindi.','Military education and, in 1919, departure aboard the Bandırma.')],
  [t('Şam','Damascus'),36.29,33.51,'1905',2,t('Kurmay yüzbaşı olarak ilk görev yeri.','His first assignment as a staff captain.')],
  [t('Sofya','Sofia'),23.32,42.7,'1913',3,t('Askerî ataşe olarak diplomasi deneyimi.','Diplomatic experience as a military attaché.')],
  ['Gelibolu',26.27,40.27,'1915',4,t('Çanakkale cephesinde Arıburnu ve Anafartalar.','Arıburnu and Anafartalar in the Gallipoli campaign.')],
  ['Samsun',36.34,41.29,'19.05.1919',6,t('Bandırma vapuruyla Anadolu’ya geçiş.','Arrival in Anatolia on the Bandırma.')],
  ['Amasya',35.83,40.65,'22.06.1919',6,t('Genelgeyle Sivas’ta millî kongre çağrısı.','The circular called for a national congress in Sivas.')],
  ['Erzurum',41.27,39.9,'23.07.1919',7,t('Başkanlık ettiği kongrenin açılışı.','Opening of the congress he chaired.')],
  ['Sivas',37.02,39.75,'04.09.1919',7,t('Direniş cemiyetlerinin bir araya geldiği kongre.','The congress that united local associations.')],
  ['Ankara',32.86,39.93,'27.12.1919',8,t('Temsil Heyeti’nin yeni merkezi, ardından Meclisin açıldığı şehir.','New centre of the Representative Committee and future seat of parliament.')],
  ['Kocatepe',30.47,38.65,'26.08.1922',9,t('Büyük Taarruz’un ilk gününde çekilen ünlü fotoğrafla anılan tepe.','The hill associated with the famous photograph of the Great Offensive.')],
  ['İzmir',27.14,38.42,'1923',10,t('Latife Hanım’la evlendiği ve İktisat Kongresi’ni açtığı kent.','His wedding to Latife and the opening of the Economic Congress.')],
  ['Kayseri',35.49,38.72,'1928',11,t('Harf değişikliği öncesi kara tahta başında.','Demonstrating the alphabet before its formal adoption.')],
  ['Nazilli',28.32,37.91,'1937',12,t('Basma Fabrikası’nın açılışına katıldı.','Opening of the printed textile factory.')],
  ['Dolmabahçe',29,41.039,'10.11.1938',13,t('Hayatının son günlerini geçirdiği saray.','The palace where he spent his last days.')]
 ]
 function atlas(n){
  const [name,,,date,j,note]=locations[n],point=([,lng,lat])=>[(lng+12)*16,(56-lat)*20]
  const [x,y]=point(locations[n])
  const coords=locations.map(point)
  const moveX=x>553?-11:11,moveY=y<284?24:-14
  return `<div class="mk-pad">
  <div class="mk-map"><svg viewBox="493 247 395 222" role="img" aria-label="${name}"><path fill="#776e50" stroke="#b09a6b" stroke-width=".58" d="${window.divanCoast}"/>
  <polyline points="${coords.join(' ')}" fill="none" stroke="#fff1d2" stroke-width="1" stroke-dasharray="3 3"/>
  ${coords.map(([a,b],i)=>`<circle data-mk="rota" data-n="${i}" cx="${a}" cy="${b}" r="3.3" fill="#ead39d" stroke="#171716" stroke-width=".6"><title>${locations[i][0]}</title></circle>`).join('')}
  <circle cx="${x}" cy="${y}" r="6" fill="#a3282b" stroke="white" stroke-width="1.5"/>
  <text x="${x+moveX}" y="${y+moveY}" text-anchor="${moveX<0?'end':'start'}">${name}</text></svg>
  <article><small>${date}</small><h3>${name}</h3><p>${note}</p>${nav('hayati',j,t('Öyküye git','Read the story')+' ↗','mk-primary')}${prevNext('rota',n,locations.length)}</article></div>
  <div class="mk-stops">${locations.map(([place],i)=>`<button data-mk="rota" data-n="${i}" ${opt(n,i)}>${seq(i)}　${place}</button>`).join('')}</div>
  <small>${t('Seçili duraklar tarih sırasındadır. Kesikli çizgi yalnızca sırayı gösterir.','Selected stops in date order. The dotted line indicates sequence only.')} · Natural Earth</small></div>`
 }
 const works=[
 ['Nutuk','15–20.10.1927','nutuk soz','1335 senesi Mayıs’ının on dokuzuncu günü Samsun’a çıktım.',
 t('Atatürk, Cumhuriyet Halk Fırkası’nın ikinci büyük kongresinde altı gün süren konuşmasına bu cümleyle başladı. Rumî 1335 yılı, Miladi 1919’a karşılık gelir.','Atatürk began six days of speeches to the second major congress of the Republican People’s Party by recalling his arrival in Samsun on 19 May 1919. The year 1335 follows the Rumi calendar.'),
 t('Nutuk, 1919–1927 arasını birinci elden anlatır. Atatürk olaylardan yıllar sonra konuşuyor ve kendi siyasi tercihlerini savunuyordu. Sözlerini telgraflar ve başka kişilerin tanıklıklarıyla birlikte okumak, anlatının bakış açısını görmeyi sağlar.','Nutuk covers 1919–27 in the first person. Speaking years after many of the events, he defended his political choices. Comparing the speech with telegrams and other witnesses helps identify its perspective.')],
 [t('Gençliğe Hitabe','Address to Youth'),'20.10.1927','10s nutuk','Ey Türk gençliği! Birinci vazifen, Türk istiklâlini, Türk cumhuriyetini, ilelebet muhafaza ve müdafaa etmektir.',
 t('Nutuk’un son bölümünde hitap ettiği topluluk değişir. O güne kadar “Efendiler” diye seslendiği kongre üyelerinden geleceğin gençlerine döner.','The audience changes in the closing section of Nutuk. Atatürk turns from congress delegates to future generations, asking them to safeguard independence and the republic.'),
 t('Konuşmanın bu bölümünde en zor koşulların bile sorumluluğu ortadan kaldırmadığını anlatır. Geçmiş zamanla kurulan anlatı, olası gelecek durumları üzerine düşünmeye dönüşür.','He argues that even extreme difficulties cannot cancel that responsibility. The past-tense account turns into a discussion of possible futures.')],
 [t('Onuncu Yıl Nutku','Tenth Anniversary Address'),'29.10.1933','10y soz','Ve çünkü, Türk milletinin yürümekte olduğu terakki ve medeniyet yolunda, elinde ve kafasında tuttuğu meşale, müspet ilimdir.',
 t('Atatürk bu konuşmayı Cumhuriyet’in onuncu yılında Ankara’da yaptı. “Müspet ilim” ifadesiyle ilerleme yolunda gözleme ve kanıta dayanan bilgiye işaret etti.','Atatürk delivered this speech in Ankara on the republic’s tenth anniversary. He called empirical science the torch held in the hands and minds of the nation.'),
 t('Konuşmada iki zaman ölçüsü var. Cumhuriyet’in on yılı 1923’ten, Kurtuluş Savaşı’nın on beşinci yılı ise 1919’dan başlar. Bu fark, kuruluşa nasıl baktığını gösterir.','He used two clocks. The republic was ten years old counting from 1923, while the struggle begun in 1919 was in its fifteenth year. The difference illuminates how he framed the founding.')],
 ['Geometri','1937','geometri dilref tdk','',
 t('İlk baskıda yazar adı yer almadı. Dilbilimci Agop Dilaçar, sonraki baskının ön sözünde kitabı 1936–1937 kışında Atatürk’ün Dolmabahçe Sarayı’nda yazdığını aktardı.','The first edition appeared without an author’s name. In a later foreword linguist Agop Dilaçar attributed the writing to Atatürk at Dolmabahçe Palace in the winter of 1936–37.'),
 t('Kılavuzda kullanılan karşılıklardan üçü bugün ders kitaplarında yaşıyor. Bir sözcüğün eski karşılığını görmek için üzerine dokun.','Three of the terms in the handbook still appear in textbooks. Select a word to see the older term.')],
 [t('Medenî Bilgiler','Civic knowledge'),'1930 – 1931','civ idea','',
 t('Afet İnan’ın adıyla yayımlanan yurttaşlık kitaplarına Atatürk de metin ve notlarıyla katkıda bulundu. Vatandaşlık, haklar, ödevler ve yönetim biçimleri üzerine yazdı.','Atatürk contributed texts and notes to the civics books published under Afet İnan’s name. His subjects included citizenship, rights, duties and forms of government.'),
 t('Sonradan yayımlanan Medenî Bilgiler ve M. Kemal Atatürk’ün El Yazıları, basılmış metinlerle taslakları bir araya getirir. Bir okul kitabının arkasındaki ortak emeği izlemek için iyi bir başlangıçtır.','A later volume brought together printed texts and his manuscripts. It offers a way to follow the collaboration behind a schoolbook.')],
 [t('Telgraflar ve bildiriler','Telegrams and circulars'),'1919 – 1938','tel soz','',
 t('Mustafa Kemal’in yazılı mirasında kısa ve belirli bir muhataba yöneltilmiş metinler de var. Örneğin Amasya Genelgesi, yerel teşkilatlardan Sivas’a temsilci göndermelerini istiyordu.','Some of his texts addressed specific recipients. The Amasya Circular, for instance, asked local organisations to send delegates to Sivas.'),
 t('Bir bildiriyi okurken önce tarihi, imzalayanları ve gönderildiği yerleri incele. Atatürk Araştırma Merkezi’nin derlemesinde bunları daha sonra Nutuk’ta yapılan yorumlarla karşılaştırabilirsin.','Look at the date, signatories and intended recipients. The collection by the Atatürk Research Center can be compared with the later interpretations in Nutuk.')]
 ]
 function writings(n){
  const [name,date,refs,excerpt,a,b]=works[n]
  return `<div class="mk-pad"><div class="mk-stops">${works.map(([name],j)=>`<button data-mk="eserler" data-n="${j}" ${opt(j,n)}>${name}</button>`).join('')}</div>
  <article class="mk-text"><div class="mk-heading"><div class="mk-date">${date}</div>${reader}</div><h3>${name}</h3>
  ${excerpt?`<blockquote class="no-trans" lang="tr">“${excerpt}”</blockquote>`:''}
  <p>${a}</p><p>${b}</p>
  ${n===3?`<div class="mk-terms">${[['Açı','Zaviye'],['Üçgen','Müselles'],['Çap','Kutur']].map(([a,b])=>`<details><summary>${a}</summary>${b}</details>`).join('')}</div>`:''}
  ${n===0?`<button id="mk-book" class="mk-primary">${t('İlk bölümü oku','Read the first chapter')} ↗</button>`:''}
  ${cite(refs)}${prevNext('eserler',n,works.length)}</article></div>`
 }
 const docs=[
  ['law1',1921,t('Millî egemenlik','National sovereignty'),t('85 sayılı kanunun ilk maddesi egemenliğin kaynağını millete bağlar. 1923 değişikliğinde bu ifadeye ne eklendi?','Act 85 locates sovereignty in the nation. What did the 1923 amendment add?')],
  ['law',1923,t('Cumhuriyet’in ilanı','Proclamation of the Republic'),t('364 sayılı kanunun ilk maddesi, devletin yönetim biçimini Cumhuriyet olarak belirler. Onuncu maddede cumhurbaşkanının nasıl seçileceğini bul.','Act 364 names the republic as the form of government. Find how the president is elected in Article 10.')],
  ['430',1924,t('Öğretimin birleştirilmesi','Unification of education'),t('İlk madde, öğretim kurumlarını Maarif Vekâletine bağlar. Dördüncü madde yeni din eğitimi kurumlarını tarif eder.','Article 1 transfers education to the ministry. Article 4 describes new provision for religious education.')],
  ['l1353',1928,t('Yeni Türk harfleri','The new alphabet'),t('1353 sayılı kanunda farklı belge ve yayınlar için ayrı geçiş tarihleri göreceksin. Bütün yazışmalar tek günde değişmedi.','Act 1353 specifies different transition dates for different publications and documents.')],
  ['l2525',1934,t('Soyadı Kanunu','Surname Law'),t('21 Haziran 1934. Her yurttaşın öz adından başka soyadı taşımasını öngörür. Bir sonraki belgeyle tarihini karşılaştır.','21 June 1934. Every citizen must bear a surname. Compare the date with the next law.')],
  ['l2587',1934,t('Atatürk soyadı','The surname Atatürk'),t('24 Kasım 1934. Meclis 2587 sayılı kanunla Cumhurbaşkanı’na Atatürk soyadını verdi. İlk madde yalnızca bir cümledir.','On 24 November 1934 parliament gave the president the surname Atatürk by Act 2587. Article 1 consists of one sentence.')],
  ['l2599',1934,t('Kadınların siyasal hakları','Political rights for women'),t('5 Aralık 1934. Madde 10 seçmenler, madde 11 milletvekili adayları içindir. Dönemin yaş sınırlarının farklılığına bak.','5 December 1934. Article 10 concerns voters and Article 11 candidates. Compare the age thresholds at the time.')],
  ['l3115',1937,t('Altı ilke','Six principles'),t('İlk madde Anayasa’nın ikinci maddesini değiştirir. İlkelerin hangi sırayla yazıldığına bak.','The first article amends Article 2 of the constitution. Notice the order of the principles.')],
  ['will',1938,t('El yazısıyla vasiyeti','Handwritten will'),t('5 Eylül 1938’de Dolmabahçe’de kaleme aldı. Altıncı maddede Türk Tarih Kurumu ile Türk Dil Kurumunu anıyor. TDK arşivinden el yazısını açabilirsin.','Written at Dolmabahçe on 5 September 1938. Item six mentions the two learned societies. Open the manuscript via the Turkish Language Association.')],
  ['nutuk',1927,t('Nutuk’un ilk cümlesi','Opening words of Nutuk'),t('Atatürk, Samsun’a çıktığı günü sekiz yıl sonra bu kürsüden anlattı. Görsel 1927’deki konuşmaya aittir.','Observe the distance between the events of 1919 and the occasion of the speech in 1927.')],
  ['lozan',1923,t('Lozan · Madde 28','Lausanne · Article 28'),t('Türkiye adına İsmet Paşa başkanlığında bir heyet görüşmelere katıldı. 28. madde kapitülasyonların kaldırılmasına ilişkindir.','İsmet Pasha headed the Turkish delegation. Article 28 concerns the abolition of capitulations.')]
 ]
 function documentFor(n){
  const [key,year,name,desc]=docs[n],id=key==='nutuk'?7:archiveId(key),old=documentsData[id]
  const source=old?.source||ataLaws[key]||ataReading.will[1]
  return {name,year,desc,id,img:old?.img||(key==='will'?null:path(key)),src:source,credit:old?.credit||'TBMM · Kanunlar ve Kararlar'}
 }
 function documents(n){
  const a=documentFor(n)
  const toolbar=`<div class="mk-docbar"><select aria-label="${t('Belge','Document')}">${docs.map((d,i)=>`<option value="${i}" ${i===n?'selected':''}>${d[1]} · ${d[2]}</option>`).join('')}</select>${prevNext('belgeler',n,docs.length)}</div>`
  return `<section class="mk-pad">${toolbar}<div class="mk-doc">
  ${a.img?`<div class="mk-paper"><button data-zoom aria-pressed="false" aria-label="${t('Büyüt veya küçült','Zoom image')}"><img src="${a.img}" alt="${a.name}"></button></div>`:`<div class="mk-will"><small>Dolmabahçe · 05.09.1938</small><p>${t('Türk Dil Kurumu arşivi','Turkish Language Association archive')}</p>${href('https://tdk.gov.tr/wp-content/uploads/2011/12/Vasiyet.pdf',t('El yazması · PDF','Manuscript · PDF'))}</div>`}
  <article><div class="mk-date">${a.year}</div><h3>${a.name}</h3><p>${a.desc}</p>
  <div class="mk-actions">${a.img?`<button data-zoom class="mk-primary">＋ ${t('Büyüt','Zoom in')}</button>`:''}${a.id>=0?`<button id="mk-doc">${t('Büyüteçle incele','Open archive lens')} ↗</button>`:''}${[4,5].includes(n)?`<button id="mk-compare">${t('İki kanunu karşılaştır','Compare both laws')} →</button>`:''}</div>
  ${href(a.src,t('Belge kaynağı','Source document'))}
  ${n===8?'':`<small class="mk-imprint">${safeText(a.credit)}</small>`}
  </article></div></section>`
 }
 function album(n){
  const a=ataPhotos[n]
  return `<section class="mk-pad">
  <div class="mk-album"><div class="mk-print"><button data-zoom aria-pressed="false" aria-label="${t('Büyüt veya küçült','Toggle zoom')}"><img src="${path(a.key)}" alt="${a.title[+en]}"></button></div>
  <article><div class="mk-date">${a.date}</div><h3>${a.title[+en]}</h3>
  <p class="mk-imprint">${a.credit} · ${a.license}</p>
  ${href(a.url,t('Fotoğraf ve hak kaydı','Photo and rights record'))}
  ${prevNext('album',n,ataPhotos.length)}<div class="mk-actions"><button data-zoom>＋ ${t('Büyüt','Zoom in')}</button>${previous?nav(previous[0],previous[1],t('Yazıya dön','Back to article')+' ↗'):''}</div></article></div>
  <div class="mk-reel">${ataPhotos.map((p,j)=>`<button data-mk="album" data-n="${j}" ${opt(n,j)} title="${safeText(p.title[+en])}"><img loading="lazy" src="${path(p.key)}" alt="${p.title[+en]}"></button>`).join('')}</div></section>`
 }

 const questions=[
  [t('Mustafa Kemal askerî idadiyi hangi şehirde okudu?','Where did he attend military secondary school?'),['Sofya','Manastır','Ankara'],1,'hayati',1],
  [t('Kurmay yüzbaşı olarak ilk görev yeri neresiydi?','His first assignment as a staff captain?'),t(['Şam','Selânik','İstanbul'],['Damascus','Salonika','Istanbul']),0,'hayati',2],
  [t('19 Mayıs 1919’da hangi limana ulaştı?','Which port did he reach on 19 May 1919?'),['Trabzon','İzmir','Samsun'],2,'hayati',6],
  [t('Yerel direniş cemiyetlerini hangi kongre birleştirdi?','Which congress united the local resistance associations?'),['Erzurum','Sivas','İzmir'],1,'hayati',7],
  [t('Ankara’da açılan Meclisin ilk başkanı kimdi?','Who was the first president of the Assembly in Ankara?'),['Mustafa Kemal Paşa','İsmet Paşa','Rauf Bey'],0,'hayati',8],
  [t('Gazi unvanı hangi muharebenin ardından verildi?','Which battle preceded the title Gazi?'),['Çanakkale','Dumlupınar','Sakarya'],2,'hayati',9],
  [t('Cumhuriyet hangi gün ilan edildi?','When was the Republic proclaimed?'),['23.04.1920','29.10.1923','01.11.1922'],1,'hayati',10],
  [t('Yeni Türk harfleri hangi yıl kabul edildi?','When was the new alphabet adopted?'),['1928','1923','1933'],0,'reformlar',2],
  [t('Kadınlara milletvekili seçme ve seçilme hakkı ne zaman tanındı?','When did women gain parliamentary voting rights?'),['1930','1933','1934'],2,'reformlar',3],
  [t('Atatürk’ün 1937’de yayımlanan kılavuzu hangi alandaydı?','Which subject did the 1937 handbook address?'),t(['Tarih','Geometri','Müzik'],['History','Geometry','Music']),1,'reformlar',5]
 ]
 function quiz(){
  const item=questions[quizAt],done=quizAt===questions.length
  if(done){
   best=Math.max(score,best)
   try{localStorage.setItem('mk-score',String(best))}catch{}
  }
  return `<section class="mk-pad"><div class="mk-text mk-test">
  <small>${t('Cihazdaki en iyi sonuç','Best on this device')} · ${best} / 10</small>
  <progress max="10" value="${quizAt+(answer>=0&&!done?1:0)}"></progress>
  ${done?`<h3>${score} / 10</h3><button class="mk-primary" id="mk-next">${t('Yeniden dene','Try again')} ↻</button>`:
  `<div class="mk-date">${seq(quizAt)} / 10</div><h3>${item[0]}</h3>
  ${item[1].map((s,i)=>`<button data-answer="${i}" class="${answer<0?'':i===item[2]?'correct':i===answer?'miss':''}" ${answer<0?'':'disabled'}>${String.fromCharCode(65+i)}　${s}${answer>=0&&i===item[2]?'　✓':''}</button>`).join('')}
  ${answer>=0?`<div role="status"><p>${answer===item[2]?t('Doğru','Correct'):t('Doğru yanıt','Correct answer')+' · '+item[1][item[2]]}</p>
  <div class="mk-actions"><button class="mk-primary" id="mk-next">${quizAt===9?t('Sonucu gör','See result'):t('Sıradaki soru','Next question')} →</button>${nav(item[3],item[4],t('İlgili yazı','Related essay')+' ↗')}</div></div>`:''}`}
  </div></section>`
 }
 function searchIndex(){
  const field=q('#mk-find'),results=q('#mk-hits'),total=q('#mk-total')
  const fold=value=>String(value).toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/[’']/g,'')
  const index=[]
  const row=(s,i,title,year,copy)=>index.push({s,i,title,year,terms:fold([screens[s],title,year,copy].join(' '))})
  Object.entries(story).forEach(([s,list])=>list.forEach((v,i)=>row(s,i,v[4],v[1],v.slice(5).join(' '))))
  works.forEach(([title,date,,...copy],i)=>row('eserler',i,title,date,copy.join(' ')))
  docs.forEach(([id,date,title,description],i)=>row('belgeler',i,title,date,id+' '+description))
  locations.forEach(([title,,,date,,copy],i)=>row('rota',i,title,date,copy))
  ataPhotos.forEach(({title,date,credit},i)=>row('album',i,title[+en],date,credit))
  field.oninput=()=>{
   const words=fold(field.value.trim()).split(/\s+/).filter(Boolean)
   const matches=words.length?index.filter(v=>words.every(w=>v.terms.includes(w))):[]
   q('.mk-tiles').hidden=!!words.length
   total.textContent=words.length?(matches.length?matches.length+t(' sonuç',' results'):t('Sonuç bulunamadı. Başka bir sözcük dene.','No matches. Try another word.')):''
   results.innerHTML=matches.map(({s,i,title,year})=>nav(s,i,'<span>'+title+'</span><small>'+screens[s]+' · '+year+'</small>')).join('')
   results.querySelectorAll('button').forEach(b=>b.onclick=()=>show(b.dataset.mk,+b.dataset.n))
  }
 }
 function show(s,n=0){
  try{release()}catch(err){console.warn(err)}
  release=()=>{}
  const count=story[s]?.length||({album:ataPhotos.length,belgeler:docs.length,rota:locations.length,eserler:works.length})[s]||1
  if(!Number.isInteger(n)||n>=count||n<0)n=0
  if(s==='album'&&story[current])previous=[current,at]
  else if(s!=='album')previous=null
  current=s;at=n;zoomed=false
  const screen=story[s]?chapter(s,n):({giris:intro,rota:atlas,belgeler:documents,album,eserler:writings,test:quiz})[s](n)
  h.innerHTML=`<section class="mk"><div class="mk-tabs" role="navigation" aria-label="Atatürk">${Object.entries(screens).map(([k,a])=>`<button data-mk="${k}" data-n="0" ${opt(k,s)}>${a}</button>`).join('')}</div>
  ${screen}</section>`
  all('[data-mk]').forEach(b=>b.onclick=()=>show(b.dataset.mk,+b.dataset.n))
  if(s==='giris')searchIndex()
  const select=q('.mk-select select,.mk-docbar select')
  if(select)select.onchange=()=>show(s,+select.value)
  if(story[s]){
   mountReader(story[s][n][0],story[s][n].slice(4).join('. '))
   const rail=q('.mk-track'),active=q('.mk-track [aria-pressed=true]')
   rail.scrollTop=active.offsetTop-rail.clientHeight/3
  }
  if(s==='eserler'){
   mountReader('eser'+n,works[n].slice(en?4:3).filter(Boolean).join(' '))
   if(q('#mk-book'))q('#mk-book').onclick=()=>{wantedVolume=2;openPage('books')}
  }
  if(q('#mk-doc'))q('#mk-doc').onclick=()=>visitRecord(documentFor(n).id)
  if(q('#mk-compare'))q('#mk-compare').onclick=()=>{
   q('.mk-doc').innerHTML=[4,5].map(i=>{
    const d=documentFor(i)
    return `<article><div class="mk-date">${i===4?'21.06.1934':'24.11.1934'}</div><h4>${d.name}</h4><a href="${d.img}" target="_blank" rel="noopener"><img src="${d.img}" alt="${d.name}"></a><p>${d.desc}</p>${href(d.src,'TBMM')}</article>`
   }).join('')
  }
  all('[data-zoom]').forEach(b=>b.onclick=()=>{
   const pane=q('.mk-print,.mk-paper');zoomed=!zoomed
   pane.classList.toggle('is-large',zoomed)
   pane.scrollLeft=zoomed?(pane.scrollWidth-pane.clientWidth)/2:0
   pane.scrollTop=s==='album'&&zoomed?(pane.scrollHeight-pane.clientHeight)/2:0
   all('[data-zoom]').forEach(btn=>{
    btn.setAttribute('aria-pressed',String(zoomed))
    if(!btn.querySelector('img'))btn.textContent=zoomed?'− '+t('Küçült','Zoom out'):'＋ '+t('Büyüt','Zoom in')
   })
  })
  all('[data-answer]').forEach(b=>b.onclick=()=>{
   if(answer>=0)return
   answer=+b.dataset.answer
   if(answer===questions[quizAt][2])score++
   show('test')
   q('#mk-next').focus({preventScroll:true})
  })
  if(q('#mk-next'))q('#mk-next').onclick=()=>{
   if(quizAt===questions.length)quizAt=score=0;else quizAt++
   answer=-1;show('test')
  }
  h.scrollTop=0;h.focus({preventScroll:true})
 }
 h.onkeydown=e=>{
  if(e.target.matches('input,select')||e.ctrlKey||e.altKey||e.metaKey||!['ArrowRight','ArrowLeft'].includes(e.key))return
  const b=q(e.key==='ArrowRight'?'.mk-turn button:last-child':'.mk-turn button:first-child')
  if(b&&!zoomed){e.preventDefault();b.click()}
 }
 const wanted=url.get('bolum')==='ataturk'?url.get('konu'):''
 const start=Object.prototype.hasOwnProperty.call(screens,wanted)?wanted:'giris'
 const entry=story[start]?.findIndex(x=>x[0]===url.get('yazi'))
 show(start,entry>=0?entry:Number(url.get('sayfa'))-1)
 try{if(playing){toggleAmbience();returnAmbience=true}}catch(err){console.warn(err)}
 return ()=>{
  h.onkeydown=null
  try{release();narration?.close()}catch(err){console.warn(err)}
  if(returnAmbience&&!playing)toggleAmbience()
 }
}
