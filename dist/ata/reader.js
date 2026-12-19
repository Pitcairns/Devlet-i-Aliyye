// The page serves fixed recordings. Listening never sends text to a speech provider.
function ataturkAudio(en){
 const t=tr, lang=en?'en':'tr'
 const recorded=new Set(['selanik','manastir','sam'])
 const source='ata/ses/'
 let canSpeak=false
 try{canSpeak=!!(window.speechSynthesis && window.SpeechSynthesisUtterance)}catch{}
 const read=(k,def)=>{try{return localStorage.getItem('mk.audio.'+k)??def}catch{return def}}
 const save=(k,v)=>{try{localStorage.setItem('mk.audio.'+k,v)}catch{}}
 let volume=Math.min(100,Math.max(0,Number(read('volume',58))))||0
 let muted=read('mute','0')==='1'
 let ctx,gain,music,buffer,plain,token=0,offset=0,startedAt=0
 const stamp=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0')
 function level(){
  if(gain)gain.gain.setTargetAtTime(muted?0:volume/100,ctx.currentTime,.045)
  if(plain)plain.volume=muted?0:volume/100
 }
 function silence(){
  token++
  if(music){
   offset=(offset+ctx.currentTime-startedAt)%music.buffer.duration||0
   music.stop();music.disconnect();music=null
  }
  if(plain)plain.pause()
 }
 async function piano(failed){
  if(muted||!volume||music)return
  const turn=++token
  try{
   const Context=window.AudioContext||window.webkitAudioContext
   if(Context && !plain){
    ctx??=new Context()
    if(ctx.createBufferSource && ctx.decodeAudioData){
     if(!gain){gain=ctx.createGain();gain.connect(ctx.destination)}
     await ctx.resume()
     buffer??=fetch(source+'piyano.mp3').then(r=>{
      if(!r.ok)throw Error('audio')
      return r.arrayBuffer()
     }).then(bytes=>ctx.decodeAudioData(bytes))
     const track=await buffer
     if(turn!==token)return
     music=ctx.createBufferSource();music.buffer=track;music.loop=true
     music.connect(gain);gain.gain.value=0;level();startedAt=ctx.currentTime;music.start(0,offset)
     return
    }
   }
   plain??=new Audio(source+'piyano.mp3')
   plain.loop=true;level();await plain.play()
  }catch{
   if(turn===token){buffer=null;silence();failed()}
  }
 }
 function mount(h,key,text){
  const play=h.querySelector('#mk-read'),box=h.querySelector('.mk-voice')
  const hasTrack=!en&&recorded.has(key)
  let localURL
  let mode=hasTrack?'record':canSpeak?'device':'file',state='idle',player=null,voice=null,utterance=null,queue=[],destroyed=false
  const q=s=>box.querySelector(s)
  const name=t('Cihazın sesi','Device voice')
  const title='ElevenLabs · Mehmet Arpali'
  box.innerHTML=`<div class="mk-console">
    <div class="mk-audio-row">
    <select class="mk-mode" aria-label="${t('Anlatıcı','Narrator')}">${hasTrack?`<option value="record">${title}</option>`:''}${canSpeak?`<option value="device">${name}</option>`:''}<option value="file">${t('Yerel dosya','Local file')}</option></select>
    <button class="mk-pick">${t('Dosya seç','Choose file')}</button><input type="file" accept="audio/*" class="mk-file" hidden>
    <button class="mk-end">■ ${t('Durdur','Stop')}</button></div>
    <div class="mk-trackline" hidden><output>0:00</output><input type="range" min="0" max="1" value="0" step=".1" aria-label="Kayıtta ilerle" disabled><output>–:––</output><select aria-label="Anlatım hızı">${[.8,1,1.15,1.3,1.5].map(x=>`<option value="${x}">${x}×</option>`).join('')}</select></div>
    <div class="mk-device" hidden></div>
    <div class="mk-mix"><button aria-pressed="true">♫ ${t('Piyano','Piano')}</button><input type="range" min="0" max="100" step="1" aria-label="${t('Piyano ses düzeyi','Piano volume')}"><output></output></div>
    <small role="status"></small>
   </div>`
  const notice=q('[role=status]'),device=q('.mk-device'),line=q('.mk-trackline'),seek=q('.mk-trackline input'),speed=q('.mk-trackline select')
  const mix=q('.mk-mix input'),toggle=q('.mk-mix button'),modeSelect=q('.mk-mode')
  speed.value=read('speed','1')
  if(!speed.value)speed.value='1'
  function render(){
   const on=state==='playing',held=state==='paused'
   play.textContent=on?t('Ⅱ Duraklat','Ⅱ Pause'):held?t('▷ Sürdür','▷ Resume'):t('▷ Dinle','▷ Listen')
   play.setAttribute('aria-pressed',String(on))
   play.title=mode==='file'?t('Yerel dosya','Local file'):mode==='record'?title:name
   line.hidden=mode==='device';device.hidden=mode!=='device'
   mix.value=muted?0:volume
   toggle.setAttribute('aria-pressed',String(!muted&&volume>0))
   q('.mk-mix output').textContent=mix.value+'%'
  }
  function stop(hide=true){
   const pausedSpeech=utterance&&state==='paused'
   state='idle';silence()
   if(player){
    player.onended=player.onerror=player.ontimeupdate=player.onloadedmetadata=null
    player.pause();player=null
   }
   if(utterance){utterance.onend=utterance.onerror=null;utterance=null;window.speechSynthesis.cancel()}
   if(pausedSpeech)window.speechSynthesis.resume?.()
   queue=[]
   seek.value=0;q('.mk-trackline output').textContent='0:00'
   box.hidden=hide;render()
  }
  function fail(){
   if(destroyed)return
   const fallback=mode==='record'&&canSpeak
   stop(false)
   if(fallback){
    mode='device';modeSelect.value=mode
    start();notice.textContent='Kayıt açılamadı. Cihazın sesi kullanılıyor.'
   }else notice.textContent=t('Ses açılamadı. Yeniden deneyin.','Playback unavailable. Please try again.')
  }
  function next(){
   if(!queue.length){stop();return}
   const part=new SpeechSynthesisUtterance(queue.shift())
   utterance=part;part.lang=en?'en-GB':'tr-TR';voice.apply(part)
   part.onend=()=>{if(utterance===part){utterance=null;next()}}
   part.onerror=()=>{if(utterance===part)fail()}
   window.speechSynthesis.speak(part)
  }
  function soundtrack(){
   piano(()=>notice.textContent=t('Piyano dosyası açılamadı.','Piano track unavailable.'))
  }
  function start(){
   box.hidden=false;notice.textContent=''
   const resume=state==='paused'
   state='playing';render()
   if(mode!=='device'){
    if(mode==='file'&&!localURL){stop(false);notice.textContent=t('Bu yazı için cihazdan bir ses dosyası seç.','Choose an audio file for this text.');return}
    if(!player){
     seek.disabled=true;q('.mk-trackline output:last-of-type').textContent='–:––'
     const track=player=new Audio(mode==='file'?localURL:source+key+'.mp3')
     track.onended=()=>{if(player===track)stop()}
     track.onerror=()=>{if(player===track)fail()}
     track.onloadedmetadata=()=>{
      if(!Number.isFinite(track.duration))return
      seek.disabled=false;seek.max=track.duration
      q('.mk-trackline output:last-of-type').textContent=stamp(track.duration)
     }
     track.ontimeupdate=()=>{
      seek.value=track.currentTime;q('.mk-trackline output').textContent=stamp(track.currentTime)
     }
    }
    const now=player
    now.playbackRate=+speed.value
    now.play().catch(e=>{if(now===player&&state==='playing'&&e.name!=='AbortError')fail()})
   }else if(resume)window.speechSynthesis.resume()
   else{queue=text.replace(/([.!?])\s+/g,'$1\n').split('\n');next()}
   if(state==='playing')soundtrack()
  }
  if(canSpeak)voice=readingVoice(device,lang,()=>stop(false))
  const local=q('.mk-file')
  q('.mk-pick').onclick=()=>local.click()
  local.onchange=()=>{
   if(!local.files.length)return
   const restart=state==='playing'
   stop(false)
   if(localURL)URL.revokeObjectURL(localURL)
   localURL=URL.createObjectURL(local.files[0])
   mode=modeSelect.value='file';render()
   if(restart)start()
   notice.textContent=local.files[0].name
  }
  if(modeSelect)modeSelect.onchange=()=>{
   const restart=state==='playing'
   stop(false);mode=modeSelect.value;notice.textContent='';render();if(restart)start()
  }
  seek.oninput=()=>{if(player)player.currentTime=+seek.value}
  speed.onchange=()=>{save('speed',speed.value);if(player)player.playbackRate=+speed.value}
  function adjust(){
   save('volume',volume);save('mute',muted?'1':'0');render()
   if(muted||!volume)silence()
   else if(state==='playing'){level();if(!music&&(!plain||plain.paused))soundtrack()}
  }
  mix.oninput=()=>{volume=+mix.value;muted=false;adjust()}
  toggle.onclick=()=>{muted=!muted&&volume>0;volume=volume||58;adjust()}
  q('.mk-end').onclick=()=>stop()
  play.onclick=()=>{
   if(state!=='playing'){start();return}
   state='paused';silence()
   if(player)player.pause()
   else if(window.speechSynthesis.pause)window.speechSynthesis.pause()
   else stop()
   render()
  }
  render()
  return ()=>{destroyed=true;stop();voice?.dispose();if(localURL)URL.revokeObjectURL(localURL)}
 }
 return {mount,close(){silence();if(ctx)ctx.close();buffer=plain=ctx=gain=null}}
}
