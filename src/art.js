// Original floral decoration for cylindrical UV coordinates
function enamel(shift){
 const c=document.createElement('canvas'),s=1024
 c.width=c.height=s
 const g=c.getContext('2d'),navy='#102f60',blue=['#174f9d','#127d82','#19387d'][shift],jade='#0c8384',red='#bf3524',white='#fff5dc'
 g.fillStyle=white;g.fillRect(0,0,s,s)
 function path(d,col,l=2){
 g.beginPath();const p=new Path2D(d);if(col){g.fillStyle=col;g.fill(p)}
 g.strokeStyle=navy;g.lineWidth=l;g.stroke(p)
 }
 function flower(x,y,k){
 g.save();g.translate(x,y);g.scale(k,k)
 for(let j=0;j<12;j++){g.rotate(Math.PI/6);path('M0 0 Q-24 -30 0 -49 Q24 -30 0 0',j%2?blue:jade);path('M0 -34 L0 -10',null,1)}
 for(let j=0;j<8;j++){g.rotate(Math.PI/4);path('M0 0 Q-18 -14 0 -26 Q18 -14 0 0',white)}
 g.fillStyle=red;g.beginPath();g.arc(0,0,11,0,7);g.fill();g.stroke();g.restore()
 }
 function border(y,h){
 g.save();g.translate(0,y);g.scale(1,h/66)
 g.fillStyle=navy;g.fillRect(0,0,s,66);g.fillStyle=white;g.fillRect(0,6,s,54);g.fillStyle=blue;g.fillRect(0,10,s,46)
 for(let i=0;i<32;i++){g.translate(32,0);g.fillStyle=i%2?white:jade;g.beginPath();g.moveTo(-32,33);g.quadraticCurveTo(-16,-9,0,33);g.quadraticCurveTo(-16,75,-32,33);g.fill();g.fillStyle=red;g.beginPath();g.arc(-16,33,5,0,7);g.fill()}
 g.restore()
 }
 function band(y,h,n){
 for(let j=0;j<n;j++){
 g.save();g.translate((j+.5)*s/n,y);g.scale(s/n/200,h/500)
 path('M-100 473 Q-30 435 0 280 Q23 187 0 120 M100 473 Q-67 361 -65 230 M-100 305 Q-10 352 72 185 M-100 165 Q-66 90 -100 20 M100 165 Q66 90 100 20',null,4)
 for(let side of [-1,1]){
 g.save();g.scale(side,1)
 path('M0 457 C10 343 88 372 83 227 Q113 359 0 457',jade)
 path('M-1 455 Q63 358 78 295 M0 283 Q-12 210 -56 156',null,3)
 path('M-10 229 Q-28 116 -75 125 Q-38 160 -10 229',blue)
 path('M0 172 Q-47 175 -51 30 Q-37 88 -8 75 Z',red,3)
 path('M0 160 Q-19 143 -30 95 L-7 125',white)
 flower(75,191,.52);flower(66,412,.52);flower(94,59,.4)
 g.restore()}
 path('M0 176 Q-37 112 0 5 Q37 112 0 176',blue,3)
 path('M0 147 Q-12 100 0 50 Q12 100 0 147',white)
 flower(0,304,1.08);flower(0,475,.48)
 g.restore()
 }}
 border(0,38);band(38,194,12);border(232,56);band(292,542,6+shift);border(838,60);band(898,108,16);border(996,28)
 return new Uint32Array(g.getImageData(0,0,s,s).data.buffer)
}
 const models=[
 ['Çini vazo','Dar boyundan geniş gövdeye açılan yüzeyde lale ve rozetler birbirini izler. Kobalt mavisi çizgiler, kırmızı yaprakların sınırlarını belirler.',[[0,-.96],[.35,-.96],[.35,-.89],[.28,-.85],[.46,-.69],[.61,-.48],[.66,-.28],[.62,-.06],[.55,.09],[.38,.26],[.22,.42],[.19,.55],[.2,.81],[.28,.92],[.29,.96],[.25,.97],[.18,.86],[.15,.48],[0,.44]]],
 ['Çini tabak','Tabağı eğerek kenar bordürünün iç yüzeye nasıl bağlandığını görebilirsiniz. Turkuaz ve beyaz bezeme, çiçekleri çevreleyen dar bir kuşak oluşturur.',[[0,-.19],[.32,-.19],[.32,-.12],[.45,-.11],[.7,0],[.84,.12],[.99,.16],[1,.2],[.98,.22],[.83,.18],[.68,.06],[.48,-.03],[.3,-.05],[0,-.05]]],
 ['Kapaklı küp','Gövdeyi saran kıvrık dallar, kapağın üstünde küçülerek tekrarlanır. Kırmızı çiçek merkezleri ve iç içe geçen yapraklar, kabın çevresinde düzenli bir ritim kurar.',[[0,-.85],[.49,-.85],[.5,-.78],[.46,-.74],[.66,-.55],[.74,-.3],[.75,.03],[.71,.23],[.59,.41],[.53,.44],[.55,.49],[.57,.51],[.55,.56],[.4,.64],[.2,.69],[.08,.72],[.115,.81],[.08,.89],[0,.94]]]]
import * as T from 'three'
import {display} from './display.js'
import baseCatalog from './catalog.json'
const pi=Math.PI,tau=2*pi,S=Math.sin,C=Math.cos,V=(...a)=>new T.Vector3(...a)
const gold=0xe6a944,brass=0x9f682d,cream=0xffeed4,red=0x962631,blue=0x14395b,green=0x0b7456,wood=0x612f23,lead=0x6a8083,ink=0x211c18,white=0xf5ebd6
const tex=(paint)=>{
 let c=document.createElement('canvas');c.width=c.height=1024
 let g=c.getContext('2d');paint(g)
 return new Uint32Array(g.getImageData(0,0,1024,1024).data.buffer)
}
import paths from './tugra.json'
function build(id){
 const root=new T.Group(),moves=[]
 function add(geo,col,x=0,y=0,z=0,p=root){
 let m=new T.Object3D();m.geo=geo;m.col=col;m.position.set(x,y,z);p.add(m);return m
 }
 function ball(c,x,y,z,w,h=w,d=w,p=root,segments=16){return add(new T.SphereGeometry(1,segments,12).scale(w,h,d),c,x,y,z,p)}
 function box(c,x,y,z,w,h,d,p=root){return add(new T.BoxGeometry(w,h,d),c,x,y,z,p)}
 function cyl(c,x,y,z,r,h,rt=r,p=root,n=32){return add(new T.CylinderGeometry(rt,r,h,n),c,x,y,z,p)}
 function ring(c,x,y,z,r,t,horizontal=true,p=root,n=40){
 let m=add(new T.TorusGeometry(r,t,8,n),c,x,y,z,p);if(horizontal)m.rotation.x=pi/2;return m
 }
 function rod(c,a,b,r=.012,p=root,n=8){
 let from=V(...a),to=V(...b),dir=to.clone().sub(from),m=cyl(c,...from.lerp(to,.5).toArray(),r,dir.length(),r,p,n)
 m.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize());return m
 }
 function tube(c,arr,r,p=root){return add(new T.TubeGeometry(new T.CatmullRomCurve3(arr.map(a=>V(...a))),32,r,10),c,0,0,0,p)}
 function disc(c,x,y,z,r,p=root){return add(new T.CircleGeometry(r,80),c,x,y,z,p)}
 function pearl(r,y,n,size=.022,c=cream){for(let j=0;j<n;j++){let t=tau*j/n;ball(c,r*S(t),y,r*C(t),size,size,size,root,7)}}
 function gem(x,y,z,r,c){let m=add(new T.OctahedronGeometry(r,1),c,x,y,z);m.geo.computeVertexNormals();return m}
 function sealAt(g,x,y,w,color){
 g.save();g.translate(x,y);g.scale(w/530.4,w/530.4);g.fillStyle=color
 for(const d of paths)g.fill(new Path2D(d))
 g.restore()
 }
 if(id<=2||id===7){
 let pts=id===7?[[0,-.96],[.37,-.96],[.38,-.88],[.31,-.85],[.55,-.56],[.6,-.26],[.53,-.01],[.24,.31],[.22,.62],[.32,.82],[.33,.87],[.28,.88],[.17,.54],[.15,.22],[0,.12]]:models[id][2]
 let path=new T.CatmullRomCurve3(pts.map(([r,y])=>V(r,y,0)),false,'catmullrom',.36).getPoints(pts.length*4)
 let g=new T.LatheGeometry(path.map(a=>new T.Vector2(Math.max(.0001,a.x),a.y)),84)
 let {uv,position:v}=g.attributes
 for(let j=0;j<v.count;j++){
 let y=v.getY(j),x=v.getX(j),z=v.getZ(j)
 uv.setY(j,id===1?Math.max(.001,1-Math.hypot(x,z)):.5+y*.5)
 if(id===7&&x<0&&y>.57){let lip=Math.pow(-x/.33,4)*(y-.57);v.setXYZ(j,x-lip*.72,y+lip*.35,z)}
 }
 g.computeVertexNormals();add(g,enamel(id%3))
 if(id===7){tube(blue,[[.22,.61,0],[.57,.62,0],[.73,.41,0],[.67,.11,0],[.51,-.08,0]],.064);tube(cream,[[.22,.61,.055],[.57,.62,.055],[.73,.41,.055],[.67,.11,.055],[.51,-.08,.055]],.022)}
 }else if(id===3){
 ball(red,0,.2,0,.63,.66,.63);ring(gold,0,.74,0,.36,.025);ball(gold,0,.86,0,.065)
 cyl(red,0,-.45,0,.7,.21,.76);ring(gold,0,-.54,0,.7,.02)
 for(let j=0;j<13;j++){
 let t=j/12,r=.69+.18*S(t*pi)
 let m=ring(j%2?0xf9ebcc:0xfff6e2,0,-.395+t*.82,0,r,.12,true,root,72)
 m.rotation.set(pi/2+.11*S(j*.6),.07*C(j),.25);m.rotateY(.25*S(j*.5+.7))
 }
 for(let s of [-1,1])for(let i=0;i<5;i++){
 let x=i*.042*s
 tube(i%2?gold:cream,[[0,.03,.96],[x*.5,.34,.92],[x*1.6-.08,.7,.72],[x*1.5-.24,.98-i*.02,.48]],.029)
 }
 ring(gold,0,.055,1,.181,.045,false);gem(0,.055,1.03,.15,red)
 for(let j=0;j<14;j++)ball(cream,.2*S(j*tau/14),.055+.2*C(j*tau/14),1.04,.031)
 }else if(id===4){
 let paper=tex(g=>{
 g.fillStyle='#edd8a3';g.fillRect(0,0,1024,1024)
 for(let j=0;j<25000;j++){g.fillStyle='rgba(99,60,8,.08)';g.fillRect(Math.random()*1024,Math.random()*1024,3,3)}
 for(let j of [24,36,55,61]){g.strokeStyle=j<50?'#8f5726':'#174461';g.lineWidth=j===36?10:3;g.strokeRect(j,j,1024-j*2,1024-j*2)}
 for(let i=0;i<24;i++)for(let x of [44,980]){g.fillStyle=i%2?'#8a201c':'#2e5779';g.beginPath();g.arc(x,78+i*37,6,0,tau);g.fill()}
 sealAt(g,240,102,544,'#233c59')
 for(let j=0;j<11;j++){g.fillStyle=j%4?'#342618':'#912329';let x=886;while(x>(j===10?510:133)){let w=18+Math.random()*75;g.fillRect(x-w,450+j*40,w,3);x-=w+10}}
 })
 let sheet=add(new T.PlaneGeometry(1.34,1.85,36,32),paper)
 const paperVertices=sheet.geo.attributes.position
 for(let i=0;i<paperVertices.count;i++)paperVertices.setZ(i,.024*Math.sin(6*paperVertices.getX(i))+.018*Math.sin(paperVertices.getY(i)*5))
 sheet.geo.computeVertexNormals()
 let rolls=[-1,1].map(s=>{let m=add(null,0);cyl(wood,0,0,0,.059,1.67,.059,m).rotation.z=pi/2;cyl(cream,0,0,0,.077,1.36,.077,m).rotation.z=pi/2
 for(let x of [-.78,.78])ball(gold,x,0,0,.08,.096,.096,m)
 return m})
 moves.push(t=>{let k=.06+.94*(1-(1-Math.min(t/1.5,1))**3);sheet.scale.y=k;rolls.forEach((m,j)=>m.position.y=(j?1:-1)*k*.92)})
 }else if(id===5){
 cyl(gold,0,0,0,.91,.086,.91,root,96).rotation.x=pi/2
 for(let side of [-1,1]){
 let face=tex(g=>{
 g.fillStyle='#f4bf57';g.fillRect(0,0,1024,1024)
 for(let r of [394,410,470,488]){g.strokeStyle='#874717';g.lineWidth=6;g.beginPath();g.arc(512,512,r,0,tau);g.stroke()}
 for(let j=0;j<72;j++){let x=512+442*S(j*tau/72),y=512+442*C(j*tau/72);g.fillStyle='#995013';g.beginPath();g.arc(x,y,10,0,tau);g.fill();g.fillStyle='#ffed9f';g.beginPath();g.arc(x-3,y-3,8,0,tau);g.fill()}
 if(side===1){sealAt(g,198,350,635,'#ffec99');sealAt(g,191,341,635,'#693712')}
 else{g.font='bold 124px serif';g.fillStyle='#78400e';g.textAlign='center';g.fillText('استانبول',512,560);for(let y of [300,730]){g.save();g.translate(512,y);for(let j=0;j<8;j++){g.rotate(pi/4);g.fillRect(-13,15,26,70)}g.restore()}}
 })
 let m=disc(face,0,0,side*.046,.9);if(side===-1)m.rotation.y=pi
 ring(gold,0,0,side*.046,.907,.014,false,root,88)
 }
 }else if(id===6){
 const glow=ball(0xffbb39,0,-.17,0,.417,.41,.417,root,40)
 cyl(brass,0,.33,0,.22,.33,.365);cyl(gold,0,-.62,0,.31,.16,.22)
 for(let [r,y] of [[.36,.5],[.23,.17],[.4,0],[.42,-.22],[.31,-.47],[.31,-.7]])ring(gold,0,y,0,r,.026)
 for(let j=0;j<12;j++){
 let a=j*tau/12
 tube(brass,[[.22,.17],[.42,-.12],[.36,-.39],[.23,-.54]].map(([r,y])=>[r*S(a),y,r*C(a)]),.018)
 if(j%4===0){
 ring(gold,.42*S(a),.04,.42*C(a),.07,.019,false).rotateY(a)
 rod(gold,[.46*S(a),.07,.46*C(a)],[0,.95,0],.014)
 }
 }
 pearl(.302,.295,18,.035,green);ball(brass,0,.95,0,.068);pearl(.33,-.67,16)
 moves.push(t=>glow.col=(255<<16)|((174+Math.round(30*S(t*4)+13*S(t*8)))<<8)|55)
 }else if(id===8){
 box(wood,0,-.1,0,.89,1.46,.44);box(ink,0,-.39,.23,.55,.72,.05)
 for(let side of [-1,1]){
 cyl(gold,side*.4,-.14,.28,.044,1.36)
 for(let y of [-.8,.53])cyl(brass,side*.4,y,.28,.087,.1)
 ball(gold,side*.4,.66,.15,.058,.116,.058)
 }
 for(let y of [-.87,.58]){box(wood,0,y,0,1.11,.12,.66);box(gold,0,y+.056,0,1.14,.024,.68)}
 ball(wood,0,.56,0,.41,.31,.24);ball(gold,0,.93,0,.073)
 let pend=add(null,0,0,.2,.29);rod(gold,[0,0,0],[0,-.78,0],.014,pend)
 ball(gold,0,-.78,0,.124,.124,.04,pend)
 let dial=tex(g=>{g.fillStyle='#fff0ce';g.fillRect(0,0,1024,1024);g.fillStyle='#332217';g.textAlign='center';g.textBaseline='middle';g.font='bold 100px serif'
 for(let i=0;i<60;i++){let a=tau*i/60;g.fillRect(507+451*S(a),500-451*C(a),10,20);if(i%5===0)g.fillText(['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][i/5],512+345*S(a),515-345*C(a))}})
 ring(gold,0,.3,.35,.386,.044,false);disc(dial,0,.3,.35,.38)
 let hand=add(null,0,0,.3,.37)
 rod(ink,[0,0,0],[0,.29,0],.015,hand);rod(ink,[0,.30,.38],[-.18,.43,.38],.021);ball(gold,0,.3,.39,.033)
 moves.push(t=>{pend.rotation.z=.19*S(4*t);hand.rotation.z=-1-t*.1})
 }else if(id===9){
 for(let z of [-.09,0,.09])ring(gold,0,-.17,z,.62,.085,false,root,80)
 for(let s of [-1,1]){ball(brass,s*.43,.29,0,.18,.23,.185);gem(s*.49,.32,.16,.079,red)}
 cyl(gold,0,.46,0,.32,.24,.53);ring(gold,0,.58,0,.49,.041)
 pearl(.46,.656,22,.066);gem(0,.68,0,.39,green).scale.y=.76;ring(gold,0,.668,0,.37,.025)
 }
 else if(id===10||id===11){
 const stone=0xe7d8b8,slate=0x51656c
 function dome(x,y,z,r,finial){
 cyl(stone,x,y,z,r,r*.44,r,root,16)
 add(new T.SphereGeometry(r,18,8,0,tau,0,pi/2).scale(1,.83,1),lead,x,y+r*.22,z)
 if(finial){cyl(gold,x,y+r*1.16,z,.014,r*.46,.004);ball(gold,x,y+r*1.35,z,.018)
 for(let j=0;j<20;j++){let a=tau*j/20;box(blue,x+r*.995*S(a),y,z+r*.995*C(a),r*.12,r*.26,.012).rotation.y=a}}
 }
 function windows(x,y,z,w,n,side=false){
 for(let j=0;j<n;j++){let t=w*((j+.5)/n-.5)
 box(blue,x+(side?0:t),y,z+(side?t:0),side?.012:.035,.062,side?.035:.012)}
 }
 box(brass,0,-.52,0,1.58,.08,1.95);box(stone,0,-.47,0,1.54,.03,1.92)
 if(id===10){
 box(stone,0,-.22,-.37,1.18,.5,1.02)
 box(stone,0,.08,-.37,.78,.26,.81)
 dome(0,.307,-.37,.35,true)
 for(let s of [-1,1]){
 dome(0,.093,-.37+s*.346,.255,false)
 for(let i=0;i<4;i++)dome(s*.477,.053,-.75+.25*i,.117,false)
 for(let y of [-.3,-.17,-.05]){windows(s*.594,y,-.37,.97,9,true);windows(0,y,-.884,1.14,10);windows(0,y,.145,1.14,10)}
 for(let j=0;j<5;j++){
 let z=.22+j*.13;dome(s*.51,-.23,z,.07,false);cyl(stone,s*.5,-.35,z,.022,.21,.022,root,8)
 }
 for(let z of [.12,.8]){
 let tall=z<.5,h=tall?1.27:.95,x=s*.619,top=h-.44
 cyl(stone,x,-.44+h/2,z,.06,h,.036,root,12);cyl(slate,x,top+.128,z,.053,.27,0,root,12)
 for(let k=0;k<(tall?3:2);k++){
 let y=top-.09-k*.235;cyl(stone,x,y,z,.049,.048,.083,root,12);cyl(brass,x,y+.027,z,.084,.013,.084,root,12)
 }
 }
 }
 for(let j=-3;j<=3;j++){cyl(stone,j*.125,-.35,.8,.019,.23,.019,root,8);dome(j*.125,-.23,.8,.064,false)}
 dome(0,-.36,.47,.088,false);box(wood,0,-.349,.15,.13,.19,.04)
 }else{
 box(0x507158,0,-.447,0,1.4,.02,1.8)
 box(0xe5ca9e,0,-.43,0,.16,.02,1.7)
 for(let z of [-.68,.22])box(stone,0,-.42,z,1.15,.023,.1)
 for(let s of [-1,1]){
 box(stone,s*.58,-.32,-.05,.26,.25,1.58)
 box(lead,s*.58,-.172,-.05,.31,.06,1.63)
 windows(s*.446,-.32,-.05,1.5,12,true);windows(s*.711,-.32,-.05,1.5,12,true)
 box(stone,0,-.306,s*.78,1.5,.28,.18);box(lead,0,-.15,s*.78,1.54,.055,.22)
 windows(0,-.312,s*.875,1.3,12)
 let x=s*.175
 cyl(stone,x,-.18,.79,.096,.52,.081,root,10)
 cyl(slate,x,.237,.79,.104,.32,0,root,10)
 cyl(brass,x,.067,.79,.09,.024,.09)
 }
 box(wood,0,-.3,.879,.17,.22,.02);ball(wood,0,-.193,.879,.085,.085,.013)
 for(let j=0;j<8;j++){let z=-.6+.16*j;dome(.59,-.121,z,.078,false);cyl(stone,.59,.039,z,.035,.23,.024,root,8);cyl(slate,.59,.155,z,.036,.023)}
 box(stone,-.55,.099,-.398,.215,.6,.214);box(cream,-.55,.399,-.398,.246,.24,.246)
 for(let z of [-.27,-.525])windows(-.55,.397,z,.21,3)
 cyl(lead,-.55,.69,-.398,.21,.38,0,root,8)
 for(let j=0;j<3;j++)dome(-.47,-.109,-.15+j*.24,.12,false)
 for(let x of [-.25,.25])for(let z of [.4,-.17,-.52]){cyl(wood,x,-.35,z,.017,.19);cyl(0x20503d,x,-.192,z,.055,.32,0)}
 }
 }else{
 // Galley hull, spars and lateen canvas
 for(let j=0;j<21;j++){
 let x=(j-10)/10,z=.195*(1-x**4)+.025,y=-.32+.17*x**4
 box(wood,x,y,0,.105,.23,z*2);box(brass,x,y+.083,0,.108,.023,z*2+.014);box(0xb17e4f,x,y+.115,0,.107,.015,z*2)
 }
 for(let s of [-1,1]){
 for(let j=0;j<14;j++){
 let x=(j-7)*.106
 rod(brass,[x,-.19,s*.145],[x+.174,-.36,s*.567],.01)
 rod(wood,[x+.174,-.36,s*.567],[x+.21,-.4,s*.675],.019)
 }
 tube(gold,[[-1,.033,s*.034],[-.65,-.13,s*.18],[0,-.166,s*.23],[.65,-.13,s*.18],[1,.033,s*.034]],.015)
 }
 box(red,-.827,-.024,0,.33,.173,.27);box(gold,-.83,.078,0,.38,.034,.32)
 rod(wood,[.82,-.1,0],[1.24,.088,0],.024)
 for(let [x,h,w] of [[-.49,.55,.72],[.29,.87,1.02]]){
 rod(wood,[x,-.26,0],[x,h,0],.024)
 rod(gold,[x-w*.44,h+.05,0],[x+w*.57,-.09,0],.018)
 rod(brass,[x,h,0],[x+w*.68,-.15,.06],.006)
 for(let j=0;j<10;j++){
 let a=j/10,b=(j+1)/10,shape=[]
 for(let u of [a,b]){
 let xx=x+w*(u-.44),y=h-(h+.09)*u,z=.16*S(pi*u)
 shape.push(xx,y,z,xx,-.1+.08*S(pi*u),z+.04)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(shape,3));g.setIndex([0,1,2,1,3,2]);g.computeVertexNormals()
 let m=add(g,j===0||j===8?red:cream)
 moves.push(t=>m.scale.z=1+.22*S(t*2+x))
 }
 }
 }
 return {root,moves,id}
}
// Orthographic projection with a depth buffer, directional highlights and UV maps.
function renderer(el){
 const ctx=el.getContext('2d')
 let W,H,buf,pix,depth
 function tri(a,b,c,texture){
 const x1=b.X-a.X,x2=c.X-a.X,y1=b.Y-a.Y,y2=c.Y-a.Y,D=x1*y2-x2*y1
 if(Math.abs(D)<.001)return
 const x0=Math.max(0,Math.ceil(Math.min(a.X,b.X,c.X))),xe=Math.min(W-1,Math.floor(Math.max(a.X,b.X,c.X))),y0=Math.max(0,Math.ceil(Math.min(a.Y,b.Y,c.Y))),ye=Math.min(H-1,Math.floor(Math.max(a.Y,b.Y,c.Y)))
 for(let y=y0;y<=ye;y++)for(let x=x0;x<=xe;x++){
 let p=((x-a.X)*y2-(y-a.Y)*x2)/D,q=((y-a.Y)*x1-(x-a.X)*y1)/D,r=1-p-q
 if(p<0||q<0||r<0)continue
 let f=y*W+x,z=a.Z*r+b.Z*p+c.Z*q
 if(z<=depth[f])continue
 depth[f]=z
 let col=typeof texture==='number'?texture:texture[((a.u*r+b.u*p+c.u*q)&1023)+(((a.v*r+b.v*p+c.v*q)&1023)<<10)]
 let l=a.L*r+b.L*p+c.L*q,h=a.S*r+b.S*p+c.S*q
 l*=.987+.024*((((x*1543)^(y*3617))&255)/255)
 pix[f]=0xff000000|(Math.min(255,(col&255)*l+h))|(Math.min(255,((col>>8)&255)*l+h*.91)<<8)|(Math.min(255,((col>>16)&255)*l+h*.76)<<16)
 }}
 return function(scene,angle,tilt,zoom,t){
 let ratio=Math.min(1.65,840/el.clientWidth,850/el.clientHeight)
 let w=Math.round(el.clientWidth*ratio),h=Math.round(el.clientHeight*ratio);if(w<1||h<1)return
 if(W!==w||H!==h){W=el.width=w;H=el.height=h;buf=ctx.createImageData(W,H);pix=new Uint32Array(buf.data.buffer);depth=new Float32Array(W*H)}
 depth.fill(-20);pix.fill(0)
 const scale=Math.min(H*.385,W*.386)*zoom
 scene.moves.forEach(fn=>fn(t));scene.root.rotation.set(tilt,angle,0);scene.root.updateMatrixWorld()
 let point=V(),normal=V(),mat=new T.Matrix3()
 scene.root.traverse(m=>{
 let geo=m.geo;if(!geo)return
 const {position,normal:n,uv}=geo.attributes,idx=geo.index?.array,vertices=m.vs??=Array.from({length:position.count},()=>({}))
 let col=m.col,metal=col===gold||col===brass,glow=typeof col==='number'&&(col&0xff00ff)===0xff0037
 if(typeof col==='number')col=((col&255)<<16)|(col&65280)|(col>>16)
 mat.getNormalMatrix(m.matrixWorld)
 for(let i=0;i<position.count;i++){
 let a=vertices[i];point.fromBufferAttribute(position,i).applyMatrix4(m.matrixWorld);normal.fromBufferAttribute(n,i).applyMatrix3(mat).normalize()
 if(normal.z<0)normal.negate()
 let {x,y,z}=normal
 a.X=W*.5+scale*point.x;a.Y=H*.49-scale*point.y;a.Z=point.z
 a.u=uv?uv.getX(i)*1023:0;a.v=uv?(1-uv.getY(i))*1023:0
 a.L=glow?1.2:.36+.74*Math.max(0,-.52*x+.55*y+.66*z)+.27*Math.max(0,x)
 if(metal)a.L*=.82+.33*C(y*12+z*2)
 a.S=glow?55*z:(metal?204:93)*Math.pow(Math.max(0,-.33*x+.36*y+.872*z),50)+77*Math.pow(Math.max(0,.82*x+.2*y+.536*z),32)+25*Math.pow(1-z,3)
 }
 if(idx)for(let i=0;i<idx.length;i+=3)tri(vertices[idx[i]],vertices[idx[i+1]],vertices[idx[i+2]],col)
 else for(let i=0;i<vertices.length;i+=3)tri(vertices[i],vertices[i+1],vertices[i+2],col)
 })
 // Depth discontinuities create contact shadows in the software viewer.
 for(let y=5;y<H-5;y++)for(let x=5;x<W-5;x++){
 const f=x+y*W,z=depth[f]
 if(z< -10)continue
 let shadows=0
 for(const d of [4,-4,-4*W,4*W,2*W-3,-2*W-3]){
 const diff=depth[f+d]-z
 if(diff>.021&&diff<.26)shadows+=Math.min(.075,diff*.92)
 }
 if(shadows>0){
 const k=1-shadows,c=pix[f]
 pix[f]=0xff000000|((c&255)*k)|((((c>>>8)&255)*k)<<8)|((((c>>>16)&255)*k)<<16)
 }
 }
 ctx.putImageData(buf,0,0)
 }
}
window.museum=function(still){
 const catalog=EN?window.englishCatalog:baseCatalog
 const $=q=>document.querySelector(q),dialog=$('dialog')
 $('#view').innerHTML=`<div class="exhibit"><section class="stage">
 <video muted playsinline aria-hidden="true"></video><canvas id="model" tabindex="0"></canvas>
 <button id="placeAR" type="button">AR</button><span id="arNote" role="status"></span>
 <button id="full" aria-label="Tam ekran" title="Tam ekran"><svg><path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/></svg></button>
 <div class="rail"><button id="minus" aria-label="Uzaklaştır">−</button><button id="spin"></button><button id="plus" aria-label="Yakınlaştır">+</button></div>
 </section><article><div class="kicker">3D Müze</div>
 <select aria-label="Eser seç" id="pick">${catalog.map(([name],i)=>'<option value="'+i+'">'+(i+1)+' · '+name+'</option>').join('')}</select>
 <div aria-live="polite"><div id="era"></div><h2 id="heading"></h2><p id="desc"></p></div>
 <div class="listen"><button id="speak"></button><progress value="0" max="1" aria-label="Dinleme konumu"></progress></div>
 <div class="controls"><button id="back" class="round prev" aria-label="Önceki eser"><svg><use href="#next"/></svg></button><span id="counter"></span><button id="forth" class="round" aria-label="Sonraki eser"><svg><use href="#next"/></svg></button></div>
 <small>Temsili model · Döndürmek için sürükleyin.</small></article></div>`
 const el=$('#model'),audio=new Audio()
 let scene,id,angle,tilt,zoom,spin=!still,pointer,frame,clock=0,dirty=true,time,enter,closed=false
 const draw=display(el,renderer,()=>{dirty=true})
 audio.preload='none'
 function soundLabel(){if(!closed)$('#speak').innerHTML='<svg><path d="M3 14v-3a9 9 0 0 1 18 0v3M3 13h4v8H5a2 2 0 0 1-2-2zm18 0h-4v8h2a2 2 0 0 0 2-2z"/></svg>'+(audio.paused?tr('Sesli rehber','Audio guide'):tr('Duraklat','Pause'))}
 audio.onpause=audio.onplay=audio.onended=soundLabel
 audio.ontimeupdate=()=>{if(!closed)$('progress').value=audio.currentTime/audio.duration||0}
 $('#speak').onclick=()=>audio.paused?audio.play().catch(e=>{if(!closed&&e.name!=='AbortError')$('#speak').textContent=tr('Tekrar dene','Try again')}):audio.pause()
 function status(){$('#spin').textContent=spin?tr('Durdur','Stop'):tr('Otomatik döndür','Auto rotate')}
 function load(i){
 id=(i+13)%13;const [name,era,desc]=catalog[id]
 $('#heading').textContent=name;$('#desc').textContent=desc;$('#era').textContent=era;$('#pick').value=id;$('#counter').textContent=String(id+1).padStart(2,'0')+' / 13'
 el.setAttribute('aria-label',name+tr('. Yön tuşlarıyla döndürün.','. Use arrow keys to rotate.'))
 audio.pause();audio.src='sounds/'+(EN?'en':'')+id+'.mp3';$('progress').value=0;soundLabel()
 scene=build(id)
 angle=[.25,0,.2,-.25,-.06,-.24,.3,-.56,-.32,-.52,-.65,-.49,-.38][id]
 tilt=[.14,1.08,.14,.12,.02,.08,.08,.16,.12,.32,.45,.52,.25][id]
 zoom=[1,1,1,.96,1,1,1.1,1,1,1,.84,.83,.9][id]
 time=still||!spin?2:0;enter=still?1:0;dirty=true;status()
 }
 function animate(now){
 if(closed)return
 const dt=Math.min(.09,(now-clock)/1000)
 if(dirty||((spin||enter<1)&&dt>.033)){
 if(spin){time+=dt;angle+=dt*(id===5?.68:id===4?.11:.28)}
 enter=Math.min(1,enter+dt*1.6)
 draw(scene,angle-.34*(1-enter)**3,tilt,zoom*(1-.22*(1-enter)**3),time)
 dirty=false;clock=now
 }
 frame=requestAnimationFrame(animate)
 }
 $('#pick').onchange=e=>load(+e.target.value)
 $('#back').onclick=()=>load(id-1);$('#forth').onclick=()=>load(id+1)
 $('#spin').onclick=()=>{spin=!spin;if(!spin&&id===4){time=2;dirty=true}status()}
 $('#full').onclick=async()=>{
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(!dialog.classList.contains('expanded')&&document.documentElement.requestFullscreen){
 try{await document.documentElement.requestFullscreen();resize();return}catch{}
 }
 dialog.classList.toggle('expanded');resize()
 }
 function resize(){if(closed)return;let on=dialog.classList.contains('expanded')||!!document.fullscreenElement
 $('#full').title=on?tr('Tam ekrandan çık','Leave full screen'):tr('Tam ekran','Full screen');$('#full').setAttribute('aria-label',$('#full').title);dirty=true}
 document.addEventListener('fullscreenchange',resize)
 const obs=new ResizeObserver(resize);obs.observe(el)
 function mag(d){zoom=Math.max(.48,Math.min(2.2,zoom+d));dirty=true}
 $('#plus').onclick=()=>mag(.16);$('#minus').onclick=()=>mag(-.16)
 function turn(x,y){if(id===4)time=2;spin=false;angle+=x;tilt=Math.max(-1.55,Math.min(1.55,tilt+y));dirty=true;status()}
 el.onpointerdown=e=>{pointer=e;el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(pointer){turn((e.clientX-pointer.clientX)*.013,(e.clientY-pointer.clientY)*.012);pointer=e}}
 el.onlostpointercapture=()=>pointer=null
 el.onkeydown=e=>{let v={ArrowUp:[0,-.15],ArrowDown:[0,.15],ArrowLeft:[-.2,0],ArrowRight:[.2,0]}[e.key];if(v){e.preventDefault();turn(...v)}}
 load(0);frame=requestAnimationFrame(animate)
 return ()=>{closed=true;draw.destroy();audio.pause();obs.disconnect();cancelAnimationFrame(frame);document.removeEventListener('fullscreenchange',resize);dialog.classList.remove('expanded');if(document.fullscreenElement)document.exitFullscreen()}
}
window.vasePreview=el=>{
 const draw=renderer(el),vase=build(0)
 return (rotation,tilt)=>draw(vase,rotation,tilt,.98,0)
}
