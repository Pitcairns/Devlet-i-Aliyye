const marches=(()=>{
 const playlist="PLC89F73DDCA870302"
 const tracks=[
  ["VgZ9vXtUxiY", "Giriş ve Selâmlama"],
  ["bweHQIWqC_A", "Çağrı"],
  ["QfWYQ4q5hFQ", "26 Ağustos Marşı"],
  ["YbD1uvFvilg", "Abdülhamîd Hân"],
  ["DzFqxbeHZdk", "Artar Cihâdla Şânımız"],
  ["bkhE1DKyBXY", "Barbaros Marşı"],
  ["ZXZMIC-Z-XA", "Ceddin Deden"],
  ["sr2kQQzQ514", "Devlet Marşı"],
  ["L-SCScXbyQ8", "Eski Malazgirt Marşı"],
  ["xodr5o2Shck", "Eski Ordu Marşı"],
  ["3LCu6-BsR7w", "Gâfil Ne Bilir"],
  ["RAvm2pIC-Ig", "Genç Osman"],
  ["C19djXTlCqI", "Mert Dayanır Nâmert Kaçar"],
  ["rLOZWgyJVwQ", "Mehter Vuruyor"],
  ["wC7GeXNUGUA", "Ordunun Duası"],
  ["JJ01mUvSm04", "Plevne Marşı"],
  ["TKzhFO-JEBc", "Sancak Marşı"],
  ["88isF2Yyu4k", "Şehzade Süleyman Marşı"],
  ["3ipanLnYx0E", "Sivastopol Marşı"],
  ["meZlaYP-sQw", "Tarihi Çevir"],
  ["7RnHUghVdP0", "Türk Kavminin Marşı"],
  ["cUkxVOFRoNI", "Türkler Geliyor"],
  ["FuqwJmPc_8I", "Yelkenler Biçilecek"],
  ["SVMdm5DyguA", "Yeni Malazgirt Marşı"],
  ["w-xLlwPRH70", "Yürekler Kabarık"],
  ["9gVFnuw635g", "Akıncılar Marşı"],
  ["rxXPDruy1jY", "Buna Er Meydanı Derler"],
  ["0g1JpCcbstM", "Çanakkale İçinde"],
  ["JFRZzQDZW0Y", "Çanakkale Marşı"],
  ["U81rd7MNcNU", "Çırpınırdı Karadeniz"],
  ["ylkgsPWqq9o", "Estergon Kal'ası"],
  ["lGbYmKCHKXM", "Ey Gâzîler"],
  ["AyrZy9ktoeY", "İhtiyatlar silâh çatmış"],
  ["fWizrT5wilg", "Kırım'dan Gelirim"],
  ["wtfQoFRlUM0", "Yine de Şahlanıyor"],
  ["O9EGuwLOqBk", "Osmanlıyız biz"],
  ["GTNz2d-NG1Y", "Neşîde-i Zafer Marşı"],
  ["PpocqzKDwho", "Sadây-ı Vatân Marşı"],
  ["Nqv_i1DmPfE", "Gülbâng"],
  ["HOgJHDcpG2Q", "Güzel Âşık"],
  ["dvCzGn71708", "Evliyâlar Şehri İstânbul"],
  ["MvIlWhDi14o", "Elçi Peşrevî"],
  ["LohC7DXeC0Y", "Hicâz Humâyûn Peşrevî"],
  ["oV_E3heEN1E", "İstikâmet Konstantiniyye (Hücûm Marşı)"],
  ["hyZFB2CS38U", "Hücûm Marşı"],
  ["KCAmA585U8U", "Rast Peşrevî"],
  ["mWVpFMBqaak", "Segâh Peşrevî"],
  ["mtg85mM-DoM", "Rûmeli'yi Titretiyor"],
  ["GaaF7mkWNiE", "Ordumuz Etti Yemîn"],
  ["PvGvqeN8J9c", "Tüfek İcâd Oldu Mertlik Bozuldu"],
  ["GTuyosGLyUY", "Dik Dur Eğilme"],
  ["lAofY4AxbRU", "Bu Bayrak"],
  ["9gjpd5hWKPU", "The History of the Mehter"]
 ]
 function url(en,id,autoplay){
  return `https://www.youtube-nocookie.com/embed/${id||'videoseries'}?list=${playlist}&playsinline=1&rel=0&hl=${en?'en':'tr'}${autoplay?'&autoplay=1':''}`
 }
 return {tracks,playlist,url}
})()

function musicPage(h,en){
 const {tracks,playlist}=marches
 const restoreAmbience=playing
 if(restoreAmbience)toggleAmbience()
 const heading=tr('Mehter Marşları','Mehter Marches')
 const search=tr('Parça ara','Search tracks')
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i')
 h.innerHTML=`
 <div class="music-deck">
  <div class="music-cover">
   <small>Üstâd Kemânkeş · YouTube</small>
   <h3>${heading}</h3>
  </div>
  <iframe title="${heading} · YouTube" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen; web-share" allowfullscreen></iframe>
  <button class="to-makam" data-go="makam">${tr('Saray musikisi','Court music')} ↗</button> <a href="https://www.youtube.com/playlist?list=${playlist}" target="_blank" rel="noopener">${tr('YouTube’da aç','Open on YouTube')} ↗</a>
 </div>
 <div class="music-library">
  <div class="music-search"><input type="search" aria-label="${search}" placeholder="${search}"><output></output></div>
  <div class="music-tracks" role="group" aria-label="${tr('Parçalar','Tracks')}">
   ${tracks.map(([,title],i)=>`<button data-track-index="${i}"><span>${String(i+1).padStart(2,'0')}</span>${safeText(title)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8Z"/></svg></button>`).join('')}
   <p hidden>${tr('Bu adla bir parça bulunamadı.','No tracks found.')}</p>
  </div>
 </div>`
 const player=h.querySelector('iframe'), input=h.querySelector('input'), list=h.querySelector('.music-tracks')
 const buttons=[...list.querySelectorAll('button')]
 function select(index){
  const id=tracks[index]?.[0]
  player.src=marches.url(en,id,id!==undefined)
  buttons.forEach((b,i)=>b.classList.toggle('chosen',i===index))
 }
 list.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  select(Number(b.dataset.trackIndex))
  h.scrollTop=0
 }
 function filter(){
  const query=normalize(input.value.trim())
  let visible=0
  buttons.forEach((b,i)=>{
   b.hidden=!normalize(tracks[i][1]).includes(query)
   if(!b.hidden)visible++
  })
  h.querySelector('output').textContent=visible+' '+tr('parça',visible===1?'track':'tracks')
  list.querySelector('p').hidden=visible>0
  list.scrollTop=0
 }
 input.oninput=filter
 filter()
 select()
 return ()=>{
  player.remove()
  if(restoreAmbience&&!playing)toggleAmbience()
 }
}

const marchAudio=$('#march'),soundButton=$('#sound'),soundSource=$('#soundSource')
let marchEnabled=false,marchHeld=false,playRequest=0
function updateSoundButton(failed=false){
 const active=playing||marchEnabled
 const source=soundSource.selectedOptions[0].textContent
 $('#soundText').textContent=failed?tr('Tekrar dene','Retry'):active?tr('Ses Açık','Sound on'):tr('Ses Kapalı','Sound off')
 soundButton.setAttribute('aria-pressed',active)
 soundButton.title=active?tr('Sesi kapat','Turn sound off'):tr('Çal','Play')+' · '+source
 soundButton.setAttribute('aria-label',soundButton.title)
}
function syncMarch(section=''){
 if(!marchEnabled)return
 const held=['music','makam','cinema','hall','books','ataturk'].includes(section)
 const volume=(section==='guide'||section==='museum') ? .13 : .55
 if(held&&!marchHeld){
  playRequest++
  marchAudio.pause()
 }else if(!held&&marchHeld)startMarch(volume)
 else if(!held)marchAudio.volume=volume
 marchHeld=held
}
function startMarch(volume=.55){
 const request=++playRequest
 marchEnabled=true
 marchAudio.volume=volume
 updateSoundButton()
 marchAudio.play().catch(()=>{
  if(request!==playRequest)return
  marchEnabled=false
  updateSoundButton(true)
 })
}
function stopMarch(){
 playRequest++
 marchEnabled=false
 marchAudio.pause()
 updateSoundButton()
}
function playChoice(){
 if(soundSource.value==='ambience')toggleAmbience()
 else startMarch()
}
soundButton.onclick=()=>{
 if(marchEnabled)stopMarch()
 else if(playing)toggleAmbience()
 else playChoice()
}
soundSource.onchange=()=>{
 if(marchEnabled)stopMarch()
 if(playing)toggleAmbience()
 playChoice()
}
updateSoundButton()

function marchCredit(){
 return `<p><a target="_blank" rel="noopener" href="worlds/credits.txt">${tr('3B dünyaların kaynakları ve lisansları','3D worlds · sources and licences')} ↗</a> · Mapzen, USGS, NOAA, Copernicus, Natural Earth, Wikimedia Commons, Poly Haven</p><p>${tr('Türkçe belgesel anlatımı için ElevenLabs ile Mehmet Arpali (Documentary TR) sesi kullanıldı. Klasik seçenek Piper kaydını çalar.','The Turkish documentary uses the Mehmet Arpali (Documentary TR) voice from ElevenLabs. Classic plays the original Piper recording.')}</p><p><a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:Ceddin_Deden.ogg">Ceddin Deden</a> · Mahmoud Gul · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. ${tr('Başlangıç sessizliği kısaltıldı, sonu yumuşatıldı ve kayıt MP3 biçimine dönüştürüldü. Bu sürüm aynı lisansla sunulmaktadır.','Leading silence was trimmed, the ending faded and the recording converted to MP3. This version is shared under the same license.')}</p>`
}
