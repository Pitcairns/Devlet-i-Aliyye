const luminaries=[
['Mimar Sinan','ö. 1588','Mimar','Architect','mimar-sinan',9,
'Kayseri’nin Ağırnas köyünden İstanbul’a gelen Sinan, yaklaşık yarım yüzyıl boyunca başmimarlık yaptı. Onun yönettiği mimarlar ocağında camiler kadar su yolları, köprüler ve hamamlar da tasarlandı.',
'Süleymaniye’de Haliç’e bakan dik yamacı teraslara ayırdı. Edirne’deki Selimiye’de ise kubbeyi sekiz taşıyıcıya oturtarak iç mekânı tek bir kubbe altında topladı.',
'Born in Ağırnas near Kayseri, Sinan served as chief architect for almost half a century. The corps he led designed aqueducts, bridges and bathhouses as well as mosques.',
'At the Süleymaniye complex he terraced the steep hillside above the Golden Horn. At Selimiye in Edirne he placed the dome on eight supports, unifying the prayer hall beneath it.'],
['Pîrî Reis','ö. 1553/54','Denizci ve haritacı','Navigator and cartographer','piri-reis',8,
'Gelibolulu Pîrî Reis, amcası Kemal Reis’le Akdeniz’e açıldı. 1513 tarihli dünya haritasını çizerken elindeki farklı deniz haritalarını karşılaştırdı. Günümüze ulaşan parçada Atlantik’in iki yakası görülür.',
'Kitâb-ı Bahriye’de kaptanların kıyıya yaklaşırken bilmesi gerekenleri anlattı. Liman çizimlerine sığlıklar, rüzgârlar ve içme suyu bulunabilecek yerler hakkında notlar ekledi.',
'Pîrî Reis of Gallipoli first sailed the Mediterranean with his uncle Kemal Reis. To make his world map of 1513 he compared several nautical charts. The surviving fragment shows both shores of the Atlantic.',
'His Book of Navigation describes what captains needed to know when approaching the coast. He paired harbour drawings with notes on shallows, winds and sources of fresh water.'],
['Evliya Çelebi','1611 – 1680’ler','Seyyah ve yazar','Traveller and writer','evliya-celebi',18,
'Evliya Çelebi, on ciltlik Seyahatnâme’sine doğduğu şehir İstanbul’u anlatarak başlar. Saray çevresiyle kurduğu bağlar ve görevlilerin maiyetinde yaptığı yolculuklar onu Balkanlar’dan Mısır’a kadar götürdü.',
'Çarşılardaki esnafı, yerel ağızları ve yemekleri kaydetti. Gördükleriyle duyduğu hikâyeleri ve mizahı iç içe geçirdiği için anlattığı sayıları ve olağanüstü olayları başka kaynaklarla karşılaştırmak gerekir.',
'Evliya began his ten-volume Book of Travels with Istanbul, the city of his birth. His connections at court and his journeys with officials took him from the Balkans to Egypt.',
'He recorded trades, dialects and local dishes. His writing combines observation with humour and stories heard along the way, so readers should compare his figures and extraordinary accounts with other sources.'],
['Hürrem Sultan','ö. 1558','Vakıf kurucusu','Patron and benefactor','hurrem-sultan',9,
'Kanûnî Sultan Süleyman’ın eşi ve II. Selim’in annesi Hürrem Sultan, padişah seferdeyken ona yazdığı mektuplarda hem ailesinden hem başkentteki gelişmelerden söz etti. Lehistan sarayıyla da yazıştı.',
'İstanbul’un Haseki semtinde Sinan’a yaptırdığı külliyeye zamanla medrese, imaret ve darüşşifa eklendi. Kudüs’te kurduğu imaret yüzyıllar boyunca yemek dağıttı.',
'The wife of Süleyman and mother of Selim II, Hürrem sent the sultan news of their family and the capital while he was away. She also corresponded with the Polish court.',
'The Istanbul complex she commissioned from Sinan in Haseki grew to include a college, a kitchen and a hospital. Her foundation in Jerusalem served meals for centuries.'],
['Kösem Sultan','ö. 1651','Valide sultan','Queen mother','kosem-sultan',16,
'I. Ahmed’in hasekisi Kösem Sultan, oğlu IV. Murad küçük yaşta tahta çıktığında yönetimde söz sahibi oldu. Devlet adamlarıyla yazışmaları, saray ile vezirler arasındaki müzakerelere ışık tutar.',
'Oğlu İbrahim ve torunu IV. Mehmed dönemlerinde de siyasette etkiliydi. Üsküdar’daki Çinili Cami ve çevresindeki eğitim ve hayır yapıları onun vakıfları arasındadır.',
'Kösem, consort of Ahmed I, exercised authority when her son Murad IV came to the throne as a child. Her correspondence reveals the negotiations between the palace and the viziers.',
'She remained influential under her son İbrahim and grandson Mehmed IV. Her charitable foundations include the Tiled Mosque in Üsküdar and the schools and services around it.'],
['Barbaros Hayreddin Paşa','ö. 1546','Kaptan-ı derya','Grand admiral','barbaros-hayreddin-pasa',9,
'Midilli’de doğan Hızır, ağabeyi Oruç Reis ile Batı Akdeniz’de faaliyet gösterdi. Cezayir’in Osmanlı yönetimiyle bağ kurmasında rol aldı. Kanûnî onu Osmanlı donanmasının başına getirdi.',
'1538’deki Preveze zaferi Akdeniz’deki deniz gücü dengesini Osmanlılar lehine değiştirdi. Hayatını ve seferlerini anlatan Gazavât-ı Hayreddin Paşa, denizcilerin dünyasına içeriden bakar.',
'Born on Lesbos, Hızır sailed the western Mediterranean with his elder brother Oruç. He helped bring Algiers under Ottoman protection. Süleyman later put him in command of the fleet.',
'The victory at Preveza in 1538 shifted the Mediterranean balance of power towards the Ottomans. An account of his life and voyages offers an insider’s view of the seafaring world.'],
['Akşemseddin','ö. 1459','Âlim ve mutasavvıf','Scholar and mystic','aksemseddin',6,
'Medrese eğitimi alan Akşemseddin, Ankara’da Hacı Bayrâm-ı Velî’ye bağlandı. Göynük’te ders verdi, tasavvuf ve tıpla ilgili eserler kaleme aldı.',
'1453 kuşatması sırasında II. Mehmed’in yanındaydı. Padişaha gönderdiği bir mektup, kuşatmanın zor günlerinde yaşanan kaygıları ve ona verdiği öğütleri günümüze taşır.',
'After studying in religious colleges, Akşemseddin joined Hacı Bayram Veli in Ankara. He taught in Göynük and wrote on mysticism and medicine.',
'He accompanied Mehmed II during the siege of 1453. A letter to the sultan preserves both the anxieties of those days and the counsel he offered.'],
['Matrakçı Nasuh','ö. 1564','Nakkaş ve matematikçi','Painter and mathematician','matrakci-nasuh',9,
'Nasuh’un uğraşları arasında tarih yazımı, matematik ve resim vardı. Hesap kitaplarında gündelik ticarette ve arazi ölçümünde karşılaşılan problemleri örneklerle ele aldı.',
'Beyân-ı Menâzil’de İstanbul’dan Bağdat’a giden sefer yolunu resmetti. Kentleri tanımak için camilerin, köprülerin ve surların cephelerini kuşbakışı yolların arasına yerleştirdi.',
'Nasuh wrote history, studied mathematics and painted. His arithmetic books used examples drawn from everyday trade and land measurement.',
'In his illustrated account of the campaign route from Istanbul to Baghdad, he made towns recognisable by setting the façades of mosques, bridges and walls among roads seen from above.']
]
function notablePortrait(i){
 return `<span class="oil" aria-hidden="true" style="background-image:url(bio${Math.floor(i/4)}.webp);background-position:${i%2*100}% ${Math.floor(i%4/2)*100}%"></span>`
}
function notables(h){
 function grid(){
 h.innerHTML=`<div class="masters">${luminaries.map((m,i)=>`<button data-bio="${i}">${notablePortrait(i)}<span>${m[0]}<small>${m[EN?3:2]}</small></span></button>`).join('')}</div><small>${tr('Portreler temsili olarak çizilmiştir.','The portraits are artistic interpretations.')}</small>`
 h.querySelectorAll('[data-bio]').forEach(el=>el.onclick=()=>read(+el.dataset.bio));h.scrollTop=0
 }
 function read(i){
 const [name,life,t,e,slug,sultan,a,b,c,d]=luminaries[i]
 h.innerHTML=`<div class="shelf"><button class="prev round" aria-label="${tr('Önceki','Previous')}"><svg><use href="#next"/></svg></button><button id="grid">${tr('Tüm portreler','All portraits')} · ${seq(i)} / 08</button><button class="next round" aria-label="${tr('Sonraki','Next')}"><svg><use href="#next"/></svg></button></div>
 <div class="folio">${notablePortrait(i)}<article><div class="kicker">${tr(t,e)} · ${EN?life.replace('ö.','d.').replace('1680’ler','1680s'):life}</div><h3>${name}</h3>
 <p>${tr(a,c)}</p><p>${tr(b,d)}</p><a target="_blank" rel="noopener" href="https://islamansiklopedisi.org.tr/${slug}">TDV İslâm Ansiklopedisi ↗</a>
 ${row('king'+sultan,dynasty[sultan].name,tr('İlgili padişah','Related sultan'))}</article></div>`
 $('#grid').onclick=grid;$('.shelf .prev').onclick=()=>read((i+7)%8);$('.shelf .next').onclick=()=>read((i+1)%8);h.scrollTop=0
 }
 grid()
}
