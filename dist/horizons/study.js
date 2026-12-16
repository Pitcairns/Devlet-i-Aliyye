const historyCourses=[
 [[3,'Orhan Bey’e kalıcı bir yönetim merkezi kazandıran gelişme hangisidir?','What provided Orhan with a lasting seat of government?'],[6,'Rumeli’ye geçişte hangi yerleşim önemliydi?','What was an important foothold in Rumelia?'],[13,'Yıldırım Bayezid’in oğulları arasındaki taht mücadelesi hangi gelişmeyi izledi?','Which event triggered the succession struggle among Bayezid I’s sons?'],[4,'Orhan Bey’in eğitim faaliyetleriyle öne çıkan olay hangisidir?','Which development illustrates Orhan’s support for education?']],
 [[22,'Bizans İmparatorluğu’nun sonunu getiren olay hangisidir?','What brought the Byzantine Empire to an end?'],[28,'İber Yarımadası’ndan 1492’de çıkarılan Yahudiler hangi olayla ilişkilidir?','Which event is associated with the expulsion of Jews from Spain in 1492?'],[32,'Memlük saltanatı hangi gelişmeyle sona erdi?','What ended the Mamluk sultanate?'],[37,'Sinan’ın Haliç’e bakan külliyesinin tamamlanmasını hangi kayıt anlatır?','Which entry describes the completion of Sinan’s complex overlooking the Golden Horn?']],
 [[43,'Takiyüddin’in astronomi çalışmalarıyla hangi kurum ilişkilidir?','Which institution was associated with Taqi al-Din’s astronomy?'],[52,'I. Ahmed’in ölümünden sonra veraset geleneğindeki değişim nasıl görüldü?','How did succession change after Ahmed I died?'],[61,'1639’da Osmanlı ve Safevîler arasında hangi antlaşma imzalandı?','Which treaty was signed with the Safavids in 1639?'],[62,'Esnafın mal ve hizmet fiyatlarını inceleyen bir araştırmacı öncelikle hangi kaynağa bakar?','Which record documents the regulated prices of goods and services?']],
 [[78,'Macaristan’ın büyük kısmının Habsburglara geçtiği barış hangisidir?','Which peace transferred most of Hungary to the Habsburgs?'],[83,'1727’de Türkçe eserlerin basılması için izin alan girişim hangisidir?','Which enterprise received permission to print Turkish books in 1727?'],[84,'Lâle Devri’nin sonunu hangi gelişme getirdi?','What brought the Tulip Era to an end?'],[95,'Kırım Hanlığı hangi antlaşmayla siyaseten bağımsız hâle geldi?','Which treaty made the Crimean Khanate politically independent?']],
 [[100,'III. Selim döneminde sürekli diplomatik temsilin Avrupa’daki ilk örneği hangisidir?','Which entry marks Selim III’s first permanent European embassy?'],[106,'Taşra ayanlarıyla merkezî yönetim arasındaki uzlaşma hangi belgeye yansıdı?','Which document records an agreement between the centre and provincial notables?'],[111,'Gülhane’de okunan, can ve mal güvenliğini vurgulayan metin hangisidir?','Which proclamation at Gülhane stressed security of life and property?'],[114,'1856’da gayrimüslim tebaanın haklarını ayrıntılandıran düzenleme hangisidir?','Which edict detailed non-Muslim subjects’ rights in 1856?']],
 [[125,'Osmanlı Devleti’nin ilk yazılı anayasası hangisidir?','Which was the first Ottoman written constitution?'],[127,'Alacaklıların bazı devlet gelirlerini topladığı kurum hangisidir?','Which institution collected certain revenues on behalf of creditors?'],[129,'Şam ile Medine’yi birbirine bağlayan proje hangisidir?','Which project connected Damascus to Medina?'],[130,'1908’de parlamentonun yeniden toplanmasına giden süreç hangisidir?','Which development led to the return of parliament in 1908?']],
 [[143,'Milletin bağımsızlığını yine milletin azim ve kararının kurtaracağı hangi metinde duyuruldu?','Which circular stated that national resolve would secure independence?'],[145,'Müdafaa-i Hukuk örgütlerinin tek çatı altında birleştiği toplantı hangisidir?','At which gathering were the defence of rights societies united?'],[151,'23 Nisan 1920’de Ankara’da hangi gelişme yaşandı?','What happened in Ankara on 23 April 1920?'],[175,'24 Temmuz 1923’te imzalanan barış metni hangisidir?','Which settlement was signed on 24 July 1923?']],
 [[182,'Eğitim kurumlarının tek bir bakanlığa bağlanmasını sağlayan değişiklik hangisidir?','What brought schools under a single ministry?'],[190,'1926’da aile ve miras hukukunu yeniden düzenleyen kanun hangisidir?','Which law reformed family and inheritance law in 1926?'],[205,'1934’te kadınlara milletvekili seçme ve seçilme hakkını tanıyan gelişme hangisidir?','Which 1934 change allowed women to vote and stand in parliamentary elections?'],[208,'Türkiye’nin Boğazlar üzerindeki yetkilerini 1936’da yeniden düzenleyen metin hangisidir?','Which convention revised Türkiye’s authority over the Straits in 1936?']]
]
function academy(h){
 const tracks=[tr('Lise','High school'),'TYT','AYT','KPSS'],t=EN?2:1,storage='divan-study-1'
 let course=0,modeIndex=0,miss=[],queue=[],attempt=[],wrong=[]
 try{const p=JSON.parse(localStorage.getItem(storage));if(p){modeIndex=p.mode||0;miss=p.miss||[]}}catch{}
 const shuffle=arr=>{const a=[...arr];for(let j=a.length-1;j>0;j--){const i=Math.floor(Math.random()*(j+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 const save=()=>{try{localStorage.setItem(storage,JSON.stringify({miss,mode:modeIndex}))}catch{}}
 function lobby(){
 const pool=[[0,1,2,3,4,5,6,7],[0,1,4,5,6,7],[0,1,2,3,4,5,6,7],[4,5,6,7]][modeIndex]
 if(!pool.includes(course))course=pool[0]
 h.innerHTML=`<div class="trail-tabs">${tracks.map((s,i)=>`<button data-track="${i}" aria-pressed="${modeIndex===i}">${s}</button>`).join('')}</div>
 <div class="inquiry study"><div class="debate-list">${pool.map(i=>`<button data-period="${i}" aria-pressed="${i===course}"><small>${periods[i][0]}</small>${periods[i][2]}</button>`).join('')}</div>
 <article><div class="kicker">${tracks[modeIndex]} · ${periods[course][0]} – ${periods[course][1]}</div><h3>${periods[course][2]}</h3>
 <p>${historyCourses[course].slice(0,2).map(([id])=>events[id].text).join(' ')}</p>
 <div class="shelf"><button class="gold" id="lesson">${tr('Konu testi','Topic quiz')} · 4</button><button id="trial">${tr('Deneme','Practice')} · ${[8,10,12,10][modeIndex]} →</button></div>
 <small>${tr('Özgün çalışma sorularıdır. Resmî sınav kapsamının bir bölümünü ele alır.','Original practice material covering selected topics from the Turkish curriculum.')}</small>
 <h4>${tr('Çalışma planın','Your study plan')}</h4>
 ${(miss.length?miss.slice(0,4):historyCourses[course].slice(0,3).map(x=>x[0])).map((id,j)=>row('event'+id,events[id].name,tr((j+1)+'. gün','Day '+(j+1)))).join('')}
 ${miss.length?`<button id="review">${tr('Yanlışları tekrar et','Review missed questions')} · ${miss.length}</button>`:''}</article></div>`
 function start(q){queue=q;wrong=[];attempt=[];ask()}
 h.querySelectorAll('[data-track]').forEach((b,j)=>b.onclick=()=>{modeIndex=j;save();lobby()})
 h.querySelectorAll('[data-period]').forEach(b=>b.onclick=()=>{course=+b.dataset.period;lobby()})
 $('#lesson').onclick=()=>start(shuffle(historyCourses[course]))
 $('#trial').onclick=()=>start(shuffle(pool.flatMap(i=>historyCourses[i])).slice(0,[8,10,12,10][modeIndex]))
 if($('#review'))$('#review').onclick=()=>start(historyCourses.flat().filter(x=>miss.includes(x[0])))
 h.scrollTop=0
 }
 function ask(){
 const ix=attempt.length,q=queue[ix]
 if(!q){
 const correct=ix-wrong.length
 h.innerHTML=`<div class="game"><div class="kicker">${tracks[modeIndex]}</div><h3>${correct} / ${ix} · %${Math.round(correct/ix*100)}</h3><button class="gold" id="desk">${tr('Planıma dön','Study plan')}</button>
 <h4>${wrong.length?tr('Tekrar önerileri','Suggested review'):tr('Tüm cevapların doğru.','All answers correct.')}</h4>
 ${wrong.map(([id,n])=>`<details><summary>${events[id].name}</summary><p>${tr('Seçimin','You chose')} · ${events[n].name}</p><p>${events[id].text}</p>${row('event'+id,events[id].date,'→')}</details>`).join('')}</div>`
 $('#desk').onclick=lobby;h.scrollTop=0;return
 }
 const id=q[0],choices=shuffle([id,...shuffle(events.filter(e=>e.period===events[id].period&&e.id!==id&&e.name!==events[id].name)).slice(0,modeIndex?4:3).map(e=>e.id)])
 h.innerHTML=`<div class="game"><div class="quiz-line"><button id="desk">‹ ${tr('Dersler','Lessons')}</button>${tracks[modeIndex]} · ${ix+1} / ${queue.length}</div><h3>${q[t]}</h3>
 <div class="answers">${choices.map((n,j)=>`<button data-choice="${n}">${String.fromCharCode(65+j)}　${events[n].name}</button>`).join('')}</div><div id="feedback" aria-live="polite"></div></div>`
 $('#desk').onclick=lobby
 const buttons=h.querySelectorAll('[data-choice]')
 buttons.forEach(b=>b.onclick=()=>{
 const n=+b.dataset.choice,ok=n===id
 attempt.push(n);miss=miss.filter(x=>x!==id);if(!ok){wrong.push([id,n]);miss.unshift(id);b.classList.add('wrong')}
 save();buttons.forEach(a=>{a.disabled=true;a.classList.toggle('right',+a.dataset.choice===id)})
 $('#feedback').innerHTML=`<strong>${ok?tr('Doğru','Correct'):tr('Doğru cevap','Answer')} · ${events[id].name}</strong><p>${events[id].date} · ${events[id].text}</p>
 ${ok?'':`<p>${tr('Seçtiğiniz olay','Your choice')} · ${events[n].date} · ${events[n].text}</p>`}<button class="gold" id="advance">${ix===queue.length-1?tr('Sonuç','Results'):tr('Devam et','Continue')} →</button>`
 $('#advance').onclick=ask;$('#advance').focus()
 })
 h.scrollTop=0
 }
 lobby()
}
