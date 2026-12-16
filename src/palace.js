import * as T from 'three';
const pi=Math.PI,tau=2*pi,s=Math.sin,c=Math.cos,cap=(n,a,b)=>Math.max(a,Math.min(n,b));
const navy='#113452',blue='#116875',gold='#e6b866',cream='#f8eaca',red='#8f2832',wood='#4b261d',green='#245345';
// The local sheet is a set of CC0 material references, credited in horizons/palace/credits.txt.
function atlas(room,night,surfaces){
 const canvas=document.createElement('canvas'),N=512;
 canvas.width=canvas.height=N*4;
 const g=canvas.getContext('2d'), accent=[blue,green,red][room];
 function fill(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
 function curve(path,col,l=1,stroke=gold){
   const p=new Path2D(path);if(col){g.fillStyle=col;g.fill(p)}
   if(l){g.strokeStyle=stroke;g.lineWidth=l;g.stroke(p)}
 }
 function rosette(x,y,r,A,B,n=8){
   g.save();g.translate(x,y);g.scale(r/100,r/100);
   for(let j=0;j<n;j++){
     g.rotate(tau/n);curve('M0 0 Q-50 -54 0 -99 Q50 -54 0 0',j%2?A:B,2);
     curve('M0 -9 Q-15 -57 0 -80 Q15 -57 0 -9',j%2?B:A,2);
   }
   for(let i=3;i>0;i--){g.fillStyle=[null,gold,A,gold][i];g.beginPath();g.arc(0,0,i*9,0,tau);g.fill()}
   g.restore();
 }
 function border(d,col,w=4){g.strokeStyle=col;g.lineWidth=w;g.strokeRect(d,d,512-d*2,512-d*2)}
 function panel(id,bg){g.resetTransform();g.translate(id%4*512,Math.floor(id/4)*512);fill(0,0,512,512,bg)}
 function weave(count,bg,fg){
   let a=512/count;
   g.save();g.beginPath();g.rect(0,0,512,512);g.clip();
   for(let i=0;i<=count;i++)for(let j=0;j<=count;j++)rosette(i*a,j*a,.48*a,bg,fg);
   g.restore();
 }
 function skin(i,alpha=1,blend='source-over',nx=1,ny=1,x=0,y=0,w=512,h=512){
   if(!surfaces)return;
   g.save();g.globalAlpha=alpha;g.globalCompositeOperation=blend;
   for(let j=0;j<ny;j++)for(let k=0;k<nx;k++)g.drawImage(surfaces,(i%4)*512,Math.floor(i/4)*512,512,512,x+w*k/nx,y+h*j/ny,w/nx,h/ny);
   g.restore();
 }
 function moulding(){
   for(const [d,shade,size] of [[3,'#201711',6],[11,gold,9],[18,'#683521',5],[24,'#fcdfa7',5],[28,'#462315',3]])border(d,shade,size);
 }
 panel(0,'#ffffff');skin(5,.24);
 panel(1,room===0?'#dce2ce':'#ebd3a7');
 weave(3,navy,accent);
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)rosette((i+.5)*512/3,(j+.5)*512/3,63,red,blue,6);
 border(3,navy,6);border(12,accent,5);
 skin(1,.93);border(3,navy,6);
 panel(2,wood);
 for(let i=0;i<8;i++){
   for(let j=0;j<6;j++)fill(i*64+j*3,0,1.5,512,'#c1834833');
   fill(i*64,0,3,512,'#25161b')
 }
 skin(room===1?6:2,.93);
 panel(3,room===2?navy:red);
 weave(7,accent,wood);border(28,navy,54);border(3,gold);border(8,cream,2);border(54,gold);border(65,cream,3);
 for(let i=0;i<12;i++){
   for(let j=0;j<4;j++){g.translate(512,0);g.rotate(pi/2);rosette(48+i*38,28,18,red,cream,6)}
 }
 for(let i=0;i<4;i++){rosette(110,110,45,cream,gold);g.translate(512,0);g.rotate(pi/2)}
 rosette(256,256,180,accent,navy);rosette(256,256,113,red,gold,12);rosette(256,256,57,cream,navy);
 skin([3,13,14][room],.96);
 g.save();g.globalCompositeOperation='multiply';
 for(let i=0;i<512;i+=2)fill(0,i,512,1,'#b1917936');
 g.restore();
 // The carpet occupies x = -3.3…3.3 and z = -2…4.6 in the chamber.
 if(!night){
   g.save();g.beginPath();g.rect(0,0,512,512);g.clip();
   g.transform(.86,-.38,.18,1,16,130);g.globalCompositeOperation='screen';
   for(let j=0;j<5;j++)for(let k=0;k<12;k++)fill(252+54*j,k*21+12,51,19,'#ffda8b56');
   for(let j=0;j<5;j++)for(let k=0;k<7;k++)fill(252+54*j,k*21+334,51,19,'#ffda8b56');
   g.restore();
 }
 const shadow=g.createRadialGradient(0,0,0,0,0,1);
 shadow.addColorStop(0,'#1b0803d9');shadow.addColorStop(.45,'#150c08a8');shadow.addColorStop(1,'#14050800');
 g.save();
 if(room===0){g.translate(248,56);g.scale(94,74)}
 else if(room===1){g.translate(250,-10);g.scale(203,64)}
 else{g.translate(251,10);g.scale(304,85)}
 g.fillStyle=shadow;g.fillRect(-1,-1,2,2);g.restore();
 panel(4,accent);weave(4,cream,navy);border(7,gold,10);
 skin(4,.98);moulding();
 panel(5,wood);weave(5,'#855537','#432421');border(20,wood,35);border(4,gold,4);border(36,gold,6);
 skin(5,.69,'soft-light');moulding();
 panel(6,'#26181c');
 const grad=g.createLinearGradient(0,0,0,512);
 grad.addColorStop(0,night?'#0c1937':'#9fcdee');grad.addColorStop(.64,night?'#31597a':'#ffe6b7');grad.addColorStop(1,night?'#1a273c':'#94ad96');
 curve('M15 512 L15 191 Q26 80 256 6 Q486 80 497 191 L497 512 Z',grad,8);
 for(let i=0;i<24;i++){g.fillStyle=night?'#142639':'#648773';g.beginPath();g.arc(i*21+16,489+s(i)*32,37,0,tau);g.fill()}
 for(let i=0;i<18;i++){
  const h=32+Math.pow(s(i*32),6)*106,x=i*29+10;
  curve('M'+x+' 512 q-40 -35 0 -'+h+' q40 '+(h-35)+' 0 '+h,night?'#19202c':i%2?'#87976a':'#5b7564',0);
 }
 for(let i=0;i<9;i++)fill(19+59*i,166,5,346,'#684726');
 for(let i=0;i<6;i++)fill(16,166+60*i,480,5,'#684726');
 rosette(256,97,82,blue,red,12);border(7,gold,7);
 g.save();g.globalCompositeOperation='screen';
 const burst=g.createRadialGradient(170,257,2,170,257,360);burst.addColorStop(0,night?'#7b9bcc25':'#ffeba0f0');burst.addColorStop(1,'#ffea9900');
 fill(0,0,512,512,burst);g.restore();moulding();
 panel(7,room===0?'#24736e':'#8c372b');weave(2,navy,accent);rosette(256,256,221,wood,navy,16);rosette(256,256,150,gold,red,12);border(11,gold,9);
 skin(5,.37,'soft-light');skin(7,room===0?.73:.21);moulding();
 panel(8,room===1?'#abb698':'#9b4041');weave(9,accent,wood);border(9,gold,11);border(21,cream,3);
 skin(8,.58,'soft-light');skin(15,.17,'overlay');moulding();
 panel(9,'#286978');
 for(let j=0;j<94;j++){
  g.beginPath();g.moveTo(0,j*6);
  for(let i=0;i<=64;i++)g.lineTo(i*8,j*6+s(i*.2+j)*6+c(j+i*.45)*2);
  g.strokeStyle='rgba(190,248,255,'+(.35+.29*s(j))+')';g.lineWidth=1.6;g.stroke();
 }
 panel(10,cream);for(let i=0;i<13;i++)fill(i*42,0,1,512,'#47280a20');border(2,'#aa8d60',3);
 skin(10,.54);skin(0,.35,'soft-light');
 panel(11,navy);
 for(let i=0;i<7;i++){rosette(38+i*73,256,36,cream,accent,8)}
 fill(0,162,512,13,gold);fill(0,335,512,13,gold);
 skin(11,1,'source-over',2,1);border(8,gold,12);
 panel(12,'#cee0d4');
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
   g.save();g.translate(65+127*i,87+176*j);g.scale(.73,.73);
   curve('M0 104 Q-57 52 0 0 M-65 118 Q0 54 65 118',null,4,navy);
   curve('M0 99 Q21 77 72 69 Q12 60 0 99',blue,3,navy);
   curve('M0 24 Q-32 19 -38 -83 Q-7 -61 0 -29 Q9 -61 37 -83 Q35 11 0 24',red,3,navy);
   curve('M0 10 Q-20 -30 0 -93 Q20 -30 0 10',cream,2,navy);
   rosette(-62,-6,25,blue,navy,6);g.restore()
 }
 skin(12,.97,'source-over',2,4);moulding();
 panel(13,green);weave(3,'#357261','#5e854d');border(16,gold,17);
 skin(1,.73,'source-over',1,2);moulding();
 panel(14,'#5d2424');weave(6,red,wood);border(24,gold,26);
 skin(4,.73,'source-over',1,2);skin(8,.44,'multiply');moulding();
 panel(15,cream);skin(0,.86);skin(9,.37,'overlay');
 return canvas;
}

// A single textured mesh, shared by the GPU and CPU drawing paths.
function chamber(room,night){
 const positions=[],uv=[],colors=[],index=[],blockers=[],points=[],lights=[],windows=[];
 const stone='#ebb977',ink='#2e1919',ivory='#eddfbf',brass='#cf9244',velvet=[blue,green,red][room];
 let side=0;
 const tone=new Map();
 function quad(a,b,d,e,color,id=0,light=1,fixed=false){
   if(!id&&(color===ivory||color===stone)){id=15;light*=1.24}
   if(!id&&color===wood){id=2;light*=2.02}
   let n=positions.length/3, rgb=tone.get(color);
   if(!rgb){let k=parseInt(color.slice(1),16);rgb=[(k>>16)/255,(k>>8&255)/255,(k&255)/255];tone.set(color,rgb)}
   const u=id%4*.25,v=(id>>2)*.25;
   uv.push(u+.001,v+.249,u+.249,v+.249,u+.249,v+.001,u+.001,v+.001);
   for(const [x0,y,z0] of [a,b,d,e]){
     let x=side===0?x0:side===1?-z0:side===2?-x0:z0,
     z=side===0?z0:side===1?x0:side===2?-z0:-x0;
     positions.push(x,y,z);
     const r=Math.hypot(x,z+1),h=Math.hypot(x,y-3.1,z+.8);
     const edge=Math.max(Math.abs(x),Math.abs(z));
     let L=fixed?1:night?.26+1.29/(1+.32*h*h)+.21*Math.exp(-((r-5)**2)):1.13-.054*r+.075*Math.sin(z*1.25)+.13*Math.cos(x*1.36);
     if(!fixed){
       const contact=(1-.31*Math.exp(-Math.max(0,6-edge)*3)*Math.exp(-y*.95))*(1-.18*Math.exp(-Math.abs(y-.68)*4));
       L*=contact*(night?1:1+.16*Math.tanh((x-1)*.84));
       if(y<.03&&edge>3)L*=.66;
       if(id===1||id===12||id===13||id===14)L*=1.14;
       if(id===3)L*=1.19;
     }
     if(!fixed&&y<.12)L*=night?.87:(.86+.25*Math.max(0,c(z*1.6-x*.3)));
     colors.push(rgb[0]*light*(fixed?1:L*(night?1.05:1.04)),rgb[1]*light*(fixed?1:L*(night?.83:.97)),rgb[2]*light*(fixed?1:night?L*.66+.13:L*.88));
   }
   index.push(n,n+1,n+2,n,n+2,n+3);
 }
 function panel(x,y,z,w,h,id,col='#ffffff',fixed=false){
   quad([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],col,id,1,fixed);
 }
 function box(x,y,z,w,h,l,col,id=0){
  let a=x-w/2,b=x+w/2,u=z-l/2,v=z+l/2,f=y+h;
  let A=[a,y,u],B=[b,y,u],C=[b,y,v],D=[a,y,v],E=[a,f,u],F=[b,f,u],G=[b,f,v],H=[a,f,v];
  quad(D,C,G,H,col,id);quad(B,A,E,F,col,id,.8);quad(A,D,H,E,col,id,.82);quad(C,B,F,G,col,id,.66);quad(E,H,G,F,col,id,1.23);quad(A,B,C,D,col,id,.62);
 }
 function cyl(x,y,z,a,b,h,col,id=0,n=16,cap=true,fixed=false){
   const p=(u,r,t)=>[x+r*s(t),y+u,z+r*c(t)];
   for(let j=0;j<n;j++){
    const t=j*tau/n,v=(j+1)*tau/n,l=.72+.31*c(t+.6)+.61*Math.pow(Math.max(0,c(t+.35)),16)+.35*Math.pow(Math.max(0,c(t-1.6)),9);
    quad(p(0,a,t),p(0,a,v),p(h,b,v),p(h,b,t),col,id,l,fixed);
    if(cap)quad([x,y+h,z],p(h,b,t),p(h,b,v),[x,y+h,z],col,id,1.24,fixed);
   }
 }
 function pole(x,y,z,h,r,col){
  cyl(x,y,z,r,.84*r,h,col,0,16,false);
  for(let offset of [.31,.36,h-.4,h-.45])cyl(x,y+offset,z,1.08*r,1.08*r,.026,gold,0,12,false);
  for(let [offset,w,ht] of [[0,1.6,.18],[.18,1.24,.08],[h-.34,1.18,.06],[h-.26,1.15,.22],[h-.04,1.62,.06]])cyl(x,y+offset,z,w*r,(offset===h-.26?1.64:w)*r,ht,brass);
 }
 function lantern(x,y,z,drop){
  lights.push([x,y,z]);cyl(x,y+.24,z,.009,.009,drop,brass,0,6,false);
  cyl(x,y-.245,z,.036,.009,.067,gold,0,8,false);
  for(let k=0;k<6;k++)cyl(x+.145*s(k*pi/3),y-.07,z+.145*c(k*pi/3),.007,.008,.25,wood,0,4,false);
  cyl(x,y+.18,z,.165,.04,.12,gold);cyl(x,y-.07,z,.128,.16,.25,'#ffe7a4',0,8,true,true);
  cyl(x,y-.22,z,.02,.15,.15,brass);
 }
 function rug(x,z,w,d){
   quad([x-w/2,.016,z+d/2],[x+w/2,.016,z+d/2],[x+w/2,.016,z-d/2],[x-w/2,.016,z-d/2],'#ffffff',3,1.2);
 }
 function cushion(x,y,z,w,h,id){
   // Bulged velvet cushions with piping and inset corners.
   const corner=(u,v)=>[x+w*u*(1-.17*v*v),y+h*(v*.5+.5)+.028*u*u,z+.195*(1-u*u*.81)*(1-v*v*.68)-v*.061];
   for(let i=0;i<6;i++)for(let j=0;j<4;j++){
    const u=i/3-1,v=j*.5-1,A=corner(u,v),B=corner(u+1/3,v),C=corner(u+1/3,v+.5),D=corner(u,v+.5);
    quad(A,B,C,D,'#ffffff',id,1.14-.21*Math.abs(u)-.28*v*v);
    let at=uv.length-8;
    for(let n=0;n<4;n++){
     uv[at+n*2]=id%4*.25+.002+.246*(i+(n===1||n===2?1:0))/6;
     uv[at+n*2+1]=Math.floor(id/4)*.25+.248-.246*(j+(n>1?1:0))/4;
    }
    if(!j)quad(A,B,[B[0],B[1],z-.16],[A[0],A[1],z-.16],velvet);
    if(j===3)quad(D,C,[C[0],C[1],z-.16],[D[0],D[1],z-.16],velvet);
    if(!i)quad(A,D,[D[0],D[1],z-.16],[A[0],A[1],z-.16],velvet);
    if(i===5)quad(B,C,[C[0],C[1],z-.16],[B[0],B[1],z-.16],velvet);
   }
 }
 function seat(x,z,w){
   box(x,.04,z,w,.36,1.15,'#ffffff',5);
   box(x,.4,z,w+.02,.105,1.18,brass);
   box(x,.51,z,w,.19,1.21,velvet);
   box(x,.7,z-.38,w,.62,.27,'#ffffff',8);
   for(let j=0;j<Math.floor(w);j++)cushion(x+(j-(Math.floor(w)-1)/2)*.95,.7,z-.1,.46,.54+.041*s(j*3),j%2?8:7);
 }
 for(let i=-6;i<6;i++)for(let j=-6;j<6;j++){
   quad([i,0,j+1],[i+1,0,j+1],[i+1,0,j],[i,0,j],ivory,room===2?15:2,room===2?.94:1.15);
   if(room!==1)quad([i,5.75,j+1],[i+1,5.75,j+1],[i+1,5.75,j],[i,5.75,j],'#ffffff',7,.88);
 }
 if(room===1){
   // Segmental vault with painted radial ribs, springing from the cornice.
   const arch=(x,z)=>[x,5.73+1.97*Math.max(0,(1-x*x/36)*(1-z*z/36)),z];
   for(let i=-6;i<6;i++)for(let j=-6;j<6;j++){
     quad(arch(i,j+1),arch(i+1,j+1),arch(i+1,j),arch(i,j),'#ffffff',7,.98);
     if(i%2===0)quad(arch(i,j),arch(i,j+1),[i+.074,arch(i,j+1)[1]-.07,j+1],[i+.074,arch(i,j)[1]-.07,j],gold);
   }
   cyl(0,5.22,-.75,.04,.04,2.52,brass,0,8,false);
 }
 rug(0,1.3,6.6,6.6);
 for(side=0;side<4;side++){
   for(let j=-2;j<3;j++){
    let x=j*2.4;
    panel(x,0,-6,2.4,1.79,1);
    panel(x,1.79,-6,2.4,3.98,room===0?4:10,room===0?'#ffffff':ivory);
    panel(x,4.76,-5.985,2.4,.86,11);
    for(let y of [.15,1.77,4.75,5.57])box(x,y,-5.93,2.4,.085,.12,brass);
    if((room===0&&Math.abs(j)===1 || room===1&&Math.abs(j)===2 || room===2&&Math.abs(j)!==1)&&!(j===0&&side===2)){
      box(x,.34,-5.88,2.1,4.14,.19,wood);
      panel(x,.43,-5.76,1.93,3.98,12+room,'#ffffff');
    }else if((j!==0||side!==0)&&!(j===0&&side===2)){
      box(x,1.11,-5.86,1.85,3.31,.2,wood);
      panel(x,1.19,-5.74,1.68,3.14,6,'#ffffff',true);
      windows.push([side===0?x:side===1?5.71:side===2?-x:-5.71,2.7,side===0?-5.71:side===1?x:side===2?5.71:-x,side]);
      for(let k of [-1,1]){
       box(x+.81*k,1.09,-5.67,.074,3.16,.135,wood);
       box(x+.746*k,1.14,-5.68,.016,3.11,.139,gold);
      }
      box(x,1.12,-5.673,.034,2,.084,wood);
      box(x,3.08,-5.68,1.61,.062,.1,wood);
      box(x,1,-5.72,2,.15,.49,stone);
    }else{
      box(x,0,-5.86,2.17,4.4,.19,wood);panel(x,.11,-5.75,2,4.16,room===0?13:7);
      if(side===2){for(let k of [-1,1]){box(k*.46,.08,-5.7,.89,3.23,.1,'#ffffff',5);box(k*.16,1.23,-5.6,.06,.36,.15,gold)}}
    }
    let X=x-1.2;
    pole(X,0,-5.47,4.46,.136,ivory);
    for(let k=0;k<16;k++){
      const pt=(t,r)=>[x+r*c(t),4.37+r*s(t)*.84,-5.42];
      let t=k*pi/16,u=t+pi/16;
      quad(pt(t,1.13),pt(u,1.13),pt(u,1.32),pt(t,1.32),k%2?stone:wood);
    }
   }
   box(0,5.54,-5.31,12,.18,.55,wood);box(0,5.49,-5.2,12,.06,.57,gold);
   if(side===3||side===1)seat(0,-4.88,7);
 }
 side=0;
 for(let j=0;j<12;j++){
  const t=tau*j/12;
  const X=1.09*c(t),Z=-.75+1.09*s(t);
  const ceiling=room===1?7.31:5.72;
  quad([X,3.92,Z],[X+.028,3.92,Z+.018],[.036,ceiling,-.746],[0,ceiling,-.75],brass);
  lantern(1.09*c(t),3.47+.13*s(3*t),-.75+1.09*s(t),1.87);
 }
 cyl(0,3.86,-.75,1.24,1.24,.075,brass,0,36,false);
 cyl(0,3.94,-.75,1.26,1.13,.205,gold,5,32,false);
 cyl(0,4.145,-.75,1.18,1.16,.039,brass,0,32,false);
 cyl(0,3.91,-.75,.17,.074,1.6,gold,0,12,false);
 lantern(0,3.06,-.75,2.55);
 function basin(x,z){
   cyl(x,0,z,.62,.52,.27,ivory);
   for(let [y,a,b,h] of [[.06,.64,.64,.033],[.235,.56,.48,.08],[.3,.39,.39,.04],[.61,.26,.26,.035],[.71,.26,.35,.095],[.89,.51,.55,.036],[1.04,.74,.79,.047]])cyl(x,y,z,a,b,h,stone,0,24,false);
   cyl(x,1.165,z,.795,.795,.045,ivory,0,32,false);
   cyl(x,1.16,z,.793,.67,.049,ivory,0,32,false);
   cyl(x,1.16,z,.67,.67,.046,gold,0,32,false);
   cyl(x,1.16,z,.665,.665,.009,'#397984',0,36,true);
   for(let i=0;i<28;i++){
    const t=i*tau/28;
    cyl(x+.39*c(t),.836,z+.39*s(t),.019,.063,.17,ivory,0,6,false);
   }
   cyl(x,.27,z,.27,.15,.53,stone);
   cyl(x,.8,z,.32,.78,.28,ivory);cyl(x,1.08,z,.79,.79,.077,brass);
   quad([x-.48,1.171,z+.48],[x+.48,1.171,z+.48],[x+.48,1.171,z-.48],[x-.48,1.171,z-.48],'#ffffff',9,1.45);
   cyl(x,1.17,z,.093,.05,.38,gold);
   for(let i=0;i<10;i++){
    let t=i*pi/5;
    for(let j=0;j<8;j++){
     const v=(k,w)=>[x+.48*k*c(t)+w,1.53+.47*k-.84*k*k,z+.48*k*s(t)+w];
     quad(v(j/8,-.012),v(j/8,.012),v((j+1)/8,.012),v((j+1)/8,-.012),'#a2e8ee',0,1,true)
    }
   }
   blockers.push([x,z,.88,.88]);
 }
 if(room===0){
   seat(0,-4.75,8);
   basin(0,-1.34);points.push([0,1.56,-1.34],[3.22,.93,-4.32],[-2.5,2.47,-5.3]);
 }else if(room===1){
   seat(0,-4.75,8);
   box(0,.15,-2.62,3.5,.51,1.32,'#ffffff',5);
   box(0,.66,-2.62,3.64,.08,1.47,wood);
   for(let h of [.16,.58,.64])box(0,h,-2.62,3.54,.022,1.37,gold);
   for(let k=-3;k<=3;k++){
     box(k*.48,.24,-1.942,.405,.278,.043,'#ffffff',5);
     box(k*.48,.36,-1.9,.052,.045,.058,brass);
   }
   for(let k of [-1,1]){
    for(let n=0;n<3;n++){
     box(k*1.41,.74+n*.085,-2.87,.375,.067,.53,n%2?velvet:red);
     box(k*1.41,.746+n*.085,-2.87,.386,.033,.534,cream);
    }
   }
   for(let j=-1;j<2;j++){box(j,.75,-2.46,.67,.02,.55,cream);cyl(j+.39,.74,-2.79,.084,.066,.15,ink)}
   blockers.push([0,-2.62,2,.99]);
   box(0,2.37,-5.43,2.11,1.53,.39,brass);
   panel(0,2.49,-5.21,1.89,1.29,5);
   for(let i=-8;i<=8;i++)box(i*.106,2.45,-5.15,.025,1.34,.04,gold);
   for(let i=0;i<10;i++)box(0,2.5+.14*i,-5.11,1.9,.023,.04,gold);
   points.push([0,3.13,-5.08],[-1,.91,-2.53],[3.19,.88,-4.15]);
 }else{
   box(0,0,-3.6,5.2,.22,3.94,wood);box(0,.22,-3.6,5.13,.09,3.9,gold);
   box(0,.31,-3.6,5.1,.19,3.82,'#ffffff',8);
   for(let x of [-2.32,2.32])for(let z of [-5.17,-2.03])pole(x,.46,z,3.22,.106,gold);
   box(0,3.66,-3.6,5.31,.33,3.8,'#ffffff',4);box(0,3.98,-3.6,5.46,.12,3.92,gold);
   box(0,4.1,-3.6,5.21,.23,3.75,'#ffffff',7);
   for(let i=-10;i<=10;i++)cyl(i*.25,3.41,-1.74,.01,.101,.26,gold);
   for(let k of [3.69,3.92,4.26])box(0,k,-3.6,5.34,.04,3.85,gold);
   for(let k=-4;k<=4;k++){
    box(k*.49,.57,-3.276,.465,.332,.061,'#ffffff',8);
    box(k*.49,.69,-3.219,.074,.074,.061,gold);
    cyl(k*.49,4.31,-1.837,.077,.013,k%2?.14:.24,gold,0,10,false);
   }
   box(0,.5,-4.25,4.51,.49,1.92,red);box(0,.99,-4.25,4.32,.08,1.81,gold);
   for(let i=-1;i<=1;i++)cushion(i*1.14,1.07,-4.47,.56,.85,8);
   for(let k of [-1,1]){
     box(k*2,.64,-4,.42,.76,1.92,'#ffffff',5);
     box(k*2,1.4,-4,.47,.074,1.97,brass);
     for(let j=0;j<5;j++)cyl(k*2.28,4.33,-5.24+j*.81,.095,.01,.24,gold);
   }
   blockers.push([0,-3.6,2.88,2.34]);
   basin(-3.15,.17);
   points.push([0,1.39,-3.12],[1.84,3.81,-1.61],[-3.15,1.51,.17]);
 }
 const geo=new T.BufferGeometry();
 for(const [key,data,len] of [['position',positions,3],['uv',uv,2],['color',colors,3]])geo.setAttribute(key,new T.Float32BufferAttribute(data,len));
 geo.setIndex(index);
 return {geo,points,blockers,lights,windows};
}

// Same mesh, depth buffer, UVs and perspective as WebGL. Clip at the near plane.
function cpu(canvas,texture,geo,night){
 const ctx=canvas.getContext('2d',{alpha:false}),tex=texture.getContext('2d').getImageData(0,0,2048,2048).data;
 const mips=[tex];
 for(let size of [1024,512]){
  const layer=document.createElement('canvas');layer.width=layer.height=size;
  const g=layer.getContext('2d');g.drawImage(texture,0,0,size,size);
  mips.push(g.getImageData(0,0,size,size).data);
 }
 const pos=geo.attributes.position.array,col=geo.attributes.color.array,uv=geo.attributes.uv.array,tris=geo.index.array;
 const pts=Array.from({length:pos.length/3},()=>new Float32Array(8));
 const screen=Array.from({length:pts.length},()=>new Float32Array(8));
 const mask=new Uint8Array(pts.length);
 const depth=new Float32Array(1e6),m=new T.Matrix4(),near=.045;
 let W,H,img,out,sway=0;
 function project(a){
   const b=1/a[2];
   return [(1+a[0]*b)*W/2,(1-a[1]*b)*H/2,b,a[3]*b,a[4]*b,a[5],a[6],a[7]];
 }
 function tri(a,b,c){
   const ax=a[0],ay=a[1],bx=b[0]-ax,by=b[1]-ay,cx=c[0]-ax,cy=c[1]-ay,d=bx*cy-cx*by;
   if(Math.abs(d)<.00001)return;
   const xmin=Math.max(0,Math.ceil(Math.min(ax,b[0],c[0]))),xmax=Math.min(W-1,Math.floor(Math.max(ax,b[0],c[0]))),
    ymin=Math.max(0,Math.ceil(Math.min(ay,b[1],c[1]))),ymax=Math.min(H-1,Math.floor(Math.max(ay,b[1],c[1])));
   if(xmin>xmax||ymin>ymax)return;
   const db=cy/d,dc=-by/d;
   const pixelArea=Math.abs(d);
   const atlasArea=Math.abs(((b[3]/b[2]-a[3]/a[2])*(c[4]/c[2]-a[4]/a[2]))-((b[4]/b[2]-a[4]/a[2])*(c[3]/c[2]-a[3]/a[2])));
   const step=atlasArea>pixelArea*21?2:atlasArea>pixelArea*4?1:0,sample=mips[step],stride=2048>>step;
   for(let y=ymin;y<=ymax;y++){
    let p=((xmin-ax)*cy-(y-ay)*cx)/d,q=((y-ay)*bx-(xmin-ax)*by)/d;
    for(let x=xmin,i=y*W+x;x<=xmax;x++,i++,p+=db,q+=dc){
     let r=1-p-q;
     if(r<-.00001||p<-.00001||q<-.00001)continue;
     const z=r*a[2]+p*b[2]+q*c[2];
     if(depth[i]>=z)continue;
     depth[i]=z;
     const u=((p*b[3]+q*c[3]+r*a[3])/z)|0,v=((p*b[4]+q*c[4]+r*a[4])/z)|0;
     const k=((v>>step)*stride+(u>>step))*4,j=i*4;
     const fog=Math.min(.37,.0014/(z*z));
     let f=1-fog;
     if(u>=1536&&v<512){
       const sx=u-1790+sway,sy=v-49;
       const cast=(sx*sx+sy*sy)*.00018;
       f*=1-.15/(1+cast);
       if(!night&&u>1800){
         const edge=(u*3+v*7+sway+12)%87;
         if(edge<9)f*=.79+Math.abs(edge-4.5)*.043;
       }
     }
     out[j]=sample[k]*(p*b[5]+q*c[5]+r*a[5])*f+fog*(night?50:209);
     out[j+1]=sample[k+1]*(p*b[6]+q*c[6]+r*a[6])*f+fog*(night?43:164);
     out[j+2]=sample[k+2]*(p*b[7]+q*c[7]+r*a[7])*f+fog*(night?48:112);
     out[j+3]=255;
    }
   }
 }
 return function render(cam,ms){
  if(W!==canvas.width||H!==canvas.height){
    W=canvas.width;H=canvas.height;img=ctx.createImageData(W,H);out=img.data;
  }
  sway=6*s((ms||0)*.00054);depth.fill(0,0,W*H);out.fill(0);
  const e=m.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).elements;
  for(let i=0;i<pts.length;i++){
    const a=pts[i],j=i*3,x=pos[j],y=pos[j+1],z=pos[j+2];
    a[0]=x*e[0]+y*e[4]+z*e[8]+e[12];a[1]=x*e[1]+y*e[5]+z*e[9]+e[13];
    a[2]=x*e[3]+y*e[7]+z*e[11]+e[15];
    a[3]=uv[i*2]*2048;a[4]=uv[i*2+1]*2048;
    if(a[3]>512&&a[3]<1024&&a[4]>1024&&a[4]<1536){
     const f=.5+.5*s((ms||0)*.003);
     a[4]=a[4]<1280?a[4]+31*f:a[4]-29*(1-f);
    }
    a[5]=col[j];a[6]=col[j+1];a[7]=col[j+2];
    const zc=a[2];
    mask[i]=(a[0]<-zc?1:0)|(a[0]>zc?2:0)|(a[1]<-zc?4:0)|(a[1]>zc?8:0)|(zc<near?16:0);
    if(zc>=near){
     const result=screen[i],b=1/zc;
     result[0]=(1+a[0]*b)*W/2;result[1]=(1-a[1]*b)*H/2;
     result[2]=b;result[3]=a[3]*b;result[4]=a[4]*b;
     result[5]=a[5];result[6]=a[6];result[7]=a[7];
    }
  }
  for(let i=0;i<tris.length;i+=3){
    const a=tris[i],b=tris[i+1],c=tris[i+2];
    if(mask[a]&mask[b]&mask[c])continue;
    if(!((mask[a]|mask[b]|mask[c])&16))tri(screen[a],screen[b],screen[c]);
    else{
      let path=[],last=pts[c];
      for(const q of [pts[a],pts[b],pts[c]]){
       if((q[2]>=near)!==(last[2]>=near)){
         const t=(near-last[2])/(q[2]-last[2]);
         path.push(project(last.map((x,k)=>x+(q[k]-x)*t)));
       }
       if(q[2]>=near)path.push(project(q));
       last=q;
      }
      for(let j=2;j<path.length;j++)tri(path[0],path[j-1],path[j]);
    }
  }
  ctx.putImageData(img,0,0);
 }
}
// Project the lantern bloom, airborne dust and window shafts into the camera view.
// Keeping this separate lets slow software renderers animate between mesh updates.
function atmosphere(canvas,cam,data,night,time,quality){
 const g=canvas.getContext('2d'),W=canvas.width,H=canvas.height;
 const probe=new T.Vector3(),eye=new T.Vector3().setFromMatrixPosition(cam.matrixWorld);
 const project=(x,y,z)=>{
    probe.set(x,y,z).project(cam);
    if(probe.z<0||probe.z>=1||Math.abs(probe.x)>3.6||Math.abs(probe.y)>3.6)return;
    return [(1+probe.x)*W/2,(1-probe.y)*H/2];
 };
 g.clearRect(0,0,W,H);
 g.globalCompositeOperation='lighter';
 function glow(x,y,r,shade,k){
   if(x<-r||y<-r||x>W+r||y>H+r)return;
   const grad=g.createRadialGradient(x,y,0,x,y,r);
   grad.addColorStop(0,'rgba('+shade+','+k+')');
   grad.addColorStop(.21,'rgba('+shade+','+(k*.5)+')');
   grad.addColorStop(1,'rgba('+shade+',0)');
   g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r);
 }
 const shade=night?'132,182,251':'255,202,126';
 for(const [x,y,z,side] of data.windows){
   let a=project(x,y,z);if(!a)continue;
   const d=Math.hypot(x-eye.x,y-eye.y,z-eye.z);
   const R=H/Math.max(3,d),strength=night?.045:side===1?.44:.17;
   glow(a[0],a[1],R*2.52,shade,strength);
   if(night||side===2||side===3||d<1.6)continue;
   const dx=side===1?-5.1:-2.8,dz=side===0?4.7:1.75;
   for(let j=0;j<7;j++){
     let delta=(j-3)*.17,ox=side===0?delta:0,oz=side===1?delta:0;
     let hi=project(x+ox,3.98,z+oz),lo=project(x+ox,1.66,z+oz);
     let end1=project(x+ox+dx,.83,z+dz+oz),end2=project(x+ox+dx,-1.47,z+dz+oz);
     if(!hi||!lo||!end1||!end2)continue;
     const gradient=g.createLinearGradient(hi[0],hi[1],end1[0],end1[1]);
     gradient.addColorStop(0,'rgba(255,217,146,'+(.018+.009*c(j*11+time*.22))+')');
     gradient.addColorStop(1,'rgba(255,188,112,0)');
     g.fillStyle=gradient;g.beginPath();g.moveTo(...hi);
     g.lineTo(...lo);g.lineTo(...end2);g.lineTo(...end1);g.closePath();g.fill();
   }
 }
 for(const [x,y,z] of data.lights){
   const a=project(x,y,z);if(!a)continue;
   const d=Math.hypot(x-eye.x,y-eye.y,z-eye.z);
   const radius=H/Math.max(d,2.4),pulse=.95+.045*s(time*3.1+x*9)+.024*s(time*6.2+z*2);
   glow(...a,.69*radius,'255,144,36',(night?.46:.25)*pulse);
   glow(...a,.23*radius,'255,214,119',.35*pulse);
 }
 const count=quality?142:59;
 for(let i=0;i<count;i++){
   const x=4.83*s(i*19.48)+.17*s(i+time*.24),y=2.3+1.93*s(i*9.706+time*.048),z=4.1*s(i*16.174+.4);
   const a=project(x,y,z);if(!a)continue;
   g.fillStyle='rgba(255,229,169,'+(.18+.13*s(time*.62+i))+')';
   g.beginPath();g.arc(...a,.54+.31*s(i*23.42),0,tau);g.fill();
 }
 g.globalCompositeOperation='source-over';
}

function gpu(texture,geo,night,room){
 const map=new T.CanvasTexture(texture);
 map.flipY=false;map.anisotropy=4;
 const mat=new T.ShaderMaterial({
  uniforms:{palette:{value:map},night:{value:night?1:0},room:{value:room},haze:{value:night?new T.Vector3(.19,.168,.188):new T.Vector3(.82,.64,.44)},time:{value:0}},
  vertexShader:`
    attribute vec3 color;
    varying vec2 st;varying vec3 worldPos;varying vec3 tint;varying float distanceZ;
    void main(){worldPos=position;st=uv;tint=color;vec4 p=modelViewMatrix*vec4(position,1.);distanceZ=-p.z;gl_Position=projectionMatrix*p;}
  `,
  fragmentShader:`
    uniform sampler2D palette;uniform vec3 haze;uniform float night;uniform float room;uniform float time;
    varying vec2 st;varying vec3 worldPos;varying vec3 tint;varying float distanceZ;
    void main(){
      vec2 loc=st;
      if(st.x>.25 && st.x<.5 && st.y>.5 && st.y<.75)loc.y+=.004*sin(st.x*134.+time*2.7)*sin(st.y*88.-time*2.);
      vec3 rgb=texture2D(palette,loc).rgb*tint;
      vec3 N=normalize(cross(dFdx(worldPos),dFdy(worldPos)));
      vec3 V=normalize(cameraPosition-worldPos);
      vec3 L=normalize(vec3(4.,4.,-2.)-worldPos);
      float rough=dot(rgb,vec3(.21,.72,.07));
      float sheen=pow(max(0.,dot(N,normalize(L+V))),28.);
      float byWindow=smoothstep(-1.,4.7,worldPos.x);
      float weave=sin(worldPos.z*41.+time*.73)*sin(worldPos.x*17.+time*.81);
      bool water=st.x>.25 && st.x<.5 && st.y>.5 && st.y<.75;
      if(water){
       float rings=length(worldPos.xz-(room<.5?vec2(0.,-1.34):vec2(-3.15,.17)));
       float ripple=sin(rings*49.-time*4.)+.54*weave;
       rgb+=vec3(.2,.41,.42)*smoothstep(.64,1.52,ripple);
      }
      if(worldPos.y<.035){
       vec2 p=worldPos.xz;
       vec2 center=room<.5?vec2(0.,-1.34):room<1.5?vec2(0.,-2.62):vec2(0.,-3.6);
       vec2 size=room<.5?vec2(.55,.53):room<1.5?vec2(1.7,.64):vec2(2.62,1.82);
       float sway=sin(time*.48)*.055;
       vec2 d=max(abs(p-center-vec2(-.22+sway,.14))-size,vec2(0.));
       float shade=1.-.52*exp(-dot(d,d)*5.7);
       float lattice=sin(p.z*6.6+p.x*2.4+sway*3.)*sin(p.x*3.75+sway);
       rgb*=shade*(1.-.115*byWindow*smoothstep(-.4,.22,lattice));
      }
      rgb+=vec3(1.,.82,.47)*(.18+.39*rough)*sheen*(1.-night*.75);
      rgb*=1.+byWindow*.07*(1.-night);
      rgb*=1.+night*.023*sin(time*2.7+worldPos.x*.75);
      gl_FragColor=vec4(mix(rgb,haze,min(.37,.0014*distanceZ*distanceZ)),1.);
    }
  `,side:T.DoubleSide});
 return new T.Mesh(geo,mat);
}
window.mountPalace=function mountPalace(host,en,still){
 const t=(a,b)=>en?b:a;
 const rooms=[
  [t('Harem','Harem'),t('Hanedan ailesinin yaşadığı Harem, avlulara açılan daireleri, hamamları ve eğitim mekânlarıyla saray içinde bir yerleşkeydi.','The Harem housed the imperial family. Its apartments, baths and teaching spaces formed a community around a series of courtyards.'),
   [t('Havuz','Fountain'),t('Harem’deki III. Murad Has Odası’nın mermer çeşmesi, saray mimarisinde suyun sesinden ve serinliğinden nasıl yararlanıldığını gösterir.','The marble fountain in Murad III’s privy chamber shows how palace architects used the sound and cooling effect of water.')],
   [t('Sedir','Divan seat'),t('Duvar boyunca uzanan alçak sedirler minder ve yastıklarla döşenirdi. Ortada kalan alan, odanın gün içinde farklı amaçlarla kullanılmasına imkân verirdi.','Cushions lined low seats along the walls. The open centre allowed the same room to serve different purposes throughout the day.')],
   [t('Çiniler','Tiles'),t('Harem’in bazı odalarında İznik çinilerinin kobalt mavisi, firuze ve mercan kırmızısı yan yana görülür. Laleler ve karanfiller sık rastlanan motiflerdir.','In several Harem rooms, İznik tiles combine cobalt blue, turquoise and coral red. Tulips and carnations are recurring motifs.')]],
  [t('Divan','Council'),t('İkinci avludaki Kubbealtı, Dîvân-ı Hümâyun’un toplandığı yerdi. Sadrazam ve divan üyeleri devlet işlerini görüşür, halkın dilekçelerini değerlendirirdi.','The Imperial Council met in the second courtyard, beneath the domes of the Kubbealtı. The grand vizier and council members discussed state affairs and considered petitions.'),
   [t('Kafes','Grille'),t('Padişah, Adalet Kasrı’na bağlı kafesli pencereden divan toplantılarını görünmeden dinleyebilirdi.','A screened window connected to the Tower of Justice allowed the sultan to listen to council meetings unseen.')],
   [t('Kayıtlar','Records'),t('Divanda kararlaştırılan önemli hükümlerin suretleri Mühimme defterlerine kaydedilirdi. Bu defterler bugün Osmanlı tarihinin temel kaynaklarındandır.','Copies of important council orders were entered in the Mühimme registers, now major sources for Ottoman history.')],
   [t('Oturma düzeni','Seating'),t('Sadrazam toplantıya başkanlık ederdi. Vezirler, kazaskerler, defterdarlar ve nişancı, görevlerine göre belirlenen yerlerde otururdu.','The grand vizier presided. Viziers, senior judges, treasury officials and the chancellor sat in places assigned by office.')]],
  [t('Arz Odası','Audience Chamber'),t('Üçüncü avluda, Bâbüssaâde’nin hemen ardında yer alan Arz Odası, padişahın devlet görevlilerini ve elçileri kabul ettiği mekândı.','Just inside the Gate of Felicity in the third courtyard, the sultan received officials and foreign envoys in the Audience Chamber.'),
   [t('Taht','Throne'),t('Arz Odası’ndaki taht, minderlerle döşenen geniş bir sedir biçimindedir. Padişah burada divan üyelerinin sunduğu kararları dinlerdi.','The throne took the form of a broad cushioned platform. Here the sultan heard reports of the council’s decisions.')],
   [t('Baldaken','Canopy'),t('III. Mehmed dönemine ait tahtın dört sütunlu örtüsü, kabul töreninde padişaha ayrılan alanı belirginleştirirdi.','The four-column canopy of the throne, dating to Mehmed III’s reign, marked the space reserved for the sultan at an audience.')],
   [t('Çeşme','Fountain'),t('Arz Odası’nın çeşmesinde akan suyun, içerideki konuşmaların dışarıdan duyulmasını güçleştirdiği anlatılır.','Tradition holds that water flowing from the chamber’s fountain helped mask conversations inside the room.')]]
 ];
 const root=document.createElement('div');root.className='dv-palace';
 const btn=(name,label,mark)=>'<button type="button" class="pl-'+name+'" title="'+label+'" aria-label="'+label+'">'+(mark||label)+'</button>';
 root.innerHTML=`
 <div class="pl-bar"><div class="pl-rooms">${rooms.map((r,i)=>btn('room'+i,r[0])).join('')}</div>
 <div class="pl-tools">${btn('light',t('Gece','Night'),'☾')}${btn('reset',t('Başlangıca dön','Reset view'),'↺')}${btn('vr','VR')}</div></div>
 <div class="pl-stage">
  <canvas tabindex="0" aria-label="${t('Saray gezisi. Hareket için WASD, bakış için yön tuşları.','Palace walk. WASD to walk, arrow keys to look.')}"></canvas>
  <canvas aria-hidden="true" class="pl-atmosphere"></canvas>
  <div class="pl-pins">${[1,2,3].map(i=>btn('pin'+i,''+i,''+i)).join('')}</div>
  <div class="pl-pad">${['w','a','s','d'].map((k,i)=>btn(k,[t('İleri','Forward'),t('Sol','Left'),t('Geri','Back'),t('Sağ','Right')][i],['↑','←','↓','→'][i])).join('')}</div>
  <div class="pl-status" role="status"></div>
 </div>
 <div class="pl-route">
 ${btn('photo',t('Gerçek fotoğraf','View photograph'))}
 ${btn('tour',t('Rehberli tur','Guided tour'))}
 ${btn('next',t('Sonraki oda →','Next room →'))}</div>
 <figure class="pl-reference" hidden></figure>
 <div class="pl-choice"></div>
 <div class="pl-description" aria-live="polite"></div>
 <div class="pl-foot">${t('Temsilî 3D gezi · Bakmak için sürükle, yürümek için WASD veya ekrandaki okları kullan.','Illustrative 3D tour · Drag to look. Use WASD or the on-screen arrows to walk.')}</div>`;
 host.replaceChildren(root);
 const el=k=>root.querySelector('.pl-'+k),stage=el('stage'),canvas=root.querySelector('canvas'),status=el('status');
 const ctl=new AbortController(),on=(a,n,f)=>a.addEventListener(n,f,{signal:ctl.signal});
 let renderer=null,cpuDraw,mesh,data,texture,room=0,night=false,dead=false,dirty=true,stamp=0,raf=0,yaw=0,pitch=.072,drag=null,xr=null;
 const fx=el('atmosphere');
 let tour=null;
 let sheet=null,fast=false,fullAt=0,avgCost=0,lastFX=0;
 const keys=new Set(),scene=new T.Scene(),rig=new T.Group(),cam=new T.PerspectiveCamera(63,1,.045,65),probe=new T.Vector3(),aim=new T.Vector3();
 scene.add(rig);rig.add(cam);
 let gl;
 try{gl=canvas.getContext('webgl2',{alpha:false,antialias:true})}catch{}
 if(gl){
   renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true});renderer.xr.enabled=true;
   renderer.xr.setReferenceSpaceType('local-floor');
 }
 const pins=[1,2,3].map(i=>el('pin'+i));
 function resize(){
  let w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight);
  if(xr)return;
  fx.width=Math.floor(Math.min(1100,w));fx.height=Math.max(1,Math.floor(fx.width*h/w));
  cam.aspect=w/h;cam.fov=w<h?79:63;cam.updateProjectionMatrix();
  if(renderer){
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));renderer.setSize(w,h,false);
  }else{
    let ratio=Math.min(1.45,Math.sqrt((fast?(avgCost>90?108000:184000):610000)/(w*h)));
    canvas.width=Math.max(1,Math.floor(w*ratio));canvas.height=Math.max(1,Math.floor(h*ratio));
  }
  dirty=true;
 }
 function discard(){
   if(mesh){scene.remove(mesh);mesh.material.uniforms.palette.value.dispose();mesh.material.dispose();mesh=null}
   data?.geo.dispose();cpuDraw=null;
 }
 function build(){
   discard();
   data=chamber(room,night);texture=atlas(room,night,sheet);
   if(renderer){mesh=gpu(texture,data.geo,night,room);scene.add(mesh)}
   else cpuDraw=cpu(canvas,texture,data.geo,night);
   root.classList.toggle('pl-night',night);dirty=true;
 }
 function reset(){
   yaw=0;pitch=.072;rig.position.set(0,xr&&el('vr').dataset.floor==='false'?1.64:0,3.55);rig.rotation.set(0,0,0);
   cam.position.set(0,1.64,0);keys.clear();dirty=true;
 }
 function choose(i,focus=false){
   const info=rooms[room];
   el('description').textContent=i===-1?info[1]:info[i+2][1];
   [...el('choice').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i+1));
   pins.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
   if(focus&&!xr){
     reset();
     if(i!==-1){
      const [x,y,z]=data.points[i],dz=rig.position.z-z;
      yaw=-Math.atan2(x,dz);pitch=Math.atan2(y-1.64,Math.hypot(x,dz));
     }
   }
 }
 function photo(visible){
  const box=el('reference');
  if(visible){
   const image=recentViews[10+room];
   box.innerHTML=`<img src="worlds/photo${10+room}.webp" alt="${image[+en]}"><figcaption>${image[+en]} · ${image[2]}<br>${recentCredit(10+room)}</figcaption>`;
  }
  box.hidden=!visible;
  el('photo').setAttribute('aria-pressed',visible);
  root.classList.toggle('show-reference',visible);
  resize();
 }
 function touring(active){
  tour=active?{time:0,spot:-1}:null;
  el('tour').setAttribute('aria-pressed',active);
  const title=active?t('Turu durdur','Stop tour'):t('Rehberli tur','Guided tour');
  el('tour').textContent=title;el('tour').setAttribute('aria-label',title);el('tour').title=title;
  if(active){reset();photo(false)}
 }
 on(el('photo'),'click',()=>{touring(false);photo(el('reference').hidden)});
 on(el('tour'),'click',()=>touring(!tour));
 on(el('next'),'click',()=>{touring(false);enter((room+1)%rooms.length)});
 function enter(n){
   room=n;reset();build();const current=rooms[n];
   for(let j=0;j<3;j++){
    el('room'+j).setAttribute('aria-pressed',j===n);
    pins[j].title=current[j+2][0];pins[j].setAttribute('aria-label',current[j+2][0]);
   }
   el('choice').replaceChildren();
   [t('Oda','Room'),...current.slice(2).map(([label],i)=>(i+1)+' · '+label)].forEach((name,j)=>{
    const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=()=>{touring(false);choose(j-1,true)};el('choice').append(b);
   });
   choose(-1);if(!el("reference").hidden)photo(true);
 }
 function move(fwd,strafe,dt){
   const pace=2.24*dt/Math.max(1,Math.hypot(fwd,strafe));
   let a=yaw;
   if(xr){renderer.xr.getCamera().getWorldDirection(aim);a=Math.atan2(-aim.x,-aim.z)}
   let pos=rig.position,x=cap(pos.x+(strafe*c(a)-fwd*s(a))*pace,-3.87,3.87),z=cap(pos.z+(-fwd*c(a)-strafe*s(a))*pace,-3.87,4.93);
   const clear=(X,Z)=>!data.blockers.some(([u,v,w,d])=>Math.abs(X-u)<w&&Math.abs(Z-v)<d);
   if(clear(x,pos.z))pos.x=x;
   if(clear(pos.x,z))pos.z=z;
   dirty=true;
 }
 function tick(ms){
  if(dead)return;
  const dt=cap((ms-stamp)/1000,0,.115);stamp=ms;
  let f=+keys.has('w')-keys.has('s'),r=+keys.has('d')-keys.has('a');
  if(xr){
    for(const src of xr.inputSources){
     const axes=src.gamepad?.axes;
     if(!axes||axes.length<2)continue;
     let h=axes[axes.length-2],v=axes[axes.length-1];
     if(Math.abs(h)>.14)r+=h;if(Math.abs(v)>.14)f-=v;
    }
  }
  if(tour&&(keys.size||drag||xr))touring(false);
  if(tour&&!document.hidden){
   tour.time+=dt;
   if(tour.time>=24){
    if(room===rooms.length-1)touring(false);
    else{enter(room+1);tour.time=0;tour.spot=-1}
   }
   if(tour){
    const j=Math.floor(tour.time/8);
    if(tour.spot!==j){
     choose(j);tour.spot=j;tour.settled=false;tour.yaw=yaw;tour.pitch=pitch;
     const [x,y,z]=data.points[j],dz=rig.position.z-z;
     tour.a=-Math.atan2(x,dz);tour.b=Math.atan2(y-1.64,Math.hypot(x,dz));
    }
    const u=still?1:Math.min(1,(tour.time%8)/2.2),mix=u*u*(3-2*u);
    yaw=tour.yaw+Math.atan2(s(tour.a-tour.yaw),c(tour.a-tour.yaw))*mix;
    pitch=tour.pitch+(tour.b-tour.pitch)*mix;
    if(u<1||!tour.settled)dirty=true;
    tour.settled=u===1;
   }
  }
  if(f||r)move(f,r,dt);
  if(keys.size){
    yaw+=(+keys.has('arrowleft')-keys.has('arrowright'))*1.52*dt;
    pitch=cap(pitch+(+keys.has('arrowup')-keys.has('arrowdown'))*dt,-1.28,1.28);dirty=true;
  }
  if(!renderer){
    const moving=keys.size||drag&&dirty;
    if(moving){fullAt=ms+170;if(!fast){fast=true;resize()}}
    else if(fast&&ms>fullAt){fast=false;resize()}
  }
  if(!xr&&dirty){
    cam.rotation.set(pitch,yaw,0,'YXZ');
    rig.updateMatrixWorld(true);
    data.points.forEach(([x,y,z],i)=>{
     const p=pins[i];probe.set(x,y,z).project(cam);
     const visible=Math.abs(probe.x)<.94&&Math.abs(probe.y)<.9&&probe.z>0&&probe.z<1;
     p.hidden=!visible;
     if(visible){p.style.left=(probe.x+1)*50+'%';p.style.top=(1-probe.y)*50+'%'}
    });
  }
  if(!xr&&(dirty||!still&&ms-lastFX>(renderer?38:91))){
    atmosphere(fx,cam,data,night,still?0:ms*.001,!fast);lastFX=ms;
  }
  if(dirty||xr||!still&&(renderer||room!==1)&&ms-(tick.last||0)>(renderer?42:Math.max(380,avgCost*6))){
    if(renderer){
      mesh.material.uniforms.time.value=still?0:ms*.001;
      renderer.render(scene,cam);
    }else{
      const before=performance.now();
      cpuDraw(cam,still?0:ms);const cost=performance.now()-before;
      avgCost=avgCost ? .8*avgCost+.2*cost : cost;
    }
    dirty=false;tick.last=ms;
  }
  if(!renderer)raf=requestAnimationFrame(tick);
 }
 for(let i=0;i<3;i++){
   on(el('room'+i),'click',()=>{touring(false);enter(i)});on(pins[i],'click',()=>{touring(false);choose(i)});
 }
 on(el('light'),'click',()=>{
   night=!night;
   const btn=el('light');btn.textContent=night?'☀':'☾';btn.title=night?t('Gündüz','Day'):t('Gece','Night');btn.setAttribute('aria-label',btn.title);
   build();
 });
 on(el('reset'),'click',()=>{touring(false);reset();choose(-1)});
 on(canvas,'pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return;
   canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);
   drag={x:e.clientX,y:e.clientY,a:yaw,b:pitch,id:e.pointerId};
 });
 on(canvas,'pointermove',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   yaw=drag.a+(e.clientX-drag.x)*.005;
   pitch=cap(drag.b+(e.clientY-drag.y)*.005,-1.3,1.3);dirty=true;
 });
 on(canvas,'lostpointercapture',()=>drag=null);
 const codes=['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown'];
 on(host,'keydown',e=>{
   let k=e.key.toLowerCase();if(!codes.includes(k)||e.metaKey||e.ctrlKey||e.altKey)return;
   e.preventDefault();e.stopPropagation();keys.add(k);
 });
 on(window,'keyup',e=>keys.delete(e.key.toLowerCase()));
 on(window,'blur',()=>keys.clear());
 for(let k of codes.slice(0,4)){
   const b=el(k);
   on(b,'pointerdown',e=>{b.setPointerCapture(e.pointerId);keys.add(k);b.classList.add('pl-held')});
   on(b,'lostpointercapture',()=>{keys.delete(k);b.classList.remove('pl-held')});
   on(b,'click',e=>{if(!e.detail)move((k==='w')-(k==='s'),(k==='d')-(k==='a'),.19)});
 }
 const vr=el('vr');vr.hidden=true;
 if(renderer&&navigator.xr){
  navigator.xr.isSessionSupported('immersive-vr').then(ok=>{if(ok&&!dead){vr.hidden=false;el('foot').textContent+=t(' VR’da tetikle oda değiştir.',' In VR, press the trigger to change rooms.')}}).catch(()=>{});
  on(vr,'click',async()=>{
   if(xr){await xr.end();return}
   try{
    const session=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor']});
    if(dead){await session.end();return}
    xr=session;keys.clear();status.textContent='';
    const floor=await session.requestReferenceSpace('local-floor').then(()=>true,()=>false);
    renderer.xr.setReferenceSpaceType(floor?'local-floor':'local');
    vr.dataset.floor=floor?'true':'false';reset();
    session.addEventListener('select',()=>{if(!dead)enter((room+1)%3)});
    session.addEventListener('end',()=>{xr=null;if(!dead){reset();resize()}},{once:true});
    await renderer.xr.setSession(session);
   }catch(error){
    if(xr)await xr.end().catch(()=>{});
    xr=null;status.textContent=t('VR oturumu açılamadı.','Unable to open VR session.');
   }
  });
 }
 const source=new Image();
 source.onload=()=>{if(dead)return;sheet=source;build()};
 source.src='horizons/palace/surfaces.webp';
 const observer=new ResizeObserver(resize);observer.observe(stage);resize();enter(0);
 if(renderer)renderer.setAnimationLoop(tick);else raf=requestAnimationFrame(tick);
 return ()=>{
   dead=true;source.onload=null;ctl.abort();observer.disconnect();cancelAnimationFrame(raf);
   renderer?.setAnimationLoop(null);
   if(xr)xr.end().catch(()=>{});
   discard();renderer?.dispose();root.remove();
 };
};
