#include<bits/stdc++.h>
using namespace std;
struct V{
 float x,y,z;
 V operator+(V a) const{return {x+a.x,y+a.y,z+a.z};}
 V operator-(V a) const{return {x-a.x,y-a.y,z-a.z};}
 V operator*(float f) const{return {x*f,y*f,z*f};}
 V cross(V a){return {y*a.z-z*a.y,z*a.x-x*a.z,x*a.y-y*a.x};}
 float dot(V a){return x*a.x+y*a.y+z*a.z;}
 float norm(){return sqrt(dot(*this));}
 V unit(){return (*this)*(1/max(1e-8f,norm()));}
};
const float pi=acos(-1);
float rnd(){return rand()/(float)RAND_MAX;}
V sky={255,211,154},tin={90,114,124},stone={210,177,142},tile={169,80,54},leaf={71,83,56},dark={47,43,41},red={176,109,91},white={228,220,202};
V mix(V a,V b,float t){return a*(1-t)+b*t;}
V P(float r,float angle,float z=0){return {r*sin(angle),r*cos(angle),z};}
struct Face{V a,b,c,color;};
vector<Face> scene;
void tri(V a,V b,V c,V col){scene.push_back({a,b,c,col});}
void quad(V a,V b,V c,V d,V co){tri(a,b,c,co);tri(a,c,d,co);}
V Z(float z){return {0,0,z};}
void cone(V p,float r,float R,float h,V col,int n=12,float rot=0){
 for(int i=0;i<n;++i){
  float t=2*pi/n*i+rot,u=t+2*pi/n;
  V b=p+P(R,t,h),c=p+P(R,u,h);
  quad(p+P(r,t),b,c,p+P(r,u),col);
  if(R>0)tri(p+Z(h),c,b,col);
 }
}
void box(V p,float x,float y,float h,V col,float rot=0,float top=1){
 V a=P(x*.5,rot+pi*.5), b=P(y*.5,rot),v=p+Z(h),u=a*top,w=b*top;
 quad(p-a-b,p+a-b,v+u-w,v-u-w,col);quad(p+a-b,p+a+b,v+u+w,v+u-w,col);
 quad(p+a+b,p-a+b,v-u+w,v+u+w,col);quad(p-a+b,p-a-b,v-u-w,v-u+w,col);
 quad(v-u-w,v+u-w,v+u+w,v-u+w,col);
}
void house(V p,float x,float y,float h,float t,V wall,V roof,bool modern=false){
 box(p-Z(3),x,y,h+3,wall,t);box(p+Z(h),x+1,y+1,modern?.7:y*.26,roof,t,modern?1:.36);
 if(p.norm()>910)return;
 for(int k=0;k<4;k++){
  float u=t+k*pi*.5,a=k%2?x:y,b=k%2?y:x;
  if(P(1,u).dot(p)>0)continue;
  for(float z=h-2.6;z>1;z-=3.4)for(float w=-b/2+1.4;w<b/2-.6;w+=2.6){
    V q=p+P(a/2+.05,u,z)+P(w,u+pi*.5),side=P(.59,u+pi*.5);
    quad(q-side,q+side,q+side+Z(1.7),q-side+Z(1.7),dark);
  }
 }
}
void dome(V p,float r,V col=tin){
 cone(p,r,r,r*.25,stone,24);
 for(int j=0;j<20;j++){
  float t=j*pi/10;
  cone(p+P(r*.98,t),r*.075,r*.075,r*.2,dark,5);
 }
 p=p+Z(r*.25);
 for(int k=0;k<9;k++){
  float a=k*pi/18,b=a+pi/18;
  cone(p+Z(.85*r*sin(a)),r*cos(a)*1.03,r*cos(b)*1.03,.85*r*(sin(b)-sin(a)),col,28);
 }
 cone(p+Z(.84*r),r*.04,0,r*.17,{245,183,68});
}
void minaret(V q,float h,int n=2){
 cone(q-Z(2),4,3,h*.29,stone);cone(q+Z(h*.25),2.3,1.67,h*.57,white,16);
 for(int i=0;i<n;i++){
  V p=q+Z(h*.71-i*11);
  cone(p,1.95,3.55,3,stone);cone(p+Z(3),3.55,3.55,1.3,white);
 }
 cone(q+Z(h*.82),2.28,0,h*.22,tin);cone(q+Z(h*1.03),.36,0,3,stone);
}
void mosque(V p,float s,bool aya,bool minarets){
 V base=aya?red:stone;
 float t=aya?.53:-.25;
 box(p-Z(3),93*s,76*s,30*s+3,base,t);
 box(p+Z(27*s),97*s,79*s,3*s,tin,t,.94);
 box(p+Z(2*s),95*s,78*s,2*s,stone,t);
 for(int i=0;i<4;i++){
  float u=t+pi*.5*i;
  for(int j=-3;j<=3;j++){
   V q=p+P((i%2?46.5:38)*s,u)+P((i%2?10:12.3)*s*j,u+pi*.5);
   box(q-Z(2),s*2.7,s*10,s*29+2,base,u,.6);
   for(int k:{6,17}){
    V win=q+P((i%2?5:6.15)*s,u+pi*.5,s*k);
    box(win,s*4,s*.5,6*s,dark,u);
    box(win+Z(6*s),s*4,.45*s,s*2,dark,u,.1);
    box(win,s*.6,s*.7,6*s,base,u);
   }
  }
 }

 for(int i:{-1,1}){
  dome(p+P(31*s*i,t+pi/2,30*s),19*s);
  for(int j:{-1,1}){
   V q=p+P(35*s*i,t+pi/2,30*s)+P(32*s*j,t);
   dome(q,10*s);
   if(minarets)minaret(p+P((aya?51:56)*i*s,t+pi/2)+P((aya?45:50)*j*s,t),(aya?86:(j>0?99:80))*s,aya?1:(j>0?3:2));
   if(aya)box(q-Z(30*s),13*s,15*s,47*s,red,t,.74);
  }
  for(int k=-2;k<=2;k++)dome(p+P(i*35*s,t,30*s)+P(k*12*s,t+pi/2),5.9*s);
 }
 box(p+Z(28*s),53*s,53*s,16*s,base,t);
 for(int i=0;i<4;i++){
  float u=t+pi*.5*i;
  for(int k=-3;k<=3;k++){
   V q=p+P(26.5*s,u)+P(k*5.1*s,u+pi*.5,32*s);
   box(q,s*2,.4*s,s*7,dark,u);
   box(q+Z(7*s),s*2,.4*s,s*2,dark,u,.14);
  }
  box(p+P(26*s,u,27*s)+P(24*s,u+pi*.5),9*s,9*s,20*s,base,t,.92);
  dome(p+P(26*s,u,47*s)+P(24*s,u+pi*.5),5*s);
 }

 dome(p+Z(44*s),26*s,aya?V{109,121,125}:tin);
}
float coast(float x){return 199+sin(.011*x)*22+sin(x*.004)*32+max(0.f,-x-230)*1.7;}
float gal(float x){return -211+sin(x*.009)*25-max(0.f,-x-195)*.97;}
float land(float x,float y){
 float d=max(min(y-coast(x),min(380+x,1000-y)),max(gal(x)-y,-965-x+sinf(y*.008)*62+sinf(y*.054)*14));
 return min(1.f,d/170)*(51+12*sinf(x*.016)+8*sinf(y*.015))+min(d,0.f)*.4;
}
V ground(float x,float y){return {x,y,land(x,y)};}
void tree(V p){
 float r=rnd()*3+2;
 if(rnd()<.42)cone(p-Z(2),r*.65,0,15+r,leaf*.68,7);
 else{V l=leaf*(.8+rnd()*.6);cone(p-Z(1),r*.36,r,r+2,l,7);cone(p+Z(r+1),r,.32*r,r,l,7);}
}
void world(int era){
 srand(413);
 V a=ground(-97,490),b=ground(312,412),c=ground(-240,330),g=ground(60,-466);
 for(float x=-1730;x<1800;x+=16)for(float y=-1650;y<1650;y+=16){
   V p=ground(x,y); if(p.z<-22)continue;
   V col=mix(leaf,stone,.27+rnd()*.1);
   quad(p,ground(x+16,y),ground(x+16,y+16),ground(x,y+16),col);
   if((p-a).norm()<76||(p-b).norm()<75||(p-g).norm()<21)continue;
   if(p.z<6)continue;
   bool park=(p-c).norm()<115;
   for(int j=0;j<6;j++){
    V q=ground(x+rnd()*16,y+rnd()*16);
    if(q.z>4&&(park||rnd()<.43))tree(q);
   }
   if(park)continue;
   if(rnd()>(era==0?.42:era==1?.7:.86))continue;
   if(era<2&&x<-650&&rnd()<.8)continue;
   V u=ground(x+rnd()*8,y+rnd()*8);
   float h=4+rnd()*7;
   if(era==2)h+=rnd()*(y<0?20*min(1.0,abs(x-60)*.008):9);
   if(era==2&&y<-1040&&rnd()<.031)h+=rnd()*117;
   house(u,8+6*rnd(),10+4*rnd(),h,.32*sinf(y*.016)+rnd()*.32,mix(stone,era==2?white:red,rnd()),(era==2&&rnd()<.4?tin:tile)*(.71+rnd()*.55),era==2&&rnd()<.45);
 }
 mosque(a,1,true,era>0);
 if(era>0){
  mosque(b,1,false,true);
  mosque(ground(695,610),.87,false,true);
  mosque(ground(97,686),.54,false,true);
  for(int i=-4;i<=4;i++)for(int j:{-1,1}){
    V v=c+V{i*15.f,j*44.f,0};
    v.z=land(v.x,v.y);
    house(v,15,19,10,0,white,tin);dome(v+Z(12),6);
  }
  for(int i=-2;i<=2;i++)for(int j:{-1,1}){
    V v=c+V{j*58.f,i*15.f,0};
    v.z=land(v.x,v.y);
    house(v,15,18,11,0,stone,tin);dome(v+Z(11),7);
  }
  house(c,28,21,19,0,white,tin);box(c+Z(17),11,11,17,white);cone(c+Z(34),10,0,16,tin,4,pi*.25);
 }
 if(era==2){
  mosque(ground(-24,268),.56,false,true);
  mosque(ground(-171,703),.9,false,true);
  for(int k=-21;k<23;k++){
   V p={32,k*10.f,7};
   box(p,22,10,3,tin*.77);
   for(float j:{-10.5f,10.5f}){
    box(p+V{j,0,1},2,10,3,stone);
    cone(p+V{j,0,4},.19,.12,6,tin,5);cone(p+V{j,0,10},.52,.47,.77,stone);
   }
   for(float j:{-5.f,5.f})box(p+V{j,0,3.04},.3,10,.08,white);
   box(p+Z(3),.15,7,.13,white);
   if(k%2==0)box(p-Z(9),21,3,10,stone);
  }
 }
 for(int j=0;j<20;j++){
  float t=pi*.1*j;
  box(g+P(13,t,36),1.6,.7,6,dark,t);
  box(g+P(14,t,50),2.1,.7,4,dark,t);
 }
 cone(g,13,13,49,stone,24);cone(g+Z(45),13,16,5,stone,24);cone(g+Z(50),14,14,6,white,24);cone(g+Z(56),15,0,23,tin,24);
 for(int i=-100;i<=108;i++){
  float x=i*12;
  if(era<2&&x>-321){
   V p={x,coast(x)+3,-4};box(p,14,7,17,stone);if(i%6==0){
   box(p,11,12,22,stone);box(p+Z(21),12,13,1.4,stone);
   for(int j=-1;j<2;j++)box(p+V{j*3.f,-6,16},.66,.3,2,dark);
   }
   for(int j:{1,4,8})box(p+V{0,-3.5f,float(j)},13,.1,.4,red);
   for(int j=-3;j<3;j++)box(p+V{j*2.f,0,17},1,6,1.6,stone);
  }
  if(x>-310&&i%7==0){
   V q={x,coast(x)-17,-2};
   box(q,6,44,4,tile*.56);
  }
 }
 srand(86);
 for(int j=0;j<43;j++){
  float x=rnd()*1260-620,y=rnd()*298-149,t=rnd()*pi;
  V q={x,y,-2};
  if(abs(x)<65)continue;
  if(x<-250&&y>95)continue;
  if(era==2) {
   box(q,7,23,5,tin*.45,t,1.22);box(q+Z(5),9,29,1,white,t);
   house(q+Z(6),7,19,3.5,t,white,tin,true);
   box(q+P(-5,t,10),4,5,2,white,t);
   cone(q+P(4,t,10),1.2,1.2,4,stone);
   cone(q+P(4,t,14),1.2,1.2,1,dark);
   cone(q+P(-5,t,12),.3,.17,4,stone);continue;
  }
  box(q,5,19,6,tile*.49,t,1.55);cone(q, .53,.24,33,stone*.5);
  V s=P(9,t),w=P(3,t+pi*.5);
  tri(q+Z(8)-s,q+Z(30),q+Z(7)+w,white);
  tri(q+Z(29),q+Z(7)+w,q+Z(8)+s,stone);
 }
}
const int W=12000,H=2900,S=4400;
const float D=W/(2*pi), C=110,F=H*.37;
V sun=V{-.77,.51,.49}.unit();
V light(V v){return {(v.x-v.z*sun.x/sun.z)*1.6f+S*.5f,(v.y-v.z*sun.y/sun.z)*1.6f+S*.5f,v.z};}
V camera(V v){float d=max(.01f,hypotf(v.x,v.y));return {W*.5f+atan2f(v.x,v.y)*D,F+(C-v.z)*D/d,1.f/d};}
float shadow[S*S],depth[W*H];
V pixels[W*H];
template<bool shadows>void draw(const Face &f){
 auto project=shadows?light:camera;
 V a=project(f.a),b=project(f.b),c=project(f.c);
 if(!shadows){
  if(abs(a.x-b.x)>W/2)b.x+=(a.x>b.x?W:-W);
  if(abs(a.x-c.x)>W/2)c.x+=(a.x>c.x?W:-W);
 }
 V u=b-a,v=c-a;
 float area=u.x*v.y-u.y*v.x;
 if(abs(area)<.00001)return;
 int w=shadows?S:W,h=shadows?S:H;
 int xmin=floor(min({a.x,b.x,c.x})),xmax=ceil(max({a.x,b.x,c.x}));
 int ymin=max(0,(int)floor(min({a.y,b.y,c.y}))),ymax=min(h-1,(int)ceil(max({a.y,b.y,c.y})));
 if(shadows){xmin=max(xmin,0);xmax=min(xmax,w-1);}
 V n=(f.b-f.a).cross(f.c-f.a).unit();
 if(n.z<-.6)n=n*(-1);
 float lit=max(0.f,n.dot(sun)),amb=.42+.14*n.z;
 V l=light(f.a),du=light(f.b)-l,dv=light(f.c)-l;
 V ambient=f.color*amb+V{3,15,28},bright={f.color.x*1.04f*lit,f.color.y*.87f*lit,f.color.z*.60f*lit};
 for(int y=ymin;y<=ymax;++y)for(int x=xmin;x<=xmax;++x){
  float t=((x-a.x)*v.y-(y-a.y)*v.x)/area;
  float r=((y-a.y)*u.x-(x-a.x)*u.y)/area;
  if(t<0||r<0||r+t>1.00001)continue;
  float z=a.z+t*u.z+r*v.z;
  if(shadows){int i=y*S+x;shadow[i]=max(shadow[i],z);continue;}
  int i=y*W+(x+W)%W;
  if(z<=depth[i])continue;
  V p=l+du*t+dv*r;
  if(p.z<0)continue;
  float str=1;
  int sx=round(p.x),sy=round(p.y);
  if(sx>1&&sx<S-2&&sy>1&&sy<S-2){
    int ii=sy*S+sx;
    str=0;
    for(int k:{0,-1,1,S,-S})if(shadow[ii+k]<p.z+1.04)str+=.2;
  }
  pixels[i]=ambient+bright*str;
  depth[i]=z;
 }
}
int main(int argc,char**argv){
 int era=atoi(argv[1]);
 world(era);cerr<<scene.size()<<" triangles\n";
 for(auto &f:scene)draw<true>(f);
 for(auto &f:scene)draw<false>(f);
 printf("P6\n%d %d\n255\n",W/2,H/2);
 for(int x=0;x<W;++x){
   float t=(x-W/2)/D,glow=exp((cosf(t+1.05f)-1)*6.f),horizon=F-28-15*sin(9*t)-14*sin(23*t)-4*sin(127*t);
   V fog=mix({219,185,158},{255,224,153},glow);
   float ripples=0; float contact=-10000; V reflected=dark;
   for(int y=0;y<H;++y){
     int i=y*W+x;
     float height=(F-y)/D;
     if(depth[i]){
       float haze=1-exp(-max(0.f,1.f/depth[i]-202)*.00096f);
       pixels[i]=mix(pixels[i],fog,haze);
       contact=y; reflected=pixels[i];
     }else if(y<F){
       float l=sin(28*t)+.4*sin(84*t)+.3*sin(147*t)+.13*sin(360*t)+.07*sin(670*t);
       float n=sin(14*t+y*.04+l)+sin(t*3-y*.013+l*.66)+sin(t*7+y*.018)+sin(80*t+y*.12+l*2)*.35;
       V color=mix(sky,{88,132,147},min(1.f,height*2.15f)) +V{8,6,5}*n;
       if(y>horizon-29*sin(5*t)-9*cos(26*t)-27)color=fog*.97;
       if(y>horizon)color=fog*.87;
       float a=hypotf(t+1.05,height-.17);
       pixels[i]=color+V{124,84,38}*(exp(-a*4.4f)+(a<.024?1.9f:0.f));
     }else{
       float wave=(sin(y*.35+sin(x*.012)*4)+sin(y*1.21+sin(x*.054)*2)+sin(y*2.06+x*.112))*.28+rnd()*.27;
       V reflection=pixels[(int)clamp(2.f*F-y+wave*130,0.f,float(y-1))*W+x];
       V water={42,84,96};
       float amount=expf(-max(y-contact-5,0.f)*.014f);
       int reflY=clamp(int(contact*2-y+wave*18),0,y-1);
       V rr=pixels[reflY*W+x];
       water=mix(V{42,84,96},rr*.65,amount*.8);
       pixels[i]=mix(mix(water,reflection,(.26+.11*wave)*(1-amount))+V{19,23,24}*wave+V{212,140,56}*(glow*max(0.f,wave)*1.23*(1-amount)),fog,1.0-exp(-145.f/(y-F+1)));

     }
   }
 }
 for(int y=0;y<H;y+=2)for(int x=0;x<W;x+=2){
   int i=y*W+x;
   V v=(pixels[i]+pixels[i+1]+pixels[i+W]+pixels[i+W+1])*.25;
   float n=rnd()*7-3.5;
   for(float p:{v.x,v.y,v.z})putchar(clamp((int)(p*1.08-6+n),0,255));
 }
}
