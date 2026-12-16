// Positional order matches dynasty. The URL in each record leads to related reading.
const courtLives = [
 ['Bir rüyanın gölgesinde','In the shade of a dream',
 'Âşıkpaşazâde, Osman’ın Şeyh Edebali’nin evinde gördüğü bir rüyayı anlatır. Osman’ın göbeğinden bir ağaç çıkar, gölgesi dünyayı kaplar. Osman’ın ölümünden kuşaklar sonra yazıya geçen bu hikâye, hanedanın kendi başlangıcını nasıl hatırlamak istediğini gösterir.',
 'In Âşıkpaşazâde’s account, Osman dreams at the home of Sheikh Edebali. A tree grows from his navel and casts its shade over the world. Written down generations after Osman’s death, the story reveals how the dynasty wished to remember its beginnings.',
 'https://islamansiklopedisi.org.tr/osman-i'],

 ['Silivri’de bir düğün','A wedding in Silivri',
 'Orhan, 1346’da Bizans tahtı için mücadele eden İoannis Kantakuzenos’un kızı Theodora ile evlendi. Gelinin babası, Silivri’deki töreni yıllar sonra kendi tarihinde anlattı. Çiftin Halil adında bir oğlu oldu.',
 'In 1346 Orhan married Theodora, daughter of John Kantakouzenos, then a contender for the Byzantine throne. The bride’s father later described the ceremony at Silivri in his own history. The couple had a son named Halil.',
 'https://islamansiklopedisi.org.tr/orhan'],

 ['Bursa’da iki aile adı','Two family names in Bursa',
 'Orhan ile Nilüfer Hatun’un oğlu Murad, Farsçada hükümdar anlamına gelen Hüdavendigâr unvanıyla anıldı. Bugün Bursa’da annesinin adını bir ilçe, onun unvanını ise Çekirge’de yaptırdığı iki katlı yapı yaşatıyor. Alt katta cami, üst katta medrese odaları var.',
 'The son of Orhan and Nilüfer Hatun, Murad bore the Persian title Hüdavendigâr, meaning sovereign. Today a district of Bursa carries his mother’s name. His title survives in the two-storey building he commissioned at Çekirge, with a mosque below and rooms for students above.',
 'https://islamansiklopedisi.org.tr/murad-i'],

 ['Bir şehzadenin çeyiz haritası','A prince’s dowry map',
 'Bayezid henüz şehzadeyken Germiyan Beyi Süleyman Şah’ın kızıyla evlendi. Gelinin çeyiziyle birlikte Kütahya, Tavşanlı, Emet ve Simav da Osmanlı yönetimine geçti. Bayezid bir süre Kütahya’da sancak beyi olarak yaşadı.',
 'As a prince, Bayezid married the daughter of Süleyman Shah of Germiyan. Her dowry brought Kütahya, Tavşanlı, Emet and Simav under Ottoman rule. Bayezid spent part of his early life in Kütahya as its governor.',
 'https://islamansiklopedisi.org.tr/bayezid-i'],

 ['Amasya’da yetişen şehzade','A prince raised in Amasya',
 'Babasının Amasya’ya gönderdiği genç Mehmed’in yanında, eğitiminden ve idareye alışmasından sorumlu lalası Bayezid Paşa vardı. Ankara Savaşı’nın ardından ikisi yine Amasya’ya döndü. Şehzadenin hocası ileride onun vezîriâzamı olacaktı.',
 'When his father sent the young Mehmed to Amasya, he went with his tutor Bayezid Pasha, who guided his education and introduced him to government. Both returned to Amasya after the Battle of Ankara. The tutor would eventually become his pupil’s grand vizier.',
 'https://islamansiklopedisi.org.tr/mehmed-i'],

 ['Göğe açık bir türbe','A tomb open to the sky',
 'Murad, Bursa’da genç yaşta kaybettiği oğlu Alâeddin’in yakınına gömülmek istedi. Vasiyetinde kabrinin üzerine yağmur yağabilmesini de istedi. Muradiye’deki türbesinin kubbesinde bugün hâlâ göğe açılan bir boşluk var.',
 'Murad wished to lie in Bursa close to his son Alâeddin, who had died young. His will also asked that rain be allowed to fall on his grave. An opening in the dome of his tomb at Muradiye still looks up to the sky.',
 'https://islamansiklopedisi.org.tr/murad-ii'],

 ['Avnî’nin portresi','A portrait of Avnî',
 'Fatih, gazellerinde kendisine Avnî diye seslenirdi. Sarayına gelen Venedikli ressam Gentile Bellini ise onu kürk yakası, beyaz sarığı ve ince kemerli burnuyla resmetti. Şairin kendisi için seçtiği ad ile ressamın 1480 tarihli portresi, aynı kişiden kalan çok farklı iki iz.',
 'In his lyric poems Mehmed addressed himself as Avnî. The Venetian painter Gentile Bellini, a guest at his court, portrayed him with a fur collar, white turban and finely arched nose. His chosen pen name and the portrait dated 1480 offer two glimpses of the same man.',
 'https://islamansiklopedisi.org.tr/mehmed-ii'],

 ['Bir hattatın öğrencisi','A calligrapher’s pupil',
 'Amasya’daki şehzadelik yıllarında Şeyh Hamdullah’tan hat dersleri alan Bayezid, tahta çıkınca hocasını İstanbul’a davet etti. Yazı kadar şiirle de ilgileniyordu. Adlî imzasıyla yazdığı gazeller küçük bir divanda toplandı.',
 'As a prince in Amasya, Bayezid studied calligraphy with Sheikh Hamdullah. On taking the throne he invited his teacher to Istanbul. He also loved poetry. His lyric poems, signed Adlî, were gathered into a small collection.',
 'https://islamansiklopedisi.org.tr/bayezid-ii'],

 ['Selîmî’nin şiir dili','The language of Selîmî',
 'Bugün Yavuz lakabıyla tanıdığımız Selim, şiirlerinde Selîmî adını kullandı. Trabzon’da uzun yıllar sancak beyliği yapan şehzade Farsçaya öylesine hâkimdi ki bu dilde bir divan bıraktı. Şiirlerinin bir baskısı 1904’te Berlin’de hazırlandı.',
 'Known to posterity as Yavuz, Selim signed his poems Selîmî. The prince who spent years governing Trabzon was so fluent in Persian that he left a collection of poetry in the language. An edition of his verse appeared in Berlin in 1904.',
 'https://islamansiklopedisi.org.tr/selim-i'],

 ['Muhibbî ve Hürrem','Muhibbî and Hürrem',
 'Süleyman, seven kişi anlamına gelen Muhibbî mahlasıyla binlerce gazel yazdı. Hürrem Sultan’ın seferdeki eşine yolladığı mektuplar da günümüze ulaştı. Mektuplarda hasret sözlerinin arasına çocuklardan haberler ve İstanbul’da olup bitenler karışır.',
 'Süleyman wrote thousands of lyric poems as Muhibbî, a name meaning one who loves. Letters from Hürrem Sultan to her husband on campaign also survive. Between expressions of longing she shared news of the children and events in Istanbul.',
 'https://islamansiklopedisi.org.tr/hurrem-sultan'],

 ['Manisa’dan Edirne’ye','From Manisa to Edirne',
 'Süleyman ile Hürrem’in oğlu Selim, annesiyle babası henüz hayattayken Manisa’da kendi ailesini kurdu. Nurbânû Sultan’dan olan oğlu Murad burada doğdu. Selim’in kendi adını yaşatacak büyük cami için seçtiği şehir ise çok sevdiği Edirne oldu.',
 'The son of Süleyman and Hürrem, Selim established his own household in Manisa while his parents were still alive. His son by Nurbânû Sultan, Murad, was born there. For the great mosque that would bear his own name, Selim chose his beloved Edirne.',
 'https://islamansiklopedisi.org.tr/selim-ii'],

 ['Rüyalarını kime anlattı?','Who heard his dreams?',
 'Murad, Manisa yıllarında tanıdığı şeyhi Şücâ Dede’ye mektuplar gönderdi. Uykuda gördüklerini, kaygılarını ve bunların nasıl yorumlanabileceğine dair sorularını yazdı. Mektuplar daha sonra Kitâbü’l-Menâmât adıyla bir araya getirildi.',
 'Murad wrote letters to Şücâ Dede, a spiritual guide he had known in Manisa. He described his dreams and anxieties and asked how to interpret them. The letters were later collected in the Kitâbü’l-Menâmât, the Book of Dreams.',
 'https://islamansiklopedisi.org.tr/murad-iii'],

 ['Bir düğünün yüzlerce resmi','A celebration in hundreds of pictures',
 'İstanbul’da 1582 yazında düzenlenen büyük şenliğin merkezinde, Safiye Sultan ile III. Murad’ın oğlu Mehmed vardı. Şehzadenin sünneti için esnaf loncaları Atmeydanı’ndan geçti. Surnâme-i Hümâyun’un sayfalarını çevirdikçe aynı meydanda bu kez camcıları, ardından başka bir mesleğin ustalarını görürüz.',
 'Mehmed, son of Safiye Sultan and Murad III, was at the centre of Istanbul’s festivities in the summer of 1582. Guilds paraded across the Hippodrome for his circumcision. Turn the pages of the Surnâme-i Hümâyun and the same square fills first with glassmakers, then with the masters of another trade.',
 'https://islamansiklopedisi.org.tr/mehmed-iii'],

 ['Bahtî’nin kısa ömrü','Bahtî’s short life',
 'On üç yaşında tahta çıkan Ahmed, şiirde Bahtî adını kullandı. Henüz yirmili yaşlarındayken yaptırdığı caminin açılışını görebildi. Yirmi yedi yaşında öldüğünde oğullarından üçü, Osman, Murad ve İbrahim, ileride aynı tahta oturacaktı.',
 'Ahmed became sultan at thirteen and wrote poetry under the name Bahtî. Still in his twenties, he lived to see the opening of the mosque he commissioned. He died at twenty-seven. Three of his sons, Osman, Murad and İbrahim, would take the same throne.',
 'https://islamansiklopedisi.org.tr/ahmed-i'],

 ['Bir ağabey, iki yeğen','One brother, two nephews',
 'Mustafa’nın iki kısa saltanatının arasında yeğeni II. Osman’ın dört yıllık hükümdarlığı var. Ağabeyi Ahmed’in ardından tahta çıkan Mustafa, ikinci kez indirildiğinde yerini bir başka yeğenine, henüz çocuk olan Murad’a bıraktı. Ömrünün son on beş yılını sarayda gözetim altında geçirdi.',
 'Between Mustafa’s two brief reigns came the four years of his nephew Osman II. Mustafa had first succeeded his elder brother Ahmed. When deposed a second time he gave way to another nephew, the young Murad. He spent his last fifteen years under supervision in the palace.',
 'https://islamansiklopedisi.org.tr/mustafa-i'],

 ['Sarayın dışından bir gelin','A bride from beyond the palace',
 'Genç Osman, Şeyhülislâm Esad Efendi’nin kızı Akile Hanım’la evlendi. Padişahların eşlerini çoğunlukla sarayda yetişen kadınlar arasından seçtiği bir çağda, İstanbul’un tanınmış bir ilmiye ailesiyle kurduğu bu akrabalık dikkat çekti.',
 'Young Osman married Akile Hanım, daughter of the chief jurist Esad Efendi. At a time when most imperial consorts grew up in the palace, his marriage into a prominent family of Istanbul scholars drew considerable attention.',
 'https://islamansiklopedisi.org.tr/osman-ii'],

 ['Evliya Çelebi’nin dinleyicisi','An audience for Evliya Çelebi',
 'Evliya Çelebi, Seyahatnâme’de gençliğinde padişahın huzurunda şarkı söylediğini ve nükteler yaptığını anlatır. Onun kaleminden Murad’ın çevresindeki hafızları, saz ustalarını ve hazırcevap sohbet arkadaşlarını tanırız. Bu renkli sahneleri yıllar sonra hatırlayan kişi, meclisin bizzat içindeydi.',
 'In his Book of Travels, Evliya Çelebi recalls singing and trading jokes in the sultan’s presence as a young man. His account introduces the reciters, musicians and quick-witted companions around Murad. The writer looking back on these gatherings had himself taken part.',
 'https://islamansiklopedisi.org.tr/murad-iv'],

 ['Bir babanın üç oğlu','A father and three sons',
 'Ağabeyi IV. Murad öldüğünde İbrahim, hanedanın hayattaki tek erkek üyesiydi. Oğlu Mehmed’in 1642’de doğumu bu yüzden sarayda özel bir sevinçle karşılandı. İbrahim’in üç oğlu, Mehmed, Süleyman ve Ahmed, toplamda yarım yüzyıla yakın bir süre art arda hüküm sürdü.',
 'When his brother Murad IV died, İbrahim was the dynasty’s only surviving male. The court had particular cause to celebrate the birth of his son Mehmed in 1642. Three sons of İbrahim, Mehmed, Süleyman and Ahmed, would reign in succession for nearly half a century.',
 'https://islamansiklopedisi.org.tr/ibrahim--padisah'],

 ['Avcı’nın Edirne’si','The Hunter’s Edirne',
 'Mehmed’in açık havada geçirdiği uzun günler ona Avcı lakabını kazandırdı. Edirne Sarayı ile çevresindeki avlaklar gözde mekânlarıydı. 1675’te oğullarının sünnetiyle kızı Hatice Sultan’ın evliliği için düzenlenen büyük şenliklere de Edirne ev sahipliği yaptı.',
 'Long days in the field earned Mehmed the nickname the Hunter. He favoured the palace at Edirne and the hunting grounds around it. Edirne also hosted the great festivities of 1675 for his sons’ circumcision and the marriage of his daughter Hatice Sultan.',
 'https://islamansiklopedisi.org.tr/mehmed-iv'],

 ['Kırk yıla yakın bir bekleyiş','A wait of nearly forty years',
 'Süleyman, ağabeyi IV. Mehmed’in çocuk yaşta tahta çıkışından itibaren yaklaşık otuz dokuz yılını sarayda sıkı gözetim altında geçirdi. Tahta çağrıldığında kırk beş yaşındaydı. Kendi saltanatı dört yılı bile bulmadı.',
 'From the day his elder brother Mehmed IV became sultan as a child, Süleyman spent some thirty-nine years under close watch in the palace. He was forty-five when summoned to the throne. His own reign lasted less than four years.',
 'https://islamansiklopedisi.org.tr/suleyman-ii'],

 ['Kitapları eliyle çoğaltan padişah','The sultan who copied books',
 'Ahmed, uzun şehzadelik yıllarında Arapça ve Farsça öğrendi, hat çalıştı. Kaynaklar onun Kur’an nüshalarının yanı sıra başka kitapları da kendi eliyle çoğalttığını aktarır. Sarayda bir kütüphaneyi zenginleştirmenin yollarından biri de böyle sabırla satır satır yazmaktı.',
 'During his long years as a prince, Ahmed studied Arabic, Persian and calligraphy. Accounts describe him copying both the Qur’an and other books by hand. Patiently writing line after line was one way a palace library could grow.',
 'https://islamansiklopedisi.org.tr/ahmed-ii'],

 ['İkbâlî’nin ailesi','İkbâlî’s family',
 'Şiirlerinde İkbâlî adını kullanan Mustafa ile küçük kardeşi Ahmed, IV. Mehmed ve Gülnûş Sultan’ın oğullarıydı. Mustafa’dan sonra tahta önce kardeşi Ahmed, ardından Mustafa’nın oğulları Mahmud ile Osman geçti. Böylece iki oğlu da amcalarının saltanatında yetişti.',
 'Mustafa, who wrote verse as İkbâlî, and his younger brother Ahmed were sons of Mehmed IV and Gülnûş Sultan. The throne passed from Mustafa to his brother and then to Mustafa’s sons Mahmud and Osman in turn. Both sons grew up during their uncle’s reign.',
 'https://islamansiklopedisi.org.tr/mustafa-ii'],

 ['Bir çeşmenin üzerindeki el yazısı','Handwriting on a fountain',
 'Ahmed, hat sanatını dönemin büyük ustalarından Hâfız Osman’dan öğrendi. Topkapı Sarayı’nın dış kapısı önündeki anıtsal çeşmenin kitabesinde onun da eli var. Tarih beytindeki davet, su almaya gelenlere seslenir. “Aç besmeleyle iç suyu, Han Ahmed’e eyle dua.”',
 'Ahmed studied calligraphy with the celebrated master Hâfız Osman. His own hand appears among the inscriptions on the monumental fountain outside Topkapı Palace. A verse that encodes the date invites passers-by to open the tap in God’s name, drink the water and say a prayer for Ahmed.',
 'https://islamansiklopedisi.org.tr/ahmed-iii'],

 ['Sebkatî ve kitapları','Sebkatî and his books',
 'Mahmud, sanat ve edebiyat sohbetlerine katılır, Sebkatî adıyla şiir yazardı. Kitap merakının izini Ayasofya’da kurduğu kütüphanede sürebiliriz. Burada kitapların saklandığı bölümle okurların çalıştığı mekânı birbirinden ayıran ince işçilikli bir tunç şebeke bulunur.',
 'Mahmud joined literary gatherings and wrote poems under the name Sebkatî. His love of books left a mark in the library he founded inside Hagia Sophia. An intricate bronze grille divides the book repository from the space where readers worked.',
 'https://islamansiklopedisi.org.tr/mahmud-i--osmanli'],

 ['Şimşirlik’te geçen ömür','A life in the Şimşirlik',
 'Şehsuvar Sultan’ın oğlu Osman, Edirne Sarayı’nda doğdu. Dört yaşındayken babası II. Mustafa tahttan indirildi ve Osman İstanbul’a götürüldü. Hayatının yaklaşık yarım yüzyılı, adını bahçedeki şimşirlerden alan saray dairelerinde geçti.',
 'Osman, son of Şehsuvar Sultan, was born in the palace at Edirne. He was four when his father Mustafa II lost the throne and Osman went to Istanbul. He would spend some fifty years in palace quarters named for the box trees of their garden.',
 'https://islamansiklopedisi.org.tr/osman-iii'],

 ['Cihangir’in oğlu','The son of Cihangir',
 'Mustafa şiirlerine Cihangir adını koyardı. 1761’de Mihrişah Sultan’dan bir oğlu dünyaya geldiğinde İstanbul’da günlerce süren kutlamalar yapıldı. Şehzade Selim ileride babası gibi şiir yazacak, kendi şiirlerine İlhâmî imzasını atacaktı.',
 'Mustafa signed his poems Cihangir. In 1761 Istanbul celebrated for days when Mihrişah Sultan gave birth to his son Selim. The prince would follow his father into poetry and choose a pen name of his own, İlhâmî.',
 'https://islamansiklopedisi.org.tr/mustafa-iii'],

 ['Annesinin hatırası','In memory of his mother',
 'Abdülhamid henüz çocukken annesi Râbia Şermî Kadın’ı kaybetti. Yıllar sonra Boğaz’ın Anadolu kıyısında onun hatırasına Beylerbeyi Camii’ni yaptırdı. Bugün kıyıda gördüğümüz camide oğlu II. Mahmud’un yaptırdığı değişikliklerin de izleri var.',
 'Abdülhamid lost his mother, Râbia Şermî Kadın, in childhood. Years later he commissioned Beylerbeyi Mosque on the Asian shore of the Bosphorus in her memory. The building on the waterfront today also bears traces of alterations made by his son Mahmud II.',
 'https://islamansiklopedisi.org.tr/beylerbeyi-camii-ve-kulliyesi--istanbul'],

 ['Sûzidilârâ’nın sesi','The sound of Sûzidilârâ',
 'Selim, İlhâmî adıyla şiir yazdı, ney üfledi ve besteler yaptı. Onun adıyla anılan makamlardan Sûzidilârâ’da bir Mevlevî âyini de besteledi. Bu uzun eser, şiirle mûsikinin bir padişahın dünyasında nasıl birleştiğini bugün de dinleme imkânı veriyor.',
 'Selim wrote poems as İlhâmî, played the reed flute and composed music. He set a Mevlevi ceremony to music in Sûzidilârâ, one of the melodic modes associated with his name. A performance of this extended work still lets listeners hear how poetry and music met in his life.',
 'https://islamansiklopedisi.org.tr/selim-iii'],

 ['İki kardeş ve bir kuzen','Two brothers and a cousin',
 'Mustafa, I. Abdülhamid ile Ayşe Sîneperver Sultan’ın oğluydu. Babasını kaybettiğinde henüz on yaşını doldurmamıştı. Kendisinden önce tahta çıkan Selim amcasının oğlu, ardından gelen Mahmud ise baba bir kardeşiydi.',
 'Mustafa was the son of Abdülhamid I and Ayşe Sîneperver Sultan. He was nine when his father died. The sultan who preceded him, Selim, was his first cousin. His successor Mahmud was his younger half-brother.',
 'https://islamansiklopedisi.org.tr/mustafa-iv'],

 ['İki padişah, bir mahlas','Two sultans, one pen name',
 'Mahmud, kendisinden üç yüzyıl önce yaşayan II. Bayezid gibi şiirlerine Adlî imzasını attı. Gençliğinde sarayın mûsiki meclislerinde yetişti. Ney ve tanbur çalıyor, şarkılar besteliyor, bir yandan da hat çalışıyordu.',
 'Mahmud signed his poetry Adlî, the same pen name Bayezid II had used three centuries earlier. Music gatherings at court shaped his youth. He played the reed flute and long-necked tanbur, composed songs and practised calligraphy.',
 'https://islamansiklopedisi.org.tr/mahmud-ii--osmanli'],

 ['Dolmabahçe’de bir anne ve oğul','Mother and son at Dolmabahçe',
 'Abdülmecid on altı yaşında tahta çıktığında annesi Bezmiâlem valide sultan oldu. Bugün Dolmabahçe Sarayı’nın yanı başındaki camiyi yaptırmaya başlayan oydu. Bezmiâlem’in vefatından sonra yapıyı oğlu tamamlattı. Cami hâlâ annesinin adını taşıyor.',
 'When Abdülmecid took the throne at sixteen, his mother Bezmiâlem became queen mother. She commissioned the mosque that stands beside Dolmabahçe Palace. After her death her son saw the building to completion. The mosque still bears her name.',
 'https://islamansiklopedisi.org.tr/dolmabahce-camii'],

 ['Bir pehlivanın sanat merakı','A wrestler’s love of art',
 'Abdülaziz gençliğinden beri güreşe meraklıydı. Resim ve mûsikiye de vakit ayırıyor, desenler çiziyor ve besteler yapıyordu. 1867’de yeğenleri Murad ve Abdülhamid’i de yanına alarak Avrupa yolculuğuna çıktı. İki şehzade de ileride padişah oldu.',
 'Abdülaziz loved wrestling from his youth. He also found time to draw and compose music. On his journey through Europe in 1867 he took along his nephews Murad and Abdülhamid. Both princes would become sultans.',
 'https://islamansiklopedisi.org.tr/abdulaziz'],

 ['Çırağan’da piyano','A piano at Çırağan',
 'Murad’ın saltanatı yalnızca doksan üç gün sürdü. Çırağan Sarayı’nda ailesiyle gözetim altında geçirdiği sonraki yirmi sekiz yıl boyunca piyano ve beste hayatının önemli bir parçası oldu. Notaları arasında valslerin yanı sıra Aydın Hevâsı adını verdiği bir zeybek düzenlemesi de bulunur.',
 'Murad reigned for just ninety-three days. Playing the piano and composing filled much of the next twenty-eight years, when he lived under guard with his family at Çırağan Palace. His scores include waltzes and an arrangement of a zeybek dance tune he titled Aydın Hevâsı.',
 'https://islamansiklopedisi.org.tr/murad-v'],

 ['Yıldız’da bir marangoz','A woodworker at Yıldız',
 'Abdülhamid, şehzadeliğinden beri ahşap işçiliğiyle uğraşıyordu. Yıldız Sarayı’nda devlet işlerinden arta kalan zamanının bir bölümünü marangozhanede geçirdi. Fotoğrafa duyduğu merakın izleri de okullardan hastanelere kadar imparatorluğun pek çok köşesini gösteren Yıldız albümlerinde kaldı.',
 'Abdülhamid had practised woodworking since his days as a prince. At Yıldız Palace he spent some of his hours away from state business in the carpentry workshop. A second interest, photography, survives in the Yıldız albums with their views of schools, hospitals and towns across the empire.',
 'https://islamansiklopedisi.org.tr/abdulhamid-ii'],

 ['Mesnevî okuru','A reader of the Masnavi',
 'Mehmed Reşad, veliahtlığının uzun yıllarında Fars edebiyatına ve Mevlevî kültürüne ilgi duydu. En sevdiği okumalar arasında Mevlânâ’nın Mesnevî’si vardı. Kendisi de şiir yazdı. Çanakkale üzerine kaleme aldığı gazele dönemin şairleri aynı ölçü ve kafiyeyle karşılık verdi.',
 'During his long years as heir, Mehmed Reşad developed a taste for Persian literature and Mevlevi culture. Rumi’s Masnavi was a favourite. He wrote poetry himself, and poets of his time answered his poem on Gallipoli in the same metre and rhyme.',
 'https://islamansiklopedisi.org.tr/mehmed-v'],

 ['Sanremo’daki son ev','A last home in Sanremo',
 'Vahdeddin, 1922’de İstanbul’dan ayrıldığında yanında küçük oğlu Mehmed Ertuğrul da vardı. Malta ve Hicaz’dan sonra İtalya’nın Sanremo kasabasında kiralık bir villaya yerleşti. 1926’da orada öldü. Mezarı Şam’daki Süleymaniye Külliyesi’ndedir.',
 'When Vahdeddin left Istanbul in 1922, his young son Mehmed Ertuğrul went with him. After stays in Malta and the Hejaz, he settled in a rented villa in Sanremo, Italy. He died there in 1926. His grave lies in the Süleymaniye complex in Damascus.',
 'https://islamansiklopedisi.org.tr/mehmed-vi']
]


// Questions for the archive. “myth” is a proposition to examine, never the conclusion.
const debates = [
 {
  name:['Kuruluş tarihi neden tartışılıyor?','Why is the founding date disputed?'],
  myth:['Osman Bey 1299’da bir bağımsızlık belgesi yayımladı.','Osman issued a declaration of independence in 1299.'],
  record:['1299, beyliğin kuruluşu için kullanılan geleneksel tarihtir. O yıla ait bir bağımsızlık belgesi bilinmiyor. Bizanslı tarihçi Georgios Pachymeres ise 1302’deki Bafeus Muharebesi’ni ve Osman’ın çevresinde toplanan savaşçıları anlatır.','1299 is the traditional date for the founding of the principality. No declaration of independence from that year is known. The Byzantine historian George Pachymeres does describe the Battle of Bapheus in 1302 and the warriors drawn to Osman.'],
  scholars:['Halil İnalcık, Bafeus zaferinin Osman’a bölgesel bir önderlik kazandırmasını hanedanın doğuşu açısından belirleyici görür. Cemal Kafadar’ın İki Cihan Âresinde adlı çalışması ise sınır toplumunun kuşaklar boyunca nasıl dönüştüğünü izler. Kuruluşu hangi ölçütle tanımladığımız, seçtiğimiz tarihi de etkiler.','Halil İnalcık saw the regional authority Osman gained at Bapheus as decisive for the rise of the dynasty. Cemal Kafadar’s Between Two Worlds traces changes in frontier society across generations. The choice of date depends in part on what we mean by founding.'],
  source:'https://islamansiklopedisi.org.tr/osman-i'
 },
 {
  name:['Fetret’te kim hüküm sürdü?','Who ruled during the Interregnum?'],
  myth:['1402’den 1413’e kadar Osmanlı topraklarında yönetim tamamen durdu.','Government ceased throughout Ottoman lands from 1402 to 1413.'],
  record:['Ankara Savaşı sonrasında Bayezid’in oğulları ayrı merkezlerde hüküm sürdü. Süleyman Çelebi Edirne’de, İsa Çelebi Bursa’da, Mehmed Çelebi Amasya çevresinde dayanak buldu. Rumeli’de Süleyman’ın yerini bir süre Musa aldı. Bu dönemde antlaşmalar yapıldı ve sikkeler basıldı.','After Ankara, Bayezid’s sons governed from different centres. Süleyman established himself in Edirne, İsa in Bursa and Mehmed around Amasya. Musa later displaced Süleyman in Rumelia. Rulers concluded treaties and issued coins throughout these years.'],
  scholars:['Tek bir hanedan çizgisini izleyen padişah listeleri Bayezid’den doğrudan Mehmed’e geçer. Dimitris Kastritsis, Bayezid’in Oğulları’nda her şehzadenin ittifaklarını ve hükümdarlık iddiasını ayrı ayrı inceler. Listenin arasındaki boşluk, eş zamanlı yönetimleri görünmez kılabilir.','A single line of succession leads straight from Bayezid to Mehmed. In The Sons of Bayezid, Dimitris Kastritsis reconstructs the alliances and claims to sovereignty of each prince. A gap in a list of rulers can obscure governments that existed side by side.'],
  source:'https://islamansiklopedisi.org.tr/fetret-devri'
 },
 {
  name:['Cem Sultan’ın son yolculuğu','Cem Sultan’s last journey'],
  myth:['Cem’in 1495’te nasıl öldüğünü ve kimin sorumlu olduğunu kesin olarak biliyoruz.','We know exactly how Cem died in 1495 and who was responsible.'],
  record:['Ağabeyi II. Bayezid ile taht mücadelesini kaybeden Cem, 1482’de Rodos’a sığındı. Fransa ve Roma’da yıllarca gözetim altında kaldı. Fransa Kralı VIII. Charles’ın maiyetine verildikten kısa süre sonra Napoli yakınlarında hastalanıp öldü. Cenazesi 1499’da Bursa’ya getirildi.','After losing the contest for the throne to his elder brother Bayezid II, Cem sought refuge on Rhodes in 1482. He spent years under guard in France and Rome. Soon after passing into the custody of Charles VIII of France, he fell ill and died near Naples. His remains reached Bursa in 1499.'],
  scholars:['Şehzadenin çevresinden çıkan Vâkıât-ı Sultan Cem, yolculuğu ve hastalığı ayrıntılı aktarır. Bazı anlatılar zehirlenmeden söz eder. Siyasi rakiplerinin çıkarlarını bilmek, ölüm sebebini veya bir failin kimliğini kanıtlamaya yetmez.','The Vâkıât-ı Sultan Cem, written by someone in the prince’s circle, describes the journey and illness in detail. Other accounts speak of poisoning. Evidence that political rivals stood to gain cannot by itself establish the cause of death or identify a culprit.'],
  source:'https://islamansiklopedisi.org.tr/cem-sultan'
 },
 {
  name:['Halifelik bir törenle mi devredildi?','Was the caliphate transferred in a ceremony?'],
  myth:['1517’de son Abbâsî halifesi, İstanbul’da yapılan ve çağdaş kaynaklara geçen bir törenle makamını I. Selim’e bıraktı.','In 1517 the last Abbasid caliph surrendered his office to Selim I in an Istanbul ceremony documented at the time.'],
  record:['Selim’in Mısır’ı aldığı ve Kahire’deki Abbâsî halifesi Mütevekkil’in İstanbul’a götürüldüğü biliniyor. Dönemin anlatılarında tarif edilen türden bir devir töreni yer almıyor. Osmanlı hükümdarları 1517’den önce de halife unvanını kullanmıştı.','Selim took Egypt and the Abbasid caliph in Cairo, al-Mutawakkil, was taken to Istanbul. Contemporary accounts do not describe such a ceremony. Ottoman rulers had already used the title of caliph before 1517.'],
  scholars:['Tören anlatısının yayılmasında XVIII. yüzyıl sonunda yazan d’Ohsson’un eseri etkili oldu. Hüseyin Yılmaz, halifelik düşüncesinin Osmanlı dünyasında nasıl geliştiğini incelerken unvanın farklı yüzyıllarda taşıdığı anlamları ayırır.','A late eighteenth-century work by d’Ohsson helped spread the story of a formal transfer. In his history of Ottoman ideas of the caliphate, Hüseyin Yılmaz distinguishes the meanings the title held across different centuries.'],
  source:'https://islamansiklopedisi.org.tr/hilafet'
 },
 {
  name:['Taht kime kalırdı?','Who inherited the throne?'],
  myth:['Taht her zaman padişahın en büyük oğluna kalırdı. I. Ahmed de kardeş katlini tek bir kanunla sona erdirdi.','The eldest son always inherited the throne, and Ahmed I ended dynastic fratricide with a single law.'],
  record:['Erken dönemde birden fazla şehzade hükümdarlık iddiasında bulunabiliyordu. I. Ahmed’in 1617’de ölümü üzerine oğulları hayattayken kardeşi Mustafa tahta çıktı. Sonraki yıllarda II. Osman ve IV. Murad dönemlerinde de şehzadeler öldürüldü.','In earlier centuries several princes could claim the throne. When Ahmed I died in 1617 his brother Mustafa succeeded despite the presence of living sons. Princes were still put to death under Osman II and Murad IV.'],
  scholars:['Baki Tezcan, 1617’deki tercihi saray içindeki güç dengeleri ve hanedan siyasetindeki değişimle birlikte ele alır. Hanedanın en yaşlı erkeğine öncelik veren ekberiyet usulü zamanla yerleşti. 1876 Anayasası’nın üçüncü maddesinde bu kuralı açıkça okuyabiliriz.','Baki Tezcan examines the choice of 1617 in the context of shifting court alliances and dynastic politics. Seniority, which gave precedence to the eldest male in the dynasty, took hold over time. Article 3 of the 1876 constitution explicitly set out this rule.'],
  source:'https://islamansiklopedisi.org.tr/mustafa-i'
 },
 {
  name:['Saray kadınlarının iktidarı','The power of palace women'],
  myth:['Harem siyasetten bütünüyle uzaktı. Kadınlar ancak gizli entrikalarla söz sahibi olabiliyordu.','The harem was wholly separate from politics. Women could gain influence only through secret plots.'],
  record:['Hürrem Sultan’ın diplomatik mektupları, Kösem Sultan’ın küçük yaştaki hükümdarlar dönemindeki yetkileri ve Turhan Sultan’ın vakfiyeleri farklı türden belgeler bıraktı. Hanedan kadınlarının temsil, himaye ve naiplik gibi görevleri vardı.','Hürrem’s diplomatic letters, Kösem’s authority during the reigns of child sultans and Turhan’s endowment deeds left different kinds of evidence. Imperial women represented the dynasty, acted as patrons and served as regents.'],
  scholars:['Ahmet Refik Altınay’ın Kadınlar Saltanatı, saray rekabetini öne çıkaran bir anlatıyı yaygınlaştırdı. Leslie Peirce ise Harem-i Hümayun’da annelik, hanedan devamlılığı ve kamusal hayır eserleri üzerinden kadınların egemenlik düzenindeki yerini inceler.','Ahmet Refik Altınay’s Kadınlar Saltanatı popularised an account centred on palace rivalries. In The Imperial Harem, Leslie Peirce examines women’s place in the exercise of sovereignty through motherhood, dynastic continuity and public charity.'],
  source:'https://islamansiklopedisi.org.tr/harem--kadinlar'
 },
 {
  name:['Lâle Devri adını kim koydu?','Who named the Tulip Era?'],
  myth:['III. Ahmed ve çevresi 1718’de yeni bir Lâle Devri başladığını ilan etti.','Ahmed III and his court announced the beginning of a new Tulip Era in 1718.'],
  record:['1718 Pasarofça Antlaşması ile 1730 Patrona Halil İsyanı arasındaki yıllar bugün bu adla anılıyor. Dönemin şiirlerinde ve bahçelerinde lâlelerin önemli bir yeri vardı. Ancak bu on iki yılı adlandıran terim çok daha sonra yaygınlaştı.','Today the term covers the years between the Treaty of Passarowitz in 1718 and the Patrona Halil uprising in 1730. Tulips featured in contemporary poetry and gardens. The label for these twelve years came into wide use much later.'],
  scholars:['Adlandırma Yahya Kemal Beyatlı ile ilişkilendirilir. Ahmet Refik Altınay’ın XX. yüzyıl başında yayımladığı Lâle Devri kitabı terimi yaygınlaştırdı. Can Erimtan, bu adın saray eğlenceleri ve Avrupa etkisi etrafında nasıl bir dönem imgesi kurduğunu sorgular.','The name is associated with Yahya Kemal Beyatlı. Ahmet Refik Altınay’s early twentieth-century book Lâle Devri popularised it. Can Erimtan examines how the label shaped a picture of the period around court festivities and European influence.'],
  source:'https://islamansiklopedisi.org.tr/lale-devri'
 }
]
