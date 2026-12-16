const plateSource={
  "takvim": "https://commons.wikimedia.org/wiki/File:Takvimi_vekayi_1831.jpg",
  "tanzimat": "https://commons.wikimedia.org/wiki/File:Edict_of_G%C3%BClhane.jpg",
  "ferman": "https://commons.wikimedia.org/wiki/File:Sultan%E2%80%99s_Ferman_for_the_establishment_of_a_Bulgarian_Exarchate.jpg",
  "p1": "https://commons.wikimedia.org/wiki/File:Bursa,_Turkey,_ca._1895.jpg",
  "p2": "https://commons.wikimedia.org/wiki/File:Street_in_the_Suburbs_of_Adrianople_-_Walsh,_Allom_(165186708).jpg",
  "p8": "https://commons.wikimedia.org/wiki/File:The_oldest_photograph_of_Thessaloniki.jpg",
  "p14": "https://commons.wikimedia.org/wiki/File:Sarajevo_krajem_XIX_vijeka.jpg",
  "p20": "https://commons.wikimedia.org/wiki/File:Interior_of_a_house,_Damascus,_Holy_Land,_1890s.jpg",
  "p17": "https://commons.wikimedia.org/wiki/File:Egyptian_views._Cairo_(Masr)._Scene_in_old_Cairo_LOC_matpc.00095.jpg",
  "p7": "https://commons.wikimedia.org/wiki/File:Jeruselum_1918_Hurley_SLNSW_FL520655.jpg",
  "p6": "https://commons.wikimedia.org/wiki/File:Greek_army_Smyrne_1919.jpg",
  "p9": "https://commons.wikimedia.org/wiki/File:Atat%C3%BCrk_TBMM'den_%C3%A7%C4%B1karken.jpg",
  "p5": "https://commons.wikimedia.org/wiki/File:Grand_Rue_de_Pera,_Constantinople_LCCN2004672935_(cropped).jpg"
}
// The first eight entries retain their permanent positions for the documentary and writing exercises.
const cityPlates=[]
let requestedRecord=0,requestedTown=0
function visitRecord(id){requestedRecord=id;openPage('records')}
function visitTown(id){requestedTown=id;openPage('cities')}
{
 const facsimiles=[
 ['takvim',1831,'Resmî gazete','Official gazette','Takvîm-i Vekâyi','Takvîm-i Vekâyi',
 'II. Mahmud döneminde yayımlanmaya başlayan resmî gazete, atama ve devlet kararlarını okurlara duyuruyordu.',
 'Bu yaprak yeniden basımın tanıtımıdır. 1831, gazetenin yayın hayatına başladığı yıldır.',
 'The official gazette began publishing under Mahmud II, informing readers of appointments and government decisions.',
 'This page introduces a reprint. The date refers to the launch of the newspaper.',
 'Takvîm-i Vekâyi · PD'],
 ['tanzimat',1839,'Ferman','Edict','Tanzimat Fermanı','Edict of Gülhane',
 'Mustafa Reşid Paşa, 3 Kasım 1839’da Gülhane’de Sultan Abdülmecid’in fermanını okudu. Metin, can, mal ve namus güvenliğini devletin güvencesine almayı vaat ediyordu.',
 'Üst bölümdeki tuğra hükümdarı temsil eder. Metin, vergi toplama ve askere alma usullerinin de düzenlenmesini öngörür.',
 'On 3 November 1839 Mustafa Reşid Pasha read Sultan Abdülmecid’s edict at Gülhane. It promised protection of life, property and honour.',
 'The monogram above the text represents the sultan. The edict also envisaged changes to taxation and conscription.',
 'Maldek™ · Edict of Gülhane · WebP'],
 ['ferman',1870,'Ferman','Edict','Bulgar Eksarhlığı Fermanı','Bulgarian Exarchate',
 'Sultan Abdülaziz’in fermanı Bulgar Eksarhlığının kuruluşuna resmî dayanak sağladı. Böylece Osmanlı topraklarında yeni bir Ortodoks kilise idaresi oluştu.',
 'Üç sütunun üzerindeki başlıklarla sağ üstteki tuğrayı karşılaştırın.',
 'Sultan Abdülaziz’s decree established the Bulgarian Exarchate, a new Orthodox ecclesiastical administration within the empire.',
 'Compare the headings above the three columns and the imperial monogram on the right.',
 'Abdülaziz · PD']
 ]
 for(const [key,year,kind,enKind,title,enTitle,info,modern,enInfo,enModern,credit] of facsimiles){
  documentsData.push({title,enTitle,year,kind,enKind,info,enInfo,modern,enModern,credit,img:'documents/'+key+'.webp',source:plateSource[key],share:key==='tanzimat'})
 }
 const plates=[
 ['p1','1890–1905','Bursa ovasına bakış','Looking across Bursa',
 'Renklendirilmiş fotokrom baskıda kent, ağaçların arasından ovaya doğru yayılıyor.','Ön plandaki koyu yeşil ile uzaktaki açık tonları karşılaştırın. Baskının renklerini atölye belirledi.',
 'The city stretches from a wooded hillside into the plain in this photochrom print.','Compare the dark foreground and pale horizon. The print workshop chose the colours.',
 'Detroit Publishing Co. · Library of Congress · trialsanderrors · PD'],
 ['p2',1841,'Edirne’de bir mahalle','A street in Edirne',
 'Thomas Allom’un gravüründe üst katları sokağa taşan evler ve bir çeşme çevresinde toplanan insanlar görülür.','Binaların çıkmalarına ve daralan sokak çizgisine bakın. Sanatçının seçtiği perspektif sahneye derinlik verir.',
 'An engraving after Thomas Allom shows projecting houses and people gathered by a fountain.','Follow the overhanging upper floors towards the narrowing street. The artist’s perspective gives the scene depth.',
 'Thomas Allom · Polona · PD'],
 ['p8',1863,'Selanik kıyısı','The Thessaloniki waterfront',
 'Josef Székely, Selanik’i kıyıdan geniş bir açıyla fotoğrafladı. Su ile yerleşim alanı arasındaki sur çizgisi hâlâ seçilebiliyor.','Kamera, kıyı surlarının yıkılmasından önceki limanı kaydetti. Kıyının kıvrımını izleyin.',
 'Josef Székely captured the curving waterfront of Thessaloniki. A line of walls still divides the sea from the town.','Follow the walls along the shore. The photographer recorded the port before their demolition.',
 'Josef Székely · PD'],
 ['p14','≈ 1890','Saraybosna vadisi','Sarajevo in the valley',
 'Fotoğraf, 1878’de başlayan Avusturya-Macaristan idaresi sırasında Osmanlı döneminden kalan şehir dokusunu gösterir.','Ön plandaki çadırlardan yamaçlara uzanan evlere ve aralarındaki minarelere bakın.',
 'The photograph shows Sarajevo’s Ottoman urban fabric under the Austro-Hungarian administration that began in 1878.','Look beyond the tents to the houses climbing the slopes and the minarets between them.',
 'Sarajevo krajem XIX vijeka · PD'],
 ['p20','1890–1899','Şam’da bir evin içi','Inside a Damascus house',
 'Bu fotokrom baskı, Şam’da kemerli bir oturma bölümünün duvar bezemelerini ve döşemelerini gösterir.','Kemerden sedirlere doğru inen yatay taş sıralarını izleyin. Renkler baskı aşamasında eklendi.',
 'This photochrom print records the decoration and furnishings of an arched sitting area in Damascus.','Trace the alternating masonry bands down to the seats. Colour was added during printing.',
 'Detroit Publishing Co. · Library of Congress · ppmsca.02674 · PD'],
 ['p17',1900,'Eski Kahire’de kıyı','Waterfront in Old Cairo',
 'Matson koleksiyonundaki negatif, eski Kahire’de yapılarla su arasındaki gündelik hayatı gösterir.','Kıyıya bağlanan küçük tekneleri inceleyin. Kentin suyla ilişkisini nasıl gösteriyorlar?',
 'This negative in the Matson Collection records daily life along the water in Old Cairo.','Look at the small boats moored near the buildings. What do they suggest about life along the water?',
 'Matson Collection · Library of Congress · matpc.00095 · PD'],
 ['p7',1918,'Havadan Kudüs','Jerusalem from above',
 'Frank Hurley’nin hava fotoğrafı, Osmanlı yönetiminin 1917’de sona ermesinden kısa süre sonra Kudüs’ü gösterir.','Surların içindeki sık yapı dokusunu dışarıya açılan yollarla karşılaştırın.',
 'Frank Hurley photographed Jerusalem from the air shortly after Ottoman rule ended in 1917.','Compare the tightly packed buildings within the walls and the roads outside.',
 'Frank Hurley · State Library of New South Wales · PXA 86 · PD'],
 ['p6',1919,'İzmir’in işgali','Occupation of Izmir',
 '15 Mayıs 1919’da Yunan birlikleri İzmir’e çıktı. Fotoğraf, rıhtım boyunca ilerleyen kalabalığı gösterir.','Kaynakta 2 Mayıs yazıyor. Jülyen takvimindeki bu tarih, Miladi takvimde 15 Mayıs’a karşılık gelir.',
 'Greek troops landed in Izmir on 15 May 1919. The photograph shows the crowd along the quay.','The source gives 2 May in the Julian calendar, equivalent to 15 May in the Gregorian calendar.',
 'Ιστορία του Ελληνικού Έθνους · XV · PD'],
 ['p9',1929,'Ankara’da Meclis çıkışı','Leaving Parliament in Ankara',
 'Mustafa Kemal Atatürk, 29 Ekim 1929’da Ankara’daki İkinci Meclis binasından çıkıyor.','Cumhuriyet altı yıl önce Birinci Meclis binasında ilan edilmişti. Kapının üstündeki yazıya bakın.',
 'Mustafa Kemal Atatürk leaves the second parliament building in Ankara on 29 October 1929.','The Republic had been proclaimed six years earlier in the first building. Look at the inscription over the door.',
 'Atatürk TBMM’den çıkarken · PD'],
 ['p5',1912,'Beyoğlu’nda Cadde-i Kebir','Grande Rue de Péra',
 'İstanbul’da bugünkü İstiklâl Caddesi’nin 1912 tarihli görüntüsü. Yayalarla atlılar aynı caddeyi kullanıyor.','Önce zemin kattaki dükkânları, sonra üst katlardaki pencere sıralarını inceleyin.',
 'Pedestrians and riders share today’s İstiklâl Avenue in this 1912 view of Istanbul.','Compare the shops at street level with the rows of windows above.',
 'Underwood & Underwood · Library of Congress · 2004672935 · PD']
 ]
 plates.forEach(([key,year,title,enTitle,info,modern,enInfo,enModern,credit],i)=>{
  const engraving=i===1,colour=i===0||i===4
  const town=i<towns.length?i:null
  if(town!==null)cityPlates.push(documentsData.length)
  documentsData.push({year,title,enTitle,info,modern,enInfo,enModern,credit,town,cityView:true,
   kind:engraving?'Gravür':colour?'Fotokrom':'Fotoğraf',enKind:engraving?'Engraving':colour?'Photochrom':'Photograph',
   img:'documents/'+key+'.webp',source:plateSource[key]})
 })
 const dates=['1451–1481','1520–1566','1623–1640','1648–1687','1703–1730','1789–1807','1822–1823',1860,1867,'1876–1909']
 courtItems.forEach((item,i)=>{
  const note=[0,1,2,3,4,5,9].includes(i)?['Tarih aralığı hükümdarın saltanatını gösterir.','The range gives the reign, not the date of the object.']:['Belgenin tarihi görselin kaynak kaydına dayanır.','The date follows the catalogue entry.']
  documentsData.push({title:item.title[0],enTitle:item.title[1],info:item.info[0],enInfo:item.info[1],img:item.img,source:item.source,credit:item.credit,king:item.king,
  year:dates[i],kind:'Saray koleksiyonu',enKind:'Court collection',modern:note[0],enModern:note[1]})
 })
 const entry=collection.find(x=>x[0]==='records')
 entry[3]=documentsData.length+' kayıt';entry[4]=documentsData.length+' records'
}
