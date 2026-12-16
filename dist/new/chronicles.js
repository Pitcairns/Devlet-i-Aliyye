// Parallel histories. Pairing by calendar year does not imply causation.
const worldDates = [
 [1299,'Osmanlı Beyliği’nin geleneksel kuruluş yılı.','Venedik ile Cenova, Milano’da barış yaptı.','Traditional founding year of the Ottoman principality.','Venice and Genoa made peace in Milan.'],
 [1302,'Osman Bey, Bafeus’ta Bizans kuvvetlerini yendi.','Fransa Kralı IV. Philippe, üç zümrenin temsilcilerini Paris’te topladı.','Osman defeated Byzantine forces at Bapheus.','Philip IV of France convened the Estates General in Paris.'],
 [1326,'Orhan Bey döneminde Bursa Osmanlılara geçti.','İngiltere’de Kraliçe Isabella’nın seferi II. Edward’ın iktidarını sarstı.','Bursa came under Ottoman rule during Orhan’s reign.','Queen Isabella’s invasion of England undermined Edward II’s rule.'],
 [1354,'Osmanlılar Gelibolu’ya yerleşti.','Faslı seyyah İbn Battûta, Batı Afrika yolculuğundan Fas’a döndü.','The Ottomans established a foothold in Gallipoli.','Ibn Battuta returned to Morocco from his travels in West Africa.'],
 [1389,'I. Murad Kosova Muharebesi’nde hayatını kaybetti.','İsveç’te Åsle Muharebesi, Kraliçe Margrete’nin İskandinavya’daki gücünü artırdı.','Murad I died at the Battle of Kosovo.','The Battle of Åsle in Sweden strengthened Queen Margaret’s power in Scandinavia.'],
 [1402,'Ankara Savaşı’nın ardından Fetret Devri başladı.','Çin’de Yongle imparatoru Ming tahtına çıktı.','The Battle of Ankara opened the Ottoman Interregnum.','The Yongle Emperor took the Ming throne in China.'],
 [1413,'Çelebi Mehmed, Fetret Devri’ne son verdi.','V. Henry İngiltere kralı oldu.','Mehmed I ended the Interregnum.','Henry V became king of England.'],
 [1453,'II. Mehmed İstanbul’u fethetti.','Castillon Muharebesi, İngiltere ile Fransa arasındaki Yüz Yıl Savaşları’nın son büyük çarpışması oldu.','Mehmed II conquered Constantinople.','Castillon marked the last major battle of the Hundred Years’ War between England and France.'],
 [1492,'İspanya’dan sürülen Sefarad Yahudilerinin bir bölümü Osmanlı şehirlerine göç etti.','Kristof Kolomb’un ilk Atlantik seferi Karayipler’e ulaştı.','Some of the Sephardic Jews expelled from Spain moved to Ottoman cities.','Christopher Columbus reached the Caribbean on his first Atlantic voyage.'],
 [1517,'I. Selim Kahire’ye girdi. Memlük Sultanlığı sona erdi.','Martin Luther, endüljans satışına itiraz eden 95 tezini kaleme aldı.','Selim I entered Cairo, ending the Mamluk Sultanate.','Martin Luther wrote his Ninety-five Theses questioning the sale of indulgences.'],
 [1526,'Kanûnî Sultan Süleyman, Mohaç’ta Macar ordusunu yendi.','Bâbür, Panipat’ta kazandığı zaferle Hindistan’da Bâbürlü Devleti’nin temelini attı.','Süleyman defeated the Hungarian army at Mohács.','Babur’s victory at Panipat laid the foundation of the Mughal Empire in India.'],
 [1557,'İstanbul’da Süleymaniye Camii ibadete açıldı.','Portekizli tüccarlar Makao’da kalıcı bir ticaret merkezi kurdu.','The Süleymaniye Mosque opened for worship in Istanbul.','Portuguese traders established a permanent trading post in Macau.'],
 [1571,'Kıbrıs’ın fethi tamamlandı ve İnebahtı Deniz Muharebesi yaşandı.','İspanyollar Manila’yı Filipinler’deki yönetim merkezi yaptı.','The Ottomans completed the conquest of Cyprus and fought the Battle of Lepanto.','Spain made Manila its administrative centre in the Philippines.'],
 [1609,'Sultanahmet Camii’nin temeli atıldı.','Galileo, geliştirdiği teleskopla gökyüzünü gözlemlemeye başladı.','Construction began on the Blue Mosque.','Galileo began studying the night sky with his improved telescope.'],
 [1648,'IV. Mehmed altı yaşında tahta çıktı.','Vestfalya Barışı, Avrupa’daki Otuz Yıl Savaşları’nı sona erdirdi.','Mehmed IV came to the throne at the age of six.','The Peace of Westphalia ended the Thirty Years’ War in Europe.'],
 [1683,'İkinci Viyana Kuşatması sona erdi.','Çin’de Qing yönetimi Tayvan’da Zheng hanedanının egemenliğine son verdi.','The second Ottoman siege of Vienna ended.','The Qing ended Zheng rule in Taiwan.'],
 [1699,'Osmanlı Devleti Karlofça Antlaşması’nı imzaladı.','Pencap’ta Guru Gobind Singh, Sihlerin Khalsa topluluğunu kurdu.','The Ottoman Empire signed the Treaty of Karlowitz.','Guru Gobind Singh founded the Sikh Khalsa in Punjab.'],
 [1727,'İbrahim Müteferrika ve Said Efendi’ye kitap basma izni verildi.','Isaac Newton İngiltere’de hayatını kaybetti.','İbrahim Müteferrika and Said Efendi received permission to print books.','Isaac Newton died in England.'],
 [1774,'Rusya ile Küçük Kaynarca Antlaşması imzalandı.','Kuzey Amerika’da Birinci Kıta Kongresi Philadelphia’da toplandı.','The Ottomans signed the Treaty of Küçük Kaynarca with Russia.','The First Continental Congress met in Philadelphia.'],
 [1789,'III. Selim Osmanlı tahtına çıktı.','Bastille’in ele geçirilmesi Fransız Devrimi’nin simgesi oldu.','Selim III took the Ottoman throne.','The storming of the Bastille became a symbol of the French Revolution.'],
 [1826,'II. Mahmud Yeniçeri Ocağı’nı kaldırdı.','Amerika kıtasındaki yeni cumhuriyetlerin temsilcileri Panama Kongresi’nde buluştu.','Mahmud II abolished the Janissary corps.','Representatives of new republics in the Americas met at the Congress of Panama.'],
 [1839,'Mustafa Reşid Paşa, Tanzimat Fermanı’nı Gülhane’de okudu.','Paris’te dagerreyotip adlı fotoğraf yönteminin ayrıntıları kamuya açıklandı.','Mustafa Reşid Pasha read the Tanzimat Edict at Gülhane.','Details of the daguerreotype photographic process were made public in Paris.'],
 [1876,'İlk Osmanlı anayasası Kānûn-ı Esâsî ilan edildi.','Alexander Graham Bell, ABD’de telefon için patent aldı.','The first Ottoman constitution was proclaimed.','Alexander Graham Bell received a US patent for the telephone.'],
 [1908,'İkinci Meşrutiyet başladı.','Ford, ABD’de Model T otomobilini satışa çıkardı.','The Second Constitutional Era began.','Ford introduced the Model T in the United States.'],
 [1919,'Erzurum ve Sivas kongreleri toplandı.','Almanya ile İtilaf Devletleri Versay Antlaşması’nı imzaladı.','The Erzurum and Sivas congresses convened.','Germany and the Allied powers signed the Treaty of Versailles.'],
 [1920,'Ankara’da Büyük Millet Meclisi açıldı.','Milletler Cemiyeti resmen kuruldu.','The Grand National Assembly opened in Ankara.','The League of Nations formally came into existence.'],
 [1923,'Lozan Barış Antlaşması imzalandı ve Cumhuriyet ilan edildi.','Japonya’daki Büyük Kantō Depremi, Tokyo ve Yokohama’da ağır yıkıma yol açtı.','The Treaty of Lausanne was signed and Türkiye became a republic.','The Great Kantō Earthquake devastated Tokyo and Yokohama in Japan.'],
 [1928,'Türkiye Latin temelli yeni Türk alfabesini kabul etti.','Alexander Fleming Londra’da penisilini keşfetti.','Türkiye adopted a new Latin-based alphabet.','Alexander Fleming discovered penicillin in London.'],
 [1934,'Türkiye’de kadınlara milletvekili seçme ve seçilme hakkı tanındı.','Brezilya’nın yeni anayasası kadınların oy hakkını güvenceye aldı.','Women in Türkiye gained the right to vote and stand in parliamentary elections.','Brazil’s new constitution enshrined women’s right to vote.'],
 [1938,'Mustafa Kemal Atatürk hayatını kaybetti. İsmet İnönü cumhurbaşkanı seçildi.','Almanya Avusturya’yı ilhak etti.','Mustafa Kemal Atatürk died and İsmet İnönü was elected president.','Germany annexed Austria.']
]

// Dates of parliamentary votes and entry into force are distinct.
// Each record links to further reading, including original legislation in the TBMM archive.
const republicEra = (() => {
 const bio='https://www.tccb.gov.tr/ata_ozel/biyografi/'
 const centralBank='https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Banka+Hakkinda/Tarihce'
 const law=(volume,n)=>{
  const book='kanuntbmmc'+String(volume).padStart(3,'0')
  return 'https://www5.tbmm.gov.tr/tutanaklar/KANUNLAR_KARARLAR/'+book+'/'+book+'/'+book+String(n).padStart(5,'0')+'.pdf'
 }
 return [
 ['1923-10-30','Cumhuriyet’in ilk hükümeti','İsmet Paşa, Cumhuriyet’in ilanından bir gün sonra ilk kabineyi kurdu. Yeni düzende cumhurbaşkanı başvekili atıyor, başvekil de bakanlarını seçerek Meclisin onayına sunuyordu.','The first republican cabinet','İsmet Pasha formed the first cabinet a day after the proclamation of the Republic. Under the new system the president appointed a prime minister, who chose ministers and sought parliamentary approval.',bio],
 ['1924-03-03','Halifeliğin kaldırılması','Meclis 431 sayılı kanunla halifeliği kaldırdı. Son halife Abdülmecid Efendi ve Osmanlı hanedanı mensupları yurt dışına çıkarıldı.','Abolition of the caliphate','Parliament abolished the caliphate under Law 431. The last caliph, Abdülmecid Efendi, and members of the Ottoman dynasty went into exile.',law(2,431)],
 ['1924-03-03','Öğretimin birleştirilmesi','Tevhid-i Tedrisat Kanunu ülkedeki öğretim kurumlarını Maarif Vekâletine bağladı. Kanun, din görevlilerinin yetişmesi için okullar ve Darülfünunda bir ilahiyat fakültesi açılmasını da öngörüyordu.','Unification of education','The new law placed educational institutions under the Ministry of Education. It also provided for schools to train religious officials and a faculty of theology at the Darülfünun.',law(2,430)],
 ['1924-04-20','1924 Anayasası','Meclis yeni Teşkilât-ı Esasiye Kanunu’nu kabul etti. Anayasa, egemenliği millete, yasama yetkisini Meclise verdi. Değişikliklerle 1960’a kadar yürürlükte kaldı.','The 1924 Constitution','The new constitution vested sovereignty in the nation and legislative power in parliament. With amendments it remained in force until 1960.',law(2,491)],
 ['1924-08-26','Türkiye İş Bankası','Celâl Bayar’ın ilk genel müdürü olduğu banka Ankara’da kuruldu. Ticaret ve sanayi girişimlerine yerli sermayeyle kredi sağlamak kuruluş amaçları arasındaydı.','Türkiye İş Bankası','The bank opened in Ankara with Celâl Bayar as its first director general. Its aims included financing trade and industry with domestic capital.','https://www.isbank.com.tr/bankamizi-taniyin/tarihimiz'],
 ['1925-02-17','Aşarın kaldırılması','Meclis, köylüden tarım ürünü üzerinden alınan aşarı kaldırdı. Aynı kanun, bütçede doğacak gelir kaybını karşılamak için başka vergi düzenlemeleri getirdi.','The agricultural tithe ends','Parliament abolished the tithe levied on agricultural produce. The same law made other changes to taxation to offset the loss of public revenue.',law(3,552)],
 ['1925-03-04','Takrir-i Sükûn Kanunu','Şeyh Said İsyanı sırasında çıkarılan kanun hükümete yayınları ve örgütleri yasaklama yetkisi verdi. Muhalif gazetelerin ve Terakkiperver Cumhuriyet Fırkasının kapatılması siyasi alanı daralttı.','Law on the Maintenance of Order','Passed during the Sheikh Said rebellion, the law allowed the government to ban publications and organisations. The closure of opposition papers and the Progressive Republican Party curtailed political debate.',law(3,578)],
 ['1925-11-25','Şapka Kanunu','Kanun milletvekilleriyle kamu görevlilerine şapka giyme yükümlülüğü getirdi ve halkın genel başlığı olarak şapkayı belirledi. Değişiklik bazı şehirlerde protestolara yol açtı.','The Hat Law','The law required deputies and public employees to wear hats and designated the hat as standard headwear for the public. The change prompted protests in several towns.',law(4,671)],
 ['1925-11-30','Tekke ve zaviyelerin kapatılması','677 sayılı kanun tekke, zaviye ve türbeleri kapattı. Şeyhlik ve dervişlik gibi unvanların kullanımını da yasakladı.','Closure of dervish lodges','Law 677 closed dervish lodges and shrines. It also banned the use of religious titles such as sheikh and dervish.',law(4,677)],
 ['1925-12-26','Takvim değişikliği','Meclis uluslararası takvime geçişi kabul etti. 31 Aralık 1341’i izleyen gün, resmî kayıtlara 1 Ocak 1926 olarak geçti.','A change of calendar','Parliament adopted the Gregorian calendar. In official records the day after 31 December 1341 became 1 January 1926.',law(4,698)],
 ['1926-02-17','Türk Kanunu Medenisi','İsviçre örneğinden hareketle hazırlanan kanun kabul edildi. 4 Ekim’de yürürlüğe girerek resmî nikâhı zorunlu kıldı, tek eşlilik getirdi ve kızlarla erkeklerin miras paylarını eşitledi.','The Turkish Civil Code','Parliament adopted a civil code modelled on Switzerland’s. From 4 October it required civil marriage, established monogamy and gave daughters and sons equal shares in inheritance.',law(4,743)],
 ['1926-04-19','Kabotaj Kanunu','Türkiye limanları arasında yük ve yolcu taşıma hakkını Türk bayraklı gemilere ayıran kanun kabul edildi. Kanunun yürürlüğe girdiği 1 Temmuz, Kabotaj Bayramı olarak anılır.','The Cabotage Law','The law reserved the carriage of passengers and cargo between Turkish ports for ships flying the Turkish flag. Cabotage Day marks its entry into force on 1 July.',law(4,815)],
 ['1927-05-28','Teşvik-i Sanayi Kanunu','Meclis belirli koşulları sağlayan sanayi işletmelerine vergi ve gümrük kolaylıkları tanıdı. Fabrika kuracak girişimciler için arazi ve ulaşım desteği de öngörüldü.','The Industrial Promotion Law','Qualifying industrial enterprises gained tax and customs concessions. The law also offered support with land and transport for entrepreneurs setting up factories.',law(5,1055)],
 ['1928-04-10','Anayasada laikleşme','Meclis, devletin dinini belirten hükmü anayasadan çıkardı. Milletvekili ve cumhurbaşkanı yeminlerinin metinleri de değişti. Laiklik ilkesi 1937’de anayasaya girdi.','Constitutional secularisation','Parliament removed the clause declaring a state religion and changed the oaths of deputies and the president. Secularism became an explicit constitutional principle in 1937.',law(6,1222)],
 ['1928-11-01','Yeni Türk harfleri','Meclis Latin temelli 29 harfli Türk alfabesini kabul etti. Kanun kamu yazışmaları, basın ve kitaplar için farklı geçiş süreleri belirledi.','The new Turkish alphabet','Parliament adopted a 29-letter alphabet based on Latin script. Official correspondence, newspapers and books each had a separate timetable for the transition.',law(7,1353)],
 ['1929-01-01','Millet Mektepleri','Yetişkinlerin yeni harflerle okuma yazma öğrenmesi için dersler başladı. Önceden okuryazar olanlarla ilk kez okuma yazma öğrenenler farklı sınıflarda ders gördü.','Nation Schools','Classes opened to teach adults the new alphabet. People who could already read the old script attended separate classes from those learning to read for the first time.',law(7,1353)],
 ['1930-04-03','Kadınlar belediye seçimlerinde','Belediye Kanunu kadınlara belediye seçimlerinde oy verme ve aday olma hakkı tanıdı. Kadınlar aynı yılın sonbaharında yapılan yerel seçimlerde bu hakları kullandı.','Women in municipal elections','The Municipal Law gave women the right to vote and stand in municipal elections. Women exercised these rights in local elections that autumn.',law(8,1580)],
 ['1930-06-11','Merkez Bankası Kanunu','1715 sayılı kanun Türkiye Cumhuriyet Merkez Bankasının kuruluşunu düzenledi. Banka, banknot çıkarma yetkisi ve para dolaşımını düzenleme sorumluluğuyla çalışmaya başlayacaktı.','Central Bank Law','Law 1715 provided for the creation of the Central Bank of the Republic of Türkiye. Its functions would include issuing banknotes and regulating the circulation of money.',law(8,1715)],
 ['1931-10-03','Merkez Bankası çalışmaya başladı','Ankara’daki Merkez Bankası faaliyetlerine başladı. Sermayesi Hazine, bankalar ve özel yatırımcılar gibi farklı ortak gruplarına ayrılmıştı.','The Central Bank opens','The Central Bank began operating in Ankara. Its shares were divided among groups of shareholders including the Treasury, banks and private investors.',centralBank],
 ['1932-07-18','Milletler Cemiyeti’ne üyelik','Cemiyet Genel Kurulu, davet üzerine başvuran Türkiye’yi üyeliğe kabul etti. Türkiye, ilerleyen yıllarda Hatay konusunu bu uluslararası kuruluşun gündemine taşıdı.','Joining the League of Nations','The League Assembly admitted Türkiye after an invitation to join. In the years that followed, Türkiye brought the question of Hatay before the League.',bio],
 ['1933-05-31','Üniversite reformu','2252 sayılı kanun İstanbul Darülfünununun 31 Temmuz’da kapanmasını ve yerine İstanbul Üniversitesinin kurulmasını öngördü. Yeni üniversitede Türkiye’den ve Avrupa’dan akademisyenler görev aldı.','University reform','Law 2252 provided for the closure of the Istanbul Darülfünun on 31 July and its replacement by Istanbul University. Scholars from Türkiye and elsewhere in Europe joined its faculties.',law(12,2252)],
 ['1933-06-03','Sümerbank’ın kuruluş kanunu','Meclis devletin sanayi işletmelerini yönetmek, fabrika kurmak ve sanayiye kredi sağlamak üzere Sümerbank’ın kuruluşunu onayladı. Kurum tekstilden kâğıda uzanan yatırımlar üstlendi.','Founding law of Sümerbank','Parliament authorised Sümerbank to manage state enterprises, build factories and lend to industry. Its investments ranged from textiles to paper.',law(12,2262)],
 ['1934-02-09','Balkan Antantı','Türkiye, Yunanistan, Romanya ve Yugoslavya Atina’da bir antlaşma imzaladı. Dört devlet birbirlerinin Balkan sınırlarını güvence altına almayı amaçlıyordu.','The Balkan Pact','Türkiye, Greece, Romania and Yugoslavia signed a pact in Athens. The four countries sought to guarantee one another’s borders in the Balkans.',bio],
 ['1934-06-21','Soyadı Kanunu','Meclis her Türk vatandaşının öz adı yanında soyadı taşımasını zorunlu kıldı. Nüfus kayıtları ve resmî yazışmalar için ortak bir adlandırma düzeni oluştu.','The Surname Law','Parliament required every Turkish citizen to carry a family name alongside a personal name. Civil registers and official correspondence gained a common naming system.',law(13,2525)],
 ['1934-11-24','Atatürk soyadı','Meclis, 2587 sayılı kanunla Cumhurbaşkanı Mustafa Kemal’e Atatürk soyadını verdi. Aralık ayında çıkarılan ayrı bir kanunla bu soyadının başkalarınca kullanılması yasaklandı.','The surname Atatürk','By Law 2587 parliament gave President Mustafa Kemal the surname Atatürk. A separate law in December reserved the name for him alone.',law(14,2587)],
 ['1934-12-05','Kadınların siyasal hakları','Anayasanın 10 ve 11. maddeleri değişti. Kadınlar milletvekili genel seçimlerinde erkeklerle aynı koşullarda oy verme ve aday olma hakkını kazandı.','Women’s political rights','Amendments to Articles 10 and 11 of the constitution gave women the right to vote and stand in parliamentary elections on the same terms as men.',law(14,2599)],
 ['1935-02-08','İlk kadın milletvekilleri','Genel seçimde 17 kadın milletvekili seçildi. 1936’daki ara seçimle bu sayı 18’e ulaştı. Öğretmenler, bir doktor ve köy muhtarı Satı Kadın ilk kadın temsilciler arasındaydı.','The first women in parliament','Seventeen women won seats in the general election. A by-election in 1936 raised the number to eighteen. The first representatives included teachers, a doctor and village head Satı Kadın.',law(14,2599)],
 ['1935-09-16','Kayseri Bez Fabrikası','Sümerbank’ın Sovyet teknik ve mali desteğiyle kurduğu pamuklu dokuma fabrikası açıldı. Birinci Beş Yıllık Sanayi Planı kapsamındaki işletme, işçi konutları ve sosyal tesisleriyle kentin gelişimini de etkiledi.','Kayseri textile mill','Sümerbank opened a cotton mill with Soviet technical and financial support. Part of the First Five-Year Industrial Plan, the mill shaped the city through its workers’ housing and social facilities.',law(12,2262)],
 ['1936-07-20','Montrö Boğazlar Sözleşmesi','İsviçre’nin Montrö kentinde imzalanan sözleşme, Boğazlardan geçiş koşullarını yeniden düzenledi. Türkiye, Boğazlar bölgesinde yeniden asker bulundurma hakkını elde etti.','Montreux Convention','The convention signed in Montreux, Switzerland, revised the rules for passage through the Turkish Straits. Türkiye regained the right to station troops in the Straits zone.',law(16,3056)],
 ['1937-02-05','Altı ilke anayasada','Cumhuriyetçilik, milliyetçilik, halkçılık, devletçilik, laiklik ve inkılapçılık anayasanın ikinci maddesine girdi. Böylece Cumhuriyet Halk Partisinin altı ilkesi devletin anayasal nitelikleri arasında yer aldı.','Six constitutional principles','An amendment to Article 2 incorporated the six principles of the Republican People’s Party into the constitution. These were republicanism, nationalism, populism, statism, secularism and reformism.',law(17,3115)],
 ['1937-07-08','Sadabat Paktı','Türkiye, İran, Irak ve Afganistan Tahran’da saldırmazlık paktı imzaladı. Taraflar birbirlerinin sınırlarına saygı göstermeyi ve iç işlerine karışmamayı taahhüt etti.','Saadabad Pact','Türkiye, Iran, Iraq and Afghanistan signed a non-aggression pact in Tehran. The parties pledged to respect each other’s borders and refrain from intervening in domestic affairs.',bio],
 ['1938-06-17','Devlet işletmelerinde denetim','3460 sayılı kanun, sermayesinin tamamı devlete ait bazı iktisadi kuruluşların yönetimini ve denetimini düzenledi. Sümerbank ve Etibank gibi kuruluşlar ortak bir denetim çerçevesine alındı.','Oversight of state enterprises','Law 3460 regulated the management and supervision of certain enterprises wholly owned by the state. Institutions including Sümerbank and Etibank came under a common system of oversight.',law(18,3460)],
 ['1938-09-02','Hatay Devleti','Hatay Millet Meclisi Antakya’da toplandı ve Tayfur Sökmen’i devlet başkanı seçti. Hatay’ın Türkiye’ye katılma kararı bir sonraki yıl, 29 Haziran 1939’da alındı.','The State of Hatay','The Hatay assembly met in Antakya and elected Tayfur Sökmen as president. The assembly would vote to join Türkiye the following year, on 29 June 1939.',bio],
 ['1938-11-10','Atatürk’ün vefatı','Türkiye Cumhuriyeti’nin ilk cumhurbaşkanı Mustafa Kemal Atatürk, İstanbul’da Dolmabahçe Sarayı’nda saat 09.05’te hayatını kaybetti. Ertesi gün Meclis, İsmet İnönü’yü cumhurbaşkanı seçti.','Death of Atatürk','Mustafa Kemal Atatürk, the first president of the Republic of Türkiye, died at 9.05 am at Dolmabahçe Palace in Istanbul. The next day parliament elected İsmet İnönü president.',bio],
 ['1938-11-21','Ankara’da devlet töreni','İstanbul’dan Ankara’ya getirilen Atatürk’ün naaşı devlet töreniyle Etnografya Müzesindeki geçici kabrine kondu. Anıtkabir’e nakil 10 Kasım 1953’te gerçekleşti.','State funeral in Ankara','After the journey from Istanbul to Ankara, Atatürk’s remains were laid to rest in a temporary tomb at the Ethnography Museum. They were transferred to Anıtkabir on 10 November 1953.',bio]
 ]
})()

const dailyDates = `
1492-01-02|Granada, Kastilya ve Aragon hükümdarlarına teslim oldu|Granada surrendered to the rulers of Castile and Aragon
1809-01-04|Braille alfabesinin geliştiricisi Louis Braille doğdu|Louis Braille was born
1412-01-06|Jeanne d’Arc’ın geleneksel doğum tarihi|Traditional birth date of Joan of Arc
1610-01-07|Galileo, Jüpiter’in uydularını gözlemledi|Galileo observed the moons of Jupiter
1642-01-08|Galileo Galilei hayatını kaybetti|Galileo Galilei died
1916-01-09|İtilaf kuvvetlerinin Gelibolu’dan tahliyesi tamamlandı|Allied withdrawal from Gallipoli ended
1920-01-12|Son Osmanlı Meclis-i Mebusanı toplandı|The last Ottoman Chamber of Deputies convened
1898-01-13|Émile Zola’nın Suçluyorum başlıklı mektubu yayımlandı|Émile Zola published J’accuse
1742-01-14|Gökbilimci Edmond Halley hayatını kaybetti|Astronomer Edmond Halley died
1622-01-15|Oyun yazarı Molière Paris’te vaftiz edildi|Playwright Molière was baptised in Paris
1547-01-16|IV. İvan Rus çarı olarak taç giydi|Ivan IV was crowned tsar of Russia
1706-01-17|Benjamin Franklin doğdu|Benjamin Franklin was born
1919-01-18|Paris Barış Konferansı başladı|The Paris Peace Conference opened
1809-01-19|Yazar Edgar Allan Poe doğdu|Edgar Allan Poe was born
1793-01-21|Fransa Kralı XVI. Louis idam edildi|Louis XVI of France was executed
1517-01-22|Ridâniye Muharebesi yapıldı|The Battle of Ridaniya took place
1913-01-23|Bâbıâli Baskını ile hükümet değişti|The Raid on the Sublime Porte overthrew the government
1848-01-24|Kaliforniya’da altına hücumu başlatan keşif yapıldı|A gold discovery set off the California Gold Rush
1882-01-25|Yazar Virginia Woolf doğdu|Virginia Woolf was born
1699-01-26|Karlofça Antlaşması imzalandı|The Treaty of Karlowitz was signed
1756-01-27|Wolfgang Amadeus Mozart doğdu|Wolfgang Amadeus Mozart was born
1923-01-29|Mustafa Kemal ve Latife Hanım İzmir’de evlendi|Mustafa Kemal married Latife Hanım in İzmir
1797-01-31|Besteci Franz Schubert doğdu|Composer Franz Schubert was born
1411-02-01|Birinci Toruń Barışı imzalandı|The First Peace of Thorn was signed
1451-02-03|II. Murad Edirne’de hayatını kaybetti|Murad II died in Edirne
1789-02-04|George Washington ilk kez ABD başkanı seçildi|George Washington was first elected US president
1685-02-06|II. James İngiltere kralı oldu|James II became king of England
1812-02-07|Charles Dickens doğdu|Charles Dickens was born
1847-02-11|Thomas Edison doğdu|Thomas Edison was born
1809-02-12|Charles Darwin doğdu|Charles Darwin was born
1878-02-13|II. Abdülhamid Meclisi süresiz tatile gönderdi|Abdülhamid II suspended parliament indefinitely
1876-02-14|Alexander Graham Bell telefon için patent başvurusu yaptı|Alexander Graham Bell applied for a telephone patent
1564-02-15|Galileo Galilei doğdu|Galileo Galilei was born
1923-02-16|Tutankhamun’un mezar odası açıldı|The burial chamber of Tutankhamun was opened
1856-02-18|Islahat Fermanı ilan edildi|The Ottoman Reform Edict was proclaimed
1932-02-19|İlk halkevleri açıldı|The first People’s Houses opened in Türkiye
1792-02-20|ABD’de Posta Hizmetleri Yasası kabul edildi|The US Postal Service Act became law
1916-02-21|Verdun Muharebesi başladı|The Battle of Verdun began
1732-02-22|George Washington doğdu|George Washington was born
1582-02-24|Papa XIII. Gregorius yeni takvimi ilan etti|Pope Gregory XIII proclaimed the Gregorian calendar
1841-02-25|Ressam Pierre-Auguste Renoir doğdu|Painter Pierre-Auguste Renoir was born
1802-02-26|Victor Hugo doğdu|Victor Hugo was born
1933-02-27|Berlin’de Reichstag yangını çıktı|The Reichstag fire broke out in Berlin
1533-02-28|Deneme yazarı Michel de Montaigne doğdu|Essayist Michel de Montaigne was born
1792-02-29|Besteci Gioachino Rossini doğdu|Composer Gioachino Rossini was born
1921-03-01|Afganistan ile dostluk antlaşması imzalandı|Ankara signed a friendship treaty with Afghanistan
1836-03-02|Teksas Meksika’dan bağımsızlığını ilan etti|Texas declared independence from Mexico
1827-03-05|Fizikçi Alessandro Volta hayatını kaybetti|Physicist Alessandro Volta died
1475-03-06|Michelangelo doğdu|Michelangelo was born
1876-03-07|Alexander Graham Bell telefon patentini aldı|Alexander Graham Bell received his telephone patent
1857-03-08|Besteci Ruggiero Leoncavallo doğdu|Composer Ruggiero Leoncavallo was born
1454-03-09|Denizci Amerigo Vespucci doğdu|Navigator Amerigo Vespucci was born
1876-03-10|Bell ile Watson arasında ilk anlaşılır telefon konuşması yapıldı|Bell transmitted intelligible speech to Watson by telephone
1917-03-11|Britanya kuvvetleri Bağdat’a girdi|British forces entered Baghdad
1781-03-13|William Herschel Uranüs’ü keşfetti|William Herschel discovered Uranus
1827-03-14|Tıbhâne-i Âmire İstanbul’da açıldı|The Imperial Medical School opened in Istanbul
1493-03-15|Kolomb ilk Atlantik seferinden İspanya’ya döndü|Columbus returned to Spain from his first Atlantic voyage
1915-03-18|İtilaf donanması Çanakkale Boğazı’nı geçemedi|The Allied fleet failed to force the Dardanelles
1877-03-19|İlk Osmanlı Meclis-i Umumisi açıldı|The first Ottoman General Assembly opened
1815-03-20|Napolyon Elba’dan dönüşünde Paris’e ulaştı|Napoleon reached Paris after his return from Elba
1685-03-21|J. S. Bach doğdu (Jülyen takvimi)|J. S. Bach was born (Julian calendar)
1832-03-22|Johann Wolfgang von Goethe hayatını kaybetti|Johann Wolfgang von Goethe died
1882-03-24|Robert Koch verem basilini tanımladığını duyurdu|Robert Koch announced his discovery of the tuberculosis bacillus
1807-03-25|Britanya’da köle ticaretini yasaklayan yasa onaylandı|Britain’s Slave Trade Act received royal assent
1827-03-26|Ludwig van Beethoven hayatını kaybetti|Ludwig van Beethoven died
1854-03-28|Britanya Kırım Savaşı’nda Rusya’ya savaş ilan etti|Britain declared war on Russia in the Crimean War
1432-03-30|II. Mehmed Edirne’de doğdu|Mehmed II was born in Edirne
1889-03-31|Eyfel Kulesi’nin açılış töreni yapıldı|The Eiffel Tower was inaugurated
1805-04-02|Hans Christian Andersen doğdu|Hans Christian Andersen was born
1841-04-04|ABD Başkanı William Henry Harrison hayatını kaybetti|US President William Henry Harrison died
1588-04-05|Filozof Thomas Hobbes doğdu|Philosopher Thomas Hobbes was born
1789-04-07|I. Abdülhamid’in ardından III. Selim tahta çıktı|Selim III succeeded Abdülhamid I
1820-04-08|Milos Adası’nda Milo Venüsü bulundu|The Venus de Milo was discovered on Milos
1865-04-09|Robert E. Lee Appomattox’ta teslim oldu|Robert E. Lee surrendered at Appomattox
1912-04-15|Titanic Kuzey Atlantik’te battı|Titanic sank in the North Atlantic
1889-04-16|Charlie Chaplin doğdu|Charlie Chaplin was born
1790-04-17|Benjamin Franklin hayatını kaybetti|Benjamin Franklin died
1906-04-18|San Francisco depremi yaşandı|The San Francisco earthquake struck
1816-04-21|Yazar Charlotte Brontë doğdu|Novelist Charlotte Brontë was born
1724-04-22|Immanuel Kant doğdu|Immanuel Kant was born
1915-04-24|İstanbul’da Ermeni aydınlarının tutuklanması başladı|Arrests of Armenian intellectuals began in Istanbul
1915-04-25|Gelibolu’da İtilaf çıkarmaları başladı|Allied landings on Gallipoli began
1564-04-26|William Shakespeare Stratford’da vaftiz edildi|William Shakespeare was baptised in Stratford
1909-04-27|II. Abdülhamid tahttan indirildi|Abdülhamid II was deposed
1916-04-29|Kût’ta Britanya garnizonu teslim oldu|The British garrison at Kut surrendered
1789-04-30|George Washington ilk başkanlık yeminini etti|George Washington took his first presidential oath
1851-05-01|Londra’da Büyük Sergi açıldı|The Great Exhibition opened in London
1481-05-03|Fatih Sultan Mehmed hayatını kaybetti|Mehmed the Conqueror died
1919-05-04|Pekin’de 4 Mayıs Hareketi başladı|The May Fourth Movement began in Beijing
1821-05-05|Napolyon Saint Helena’da hayatını kaybetti|Napoleon died on Saint Helena
1915-05-07|Lusitania Atlantik’te battı|Lusitania sank in the Atlantic
1820-05-12|Florence Nightingale doğdu|Florence Nightingale was born
1868-05-14|İstanbul’da Şûrâ-yı Devlet açıldı|The Ottoman Council of State opened in Istanbul
1919-05-16|Mustafa Kemal Bandırma vapuruyla İstanbul’dan ayrıldı|Mustafa Kemal left Istanbul aboard Bandırma
1865-05-17|Paris’te Uluslararası Telgraf Sözleşmesi imzalandı|The International Telegraph Convention was signed in Paris
1506-05-20|Kristof Kolomb hayatını kaybetti|Christopher Columbus died
1927-05-21|Charles Lindbergh tek başına kesintisiz Atlantik uçuşunu Paris’te tamamladı|Charles Lindbergh completed his solo nonstop Atlantic flight in Paris
1819-05-24|Kraliçe Victoria doğdu|Queen Victoria was born
1915-05-27|Geçici Sevk ve İskân Kanunu kabul edildi|The Ottoman government adopted the Temporary Law of Deportation
1453-05-29|İstanbul fethedildi|Constantinople fell to the Ottomans
1431-05-30|Jeanne d’Arc Rouen’da idam edildi|Joan of Arc was executed in Rouen
1815-06-09|Viyana Kongresi’nin son senedi imzalandı|The Final Act of the Congress of Vienna was signed
1839-06-24|Nizip Muharebesi yapıldı|The Battle of Nizip took place
1815-06-18|Napolyon Waterloo’da yenildi|Napoleon was defeated at Waterloo
1837-06-20|Victoria Britanya tahtına çıktı|Victoria became queen of Britain
1839-07-01|II. Mahmud hayatını kaybetti|Mahmud II died
1776-07-04|Amerikan Bağımsızlık Bildirgesi kabul edildi|The US Declaration of Independence was adopted
1856-07-10|Nikola Tesla doğdu|Nikola Tesla was born
1932-07-12|Türk Dili Tetkik Cemiyeti kuruldu|The Turkish Language Research Society was founded
1878-07-13|Berlin Antlaşması imzalandı|The Treaty of Berlin was signed
1789-07-14|Paris’te Bastille ele geçirildi|The Bastille was stormed in Paris
1914-07-28|Avusturya-Macaristan Sırbistan’a savaş ilan etti|Austria-Hungary declared war on Serbia
1914-08-01|Almanya Rusya’ya savaş ilan etti|Germany declared war on Russia
1914-08-02|Osmanlı-Alman ittifak antlaşması imzalandı|The Ottoman–German alliance was signed
1914-08-04|Britanya Almanya’ya savaş ilan etti|Britain declared war on Germany
1915-08-06|Gelibolu’da Suvla çıkarması başladı|The Suvla landing began at Gallipoli
1928-08-09|Mustafa Kemal Sarayburnu’nda yeni harfleri tanıttı|Mustafa Kemal presented the new alphabet at Sarayburnu
1473-08-11|Otlukbeli Muharebesi yapıldı|The Battle of Otlukbeli took place
1930-08-12|Serbest Cumhuriyet Fırkası kuruldu|The Free Republican Party was founded
1516-08-24|Mercidâbık Muharebesi yapıldı|The Battle of Marj Dabiq took place
1526-08-29|Mohaç Muharebesi yapıldı|The Battle of Mohács took place
1876-08-31|II. Abdülhamid tahta çıktı|Abdülhamid II took the throne
1908-09-01|Hicaz Demiryolu Medine’de törenle açıldı|The Hejaz Railway opened in Medina
1914-09-06|Birinci Marne Muharebesi başladı|The First Battle of the Marne began
1683-09-12|Viyana kuşatması sona erdi|The siege of Vienna ended
1911-09-29|İtalya Osmanlı Devleti’ne savaş ilan etti|Italy declared war on the Ottoman Empire
1571-10-07|İnebahtı Deniz Muharebesi yapıldı|The Battle of Lepanto took place
1912-10-08|Birinci Balkan Savaşı başladı|The First Balkan War began
1492-10-12|Kolomb’un filosu Karayipler’de karaya çıktı|Columbus’s expedition made landfall in the Caribbean
1927-10-15|Mustafa Kemal Nutuk’u okumaya başladı|Mustafa Kemal began delivering the Nutuk
1912-10-18|Uşi Antlaşması imzalandı|The Treaty of Ouchy was signed
1805-10-21|Trafalgar Muharebesi yapıldı|The Battle of Trafalgar took place
1927-10-28|Cumhuriyet’in ilk genel nüfus sayımı yapıldı|The Republic held its first general census
1839-11-03|Tanzimat Fermanı okundu|The Tanzimat Edict was read
1925-11-05|Ankara Adliye Hukuk Mektebi açıldı|Ankara Law School opened
1938-11-11|İsmet İnönü cumhurbaşkanı seçildi|İsmet İnönü was elected president
1922-11-17|VI. Mehmed İstanbul’dan ayrıldı|Mehmed VI left Istanbul
1922-11-18|Abdülmecid Efendi halife seçildi|Abdülmecid Efendi was elected caliph
1926-11-26|Alpullu Şeker Fabrikası açıldı|The Alpullu sugar factory opened
1804-12-02|Napolyon Paris’te taç giydi|Napoleon was crowned in Paris
1901-12-10|İlk Nobel Ödülleri verildi|The first Nobel Prizes were awarded
1799-12-14|George Washington hayatını kaybetti|George Washington died
1903-12-17|Wright kardeşler motorlu uçuş gerçekleştirdi|The Wright brothers achieved powered flight
1876-12-23|İlk Osmanlı anayasası ilan edildi|The first Ottoman constitution was proclaimed
1895-12-28|Lumière kardeşler Paris’te ücretli film gösterisi düzenledi|The Lumière brothers held a paid film screening in Paris
`.trim().split('\n').map(line=>line.split('|')).sort((a,b)=>a[0].slice(5).localeCompare(b[0].slice(5)))
