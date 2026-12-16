import * as T from 'three';
const pi=Math.PI,s=Math.sin,c=Math.cos;
const gold=0xe0aa51,stone=0xe4cba3,light=0xfde5bd,brick=0xd98b67,trim=0xad825b,lead=0x516572,deep=0x1d303b,teal=0x427679,pale=0x98a6a2,plum=0x803b2f;

function build(i,earlier=false){
 let stage=0;
 const parts=[[],[],[],[]], palette=new Map();
 function add(g,x,y,z,tint,angle=0,roll=0){
  if(roll)g.rotateZ(roll);
  if(angle)g.rotateY(angle);
  g.translate(x,y,z);
  if(!palette.has(tint))palette.set(tint,palette.size);
  const color=palette.get(tint),indices=g.index?.array,vertices=g.attributes.position.array,normals=g.attributes.normal.array,out=parts[stage];
  for(let n=0;n<(indices?.length||vertices.length/3);n++){
   const k=3*(indices?indices[n]:n);
   out.push(vertices[k],vertices[k+1],vertices[k+2],normals[k],normals[k+1],normals[k+2],color);
  }
  g.dispose();
 }
 function box(x,y,z,w,h,d,m,a=0,b=0){add(new T.BoxGeometry(w,h,d),x,y+h/2,z,m,a,b)}
 function cyl(x,y,z,r,h,m,t=r,n=24,open=false){add(new T.CylinderGeometry(t,r,h,n,1,open),x,y+h/2,z,m)}
 function sphere(x,y,z,r,h,m,n=12){add(new T.SphereGeometry(r,n,6).scale(1,h/r,1),x,y,z,m)}
 function frieze(x,y,z,w,d,m){box(x,y,z,w+.14,.12,d+.14,m);box(x,y+.12,z,w+.26,.065,d+.26,light)}
 function ring(n,fn){for(let j=0;j<n;j++){let a=2*pi*j/n;fn(s(a),c(a),a,j)}}
 function both(fn){fn(-1);fn(1)}
 function steps(w,d,river=false){
  box(0,-.74,0,w+.3,.45,d+.3,0x293030);
  box(0,-.3,0,w+.41,.07,d+.41,gold);
  box(0,-.23,0,w+.3,.14,d+.3,0x403931);
  box(0,-.09,0,w,.09,d,river?teal:0x9d8b72);
  if(!river){box(0,0,0,w-1,.08,d-1,trim);box(0,.08,0,w-1.24,.08,d-1.24,stone)}
 }
 function tree(x,z,h,y=0){
  cyl(x,y,z,.07,h*.37,trim,.06,7);
  for(let j=0;j<7;j++){
   const radius=h*(.146-.014*j);
   const conifer=new T.CylinderGeometry(radius*.42,radius,h*.27,9,1);
   const v=conifer.attributes.position;
   for(let k=0;k<v.count;k++){
    const scale=.8+.36*noise((v.getX(k)+1)*77,(v.getZ(k)+1)*43+j);
    v.setXYZ(k,v.getX(k)*scale,v.getY(k)+.11*scale,v.getZ(k)*scale)
   }
   conifer.computeVertexNormals();
   add(conifer,x,y+h*(.23+.101*j),z,j>4?0x567158:j%2?0x314939:0x2d5244)
  }
 }
 function windowAt(x,y,z,w,h,a=0,glow=false){
  const f=(dist,off,width,height,color)=>box(x+s(a)*dist,y+off,z+c(a)*dist,width,height,.04,color,a);
  f(.005,-.05,w+.11,h+.09,trim);
  f(.03,0,w,h,glow?0xffbe5b:deep);
  f(.06,0,.027,h,gold);
  f(.062,h*.62,w,.025,gold);
  f(.04,-.055,w+.13,.055,light);
 }
 function shell(x,y,z,w,h,d,m){
  both(k=>{box(x+k*(w/2-.1),y,z,.2,h,d,m);box(x,y,z+k*(d/2-.1),w-.41,h,.2,m)});
  frieze(x,y+h,z,w,d,trim)
 }
 function arc(x,y,z,r,width,depth,m,a=0,ratio=1){
  const sh=new T.Shape();
  sh.absarc(0,0,r+width,0,pi,false);sh.absarc(0,0,r,pi,0,true);sh.closePath();
  const g=new T.ExtrudeGeometry(sh,{depth,bevelEnabled:false,curveSegments:9});g.translate(0,0,-depth/2);g.scale(1,ratio,1);
  add(g,x,y,z,m,a)
 }
 function column(x,y,z,h,r,m=light){
  cyl(x,y,z,r*1.35,.17,m);cyl(x,y+.17,z,r,h-.31,m,r*.85,10);cyl(x,y+h-.14,z,r,.14,m,r*1.5,10)
 }
 function dome(x,y,z,r,h,n=24,m=lead,top=true){
  add(new T.SphereGeometry(r,n,8,0,2*pi,0,pi/2).scale(1,h/r,1),x,y,z,m);
  cyl(x,y-.07,z,r*1.02,.08,pale,r*1.02,n,true);
  if(r>.8)ring(n/2,(u,v,a)=>{
   let prev=[x+r*u,y,z+r*v];
   for(let j=1;j<=6;j++){
    const b=j*pi/12,q=[x+r*c(b)*u,y+h*s(b),z+r*c(b)*v],length=Math.hypot(...q.map((v,k)=>v-prev[k]));
    const bar=new T.CylinderGeometry(.02,.02,length+.018,4,1,true),dir=new T.Vector3(...q.map((v,k)=>v-prev[k])).normalize();
    bar.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir));
    add(bar,...q.map((v,k)=>(v+prev[k])/2),pale);prev=q;
   }
  });
  if(r>1.3){
   cyl(x,y-.15,z,r+.11,.06,trim,r+.08,n,true);
   cyl(x,y+h-.04,z,.18,.08,gold,.13,14);
   if(i<3)add(new T.TorusGeometry(.117,.026,5,14,pi*1.52),x,y+h+.66,z,gold,0,pi*.74)
  }
  if(top){let f=Math.min(1,r*.48);cyl(x,y+h-.03,z,.11*f,.68*f,gold,.021*f,9);sphere(x,y+h+.28*f,z,.09*f,.1*f,gold)}
 }
 function drum(x,y,z,r,h,n,m){
  cyl(x,y,z,r,h,m,r,n*2,true);
  cyl(x,y,z,r+.06,.1,trim,r+.06,n*2,true);
  ring(n,(u,v,a)=>windowAt(x+r*u,y+.18,z+r*v,Math.min(.31,3*r/n),h-.29,a));
 }
 function minaret(x,z,h,floors,m){
  cyl(x,.13,z,.59,1.58,m,.59,8);
  cyl(x,1.71,z,.59,1.03,m,.32,10);
  cyl(x,2.74,z,.32,h-5,m,.237,14);
  for(let j=0;j<floors;j++){
   let base=h-3.68-j*1.86;
   cyl(x,base-.38,z,.28,.26,trim,.48,14);
   cyl(x,base-.12,z,.48,.12,light,.53,14);
   cyl(x,base,z,.51,.22,m,.5,14);
   cyl(x,base+.22,z,.51,.05,gold,.51,14);
   ring(14,(u,v,a)=>box(x+u*.51,base+.025,z+v*.51,.097,.15,.019,deep,a));
  }
  for(let j=0;j<4;j++)cyl(x,2.77+j*.086,z,.329,.038,j%2?trim:gold,.329,14,true);
  cyl(x,h-2.32,z,.338,.11,trim,.344,14);
  cyl(x,h-2.27,z,.31,2.15,lead,.016,14);cyl(x,h-.16,z,.05,.38,gold,.016,8);sphere(x,h+.1,z,.079,.079,gold)
 }
 function courtyard(w,edge,length,n){
  const step=w/n;
  for(let j=0;j<=n;j++){
   let x=-w/2+j*step;
   column(x,.16,edge+length,1.64,.12);
   if(j<n){arc(x+step/2,1.8,edge+length,step/2-.08,.15,.25,stone);dome(x+step/2,2.69,edge+length,step*.46,.47,12)}
  }
  frieze(0,2.52,edge+length,w+.44,step,light);
  const count=Math.round(length/step);
  both(k=>{
   const x=w*k/2;
   for(let j=0;j<count;j++){
    let z=edge+j*length/count;
    column(x,.16,z,1.64,.12);
    arc(x,1.8,z+length/count/2,length/count/2-.08,.15,.25,stone,pi/2);
    dome(x,2.69,z+length/count/2,step*.46,.47,12)
   }
   frieze(x,2.52,edge+length/2,step,length,light)
  });
  cyl(0,.16,edge+length/2,.83,.44,stone,.95,10);cyl(0,.6,edge+length/2,.81,.04,teal);
  ring(6,(u,v)=>column(.69*u,.62,edge+length/2+.69*v,.85,.047));dome(0,1.47,edge+length/2,1,.43,12)
 }
 function mosque(aya,sel){
  const m=aya?brick:stone,w=aya?9.5:9,d=aya?12:9,h=aya?4:3.72,R=sel?3.34:aya?2.45:2.33;
  const offset=aya?0:3.1;
  steps(14.5,aya?15.7:19.2);
  box(0,.16,-offset,w-.35,.05,d-.4,plum);
  for(let j=-3;j<=3;j++)box(j,.21,-offset,.038,.02,d-.43,gold);
  both(k=>{for(let j=-2;j<3;j++)tree(k*6.6,j*2.7,1.2+.65*((j+3)%3))});
  stage=1;
  shell(0,.16,-offset,w,h,d,m);
  const p=sel?8:4;
  ring(p,(_,v,a)=>{
   let b=a+pi/p;
   const x=(R+.24)*s(b),z=(R+.24)*c(b)-offset;
   column(x,.19,z,5.77,sel?.32:.47);
  });
  ring(4,(u,v,a,j)=>{
   const width=j%2?d:w,len=j%2?w:d;
   for(let n=-5;n<=5;n++){
    let x=u*len/2+v*width*n/12,z=v*len/2-u*width*n/12-offset;
    if(j===2){
     const x0=x-u*.21,z0=z-v*.21;
     windowAt(x0,.65,z0,.37,1.08,a+pi,n%2===0);
     windowAt(x0,2.38,z0,.42,.9,a+pi,true)
    }
    if(n===0&&j===0){box(x,.16,z+.045,1.22,2.2,.17,trim);box(x,.16,z+.16,.93,1.97,.1,deep);arc(x,2.09,z+.2,.47,.12,.15,gold);continue}
    for(let k=0;k<2;k++)windowAt(x,.7+k*1.76,z,.38,.9,a,k===1&&n%3===0);
    if(aya&&Math.abs(n)%2===0){box(x+u*.36,0,z+v*.36,.56,4.54,.99,brick,a);box(x+u*.17,4.53,z+v*.17,.49,1.26,.51,m,a)}
   }
  });
  if(aya){
   both(k=>{
    for(let n=-2;n<=2;n++){
     let z=n*2;
     box(k*5.01,4.49,z,.94,.17,.6,lead);
     box(k*4.86,5.74,z,.73,.11,.58,lead)
    }
   });
   for(let j=-2;j<=2;j++){
    const x=j*1.48;
    cylinderEntry(x)
   }
   function cylinderEntry(x){
    column(x-.68,.16,7.02,1.56,.116);
    arc(x,1.72,7.02,.58,.103,.25,light);
    dome(x,2.48,6.83,.73,.46,12)
   }
   column(3.64,.16,7.02,1.56,.116);
   frieze(0,2.29,6.83,7.49,1.4,brick)
  }
  const cx=R*1.55;
  ring(4,(u,v,a,j)=>{
   const ax=u*cx/2,az=v*cx/2-offset;
   arc(ax,4.36,az,cx*.43,.24,.31,light,a)
  });
  cyl(0,3.54,-offset,1.28,.075,gold,1.28,24,true);cyl(0,3.59,-offset,.022,2.65,gold);
  ring(12,(u,v)=>sphere(u*1.28,3.49,v*1.28,.095,.105,0xffcb70,7));
  stage=2;
  if(!sel)ring(4,(u,v,a,j)=>{
   let dist=aya?(j%2?3.45:3.72):2.78;
   if(aya&&j%2){
    box(u*2.54,4.33,0,.46,2.55,5.08,m);
    arc(u*2.55,5.06,0,1.95,.36,.54,light,a);
    for(let k=-3;k<=3;k++)windowAt(u*2.78,4.79,k*.49,.25,1.13,a)
   }else{
    drum(u*dist,4.13,v*dist-offset,1.83,.87,18,m);
    dome(u*dist,5,v*dist-offset,1.91,1.31,24)
   }
  });
  ring(4,(u,v,a,j)=>{
   let b=a+pi/4;
   const x=s(b)*4.65,z=c(b)*(aya?5.9:4.65)-offset;
   drum(x,4.13,z,1.04,.61,10,m);dome(x,4.74,z,1.13,.77,16);
   let dist=sel?3.53:3.15;
   cyl(s(b)*dist,4.3,c(b)*dist-offset,.53,2.44,m,.47,8);
   dome(s(b)*dist,6.74,c(b)*dist-offset,.5,.5,12)
  });
  drum(0,5.77,-offset,R,1.12,aya?40:32,m);
  dome(0,6.89,-offset,R+.1,sel?2.66:aya?1.66:2.06,40);
  if(sel)ring(8,(u,v,a)=>{cyl(3.43*u,4.1,3.43*v-offset,.51,3.41,stone,.41,8);dome(3.43*u,7.51,3.43*v-offset,.47,.44,10)});
  stage=3;
  if(aya&&earlier)return;
  both(k=>{
   both(j=>minaret(k*(aya?5.68:5.07),j*(aya?6.31:4.99)-offset,aya?(j===1?10.3:10.85):sel?14.7:13.6,aya?1:3,aya&&k===1&&j===-1?brick:light));
   if(!aya&&!sel)minaret(k*5.07,8.06,11.91,2,light)
  });
  if(!aya){
   courtyard(9,.99,7,6);
   both(k=>{
    for(let n=0;n<6;n++)column(k*5.07,.16,-6.8+n*1.43,2.09,.098);
    frieze(k*5.07,2.25,-3.22,.96,7.6,trim);
    for(let n=0;n<5;n++){
     arc(k*5.07,1.63,-6.08+n*1.43,.59,.117,.23,light,pi/2);
     dome(k*5.07,2.45,-6.08+n*1.43,.59,.39,10);
    }
   });
   both(k=>box(k*.92,.17,8.35,.41,3.17,.46,stone));
   arc(0,2.33,8.35,.7,.21,.56,light);
   frieze(0,3.31,8.35,2.21,.56,trim);
   box(0,.17,8.98,2.5,.1,.76,light)
  }
 }
 function palace(){
  steps(27,11,true);box(0,0,-1.18,26,.35,8.35,trim);box(0,.35,-1.18,26.2,.09,8.47,light);
  for(let j=-11;j<=11;j++)tree(j,-4.58,1.67+.63*s(j*7),.43);
  for(let j=0;j<4;j++)box(0,j*.11,3.8-.22*j,2.4,.11,.52,stone);
  for(let j=-25;j<=25;j++)if(Math.abs(j)>2)box(j*.5,.44,2.89,.084,.31,.11,light);
  both(k=>box(k*6.92,.76,2.89,11.31,.06,.12,light));
  stage=1;
  for(let j=-2;j<=2;j++){
   const x=j*4.82,w=4.82,d=j%2?3.5:4.54,h=j===0?4.8:j%2?3.35:3.88;
   shell(x,.46,-.74,w,h,d,light);
   box(x,1.95,-.74,w,.1,d,trim);
   both(k=>{for(let n=-2;n<=2;n++){
    let z=-.74+k*d/2;
    for(let b=0;b<2;b++)windowAt(x+n*.88,.79+b*1.65,z,.47,b?(h-2.33):.91,k===1?0:pi);
    if(k===-1){
     windowAt(x+n*.88,.79,z+.21,.47,.91,0,n%2===0);
     windowAt(x+n*.88,2.44,z+.21,.47,h-2.33,0,true)
    }
    if(k===1){arc(x+n*.88,h-.03,z+.07,.27,.084,.09,trim);box(x+n*.88,2.02,z+.07,.78,.09,.13,trim)}
   }});
   both(k=>{for(let n=-1;n<=1;n++)for(let b=0;b<2;b++)windowAt(x+k*w/2,.83+b*1.65,n-.74,.54,.81,k*pi/2)});
   stage=2;
   for(let n=-3;n<=3;n++){column(x+n*.76,.49,d/2-.47,h+.04,.103);column(x+n*.76,2.1,d/2-.36,h-1.6,.063,trim)}
   frieze(x,h+.68,-.74,w-.1,d+.25,light);
   box(x,h+.87,-.74,w-.14,.34,d-.14,lead);
   for(let n=-8;n<=8;n++)box(x+n*.28,h+.88,d/2-.63,.085,.38,.09,light);
   frieze(x,h+1.23,d/2-.63,w-.13,.067,light);
   for(let n=-2;n<=2;n++){
    const X=x+n*.88,Z=d/2-.56;
    add(new T.TorusGeometry(.079,.026,5,9),X,h+.39,Z,gold)
   }
   for(let n=-5;n<=5;n++)box(x+n*.4,h+.54,d/2-.5,.16,.16,.25,light);
   if(j===0){
    both(k=>box(k*1.19,h+1.59,1.77,2.61,.14,.21,trim,0,-k*.36));
    sphere(0,h+1.64,1.76,.29,.29,gold);
    dome(0,h+1.07,-.74,1.69,.99,20)
   }
   stage=1;
  }
  stage=3;
  both(k=>{for(let j=0;j<3;j++){tree(k*(9.54+j),2.27,1.8+.4*(j%2),.43);cyl(k*(2.3+j*3),4.97,-1.39,.18,.81,light)}})
 }
 function tower(){
  steps(9,9);
  ring(14,(u,v,a,j)=>{if(v<.81)tree(u*3.86,v*3.86,1.65+.46*s(j*3.8))});
  stage=1;
  for(let j=0;j<7;j++){
   let R=2.28-j*.033,y=.16+1.27*j;
   cyl(0,y,0,R,1.28,j%2?stone:0xc9ac83,R-.033,40,true);
   cyl(0,y,0,R+.034,.085,trim,R+.034,40);
   ring(12,(u,v,a,k)=>{
    windowAt(u*R,y+.28,v*R,.34,.62,a,j>3&&k%3===0);
    if(j>=5)arc(u*(R+.03),y+.86,v*(R+.03),.2,.08,.096,light,a)
   })
  }
  box(0,.16,2.36,.98,1.22,.19,trim);box(0,.16,2.47,.66,1.05,.14,deep);
  stage=2;
  cyl(0,9.05,0,2.12,.42,trim,2.52,40);cyl(0,9.47,0,2.56,.14,light,2.56,40);
  ring(32,(u,v,a)=>{column(2.49*u,9.61,2.49*v,.47,.068);box(u*2.15,8.79,v*2.15,.17,.56,.47,light,a)});
  cyl(0,10.05,0,2.57,.1,trim,2.57,40,true);
  drum(0,9.61,0,1.99,1.53,18,stone);
  stage=3;
  if(earlier){
   cyl(0,11.14,0,2.13,.14,lead);
   ring(28,(u,v,a)=>column(u*2.03,11.28,v*2.03,.44,.037,trim));
   cyl(0,11.69,0,2.09,.062,trim,2.09,36,true);
   drum(0,11.28,0,1.25,1.28,12,stone);
   cyl(0,12.56,0,1.41,.2,lead,1.41,24);
   cyl(0,12.76,0,.051,1.45,trim);
   return
  }
  cyl(0,11.14,0,2.29,3.71,lead,.065,32);
  ring(16,(u,v,a)=>{windowAt(1.95*u,11.24,1.95*v,.24,.39,a);dome(1.95*u,11.64,1.95*v,.22,.11,10)});
  cyl(0,14.83,0,.079,.76,gold,.024,8);sphere(0,15.13,0,.106,.106,gold)
 }
 function bridge(){
  steps(21,10,true);
  both(k=>{
   for(let n=-4;n<5;n++){
    let x=k*(7.88+.48*s(n)),h=2.81+.38*c(3*n);
    box(x,0,n,4.27,h,1.03,trim);
    box(x,h,n,4.3,.12,1.03,stone);
    if(Math.abs(n)>1)tree(x,n,1.1+.73*c(n*3),h+.12);
   }
   box(k*7.9,0,0,4.2,3.07,2.4,stone);
  });
  both(k=>{
   for(let n=0;n<68;n++){
    const x=5.23+noise(n,0)*.91,z=(noise(n,7)-.5)*8.55;
    const h=(x-5.22)*2.59*noise(n,2),rock=new T.DodecahedronGeometry(.29+.45*noise(n,6));
    rock.scale(1,1.31,1.2);
    add(rock,x*k,h,z,n%3===0?0xc9ac83:n%3===1?trim:0x786651,n,n*.62)
   }
  });
  stage=1;
  if(!earlier){
  const span=5.81;
  for(let n=0;n<40;n++){
   const x1=span*c(pi*n/40),x2=span*c(pi*(n+1)/40),y1=.3+span*.79*s(pi*n/40),y2=.3+span*.79*s(pi*(n+1)/40);
   let sh=new T.Shape();sh.moveTo(x1,y1);sh.lineTo(x1,5.63-.411*Math.abs(x1));sh.lineTo(x2,5.63-.411*Math.abs(x2));sh.lineTo(x2,y2);sh.closePath();
   add(new T.ExtrudeGeometry(sh,{depth:1.75,bevelEnabled:false}),0,0,-.875,n%2?stone:0xddc49b);
  }
  stage=2;
  both(k=>{
   arc(0,.3,k*.916,span-.19,.28,.13,light,0,.79);
   for(let n=0;n<36;n++){
    let a=(n+.5)*pi/36;
    box(c(a)*span,.3+.79*s(a)*span-.16,k*.992,.029,.32,.025,trim,0,a-pi/2)
   }
   both(j=>{box(k*2.93,4.44,j*.82,6.4,.32,.2,light,0,-k*.39);box(k*2.93,4.75,j*.82,6.4,.08,.25,trim,0,-k*.39)});
   box(k*2.93,4.41,0,6.4,.08,1.55,trim,0,-k*.39)
  });
  }else{
   both(k=>{
    for(let n=0;n<37;n++){
     const x=5.95-2.6*noise(n,4),z=3.4*(noise(n,1)-.5);
     add(new T.DodecahedronGeometry(.15+.39*noise(n,5)),x*k,.39*Math.max(0,x-4),z,n%3?trim:stone,n,n*.3)
    }
   })
  }
  stage=3;
  both(k=>{
   let x=k*7.17,h=k===1?3.86:5.09;
   shell(x,3.09,-.45,2.78,h,2.53,stone);
   for(let n=-1;n<=1;n++){windowAt(x+n*.69,h+1.91,.824,.29,.59);windowAt(x-k*1.39,h+1.91,-.45+n*.61,.29,.59,-k*pi/2)}
   frieze(x,h+2.94,-.45,2.85,2.61,trim);
   for(let n=-1;n<=1;n++)windowAt(x+n*.69,h+.48,.824,.24,.42);
   add(new T.CylinderGeometry(.02,2.09,1.12,4),x,h+3.82,-.45,lead,pi/4);
   box(x,3.08,.88,.93,1.34,.1,deep);arc(x,4.42,.96,.46,.12,.17,trim)
  })
 }
 if(i<3)mosque(i===0,i===1);else if(i===3)palace();else if(i===4)tower();else bridge();
 const asset=parts.map(a=>new Float32Array(a));asset.colors=[...palette.keys()];return asset;
}
// Orthographic depth / normal pass. This works without WebGL (also for the sliding comparison).
function raster(parts,width,height,theta,pitch,scale,focus,phase,section,sun=false){
 const depth=new Float32Array(width*height).fill(-Infinity);
 const data=sun?null:new Uint32Array(width*height);
 const sa=s(theta),ca=c(theta),sp=s(pitch),cp=c(pitch);
 const x=new Float64Array(3),y=x.slice(),z=x.slice(),worldZ=x.slice();
 for(let stage=0;stage<=phase;stage++){
  const src=parts[stage];
  for(let n=0;n<src.length;n+=21){
   if(stage&&section!=null&&src[n+2]>section&&src[n+9]>section&&src[n+16]>section)continue;
   for(let j=0;j<3;j++){
    const k=n+j*7,X=src[k],Y=src[k+1]-focus,Z=src[k+2],D=X*sa+Z*ca;
    x[j]=width*.5+scale*(X*ca-Z*sa);y[j]=height*.5-scale*(Y*cp-D*sp);z[j]=Y*sp+D*cp;worldZ[j]=Z
   }
   const bx=x[1]-x[0],by=y[1]-y[0],cx=x[2]-x[0],cy=y[2]-y[0],det=bx*cy-cx*by;
   if(Math.abs(det)<.01)continue;
   const xmin=Math.max(0,Math.ceil(Math.min(x[0],x[1],x[2]))),xmax=Math.min(width-1,Math.floor(Math.max(x[0],x[1],x[2]))),
    ymin=Math.max(0,Math.ceil(Math.min(y[0],y[1],y[2]))),ymax=Math.min(height-1,Math.floor(Math.max(y[0],y[1],y[2])));
   if(xmin>xmax||ymin>ymax)continue;
   const id=src[n+6];
   for(let v=ymin;v<=ymax;v++)for(let u=xmin;u<=xmax;u++){
    const dx=u-x[0],dy=v-y[0],a=(dx*cy-dy*cx)/det,b=(dy*bx-dx*by)/det;
    if(a<0||b<0||a+b>1)continue;
    const r=1-a-b;
    if(stage&&section!=null&&r*worldZ[0]+a*worldZ[1]+b*worldZ[2]>section)continue;
    const d=z[0]*r+z[1]*a+z[2]*b,k=v*width+u;
    if(depth[k]>d)continue;
    depth[k]=d;
    if(!sun){
     const nx=src[n+3]*r+src[n+10]*a+src[n+17]*b,ny=src[n+4]*r+src[n+11]*a+src[n+18]*b,nz=src[n+5]*r+src[n+12]*a+src[n+19]*b;
     data[k]=id<<24|(127+127*nx)<<16|(127+127*ny)<<8|(127+127*nz)|0;
    }
   }
  }
 }
 return {depth,data}
}
function noise(x,y){
 let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263);
 h=Math.imul(h^h>>>13,1274126177);return ((h^h>>>16)>>>0)/4294967296;
}
function draw(canvas,parts,width,height,theta,pitch,scale,focus,phase,section,quick){
 if(width<1||height<1)return;
 if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
 const g=canvas.getContext('2d'),image=g.createImageData(width,height),pixels=image.data;
 const {data,depth}=raster(parts,width,height,theta,pitch,scale,focus,phase,section);
 const sunTheta=-.87,sunPitch=.67,sta=s(sunTheta),cta=c(sunTheta),stp=s(sunPitch),ctp=c(sunPitch);
 const key=phase+':'+section,res=896,sk=res/32;
 if(key!==parts.shadowKey){
  parts.shadows=raster(parts,res,res,sunTheta,sunPitch,sk,5,phase,section,true).depth;parts.shadowKey=key;
 }
 const shadows=parts.shadows,sa=s(theta),ca=c(theta),sp=s(pitch),cp=c(pitch);
 const span=Math.max(2,Math.round(scale*.16)),near=Math.ceil(span*.44);
 const offsets=[near,-near,near*width,-near*width,span,-span,span*width,-span*width,span*width+span,-span*width+span,span*width-span,-span*width-span];
 const half=new T.Vector3(sta*ctp+sa*cp,stp+sp,cta*ctp+ca*cp).normalize();
 for(let v=0;v<height;v++)for(let u=0;u<width;u++){
  const k=v*width+u,d=depth[k];
  if(d===-Infinity)continue;
  const p=data[k],material=parts.colors[p>>>24];
  const nx=((p>>>16&255)-127)/127,ny=((p>>>8&255)-127)/127,nz=((p&255)-127)/127;
  const a=(u-width*.5)/scale,b=(height*.5-v)/scale,f=d*cp-b*sp;
  const x=a*ca+f*sa,y=b*cp+d*sp+focus,z=-a*sa+f*ca;
  const fd=x*sta+z*cta,sd=(y-5)*stp+fd*ctp,sx=(res*.5+sk*(x*cta-z*sta)+.5)|0,sy=(res*.5-sk*((y-5)*ctp-fd*stp)+.5)|0;
  let dot=Math.max(0,(nx*sta+nz*cta)*ctp+ny*stp),ao=1,lit=1;
  const l=sy*res+sx,bias=sd+.025+.065*(1-dot);
  if(dot>.01){
   lit=shadows[l]>bias?0:1;
   if(!quick)lit=(lit*2+Number(shadows[l+1]<=bias)+Number(shadows[l-1]<=bias)+Number(shadows[l+res]<=bias)+Number(shadows[l-res]<=bias))/6;
  }
  if(!quick)for(let j=0;j<12;j++){
    const delta=depth[k+offsets[j]]-d;
    if(delta>(j<4?.073:.195)&&delta<1.6)ao-=.06*(1-delta*.48)
  }
  ao*=.83+.17*Math.min(1,Math.max(0,y*1.7));
  const stonework=material===brick||material===stone||material===light||material===trim||material===0xc9ac83||material===0xddc49b;
  const metal=material===gold||material===lead||material===pale;
  const grain=quick?0:noise(u,v)-.5;
  let albedo=1,spec=0;
  if(stonework&&!quick){
   const horizontal=Math.abs(ny)>.66;
   let t=horizontal?x:(Math.abs(nx)>.76?z:x),h=horizontal?z:y;
   h=(h+48)*(horizontal?2:material===brick?10:5.7);
   t=(t+48)*(horizontal?1.27:material===brick?3.7:2.41)+(Math.floor(h)%2)*.5;
   const tile=noise(t,h),weather=noise(t*3,h*2),seam=Math.min((t%1)*2.1,h%1);
   albedo=.86+tile*.15+weather*.08+grain*.115;
   if(seam<.081)albedo*=.77;
   else if(seam<.141)albedo*=1.08;
   if(y<.67)albedo*=.88+.12*y;
  }
  if(metal||material===deep){
   const hd=Math.max(0,nx*half.x+ny*half.y+nz*half.z);
   spec=Math.pow(hd,material===gold?22:14)*lit*(material===gold?153:84);
   albedo=.86+grain*.16+.17*ny;
   if(material===lead)albedo+=noise((x+30)*5,(z+30)*5)*.13;
  }
  const shade=albedo*ao,sky=.54+.115*ny,sun=lit*dot*.82;
  let R=(material>>16)*shade*(sky+sun)+spec,G=(material>>8&255)*shade*(sky*1.035+sun*.86)+spec*.85,B=(material&255)*shade*(sky*1.21+sun*.71)+spec*.69;
  if(material===0xffbe5b){R=250;G=174+26*grain;B=68}
  if(material===0x2d5244||material===0x314939||material===0x567158){const t=.97+.72*grain;R*=t;G*=t;B*=t}
  if(material===teal&&y<.01){
   const wave=noise(u*.11,v*.66),glint=wave>.89&&grain>.06?77:0;
   const dist=scale*(.48+4.8*sp)+wave*scale*.41;
   const mirror=4*(Math.max(0,v-(dist|0))*width+Math.max(0,Math.min(width-1,u+((wave-.5)*8|0))));
   const weight=(pixels[mirror+3]?1:0)*.33;
   R=14+22*lit+wave*11+pixels[mirror]*weight+glint;
   G=51+47*lit+wave*13+pixels[mirror+1]*weight+glint;
   B=60+51*lit+wave*14+pixels[mirror+2]*weight+glint;
  }
  const j=k*4;
  pixels[j]=R;pixels[j+1]=G;pixels[j+2]=B;pixels[j+3]=255;
 }
 g.putImageData(image,0,0)
}
window.mountMonuments=function mountMonuments(host,en,still){
 const t=(tr,eng)=>en?eng:tr;
 const records=[
 [t("Ayasofya","Hagia Sophia"),"İstanbul · 532–537",t("İmparator I. Justinianos’un yaptırdığı kilisenin ana kubbesini doğu ve batıdaki yarım kubbeler destekler. 1453’te camiye çevrildi. Dört minare farklı dönemlerde eklendi.","Built for Emperor Justinian I, the church has a central dome flanked by half-domes to the east and west. It became a mosque in 1453. The four minarets were added at different times."),.63,.32,4.62,22,19],
 [t("Selimiye Camii","Selimiye Mosque"),"Edirne · 1568–1575",t("Mimar Sinan, II. Selim için tasarladığı camide kubbeyi sekiz büyük ayağa taşıttı. Dört minarenin her birinde üç şerefe bulunur.","Sinan set the dome of this mosque for Selim II on eight great piers. Each of the four minarets has three balconies."),.53,.29,6.65,24,24],
 [t("Sultanahmet Camii","Sultan Ahmed Mosque"),"İstanbul · 1609–1617",t("Sedefkâr Mehmed Ağa’nın I. Ahmed için yaptığı camide ana kubbe dört yarım kubbeyle çevrilidir. Altı minarenin ikisi avlunun dış köşelerindedir.","Sedefkâr Mehmed Ağa surrounded the central dome with four half-domes in this mosque for Ahmed I. Two of its six minarets stand at the outer corners of the courtyard."),.54,.32,6.03,24,23],
 [t("Dolmabahçe Sarayı","Dolmabahçe Palace"),"İstanbul · 1843–1856",t("Sultan Abdülmecid döneminde inşa edilen sarayın deniz cephesinde Muayede Salonu yükselir. Bu bölüm Mabeyn ile Harem arasındadır. Model kıyı cephesine odaklanır.","The Ceremonial Hall rises above the waterfront façade of Sultan Abdülmecid’s palace, between the state apartments and the Harem. The model focuses on the waterfront."),.36,.26,2.52,31,16],
 [t("Galata Kulesi","Galata Tower"),"İstanbul · 1348",t("Cenevizlilerin sur sisteminin parçası olan kule, Osmanlı döneminde yangın gözetlemek için de kullanıldı. Külahı ve seyir katı zaman içinde değişti.","Part of the Genoese fortifications, the tower later served as an Ottoman fire watchtower. Its conical roof and observation deck changed over time."),.48,.21,6.9,14,19],
 [t("Mostar Köprüsü","Old Bridge of Mostar"),"Mostar · 1566 / 2004",t("Mimar Hayreddin’in tek kemerli köprüsü Neretva Nehri’nin iki yakasını birleştirir. Köprü 1993’te yıkıldı. Yeniden inşa edilerek 2004’te açıldı.","Hayreddin’s single arch spans the Neretva River. Destroyed in 1993, the bridge was rebuilt and reopened in 2004."),.31,.21,3.8,25,14]
 ];
 const dates={
  0:[t('Minaresiz','No minarets'),t('Dört minare','Four minarets'),t('Minareler','Minarets'),t('Solda minaresiz siluet, sağda 1453’ten sonra farklı dönemlerde eklenen dört minare görülür. Karşılaştırma yalnızca minarelerin etkisini gösterir.','The silhouette on the left has no minarets. The four on the right were added at different times after 1453. Only the minarets change in this comparison.')],
  4:[t('1875 sonrası','After 1875'),t('1967 sonrası','After 1967'),t('Külahın onarımı','Roof restoration'),t('1875’te fırtına kulenin külahını uçurdu. Üst katlar bir süre teraslıydı. 1960’lardaki restorasyonda konik külah yeniden yapıldı. Görseller üst bölümdeki değişimi özetler.','A storm tore off the conical roof in 1875. The upper floors featured a terrace for a time. Restoration in the 1960s reinstated the cone. The comparison focuses on the roofline.')],
  5:['1993','2004',t('Köprünün yeniden yapımı','Rebuilding the bridge'),t('Solda 9 Kasım 1993’teki yıkımın ardından kaybolan kemer, sağda 23 Temmuz 2004’te açılan köprü görülür. Kıyılar ve kuleler karşılaştırma için sabit tutuldu.','On the left, the span is missing after the destruction of 9 November 1993. On the right, the rebuilt bridge reopened on 23 July 2004. The banks and towers are held constant for comparison.')]
 };
 host.innerHTML=`<section class="mn-view"><nav aria-label="${t('Yapılar','Buildings')}">${records.map(([name],j)=>`<button data-index="${j}">${name}</button>`).join('')}</nav>
 <div class="mn-figure"><canvas tabindex="0"></canvas><canvas class="mn-past" aria-hidden="true" hidden></canvas><div class="mn-rule" hidden><span>↔</span></div><div class="mn-tools"><button data-act="plus" aria-label="${t('Yakınlaştır','Zoom in')}">+</button><button data-act="minus" aria-label="${t('Uzaklaştır','Zoom out')}">−</button><button data-act="reset" aria-label="${t('İlk görünüme dön','Reset view')}">⟲</button></div><small>${t('Döndürmek için sürükleyin','Drag to rotate')}</small></div>
 <div class="mn-bottom"><button data-act="compare" aria-pressed="false">${t('Dönemleri karşılaştır','Compare eras')}</button><button data-act="cut" aria-pressed="false">${t('Kesit','Cutaway')}</button><label>${t('Yapım aşaması','Construction stage')}<input type="range" min="0" max="3" value="3"></label><output></output></div>
 <div class="mn-pair" hidden><label><span></span><input type="range" min="0" max="100" step="1" value="50" aria-label="${t('Dönemler arasındaki ayırıcı','Period comparison divider')}"><span></span></label></div>
 <article aria-live="polite"></article>
 <small>${t('Modeller ve yapım aşamaları şematiktir. Oranlar, iç düzen ve ek yapılar sadeleştirildi.','The models and construction stages are schematic. Proportions, interiors and secondary buildings are simplified.')}</small></section>`;
 const q=sel=>host.querySelector(sel),cv=q('canvas'),range=q('input'),cut=q('[data-act=cut]'),fig=q('.mn-figure');
 const past=q('.mn-past'),compare=q('[data-act=compare]'),panel=q('.mn-pair'),split=panel.querySelector('input'),rule=q('.mn-rule');
 let earlier=null,comparing=false,disposed=false;
 let i=0,parts,angle,pitch,zoom,section=false,pointer=null,raf=0,fade;
 const clamp=(a,b,x)=>Math.max(a,Math.min(x,b));
 function paint(){
  raf=0;if(disposed)return;
  let d=records[i],w=cv.clientWidth,h=cv.clientHeight;
  const density=pointer?.84:Math.min(2,Math.sqrt(1500000/(w*h)));
  const size=Math.max(d[6],Math.abs(c(angle))*([14.9,14.9,14.9,27.4,9.4,21.4][i])+Math.abs(s(angle))*([16,19.5,19.5,11.4,9.4,10.4][i])+1);
  const args=[Math.round(w*density),Math.round(h*density),angle,pitch,Math.min(w/size,h/d[7])*density*zoom,d[5],+range.value,section?[0,-3.1,-3.1,-.74,0,0][i]:null,!!pointer];
  draw(cv,parts,...args);
  if(comparing)draw(past,earlier,...args)
 }
 function move(){
  fig.style.setProperty('--divide',split.value+'%');
  if(dates[i])split.setAttribute('aria-valuetext',dates[i][0]+' '+split.value+'% · '+dates[i][1]+' '+(100-split.value)+'%')
 }
 split.oninput=move;
 rule.onpointerdown=e=>{rule.setPointerCapture(e.pointerId)};
 rule.onpointermove=e=>{
  if(!rule.hasPointerCapture(e.pointerId))return;
  const r=fig.getBoundingClientRect();
  split.value=clamp(0,100,Math.round(100*(e.clientX-r.left)/r.width));move();
 };
 function comparison(active){
  const pair=dates[i];
  comparing=active&&!!pair;
  if(comparing&&!earlier)earlier=build(i,true);
  compare.hidden=!pair;
  compare.setAttribute('aria-pressed',String(comparing));
  compare.textContent=comparing?t('Karşılaştırmayı kapat','Exit comparison'):t('Dönemleri karşılaştır','Compare eras');
  fig.classList.toggle('mn-split',comparing);
  past.hidden=panel.hidden=rule.hidden=!comparing;
  range.parentElement.hidden=cut.hidden=q('output').hidden=comparing;
  if(comparing){
   panel.querySelector('span').textContent=pair[0];panel.querySelector('span:last-child').textContent=pair[1];split.value=50;
   move();section=false;range.value='3';labels()
  }
  const info=comparing?pair.slice(2):records[i].slice(1,3);
  q('article').innerHTML='<b>'+info[0]+'</b><p>'+info[1]+'</p>';
 }
 function queue(){if(!disposed&&!raf)raf=requestAnimationFrame(paint)}
 function labels(){
  const stages=[t('Zemin','Base'),i===5?t('Kemer','Arch'):t('Gövde','Structure'),i===5?t('Tabliye','Deck'):i===4?t('Seyir katı','Gallery'):i===3?t('Cephe','Façade'):t('Kubbeler','Domes'),t('Tamamı','Complete')];
  let txt=(+range.value+1)+'/4 · '+stages[range.value];
  q('output').textContent=txt;range.setAttribute('aria-valuetext',txt);cut.setAttribute('aria-pressed',String(section));queue()
 }
 function reset(){
  if(comparing){split.value=50;move()}angle=records[i][3];pitch=records[i][4];zoom=1;section=false;range.value=3;labels()
 }
 function choose(j){
  i=j;const [name]=records[i];
  cv.setAttribute('aria-label',name+t(' · Yön tuşlarıyla döndürün',' · Rotate with arrow keys'));
  host.querySelectorAll('nav button').forEach((el,k)=>el.setAttribute('aria-pressed',String(k===j)));
  earlier=null;comparison(false);
  parts=build(i);reset();
  if(!still&&cv.animate){fade?.cancel();fade=cv.animate([{opacity:.38},{opacity:1}],{duration:380,easing:'ease-out'})}
 }
 function magnify(r){zoom=clamp(.65,3.2,zoom*r);queue()}
 q('.mn-view').onclick=e=>{
  const {index,act}=e.target.dataset;
  if(index!=null)choose(+index);
  if(act==='compare'){comparison(!comparing);queue()}
  if(act==='plus')magnify(1.18);if(act==='minus')magnify(1/1.18);if(act==='reset')reset();
  if(act==='cut'){
   section=!section;angle=section?.16:records[i][3];pitch=section?.16:records[i][4];if(section&&range.value==='0')range.value=3;labels()
  }
 };
 range.oninput=labels;
 cv.onpointerdown=e=>{if(pointer)return;pointer=e;cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(e.pointerId!==pointer?.pointerId)return;angle-=(e.clientX-pointer.clientX)*.013;pitch=clamp(.02,1.35,pitch+(e.clientY-pointer.clientY)*.009);pointer=e;queue()};
 cv.onpointercancel=cv.onlostpointercapture=cv.onpointerup=e=>{if(e.pointerId===pointer?.pointerId){pointer=null;queue()}};
 cv.onkeydown=e=>{
  const key=e.key;
  if(key==='ArrowLeft')angle+=.17;else if(key==='ArrowRight')angle-=.17;else if(key==='ArrowUp')pitch=Math.min(1.35,pitch+.1);else if(key==='ArrowDown')pitch=Math.max(.02,pitch-.1);else if(key==='+')magnify(1.18);else if(key==='-')magnify(1/1.18);else return;
  e.preventDefault();queue()
 };
 const ro=new ResizeObserver(queue);
 choose(0);ro.observe(fig);
 return ()=>{disposed=true;earlier=null;ro.disconnect();cancelAnimationFrame(raf);fade?.cancel();parts=null}
};
