let pendingDaily
function openDaily(tab,key){pendingDaily={tab,key};openPage('daily')}
function dailyRoom(h){
 const t=tr,q=s=>h.querySelector(s),all=s=>[...h.querySelectorAll(s)]
 const tabs=t(['Padişahın günü','Mutfak','Harem ve Enderun','Kıyafetler','Şenlikler','Mahalle','Geçim'],['A sultan’s day','Kitchen','Palace education','Dress','Festivals','Neighbourhood','Expenses'])
 const params=new URLSearchParams(location.search)
 const start=['padisah','mutfak','egitim','kiyafet','senlik','mahalle','gecim'].indexOf(params.get('konu'))
 const jump=pendingDaily||((params.get('bolum')==='daily'&&start>=0)?{tab:start}:null);pendingDaily=null
 let tab=jump?.tab||0,slot=0,people=4
 const pressed=b=>`aria-pressed="${b}"`
 const link=(url,caption)=>`<a class="dl-link" href="${url}" target="_blank" rel="noopener">${caption} ↗</a>`
 const button=(key,title)=>`<button class="dl-link" data-go="${key}">${title} ↗</button>`
 const record=(n,title=t('Arşivde incele','View in archive'))=>`<button class="dl-link" data-file="${n}">${title} ↗</button>`
 const head=(stamp,name)=>`<div class="kicker">${stamp}</div><h3>${name}</h3>`
 const figure=(path,caption,full=false)=>`<figure class="dl-art ${full?'dl-wide':''}"><img src="${path}" alt="${safeText(caption)}"><figcaption>${caption}</figcaption></figure>`
 const panel=(names,left,right)=>`<div class="dl-sub">${names.map((n,j)=>`<button data-sub="${j}" ${pressed(j===slot)}>${n}</button>`).join('')}</div><div class="dl-leaf"><div>${left}</div><article>${right}</article></div>`
 function sultans(){
  const rows=[
   [0,'Kitaplar arasında','Among books','Fatih, sarayında farklı dillerde yazmalar toplattı. Bir hükümdarın zamanını nasıl geçirdiğini araştırırken kitaplarının, mektuplarının ve portrelerinin ayrı ayrı neler anlattığını düşün.','Mehmed II collected manuscripts in several languages at court. Consider how his books, letters and portraits each illuminate a different part of his life.'],
   [1,'Masada bir arz','A petition on the desk','Sarayda bir günün işleri arasında görevlilerin sunduğu yazılara cevap vermek vardı. Bu örnekte uzun bir talebin üstünde tek bir kelime göreceksin.','Part of palace work was responding to petitions. Look for a single word above a much longer request.'],
   [4,'Kızından haber beklerken','Waiting for family news','Vezirle yazışmanın konusu her zaman devlet işi değildi. III. Ahmed’in kısa notunda o günün programından aile sağlığına uzanan bir sohbet var.','A letter to the vizier could turn from the day’s schedule to family health, as in this short note.'],
   [5,'Ramazan hazırlığı','Preparing for Ramadan','Sarayla çarşının yolu iaşede kesişirdi. Ney üfleyen ve İlhâmî mahlasıyla şiir yazan III. Selim’in gündeminde bu kez başkentin kasaplarına yeterli koyun ulaşıp ulaşmayacağı vardı.','The palace and the market met over food supplies. Selim III, a ney player and poet under the name İlhâmî, was concerned here about the number of sheep reaching the capital’s butchers.'],
   [6,'Suyun hesabı','The cost of water','Bir bendin bakımı, içme suyundan işçilik ücretlerine kadar uzanan kararlar gerektirirdi. Hükümdarın belgeye düştüğü notu incele.','Maintaining a dam involved decisions on everything from drinking water to labour costs. Study the ruler’s note.'],
   [9,'Aile hatıralarında şiir','Verse in family memory','Bir hükümdarın özel uğraşlarını bazen ailesinin anılarından öğreniriz. Ayşe Sultan’ın aktardığı dizeler böyle bir kaynaktır.','Family recollections preserve traces of private interests. Ayşe Sultan’s account of her father’s verses is one such source.']
  ]
  const [id,a,b,c,d]=rows[slot],doc=courtItems[id],king=dynasty[doc.king]
  return panel(rows.map(([i])=>dynasty[courtItems[i].king].name),figure(doc.img,doc.title[+EN]),
   head(king.name+' · '+king.years,t(a,b))+`<p>${t(c,d)}</p><p>${doc.info[+EN]}</p>
   <div class="dl-actions">${record(documentsData.findIndex(r=>r.img===doc.img))}${button('king'+doc.king,t('Hayatına git','Biography'))}</div>
   <small>${t('Her kesit farklı bir saltanattan ve ayrı bir kaynaktan alınmıştır.','Six glimpses from different reigns, each based on a separate source.')}</small>
   <div class="dl-actions">${button('court',t('36 padişahın özel hayatı','All 36 private lives'))}${button('palace',t('Topkapı’da dolaş','Tour Topkapı'))}</div>`)
 }
 const recipes=[
  ['soup',6,[[320,'g','haşlanmış nohut','cooked chickpeas'],[760,'ml','et suyu','stock'],[2,'','dilim kızarmış ekmek','slices of toast'],[.5,'','çay kaşığı tarçın','tsp cinnamon']],
   ['Nohutların kabuklarını ayırıp taneleri ez.','Süzgeçten geçir, sıcak et suyuyla aç ve kıvam alana kadar hafifçe kaynat.','Tarçın serp. Küp doğranmış kızarmış ekmekle sun.'],
   ['Peel and mash the chickpeas.','Press through a sieve, stir in hot stock and simmer until thickened.','Sprinkle with cinnamon and serve with cubes of toast.']],
  ['rice',121,[[240,'g','pirinç','rice'],[420,'ml','su','water'],[48,'g','tereyağı','butter'],[.5,'','çay kaşığı tuz','tsp salt']],
   ['Pirinci yıkayıp tuzlu kaynar suya ekle.','Suyunu çekince ayrı bir kapta erittiğin tereyağını gezdir.','Kapağı kapalı olarak dinlendir. Çatalla havalandırıp kubbe biçiminde servis et.'],
   ['Rinse the rice and add to salted boiling water.','Once absorbed, pour separately melted butter over the rice.','Rest, covered. Fluff with a fork and shape into a dome.']],
  ['milk',189,[[80,'g','pirinç','rice'],[800,'ml','süt','milk'],[40,'g','pudra şekeri','icing sugar'],[1,'','çay kaşığı gıda tipi gül suyu','tsp culinary rose water']],
   ['Pirinci yıkayıp kısa süre haşla ve süz.','Kaynayan süte ekle. Taneler yumuşayana kadar kısık ateşte karıştır.','Kâselere alıp soğut. Pudra şekeri serp. Dilersen gül suyu ekle.'],
   ['Rinse, blanch and drain the rice.','Add to boiling milk and stir over low heat until tender.','Transfer to bowls, chill and dust with sugar. Rose water is optional.']],
  ['fruit',229,[[360,'g','çekirdeksiz vişne','pitted sour cherries'],[600,'ml','su','water'],[80,'g','şeker','sugar'],[.5,'','çay kaşığı gıda tipi gül suyu','tsp culinary rose water']],
   ['Küçük vişnelerin suyunu sıkıp şekerle kısaca kaynat.','Kalan vişneleri ayrı tencerede şekersiz suda yumuşat.','Soğuyunca şurupla birleştir. İstersen gül suyu ve buz ekle.'],
   ['Juice the smaller cherries and briefly boil the juice with sugar.','Gently cook the remaining fruit in unsweetened water.','Cool, combine with syrup and optionally add rose water and ice.']]
 ]
 const fmt=n=>n.toLocaleString(EN?'en-GB':'tr-TR',{maximumFractionDigits:2})
 function kitchen(){
  const [k,no,items,trSteps,enSteps]=recipes[slot],r=documentsData[archiveId(k)]
  return panel(recipes.map(([key])=>documentsData[archiveId(key)][EN?'enTitle':'title']),
   figure(r.img,`Turkish Cookery Book · 1864 · № ${no}`)+record(archiveId(k),t('Basılı sayfayı büyüt','Inspect printed page')),
   head(t('Osmanlı mutfağı · 1864','Ottoman cooking · 1864'),r[EN?'enTitle':'title'])+`<p>${t('Topkapı’da yemekler ayrı mutfaklarda, tatlılar ve şerbetler Helvahane’de hazırlanırdı. Aşağıdaki tarif 1864 tarihli Londra baskısından günümüz mutfağına uyarlandı.','Topkapı had several kitchens and a separate confectionery for sweets and syrups. This recipe adapts a London cookbook of 1864 for modern kitchens.')}</p>
   <div class="dl-portions">${t('Porsiyon','Servings')} ${[2,4,6,8].map(n=>`<button data-portion="${n}" ${pressed(people===n)}>${n}</button>`).join('')}</div>
   <div class="dl-items">${items.map(([n,u,a,b])=>`<div>${t(a,b)} <b>${fmt(n*people/4)} ${u}</b></div>`).join('')}</div>
   <ol>${t(trSteps,enSteps).map(step=>`<li>${step}</li>`).join('')}</ol>
   <small>${t('Ölçüler güncel önerilerdir. Tarifin hangi padişaha sunulduğu bilinmiyor.','Amounts are modern suggestions. Service to a particular sultan is undocumented.')}</small>
   ${link('https://islamansiklopedisi.org.tr/matbah-i-amire','Matbah-ı Âmire · TDV')}`)
 }
 function education(){
  const data=[
   [['Harem-i Hümâyun','Imperial Harem'],'worlds/photo10.webp','harem',[
    ['Haneye katılmak','Entering the household','Harem, hanedan ailesinin yaşadığı ve kadın görevlilerin çalıştığı çok katmanlı bir kurumdu. Hanedan mensupları ile çoğu köleleştirilerek saraya getirilen cariyelerin konumları farklıydı.','The harem housed the dynasty and women serving the household. Dynastic women and enslaved women brought to the palace occupied different positions.'],
    ['Ustanın yanında','Learning from senior women','Acemiler deneyimli kadınların gözetiminde saray âdâbını ve Türkçeyi öğrenirdi. Dinî bilgiler, dikiş, nakış ve yeteneğe göre musiki eğitimleri de verilirdi. Herkes aynı dersleri almazdı.','Newcomers learned Turkish and etiquette under senior women. Training could include religion, sewing, embroidery and music, depending on role and aptitude.'],
    ['Görev ve gelecek','Roles and futures','Kalfalar ve ustalar odaların işleyişinden sorumluydu. Bazı kadınlar saray hizmetinde yükselirken bazıları azat edilip evlendirilerek saraydan ayrılırdı.','Senior women supervised chambers. Some rose through palace service, while others were freed, married and left the household.']
   ]],
   [['Enderun','Enderun'],'worlds/photo12.webp','enderun',[
    ['Seçim ve hazırlık','Selection and preparation','Özellikle klasik dönemde devşirme yoluyla ailelerinden alınan Hristiyan çocukların bir bölümü hazırlık saraylarında yetiştirildi. Seçilenler iç saray hizmetine kabul edildi.','Especially in the classical period, some Christian boys taken from their families through the devşirme levy trained in preparatory palaces. Selected pupils entered inner palace service.'],
    ['Odalarda öğrenim','Learning in the chambers','İçoğlanları saray hizmetiyle birlikte dil, edebiyat, dinî ilimler, hat ve beden eğitimi alabiliyordu. Hazine ve Kiler koğuşlarında hizmet, bir öğrenme biçimiydi.','Pages combined service with languages, literature, religion, calligraphy and physical education. Work in the Treasury and Pantry was part of their training.'],
    ['Çıkma','Leaving the inner service','“Çıkma” ile saray dışında görev alınabilirdi. En yüksek iç hizmetlerden biri Has Oda’daydı. Oda sayısı ve geçiş kuralları zamanla değişti.','The practice of çıkma led to duties outside the inner palace. The Privy Chamber held some of the highest posts. Rules changed over time.']
   ]]
  ]
  const [name,path,slug,stages]=data[slot]
  return panel(data.map(a=>a[0][+EN]),figure(path,slot?t('Arz Odası · Üçüncü Avlu','Audience Chamber · Third Court')+' · Mark Ahsmann · CC BY-SA 3.0':t('Harem · III. Murad Has Odası','Harem · Privy Chamber of Murad III')+' · Myrabella · CC BY-SA 3.0',true)+link('worlds/credits.txt',t('Fotoğraf ve lisans','Photograph and licence')),head(t('Sarayda eğitim','Palace education'),name[+EN])+stages.map(([a,b,c,d],j)=>`<details ${!j?'open':''}><summary>0${j+1}　${t(a,b)}</summary><p>${t(c,d)}</p></details>`).join('')+`<div class="dl-actions">${link('https://islamansiklopedisi.org.tr/'+slug,'TDV · '+name[0])}${button('palace',t('Saray turu','Palace tour'))}</div>`)
 }

 const clothes=[
  ['bindalli','Bindallı','Wedding dress','19. yy. ortası – 20. yy. başı','Mid-19th to early 20th c.',[
   [50,23,'Yaka','Neckline','Metal sarımlı iplikle işlenen iki bordür, yaka açıklığının iki yanını izliyor.','Twin borders of metal-wrapped embroidery follow the opening.'],
   [34,43,'Kol ağzı','Cuff','Altın renkli küçük motifler kol ucunda yoğunlaşıyor.','Small gold-coloured motifs gather at the cuff.'],
   [50,72,'Etek','Skirt','Pamuklu zemin üstündeki dallar, orta eksenin iki yanına yayılıyor.','Branches spread out from the centre on the cotton ground.']]],
  ['robe','İpek kaftan','Silk robe','16. yüzyıl sonu','Late 16th c.',[
   [50,13,'Yaka','Collar','Yuvarlak yaka ve ön açıklık koyu bir şeritle çevrelenmiş.','A dark border traces the rounded collar and front opening.'],
   [74,27,'Kol','Sleeve','Kolların katlandığı yerde iç yüz ile dış desenin farkını gör.','Compare the folded sleeve with the outer pattern.'],
   [31,70,'Dokuma','Weave','İpek ve metal sarımlı iplik, tekrar eden küçük motifler oluşturur.','Silk and metal-wrapped threads form repeating small motifs.']]],
  ['entari','Üç etek entari','Üç etek dress','19. yüzyıl sonu','Late 19th c.',[
   [50,25,'Ön kenar','Front edge','Dilimli şerit, önden açılan iki parçayı çevreliyor.','A scalloped edge outlines the opening at the front.'],
   [81,49,'Kol','Sleeve','Gövde üzerindeki altın renkli desen kollarda yatay sıralar oluşturuyor.','Gold-coloured patterns form horizontal bands on the sleeve.'],
   [41,77,'Ön parçalar','Front panels','İki ön ve bir arka parça, üç etek adının kaynağıdır. Takımda şalvar da bulunur.','Two front panels and one back panel give the garment its name. The ensemble includes trousers.']]],
  ['shoes','Hamam nalını','Bath clogs','19. yüzyıl','19th c.',[
   [29,34,'Kemer','Strap','Kemer ayağı yüksek tabana sabitler.','The strap secures the foot to the high sole.'],
   [67,57,'Sedef','Mother of pearl','Ahşap üzerindeki sedef kakmalar ışığı farklı açılardan yansıtır.','Mother-of-pearl inlays on wood reflect light at different angles.'],
   [76,75,'Yükseklik','Height','Müze ölçüsüne göre nalının yüksekliği 30,5 cm. Taban, ayağı ıslak zeminden yükseltir.','The museum records a height of 30.5 cm. The platform raises the foot above wet stone.']]]
 ]
 function wardrobe(){
  const [id,a,b,c,d,spots]=clothes[slot],[no,url]=clothingSources[id]
  const src='inside/'+id+'.webp'
  return panel(clothes.map(v=>v[EN?2:1]),`<div class="dl-plinth"><div class="dl-object"><img src="${src}" alt="${t(a,b)}">${spots.map(([x,y,u,v],i)=>`<button data-pin="${i}" style="left:${x}%;top:${y}%" aria-label="${t(u,v)}">${i+1}</button>`).join('')}</div></div>`,
   head(t(c,d),t(a,b))+`<div class="dl-zoom" style="background-image:url(${src})"></div><div class="dl-sub">${spots.map(([x,y,u,v],i)=>`<button data-pin="${i}">${i+1} · ${t(u,v)}</button>`).join('')}</div><p id="spot-text" aria-live="polite"></p><div class="dl-actions">${link(url,'The Met · '+no+' · CC0')}${link(src,t('Tam görsel','Full image'))}</div>`)
 }
 const festivities=[
  ['loom','Şehzadenin şenliği','A prince’s festival','1582 · Atmeydanı','III. Murad’ın oğlu Mehmed’in sünneti için İstanbul’da düzenlenen şenlikte dokumacılar tezgâhlarını meydana taşıdı. Sûrnâme’de aynı meydan sayfadan sayfaya tekrar eder. Değişen, seyircilerin önünden geçen topluluklardır.','Weavers brought their looms to the circumcision festivities for Mehmed, son of Murad III. The festival book repeats the same square across successive pages, changing the groups parading through it.','Soldaki tezgâhta çalışanlarla sağdaki seyirci sıralarını karşılaştır.','Compare the loom on the left with the spectators on the right.'],
  ['bindalli','Bir düğün giysisi','A wedding garment','19.–20. yy.','Bazı ailelerde gelin için işlemeli bir bindallı hazırlanır, çeyiz içinde kumaşlar ve ev eşyaları taşınırdı. Kına gecesi, gelin alayı ve düğün yemeğinin biçimi şehre, cemaate ve aile bütçesine göre değişirdi.','Some families prepared an embroidered bindallı for the bride. Fabrics and household objects formed part of the trousseau. Henna nights, processions and meals varied by place, community and household.','Bu örnek pamuk üzerine metal sarımlı iplikle işlendi.','This example uses metal-wrapped thread on cotton.'],
  ['ramadan','Bayram sabahı','A feast morning','Ramazan · Kurban','Sarayda bayramlaşma, muayede denen bir kabul töreniydi. Görevliler protokol sırasıyla hükümdarı selamlardı. Mahallede ise ziyaretler, ikramlar ve çocuklara verilen hediyeler günün ritmini değiştirirdi.','The palace marked religious feasts with a formal reception called muayede. Officials greeted the ruler in order of rank. In the neighbourhood, visits, refreshments and gifts to children punctuated the day.','Görsel, III. Selim’in bayramdan önceki Ramazan ayı için iaşe hazırlıklarına ilişkin notudur.','The image shows Selim III’s note on provisioning during Ramadan before the feast.']
 ]
 const street=[
  ['coffee','Kahvehane','Coffeehouse','İstanbul · 1819','Kahvehaneler 16. yüzyıl ortalarından itibaren İstanbul’da yaygınlaştı. Haberler burada el değiştirir, bazı mekânlarda meddah bir mendil ve değnekle farklı kişileri canlandırırdı.','Coffeehouses spread in Istanbul from the mid-sixteenth century. News circulated here. In some venues, a storyteller played different characters using a handkerchief and a stick.','Melling’in gravüründe ocakla oturma düzenini karşılaştır.','Compare the hearth and seating arrangement in Melling’s engraving.'],
  ['shoes','Hamam','Bathhouse','19. yy.','Soyunmalıkta eşyalar bırakılır, ılıklıktan sıcaklığa geçilirdi. Külhandaki ateş, döşeme altındaki kanalları ısıtırdı. Hamamlar temizlik kadar buluşma ve düğün hazırlığı için de kullanılırdı.','Visitors left clothes in the entrance hall and passed through a warm chamber to the hot room. The furnace heated channels under the floor. Baths also hosted gatherings and wedding preparations.','Bu ahşap nalınların üzerinde sedef ve gümüş var.','These wooden clogs are decorated with mother of pearl and silver.'],
  ['glass','Lonca','Guild','İstanbul · 1582','Esnaf teşkilatları bir mesleğin öğrenilmesinde, malın niteliğinde ve dükkânlar arasındaki uyuşmazlıkların çözümünde rol alırdı. Çırak, kalfa ve usta arasındaki ilişkiyi gösteren kurallar her işkolunda aynı değildi.','Craft associations helped train apprentices, maintain standards and settle disagreements. Rules governing apprentices, journeymen and masters varied by craft.','Şenlik geçidinde camcılar işlerini meydandaki seyircilere gösteriyor.','Glassmakers demonstrate their craft to spectators at the festival.']
 ]
 function story(rows){
  const [k,a,b,period,c,d,e,f]=rows[slot],n=k==='ramadan'?documentsData.findIndex(r=>r.img===courtItems[5].img):archiveId(k)
  const name=t(a,b),clothing=k in clothingSources
  return panel(rows.map(a=>a[EN?2:1]),figure(clothing?'inside/'+k+'.webp':documentsData[n].img,clothing?'The Met · '+clothingSources[k][0]:documentsData[n][EN?'enTitle':'title']),
   head(EN?period.replace('yy.','c.'):period,name)+`<p>${t(c,d)}</p><p class="dl-look">${t(e,f)}</p>
   <div class="dl-actions">${clothing?`<button data-wear="${k}" class="dl-link">${t('Yakından incele','Study details')} ↗</button>`:record(n)}${button('life',t('Mahallede bir gün','A day in the city'))}</div>`)
 }
 function expenses(){
  const years=marketRates.filter(row=>row[1]!=null)
  const names=t(['Ekmek','Tereyağı','Koyun eti','Bal','Kahve','Sabun'],['Bread','Butter','Mutton','Honey','Coffee','Soap'])
  return `<div class="dl-leaf dl-exp"><div>${head('İstanbul · 1819–1833',t('Bir yevmiye yeter mi?','Can one wage cover it?'))}
  <p>${t('İstanbul’daki bir inşaat işçisinin günlük ücretiyle çarşıya çık. Ürün miktarlarını değiştirerek kasada ne kalacağını gör.','Shop with an Istanbul construction worker’s daily pay. Adjust quantities to see the balance.')}</p>
  <div class="dl-filters"><label>${t('Yıl','Year')}<select id="dl-year">${years.map(([year])=>`<option ${year===1833?'selected':''}>${year}</option>`).join('')}</select></label>
  <label>${t('İşçi','Worker')}<select id="dl-job"><option>${t('Vasıfsız','Unskilled')}</option><option>${t('Vasıflı','Skilled')}</option></select></label></div>
  <div id="dl-total" aria-live="polite"></div><small>${t('Örnek alışveriştir. Kira ve yakacak dahil değildir. Fiyatlar okka başına akçedir. 1 okka yaklaşık 1,283 kg. Kayıtsız ürünler toplama girmez.','Illustrative shopping basket. Rent and fuel excluded. Prices in akçe per okka, about 1.283 kg. Missing entries are excluded.')}</small></div>
  <article>${names.map((name,i)=>`<label class="dl-cost"><span>${name}<small></small></span><output></output><input type="range" min="0" max="${i===0?3:1}" step=".05" value="${[1,.1,.4,.05,.05,.1][i]}"></label>`).join('')}
  <div class="dl-actions">${button('purse',t('Ücretleri karşılaştır','Compare wages'))}${link('https://gpih.ucdavis.edu/files/Istanbul_1469-1914.xls','GPIH · UC Davis')}</div></article></div>`
 }
 function calculate(){
  const rate=marketRates.find(x=>x[0]===+q('#dl-year').value)
  const pay=rate[7+q('#dl-job').selectedIndex]
  let sum=0
  all('.dl-cost').forEach((el,j)=>{
   const slider=el.querySelector('input'),price=rate[j+1],cost=price*+slider.value
   slider.disabled=price==null;sum+=cost
   el.querySelector('small').textContent=price==null?t('Kayıt yok','Unavailable'):fmt(price)+' akçe / okka'
   el.querySelector('output').textContent=price==null?'—':fmt(+slider.value)+' × '+fmt(price)+' = '+fmt(cost)
  })
  q('#dl-total').innerHTML=`<small>${t('Yevmiye','Pay')} ${fmt(pay)} − ${t('Sepet','Basket')} ${fmt(sum)}</small><strong>${t(sum>pay?'Açık':'Kalan',sum>pay?'Shortfall':'Balance')} · ${fmt(Math.abs(pay-sum))} akçe</strong><meter min="0" max="${pay}" value="${Math.min(sum,pay)}"></meter>`
 }
 function draw(){
  h.innerHTML=`<div class="dl-book"><div class="dl-tabs">${tabs.map((a,i)=>`<button data-tab="${i}" ${pressed(i===tab)}>${a}</button>`).join('')}</div>
  ${[sultans,kitchen,education,wardrobe,()=>story(festivities),()=>story(street),expenses][tab]()}</div>`
  all('[data-tab]').forEach(b=>b.onclick=()=>{tab=+b.dataset.tab;slot=0;draw();h.scrollTop=0})
  all('[data-sub]').forEach(b=>b.onclick=()=>{slot=+b.dataset.sub;draw()})
  all('[data-file]').forEach(b=>b.onclick=()=>visitRecord(+b.dataset.file))
  all('[data-portion]').forEach(b=>b.onclick=()=>{people=+b.dataset.portion;draw()})
  all('[data-wear]').forEach(b=>b.onclick=()=>{tab=3;slot=clothes.findIndex(d=>d[0]===b.dataset.wear);draw();h.scrollTop=0})
  if(tab===3){
   function detail(i){
    const [x,y,a,b,c,d]=clothes[slot][5][i]
    all('[data-pin]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.pin===i)))
    q('#spot-text').textContent=t(c,d)
    q('.dl-zoom').style.backgroundPosition=x+'% '+y+'%'
   }
   all('[data-pin]').forEach(b=>b.onclick=()=>detail(+b.dataset.pin));detail(0)
  }
  if(tab===6){all('.dl-exp select,.dl-exp input').forEach(b=>b.oninput=b.onchange=calculate);calculate()}
 }
 if(jump?.key)slot=Math.max(0,(tab===1?recipes:tab===5?street:festivities).findIndex(a=>a[0]===jump.key))
 draw()
}
