const living=[
 ['06.00','Çarşı açılıyor','The market opens',
 'Bedestenin ağır kapıları açılırken dükkânların önüne tezgâhlar kurulurdu. Kadı ve muhtesip, bazı temel ürünlerin fiyatlarını ve ölçülerini denetlerdi. Fiyat listesine narh denirdi.',
 'As the doors of the covered market opened, stalls appeared outside workshops. The judge and market inspector checked measures and the prices of staple goods. The official price list was called a narh.',
 'Bir akçeye ne alınırdı?','What could an akçe buy?',
 'İstanbul’da ekmeğin bir akçelik fiyatı korunurken ağırlığı un fiyatına göre değişebilirdi. Bursa’daki bir fiyatı İstanbul’a, bir yüzyılın fiyatını diğerine taşımamak gerekir.',
 'In Istanbul, bakers could change the weight of a one-akçe loaf as flour costs changed. Prices depended on both town and year.'],
 ['07.30','Mahalle hamamında','At the neighbourhood baths',
 'Soyunmalık, ılıklık ve sıcaklık birbirini izlerdi. Kubbedeki küçük cam gözler, mahremiyeti korurken gün ışığını içeri alırdı. Su ve döşeme külhandaki ateşle ısıtılırdı.',
 'A changing hall led to a warm space and then the hot room. Small glass openings in the dome admitted daylight while preserving privacy. A furnace heated the water and floor.',
 'Vakıflar ve gelir','Endowments and income',
 'Bazı hamamların kira gelirleri bitişiklerindeki caminin, mektebin veya imaretin giderlerini karşılardı.',
 'Some bathhouse rents paid the expenses of a nearby mosque, school or charitable kitchen.'],
 ['09.00','Mutfakta iki sofra','Two tables',
 'Sarayın Matbah-ı Âmire’sinde aşçılar büyük kazanlarda pilav ve et yemekleri hazırlardı. Şehirde daha mütevazı sofralarda ekmek, çorba, yoğurt ve bakliyat önemli yer tutardı.',
 'At the imperial kitchens cooks prepared pilaf and meat in large cauldrons. Bread, soup, yoghurt and pulses featured prominently on more modest urban tables.',
 'İmaret','Public kitchen',
 'Vakıf mutfakları öğrencilere, yolculara ve ihtiyaç sahiplerine belirli vakitlerde yemek dağıtırdı.',
 'Endowed kitchens served meals to students, travellers and people in need at set times.'],
 ['10.30','Medrese avlusunda','In the college courtyard',
 'Sıbyan mektebinde okuma ve dinî bilgiler öğretilirdi. Medresede müderris bir metni açıklarken öğrenciler not alır, metinler el yazısıyla çoğaltılırdı.',
 'Children learnt reading and religious subjects in elementary schools. At a college the teacher explained a text as students took notes. Manuscripts were copied by hand.',
 'Kitap kenarları','In the margins',
 'Bir sayfanın kenarındaki açıklamalar o kitabın farklı okurlar tarafından nasıl anlaşıldığını gösterebilir.',
 'A note beside the main text can reveal how successive readers understood a book.'],
 ['13.00','Kahve ve sohbet','Coffee and conversation',
 '16. yüzyılın ortalarında İstanbul’da kahvehaneler yayılmaya başladı. Müdavimler şiir dinler, oyun oynar ve haber alışverişinde bulunurdu.',
 'Coffeehouses spread through Istanbul from the middle of the sixteenth century. Patrons listened to poetry, played games and exchanged news.',
 'Fincanın yolculuğu','The journey of the cup',
 'Yemen kahvesi Kızıldeniz ve Mısır üzerinden İstanbul’a taşınırdı. Kahvehaneler zaman zaman yasaklara konu oldu.',
 'Coffee from Yemen reached Istanbul by way of the Red Sea and Egypt. The authorities occasionally prohibited coffeehouses.'],
 ['14.30','İpek tezgâhı','At the silk loom',
 'Bursa’da ipek tüccarları hanlarda buluşur, iplikler boyahanelere ve dokumacı dükkânlarına dağılırdı. Bir kumaşın oluşması farklı ustaların emeğine bağlıydı.',
 'Silk merchants met at the inns of Bursa. Thread went to dyers and weavers. A single piece of cloth could involve several specialist workshops.',
 'Çıraktan ustaya','From apprentice to master',
 'Çırak işi ustasını izleyerek öğrenir, kalfalıkta daha fazla sorumluluk alırdı.',
 'Apprentices learnt by observing masters and gained more responsibility as journeymen.'],
 ['16.00','Terzinin dükkânı','The tailor’s shop',
 'Çuha, sof ve ipekli kumaşlar hem fiyat hem kullanım bakımından ayrılırdı. Kaftanın kumaşı ve astarı mevsime ve sahibinin imkânlarına göre seçilirdi.',
 'Woollen broadcloth, mohair and silk differed in use and price. The fabric and lining of a kaftan reflected the season and the means of its owner.',
 'Bir ihsan olarak hilat','Robes of honour',
 'Saraydan bir görevliye hilat verilmesi onun makamını ve gördüğü itibarı ifade ederdi.',
 'Receiving a robe of honour from the court signalled a person’s office and standing.'],
 ['19.00','Mahalleye dönüş','Back to the neighbourhood',
 'Akşam vakti işlikler kapanır, sokaklar kandil ışığına kalırdı. Ahşap evlerin arasında mahalle çeşmesi gündelik karşılaşmaların merkezlerinden biriydi.',
 'Workshops closed in the evening and oil lamps lit the streets. A neighbourhood fountain served as a meeting place among the wooden houses.',
 'Zamanı okumak','Telling time',
 'Saatler burada anlatım kolaylığı için günümüz düzeninde. Alaturka saatte güneş batarken saat on iki kabul edilirdi.',
 'The hours here are modern storytelling aids. Under the traditional Ottoman system the clock read twelve at sunset.']]
function lifePage(h){
 h.innerHTML=`<div class="hours">${living.map(x=>`<button>${x[0]}</button>`).join('')}</div><div class="life-content"></div><button data-go="daily" class="dl-link">${tr("Saray ve gündelik yaşam","Court and daily life")} ↗</button>`
 function select(i){
 const a=living[i]
 h.querySelectorAll('.hours button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('.life-content').innerHTML=`<div class="life-paint" style="background-image:url(new/life${i>>2}.webp);background-position:${i%2*100}% ${(i>>1)%2*100}%"></div><article><small>${tr('16. yüzyıldan temsili sahneler','Scenes inspired by the 16th century')} · ${a[0]}</small><h3>${a[EN?2:1]}</h3><p>${a[EN?4:3]}</p><h4>${a[EN?6:5]}</h4><p>${a[EN?8:7]}</p><button id="nextHour" class="gold">${living[(i+1)%8][EN?2:1]} →</button></article>`
 $('#nextHour').onclick=()=>{select((i+1)%8);h.scrollTop=0}
 }
 h.querySelectorAll('.hours button').forEach((b,j)=>b.onclick=()=>select(j))
 select(0)
}
