const chosenLanguage=new URLSearchParams(location.search).get('lang')||'tr',EN=['en','de','fr','es','ar','ja'].includes(chosenLanguage)
const tr=(a,b)=>EN?b:a
const uiText={
'Hayatını keşfet':'Explore his life',
'Cumhuriyet’in kurucusunu kendi sözleri ve dönemin fotoğraflarıyla tanıyın.':'Meet the founder of the Republic through his words and photographs of the era.',
'22 eser':'22 objects',
'Ses seçimi':'Sound selection','Ortam sesi':'Ambient sound',
'Müzik':'Music','Mehter Marşları':'Mehter Marches',
'Osmanlıca':'Ottoman Turkish','Yaşayan':'Living','İstanbul':'Istanbul','Sokağa çık':'Walk the street','Dünya küresi':'Globe','Haliç kıyısında yürüyün. Altı dönemin aynı sokağı nasıl değiştirdiğini görün.':'Walk the Golden Horn waterfront. See one street change across six eras.',
'Başa dön':'Back to start','Keşfet':'Explore','Bölümler':'Chapters','Giriş':'Introduction','Tarihi dinle':'Listen to history','Kaydır':'Scroll','3D Müze':'3D Museum','Osmanlı':'Ottoman','İmparatorluğu':'Empire','Kronoloji':'Timeline','Keşfe başla':'Begin exploring','Tarih şeridi':'Timeline','Hanedan':'Dynasty','Padişahlar':'Sultans','Padişahları tanı':'Meet the sultans','Gelenekler':'Traditions','Kültür':'Arts','ve Sanat':'& Culture','Sanatları keşfet':'Explore the arts','Millî':'National','Mücadele':'Struggle','42 olay':'42 events','12 kişi':'12 people','13 eser':'13 objects','Sesli rehber':'Audio guide','Müzeye gir':'Enter museum','Kapat':'Close','Önceki bölüm':'Previous chapter','Sonraki bölüm':'Next chapter','Ortam sesini aç':'Turn sound on','Ortam sesini kapat':'Turn sound off','Ses Kapalı':'Sound off','Ses Açık':'Sound on',
'Osmanlı’dan Cumhuriyet’e yedi dönemi ve 180 olayı keşfedin.':'Explore seven periods and 180 events from the Ottoman era to the Republic.',
'Osman Gazi’den Vahdeddin’e 36 padişahın kararları ve dönemleri.':'Explore the reigns of 36 sultans, from Osman to Mehmed VI.',
'İznik’in çini atölyelerinden Sinan’ın kubbelerine uzanan bir yolculuk.':'From the tile workshops of İznik to the domes of Sinan.',
'Mondros’tan Cumhuriyet’e, bağımsızlığa giden yolu açan kararlar ve insanlar.':'From the Armistice of Mudros to the Republic, follow the people who shaped the path to independence.',
'Bir sikkeyi çevirin, bir fermanı açın, Süleymaniye’ye yukarıdan bakın.':'Turn a coin, unroll a decree or see the Süleymaniye Mosque from above.',
'Kültür ve Sanat':'Arts & Culture','Millî Mücadele':'National Struggle','Osmanlı mirası':'Ottoman heritage','Önceki':'Previous','Sonraki':'Next','Padişah seç':'Select a sultan','Padişah profili':'Sultan profile','Temsili portre':'Illustrative portrait','İcraatlar ve dönem olayları':'Decisions and events of the reign','Biyografiyi Vikipedi’de oku':'Biography on Wikipedia','Dönem seç':'Choose a period','Tüm dönemler · 1299–1923':'All periods · 1299–1923','Olay, yıl veya kişi ara':'Search events, years or people','Filtreleri temizle':'Clear filters','Olay listesi':'Event list','Kişiler':'People','Bu aramayla eşleşen olay bulunamadı. Başka bir yıl ya da isim deneyin.':'No events found. Try a different name or year.','Profile dön':'Back to profile','Olay ayrıntısı':'Event details','Dönemin padişahı':'Reigning sultan','İlgili padişah':'Related sultan','Millî Mücadele’nin isimleri':'People of the National Struggle','Yakın tarihte':'Around this time','Millî Mücadele’den bir kişi seç':'Select a person','Millî Mücadele profili':'National Struggle profile','Fotoğraf kaynağı':'Photo source','İlgili olaylar':'Related events',
'Tam ekran':'Full screen','Tam ekrandan çık':'Leave full screen','Uzaklaştır':'Zoom out','Yakınlaştır':'Zoom in','Eser seç':'Choose an object','Dinleme konumu':'Audio progress','Önceki eser':'Previous object','Sonraki eser':'Next object','Temsili model · Döndürmek için sürükleyin.':'Illustrative model · Drag to rotate.','Duraklat':'Pause','Tekrar dene':'Try again','Durdur':'Stop','Otomatik döndür':'Auto rotate'
}
function localize(root){
 if(!EN)return
 function translate(s){let k=s.trim();return Object.hasOwn(uiText,k)?s.replace(k,uiText[k]):s}
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 while(walk.nextNode()){const n=walk.currentNode;if(!n.parentElement.matches('script,style'))n.nodeValue=translate(n.nodeValue)}
 for(let el of root.querySelectorAll('[aria-label],[title],[placeholder]'))for(let key of ['aria-label','title','placeholder'])if(el.hasAttribute(key))el.setAttribute(key,translate(el.getAttribute(key)))
}
if(EN){
 document.documentElement.lang='en'
 document.title='Devlet-i Aliyye — From the Ottoman Empire to the Republic'
 document.querySelector('meta[name=description]').content='Explore Ottoman history from 1299 to 1923 with interactive maps, 36 sultans and a 3D museum.'
 localize(document.body)
}
