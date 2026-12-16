const palaceScores=[{"path":"txt/beyati--yuruksemai--senginsemai--gelse_nesim-i--iv_murad.txt","notes":[[327,1250],[327,625],[318,625],[318,1250],[312,625],[312,625],[305,625],[296,625],[296,1250],[327,625],[327,1250],[318,625],[318,1250],[312,1250],[305,625],[296,625],[296,1250],[296,625],[296,625],[296,625],[296,625],[296,1250],[296,1250],[296,625],[327,1875],[327,1250],[327,625],[318,625],[318,1250],[312,625],[312,1250],[305,625],[305,1250],[327,625],[327,625],[327,625],[318,625],[336,1250],[327,3750],[318,625]]},{"path":"txt/suzidilara--pesrev--agirduyek----iii_selim.txt","notes":[[296,811],[292,270],[296,541],[305,541],[296,270],[305,270],[296,541],[305,270],[314,270],[305,541],[314,270],[318,270],[314,541],[318,270],[327,270],[318,541],[327,270],[336,270],[327,541],[336,1081],[-1,541],[336,1081],[340,541],[336,1081],[327,1081],[318,1081],[314,1081],[327,270],[318,270],[327,270],[336,270],[327,541],[336,541],[-1,541],[336,1081],[340,541],[336,1081],[327,1081],[327,270],[336,270]]},{"path":"txt/hicaz--sarki--agiraksak--soylemez_miydim--ii_mahmud.txt","notes":[[327,2000],[-1,500],[327,1000],[327,500],[344,750],[336,250],[327,500],[336,500],[322,1000],[327,2000],[336,500],[327,500],[322,500],[327,500],[336,500],[344,500],[336,500],[327,500],[322,500],[310,500],[310,500],[305,500],[305,2000],[-1,1000],[322,1000],[327,1000],[327,500],[336,500],[327,500],[322,500],[327,1500],[322,500],[349,2000],[344,500],[336,500],[336,500],[344,500],[336,500],[327,500],[327,500]]}]
function makamRoom(h,en,still){
 const q=s=>h.querySelector(s),t=tr
 const pieces=[['IV. Murad','Beyâtî','Gelse nesîm-i subh','1623–1640',[0,8,13,22,31,35,44,53]],['III. Selim','Sûzidilârâ','Peşrev','1789–1807',[0,9,18,22,31,40,49,53]],['II. Mahmud','Hicaz','Söylemez miydim','1808–1839',[0,5,17,22,31,35,44,53]]]
 const tools=['Ney','Ud','Kanun','Tanbur']
 let audio,index=0,instrument=0,playingNow=false,timers=[],nodes=[]
 const wasPlaying=playing
 if(playing)toggleAmbience()
 h.innerHTML=`<div class="makam"><div class="makam-meta"><small>${t('Saraydan üç eser','Three works from the court')}</small><div class="dynasty-music">${pieces.map(([s,m,n,y],i)=>`<button data-score="${i}"><strong>${s}</strong><small>${y}</small></button>`).join('')}</div>
 <div id="composition"></div>
 <div class="walk-actions"><button class="perform"></button><button data-go="music">${t('Mehter Marşları','Mehter Marches')} ↗</button></div></div>
 <div class="soundboard"><div class="instruments">${tools.map((s,j)=>`<button data-tool="${j}">${s}</button>`).join('')}</div>
 <div class="resonator"><div class="strings">${'ASDFGHJK'.split('').map((l,j)=>`<button data-note="${j}" aria-label="${t('Perde','Note')} ${j+1}"><i></i><span>${l}</span></button>`).join('')}</div></div>
 <p class="technique"></p><small>${t('Perdelere dokunun veya A–K tuşlarını kullanın. Tınılar sentezlenmiştir. Dizi, makamın seyrini bütünüyle yansıtmaz.','Touch a string or use A–K. Timbres are synthesized. A scale alone cannot convey the full melodic course of a makam.')}</small></div></div>
 <small class="score-credit">${t('Nota uyarlaması · İlk 40 süreli işaret','Score adaptation · First 40 timed events')} · <a target="_blank" rel="noopener" class="score-src">M. Kemal Karaosmanoğlu · SymbTr</a> · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a></small>`
 function status(){
 const p=pieces[index]
 q('#composition').innerHTML=`<h3 class="no-trans">${p[1]}</h3><p class="no-trans">${p[2]} · ${p[0]}</p>`
 q('.score-src').href='https://github.com/MTG/SymbTr/blob/246bbe362ef17cf9d200b5296e06473f29768be3/'+palaceScores[index].path
 q('.perform').textContent=playingNow?t('Durdur','Stop'):t('▷ Besteyi dinle','▷ Play excerpt')
 q('.technique').textContent=[t('Ney, nefesle çalınan kamış bir sazdır. Uzun sesleri deneyin.','Try sustained notes on this end-blown reed flute.'),t('Ud, kısa saplı ve perdesizdir. Kalın sesleri kısa aralıklarla çalın.','The oud has a short fretless neck. Try the low notes in quick succession.'),t('Kanunun telleri mızrapla çekilir. Arpej için yan yana üç notaya dokunun.','The kanun is plucked. Play three adjacent notes as an arpeggio.'),t('Tanburun uzun sapında çok sayıda perde vardır. Bir sesin sönüşünü dinleyin.','The long neck of the tanbur carries many frets. Listen to a note decay.')][instrument]
 h.querySelectorAll('[data-score]').forEach((el,j)=>el.setAttribute('aria-pressed',j===index))
 h.querySelectorAll('[data-tool]').forEach((el,j)=>el.setAttribute('aria-pressed',j===instrument))
 }
 function init(){try{audio??=new AudioContext();audio.resume();return true}catch{q('.perform').textContent=t('Ses desteklenmiyor','Audio unavailable');return false}}
 function note(k,length,j){
 if(k<0)return
 const now=audio.currentTime,freq=220*2**((k-305)/53)*(instrument===0?2:1)
 const harmonics=[[1,.18,.085,.025],[1,.55,.31,.095],[1,.67,.4,.24],[1,.46,.12,.17]][instrument]
 const attack=instrument===0?.054:.007,hold=instrument===0?length*.72:.035
 harmonics.forEach((v,n)=>{
 const osc=audio.createOscillator(),gain=audio.createGain()
 osc.frequency.value=freq*(n+1)*(instrument===3?1+n*.0009:1)
 gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(.091*v,now+attack)
 gain.gain.setValueAtTime(.08*v,now+Math.max(hold,attack))
 const end=now+Math.max(.15,length)+[.11,.25,.42,.7][instrument]
 gain.gain.exponentialRampToValueAtTime(.0001,end)
 osc.connect(gain);gain.connect(audio.destination);osc.start();osc.stop(end);nodes.push(osc);osc.onended=()=>{nodes=nodes.filter(o=>o!==osc);gain.disconnect()}
 })
 const el=q('[data-note="'+j+'"]')
 if(el)el.animate([{background:'#d9aa6077'},{background:'transparent'}],{duration:still?120:380})
 }
 function stop(){
 timers.forEach(clearTimeout);timers=[];nodes.forEach(n=>{try{n.stop()}catch{}});nodes=[];playingNow=false;status()
 }
 function manual(j){if(init())note(305+pieces[index][4][j],.48,j)}
 function perform(){
 if(playingNow){stop();return}
 if(!init())return
 let start=0;playingNow=true;status()
 for(const [k,d] of palaceScores[index].notes){
 const delta=((k-305)%53+53)%53,scale=pieces[index][4]
 const finger=scale.reduce((a,b,j)=>Math.abs(b-delta)<Math.abs(scale[a]-delta)?j:a,0)
 timers.push(setTimeout(()=>note(k,d/1000,finger),start));start+=d
 }
 timers.push(setTimeout(stop,start+600))
 }
 q('.perform').onclick=perform
 h.querySelectorAll('[data-tool]').forEach((el,j)=>el.onclick=()=>{instrument=j;status();manual(3)})
 h.querySelectorAll('[data-score]').forEach((el,j)=>el.onclick=()=>{const resume=playingNow;index=j;stop();if(resume)perform()})
 h.querySelectorAll('[data-note]').forEach((el,j)=>el.onclick=()=>manual(j))
 h.onkeydown=e=>{const j='asdfghjk'.indexOf(e.key.toLowerCase());if(j>=0&&!e.repeat&&!e.ctrlKey&&!e.metaKey)manual(j)}
 status();return ()=>{stop();audio?.close();if(wasPlaying&&!playing)toggleAmbience()}
}
