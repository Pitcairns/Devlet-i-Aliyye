import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import {Water} from 'three/examples/jsm/objects/Water.js'
const root='horizons/bosphorus/', P=Math.PI, sin=Math.sin, cos=Math.cos
const clip=(x,l,h)=>Math.max(l,Math.min(x,h))
const cream=0xffecc8,dark=0x3c291f,iron=0x332f2c,brass=0xb78439,ochre=0xc28b52,brick=0xb85534,lead=0x5a7072,teal=0x266363,light=0xfff4e3,red=0xb52c1e,water=0x29696c
const palette=[0xffe6bc,0xf7edd9,0xedc392,0xb3674c,0x89b6ac,0xe9a974,0xc3b89e,0xd08e75]
function sceneBuilder(textures,era,winter,wet,strait=false,marketReady=false,seed=7877){
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const pick=a=>a[Math.floor(random()*a.length)]
 const shapes={
   cube:new T.BoxGeometry(),round:new T.SphereGeometry(.5,10,7),fruit:new T.IcosahedronGeometry(.5,0),
   dome:new T.SphereGeometry(.5,24,10,0,P*2,0,P/2),pillar:new T.CylinderGeometry(.5,.5,1,10),
   taper:new T.CylinderGeometry(.38,.5,1,12),pot:new T.CylinderGeometry(.5,.31,1,12),
   point:new T.CylinderGeometry(.025,.5,1,12),roof:new T.CylinderGeometry(.1,.708,1,4,1,false,P/4),
   ring:new T.TorusGeometry(.44,.06,6,16),plane:new T.PlaneGeometry()
 }
 const batches=new Map(),swatches=new Map(),pt=new T.Vector3(),rot=new T.Quaternion(),m=new T.Matrix4(),normal=new T.Matrix3(),sz=new T.Vector3(),euler=new T.Euler()
 function item(g,c,x,y,z,w,h,d,k='solid',rz=0,rx=0,ry=0){
  if(!batches.has(k))batches.set(k,{p:[],n:[],c:[],u:[],i:[]})
  const b=batches.get(k),id=b.p.length/3,geo=shapes[g]
  const {position,normal:ns,uv}=geo.attributes,idx=geo.index?.array
  const shade=swatches.get(c)||new T.Color(c);swatches.set(c,shade)
  m.compose(pt.set(x,y,z),rot.setFromEuler(euler.set(rx,ry,rz,'YXZ')),sz.set(w,h,d))
  normal.getNormalMatrix(m)
  const tint=1-random()*.08
  for(let n=0;n<position.count;n++){
   pt.fromBufferAttribute(position,n).applyMatrix4(m)
   b.p.push(pt.x,pt.y,pt.z)
   const dim=ns.getX(n)?[d,h]:ns.getY(n)?[w,d]:[w,h]
   pt.fromBufferAttribute(ns,n).applyNormalMatrix(normal)
   b.n.push(pt.x,pt.y,pt.z)
   const v=tint*(.94+.12*position.getY(n))
   b.c.push(shade.r*v,shade.g*v,shade.b*v)
   const size=k==='stone'?2.8:k==='wood'?2.5:k==='block'?5:k==='plaster'?6:0
   b.u.push(uv.getX(n)*(size?dim[0]/size:1),uv.getY(n)*(size?dim[1]/size:1))
   if(!idx)b.i.push(n+id)
  }
  if(idx)for(const n of idx)b.i.push(n+id)
 }
 const box=(...a)=>item('cube',...a),ball=(...a)=>item('round',...a)
 const cyl=(c,x,y,z,w,h,k)=>item('pillar',c,x,y,z,w,h,w,k)
 function finish(target,shadows=true){
  for(const [k,b] of batches){
   const geo=new T.BufferGeometry()
   for(const [label,key,v] of [['position','p',3],['normal','n',3],['uv','u',2],['color','c',3]])geo.setAttribute(label,new T.Float32BufferAttribute(b[key],v))
   geo.setIndex(b.i)
   const mesh=new T.Mesh(geo,textures[k])
   mesh.castShadow=shadows&&k!=='stone'&&k!=='glow'
   mesh.receiveShadow=true
   target.add(mesh)
  }
  batches.clear()
  return target
 }
 const snow=c=>winter?0xf0f1ee:c
 function roof(x,y,z,w,d){
   box(dark,x,y,z,w+.14,.19,d+.14)
   item('roof',snow(pick([brick,0x9e4428,0xc77448])),x,y+.77,z,w,1.56,d)
 }
 function minaret(x,y,z,h){
   cyl(cream,x,y+h*.38,z,1.45,h*.76,'block')
   for(const f of [.52,.68]){
    item('pot',cream,x,y+h*f,z,2.4,.85,2.4)
    cyl(ochre,x,y+h*f+.5,z,2.44,.15)
    cyl(cream,x,y+h*f+.96,z,2.35,.8)
   }
   item('point',lead,x,y+h*.88,z,1.85,h*.24,1.85)
   ball(brass,x,y+h,z,.65,1.1,.65)
 }
 function mosque(x,y,z,r,spires,church){
   const wall=church?0xd89a77:0xe9bf91
   const arch=(a,b,f,v)=>{
    cyl(wall,a,b+v*.85,f,v*2,v*1.7,'block')
    cyl(cream,a,b+v*1.63,f,v*2.08,v*.12)
    item('dome',snow(lead),a,b+v*1.69,f,v*2.07,v*1.6,v*2.07)
    for(let i=0;i<20;i++){
     const t=i*P/10
     box(0x424744,a+v*sin(t),b+v*1.43,f+v*cos(t),v*.12,v*.25,v*.07,'solid',0,0,t)
    }
   }
   box(wall,x,y+r*.59,z,r*2.52,r*1.18,r*2.52,'block')
   arch(x,y+r*.5,z,r)
   for(let i=-1;i<=1;i+=2){
    arch(x+r*1.12*i,y+r*.18,z,r*.68)
    arch(x,y+r*.18,z+r*1.12*i,r*.68)
    for(let j=-1;j<=1;j+=2){
     arch(x+r*i,y,z+r*j,r*.49)
     if(spires===4||(i<0&&spires===2)||(i<0&&j>0&&spires===1))minaret(x+r*1.55*i,y,z+r*1.55*j,r*4.28)
    }
   }
   cyl(brass,x,y+r*3.1,z,.21,2.7)
   if(era===0&&church)box(brass,x,y+r*3.1+.4,z,1.7,.26,.26)
   else ball(brass,x,y+r*3.1+.6,z,.9,1.5,.9)
 }
 function spire(x,y,z,r){
  item('taper',0xd6c6b3,x,y+r*1.75,z,2*r,3.5*r,2*r,'block')
  cyl(0xcdac88,x,y+r*3.5,z,r*1.9,1.6*r,'block')
  for(let i=0;i<18;i++){
   const a=i/9*P
   box(iron,x+r*.94*sin(a),y+3.89*r,z+r*.94*cos(a),r*.135,r*.435,r*.05,'solid',0,0,a)
  }
  cyl(cream,x,y+r*3.5,z,r*2.16,.65)
  if(era!==4)item('point',snow(lead),x,y+r*5.2,z,2.18*r,1.96*r,2.18*r)
  else cyl(lead,x,y+r*4.28,z,r*2,.7)
 }
 function town(scene){
  // Rising banks on either side of the inlet. Landmarks deliberately compressed.
  for(let j=0;j<7;j++){
   let x0=109+j*12
   for(let i=-18;i<18;i++){
    const z=i*11,base=2+j*3+sin(z/32)*j*.88
    box(0x6a7645,x0,base/2-1,z,13,base+2,11.1)
    if((i===0&&j<3)||random()<.11)continue
    if(Math.hypot(x0-137,z+49)<22||Math.hypot(x0-145,z-77)<22)continue
    const h=(era===5?9:4)+random()*(era===5?10:4)
    box(pick(palette),x0,base+h/2,z,10,h,9.5)
    roof(x0,base+h,z,10.5,10)
    if(!j)for(let k=-1;k<=1;k++)box(0x303c44,x0-5.01,base+h-1.6,z+k*2,.05,1.4,.9)
   }
  }
  for(let i=-20;i<16;i++){
   const x=i*10+12,y=1+Math.max(0,7-Math.abs(i))*1.42
   box(0x666d4c,x,y*.5-1,-109,10.1,y+2,66)
   box(0xbdad91,x,2.3,-77,10.1,5,3,'block')
   if(i%3===0)box(0xc4bda9,x,3.6,-76,5,7.6,5,'block')
   for(let j=0;j<4;j++){
    const z=-84-j*11,b=y+1+j*2
    if(Math.hypot(x-24,z+103)<24)continue
    box(pick(palette),x,b/2,z,9.6,b,9)
    roof(x,b,z,9.95,9.8)
   }
  }
  mosque(24,9,-103,10,era<1?0:era===1?1:4,true)
  if(era>=2)mosque(137,11,-49,12,4,false)
  if(era>=3)mosque(145,13,77,10,2,false)
  spire(-38,6,-13,7.2)
  box(0x69714d,-55,0,0,91,9,175)
  for(let i=-14;i<=14;i++){
   let x=i*10,y=7+random()*11
   box(pick(palette),x,y/2,112,9.7,y,22)
   roof(x,y,112,10,23)
   if(era===5)box(0x908879,208,y*1.1,x,18,y*2.2,9)
  }
  if(era>=4){
   box(0x574b39,55,1.1,60,101,2.2,8)
   box(cream,55,2.35,60,101,.46,8.5)
   for(let i=13;i<=104;i+=10)cyl(0x594734,i,0,60,2,4.6)
  }
  finish(scene,false)
  box(winter?0xf6f5f2:0xfff1de,-3,-.61,0,18,1.2,135,'stone')
  box(0xa58a65,5.75,-.53,0,.65,1.2,137,'block')
  for(let z=-60;z<60;z+=3)box(0x48352a,5.75,.075,z,.66,.01,.025)
  for(const z of [-8,24]){
   box(0xd7b497,15,-.21,z,19,.4,6,'wood')
   for(let n=6.5;n<=24.5;n+=3)for(const s of [-1,1]){
    cyl(0x785638,n,-.68,z+s*2.86,.35,2.7,'wood')
    for(let h=.28;h<.47;h+=.06)cyl(0xb59062,n,h,z+s*2.86,.387,.055)
   }
  }
  for(let z=-53;z<54;z+=7.7)house(z)
  for(let z=-48;z<=48;z+=12){
   if(Math.abs(z+8)>4&&Math.abs(z-24)>4){
    cyl(iron,5.65,.24,z,.19,.54)
    cyl(iron,5.65,.48,z,.32,.11)
    if(era>=3){
     cyl(iron,5,2,z,.088,4);cyl(iron,5,.36,z,.25,.72)
     cyl(brass,5,3.93,z,.35,.08)
     item('pot',0xffecb4,5,4.23,z,.41,.62,.41,'glow')
     item('point',iron,5,4.63,z,.58,.23,.58)
    }
   }
  }
  finish(scene)
 }
 function house(z){
   const h=(era>=4?3:2)+(random()>.6?1:0),shade=pick(palette),w=7.6
   box(0xd0bdaa,-11,1.62,z,8,3.24,w,'block')
   box(0x866447,-6.98,1.35,z,.12,2.7,1.18,'wood')
   box(dark,-6.93,2.76,z,.15,.17,1.38)
   for(let i=1;i<h;i++){
     const y=i*3+1.6,xf=era===5?-6.65:-6.4
     box(shade,xf-4,y,z,8,3,w,'plaster')
     box(dark,xf,y-1.4,z,.38,.22,w,'wood')
     for(let q=-1;q<=1;q+=2){
      box(dark,xf,y,z+q*3.71,.19,3.04,.16,'wood')
      if(i===1)box(0x593e28,xf-.18,y-1.86,z+q*3.42,.155,1.2,.12,'wood',-.71)
     }
     for(const m of [-2.7,-1,1,2.7]){
      box(dark,xf+.06,y,z+m,.19,1.99,1.21,'wood')
      box(random()<.15?0xf5bd6d:0x36474c,xf+.165,y,z+m,.024,1.75,1,'glass')
      box(cream,xf+.21,y,z+m,.065,.09,1.09)
      box(cream,xf+.21,y,z+m,.065,1.78,.036)
      box(0x64371f,xf+.16,y-.99,z+m,.455,.14,1.35,'wood')
      if(era<4)for(let j=0;j<4;j++)box(0xa16940,xf+.23,y-.81+.1*j,z+m,.05,.058,1.04)
     }
   }
   roof(-10.2,h*3+.19,z,9.7,8)
   box(0xb68b6b,-9,h*3+1.2,z+2,1.05,2.4,1.12,'block')
   if(random()<.21&&Math.abs(z-.9)>1){
    for(const s of [-1,1]){
     const x=-5.3
     cyl(0x5c4832,x,2.04,z+s*2.3,.32,4.08,'wood')
     for(let n=0;n<9;n++){
      const a=n*P*.25
      item('fruit',winter?0x9da292:pick([0x3b5931,0x617138,0x5e7723]),x+cos(a)*.95,4.6+random()*2,z+s*2.3+sin(a),2.6,2.8,2.7)
     }
    }
    return
   }
   const awning=pick([0xc54c29,0xa44942,teal,0x9d6723])
   for(const s of [-1,1]){
    box(0x774827,-3.74,1.26,z+s*2.78,.1,2.52,.1,'wood')
    box(0x825a37,-5.27,2.7,z+s*2.8,3.61,.086,.099,'wood',-.198)
   }
   for(let p=-6;p<=6;p++){
    let tint=p%2?awning:cream
    box(tint,-5.22,2.76,z+p*.47,3.75,.06,.47,'solid',-.208)
    box(tint,-3.396,2.27,z+p*.47,.05,.24,.47)
    ball(tint,-3.4,2.11,z+p*.47,.06,.18,.47)
   }
   box(light,-4.39,.42,z,1.22,.84,5.78,'wood')
   box(ochre,-4.39,.86,z,1.34,.075,5.95,'wood')
   for(let j=-2;j<=2;j++){
    if(marketReady&&Math.abs(z-.9)<1&&Math.abs(j)<2)continue
    const zz=z+j*1.11,fruit=pick([0xea9d25,0x912522,0xa4a737,0xb14b2d,0x5a3358])
    item('pot',0xc68b55,-4.38,1.01,zz,.95,.27,.95,'wood')
    for(let p=0;p<29;p++){
     const a=p*2.4,r=Math.sqrt(p)*.078
     item('fruit',fruit,-4.38+cos(a)*r,1.42-.56*r,zz+sin(a)*r,.193,.18,.19)
    }
   }
   for(let k=0;k<6;k++){
    const c=pick([teal,cream,ochre,0x963735])
    box(c,-6.25,1.67,z+1.4+k*.22,.15,1.95,.21)
    for(let q=0;q<3;q++)box(brass,-6.15,.88+.115*q,z+1.4+k*.22,.05,.05,.22)
   }
 }

 function walker(n){
   const group=new T.Group(),coat=pick([teal,0x704638,0x4d6352,0xb67e3a,0x344263,0x985140,0x313347]),skin=pick([0xc78e6a,0xd39872,0xa2735b])
   const adult=era<4
   ball(skin,0,1.54,0,.26,.33,.278)
   cyl(skin,0,1.38,0,.126,.18)
   ball(0x352b2a,0,1.596,-.05,.268,.256,.23)
   ball(skin,0,1.535,.135,.048,.048,.04)
   if(era<4){
    item('pot',coat,0,1.7,-.015,.266,.245,.266)
    ball(n%3?cream:0x9a6a40,0,1.655,0,.345,.168,.346)
   }else if(era===4)cyl(red,0,1.691,0,.277,.162)
   else if(n%2)ball(0x302822,0,1.66,0,.326,.187,.325)
   item('pot',coat,0,1.108,0,.438,.554,.277)
   item('taper',coat,0,adult?.66:.769,0,.498,adult?.49:.22,.334)
   cyl(dark,0,.923,0,.379,.095)
   if(adult)box(ochre,0,1.15,.127,.046,.33,.012)
   box(coat,0,1.31,0,.456,.125,.178)
   const torso=finish(new T.Group());group.add(torso)
   const arms=[],legs=[]
   for(const s of [-1,1]){
    cyl(coat,0,-.243,0,.121,.494)
    ball(skin,0,-.558,0,.112,.156,.121)
    const arm=finish(new T.Group());group.add(arm);arms.push(arm)
    arm.position.set(s*.23,1.316,0);arm.rotation.z=s*.094
    cyl(0x3c3934,0,-.39,0,.168,.641)
    ball(dark,0,-.708,.04,.162,.13,.282)
    const leg=finish(new T.Group());group.add(leg);legs.push(leg)
    leg.position.set(s*.108,.782,0)
   }
   const side=n%2?1:-1,scale=.938+random()*.15,speed=(.87+random()*.45)
   group.scale.setScalar(scale)
   group.position.x=[-2.64,2.44,-1.98,3.8][n%4]+random()*.21
   group.rotation.y=side<0?P:0
   group.tick=t=>{
    const f=t*5.45*speed+13*n
    group.position.z=side*((t*speed+16.27*n+1)%91-45.5)
    torso.position.y=Math.abs(cos(f))*.03
    legs.forEach((v,i)=>{v.rotation.x=sin(f+i*P)*.39;arms[i].rotation.x=-v.rotation.x*.89})
   }
   return group
 }
 function carriage(){
   const group=new T.Group(),legs=[],wheels=[]
   if(era===5){
    box(cream,0,.747,0,1.55,1.09,2.35)
    box(0x2d5958,0,1.385,0,1.46,.65,2.24)
    box(teal,0,1.755,0,1.6,.18,2.46)
    for(const d of [-1,1]){
     box(ochre,0,1.035,d*1.186,1.55,.137,.04)
     for(const j of [-1,1])box(light,d*.717,1.288,j*1.108,.066,.991,.085)
    }
   }else{
    box(0xa48663,0,.535,-.67,1.36,.18,1.73,'wood')
    for(let i=0;i<3;i++){
     for(const s of [-1,1]){
      box(ochre,s*.6,.738+i*.124,-.67,.1,.094,1.67,'wood')
      box(0x9c5e28,0,.738+i*.124,-.67+s*.826,1.256,.094,.1,'wood')
     }
    }
    for(let i=-1;i<=1;i++)item('pot',0xc58a44,0,1.035,-.67+i*.51,.6,.724,.577,'wood')
    const fur=0x77412b
    ball(fur,0,1.173,1.42,.619,.753,1.57)
    item('round',fur,0,1.567,1.97,.377,1.027,.511,'solid',0,.52)
    item('round',fur,0,1.778,2.268,.294,.396,.738,'solid',0,.736)
    ball(0x342221,0,1.532,2.524,.227,.259,.303)
    item('round',dark,0,1.68,1.798,.179,.789,.122,'solid',0,.59)
    for(const s of [-1,1]){
     ball(iron,s*.141,1.823,2.31,.048,.046,.062)
     ball(dark,s*.105,2.026,2.107,.086,.221,.102)
     box(dark,.34*s,1.2,1.688,.06,.432,.094)
     box(ochre,.335*s,.868,.866,.067,.067,2.26,'solid',0,-.195)
     box(dark,.154*s,1.746,2.363,.017,.399,.046,'solid',0,.71)
    }
    item('round',dark,0,.942,.663,.135,.942,.12,'solid',0,.316)
    finish(group)
    for(const s of [-1,1])for(const k of [-1,1]){
      ball(fur,0,-.17,0,.158,.64,.26)
      cyl(0x643a25,0,-.66,0,.096,.68)
      ball(dark,0,-1,.01,.141,.15,.187)
      const leg=finish(new T.Group())
      group.add(leg);leg.position.set(s*.19,1.084,1.39+k*.512);legs.push(leg)
    }
   }
   finish(group)
   for(const s of [-1,1])for(const n of [-1,1]){
    const wide=era===5?.564:.888
    item('ring',iron,0,0,0,wide,wide,wide)
    if(era===5)item('pillar',dark,0,0,0,.5,.195,.5,'solid',0,P*.5)
    for(let i=0;i<5;i++)box(ochre,0,0,0,.044,wide*.91,.06,'solid',i*P*.2)
    item('pillar',iron,0,0,0,.16,.212,.16,'solid',0,P*.5)
    const wheel=finish(new T.Group());group.add(wheel);wheels.push(wheel)
    wheel.position.set(s*(era===5?.77:.75),wide/2,era===5?n*.81:-.67+n*.558)
    wheel.rotation.y=P/2
   }
   group.position.x=.17
   group.tick=t=>{
    const d=t*(era===5?2.54:1.55)
    group.position.z=(d+34)%103-51.5
    wheels.forEach(w=>w.rotation.x=d*2.35)
    legs.forEach((leg,i)=>leg.rotation.x=sin(d*4.2+[0,P,P,0][i])*.34)
   }
   return group
 }
 // A compressed view of the narrows, with Rumeli to the west and Anadolu to the east.
 function narrows(land){
  const base=(side,z)=>64+9*cos(z*.043+side)+side*7*sin(z*.029)
  for(const s of [-1,1]){
   for(let j=-19;j<=19;j++){
    const z=j*9,shore=base(s,z)
    for(let n=0;n<6;n++){
     const x=s*(shore+n*15),y=2+n*(4.4+1.6*sin(s+z*.037))+2.6*sin(n*.5)
     box(winter?0xcad3cf:0x667451,x,y/2-2,z,19,y+3,10)
     if(Math.abs(z)<29&&n<3)continue
     if(n<3&&random()<(era===5?.96:era>=2?.46:.16)){
      const h=4+random()*(era===5?9:4)
      box(pick(palette),x,y-.5+h/2,z,9,h,7.8,'plaster')
      roof(x,y-.5+h,z,10.3,8.4)
      for(let k=-1;k<=1;k++)box(0x495151,x-s*4.54,y+h-2.5,z+k*2,.1,1.58,1,'glass')
     }else{
      for(let k=-1;k<=1;k++)item('fruit',winter?0xc0caca:pick([0x264731,0x435936,0x65713e,0x344c39]),x+k*4,y+1,z+k*2.7,10,7+random()*11,9)
     }
    }
   }
   const stone=0xc4afa0,wall=base(s,0)-5
   function tower(x,z,h,w){
    cyl(stone,x,h/2,z,w,h,'block');cyl(ochre,x,h-.4,z,w+.45,.62)
    for(let m=0;m<14;m++){
     const a=m*P/7
     box(stone,x+w*.44*sin(a),h+.45,z+w*.44*cos(a),1.25,1.12,1.35,'block',0,0,a)
    }
    if(era<4)item('point',snow(lead),x,h+3.1,z,w+1,7,w+1)
   }
   for(let j=-2;j<=2;j++){
    const z=j*10
    box(stone,s*wall,4.35,z,3.8,11,10.2,'block')
    for(let n=-2;n<=2;n++)box(stone,s*wall,10.5,z+n*2,3.9,1.4,1.12,'block')
   }
   for(const a of [-1,1]){
    tower(s*wall,23*a,s<0?17:13,8)
    for(let i=1;i<8;i++)box(stone,s*(wall+i*4),5+i*.68,(23-i*2.9)*a,4.2,12+i*1.35,5,'block')
   }
   tower(s*(wall+32),0,s<0?32:25,13)
   if(s<0)tower(s*wall,0,21,11)
   if(era===5){
    for(const k of [-1,1])box(0x9b9d98,s*69,35,-86+6*k,3.2,70,2.4)
    for(let j=0;j<4;j++)box(0x9b9d98,s*69,23+j*15,-86,3.5,2,14)
    box(0x777979,0,34,-86,156,2,13)
   }
  }
  finish(land,false)
 }
 function boat(index){
   const group=new T.Group(),old=era<4
   item('pot',index%2?0x392b24:0x46555a,0,.28,0,3.94,1.81,10.6,'wood')
   item('pillar',ochre,0,1.18,0,4,.1,10.67)
   item('pillar',dark,0,1.1,0,4,.074,10.67)
   if(old){
    cyl(0x784c32,0,4.87,0,.149,8)
    for(const s of [-1,1]){
     for(let j=-4;j<=4;j++){
      const radius=1.94*Math.sqrt(1-(j/5.3)**2)
      box(dark,s*radius,1.42,j,.06,.47,.074)
      box(ochre,s*radius,1.69,j,.085,.068,1.11,'wood',0,0,-s*j*.095)
     }
     item('cube',dark,s*.86,5,0,.045,7.8,.044,'solid',s*.224)
    }
    if(index%2){
     cyl(dark,0,3.95,-3,.134,6.1)
     for(let k=0;k<12;k++)box(0xead8b4,.37*sin(k*.25),6.55-k*.357,-3.88+k*.08,.1,.38,.35+k*.176)
    }
    const cloth=cream
    for(let i=0;i<14;i++){
     const a=i/14,w=(.12+.88*a)*4.76
     box(cloth,.34+.61*sin(P*a),8.447-6.47*a,.456*(4.76-w),.089,.51,w)
    }
    box(dark,.369,1.996,0,.085,.079,5.63)
    box(dark,.369,5.36,2.21,.085,6.97,.085)
    box(brick,.122,8.35,-.65,.042,.62,1.32)
   }else{
    box(cream,0,1.864,0,3.04,1.327,6.55)
    box(lead,0,2.58,0,3.42,.168,7.53)
    box(cream,0,2.995,1.44,2.535,1.093,3.348)
    box(dark,0,3.54,1.44,2.85,.176,3.73)
    for(const s of [-1,1]){
     for(let j=-4;j<=4;j++)box(iron,1.522*s,2.086,j*.66,.075,.55,.49)
     box(iron,s*1.273,3.063,1.44,.064,.488,2.643)
    }
    cyl(brass,0,3.78,-1.32,.862,2.54);cyl(iron,0,4.958,-1.32,.889,.52)
   }
   finish(group)
   const r=.97+index*.134
   group.scale.set(r,r,r)
   group.rotation.y=index%2?P:0
   group.position.x=(strait?[-29,-11,13,31]:[34,48,70,89])[index]
   group.tick=t=>{
    group.position.z=(((index*37+t*(.98+index*.21)+29)%108)-54)*(index%2?-1:1)-9
    if(strait)group.position.z=((index*48+t*(1.93+index*.17)+67)%220-110)*(index%2?-1:1)
    group.position.y=-1.396+sin(.73*t+index)*.09
    group.rotation.z=cos(.69*t+index)*.043
   }
   return group
 }
 const moving=[]
 const land=new T.Group()
 if(strait)narrows(land)
 else{
  town(land)
  moving.push(carriage())
  for(let n=0;n<17;n++)moving.push(walker(n))
 }
 for(let i=0;i<4;i++)moving.push(boat(i))
 moving.forEach(el=>{el.tick(0);land.add(el)})
 Object.values(shapes).forEach(s=>s.dispose())
 return {land,moving}
}
function soundscape(){
 const C=window.AudioContext||window.webkitAudioContext
 if(!C)return
 const ctx=new C(),master=ctx.createGain(),waves=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate)
 master.connect(ctx.destination);master.gain.value=.5
 const a=waves.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(.69+.26*cos(i*2*P/a.length))
 const src=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),low=ctx.createGain()
 src.buffer=waves;src.loop=true;src.connect(bp);bp.type='lowpass';bp.frequency.value=680;low.gain.value=.35;bp.connect(low);low.connect(master);src.start()
 function note(freq,end,power,len,offset=0){
  const tone=ctx.createOscillator(),gain=ctx.createGain(),start=ctx.currentTime+offset
  tone.frequency.setValueAtTime(freq,start);tone.frequency.exponentialRampToValueAtTime(end,start+len)
  gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(power,start+.01)
  gain.gain.exponentialRampToValueAtTime(.0001,start+len)
  tone.connect(gain);gain.connect(master);tone.start(start);tone.stop(start+len)
 }
 const voices=[0,1,2,3].map(i=>new Audio(root+'call'+i+'.mp3'))
 ctx.resume().catch(()=>{})
 let count=0,x=0,e=0
 const timer=setInterval(()=>{
  count++
  if(count%9===1&&x<6&&e>=1){
   const el=voices[(count%4)]
   el.volume=e<4?.27:.16
   el.play().catch(()=>{})
  }
  if(count%2===0&&e<5&&x<5){
   for(const d of [0,.16,.51,.68])note(240,83,.051,.123,d)
  }
  if(count%11===5){note(912,526,.022,.78);note(1020,681,.024,.52,.7)}
  if(count%19===16&&e>=4){note(115,117,.058,2.4);note(171,170,.04,2.3)}
 },1120)
 return {
  set(i,v,rain){x=v;e=i;bp.frequency.setTargetAtTime(rain?3600:575,ctx.currentTime,.25);low.gain.setTargetAtTime(rain?.34:v>6?.53:.27,ctx.currentTime,.25)},
  close(){clearInterval(timer);voices.forEach(v=>v.pause());ctx.close().catch(()=>{})}
 }
}
function weatherDrops(scene,weather){
 const snow=weather===3,positions=new Float32Array(660*3)
 for(let i=0;i<positions.length;i++)positions[i]=Math.random()
 const geo=new T.BufferGeometry(),mat=new T.PointsMaterial({color:0xffffff,size:snow?.058:.032,transparent:true,opacity:snow?.82:.55})
 geo.setAttribute('position',new T.BufferAttribute(positions,3))
 const points=new T.Points(geo,mat)
 points.frustumCulled=false;scene.add(points)
 return {
  move(cam,t){
   points.position.copy(cam.position)
   for(let i=0;i<positions.length;i+=3){
    positions[i]=sin(i*71432.1)*12+cos(t*.55+i)*.44
    positions[i+1]=9-((i*.193+t*(snow?1.39:11))%12)
    positions[i+2]=cos(i*472.34)*11
   }
   geo.attributes.position.needsUpdate=true
  },
  remove(){scene.remove(points);geo.dispose();mat.dispose()}
 }
}
function mats(load,draw){
 const opts={},textures={}
 const tex=(name,srgb=true)=>{
  const t=load.load(root+name+'.webp',()=>{draw()});t.wrapS=t.wrapT=T.RepeatWrapping
  t.anisotropy=4
  if(srgb)t.colorSpace=T.SRGBColorSpace
  textures[name]=t
  return t
 }
 for(const k of ['stone','wood','plaster','block'])opts[k]={map:tex(k)}
 opts.stone.normalMap=tex('normal',false)
 opts.stone.normalScale=new T.Vector2(.67,.67)
 opts.solid={};opts.glass={roughness:.19,metalness:.18,emissive:0x161b22};opts.glow={emissive:0xff9a27}
 for(const k in opts)opts[k]=new T.MeshStandardMaterial({roughness:.82,vertexColors:true,...opts[k]})
 const sky=new T.Mesh(new T.SphereGeometry(325,64,32),new T.MeshBasicMaterial({side:T.BackSide,map:tex('clouds'),fog:false}))
 sky.scale.x=-1;sky.material.side=T.BackSide
 return {opts,sky,textures}
}
function waterPlane(sun,low){
 const l=128,data=new Uint8Array(l*l*4)
 for(let i=0;i<l*l;i++){
  const u=(i%l)*2*P/l,v=(i/l|0)*2*P/l
  data[4*i]=128+18*sin(14*u+1.6*v+sin(v)*3)+12*cos(u*21+v*12)+11*sin(v*4+u*5)
  data[4*i+1]=128+22*cos(v*22+u*5+sin(u*3))+24*cos(v*9+u*2)+7*sin(v*13+u*11)
  data[4*i+2]=247;data[4*i+3]=255
 }
 const normal=new T.DataTexture(data,l,l,T.RGBAFormat)
 normal.wrapS=normal.wrapT=T.RepeatWrapping;normal.magFilter=T.LinearFilter;normal.minFilter=T.LinearMipMapLinearFilter;normal.generateMipmaps=true;normal.needsUpdate=true
 const mesh=new Water(new T.PlaneGeometry(400,400),{
  textureWidth:low?256:512,textureHeight:low?256:512,waterNormals:normal,
  sunDirection:sun,sunColor:0xffecc8,waterColor:0x20515a,distortionScale:2.55,fog:true
 })
 mesh.material.uniforms.size.value=4
 mesh.position.y=-1.24;mesh.rotation.x=-P/2
 return {mesh,normal}
}
const chapters=[
 ['Galata kıyısı','The Galata shore','Galata’da Ceneviz kolonisi, Haliç’in öte yakasında Bizans başkenti. 1348’de yapılan Galata Kulesi surların bir parçasıydı.','Genoese Galata faced the Byzantine capital across the Golden Horn. Galata Tower, built in 1348, stood in the city walls.'],
 ['Yeni yönetim','A new administration','29 Mayıs 1453’te II. Mehmed Konstantinopolis’i fethetti. Galata Osmanlı yönetimine geçti. Ayasofya’nın ilk ahşap minaresi burada temsili olarak gösterilir.','Mehmed II took Constantinople on 29 May 1453. Galata came under Ottoman rule. The first wooden minaret of Hagia Sophia is shown schematically.'],
 ['İskeleler ve çarşı','The trading port','Kanûnî döneminde tamamlanan Süleymaniye, karşı kıyıda yükseliyor. İstanbul’u Akdeniz ve Karadeniz limanlarına bağlayan gemiler Haliç’e uğrardı.','The Süleymaniye Mosque, completed under Süleyman, rises on the opposite shore. Ships connected Istanbul to Mediterranean and Black Sea ports.'],
 ['Hanlar ve yelkenler','Inns and sails','Eminönü’nde Yeni Cami artık silüetin parçası. Karaköy ile Eminönü arasındaki ilk köprü henüz yok. Yolcular kayıklarla karşıya geçiyordu.','The New Mosque now stood in Eminönü. Before the first bridge between Karaköy and Eminönü, boats carried passengers across the inlet.'],
 ['Vapurlar devri','Age of steam','1845’te kurulan ilk köprünün ardından birkaç kez yenilenen Galata Köprüsü, vapurlarla birlikte iki yaka arasındaki ulaşımı değiştirdi.','Rebuilt several times after the first crossing of 1845, Galata Bridge and steam ferries changed travel between the two shores.'],
 ['Bugünün Haliç’i','The Golden Horn today','Köprünün bugünkü biçimi 1990’larda ortaya çıktı. Çağdaş vapurlar ve yapılarla çevrili eski iskele çizgisini keşfedin.','Today’s bridge dates to the 1990s. Explore the historic waterfront among modern ferries and buildings.']
]
window.mountIstanbul=function(host,en,still){
 const t=(a,b)=>en?b:a
 const years=[1452,1453,1600,1800,1923,2026]
 let strait=false,hour=14,cycling=false,location=0,era=2,weather=0,dead=false,changed=true,frame=0,last=0,tm=0,renderer=null,theatre,audio,precip=null,yaw=0,pitch=0
 const low=(navigator.deviceMemory||6)<=4||matchMedia('(pointer:coarse)').matches
 const names=t(['Yaz · Güneş','İlkbahar · Pus','Sonbahar · Yağmur','Kış · Kar'],['Summer · Sun','Spring · Mist','Autumn · Rain','Winter · Snow'])
 host.innerHTML=`<section class="bosphorus">
 <div class="bh-top"><div class="bh-years">${years.map(y=>'<button>'+y+'</button>').join('')}</div>
 <div class="bh-adjust"><select aria-label="${t('Mevsim','Season')}">${names.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')}</select>
 <button class="bh-sound" aria-pressed="false">${t('Ses aç','Sound on')}</button></div></div>
 <div class="bh-sun"><button class="cycle" aria-pressed="false">${t('Gün döngüsü','Day cycle')} ▷</button>
 <input aria-label="${t('Saat','Hour')}" type="range" min="0" max="23.99" value="14" step=".01">
 <output>14:00</output><button class="bh-era">${t('1452 ↔ 1453','1452 ↔ 1453')}</button></div>
 <div class="bh-stage">
 <canvas tabindex="0" aria-label="${t('Haliç kıyısında gezin. WASD ile yürüyün ve sürükleyerek etrafa bakın.','Explore the waterfront with WASD. Drag to look around.')}"></canvas>
 <div class="bh-shade"></div>
 <div class="bh-locations">${t(['Rıhtım','Çarşı','Kule','İskele','Boğaz'],['Quay','Market','Tower','Pier','Bosphorus']).map(a=>'<button>'+a+'</button>').join('')}</div>
 <div class="bh-pad">${['W','A','S','D'].map((a,i)=>'<button data-walk="'+a+'" aria-label="'+t(['İleri','Sol','Geri','Sağ'],['Forward','Left','Back','Right'])[i]+'">'+['↑','←','↓','→'][i]+'</button>').join('')}</div>
 <button class="bh-pause"></button>
 </div>
 <div class="bh-help">${t('Sürükleyerek bakın. Yön düğmeleri veya WASD ile yürüyün.','Drag to look around. Use the controls or WASD to walk.')}</div>
 <div class="bh-copy" aria-live="polite"></div>
 <div class="walk-links"><button class="bh-modern">${t('Beyoğlu · 1912 ve 2023','Beyoğlu · 1912 and 2023')} ↗</button><button data-go="palace">Topkapı →</button><button data-go="terrain">${t('Anadolu kabartması','Anatolia relief')} →</button></div>
 <div class="bh-note">${t('Temsilî 3B çevre. Dönemler arasında görüş açısı korunur. Ölçek, kıyı ve yapılarda sadeleştirmeler vardır.','Interpretive 3D scene. The viewpoint stays fixed across periods. Distances, waterfront and buildings are simplified.')} <a href="${root}credits.txt" target="_blank" rel="noopener">${t('Katkılar','Credits')}</a></div>
 </section>`
 const get=q=>host.querySelector(q),stage=get('.bh-stage'),canvas=get('canvas'),sound=get('.bh-sound'),buttons=get('.bh-years').children
 try{
  const gl=canvas.getContext('webgl2',{antialias:!low,alpha:false})
  if(gl?.getShaderPrecisionFormat)renderer=new T.WebGLRenderer({canvas,context:gl,antialias:!low})
 }catch{}
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(63,1,.08,436)
 camera.rotation.order='YXZ'
 const sunDir=new T.Vector3(.65,.61,-.58).normalize()
 const sun=new T.DirectionalLight(0xffdfaa,2.57),ambient=new T.HemisphereLight(0xfff9ea,0xb1a499,1.63)
 scene.add(sun,sun.target,ambient)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-22,right:22,top:21,bottom:-21,near:.4,far:93})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.setScalar(low?1024:2048)
 sun.shadow.bias=-.00022;sun.shadow.normalBias=.036
 const {opts,sky,textures}=mats(new T.TextureLoader(),()=>{changed=true})
 scene.add(sky)
 const lake=renderer?waterPlane(sunDir,low):null
 if(renderer){
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.09
  scene.add(lake.mesh)
 }
 const fallback=!renderer?software(canvas,opts,textures):null
 let stopped=still
 const market=new T.Group()
 scene.add(market)
 function discardModel(g){
  g.traverse(o=>{if(!o.isMesh)return
   o.geometry.dispose()
   for(const mat of [o.material].flat()){for(const v of Object.values(mat))if(v?.isTexture)v.dispose();mat.dispose()}
  })
 }
 if(renderer){
  const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  for(const [key,height,z] of [['basket',.33,.85],['fruit',.19,-.12],['jug',.56,1.96]]){
   loader.load('worlds/'+key+'.glb',({scene:g})=>{
    if(dead){discardModel(g);return}
    const b=new T.Box3().setFromObject(g),center=b.getCenter(new T.Vector3())
    const size=height/(b.max.y-b.min.y)
    g.scale.setScalar(size)
    g.position.set(-4.33-center.x*size,.9-b.min.y*size,z-center.z*size)
    g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}})
    market.add(g)
    if(key==='fruit')for(let j=0;j<5;j++){
     const copy=g.clone();copy.rotation.y=j
     copy.position.z+=.28*cos(j*1.26);copy.position.x+=.28*sin(j*1.26);market.add(copy)
    }
    changed=true
   },undefined,()=>{})
  }
 }
 const scrub=get('.bh-sun input'),cycle=get('.cycle'),clock=get('.bh-sun output')
 function spinClock(v){
  cycling=v;cycle.setAttribute('aria-pressed',v);cycle.textContent=t('Gün döngüsü','Day cycle')+(v?' Ⅱ':' ▷')
  if(v){stopped=false;stopLabel()}
  changed=true
 }
 function daylight(){
  const phase=(hour-6)*P/12,elevation=sin(phase),light=clip(elevation*2.7+.34,0,1)
  const dusk=Math.exp(-((elevation-.06)**2)*14)
  const minute=Math.floor(hour*60)
  const label=String(Math.floor(minute/60)).padStart(2,'0')+':'+String(minute%60).padStart(2,'0')
  if(clock.textContent!==label){clock.textContent=label;scrub.value=hour}
  sunDir.set(.82*cos(phase),Math.max(.14,Math.abs(elevation)),.5).normalize()
  sun.color.setHex(weather>1?0xe1ecf5:0xffe6c3).lerp(new T.Color(0xff8641),dusk)
  sun.intensity=[2.6,1.9,.45,1.08][weather]*light
  ambient.color.setHex(0x7198ce).lerp(new T.Color(0xfff9ea),light)
  ambient.intensity=.55+light*[.88,.96,.7,1.07][weather]
  scene.fog.color.setHex(0x11223c).lerp(new T.Color([0xf6d8b8,0xf5ebda,0xa5b0b7,0xdbe2e4][weather]),light).lerp(new T.Color(0xe5845a),dusk*.56)
  sky.material.color.setHex(0x132344).lerp(new T.Color([0xfff7e9,0xeee7d9,0x91a6b0,0xe3e9ee][weather]),light).lerp(new T.Color(0xff9156),dusk*.8)
  opts.glass.emissive.setHex(0xff9a32);opts.glass.emissiveIntensity=.018+.74*(1-light)
  opts.glow.emissiveIntensity=.2+1.8*(1-light)
  if(lake){
   const u=lake.mesh.material.uniforms
   u.sunDirection.value.copy(sunDir)
   u.sunColor.value.copy(sun.color).multiplyScalar(light*(weather>1?.21:.95))
   u.waterColor.value.setHex(0x051428).lerp(new T.Color(0x20515a),light)
  }else canvas.style.filter='brightness('+(.42+.58*light)+') sepia('+dusk*.5+')'
 }
 cycle.onclick=()=>spinClock(!cycling)
 scrub.oninput=()=>{hour=+scrub.value;spinClock(false);daylight()}
 get('.bh-modern').onclick=()=>window.compareTown(9)
 get('.bh-era').onclick=()=>{
  era=era===0?1:0;strait=false;location=5;rebuild()
  camera.position.set(22,1.737,-8);yaw=0;pitch=.21;changed=true
  markPlace()
 }
 function markPlace(){
  ;[...get('.bh-locations').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===location))
  get('.bh-era').setAttribute('aria-pressed',location===5)
 }
 function stopLabel(){
  const el=get('.bh-pause')
  el.textContent=stopped?'▷':'Ⅱ'
  el.title=t(stopped?'Canlandır':'Hareketi durdur',stopped?'Play':'Pause')
  el.setAttribute('aria-label',el.title)
 }
 stopLabel();get('.bh-pause').onclick=()=>{stopped=!stopped;if(stopped)spinClock(false);stopLabel();changed=true}
 function release(){
  precip?.remove();precip=null
  if(!theatre)return
  scene.remove(theatre.land)
  theatre.land.traverse(n=>n.geometry?.dispose())
 }
 function rebuild(){
  release()
  const winter=weather===3,rain=weather===2
  market.visible=!strait;theatre=sceneBuilder(opts,era,winter,rain,strait,!!renderer)
  scene.add(theatre.land)
  if(renderer&&(winter||rain))precip=weatherDrops(scene,weather)
  scene.fog=new T.FogExp2([0xf6d8b8,0xf5ebda,0xa5b0b7,0xdbe2e4][weather],[.0053,.011,.014,.013][weather])
  sun.intensity=[2.6,1.9,.45,1.08][weather];sun.color.set(weather>1?0xe1ecf5:0xffdfaa)
  sky.material.color.set([0xfff7e9,0xeee7d9,0x91a6b0,0xe3e9ee][weather])
  ambient.intensity=[1.43,1.51,1.25,1.62][weather]
  if(lake)lake.mesh.material.uniforms.sunColor.value.set(weather>1?0x686b78:0xffefd7)
  opts.stone.roughness=rain?.24:.93
  host.classList.toggle('bh-fog',weather>0)
  ;[...buttons].forEach((el,j)=>el.setAttribute('aria-pressed',j===era))
  const a=chapters[era]
  get('.bh-copy').innerHTML=`<h3>${years[era]} · ${a[en?1:0]}</h3><div>${a[en?3:2]}</div>`
  if(strait)get('.bh-copy').innerHTML=`<h3>${years[era]} · ${t('İstanbul Boğazı','The Bosphorus')}</h3>${t('Rumeli Hisarı 1452’de, daha eski Anadolu Hisarı’nın karşısında tamamlandı. Yelkenlilerin ve vapurların geçtiği dar kesim burada temsili ölçekte canlandırılıyor.','Rumeli Hisarı was completed in 1452 opposite the older Anadolu Hisarı. This is a compressed view of the narrows used by sailing ships and later by steamers.')}`
  daylight()
  audio?.set(era,camera.position.x,rain)
  changed=true
 }
 function jump(n){
  location=n;markPlace()
  if(strait!==(n===4)){strait=n===4;rebuild()}
  if(strait){camera.position.set(0,4.18,49);yaw=.48;pitch=.058;changed=true;return}
  const [x,z,r,v]=[[1.65,11.4,-.079,.054],renderer?[-1.28,1.5,1.37,-.13]:[3.3,1,.987,.044],[22,-8,1.75,.28],[8,-8,-1.16,.104]][n]
  camera.position.set(x,1.737,z);yaw=r;pitch=v;changed=true
 }
 ;[...buttons].forEach((el,i)=>el.onclick=()=>{era=i;rebuild()})
 ;[...get('.bh-locations').children].forEach((el,i)=>el.onclick=()=>jump(i))
 get('select').onchange=e=>{weather=+e.target.value;rebuild()}
 sound.onclick=()=>{
  if(audio){audio.close();audio=null}
  else{
   try{audio=soundscape();audio?.set(era,camera.position.x,weather===2)}catch{}
   if(!audio){sound.textContent=t('Ses yok','No audio');return}
  }
  sound.textContent=audio?t('Sesi kapat','Mute'):t('Ses aç','Sound on')
  sound.setAttribute('aria-pressed',!!audio)
 }
 let drag=null,keys=new Set()
 const key=e=>e.key.toUpperCase()
 const handled=k=>['W','A','S','D','ARROWLEFT','ARROWRIGHT','ARROWUP','ARROWDOWN'].includes(k)
 const down=e=>{
  if(e.target.matches('input,select')||e.ctrlKey||e.altKey||e.metaKey||!handled(key(e)))return
  keys.add(key(e));e.preventDefault()
 }
 const up=e=>keys.delete(key(e))
 const blur=()=>{keys.clear();drag=null}
 window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',blur)
 for(const b of get('.bh-pad').children){
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(b.dataset.walk)}
  b.onlostpointercapture=()=>keys.delete(b.dataset.walk)
  b.onclick=e=>{if(!e.detail){keys.add(b.dataset.walk);setTimeout(()=>keys.delete(b.dataset.walk),270)}}
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e}
 canvas.onpointermove=e=>{
  if(!drag||drag.pointerId!==e.pointerId)return
  yaw-=(e.clientX-drag.clientX)*.005
  pitch=clip(pitch-(e.clientY-drag.clientY)*.004,-.99,1.15)
  drag=e;changed=true
 }
 canvas.onlostpointercapture=()=>drag=null
 function resize(){
  let w=stage.clientWidth||820,h=stage.clientHeight||410
  camera.aspect=w/h;camera.fov=clip(63+Math.max(0,1.55-w/h)*24,60,89);camera.updateProjectionMatrix()
  if(renderer){
   renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,low?1.1:1.55));renderer.setSize(w,h,false)
  }else if(fallback)fallback.resize(w,h)
  changed=true
 }
 function step(now){
  if(dead)return
  frame=requestAnimationFrame(step)
  if(document.hidden)return
  if(!changed&&!keys.size&&stopped)return
  if(!changed&&now-last<(renderer?(low?34:24):92))return
  let dt=Math.min(.14,(now-last)/1000);last=now
  if(!stopped)tm+=dt
  if(cycling&&!stopped){hour=(hour+dt*.4)%24;daylight()}
  const p=camera.position
  if(keys.size){
   const f=Number(keys.has('W')||keys.has('ARROWUP'))-Number(keys.has('S')||keys.has('ARROWDOWN')),s=Number(keys.has('D'))-Number(keys.has('A'))
   const speed=4.2*dt/Math.max(1,Math.hypot(f,s))
   yaw+=(Number(keys.has('ARROWLEFT'))-Number(keys.has('ARROWRIGHT')))*dt*1.35
   const walk=(x,z)=>strait||x<=5.2||(x<=23.84&&(Math.abs(z+8)<2.45||Math.abs(z-24)<2.45))
   let x=clip(p.x+(s*cos(yaw)-f*sin(yaw))*speed,-3.04,23.8),z=clip(p.z-(s*sin(yaw)+f*cos(yaw))*speed,-45.5,45.5)
   if(walk(x,p.z))p.x=x
   if(walk(p.x,z))p.z=z
   audio?.set(era,p.x,weather===2)
  }
  camera.rotation.set(pitch,yaw,0,'YXZ')
  for(const a of theatre.moving)a.tick(tm)
  if(lake){
   sun.target.position.set(p.x,0,p.z)
   sun.position.copy(sun.target.position).addScaledVector(sunDir,47)
   sky.position.copy(p);sky.rotation.y=tm*.0027
   lake.mesh.material.uniforms.time.value=tm*.44
   precip?.move(camera,tm)
   renderer.render(scene,camera)
  }else if(fallback)fallback.draw(camera,theatre.land,weather,tm,strait)
  changed=false
 }
 if(!renderer&&!fallback){
  host.innerHTML=`<button data-go="city">${t('360° İstanbul gezisine geç','Explore the Istanbul panorama')} →</button>`
 }
 const obs=new ResizeObserver(resize);obs.observe(stage)
 rebuild();jump(0);resize();frame=requestAnimationFrame(step)
 return ()=>{
  dead=true;cancelAnimationFrame(frame);obs.disconnect();audio?.close()
  window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',blur)
  discardModel(market);release();Object.values(opts).forEach(m=>m.dispose())
  Object.values(textures).forEach(m=>m.dispose())
  sky.material.dispose();sky.geometry.dispose();sun.shadow.dispose()
  if(lake){lake.mesh.material.dispose();lake.mesh.geometry.dispose();lake.normal.dispose()}
  renderer?.dispose();renderer?.forceContextLoss();host.classList.remove('bh-fog')
 }
}
// Lightweight perspective rasterizer for devices without WebGL2.
function software(canvas,opts,textures){
 let g
 try{g=canvas.getContext('2d')}catch{return}
 if(!g)return
 let w,h,pixels,zbuf,cache=new WeakMap()
 const vp=new T.Matrix4(),mat=new T.Matrix4(),norm=new T.Matrix3(),v=new T.Vector3(),lightDir=new T.Vector3(.65,.61,-.58).normalize()
 function resize(a,b){
  const scale=Math.min(1,710/a,440/b)
  w=canvas.width=Math.floor(a*scale);h=canvas.height=Math.floor(b*scale)
  g=canvas.getContext('2d')
  zbuf=new Float32Array(w*h)
 }
 function bitmap(map){
  if(!map?.image)return
  let img=cache.get(map)
  if(img)return img
  const c=document.createElement('canvas');c.width=c.height=256
  const ctx=c.getContext('2d')
  try{ctx.drawImage(map.image,0,0,256,256);img=ctx.getImageData(0,0,256,256).data;cache.set(map,img);return img}catch{}
 }
 function draw(cam,land,weather,t,strait){
  const horizon=clip(Math.floor(h*(.5+.5*Math.tan(cam.rotation.x)/Math.tan(cam.fov*P/360))),0,h)
  const sky=g.createLinearGradient(0,0,0,horizon)
  sky.addColorStop(0,weather>1?'#77828c':'#6289ae');sky.addColorStop(1,weather>1?'#bbbfc3':'#f3d9b8')
  g.fillStyle=sky;g.fillRect(0,0,w,h)
  zbuf.fill(0);pixels=g.getImageData(0,0,w,h)
  const out=pixels.data
  cam.updateMatrixWorld();land.updateMatrixWorld()
  vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  land.traverse(o=>{
   if(!o.isMesh)return
   mat.multiplyMatrices(vp,o.matrixWorld);norm.getNormalMatrix(o.matrixWorld)
   const {position,normal,uv,color}=o.geometry.attributes,index=o.geometry.index.array,m=mat.elements
   const b=bitmap(o.material.map)
   const a=o.geometry.userData.buf??=new Float32Array(position.count*4)
   for(let j=0;j<position.count;j++){
    const x=position.getX(j),y=position.getY(j),z=position.getZ(j),id=j*4
    const d=m[3]*x+m[7]*y+m[11]*z+m[15]
    a[id+2]=d>.04?1/d:0
    if(d<=.04)continue
    a[id]=w*.5*(1+(m[0]*x+m[4]*y+m[8]*z+m[12])/d)
    a[id+1]=h*.5*(1-(m[1]*x+m[5]*y+m[9]*z+m[13])/d)
    const n=v.fromBufferAttribute(normal,j).applyMatrix3(norm).normalize()
    a[id+3]=.71+n.y*.13+Math.max(0,lightDir.dot(n))*(weather>1?.11:.42)
   }
   for(let k=0;k<index.length;k+=3){
    const l=index[k],m=index[k+1],n=index[k+2],i=l*4,j=m*4,p=n*4,d=a[i+2],e=a[j+2],f=a[p+2]
    if(!(d&&e&&f))continue
    const ax=a[i],ay=a[i+1],bx=a[j],by=a[j+1],cx=a[p],cy=a[p+1]
    const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)))
    const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(h-1,Math.floor(Math.max(ay,by,cy)))
    if(x1<x0||y1<y0)continue
    const det=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay)
    if(det>=-.00001)continue
    const fog=1-Math.exp(-([.008,.012,.017,.016][weather])*3/(d+e+f))
    const br=(a[i+3]+a[j+3]+a[p+3])*(1-fog)/3
    const r=Math.sqrt(color.getX(l))*br,green=Math.sqrt(color.getY(l))*br,blue=Math.sqrt(color.getZ(l))*br
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
     const mb=((x-ax)*(cy-ay)-(y-ay)*(cx-ax))/det,nb=((bx-ax)*(y-ay)-(by-ay)*(x-ax))/det,lb=1-mb-nb
     if(mb<0||nb<0||lb<0)continue
     const pix=y*w+x,depth=mb*e+nb*f+lb*d
     if(depth<=zbuf[pix])continue
     zbuf[pix]=depth
     let u=0
     if(b){
      const U=uv.getX(l)*d*lb+uv.getX(m)*e*mb+uv.getX(n)*f*nb,V=uv.getY(l)*d*lb+uv.getY(m)*e*mb+uv.getY(n)*f*nb
      u=((Math.floor(U*256/depth)&255)+(-Math.floor(V*256/depth)&255)*256)*4
     }
     out[pix*4]=(b?b[u]:255)*r+fog*232
     out[pix*4+1]=(b?b[u+1]:255)*green+fog*214
     out[pix*4+2]=(b?b[u+2]:255)*blue+fog*190
    }
   }
  })
  const m=cam.matrixWorld.elements,py=Math.tan(cam.fov*P/360),stone=bitmap(textures.stone),wood=bitmap(textures.wood)
  if(!strait)for(let y=horizon;y<h;y++)for(let x=0;x<w;x++){
   const mx=(2*x-w)*py/h,my=(h-2*y)*py/h
   const dy=m[1]*mx+m[5]*my-m[9]
   if(dy>=0)continue
   const depth=-cam.position.y/dy
   const wx=cam.position.x+depth*(m[0]*mx+m[4]*my-m[8]),wz=cam.position.z+depth*(m[2]*mx+m[6]*my-m[10])
   const j=y*w+x
   if(zbuf[j]>1/depth)continue
   const pier=wx>6&&wx<24.5&&(Math.abs(wz+8)<3||Math.abs(wz-24)<3)
   if(Math.abs(wz)>68||wx< -12||(!pier&&wx>6))continue
   const b=pier?wood:stone,texel=((Math.floor(wx*91)&255)+256*(Math.floor(wz*91)&255))*4
   const square=((Math.floor(wx*2)+Math.floor(wz*2))&1)*10
   const sun=weather>=2?.74:1.04
   const dark=clip(.7+(wx+3)*.07,.59,1)
   const r=(pier?145:190)-square
   out[4*j]=(b?b[texel]:r)*sun*dark
   out[4*j+1]=(b?b[texel+1]*.94:r*.85)*sun*dark
   out[4*j+2]=(b?b[texel+2]*.86:r*.69)*sun*dark
   zbuf[j]=1/depth
  }
  for(let y=horizon;y<h;y++)for(let x=0;x<w;x++){
   const j=y*w+x
   if(zbuf[j])continue
   const dy=y-horizon,k=sin(y*4+t*2+cos(x*.08))*.4+sin(y*.17+t+x*.075)*.22
   const id=(Math.max(0,Math.min(horizon-1,Math.floor(horizon-dy*.61+9*k)))*w+x)*4
   out[4*j]=12+out[id]*(.52+k*.25);out[4*j+1]=52+out[id+1]*(.47+k*.22);out[4*j+2]=61+out[id+2]*(.43+k*.23)
  }
  g.putImageData(pixels,0,0)
  if(weather>=2){
   g.fillStyle='#fffd';for(let i=0;i<260;i++)g.fillRect((253.73*i+t*3)%w,(138.84*i+(weather===2?367:92)*t)%h,weather===2?1:2,weather===2?7:2)
  }
 }
 return{resize,draw}
}
