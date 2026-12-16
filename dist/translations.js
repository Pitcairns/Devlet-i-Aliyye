// The ruler rows follow hanedan.js. Dates, source links and cross-references stay with their original records.
(function () {
const rows = text => text.trim().split('\n').map(line => line.split('|'))
const rulers = `
Osman Gazi|Osman Bey ruled around Söğüt on the Byzantine frontier. His dynasty would bear his name for six centuries. Few early sources survive, so these dates are approximate.
A principality takes shape|Osman united frontier communities around Söğüt under his leadership. Tradition dates the founding of the principality to this year.
Battle of Bapheus|His victory over Byzantine forces near İzmit enhanced his standing and drew more warriors to his cause.
Around Bursa|The Ottomans began to control routes around Bursa. Osman’s son Orhan would complete the long siege of the city.

Orhan Gazi|Under Orhan, the principality began to govern large walled cities. Schools, public kitchens and markets became lasting features of Ottoman rule.
The capture of Bursa|After a long siege Bursa surrendered. Orhan established a seat of government there and encouraged the growth of its commercial quarter.
İznik and the first madrasa|After taking İznik, Orhan founded a madrasa there. He appointed Dâvûd-i Kayserî, a leading scholar of the early Ottoman era, to teach there.
The capture of İzmit|With İzmit the Ottomans gained greater control of ports in the eastern Marmara region and routes inland.
A foothold in Gallipoli|Orhan’s son Süleyman Pasha settled in Gallipoli after an earthquake damaged its walls. The port opened the way into Rumelia.

Murad I|Known as Hüdavendigâr, Murad made Edirne a key centre for governing lands in both Anatolia and Rumelia.
The rise of Edirne|Under Ottoman rule Edirne became a centre of court life and a base for Balkan campaigns. Sources differ on the date of its capture.
Battle of the Maritsa|Ottoman forces defeated an army of Serbian lords on the Maritsa River. Several local rulers in Macedonia recognised Ottoman supremacy.
First Battle of Kosovo|Murad led his army against a Balkan alliance. He died on the battlefield and his son Bayezid succeeded him.

Bayezid I, the Thunderbolt|Bayezid sought to bring the Anatolian principalities under central rule. His rapid expansion ended in a confrontation with Timur in the east.
Western Anatolian principalities|Bayezid incorporated Aydın, Saruhan and Menteşe into his domains, strengthening the Ottoman presence on the Aegean coast.
Battle of Nicopolis|He defeated the crusading army besieging Nicopolis on the Danube and then increased pressure on Constantinople.
Grand Mosque of Bursa|Work ended on the twenty-domed mosque Bayezid commissioned in the commercial heart of Bursa, amid inns and bazaars.
Ankara and the Interregnum|Timur defeated and captured Bayezid. His sons fought for the throne until 1413. No single sultan ruled the entire realm in these years.

Mehmed I|After years of rivalry with his brothers, Çelebi Mehmed restored dynastic authority in Anatolia and Rumelia.
The Interregnum ends|Defeating Musa Çelebi at Çamurlu made Mehmed sole ruler. Agreements with Balkan lords allowed him to focus on reuniting Anatolia.
Internal revolts|The government suppressed uprisings led by Börklüce Mustafa and Torlak Kemal. The movement of Sheikh Bedreddin also challenged central authority.
The Green Mosque complex|An inscription on Mehmed’s Green Mosque bears this date. Its mosque, madrasa and public kitchen came to symbolise Bursa’s recovery after the Interregnum.

Murad II|Murad abdicated in favour of his young son Mehmed. Two years later he resumed the throne.
The capture of Thessaloniki|Murad took Thessaloniki from Venice and encouraged resettlement, gaining a major trading port on the Aegean.
Battle of Varna|After abdicating, Murad returned to command the army and defeated the crusaders at Varna. Mehmed II was still sultan.
A second reign|Murad regained the throne after the Buçuktepe uprising in Edirne. Mehmed returned to Manisa.
Second Battle of Kosovo|Murad defeated the army of John Hunyadi in Kosovo, consolidating Ottoman rule in the Balkans.

Mehmed II, the Conqueror|After taking Constantinople, Mehmed reshaped the city as an imperial capital. He founded lasting institutions for commerce, education and court administration.
Rumeli Fortress|Mehmed built a fortress on the European shore of the Bosphorus to control shipping between the Black Sea and Constantinople.
The conquest of Constantinople|On 29 May, Mehmed took the city, ending the Byzantine Empire. Craftspeople and merchants from across his domains settled in the new capital.
The capture of Trebizond|Mehmed ended the Empire of Trebizond, bringing a major trading centre on the southern Black Sea coast under Ottoman rule.
The Fatih complex|The Sahn-ı Semân madrasas in Mehmed’s Istanbul complex became leading centres of higher learning. A hospital, public kitchen and library served the community.
Battle of Otlukbeli|Victory over Uzun Hasan, ruler of the Aq Qoyunlu, shifted the balance of power in eastern Anatolia towards the Ottomans.

Bayezid II|Rivalry with his brother Cem shaped foreign affairs early in Bayezid’s reign. His foundations in medicine and education left a lasting legacy.
Kili and Akkirman|Bayezid captured two ports on the northwestern Black Sea coast that linked the Danube basin to maritime trade.
A medical centre in Edirne|Bayezid’s complex opened on the Tunca River. Its place in medical history owes much to its combination of a hospital and medical school.
Sephardic migration|The empire welcomed some of the Jews expelled from Spain. Istanbul and Thessaloniki became centres of a flourishing Sephardic culture.
Earthquake in Istanbul|After the earthquake known as the Little Apocalypse, the court recruited workers from Anatolia and Rumelia to repair the walls and public buildings.

Selim I|During Selim’s eight years on the throne the empire’s centre of gravity shifted east and south. Cairo, Damascus and Jerusalem came under Ottoman rule.
Battle of Chaldiran|Selim defeated Shah Ismail of the Safavid dynasty and entered Tabriz. Ottoman rule spread across eastern Anatolia in the following years.
Battle of Marj Dabiq|Selim defeated the Mamluk army near Aleppo. Taking Aleppo and Damascus brought the road to Egypt under Ottoman control.
The conquest of Egypt|Selim entered Cairo after the Battle of Ridaniya, ending the Mamluk Sultanate. The Hejaz also recognised Ottoman rule.

Süleyman the Magnificent|The longest-reigning Ottoman sultan, Süleyman earned the name Lawgiver for codifying customary law. He wrote poetry under the name Muhibbî.
Süleyman takes the throne|Süleyman succeeded his father in Istanbul. For forty-six years he entrusted jurists, viziers and court artists with influential roles in imperial life.
Battle of Mohács|Süleyman defeated the Hungarian army. The death of King Louis II ignited a long rivalry between the Ottomans and Habsburgs over the Hungarian throne.
Battle of Preveza|Grand Admiral Barbarossa Hayreddin Pasha defeated an allied fleet under Andrea Doria, strengthening Ottoman naval power in the Mediterranean.
Peace of Amasya|The first formal peace treaty with the Safavids brought a temporary end to prolonged fighting along the frontier.
The Süleymaniye opens|The mosque Süleyman commissioned from Sinan opened for worship. Its schools and medical institutions created a new centre of learning in Istanbul.
Siege of Szigetvár|Süleyman died during the siege on his final campaign. Grand Vizier Sokollu Mehmed Pasha oversaw the succession.

Selim II|Selim gave Grand Vizier Sokollu Mehmed Pasha broad authority. The Selimiye Mosque he commissioned transformed the skyline of Edirne.
Building the Selimiye|Construction began on Sinan’s Selimiye complex in Edirne. Eight piers support its great central dome.
The conquest of Cyprus|The surrender of Famagusta completed the Ottoman takeover of Venetian Cyprus. The island became a separate province.
Battle of Lepanto|The Ottoman navy suffered heavy losses against the Holy League. Intensive work in Istanbul’s shipyards produced a new fleet the following year.
The capture of Tunis|Ottoman forces retook Tunis from Spain, securing a lasting presence in North Africa.

Murad III|Murad patronised court painters and historians. Long campaigns in the east and changes in the value of the currency strained public finances.
Istanbul Observatory|Murad supported the observatory founded by Taqi al-Din. Astronomers tracked the movements of celestial bodies there until its closure in 1580.
Festivities in Istanbul|Celebrations in the Hippodrome marked Prince Mehmed’s circumcision. Miniatures in the Surnâme-i Hümâyun depict processions of the city’s guilds.
Treaty of Ferhad Pasha|Peace with the Safavids ended twelve years of war. Large parts of the Caucasus and Azerbaijan temporarily came under Ottoman rule.

Mehmed III|Mehmed was the first Ottoman sultan in many years to lead an army on campaign. War with the Habsburgs coincided with the Celali uprisings in Anatolia.
The capture of Eger|Mehmed personally joined the Hungarian campaign. The capture of Eger Castle led to the creation of a new Ottoman province.
Battle of Keresztes|Soon after taking Eger the Ottoman army defeated Habsburg and Transylvanian forces at Keresztes. The war continued for another decade.
The defence of Kanizsa|Tiryaki Hasan Pasha defended Kanizsa against a Habsburg siege a year after its capture. Mehmed rewarded him with the rank of vizier.

Ahmed I|Only thirteen at his accession, Ahmed sought peace treaties to ease the burden of wars in the east and west. He commissioned the Istanbul mosque complex that bears his name.
Peace of Zsitvatorok|The treaty ended the war with the Habsburgs that had begun in 1593. It ended annual payments by the Habsburg ruler and changed diplomatic forms of address.
The Blue Mosque|Work began on the Sultan Ahmed Mosque, designed by Sedefkâr Mehmed Ağa. Thousands of İznik tiles adorn the interior of this six-minaret mosque.
Treaty of Nasuh Pasha|Ottoman and Safavid negotiators returned to the Amasya settlement as a basis for the eastern frontier. Fighting resumed within a few years.

Mustafa I|Courtiers and viziers held much of the power during both short reigns. The most lasting change concerned succession within the dynasty.
A brother succeeds|After Ahmed I died, the throne went to his brother Mustafa in preference to his sons. This set a precedent for succession by the oldest male in the dynasty.
The first reign ends|Officials judged Mustafa unable to govern. They deposed him and installed his nephew Osman II.
A second accession|Soldiers who rebelled against Osman II restored Mustafa. Rivalry between the court and military factions continued until Murad IV took the throne in 1623.

Osman II, the Young|Osman sought to reform court traditions and the organisation of the army. His efforts heightened tensions with the Janissaries.
Treaty of Serav|The treaty with the Safavids ended war in the east. It largely preserved the boundaries of the previous peace settlement.
Khotyn campaign|Osman marched against Poland. Negotiations outside Khotyn restored peace. Discipline problems on the campaign gave new urgency to his calls for reform.
The fall of Osman|Plans for a pilgrimage to Mecca and rumours that Osman intended to raise a new army stirred opposition in Istanbul. An uprising led to his deposition and death at Yedikule.

Murad IV|Murad became sultan as a child. Kösem Sultan exercised considerable influence in the early years, until Murad took personal control in 1632.
Central control|After military uprisings in Istanbul, Murad assumed direct control of government. He enforced strict policing and new prohibitions in the capital.
The Yerevan campaign|Murad led an eastern campaign and took Yerevan. The city returned to Safavid rule the following year.
The recovery of Baghdad|Murad recaptured Baghdad from the Safavids. The city remained the centre of Ottoman government in Iraq.
Treaty of Zuhab|The agreement at Kasr-ı Şirin left Baghdad with the Ottomans and Yerevan with the Safavids. A long peace followed.

Sultan İbrahim|Grand Vizier Kemankeş Kara Mustafa Pasha tried to restore financial order early in the reign. Court rivalries and the cost of the Cretan War later grew.
The price register|The government recorded prices for goods and services in Istanbul. The register gives historians a detailed picture of crafts and everyday consumption.
The Cretan War begins|Ottoman forces landed on Venetian Crete and took Chania. The struggle for the island would last twenty-four years.
A change of ruler|Financial hardship and political rivalry brought about İbrahim’s deposition. His six-year-old son Mehmed IV succeeded him.

Mehmed IV|Known as the Hunter, Mehmed reigned for nearly four decades. Turhan Sultan and later the Köprülü grand viziers played decisive roles.
Köprülü Mehmed Pasha takes office|With Turhan Sultan’s support, Köprülü Mehmed Pasha became grand vizier. He gained broad powers of appointment and reorganised the central administration.
The New Mosque opens|Turhan Sultan brought the long-stalled mosque project in Eminönü to completion. The covered market now known as the Spice Bazaar helped fund the complex.
The surrender of Candia|Candia surrendered after a siege led by Grand Vizier Köprülü Fazıl Ahmed Pasha. Most of Crete came under Ottoman rule.
Second siege of Vienna|Kara Mustafa Pasha’s siege failed. The war that followed spread to several fronts and transformed the Ottoman position in Central Europe.
The fall of Mehmed IV|After losses in Hungary, soldiers marched towards Istanbul. Mehmed lost the throne to his brother Süleyman II.

Süleyman II|Wartime financial shortages and military losses marked Süleyman’s reign. He appointed Fazıl Mustafa Pasha of the Köprülü family as grand vizier.
Copper coinage|The state minted more copper coins to pay soldiers and meet war expenses. The sudden growth in the money supply made prices harder to stabilise.
Fazıl Mustafa Pasha takes office|The new grand vizier began reorganising the army and public finances. He abolished several extraordinary taxes to ease the burden on producers.
The recovery of Belgrade|Fazıl Mustafa Pasha’s forces retook Belgrade two years after losing it. The Ottomans regained a key crossing on the Danube.

Ahmed II|Fighting continued against the Habsburgs and Venice throughout Ahmed’s short reign. The government sought to protect provincial tax revenue while meeting military costs.
Battle of Slankamen|The Ottoman army suffered defeat and Grand Vizier Fazıl Mustafa Pasha died in battle. Ahmed appointed Arabacı Ali Pasha to succeed him.
The siege of Belgrade ends|The approach of Ottoman reinforcements led the Habsburg army to lift its siege. Belgrade remained in Ottoman hands.
The loss of Chios|The Venetian fleet seized Chios. Preparations to recover the island bore fruit shortly after Ahmed’s death.

Mustafa II|Mustafa led three campaigns against Austria. After the defeat at Zenta, peace negotiations became a priority for his government.
The recovery of Chios|A campaign prepared during the previous reign prompted Venetian forces to withdraw from Chios. Ottoman rule returned to the island.
Defeat at Zenta|A defeat on the Tisza River caused heavy casualties. The government turned to negotiations to end the war.
Treaty of Karlowitz|The Ottomans ceded most of Hungary to the Habsburgs and the Morea to Venice. The parties worked together to demarcate their new borders.
The Edirne incident|An uprising that began in Istanbul spread to Edirne. Mustafa abdicated and his brother Ahmed III became sultan.

Ahmed III|The last twelve years of Ahmed’s reign are known as the Tulip Era. The court sent envoys to European capitals and founded new libraries.
Treaty of the Pruth|After Ottoman and Russian forces met on the Pruth River, Russia agreed to return the fortress of Azov.
Treaty of Passarowitz|The Ottomans ceded Belgrade to the Habsburgs and kept the Morea. Building projects in Istanbul gathered pace under Nevşehirli Damad İbrahim Pasha.
An embassy to Paris|Ahmed sent Yirmisekiz Çelebi Mehmed Efendi to France. His embassy report introduced Ottoman readers to the institutions, gardens and daily life of Paris.
The Müteferrika press|Ahmed granted İbrahim Müteferrika and Said Efendi permission to print books. Their first publication, the Vankulu dictionary, appeared in 1729.
Patrona Halil uprising|During a revolt in the capital, Ahmed gave up the throne to his nephew Mahmud I. The Tulip Era ended.

Mahmud I|Mahmud faced wars in Europe and border disputes with Iran. He founded libraries that opened book collections to readers.
Treaty of Belgrade|Peace with the Habsburgs returned Belgrade to Ottoman rule. The Danube and Sava rivers formed much of the new frontier.
Hagia Sophia Library|Mahmud endowed a library inside Hagia Sophia. He appointed staff to preserve the books and assist readers.
Founding the Nuruosmaniye|Mahmud began a large complex near Çarşıkapı. This landmark of Ottoman Baroque architecture was completed under his brother Osman III.

Osman III|Major fires swept Istanbul during Osman’s reign of nearly three years. His name lives on in the mosque complex begun by his brother and finished under Osman.
The Nuruosmaniye opens|Osman completed the complex begun by Mahmud I and opened the mosque for worship. Its adjoining library, madrasa and shops created a new gathering place near the bazaar.
The Cibali fire|A fire spread from Cibali and devastated many districts of Istanbul. The city faced the task of rebuilding homes and markets.
A new generation|After Osman III died, the throne passed to Mustafa III, son of Ahmed III. The successive reigns of two brothers came to an end.

Mustafa III|Mustafa sought to increase treasury revenues and improve technical education. Rebuilding Istanbul after an earthquake was a major undertaking of his reign.
The Laleli complex|Work ended on the complex Mustafa commissioned between Aksaray and Beyazıt. Its mosque and commercial buildings helped the district grow.
The great Istanbul earthquake|After the earthquake severely damaged the Fatih Mosque, Mustafa ordered its reconstruction. The new building opened for worship in 1771.
The loss of the fleet at Çeşme|After the Russian navy destroyed the Ottoman fleet at Çeşme, the government made shipbuilding and naval education priorities.
Naval education|Instruction in mathematics and navigation near the shipyard marked the beginnings of what became the Imperial School of Naval Engineering.

Abdülhamid I|Abdülhamid inherited a war with Russia. Once peace returned he worked with his grand viziers and admirals to improve naval education and financial administration.
Treaty of Küçük Kaynarca|The treaty ended the war with Russia and recognised the political independence of the Crimean Khanate. Russian merchant ships gained extensive rights in Ottoman waters.
The Hamidiye complex|Abdülhamid’s foundation in Bahçekapı funded a public kitchen and library. Readers also gained access to his personal book collection.
Annexation of Crimea|Russia announced its annexation of Crimea. The Ottoman government had to recognise it the next year. Migration from Crimea accelerated.

Selim III|Selim’s New Order reforms aimed to renew the state’s financial and military institutions. He was also a composer and poet.
Treaty of Jassy|Under the treaty the Ottomans ceded Özi to Russia. Peace allowed Selim to focus on his programme of reforms.
The New Order treasury|The government set up the İrâd-ı Cedîd treasury to finance the reforms. It earmarked specific revenues for this purpose.
A permanent embassy in London|Selim sent Yusuf Agâh Efendi to London. His appointment marked the beginning of permanent Ottoman diplomatic missions in European capitals.
France occupies Egypt|Napoleon’s landing in Egypt brought the Ottoman government closer to Britain and Russia. The French occupation ended in 1801.
Kabakçı Mustafa uprising|A revolt by opponents of reform forced Selim from the throne. Much of the New Order programme fell with him.

Mustafa IV|Opponents of the New Order brought Mustafa to power. Rivalry in the capital and the war with Russia dominated a reign that lasted just over a year.
Reformers removed|The new government dismissed officials involved in Selim III’s reforms. Some supporters of reform gathered in Ruse.
Armistice of Slobozia|Ottoman and Russian representatives signed a ceasefire. Fighting paused but the two sides failed to reach a lasting peace.
Alemdar reaches Istanbul|Alemdar Mustafa Pasha arrived in Istanbul intending to restore Selim III. After Selim’s murder, Mustafa IV lost the throne to Mahmud II.

Mahmud II|Mahmud sought to strengthen central authority in the provinces. He reorganised government, leaving a legacy of ministries, new schools and an official gazette.
Charter of Alliance|At Alemdar Mustafa Pasha’s initiative, the central government and several provincial notables agreed on mutual obligations. The charter had little lasting effect in practice.
The end of the Janissaries|Mahmud abolished the Janissary corps after a revolt. A new army, the Asâkir-i Mansûre-i Muhammediyye, emerged after what became known as the Auspicious Incident.
Medical education|The Imperial Medical School opened in Istanbul. It introduced a regular curriculum to train physicians for state service.
An official gazette|The first official Ottoman newspaper, Takvîm-i Vekāyi, began publication. Readers could now follow state decisions, appointments and news in print.
Treaty of Balta Limanı|The trade agreement with Britain ended state monopolies on certain goods. It set new terms for Ottoman trade with European markets.

Sultan Abdülmecid|Abdülmecid pursued the Tanzimat reforms with Mustafa Reşid, Âli and Fuad Pashas. Changes to taxation, justice and provincial administration reshaped relations between the state and its people.
Edict of Gülhane|Read at Gülhane on 3 November, the edict pledged to protect life, property and honour, and to establish rules for taxation and military service.
Ministry of Posts|The government established a regular postal service open to the public. The first post office opened in the courtyard of Istanbul’s New Mosque.
The first foreign loan|The government borrowed in London and Paris to cover the costs of the Crimean War. This opened a new chapter in Ottoman foreign debt.
Reform Edict|The new edict extended the principle of equal treatment for non-Muslim subjects in areas including public employment and education.
Treaty of Paris|The Crimean War ended. The treaty admitted the Ottoman Empire to the European system of international law and declared the Black Sea neutral.
Dolmabahçe Palace|Abdülmecid’s new palace on the Bosphorus opened. It became a centre of court administration and formal receptions.

Sultan Abdülaziz|Transport networks expanded and new schools opened. By the end of the reign the cost of large investments and borrowing had led to a severe debt crisis.
Provincial law|First applied in the Danube province, the law reorganised local administration around provinces, subprovinces, districts and villages.
A European journey|Abdülaziz visited France, Britain and several other countries. He became the first Ottoman sultan to travel to Western Europe on a peacetime diplomatic visit.
The Imperial Lycée|A school opened in Galatasaray where students of different faiths studied together. Teaching in French and Turkish helped shape a generation of officials and intellectuals.
Council of State|A new council examined administrative matters and drafted regulations. It was the forerunner of Türkiye’s present Council of State.
The debt crisis|The government announced that it would make some foreign debt payments in bonds instead of cash. Restructuring the debt took years.

Murad V|The shortest reign of the dynasty lasted just 93 days. Ill health limited Murad’s participation in public affairs. Ministers handled most decisions during these months.
Murad V takes the throne|Murad became sultan after the deposition of Abdülaziz. Supporters of a constitution in government grew hopeful of establishing a constitutional monarchy.
War in the Balkans|War broke out with Serbia and Montenegro. The government confronted a Balkan crisis while debate over a constitution continued.
The reign ends|Murad lost the throne on grounds of ill health. After his brother Abdülhamid II succeeded him, he spent the rest of his life at Çırağan Palace.

Abdülhamid II|Abdülhamid’s reign began with a constitution. During the long suspension of parliament he concentrated power at Yıldız Palace. Schools and transport networks expanded as press censorship grew stricter.
The Ottoman constitution|Abdülhamid proclaimed the first Ottoman constitution. Its provision for a parliament with two chambers ushered in the First Constitutional Era.
Parliament suspended and peace in Berlin|During the Russo-Turkish War, Abdülhamid suspended parliament indefinitely. In July the Treaty of Berlin recognised the independence of Romania, Serbia and Montenegro.
Public Debt Administration|The Decree of Muharrem restructured foreign debt. A new administration that included creditor representatives began collecting designated state revenues directly.
Massacres of Armenians|Large numbers of Armenians were killed in Istanbul and cities across Anatolia. State officials and local groups took part in the violence, provoking international condemnation.
The Hejaz Railway|Abdülhamid began building a railway from Damascus to the Hejaz. Funded in part by donations, the line reached Medina in 1908 and shortened the pilgrimage.
Second Constitutional Era|Amid unrest in Rumelia, Abdülhamid agreed to restore the constitution. After elections the Chamber of Deputies reconvened in December.
The deposition of Abdülhamid II|Following the 31 March Incident, the General Assembly voted on 27 April to depose the sultan. His brother Mehmed Reşad succeeded him.

Mehmed V Reşad|As a constitutional monarch, Mehmed had limited powers. The Committee of Union and Progress largely determined state policy, especially after 1913.
Constitutional amendments|Parliament curtailed the powers of the sultan and strengthened the government’s accountability to the Chamber of Deputies.
A tour of Rumelia|Mehmed visited Thessaloniki, Skopje, Pristina and Bitola. The journey aimed to strengthen the ties of diverse Balkan communities to the state.
The Balkan Wars|The empire lost most of its Balkan territories but recovered Edirne in the second war. Hundreds of thousands of people lost their homes.
Entry into the First World War|The Ottoman government allied with Germany. After fighting in the Black Sea, the empire entered the war in November and the sultan proclaimed jihad.
The Gallipoli campaign|Allied forces failed to force passage through the Dardanelles. The land campaign on Gallipoli ended with the evacuation of the last troops in January 1916.
The Armenian Genocide|The government of the Committee of Union and Progress carried out forced deportations and mass killings that took the lives of hundreds of thousands of Ottoman Armenians. Armenian communities across Anatolia suffered devastating losses.

Mehmed VI Vahdeddin|The last Ottoman sultan came to the throne in the closing months of the war. The government in occupied Istanbul and the independence movement in Ankara competed for political authority.
Armistice of Mudros|Representatives of Ahmed İzzet Pasha’s government signed an armistice. The war ended for the Ottoman Empire and the Allies began occupying strategic locations.
Mustafa Kemal Pasha’s appointment|With Vahdeddin’s approval, Mustafa Kemal Pasha became Inspector of the Ninth Army. He landed at Samsun on 19 May and went on to lead the organisation of the national resistance.
The Grand National Assembly opens|After the formal occupation of Istanbul, a new assembly met in Ankara. It founded its own government on the principle of national sovereignty.
Treaty of Sèvres|Representatives of the Istanbul government signed a treaty providing for major territorial losses. The assembly in Ankara rejected it. The treaty never took effect.
Armistice of Mudanya|The ceasefire between Ankara and the Allies opened the way for the peaceful transfer of Eastern Thrace. The question of representation at the peace conference arose.
Abolition of the sultanate|The Grand National Assembly of Türkiye abolished the sultanate. Mehmed VI left Istanbul on 17 November, ending the Ottoman dynasty’s political rule.
`.trim().split('\n\n').map(rows)

const profiles = rows(`
Speaker and commander-in-chief|In 1919 Mustafa Kemal sought to unite Anatolian resistance groups around a common programme. He chaired the Representative Committee elected at the Erzurum and Sivas congresses.|He became the first speaker of the Assembly in Ankara and took command of the army in 1921. After victory he and İsmet Pasha drafted the constitutional amendment establishing the Republic. The Assembly elected him its first president.
Western Front commander and chief delegate|İsmet helped organise the regular army on the Western Front. In the two battles of İnönü in 1921 he commanded the forces that halted the Greek advance.|He led armistice talks at Mudanya and headed the peace delegation at Lausanne, arguing for an end to foreign legal privileges and recognition of Türkiye’s sovereign rights. He formed the Republic’s first government.
Chief of the General Staff|After the occupation of Istanbul, Fevzi moved to Ankara. As defence minister in the first Assembly government he managed army personnel, transport and supplies.|He became Chief of the General Staff in 1921. From Sakarya to the Great Offensive he worked alongside Mustafa Kemal Pasha and İsmet Pasha. Victory brought promotion to field marshal.
Eastern Front commander|Kâzım commanded the 15th Corps in Erzurum. His continued support for Mustafa Kemal Pasha after the latter resigned from the army helped the Erzurum Congress convene.|After the capture of Kars he led Ankara’s delegation at Alexandropol. He belonged to the delegation that signed the Treaty of Kars in 1921. He also founded schools for children who had lost their families in the war.
Western Front commander and ambassador|As commander of the 20th Corps in Ankara, Ali Fuat supported resistance in Anatolia. He helped draft the Amasya Circular and coordinated national forces in western Anatolia after the Sivas Congress.|He entered diplomacy as Ankara’s ambassador to Moscow. On 16 March 1921 he was among the Turkish delegates who signed the Treaty of Moscow with Soviet Russia.
Naval minister and head of government|Rauf headed the Ottoman delegation that signed the Armistice of Mudros. The following year he went to Anatolia and took part in the meetings at Amasya, Erzurum and Sivas.|Arrested during the occupation of Istanbul and sent to Malta, he returned to Ankara on his release. He led the government in 1922–23 during the Mudanya and Lausanne negotiations.
Commander and Assembly representative|Refet landed at Samsun with Mustafa Kemal Pasha. He helped draft the Amasya Circular and won election to the Representative Committee at the Sivas Congress.|He served as interior and defence minister in Ankara. After the Armistice of Mudanya he went to Istanbul to represent the Assembly government during the transfer of civil authority in Eastern Thrace.
Writer and journalist|Halide Edib became known for her speech at the Sultanahmet rally protesting the occupation of İzmir. On the way to Ankara in 1920 she and Yunus Nadi conceived an independent news agency.|She helped found Anadolu Agency and prepare its first reports. She also served on the Western Front and recounted her wartime experiences in her memoir The Turkish Ordeal.
Poet and deputy for Burdur|Mehmet Âkif rallied support for independence through sermons in Anatolia and articles in Sebîlürreşad. He represented Burdur in the first Grand National Assembly.|At Taceddin Lodge in Ankara he wrote the Independence March, which the Assembly adopted as the national anthem on 12 March 1921. He donated the prize money to Dârülmesâi, which taught trades to women and children in need.
Kara Fatma · National forces|Known as Kara Fatma, Fatma Seher led a unit of women and men who volunteered for the resistance. She was particularly active in and around İzmit.|She served on the Western Front. In her memoirs she describes her capture, escape and return to duty. She received the Medal of Independence.
Physician and deputy|Adnan left Istanbul for Anatolia to join the first Assembly. In May 1920 he became the first minister of health and social welfare in the new government.|He worked to organise health services as Anatolia faced epidemics and population movements. He later served as deputy speaker and as the Ankara government’s representative in Istanbul.
Foreign minister|Yusuf Kemal held posts in economic and foreign affairs in the Assembly government. He led the Turkish delegation at negotiations with Soviet Russia in Moscow.|In 1921 he signed the treaties of Moscow and Ankara. These agreements with Soviet Russia and France strengthened the Ankara government’s diplomatic position.
`)

const independence = rows(`
Armistice of Mudros|An Ottoman delegation led by Rauf Bey and British representatives signed an armistice in Mudros harbour on Lemnos. The First World War ended for the Ottoman Empire. Article 7 allowed the Allies to occupy strategic points if they judged their security to be at risk.
The Allied fleet in Istanbul|Allied warships anchored off Istanbul and troops landed in the city. The occupation began in practice. The Allies would formally occupy Istanbul on 16 March 1920.
The occupation of İzmir|With Allied approval, Greek troops landed in İzmir. Protests spread through Anatolian towns. Local resistance groups and National Forces units formed in western Anatolia.
Mustafa Kemal Pasha in Samsun|Mustafa Kemal Pasha arrived on the steamer Bandırma as Inspector of the Ninth Army, officially tasked with restoring order. He travelled to Havza and Amasya to build links between local groups and turn resistance into a national movement.
The Sultanahmet rally|Tens of thousands gathered in Istanbul’s Sultanahmet Square to protest the occupation of İzmir. Speakers including Halide Edib sought to mobilise public opinion against the occupations and reach audiences abroad.
The Amasya Circular|The circular declared that the nation’s own determination would secure its independence. It drew attention to the position of the Istanbul government and called for elected delegates from across the country to meet in Sivas.
Erzurum Congress|Delegates met from 23 July to 7 August to discuss the future of the eastern provinces. They declared the homeland indivisible and elected a Representative Committee chaired by Mustafa Kemal Pasha.
Sivas Congress|From 4 to 11 September delegates united regional groups in the Association for the Defence of the Rights of Anatolia and Rumelia. They rejected foreign mandates and protectorates and extended the Representative Committee’s authority nationwide.
Women organise in Sivas|Melek Reşit Hanım became president of the new Anatolian Women’s Association for the Defence of the Homeland. Members sent telegrams protesting the occupations, collected aid and helped establish branches in other cities.
The committee reaches Ankara|Mustafa Kemal Pasha and the Representative Committee arrived in Ankara. Rail and telegraph connections and proximity to western Anatolia made it a natural centre for communications and administration. The new Assembly would soon meet here.
The National Pact|The last Ottoman Chamber of Deputies adopted six articles on independence and terms for peace. Made public on 17 February, the resolutions underpinned the independence movement’s diplomatic goals.
The formal occupation of Istanbul|Allied forces took control of government institutions and arrested deputies including Rauf Bey. The Chamber of Deputies suspended proceedings. Ankara called for elections to a new assembly with extraordinary powers.
Anadolu Agency founded|The news agency conceived by Halide Edib and Yunus Nadi became a reality in Ankara. Mustafa Kemal Pasha announced its founding in a circular. The agency reported developments in Anatolia at home and abroad.
The Grand National Assembly opens|After Friday prayers at Hacı Bayram Mosque, deputies gathered in the first Assembly building in Ankara. Şerif Bey, the oldest member, opened proceedings. The next day deputies elected Mustafa Kemal Pasha as speaker. The Assembly assumed legislative and executive powers.
The first Assembly government|The Assembly passed a law on electing a council of ministers. Voting began the next day. A new administration in Ankara took charge of health, the economy, education and defence.
Treaty of Sèvres|Representatives of the Istanbul government signed a treaty providing for the partition of much of the empire. The Assembly in Ankara rejected it. It never entered into force. After the war the parties renegotiated the terms of peace at Lausanne.
A sermon in Kastamonu|At Nasrullah Mosque, Mehmet Âkif explained the implications of the Treaty of Sèvres and the importance of unity in the struggle for independence. Publication in Sebîlürreşad carried his sermon to other provinces.
Treaty of Alexandropol|On the night of 2–3 December representatives of Ankara and the Republic of Armenia signed a treaty at Alexandropol (Gümrü). A change of government in Armenia prevented ratification. The Moscow and Kars treaties settled the eastern border in 1921.
First Battle of İnönü|From 6 to 10 January, forces near İnönü halted the Greek advance towards Eskişehir. The result bolstered confidence in the regular army Ankara was building.
The Constitution of 1921|The Assembly adopted the new state’s first constitution. Article 1 declared that sovereignty belonged unconditionally to the nation. The Grand National Assembly held both legislative and executive powers.
A national anthem|Education Minister Hamdullah Suphi Bey read Mehmet Âkif’s poem to the Assembly. Deputies adopted it as the national anthem. The melody by Osman Zeki Üngör used today came later.
Treaty of Moscow|Ankara and Soviet Russia signed a treaty of friendship. Each agreed to withhold recognition from treaties imposed on the other by force. The agreement laid the basis for the northeastern border.
Second Battle of İnönü|The Greek advance that began on 23 March stalled near İnönü. Greek troops withdrew in early April. In a telegram to İsmet Pasha, Mustafa Kemal Pasha stressed the importance of the victory for the country’s future.
The occupation of İzmit ends|Greek withdrawal ended the occupation of İzmit. The surrounding Kocaeli region, where Kara Fatma and her volunteers were active, was vital for communications and transport between Istanbul and Anatolia.
The loss of Kütahya and Eskişehir|Greek forces gained control of Afyon, Kütahya and Eskişehir in the July battles. The Turkish army withdrew east of the Sakarya River. Deputies in Ankara even debated moving the Assembly to another city.
The Commander-in-Chief Law|The Assembly appointed Mustafa Kemal Pasha commander-in-chief for three months. National Obligations orders on 7 and 8 August called on the public to contribute clothing, food and transport for the army.
Battle of Sakarya|The battle began on 23 August and lasted 22 days. Greek forces withdrew west of the Sakarya, easing the immediate threat to Ankara. On 19 September the Assembly gave Mustafa Kemal Pasha the title of Gazi and rank of field marshal.
Treaty of Kars|Ankara signed a treaty with the Soviet governments of Armenia, Azerbaijan and Georgia. The Caucasus republics accepted the border settlement reached in Moscow.
Treaty of Ankara|Yusuf Kemal Bey and French representative Franklin-Bouillon signed an agreement ending hostilities with France on the southern front. French troops began withdrawing. The agreement provided for special administration of the district of İskenderun.
The Great Offensive|The Turkish army launched an offensive around Afyonkarahisar, opening the war’s final phase on the Western Front. Turkish troops retook Afyonkarahisar on 27 August. The decisive battle followed at Dumlupınar on 30 August.
Battle of Dumlupınar|Turkish forces defeated the main Greek forces in western Anatolia near Dumlupınar. Türkiye commemorates this turning point in the Great Offensive as Victory Day.
The liberation of İzmir|Turkish troops entered İzmir, ending the occupation that had begun on 15 May 1919. A great fire in mid-September destroyed large parts of the city and left many people homeless.
Armistice of Mudanya|Talks in which İsmet Pasha represented Ankara ended in a ceasefire. The parties agreed to transfer Eastern Thrace without further fighting. Refet Pasha went to Istanbul to represent Ankara during the transfer.
Abolition of the sultanate|The Grand National Assembly abolished the sultanate, confirming that Ankara would represent the country at Lausanne. Mehmed VI left Istanbul on 17 November.
The Lausanne Conference opens|İsmet Pasha led the Turkish delegation, which included Rıza Nur and Hasan Saka. Delegates debated borders, foreign privileges, debts and the Straits. Talks broke off in February 1923 and resumed on 23 April.
Greek–Turkish population exchange|A convention signed at Lausanne mandated the exchange of Greek Orthodox people in Türkiye and Muslims in Greece. It exempted the Greeks of Istanbul and Muslims of Western Thrace as defined in the agreement. Hundreds of thousands of families had to leave their homes.
İzmir Economic Congress|Representatives of farmers, merchants, industrialists and workers met in İzmir. In his opening speech Mustafa Kemal Pasha argued that economic independence must sustain political independence. The congress ended on 4 March.
Treaty of Lausanne|İsmet Pasha’s delegation signed for Türkiye. The treaty secured international recognition of Turkish independence and abolished the foreign privileges known as capitulations. Some issues, including the border with Iraq, awaited further talks. The treaty took effect on 6 August 1924.
The Assembly ratifies Lausanne|The newly elected second Assembly ratified the Treaty of Lausanne. Ratification was a separate step from signing. Türkiye’s ratification set the timetable in motion for Allied withdrawal from Istanbul and the Straits.
The liberation of Istanbul|The last Allied troops left on 2 October. On 6 October Turkish forces under Şükrü Naili Pasha made a ceremonial entry into Istanbul. The city celebrates this date as its liberation day.
Ankara becomes the capital|The Assembly adopted a motion from İsmet Pasha and his colleagues. Ankara, home to the Representative Committee and the Assembly during the independence struggle, became the seat of government of the new state.
The Republic is proclaimed|The Assembly adopted the constitutional amendment drafted by Mustafa Kemal Pasha and İsmet Pasha, making Türkiye a republic. That evening the Assembly elected Mustafa Kemal Pasha as its first president. The following day İsmet Pasha formed the Republic’s first government.
`)

const chapterText = rows(`
Origins|A frontier principality is born|In the late thirteenth century Osman Gazi’s principality grew up around Söğüt, on the Byzantine frontier. The traditional founding year, 1299, is a symbolic date adopted later. With so few sources for the early years, historians differ on which events marked the turning point.|Victory at Bapheus (Koyunhisar) in 1302 enhanced Osman’s standing in the region. When his son Orhan took Bursa in 1326, the dynasty gained a lasting seat of government in a city energised by the silk trade.
The Conquest of Istanbul|A new capital on the Golden Horn|On 29 May 1453 Mehmed II’s army entered Constantinople, bringing the Byzantine Empire to an end. The Ottoman court moved from Edirne to Istanbul, where trade routes met across the Bosphorus.|Mehmed brought merchants and craftspeople from different regions to settle in the city. The market that grew around the covered trading hall, or bedesten, became the nucleus of today’s Grand Bazaar.
The Age of Süleyman|Forty-six years of Süleyman|When Süleyman I came to the throne in 1520, Ottoman rule already extended to Syria and Egypt thanks to his father Selim I’s campaigns. The capture of Belgrade and the victory at Mohács in 1526 shifted the balance of power in Central Europe.|The Süleymaniye complex became one of the most visible expressions of imperial power in Istanbul. The architect Sinan designed a mosque, madrasas, a hospital and a public kitchen where people could receive meals.
Siege of Vienna|From Vienna to Karlowitz|In September 1683 a relief army defeated the forces of Kara Mustafa Pasha of Merzifon, ending the second Ottoman siege of Vienna. The empire then entered a long war on several fronts.|The Treaty of Karlowitz in 1699 brought most of Hungary under Habsburg rule. Joint commissions set out the new borders. Mapmaking and diplomacy took on new importance along the frontier.
The Tanzimat|An edict read at Gülhane|On 3 November 1839 Mustafa Reşid Pasha read Sultan Abdülmecid’s edict at Gülhane. It promised to protect people’s lives, property and honour, and to establish rules for taxation and military service.|The Tanzimat reforms reshaped provincial government, courts and schools. The Reform Edict of 1856 gave particular attention to the rights of non-Muslim subjects. What legal equality would mean in everyday life remained a matter of debate.
The Last Sultan|The abolition of the sultanate|After the First World War, Istanbul was under occupation. On 23 April 1920 the Grand National Assembly opened in Ankara. As the War of Independence drew to a close, a question arose. Which government would represent the country at the peace talks?|On 1 November 1922 the Assembly abolished the sultanate. The last Ottoman sultan, Mehmed VI, left Istanbul on 17 November. The Republic of Türkiye was proclaimed on 29 October 1923. The caliphate, separated from the sultanate, was abolished on 3 March 1924.
`)

const artText = rows(`
İznik ceramics|In the sixteenth century İznik workshops used a white ceramic body rich in quartz. Artists painted tulips, carnations and curling leaves in cobalt blue, turquoise and raised coral red. Protected by a transparent glaze, these designs adorned walls and tableware alike. Istanbul’s Rüstem Pasha Mosque brings many of these patterns together.
Sinan’s domes|At the Selimiye Mosque in Edirne, Sinan rested the great dome on eight piers. Light filtering through the windows draws the interior together into a single space. Outside, four slender minarets frame the dome and make the mosque visible from afar.
Calligraphy and the tughra|The tughra, a sultan’s imperial monogram, appeared at the head of decrees and letters of appointment. It includes the names of the ruler and his father. Look for its three upright strokes and two loops sweeping to the left. The site header shows the tughra of Süleyman the Magnificent.
Cities in miniature|In his Beyân-ı Menâzil, Matrakçı Nasuh depicted places along the route of Süleyman’s campaign through Persia and Iraq. He drew cities from above but showed buildings from the front. On a single page we can trace the roads and see the distinctive features of each building.
Music and meşk|In the Ottoman musical tradition of meşk, teachers performed a piece one section at a time. Students learned by listening and repeating. In this way generations passed on the melody along with its accents, ornamentation and rhythmic cycle.
`)

window.englishCatalog = rows(`
Ceramic vase|İznik · 16th century|Follow the vase from its narrow neck to its broad body. As the tulips lengthen, the rosettes between them grow larger. Cobalt blue outlines set the coral red leaves against the white ground.
Ceramic plate|İznik · 16th century|Tilt the plate towards you. The border around the rim frames the flowers in the centre. İznik potters painted the designs, covered them with transparent glaze and fired the plates in a kiln.
Lidded jar|İznik · 17th century|Small flowers descend from the top of the lid and spread out over the body of the jar. As you turn it, notice how the curling stems join the beginning and end of the pattern.
Sultan’s turban|Court dress · 16th century|Layers of white muslin almost conceal the inner cap. The jewelled ornament at the front is a sorguç. At court ceremonies the shape of a headdress offered clues to the wearer’s rank.
Imperial decree|Imperial Council · 16th century|A firman was a written order from the sultan. The tughra at the top identified the ruler in whose name the document was issued. Here you see the monogram of Süleyman the Magnificent. The lines below represent the layout of the text.
Gold coin|Imperial Mint · Artistic interpretation|The right to mint coins was a sign of sovereignty. Turn the coin over to compare the two faces. A monogram identified the ruler on one side. Inscriptions on the other usually gave the mint and date. This interpretation bears the name Istanbul on the reverse.
Hanging lamp|Lighting · 16th century|The rings on the body allow the lamp to hang from chains. Before electricity, glass lamps with oil and a wick lit the interiors of mosques. Watch how the metal frame divides the light.
İznik jug|İznik · 16th century|The handle joins the narrow neck to the broad body of the jug. Its curve supports the hand while pouring and balances the lip opposite. Notice how the blue borders continue at both ends of the handle.
Palace clock|Clockmaking · 19th century|Ottoman palaces housed clocks by local makers as well as imports from Europe. The pendulum below the dial swings at regular intervals. In a mechanical clock this motion regulates the speed of the gears.
Sultan’s ring|Jewellery · 17th century|Jewellers at the Ottoman court set precious stones in gold. Turn the ring sideways to see the raised setting of the large green stone and the circle of smaller stones around it.
Süleymaniye Mosque|Istanbul · 1550–1557|Süleyman the Magnificent commissioned Sinan to build this mosque on a hill overlooking the Golden Horn. Two half-domes support the main dome. The four minarets at the corners of the courtyard have ten balconies between them.
Topkapı Palace|Istanbul · 15th–19th centuries|The palace grew over centuries, beginning in the reign of Mehmed the Conqueror. Here you look between the two towers of the Gate of Salutation into the second courtyard. The kitchen chimneys rise on one side and the Tower of Justice stands opposite.
Ottoman galley|Mediterranean · 16th century|Rows of oars extend from either side of the long, slender hull. Galleys also used triangular sails when the wind allowed. Look down from above to compare the narrow deck with the rows of oars.
`)

const months = {Ocak:'January', Şubat:'February', Mart:'March', Nisan:'April', Mayıs:'May', Haziran:'June', Temmuz:'July', Ağustos:'August', Eylül:'September', Ekim:'October', Kasım:'November', Aralık:'December'}
const dateInEnglish = value => value.replace('yaklaşık ', 'c. ').replace(' ve ', ' and ').replace('’lar', 's').replace(/[A-Za-zÇĞİÖŞÜçğıöşü]+/g, word => months[word] || word)

window.applyEnglish = function applyEnglish() {
  dynasty.forEach((king, index) => {
    const [[name, intro], ...items] = rulers[index]
    Object.assign(king, {name, intro, years: dateInEnglish(king.years)})
    king.items.forEach((item, i) => item.splice(1, 3, dateInEnglish(item[1]), ...items[i]))
  })
  people.forEach((profile, i) => profile.splice(2, 3, ...profiles[i]))
  struggle.forEach((event, i) => {
    event[1] = independence[i][0]
    event[3] = independence[i][1]
  })
  chapters.forEach((chapter, i) => chapter.splice(1, 4, ...chapterText[i]))
  arts.forEach((topic, i) => {
    topic[0] = artText[i][0]
    topic[2] = artText[i][1]
  })
}
})()
