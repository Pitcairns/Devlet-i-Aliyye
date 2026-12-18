;(()=>{
 const codes=['tr','en','de','ar','fr','es','ja'],names=['Türkçe','English','Deutsch','العربية','Français','Español','日本語']
 const current=codes.includes(chosenLanguage)?chosenLanguage:'tr'
 const label=document.createElement('label')
 label.id='locale'
 label.innerHTML=`<span>${current.toUpperCase()}</span><svg aria-hidden="true"><use href="#next"/></svg><select id="language" aria-label="Dil / Language">${codes.map((l,i)=>`<option value="${l}" lang="${l}" ${current===l?'selected':''}>${names[i]}${i>=2?' · β':''}</option>`).join('')}</select>`
 $('#language').replaceWith(label)
 label.querySelector('select').onchange=e=>{const dest=new URL(location.href);dest.searchParams.set('lang',e.target.value);location.assign(dest)}
 if(['tr','en'].includes(current))return
 const loc=codes.indexOf(current)-2
 const disclaimer=['Automatische Übersetzung aus dem Englischen. Einige Texte und Tonspuren bleiben in der Originalsprache.','ترجمة آلية من الإنجليزية. بعض النصوص والتسجيلات بلغتها الأصلية.','Traduction automatique depuis l’anglais. Certains textes et enregistrements restent dans leur langue d’origine.','Traducción automática del inglés. Algunos textos y audios conservan su idioma original.','英語からの機械翻訳です。一部の文章と音声は原語のままです。'][loc]
 label.title=disclaimer
 document.documentElement.lang=current
 document.title='Devlet-i Aliyye · '+names[codes.indexOf(current)]
 document.documentElement.classList.add('international')
 const original=new WeakMap()
 const omit='script,style,svg,.no-trans,.book-leaf,#locale,code,.kin-list,.family-tree,[contenteditable],.music-tracks,.home,.intro-ink,.profile-name'
 function start(dict){
 dict["Clear history"]=["Verlauf löschen","مسح السجل","Effacer l’historique","Borrar historial","履歴を消去"][loc]
 const additions=[
  ["Court and daily life","Hof und Alltag","القصر والحياة اليومية","Cour et quotidien","Palacio y vida cotidiana","宮廷と日常生活"],
  ["Digital state archive","Digitales Staatsarchiv","أرشيف الدولة الرقمي","Archives numériques de l’État","Archivo digital del Estado","デジタル国家史料館"],
  ["49 records","49 Einträge","٤٩ سجلًا","49 notices","49 registros","49件の資料"],
  ["Diplomatic letters","Diplomatische Schreiben","مراسلات دبلوماسية","Correspondance diplomatique","Cartas diplomáticas","外交書簡"],
  ["Treaties","Verträge","معاهدات","Traités","Tratados","条約"],
  ["Founding documents","Gründungsdokumente","وثائق التأسيس","Textes fondateurs","Documentos fundacionales","建国資料"],
  ["Old Istanbul","Altes Istanbul","إسطنبول القديمة","Istanbul autrefois","Antiguo Estambul","昔のイスタンブール"],
  ["Line by line","Zeile für Zeile","سطرًا بسطر","Ligne par ligne","Línea por línea","行ごとに読む"],
  ["Kitchen","Küche","المطبخ","Cuisine","Cocina","料理"],
  ["Palace education","Palasterziehung","التعليم في القصر","Éducation au palais","Educación palaciega","宮廷教育"],
  ["Dress","Kleidung","الأزياء","Tenues","Indumentaria","衣装"],
  ["Festivals","Feste","الاحتفالات","Fêtes","Fiestas","祝祭"],
  ["Neighbourhood","Stadtviertel","الحي","Quartier","Barrio","街区"],
  ["Expenses","Ausgaben","النفقات","Dépenses","Gastos","生活費"],
  ["A sultan’s day","Ein Tag des Sultans","يوم السلطان","Journée du sultan","El día del sultán","スルタンの一日"],["Day","Tag","نهار","Jour","Día","昼"],
  ["Sunset","Sonnenuntergang","غروب","Crépuscule","Atardecer","夕暮れ"],
  ["Night","Nacht","ليل","Nuit","Noche","夜"],
  ["Clear","Klar","صافٍ","Clair","Despejado","晴れ"],
  ["Rain","Regen","مطر","Pluie","Lluvia","雨"],
  ["Snow","Schnee","ثلج","Neige","Nieve","雪"],
  ["Fog","Nebel","ضباب","Brouillard","Niebla","霧"],
  ["Time of day","Tageszeit","وقت اليوم","Heure","Hora del día","時間帯"],
  ["Weather","Wetter","الطقس","Météo","Tiempo","天気"],
  ["Historic view","Historische Ansicht","منظر تاريخي","Vue historique","Vista histórica","歴史資料"],
  ["‹ Back to street","‹ Zurück zur Straße","‹ العودة إلى الشارع","‹ Retour dans la rue","‹ Volver a la calle","‹ 街路に戻る"],
  ["View record ↗","Archiv öffnen ↗","فتح السجل ↗","Voir la notice ↗","Ver ficha ↗","記録を開く ↗"],
  ["All records","Alle Einträge","كل السجلات","Toutes les notices","Todos los registros","全資料"],
  ["State documents","Staatsdokumente","وثائق الدولة","Documents officiels","Documentos oficiales","公文書"],
  ["Print and books","Presse und Bücher","الصحافة والكتب","Presse et livres","Prensa y libros","新聞・書籍"],
  ["Court","Hof","البلاط","Cour","Corte","宮廷"],
  ["City views","Stadtansichten","مشاهد المدن","Vues de villes","Vistas urbanas","都市の景観"],
  ["Search archive","Archiv durchsuchen","البحث في الأرشيف","Rechercher dans les archives","Buscar en el archivo","資料を検索"],
  ["Search by title, date or text","Titel, Jahr oder Text","العنوان أو السنة أو النص","Titre, date ou texte","Título, fecha o texto","題名・年・本文"],
  ["No records found. Change your search or filter.","Kein Treffer. Bitte Suche oder Filter ändern.","لا توجد نتائج. غيّر البحث أو عامل التصفية.","Aucun résultat. Modifiez la recherche ou le filtre.","Sin resultados. Cambia la búsqueda o el filtro.","検索語か条件を変更してください。"],
  ["3D tour","3D-Rundgang","جولة ثلاثية الأبعاد","Visite 3D","Visita 3D","3Dツアー"],
  ["Narration speed","Sprechtempo","سرعة السرد","Vitesse de narration","Velocidad de narración","ナレーション速度"],
  ["Reading speed","Lesetempo","سرعة القراءة","Vitesse de lecture","Velocidad de lectura","読み上げ速度"],
  ["Seek in scene","In der Szene springen","تقديم المشهد أو إرجاعه","Parcourir la scène","Buscar en la escena","シーン内を移動"],
  ["Earlier event","Vorheriges Ereignis","الحدث السابق","Événement précédent","Evento anterior","前の出来事"],
  ["Next event","Nächstes Ereignis","الحدث التالي","Événement suivant","Evento siguiente","次の出来事"],
  ["Related reading","Weiterführende Literatur","قراءات ذات صلة","Pour en savoir plus","Lecturas relacionadas","参考資料"],
  ["31 records","31 Einträge","٣١ سجلًا","31 notices","31 registros","31件の資料"]]
 for(const row of additions)dict[row[0]]=row[loc+1]
 for(const id of cityPlates){
  const suffix=' · '+documentsData[id].year+' ↗'
  dict['Historic view'+suffix]=dict['Historic view']+suffix
 }
 dict['3D tour →']=dict['3D tour']+' →'
 // The trade game uses Stop for a location, but the viewer uses it as a verb.
 Object.assign(dict,exploreLocale.labels)
 dict.Stop=exploreLocale.local('Pause')
 exploreLocale.ready(dict)
 const translate=s=>{
  const key=s.trim()
  const piece=/^(\d+ \/ \d+ · )(.+)$/.exec(key)
  if(piece&&Object.hasOwn(dict,piece[2]))return piece[1]+dict[piece[2]]
  if(/^Objects explored · \d+\/\d+$/.test(key))return key.replace('Objects explored',dict['Objects explored'])
  if(!Object.hasOwn(dict,key))return s
  return s.replace(key,()=>dict[key])
 }
 function transform(node){
  const before=node.nodeValue
  if(!before||original.get(node)===before||!node.parentElement||node.parentElement.closest(omit))return
  const next=translate(before)
  if(next!==before){original.set(node,next);node.nodeValue=next}
 }
 function scan(root){
  if(root.nodeType===3){transform(root);return}
  if(root.nodeType!==1||root.closest(omit))return
  const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
  while(walk.nextNode())transform(walk.currentNode)
  const sel='[title],[placeholder],[aria-label],[alt]'
  for(const el of [...(root.matches(sel)?[root]:[]),...root.querySelectorAll(sel)])if(!el.closest(omit))for(const attr of ['title','placeholder','aria-label','alt']){
   if(!el.hasAttribute(attr))continue
   const old=el.getAttribute(attr),next=translate(old);if(next!==old)el.setAttribute(attr,next)
  }
 }
 function note(){
  const target=$('.f-menu .preferences')
  if(target&&!document.querySelector(".translation-note")){
   const b=document.createElement('small');b.textContent=disclaimer;b.className='translation-note no-trans';target.after(b)
   b.classList.add('added')
  }
 }
 scan(document.body);note()
 new MutationObserver(list=>{
  for(const item of list){if(item.type==='characterData')transform(item.target)
   else if(item.type==='attributes'){
    const el=item.target,attr=item.attributeName
    if(el.closest('.f-vault')&&el.hasAttribute(attr)){
     const old=el.getAttribute(attr),next=translate(old)
     if(old!==next)el.setAttribute(attr,next)
    }
   }else item.addedNodes.forEach(scan)}
  if($('.f-menu .preferences')&&!$('.translation-note'))note()
 }).observe(document.body,{subtree:true,characterData:true,childList:true,attributeFilter:['alt','aria-label']})
 }
 fetch('divan/'+current+'.json').then(r=>r.json()).catch(()=>({})).then(start)
})()
