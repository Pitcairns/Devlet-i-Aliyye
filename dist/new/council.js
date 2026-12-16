const sessions=[
 ['Çarşıda darlık','A market shortage','Hasat zayıf. Fırıncılar un bulamıyor.','The harvest is poor. Bakers cannot find flour.',
 [['Tahıl stoklarını aç','Release grain reserves',-14,18,8],['Tüccarla alım anlaşması yap','Negotiate a purchase',-9,6,16],['Piyasayı bekle','Wait for the market',8,-14,-8]],
 'Osmanlı şehirlerinde yöneticiler zahire tedarikini denetler, temel gıdalara narh koyardı.','Officials supervised grain supplies and set price limits on staple foods.'],
 ['Kervan yolu','A caravan route','Tebriz’den gelen ipek kervanları konaklayacak yer arıyor.','Silk caravans from Tabriz need places to stay.',
 [['Yeni bir han yaptır','Build an inn',-24,8,24],['Mevcut hanı onar','Repair an inn',-9,5,11],['Konaklama vergisini artır','Raise lodging dues',20,-8,-16]],
 'II. Bayezid’in 1491’de Bursa’da yaptırdığı Koza Han, İstanbul’daki vakıflarına gelir sağladı.','Koza Han, built for Bayezid II in Bursa in 1491, provided revenue for his endowments in Istanbul.'],
 ['Venedikli tüccarlar','Venetian merchants','Elçiler daha düşük gümrükle düzenli ipek ticareti teklif ediyor.','Envoys offer regular silk trade in return for lower customs dues.',
 [['Gümrük indirimi ver','Lower duties',-13,-4,25],['Yerel esnafla ortak pazar kur','Set up a joint market',-7,10,9],['Mevcut tarifeyi koru','Keep the tariff',15,3,-10]],
 'Venedik’le ticari ilişkiler ahidnâmelerle düzenlenirdi. Böyle bir kararı şehir yöneticisi tek başına veremezdi.','Trade with Venice was regulated by imperial agreements. A provincial official could not make such a decision alone.'],
 ['Suyun yolu','Water supply','Bir sel, çeşmelere giden su yolunu bozdu.','A flood damaged the conduit feeding the fountains.',
 [['Su yolunu yenile','Rebuild the conduit',-23,24,7],['Vakıflarla ortak onarım yap','Work with endowments',-8,10,-4],['Ek vergiyle onar','Levy a repair tax',10,-12,6]],
 'Vakıfların gelirleri çeşmelerin, su yollarının ve köprülerin bakımına ayrılabiliyordu.','Endowments could earmark income for fountains, conduits and bridges.'],
 ['İpek pazarı','The silk market','Yıl sonu yaklaştı. Dokumacılar ham ipek vergisinin düşürülmesini istiyor.','As the year ends, weavers ask for lower levies on raw silk.',
 [['İmalatı destekle','Support production',-14,14,14],['Tartı ve kalite denetimi kur','Check weights and quality',-6,9,6],['Vergiyi artır','Increase the levy',18,-12,-12]],
 'Bursa’da ipek ticaretinin önemli bir gelir kaynağı, ipeğin resmî terazide tartılmasından alınan mizan vergisiydi.','In Bursa the fee for weighing silk on official scales was an important source of revenue.']]
function councilPage(h){
 let resources=[55,52,45],step=0,log=[]
 const names=tr(['Hazine','Refah','Ticaret'],['Treasury','Welfare','Trade'])
 function stage(){
 const s=sessions[step]
 h.innerHTML=`<div class="council"><div class="civic"><div class="kicker">${tr('Bursa · 16. yüzyıl','Bursa · 16th century')}</div>${resources.map((v,j)=>`<div class="trail-line">${names[j]}<b>${v}</b></div><progress max="100" value="${v}"></progress>`).join('')}</div><article><small>${tr('Kurgusal kararlar · Hedef her göstergeyi 40’ın üzerinde tutmak.','Fictional decisions · Keep all three indicators above 40.')}</small><div id="docket"></div></article></div>`
 const el=$('#docket')
 if(!s){
 const ok=Math.min(...resources)>40
 el.innerHTML=`<h3>${ok?tr('Şehir dengede','A balanced city'):tr('Yeni bir denge gerek','A city under strain')}</h3><p>${names[resources.indexOf(Math.min(...resources))]} · ${tr('En düşük gösterge','Lowest indicator')}</p>${log.map((x,j)=>`<details><summary>${x}</summary><p>${sessions[j][EN?6:5]}</p></details>`).join('')}<button class="gold" id="restart">${tr('Yeniden yönet','Start again')} ↻</button>`
 $('#restart').onclick=()=>{resources=[55,52,45];step=0;log=[];stage()};return
 }
 el.innerHTML=`<h3>${step+1}. ${s[EN?1:0]}</h3><p>${s[EN?3:2]}</p>${s[4].map(a=>`<button class="decision" ${a[2]+resources[0]<0?'disabled':''}>${a[EN?1:0]}<small>${a.slice(2).map((v,j)=>names[j]+' '+(v>0?'+':'')+v).join(' · ')}</small></button>`).join('')}`
 el.querySelectorAll('.decision').forEach((b,i)=>b.onclick=()=>{
 const a=s[4][i];log.push(a[EN?1:0]);resources=resources.map((r,j)=>Math.max(0,Math.min(100,r+a[j+2])))
 h.querySelectorAll('progress').forEach((p,j)=>{p.value=resources[j];p.previousElementSibling.querySelector('b').textContent=resources[j]})
 el.innerHTML=`<h3>${log.at(-1)}</h3><h4>${tr('Tarihte nasıl işliyordu?','What happened in history?')}</h4><p>${s[EN?6:5]}</p><button class="gold" id="ratify">${step===4?tr('Yıl sonu','Year end'):tr('Sonraki karar','Next decision')} →</button>`
 $('#ratify').onclick=()=>{step++;stage()}
 h.scrollTop=0
 })
 h.scrollTop=0
 }
 stage()
}
