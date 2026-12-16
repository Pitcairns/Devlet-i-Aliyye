function historyQuiz(h){
 const levels=tr(['Kolay','Orta','Zor'],['Easy','Medium','Hard'])
 const badges=tr(['Kâşif','Kâtip','Vakanüvis'],['Explorer','Scribe','Chronicler'])
 const mixes=tr(['Karma','Padişahı bul','Sıraya diz','Yılı bul'],['Mixed','Name the sultan','Put in order','Find the year'])
 const pool=[[1326,1453,1514,1526,1683,1839,1299,1354,1402,1413,1538],[1389,1396,1444,1461,1517,1557,1571,1609,1638,1699,1774,1808,1876],[1337,1416,1448,1473,1484,1516,1555,1577,1606,1639,1656,1669,1688,1711,1739,1792,1864]]
 let results={},level=0,mix=0,questions,index,score
 try{results=JSON.parse(localStorage.getItem('divan-quiz'))||{}}catch{}
 const shuffle=arr=>{const a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 const buttons=(labels,attr,n)=>labels.map((l,i)=>`<button data-${attr}="${i}" aria-pressed="${i===n}">${l}</button>`).join('')
 function lobby(){
 h.innerHTML=`<div class="game"><div class="kicker">${tr('6 soru · 60 puan','6 questions · 60 points')}</div>
 <h3>${tr('Tarih bilginizi sınayın','Test your knowledge')}</h3>
 <p>${tr('Her doğru cevap 10 puan. Bir seviyede 40 puan toplayarak rozetini kazanın.','Each correct answer earns 10 points. Score 40 points in a level to earn its badge.')}</p>
 <div class="levels">${buttons(levels,'level',level)}</div><div class="levels modes">${buttons(mixes,'mix',mix)}</div>
 <button class="gold" id="startGame">${tr('Sınava başla','Start quiz')} →</button>
 <div class="medals">${badges.map((b,i)=>`<div class="${results[i]>=40?'earned':''}"><span>${results[i]>=40?'✦':'◇'}</span>${b}<small>${levels[i]} · ${results[i]||0}/60</small></div>`).join('')}</div></div>`
 for(let key of ['level','mix'])h.querySelectorAll('[data-'+key+']').forEach(el=>el.onclick=()=>{
 if(key==='level')level=+el.dataset.level;else mix=+el.dataset.mix
 el.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',el===b))
 })
 $('#startGame').onclick=start
 h.scrollTop=0
 }
 function start(){
 score=index=0
 const years=shuffle(pool[level]),types=shuffle([1,1,2,2,3,3])
 questions=types.map((t,i)=>{
 const type=mix||t,y=years[i],e=events.findLast(x=>x.year===y&&x.r!==null)
 if(type===1){
 const ids=dynasty.map((_,j)=>j).filter(j=>j!==e.r).sort((a,b)=>Math.abs(a-e.r)-Math.abs(b-e.r))
 const options=shuffle([e.r,...shuffle(ids.slice(0,[35,12,6][level])).slice(0,level+2)])
 return {type,e,prompt:tr('Hangi padişahın döneminde?','During whose reign?'),options:options.map(j=>dynasty[j].name),answer:dynasty[e.r].name}
 }
 if(type===3){
 const offsets=shuffle([[-150,-100,-50,50,100,150],[-30,-20,-10,10,20,30],[-4,-3,-2,-1,1,2,3,4]][level].filter(v=>v+y>=1299&&v+y<=1923))
 return {type,e,prompt:tr('Hangi yılda?','In which year?'),options:shuffle([y,...offsets.slice(0,level+2).map(v=>y+v)]),answer:y}
 }
 const available=events.filter(x=>x.year!==1360&&x.year!==y&&(!level||Math.abs(x.year-y)<(level===1?150:70)))
 const entries=[e]
 for(const a of shuffle(available))if(entries.every(v=>Math.abs(v.year-a.year)>=[55,10,1][level])){entries.push(a);if(entries.length===level+3)break}
 entries.sort((a,b)=>a.year-b.year)
 const options=shuffle(entries)
 if(options.every((a,j)=>entries[j]===a))options.reverse()
 return {type,entries,options:options.map(a=>a.name),answer:entries.map(a=>a.name),prompt:tr('En eskiden en yeniye sıralayın','Select from earliest to latest')}
 })
 ask()
 }
 function ask(){
 const q=questions[index],order=q.type===2,selected=[]
 h.innerHTML=`<div class="game"><div class="quiz-line"><button id="leave">‹ ${tr('Seçimler','Options')}</button><span>${levels[level]} · ${index+1} / 6</span><span>${score} / 60</span></div>
 <h3>${q.prompt}</h3>
 ${order?'':`<p>${q.e.name}</p>`}
 <div class="answers">${q.options.map((o,i)=>`<button data-choice="${i}">${q.type===1?picture(dynasty.findIndex(x=>x.name===o)):''}<span>${o}</span><b></b></button>`).join('')}</div>
 ${order?`<button id="undo">${tr('Son seçimi geri al','Undo last choice')}</button><button class="gold" id="grade" disabled>${tr('Kontrol et','Check')}</button>`:''}
 <div id="feedback" aria-live="polite"></div></div>`
 h.scrollTop=0;$('#leave').onclick=lobby
 const choices=[...h.querySelectorAll('[data-choice]')]
 function mark(){
 choices.forEach((b,j)=>{const n=selected.indexOf(j);b.disabled=n>=0;b.querySelector('b').textContent=n>=0?n+1:''})
 $('#grade').disabled=selected.length!==choices.length
 }
 choices.forEach((b,i)=>b.onclick=()=>{if(order){selected.push(i);mark()}else result(q.options[i]===q.answer,i)})
 if(order){
 $('#undo').onclick=()=>{selected.pop();mark()}
 $('#grade').onclick=()=>result(selected.every((n,j)=>q.options[n]===q.answer[j]))
 }
 function result(ok,chosen){
 if(ok)score+=10
 $('.quiz-line span:last-child').textContent=score+' / 60'
 choices.forEach((b,i)=>{b.disabled=true;b.classList.toggle('right',order?q.options[i]===q.answer[selected.indexOf(i)]:q.options[i]===q.answer);if(i===chosen&&!ok)b.classList.add('wrong')})
 if(order){$('#grade').remove();$('#undo').remove()}
 $('#feedback').innerHTML=`<strong>${ok?tr('Doğru · +10 puan','Correct · +10 points'):tr('Doğru cevap','Correct answer')}</strong><p>${order?q.entries.map(x=>x.date+' · '+x.name).join('<br>'):q.answer+' · '+q.e.text}</p><button class="gold" id="advance">${index===5?tr('Sonuç','Results'):tr('Sonraki soru','Next question')} →</button>`
 $('#advance').onclick=()=>++index===6?end():ask()
 $('#advance').focus()
 }
 }
 function end(){
 results[level]=Math.max(score,results[level]||0);saveScores(results)
 try{localStorage.setItem('divan-quiz',JSON.stringify(results))}catch{}
 h.innerHTML=`<div class="game"><div class="kicker">${levels[level]} · ${mixes[mix]}</div><h3>${score} / 60</h3><p>${score/10} / 6 ${tr('doğru cevap','correct answers')}</p><h4>${score>=40?'✦ '+badges[level]+tr(' rozeti kazandınız',' badge earned'):tr('Rozet için gereken puan 40.','You need 40 points for the badge.')}</h4>
 <button class="gold" id="again">${tr('Tekrar oyna','Play again')}</button>　<button id="options">${tr('Seviye seç','Choose level')}</button></div>`
 $('#again').onclick=start;$('#options').onclick=lobby;h.scrollTop=0
 }
 lobby()
}
