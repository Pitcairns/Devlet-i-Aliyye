;(()=>{
// Each line pairs one letter with a word containing it.
const rows=`ا elif a/â اسم isim ad|name
ب be b باب bâb kapı|gate
پ pe p پادشاه padişah hükümdar|sovereign
ت te t تاریخ tarih geçmişin incelenmesi|history
ث se s ثروت servet varlık|wealth
ج cim c جامع cami ibadet yeri|mosque
چ çim ç چنار çınar büyük bir ağaç|plane tree
ح ha h حیات hayat yaşam|life
خ hı h خبر haber bilgi|news
د dal d دولت devlet siyasi teşkilat|state
ذ zel z ذکر zikir anma|remembrance
ر re r رسم resim tasvir|image
ز ze z زمان zaman vakit|time
ژ je j مژده müjde sevindirici haber|good news
س sin s سراى saray hükümdarın konutu|palace
ش şın ş شهر şehir kent|city
ص sad s صباح sabah günün ilk saatleri|morning
ض dad d/z عرض arz sunma|presentation
ط tı t/d طلب talep istek|request
ظ zı z ظفر zafer yengi|victory
ع ayın ‘ علم ilim bilgi|knowledge
غ gayın g/ğ غرب garp batı|west
ف fe f فرمان ferman hükümdarın emri|imperial decree
ق kaf k قلم kalem yazı aracı|pen
ك kef k كتاب kitap yazılı eser|book
گ gef g گل gül kokulu bir çiçek|rose
ڭ sağır-kef ñ دڭز deniz geniş tuzlu su kütlesi|sea
ل lam l لسان lisan dil|language
م mim m مكتب mektep okul|school
ن nun n نور nur ışık|light
و vav v/o/u وطن vatan yurt|homeland
ه he h/e هلال hilâl ayın yay biçimi|crescent
ى ye y/i/ı يول yol geçilen güzergâh|road
- - - برات berat atama veya ayrıcalık belgesi|imperial patent
- - - خط hat güzel yazı sanatı|calligraphy
- - - نصیحت nasihat öğüt|advice
- - - تخت taht hükümdar koltuğu|throne
- - - خان han hükümdar unvanı|ruler’s title
- - - ديوان divan kurul, meclis|council
- - - دفتر defter kayıt kitabı|register
- - - مجلس meclis toplantı, kurul|assembly
- - - قانون kanun yasa|law
- - - اساسى esasî temel|fundamental
- - - پايتخت payitaht başkent|capital
- - - استقلال istiklâl bağımsızlık|independence
- - - حاكميت hâkimiyet egemenlik|sovereignty
- - - ملت millet ulus|nation
- - - حريت hürriyet özgürlük|liberty
- - - قاشق kaşık yemek gereci|spoon
- - - وقف vakıf kamu yararına ayrılan mal|endowment
- - - آى ay Dünya’nın uydusu|moon
- - - عدل adl adalet|justice
- - - قاپو kapu kapı|door
- - - نامه nâme mektup|letter
- - - باغ bağ bahçe|garden
- - - اوردو ordu askerî kuvvet|army
- - - آب âb su|water`.split('\n').map(s=>s.match(/^(\S+) (\S+) (\S+) (\S+) (\S+) (.+)\|(.+)$/).slice(1))
window.ottomanLexicon=rows.map(r=>r.slice(3))
const alphabet=rows.filter(v=>v[0]!='-')
const known={ahmet:'احمد',ahmed:'احمد',mehmet:'محمد',mehmed:'محمد',muhammed:'محمد',mustafa:'مصطفى',kemal:'كمال',osman:'عثمان',ali:'على',ayşe:'عائشه',fatma:'فاطمه',fatih:'فاتح',zeynep:'زينب',selim:'سليم',süleyman:'سليمان',murat:'مراد',hasan:'حسن',hüseyin:'حسين',mahmud:'محمود',mahmut:'محمود',orhan:'اورخان',meryem:'مريم',elif:'الف',leyla:'ليلى',yusuf:'يوسف',emre:'امره',esra:'اسرا',deniz:'دڭز',sinan:'سنان',ibrahim:'ابراهيم',halil:'خليل',hatice:'خديجه'}
const glyphs=Object.fromEntries([...'abcçdefgğhıijklmnoöprsştuüvyz'].map((c,i)=>[c,[...'ابجچدهفگغهییژكلمنووپرسشتووویز'][i]]))
const fold=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i')
const ott=(s,cl='')=>`<bdi class="ot-type ${cl}" lang="ota" dir="rtl">${s}</bdi>`
const readings=[
 ['kanun4','پايتختى استانبول شهريدر','Payitahtı İstanbul şehridir.','پايتخت','payitaht','başkent','capital'],
 ['mars','استقلال مارشى','İstiklâl Marşı','استقلال','istiklâl','bağımsızlık','independence'],
 ['hakimiyet','حاكميت مليه','Hâkimiyet-i Milliye','حاكميت','hâkimiyet','egemenlik','sovereignty']
]
window.mountScript=(host,en=false,still=false)=>{
 const tr=(a,b)=>en?b:a
 const tabs=en?['Alphabet','Writing','Dictionary','Reading','Names','Quiz']:['Alfabe','Yazı','Sözlük','Okuma','İsimler','Sınav']
 const root=document.createElement('div')
 root.className='ot'+(still?' ot-still':'')
 host.replaceChildren(root)
 let tab=0,letter=1,word=1,trace='',guide=true,page=0,strokes=[],name='Mustafa Kemal',q=0,score=0,turn=[],answered=false,filter=''
 const find=s=>root.querySelector(s)
 const btn=(act,txt,cls='',attrs='')=>`<button type="button" class="${cls}" data-ot="${act}" ${attrs}>${txt}</button>`
 const active=b=>'aria-pressed="'+b+'"'
 const hint=t=>`<p class="ot-note">${t}</p>`
 const title=t=>`<h3>${t}</h3>`
 const write=i=>btn('trace:'+i,tr('Yazmayı dene','Try writing')+' ↗','ot-main')
 const nav=(index,len,key,label)=>`<div class="ot-row">${btn(key+':'+((index+len-1)%len),'←','','aria-label="'+tr('Önceki','Previous')+'"')}<span>${label}</span>${btn(key+':'+((index+1)%len),'→','','aria-label="'+tr('Sonraki','Next')+'"')}</div>`
 root.innerHTML=`<div class="ot-nav">${tabs.map((s,i)=>btn('tab:'+i,s)).join('')}</div><div class="ot-view"></div>`
 const view=find('.ot-view')
 function letters(){
  const [ch,n,s,w,r,meaning,eng]=rows[letter]
  const end='ادذرزژو'.includes(ch)
  const forms=[ch,end?'–':ch+'ـ',end?'–':'ـ'+ch+'ـ','ـ'+ch]
  const labels=en?['Isolated','Initial','Medial','Final']:['Tek','Başta','Ortada','Sonda']
  view.innerHTML=`<div class="ot-pair"><div><div class="ot-sheet">${ott(ch)}<span>${n.replace('-',' ')} · ${s}</span></div>
  <div class="ot-forms">${forms.map((x,i)=>`<div>${ott(x)}<small>${labels[i]}</small></div>`).join('')}</div>
  ${hint(end?tr('Soldaki harfe bağlanmaz. Başta tek, ortada son biçimi kullanılır.','Does not join to the left. Use the isolated form first and the final form in the middle after a connecting letter.'):tr('İki yandan bağlanabilir. Çizgiler bağlantı yerini gösterir.','Can join on both sides. The horizontal strokes mark the joins.'))}
  <div class="ot-row">${btn('dict:'+letter,ott(w)+' '+r+' ↗')}${write(-1)}</div></div>
  <div>${hint(tr('Sağdan sola oku. Bir harf seç, yazılışını ve örnek kelimeyi incele.','Read right to left. Choose a letter to see its forms and an example word.'))}
  <div class="ot-grid" dir="rtl">${alphabet.map(([c,a],i)=>btn('letter:'+i,ott(c)+'<small dir="ltr">'+a.replace('-',' ')+'</small>','',active(i===letter))).join('')}</div>
  ${hint(tr('Sesler yaklaşık değerlerdir. Kısa ünlüler çoğu zaman yazılmaz. Kef, gef ve sağır kef bazı metinlerde aynı işaretle gösterilir.','Sounds are approximate. Short vowels are often omitted. Kef, gef and nasal kef can share the same sign in some texts.'))}</div></div>`
 }
 function writing(){
   if(!trace)trace=rows[letter][0]
   view.innerHTML=`<div class="ot-practice"><div class="ot-row"><select aria-label="${tr('Örnek seç','Choose a model')}">${[alphabet,rows].map((a,j)=>`<optgroup label="${tabs[j*2]}">${a.map(v=>`<option value="${v[j*3]}" ${trace===v[j*3]?'selected':''}>${v[j*3]} · ${v[j*3+1]}</option>`).join('')}</optgroup>`).join('')}</select>${btn('guide',tr('Kılavuz','Guide'),'',active(guide))}</div>
   <div class="ot-pad">${ott(trace)}<canvas aria-label="${tr('Yazı alanı','Writing surface')}" width="1750" height="750"></canvas></div>
   <div class="ot-row">${btn('undo','↶ '+tr('Geri al','Undo'))}${btn('reset',tr('Temizle','Clear'))}${btn('next',tr('Sonraki','Next')+' →','ot-main')}</div>
   ${hint(tr('Parmağın veya farenle harfin üzerinden geç. Kılavuzu gizleyip yeniden yaz, sonra açıp karşılaştır.','Trace the example with your finger or mouse. Hide the guide, try again, then turn it back on to compare.'))}</div>`
   const pad=find('canvas'),ctx=pad.getContext('2d')
   const pos=e=>{let b=pad.getBoundingClientRect();return [(e.clientX-b.left)*pad.width/b.width,(e.clientY-b.top)*pad.height/b.height]}
   let pointer=null
   function paint(){
     ctx.clearRect(0,0,pad.width,pad.height)
     ctx.lineWidth=12;ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle='#22211b'
     for(const points of strokes){ctx.beginPath();ctx.moveTo(points[0][0]-.01,points[0][1]);for(const pt of points)ctx.lineTo(...pt);ctx.stroke()}
   }
   pad.onpointerdown=e=>{if(pointer!==null||e.button!==0)return;pointer=e.pointerId;pad.setPointerCapture(pointer);strokes.push([pos(e)]);paint()}
   pad.onpointermove=e=>{if(pointer===e.pointerId&&strokes.length){strokes.at(-1).push(pos(e));paint()}}
   pad.onlostpointercapture=pad.onpointercancel=pad.onpointerup=e=>{if(pointer===e.pointerId)pointer=null}
   find('select').onchange=e=>sample(e.target.value)
   find('.ot-pad bdi').hidden=!guide
   paint()
 }
 function sample(s){trace=s;strokes=[];show(1)}
 function dictionary(){
   view.innerHTML=`<input type="search" dir="auto" aria-label="${tabs[2]}" placeholder="${tr('Kelime veya anlam ara','Search words or meanings')}"><div class="ot-results"></div>`
   const field=find('input')
   field.value=filter
   field.oninput=()=>{filter=field.value;results()}
   results()
 }
 function results(){
   const list=rows.map((r,i)=>i).filter(i=>fold(rows[i].slice(3).join(' ')).includes(fold(filter.trim())))
   find('.ot-results').innerHTML=list.length?`<div class="ot-list">${list.map(i=>btn('word:'+i,ott(rows[i][3])+'<span>'+rows[i][4]+'</span><small>'+rows[i][en?6:5]+'</small>','','aria-expanded="'+(word===i)+'"')+(word===i?`<div class="ot-break">${ott([...rows[i][3]].join('  '))}${write(i)}</div>`:'')).join('')}</div>`:hint(tr('Eşleşme bulunamadı.','No matches found.'))
 }
 function read(){
   const [key,script,latin,part,term,m,e]=readings[page]
   const doc=(typeof documentsData==='undefined'?[]:documentsData).find(d=>d.img.endsWith('/'+key+'.webp'))
   if(!doc){view.innerHTML=hint(tr('Belgeye erişilemiyor.','Record unavailable.'));return}
   view.innerHTML=`<div class="ot-pair"><div>${nav(page,readings.length,'page',doc.year+' · '+(page+1)+' / 3')}${title(en?doc.enTitle:doc.title)}
   ${hint(tr('Belgede aşağıdaki ifadeyi bul. Ardından okunuşunu kontrol et.','Find this phrase on the page, then check your reading.'))}
   ${ott(script,'ot-quote')}
   <details><summary>${tr('Okunuşu göster','Reveal reading')}</summary><p>${latin}</p><p>${ott(part)} · ${term} — ${tr(m,e)}</p>${write(rows.findIndex(r=>r[4]===term))}</details>
   ${hint(en?doc.enInfo:doc.info)}<a target="_blank" rel="noopener" href="${doc.source}">${tr('Belge kaynağı','Document source')} ↗</a></div>
   <div><div class="ot-fac">${btn('zoom',`<img alt="${en?doc.enTitle:doc.title}" src="${doc.img}">`,'','aria-label="'+tr('Yakınlaştır veya uzaklaştır','Zoom in or out')+'"')}</div>${hint(tr('Büyütmek için belgeye dokun.','Tap the document to enlarge.'))}</div></div>`
 }
 function names(){
  view.innerHTML=`<div class="ot-practice">${title(tr('Adın nasıl yazılır?','How would you write your name?'))}
  <input type="text" maxlength="32" autocomplete="off" spellcheck="false" aria-label="${tr('Adın','Your name')}">
  <div class="ot-row">${['Ayşe','Osman','Mehmet','Zeynep'].map(s=>btn('name:'+s,s)).join('')}</div>
  <div class="ot-sheet ot-name" aria-live="polite">${ott('')}<span></span></div>
  ${hint(tr('Yaklaşık aktarım. Bilinen adlarda geleneksel yazım, diğerlerinde harf eşleştirmesi kullanılır. Birden çok karşılık mümkündür. Örneğin “s” sesi س، ص veya ث ile yazılabilir.','Approximation only. Familiar names use conventional spellings. Others are mapped letter by letter. More than one spelling may be possible. For example, “s” can be written س, ص or ث.'))}</div>`
  const field=find('input')
  field.value=name
  field.oninput=()=>{
    name=field.value
    const s=name.toLocaleLowerCase('tr').replace(/â/g,'a').replace(/î/g,'i').replace(/û/g,'u').trim()
    const ok=s&&/^[a-zçğıöşü -]+$/.test(s)&&!/[qwx]/.test(s)&&/[a-zçğıöşü]/.test(s)
    let guess=false
    const text=ok?s.split(/[ -]+/).filter(Boolean).map(v=>{
     if(Object.hasOwn(known,v))return known[v]
     guess=true
     return [...v].map((c,i)=>!i&&'aeıioöuü'.includes(c)?'ا'+('ae'.includes(c)?'':glyphs[c]):glyphs[c]).join('')
    }).join(' '):'—'
    find('.ot-name bdi').textContent=text
    find('.ot-name span').textContent=!ok?tr('Türk alfabesiyle bir ad yaz.','Use letters from the Turkish alphabet.'):guess?tr('Yaklaşık yazım','Approximate spelling'):tr('Geleneksel yazım örneği','One conventional spelling')
  }
  field.oninput()
 }
 const shuffled=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 function start(){
  score=q=0;answered=false
  turn=[alphabet,rows].flatMap((data,k)=>shuffled(data).slice(0,4).map(r=>[r,k,shuffled([r,...shuffled(data.filter(x=>x!==r)).slice(0,3)])]))
 }
 function quiz(){
  if(!turn.length)start()
  if(q===turn.length){view.innerHTML=`<div class="ot-practice">${title(tr('Doğru cevap','Correct answers')+' · '+score+' / '+turn.length)}${btn('restart',tr('Yeniden dene','Try again'),'ot-main')}</div>`;return}
  const [r,k,opts]=turn[q],key=3*k
  view.innerHTML=`<div class="ot-practice">${hint((q+1)+' / 8 · '+tr('Doğru','Correct')+' '+score)}
  ${title(k?tr('Kelimeyi oku','Read the word'):tr('Harfin adını bul','Name this letter'))}
  <div class="ot-sheet">${ott(r[key])}</div>
  <div class="ot-options">${opts.map((a,i)=>btn('pick:'+i,a[key+1].replace('-',' '),answered&&a===r?'ot-main':'',answered?'disabled':'')).join('')}</div>
  <div role="status">${answered?`<div class="ot-row"><span>${answered===r?tr('Doğru','Correct'):tr('Doğru cevap','Answer')+' · '+r[key+1]} — ${k?r[en?6:5]:r[4]}</span>${btn('continue',q===7?tr('Sonuç','Result'):tr('Devam','Next')+' →')}</div>`:''}</div></div>`
 }
 function show(t){
  tab=t
  root.querySelectorAll('.ot-nav button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===tab)))
  ;[letters,writing,dictionary,read,names,quiz][tab]()
  host.scrollTop=0
 }
 root.onclick=e=>{
  const b=e.target.closest('button[data-ot]')
  if(!b)return
  const [action,arg]=b.dataset.ot.split(':'),i=Number(arg)
  switch(action){
   case 'tab':show(i);return
   case 'letter':letter=i;letters();break
   case 'dict':filter=rows[i][4];word=i;show(2);return
   case 'trace':sample(i<0?rows[letter][0]:rows[i][3]);return
   case 'guide':guide=!guide;writing();break
   case 'undo':strokes.pop();writing();break
   case 'reset':strokes=[];writing();break
   case 'next':{const k=trace.length===1?0:3,a=k?rows:alphabet;sample(a[(a.findIndex(v=>v[k]===trace)+1)%a.length][k]);return}
   case 'word':word=word===i?-1:i;results();break
   case 'page':page=i;read();break
   case 'zoom':b.classList.toggle('ot-zoom');return
   case 'name':find('input').value=arg;find('input').oninput();return
   case 'pick':if(answered)return;answered=turn[q][2][i];if(answered===turn[q][0])score++;quiz();find('[data-ot="continue"]').focus({preventScroll:true});return
   case 'continue':q++;answered=false;quiz();break
   case 'restart':start();quiz();break
  }
  find('[data-ot="'+b.dataset.ot+'"]')?.focus({preventScroll:true})
 }
 show(0)
 return ()=>{root.onclick=null;root.remove()}
}
})()
