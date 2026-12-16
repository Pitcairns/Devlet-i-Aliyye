// Kişi numaraları, bu listedeki sabit sırayı izler.
const people=[
 ['Mustafa Kemal Atatürk','1881–1938','Meclis Başkanı ve Başkomutan','1919’da Anadolu’daki direniş örgütlerini ortak bir program etrafında birleştirmeye çalıştı. Erzurum ve Sivas kongrelerinde seçilen Temsil Heyeti’ne başkanlık etti.','Ankara’da açılan Meclis’in ilk başkanı oldu. 1921’de başkomutanlığı üstlendi. Zaferin ardından Cumhuriyet’in ilanına ilişkin anayasa değişikliğini İsmet Paşa ile hazırladı ve ilk cumhurbaşkanı seçildi.'],
 ['İsmet İnönü','1884–1973','Batı Cephesi komutanı ve başdelege','İsmet Bey, Batı Cephesi’nde düzenli ordunun kuruluşunda görev aldı. 1921’deki iki İnönü muharebesinde Yunan ordusunun ilerleyişini durduran kuvvetlere komuta etti.','Mudanya’da ateşkes görüşmelerini, Lozan’da ise barış heyetini yönetti. Görüşmelerde kapitülasyonların kaldırılması ve Türkiye’nin egemenlik hakları üzerinde durdu. Cumhuriyet’in ilk hükümetini kurdu.'],
 ['Fevzi Çakmak','1876–1950','Genelkurmay Başkanı','İstanbul’un işgalinden sonra Ankara’ya geçti. İlk Meclis hükümetinde Millî Müdafaa Vekili olarak ordunun personel, ulaştırma ve ikmal işlerini yönetti.','1921’de Genelkurmay Başkanlığı görevini üstlendi. Sakarya’dan Büyük Taarruz’a uzanan dönemde Mustafa Kemal Paşa ve İsmet Paşa ile çalıştı. Büyük Zafer’in ardından mareşalliğe yükseltildi.'],
 ['Kâzım Karabekir','1882–1948','Doğu Cephesi komutanı','Erzurum’daki 15. Kolordu’nun komutanıydı. Mustafa Kemal Paşa askerlikten ayrıldığında ona desteğini sürdürdü. Bu tutumu Erzurum Kongresi’nin toplanması açısından önemliydi.','Doğu Cephesi’nde Kars’ın alınmasının ardından Gümrü görüşmelerinde Ankara heyetine başkanlık etti. 1921’de Kars Antlaşması’nı imzalayan Türk heyetinde yer aldı. Savaşta ailesini kaybeden çocukların eğitimine yönelik kurumlar da kurdu.'],
 ['Ali Fuat Cebesoy','1882–1968','Batı Cephesi komutanı ve elçi','Ankara merkezli 20. Kolordu’nun komutanı olarak Anadolu’daki direnişi destekledi. Amasya Genelgesi’nin hazırlanmasına katıldı. Sivas Kongresi sonrasında Batı Anadolu’daki millî kuvvetlerin eşgüdümünü üstlendi.','Ankara hükümetinin Moskova büyükelçisi olarak diplomasi alanına geçti. 16 Mart 1921’de Sovyet Rusya ile imzalanan Moskova Antlaşması’nda Türkiye’yi temsil eden delegeler arasındaydı.'],
 ['Rauf Orbay','1881–1964','Bahriye Nazırı ve hükümet başkanı','Osmanlı hükümeti adına Mondros Mütarekesi’ni imzalayan heyetin başkanıydı. Ertesi yıl Anadolu’ya geçerek Amasya, Erzurum ve Sivas’taki çalışmalara katıldı.','İstanbul’un işgalinde tutuklanıp Malta’ya gönderildi. Serbest kalınca Ankara’ya döndü. 1922–1923 yıllarında İcra Vekilleri Heyeti Başkanı olarak Mudanya ve Lozan görüşmeleri sırasında hükümeti yönetti.'],
 ['Refet Bele','1881–1963','Komutan ve Meclis temsilcisi','Mustafa Kemal Paşa ile Samsun’a çıkan heyette yer aldı. Amasya Genelgesi’nin hazırlanmasına katıldı ve Sivas Kongresi’nde Temsil Heyeti’ne seçildi.','Ankara hükümetlerinde İçişleri ve Millî Savunma bakanlıkları yaptı. Mudanya Mütarekesi’nden sonra İstanbul’a giderek Doğu Trakya’nın sivil idaresinin devralınması sürecinde Meclis hükümetini temsil etti.'],
 ['Halide Edib Adıvar','1882–1964','Yazar ve haberci','İzmir’in işgalini protesto eden Sultanahmet mitingindeki konuşmasıyla tanındı. 1920’de Ankara’ya geçerken Yunus Nadi ile bağımsız bir haber ajansı kurma fikrini geliştirdi.','Anadolu Ajansı’nın kuruluşunda ve ilk haberlerinin hazırlanmasında çalıştı. Batı Cephesi’nde görev aldı. Savaşın tanıklıklarını Türk’ün Ateşle İmtihanı adlı anı kitabında anlattı.'],
 ['Mehmet Âkif Ersoy','1873–1936','Şair ve Burdur milletvekili','Anadolu’da verdiği vaazlar ve Sebîlürreşad dergisindeki yazılarıyla Millî Mücadele’ye destek topladı. İlk Büyük Millet Meclisi’nde Burdur’u temsil etti.','Ankara’da Taceddin Dergâhı’nda yazdığı İstiklâl Marşı, 12 Mart 1921’de Meclis tarafından millî marş olarak kabul edildi. Yarışmanın para ödülünü ihtiyaç sahibi kadın ve çocuklara iş öğreten Dârülmesâi’ye bağışladı.'],
 ['Fatma Seher Erden','1888–1955','Kara Fatma · Millî kuvvetler','Kara Fatma adıyla tanınan Fatma Seher, kadın ve erkek gönüllülerden oluşan bir müfrezenin başında görev aldı. Özellikle İzmit ve çevresindeki direnişte etkin oldu.','Batı Cephesi’nde Millî Mücadele’ye katıldı. Kendi anılarında esir düştüğünü ve kaçarak görevine döndüğünü anlatır. İstiklâl Madalyası ile onurlandırıldı.'],
 ['Adnan Adıvar','1882–1955','Hekim ve milletvekili','İstanbul’dan Anadolu’ya geçerek ilk Meclis’e katıldı. Mayıs 1920’de kurulan hükümette ilk Sıhhiye ve Muavenet-i İçtimaiye Vekili, yani sağlık ve sosyal yardım bakanı oldu.','Salgın hastalıklar ve göçlerle karşı karşıya olan Anadolu’da sağlık hizmetlerinin örgütlenmesi için çalıştı. Daha sonra Meclis başkan vekilliği ve Ankara hükümetinin İstanbul temsilciliğini yaptı.'],
 ['Yusuf Kemal Tengirşenk','1878–1969','Dışişleri Bakanı','Meclis hükümetinin iktisat ve dışişleri kadrolarında görev aldı. Moskova’da Sovyet Rusya ile yürütülen müzakerelerde Türk heyetinin başkanlığını üstlendi.','1921’de Moskova ve Ankara antlaşmalarına imza attı. Sovyet Rusya ve Fransa’yla varılan anlaşmalar Ankara hükümetinin diplomatik konumunu güçlendirdi.']
]
const struggle=[
 ['1918-10-30','Mondros Mütarekesi',[5],'Rauf Bey başkanlığındaki Osmanlı heyeti ile Britanya temsilcileri Limni Adası’nın Mondros Limanı’nda ateşkesi imzaladı. Osmanlı Devleti için Birinci Dünya Savaşı sona erdi. Antlaşmanın 7. maddesi, İtilaf Devletlerine güvenliklerini tehdit eden bir durum ortaya çıktığında stratejik noktaları işgal etme imkânı tanıyordu.',0],
 ['1918-11-13','İtilaf donanması İstanbul’da',[],'İtilaf Devletlerinin savaş gemileri İstanbul önlerine demirledi ve kente asker çıkarıldı. Böylece fiilî işgal dönemi başladı. İtilaf Devletleri İstanbul’u 16 Mart 1920’de resmen işgal edecekti.'],
 ['1919-05-15','İzmir’in işgali',[],'İtilaf Devletlerinin izniyle Yunan birlikleri İzmir’e çıktı. İşgal, Anadolu’nun birçok kentinde protestolara yol açtı. Batı Anadolu’da yerel direniş örgütleri ve Kuvâ-yi Milliye birlikleri oluştu.'],
 ['1919-05-19','Mustafa Kemal Paşa Samsun’da',[0,6],'Dokuzuncu Ordu Müfettişi olarak görevlendirilen Mustafa Kemal Paşa, Bandırma vapuruyla Samsun’a ulaştı. Resmî görevi bölgede asayişi sağlamaktı. Havza ve Amasya’ya geçerek yerel direnişleri ülke çapında bir harekete dönüştürmek için temaslar kurdu.',1],
 ['1919-05-23','Sultanahmet Mitingi',[7],'İstanbul’daki Sultanahmet Meydanı’nda on binlerce kişi İzmir’in işgalini protesto etti. Halide Edib’in de aralarında bulunduğu konuşmacılar, işgallere karşı kamuoyunu harekete geçirmeye ve seslerini yabancı devletlere duyurmaya çalıştı.'],
 ['1919-06-22','Amasya Genelgesi',[0,5,4,6],'Genelge, milletin bağımsızlığını yine milletin azim ve kararının kurtaracağını ilan etti. İstanbul hükümetinin durumuna dikkat çekildi ve ülkenin her yanından seçilecek delegelerin Sivas’ta toplanması istendi.'],
 ['1919-07-23','Erzurum Kongresi',[0,3,5],'23 Temmuz–7 Ağustos arasında toplanan kongre, doğu vilayetlerinin geleceğini görüşmek üzere düzenlendi. Vatanın bir bütün olduğu ve parçalanamayacağı karara bağlandı. Mustafa Kemal Paşa başkanlığında bir Temsil Heyeti seçildi.'],
 ['1919-09-04','Sivas Kongresi',[0,5,6],'4–11 Eylül arasında toplanan delegeler, bölgesel direniş örgütlerini Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti adı altında birleştirdi. Manda ve himaye reddedildi. Temsil Heyeti’nin yetkileri bütün ülkeyi kapsayacak biçimde genişletildi.'],
 ['1919-12-09','Kadınların Sivas’ta örgütlenmesi',[],'Melek Reşit Hanım başkanlığında Anadolu Kadınları Müdafaa-i Vatan Cemiyeti kuruldu. Cemiyet işgallere karşı protesto telgrafları gönderdi, yardım topladı ve başka kentlerde şubeler açılmasına öncülük etti.'],
 ['1919-12-27','Temsil Heyeti Ankara’da',[0],'Mustafa Kemal Paşa ve Temsil Heyeti Ankara’ya ulaştı. Demiryolu ve telgraf bağlantıları ile Batı Anadolu’ya yakınlığı, kenti haberleşme ve yönetim açısından elverişli kılıyordu. Ankara kısa süre sonra yeni Meclis’e ev sahipliği yapacaktı.'],
 ['1920-01-28','Misak-ı Millî’nin kabulü',[5],'Son Osmanlı Meclis-i Mebusanı, bağımsızlık ve barış koşullarına ilişkin altı maddelik metni kabul etti. 17 Şubat’ta kamuoyuna açıklanan kararlar, Millî Mücadele’nin diplomatik hedeflerine dayanak oldu.'],
 ['1920-03-16','İstanbul’un resmen işgali',[5],'İtilaf kuvvetleri İstanbul’daki resmî kurumları denetim altına aldı ve aralarında Rauf Bey’in de bulunduğu milletvekillerini tutukladı. Meclis-i Mebusan çalışmalarına ara verdi. Ankara’da olağanüstü yetkilerle donatılmış yeni bir meclis için seçim çağrısı yapıldı.'],
 ['1920-04-06','Anadolu Ajansı’nın kuruluşu',[7,0],'Halide Edib ve Yunus Nadi’nin geliştirdiği haber ajansı fikri Ankara’da hayata geçti. Mustafa Kemal Paşa kuruluşu bir genelgeyle duyurdu. Ajans, Anadolu’daki gelişmeleri hem halka hem dış dünyaya aktardı.'],
 ['1920-04-23','Büyük Millet Meclisi’nin açılışı',[0,8,10],'Ankara’da Hacı Bayram Camii’ndeki cuma namazının ardından milletvekilleri ilk Meclis binasında toplandı. En yaşlı üye Şerif Bey açılışı yaptı. Ertesi gün Mustafa Kemal Paşa Meclis Başkanı seçildi. Meclis, yasama ve yürütme yetkilerini üstlendi.',2],
 ['1920-05-02','İlk Meclis hükümeti',[10,2,11],'Meclis, İcra Vekilleri Heyeti’nin seçilmesine ilişkin kanunu kabul etti. Ertesi gün bakanların seçimine başlandı. Sağlık, ekonomi, eğitim ve savunma gibi işler Ankara’da kurulan yeni bir idareye bağlandı.'],
 ['1920-08-10','Sevr Antlaşması',[],'İstanbul hükümetinin temsilcileri, Osmanlı topraklarının büyük bölümünün paylaşılmasını öngören antlaşmayı imzaladı. Ankara’daki Meclis metni reddetti. Antlaşma yürürlüğe girmedi. Millî Mücadele’nin ardından barış koşulları Lozan’da yeniden görüşüldü.',3],
 ['1920-11-19','Kastamonu’da Nasrullah vaazı',[8],'Mehmet Âkif, Nasrullah Camii’nde Sevr Antlaşması’nın sonuçlarını ve bağımsızlık için birlikte hareket etmenin önemini anlattı. Vaazın Sebîlürreşad’da yayımlanması, metnin farklı illere ulaşmasını sağladı.'],
 ['1920-12-03','Gümrü Antlaşması',[3],'2 Aralık’ı 3 Aralık’a bağlayan gece Ankara hükümeti ile Ermenistan Cumhuriyeti temsilcileri Gümrü’de antlaşma imzaladı. Ermenistan’daki yönetim değişikliği nedeniyle antlaşma onaylanmadı. Doğu sınırı 1921’de Moskova ve Kars antlaşmalarıyla düzenlendi.'],
 ['1921-01-10','Birinci İnönü Muharebesi',[1],'6–10 Ocak günlerinde Eskişehir yönünde ilerleyen Yunan kuvvetleri İnönü çevresinde durduruldu. Bu sonuç, Ankara’nın kurmaya çalıştığı düzenli orduya duyulan güveni güçlendirdi.'],
 ['1921-01-20','Teşkilât-ı Esasiye Kanunu',[0],'Meclis, yeni devletin ilk anayasasını kabul etti. İlk maddede egemenliğin kayıtsız şartsız millete ait olduğu belirtildi. Yasama ve yürütme yetkileri Büyük Millet Meclisi’nde toplandı.'],
 ['1921-03-12','İstiklâl Marşı’nın kabulü',[8],'Mehmet Âkif’in kaleme aldığı şiir, Maarif Vekili Hamdullah Suphi Bey tarafından Meclis’te okundu. Milletvekilleri şiiri millî marş olarak kabul etti. Bugün kullanılan Osman Zeki Üngör bestesi daha sonraki yıllarda benimsendi.'],
 ['1921-03-16','Moskova Antlaşması',[11,4],'Ankara hükümeti ile Sovyet Rusya dostluk antlaşması imzaladı. Metin, iki tarafın birbirine zorla kabul ettirilen antlaşmaları tanımamasını öngördü ve kuzeydoğu sınırının belirlenmesinde temel oluşturdu.'],
 ['1921-04-01','İkinci İnönü Muharebesi',[1],'23 Mart’ta başlayan Yunan ilerleyişi İnönü çevresinde durduruldu. Nisan başında Yunan birlikleri geri çekildi. Mustafa Kemal Paşa, İsmet Paşa’ya gönderdiği telgrafta başarının ülkenin geleceği açısından taşıdığı önemi vurguladı.'],
 ['1921-06-28','İzmit’te işgalin sonu',[9],'Yunan birliklerinin çekilmesiyle İzmit’te işgal sona erdi. Kara Fatma ve beraberindeki gönüllülerin de faaliyet gösterdiği Kocaeli bölgesi, İstanbul ile Anadolu arasındaki haberleşme ve ulaşım açısından önem taşıyordu.'],
 ['1921-07-24','Kütahya ve Eskişehir’in kaybı',[0,1,2],'Temmuz muharebelerinde Afyon, Kütahya ve Eskişehir Yunan denetimine geçti. Türk ordusu Sakarya Nehri’nin doğusuna çekildi. Ankara’da Meclis’in başka bir kente taşınması bile tartışıldı.'],
 ['1921-08-05','Başkomutanlık Kanunu',[0],'Büyük Millet Meclisi, Mustafa Kemal Paşa’ya üç ay süreyle başkomutanlık görevini verdi. 7 ve 8 Ağustos’ta yayımlanan Tekâlif-i Milliye emirleriyle ordunun giyecek, yiyecek ve taşıma ihtiyaçları için halktan katkı istendi.'],
 ['1921-09-13','Sakarya Meydan Muharebesi',[0,1,2,7],'23 Ağustos’ta başlayan ve 22 gün süren muharebe, Yunan ordusunun Sakarya’nın batısına çekilmesiyle sona erdi. Ankara üzerindeki doğrudan tehdit geriledi. Meclis, 19 Eylül’de Mustafa Kemal Paşa’ya gazilik unvanı ve mareşal rütbesi verdi.'],
 ['1921-10-13','Kars Antlaşması',[3],'Ankara hükümeti, Ermenistan, Azerbaycan ve Gürcistan’ın Sovyet yönetimleriyle antlaşma imzaladı. Moskova’da belirlenen sınır düzeni Kafkas cumhuriyetleriyle de kabul edildi.'],
 ['1921-10-20','Ankara Antlaşması',[11],'Yusuf Kemal Bey ile Fransız temsilci Franklin-Bouillon arasında imzalanan antlaşma, Fransa ile güney cephesindeki çatışmaları sona erdirdi. Fransız kuvvetleri bölgeden çekilmeye başladı. İskenderun sancağı için özel bir idare öngörüldü.'],
 ['1922-08-26','Büyük Taarruz',[0,1,2,9],'Türk ordusunun Afyonkarahisar çevresinde başlattığı taarruzla Batı Cephesi’nde savaşın son safhasına girildi. 27 Ağustos’ta Afyonkarahisar geri alındı. 30 Ağustos’ta Dumlupınar’da belirleyici muharebe yapıldı.'],
 ['1922-08-30','Başkomutanlık Meydan Muharebesi',[0,1,2],'Dumlupınar çevresinde kazanılan zaferle Yunan ordusunun Batı Anadolu’daki ana kuvvetleri yenilgiye uğradı. Büyük Taarruz’un bu dönüm noktası Türkiye’de Zafer Bayramı olarak kutlanır.'],
 ['1922-09-09','İzmir’in kurtuluşu',[1,0],'Türk birlikleri İzmir’e girdi ve 15 Mayıs 1919’da başlayan işgal sona erdi. Eylül ortasında çıkan büyük yangın, kentin geniş bir bölümünü tahrip etti ve çok sayıda insanı evsiz bıraktı.'],
 ['1922-10-11','Mudanya Mütarekesi',[1,5,6],'İsmet Paşa’nın Ankara hükümetini temsil ettiği görüşmeler sonunda ateşkes imzalandı. Doğu Trakya’nın savaşılmadan devralınması kararlaştırıldı. Refet Paşa bu süreçte Ankara hükümetini temsil etmek üzere İstanbul’a gönderildi.',4],
 ['1922-11-01','Saltanatın kaldırılması',[0,5],'Büyük Millet Meclisi saltanatı kaldırdı. Böylece Lozan görüşmeleri öncesinde ülkeyi Ankara hükümetinin temsil edeceği kesinleşti. VI. Mehmed 17 Kasım’da İstanbul’dan ayrıldı.',5],
 ['1922-11-20','Lozan Konferansı’nın açılışı',[1,5],'İsmet Paşa başkanlığındaki Türk heyetinde Rıza Nur ve Hasan Saka da yer aldı. Sınırlar, kapitülasyonlar, borçlar ve Boğazlar tartışıldı. Görüşmeler Şubat 1923’te kesildi ve 23 Nisan’da yeniden başladı.'],
 ['1923-01-30','Türk-Yunan nüfus mübadelesi',[1],'Lozan’da imzalanan sözleşme, Türkiye’deki Rum Ortodokslarla Yunanistan’daki Müslümanların zorunlu mübadelesini düzenledi. Sözleşmede tanımlanan İstanbul Rumları ve Batı Trakya Müslümanları kapsam dışında kaldı. Yüz binlerce aile yaşadığı yeri terk etmek zorunda kaldı.'],
 ['1923-02-17','İzmir İktisat Kongresi',[0],'Çiftçi, tüccar, sanayici ve işçi temsilcileri İzmir’de toplandı. Mustafa Kemal Paşa açılış konuşmasında siyasi bağımsızlığın ekonomik bağımsızlıkla desteklenmesi gerektiğini vurguladı. Kongre 4 Mart’ta sona erdi.'],
 ['1923-07-24','Lozan Barış Antlaşması',[1,0],'İsmet Paşa başkanlığındaki heyet Türkiye adına barış antlaşmasını imzaladı. Türkiye’nin bağımsızlığı uluslararası barış düzeninde tanındı ve kapitülasyonlar kaldırıldı. Irak sınırı gibi bazı konular sonraki görüşmelere bırakıldı. Antlaşma 6 Ağustos 1924’te yürürlüğe girdi.'],
 ['1923-08-23','Meclis Lozan’ı onayladı',[1],'Yeni seçilen ikinci Meclis, Lozan Barış Antlaşması’nı onayladı. İmza ile onay farklı aşamalardı. Türkiye’nin onayından sonra İstanbul ve Boğazlar bölgesindeki İtilaf kuvvetlerinin tahliye takvimi işlemeye başladı.'],
 ['1923-10-06','İstanbul’un kurtuluşu',[],'Son İtilaf birlikleri 2 Ekim’de kentten ayrıldı. 6 Ekim’de Şükrü Naili Paşa komutasındaki Türk birlikleri törenle İstanbul’a girdi. Bu tarih İstanbul’un kurtuluş günü olarak kutlanır.'],
 ['1923-10-13','Ankara’nın başkent oluşu',[1],'İsmet Paşa ve arkadaşlarının sunduğu önerge Meclis’te kabul edildi. Millî Mücadele sırasında Temsil Heyeti’ne ve Meclis’e ev sahipliği yapan Ankara, yeni devletin yönetim merkezi oldu.'],
 ['1923-10-29','Cumhuriyet’in ilanı',[0,1],'Meclis, Mustafa Kemal Paşa ve İsmet Paşa’nın hazırladığı anayasa değişikliğini kabul etti. Türkiye Devleti’nin yönetim şekli cumhuriyet olarak belirlendi. Meclis aynı akşam Mustafa Kemal Paşa’yı ilk cumhurbaşkanı seçti. Ertesi gün İsmet Paşa ilk cumhuriyet hükümetini kurdu.']
]

const photoCredits=[
 [
  "https://commons.wikimedia.org/wiki/File:Ataturk1930s.jpg",
  "https://tr.wikipedia.org/wiki/Mustafa_Kemal_Atat%C3%BCrk"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Inonu_Ismet_%28cropped%29.jpg",
  "https://tr.wikipedia.org/wiki/%C4%B0smet_%C4%B0n%C3%B6n%C3%BC"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:1927_08_18_Serveti_Funun_Fevzi_Pasa.jpg",
  "https://tr.wikipedia.org/wiki/Fevzi_%C3%87akmak"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:K%C3%A2z%C4%B1m_Karabekir.jpg",
  "https://tr.wikipedia.org/wiki/K%C3%A2z%C4%B1m_Karabekir"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Ali_Fuat_Cebesoy_1.jpg",
  "https://tr.wikipedia.org/wiki/Ali_Fuat_Cebesoy"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Rauf_orbay2.jpg",
  "https://tr.wikipedia.org/wiki/Rauf_Orbay"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Refet_Bele_%281935%29.jpg",
  "https://tr.wikipedia.org/wiki/Refet_Bele"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Halide_adivar.jpg",
  "https://tr.wikipedia.org/wiki/Halide_Edib_Ad%C4%B1var"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Mehmet_%C3%82kif_Ersoy.png",
  "https://tr.wikipedia.org/wiki/Mehmet_%C3%82kif_Ersoy"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Kara_Fatma.jpg",
  "https://tr.wikipedia.org/wiki/Kara_Fatma"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Adnan_Bey.jpg",
  "https://tr.wikipedia.org/wiki/Adnan_Ad%C4%B1var"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Yusuf_Kemal_Tengir%C5%9Fenk.jpg",
  "https://tr.wikipedia.org/wiki/Yusuf_Kemal_Tengir%C5%9Fenk"
 ]
];
