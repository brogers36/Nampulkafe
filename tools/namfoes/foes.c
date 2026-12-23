/* Ñampulkafe: the new wekufü of chapter 1, modelled as signed-distance shapes and rendered to sprites (own designs).
   gcc -O3 -march=native -ffast-math foes.c -o foes -lm ; ./foes <model> <frame> <W> <H> out.rgba  (RGBA8, W x H, one sample a pixel) */
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef struct{float x,y,z;}V;
static inline V v(float x,float y,float z){V a={x,y,z};return a;}
static inline V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static inline V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V mul(V a,float k){return v(a.x*k,a.y*k,a.z*k);} static inline V had(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static inline float len(V a){return sqrtf(dot(a,a));} static inline V nrm(V a){return mul(a,1/(len(a)+1e-9f));}
static inline float mx(float a,float b){return a>b?a:b;} static inline float mn(float a,float b){return a<b?a:b;} static inline float cl(float a,float l,float h){return a<l?l:a>h?h:a;}
static inline V mixv(V a,V b,float k){return add(mul(a,1-k),mul(b,k));} static inline float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static inline V rx(V p,float a){float c=cosf(a),s=sinf(a);return v(p.x,c*p.y-s*p.z,s*p.y+c*p.z);} static inline V ry(V p,float a){float c=cosf(a),s=sinf(a);return v(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);} static inline V rz(V p,float a){float c=cosf(a),s=sinf(a);return v(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
static float h3(int x,int y,int z){unsigned n=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u;n=(n^(n>>13))*1274126177u;return ((n^(n>>16))&0xffff)/65535.f;}
static float ns(V p){int X=floorf(p.x),Y=floorf(p.y),Z=floorf(p.z);float a=p.x-X,b=p.y-Y,c=p.z-Z;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);
 #define H(i,j,k) h3(X+i,Y+j,Z+k)
 float q=(H(0,0,0)*(1-a)+H(1,0,0)*a)*(1-b)+(H(0,1,0)*(1-a)+H(1,1,0)*a)*b,r=(H(0,0,1)*(1-a)+H(1,0,1)*a)*(1-b)+(H(0,1,1)*(1-a)+H(1,1,1)*a)*b;return q*(1-c)+r*c;}
static float fb(V p){return .55f*ns(p)+.3f*ns(mul(p,2.1f))+.15f*ns(mul(p,4.3f));}
static inline float sm(float a,float b,float k){float h=cl(.5f+.5f*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h);}
static inline float sph(V p,V c,float r){return len(sub(p,c))-r;}
static inline float ell(V p,V c,V r){p=sub(p,c);V a=v(p.x/r.x,p.y/r.y,p.z/r.z);V b=v(a.x/r.x,a.y/r.y,a.z/r.z);float k0=len(a),k1=len(b);return k0<1e-4f?-mn(r.x,mn(r.y,r.z)):k0*(k0-1)/k1;}
static inline float cap(V p,V a,V b,float r0,float r1){V pa=sub(p,a),ba=sub(b,a);float h=cl(dot(pa,ba)/dot(ba,ba),0,1);return len(sub(pa,mul(ba,h)))-(r0+(r1-r0)*h);}
static inline float box(V p,V b,float r){V q=v(fabsf(p.x)-b.x,fabsf(p.y)-b.y,fabsf(p.z)-b.z);return len(v(mx(q.x,0),mx(q.y,0),mx(q.z,0)))+mn(mx(q.x,mx(q.y,q.z)),0)-r;}
static inline float hexc(V p,float r,float h,float tip){/* a pointed six-sided crystal standing on y=0 */float a=fabsf(p.x),b=fabsf(p.z);float d=mx(b*.866f+a*.5f,a)-r*(p.y>h?mx(0,1-(p.y-h)/tip):.82f+.18f*p.y/h);return mx(d*.75f,mx(-p.y,p.y-h-tip));}
static inline float torx(V p,float R,float r){float q=sqrtf(p.x*p.x+p.z*p.z)-R;return sqrtf(q*q+p.y*p.y)-r;}
enum{ICE=1,FROST,GOLD,CYAN,BRONZE,WOOD,PAPER,INK,DARK,FUR,BONE,RED,SNOW,STRAW,SACK,WOOL,MIST,RUBBER,INKRED,STEEL,GLASS,PINK,LAMP,LEATH,CREAM,TEAL,YELL,ASPH,EARTH,CLOTHB,WHITE,RED2,ASPH2,WOOLB,SKIN,HAIR,SEAL,GUAN,GUANL,GUANP,AGUAY,POLL,POLL2,PONCH,HATB,FLOR,BARK,ADOB,REDT,RUSH,FISH,MUSS,SHELL,WATR,POTA,MOAI,WOOLG,CLOTHP,INKB,PAPER2,GLASS2,PINKN,BLUEL,BLUER,RULW,SLATE,GLOBE,CHK,GLASSL,DUST,DUST2,SHEET,PHOTO,BARDA,HIDE,LEAFG};
typedef struct{float d;int m;}R;
static inline R u(R a,float d,int m){if(d<a.d){a.d=d;a.m=m;}return a;}
static int MODEL,FR,PH;static float S1,S2; /* gentle idle offsets */
static V INNER;static float INNERK; /* a light inside the ice */

/* 1. Ñüküf wekufü: a mask of frost with no mouth; one icicle stands where a finger would, asking for silence */
static R mNuk(V p){R r={9,0};p.y-=S1*.03f;p=ry(p,.45f);V q=p;
 float f=ell(q,v(0,.25f,0),v(.62f,.8f,.34f));f=sm(f,ell(q,v(0,.62f,.12f),v(.56f,.22f,.26f)),.12f); /* brow */
 f=sm(f,ell(q,v(0,.18f,.33f),v(.09f,.27f,.12f)),.09f);          /* nose */
 f=sm(f,ell(v(fabsf(q.x),q.y,q.z),v(.33f,.08f,.2f),v(.2f,.16f,.16f)),.1f);
 V e=v(fabsf(q.x)-.25f,q.y-.36f,q.z-.34f);e=rz(e,-.32f);f=-sm(-f,ell(e,v(0,0,0),v(.19f,.115f,.24f)),.04f);
 f+= (fb(mul(q,7))-.5f)*.05f; r=u(r,f*.8f,FROST);
 r=u(r,ell(v(fabsf(q.x)-.25f,q.y-.36f,q.z-.1f),v(0,0,0),v(.2f,.14f,.05f)),DARK);r=u(r,ell(v(fabsf(q.x)-.245f,q.y-.35f,q.z-.2f),v(0,0,0),v(.05f,.045f,.05f)),CYAN);r=u(r,cap(v(fabsf(q.x),q.y,q.z),v(.1f,-.06f,.36f),v(.36f,-.2f,.26f),.012f,.012f),DARK);
 for(int i=0;i<9;i++){float a=-1.35f+i*.3375f;V c=v(sinf(a)*.55f,.35f+cosf(a)*.62f,-.08f);V d=v(sinf(a)*(.95f+.12f*(i%2)),.42f+cosf(a)*(1.12f+.2f*((i*5)%3)),-.2f);r=u(r,cap(q,c,d,.1f,.008f)*.9f,ICE);}
 for(int i=0;i<7;i++){float x=-.42f+i*.14f;float l=.3f+.28f*h3(i,3,1)+(3-abs(i-3))*.09f;r=u(r,cap(q,v(x,-.38f+fabsf(x)*.45f,.08f),v(x*1.05f+S2*.02f,-.45f-l+fabsf(x)*.4f,.1f),.075f,.006f)*.9f,ICE);}
 r=u(r,cap(q,v(.06f,-.62f,.5f),v(.0f,.0f,.52f),.075f,.05f)*.9f,ICE); r=u(r,sph(q,v(0,.02f,.52f),.055f),ICE);
 return r;}

/* 2. Trangliñ ül: a song caught in ice */
static R mUl(V p){R r={9,0};p=ry(p,.4f);float g=S1*.015f;
 V q=sub(p,v(0,-1,0));float a=hexc(ry(q,.2f),.38f,1.2f+g,.6f)+(fb(mul(p,5))-.5f)*.05f;r=u(r,a,ICE);
 const float C[6][6]={{-.44f,.04f,.5f,.21f,.8f,.42f},{.44f,-.02f,-.5f,.23f,.95f,.44f},{-.3f,.36f,.35f,.13f,.26f,.2f},{.3f,.36f,-.35f,.14f,.24f,.2f},{-.62f,-.1f,.7f,.13f,.36f,.26f},{.66f,.15f,-.75f,.13f,.3f,.24f}};
 for(int i=0;i<6;i++){V k=sub(q,v(C[i][0],0,C[i][1]));k=rz(k,-C[i][2]*.95f);r=u(r,hexc(ry(k,i),C[i][3],C[i][4],C[i][5]),ICE);}
 r=u(r,ell(p,v(0,-1.0f,0),v(.92f,.16f,.62f))+(fb(mul(p,6))-.5f)*.08f,SNOW);
 V fc=ry(p,.2f);V e=v(fabsf(fc.x)-.14f,fc.y-.12f,fc.z-.33f);e=rz(e,-.6f);r=u(r,ell(e,v(0,0,.01f),v(.125f,.034f,.06f)),GOLD);
 r=u(r,ell(fc,v(0,-.17f,.35f),v(.08f,.1f+.03f*S2,.055f)),GOLD);r=u(r,cap(fc,v(.02f,.3f,.33f),v(.1f,.62f,.24f),.012f,.004f),GOLD);
 return r;}

/* 3. Chillka üñüm: a school copybook that folded itself into a bird; the beak is a steel nib */
static float tri(V p,V a,V b,V c,float t){V ba=sub(b,a),pa=sub(p,a),cb=sub(c,b),pb=sub(p,b),ac=sub(a,c),pc=sub(p,c);
 #define CR(a,b) v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x)
 #define D2(a) dot(a,a)
 V n=CR(ba,ac);float s=copysignf(1,dot(CR(ba,n),pa))+copysignf(1,dot(CR(cb,n),pb))+copysignf(1,dot(CR(ac,n),pc));float d;
 if(s<2){V x=sub(mul(ba,cl(dot(ba,pa)/D2(ba),0,1)),pa),y=sub(mul(cb,cl(dot(cb,pb)/D2(cb),0,1)),pb),z=sub(mul(ac,cl(dot(ac,pc)/D2(ac),0,1)),pc);d=mn(D2(x),mn(D2(y),D2(z)));}else d=dot(n,pa)*dot(n,pa)/D2(n);
 return sqrtf(d)-t;}
static R mChi(V p){R r={9,0};p=ry(p,-.62f);p=rz(p,-.1f);float w=.34f*S1; /* wings beat */
 V hd=v(-.72f,.34f,0),tl=v(.85f,.1f,0),bl=v(-.05f,-.28f,0),bk=v(.1f,.2f,0);
 for(int s=-1;s<=1;s+=2){V z=v(0,0,.13f*s);r=u(r,tri(p,add(hd,mul(z,.4f)),add(bl,mul(z,.3f)),add(bk,z),.018f),PAPER);r=u(r,tri(p,add(bl,mul(z,.3f)),add(tl,mul(z,.2f)),add(bk,z),.018f),PAPER);
  V sh=v(-.2f,.16f,.1f*s),el=v(-.05f,.55f+w,.62f*s),ti=v(.42f,.62f+w*2,1.3f*s),bb=v(.5f,.06f+w*.2f,.12f*s),mid=v(.55f,.3f+w,.72f*s);
  r=u(r,tri(p,sh,el,bb,.018f),PAPER);r=u(r,tri(p,el,mid,bb,.018f),PAPER);r=u(r,tri(p,el,ti,mid,.018f),PAPER);
  r=u(r,tri(p,v(.62f,.12f,0),v(1.2f,.32f+.06f*S2,.26f*s),v(1.05f,.04f,.03f*s),.018f),PAPER);}
 V nk=v(-1.0f,.62f,0);for(int s=-1;s<=1;s+=2){r=u(r,tri(p,v(-.42f,.22f,.09f*s),v(-.8f,.74f,.1f*s),v(-.62f,.12f,.02f*s),.018f),PAPER);r=u(r,tri(p,v(-.66f,.6f,.12f*s),v(-.86f,.86f,.02f*s),v(-1.08f,.62f,.02f*s),.02f),PAPER);r=u(r,sph(p,v(-.86f,.7f,.085f*s),.045f),RED);}
 r=u(r,cap(p,nk,v(-1.42f,.46f,0),.085f,.008f),INK);r=u(r,cap(p,v(-1.42f,.46f,0),v(-1.47f,.33f-.05f*S1,0),.02f,.028f),INK);
 r=u(r,cap(p,v(.0f,-.25f,.06f),v(-.1f,-.52f,.08f),.022f,.016f),INK);r=u(r,cap(p,v(.12f,-.25f,-.06f),v(.06f,-.52f,-.08f),.022f,.016f),INK);
 return r;}

/* 4. Trangliñ wemul: a huemul of ice, with a light where the voice was */
static R mWem(V p){R r={9,0};p=ry(p,.42f);float b=S1*.02f;
 float bd=ell(p,v(.12f,.02f+b,0),v(.6f,.25f,.2f));bd=sm(bd,ell(p,v(-.34f,.08f+b,0),v(.28f,.34f,.23f)),.15f);bd=sm(bd,cap(p,v(-.45f,.2f+b,0),v(-.82f,.72f+b,0),.2f,.12f),.12f);
 bd=sm(bd,ell(rz(sub(p,v(-.98f,.8f+b,0)),.38f),v(0,0,0),v(.25f,.13f,.12f)),.07f);bd=sm(bd,cap(p,v(-1.05f,.77f+b,0),v(-1.24f,.68f+b,0),.09f,.06f),.05f);bd=sm(bd,cap(p,v(.7f,.1f+b,0),v(.86f,.02f,0),.09f,.03f),.06f);
 const float L[4][3]={{-.42f,.15f,-.06f},{-.3f,-.15f,.12f},{.5f,.16f,.08f},{.62f,-.15f,-.06f}};
 for(int i=0;i<4;i++){float x=L[i][0],z=L[i][1],o=L[i][2]+(i==0?S2*.05f:0);V k=v(x+o+(i>1?.08f:-.03f),-.5f+(i==0?.06f*fabsf(S2):0),z),ft=v(x+o*1.2f,-.98f+(i==0?.08f*fabsf(S2):0),z);
  bd=sm(bd,cap(p,v(x,-.05f,z*.9f),k,i>1?.17f:.13f,.07f),.07f);bd=sm(bd,cap(p,k,ft,.065f,.05f),.04f);r=u(r,cap(p,ft,add(ft,v(-.04f,-.04f,0)),.066f,.075f),DARK);}
 bd+=(fb(mul(p,6))-.5f)*.055f;for(int i=0;i<5;i++){float x=-.12f+i*.12f;float gx=fabsf(p.x-x+.25f*(p.y))-.02f;bd=mx(bd,-mx(gx,mx(fabsf(p.y-.0f)-.17f,.17f-fabsf(p.z))));}r=u(r,bd*.7f,FROST);r=u(r,ell(p,v(.1f,.0f+b,0),v(.4f,.17f,.13f)),CYAN);r=u(r,cap(p,v(-1.1f,.7f+b,0),v(-1.24f,.63f+b,0),.05f,.03f),DARK);
 for(int s=-1;s<=1;s+=2){V a=v(-.9f,.92f+b,.06f*s),c=v(-.78f,1.22f+b,.24f*s),d=v(-.92f,1.62f+b,.36f*s);r=u(r,cap(p,a,c,.055f,.045f),ICE);r=u(r,cap(p,c,d,.045f,.01f),ICE);r=u(r,cap(p,c,v(-1.12f,1.36f+b,.3f*s),.042f,.01f),ICE);r=u(r,cap(p,c,v(-.5f,1.46f+b,.38f*s),.042f,.01f),ICE);
  r=u(r,cap(p,v(-.86f,.88f+b,.1f*s),v(-.7f,1.0f+b,.24f*s),.05f,.02f),FROST);r=u(r,ell(p,v(-1.03f,.85f+b,.105f*s),v(.06f,.045f,.05f)),CYAN);}
 for(int i=0;i<8;i++){float x=-.5f+i*.15f;r=u(r,cap(p,v(x,-.2f,.1f*((i%2)*2-1)),v(x,-.34f-.2f*h3(i,7,2),.1f*((i%2)*2-1)),.045f,.005f),ICE);}
 for(int i=0;i<6;i++){float x=-.62f+i*.2f;float y=i<1?.62f:i<2?.42f:.33f;r=u(r,cap(p,v(x,y+b-.04f,0),v(x+.12f,y+.24f+.08f*h3(i,2,9)+b,0),.065f,.006f),ICE);}
 return r;}

/* 5. Fütra kampana: the school bell, come down from its post */
static R mKam(V p){R r={9,0};p=ry(p,.5f);V q=p;q.y-=.1f;q=rz(sub(q,v(0,.75f,0)),S1*.07f);q.y+=.75f;
 float R0=sqrtf(q.x*q.x+q.z*q.z),y=q.y;float t=cl((y+.55f)/1.35f,0,1);float pr=.78f-.42f*powf(t,.55f)+.16f*expf(-t*9);if(t>.86f)pr*=sqrtf(mx(0,1-(t-.86f)*(t-.86f)*51.f*.62f));
 float o=mx((R0-pr)*.7f,mx(-.55f-y,y-.82f)),in=mx((R0-pr+.09f)*.7f,y-.5f);float bl=mx(o,-in);
 float ang=atan2f(q.z,q.x);float ck=fabsf(ang-1.45f+.12f*sinf(y*9)+.05f*sinf(y*23))*R0-.028f*(1.1f-t);if(y<.45f)bl=mx(bl,-mx(ck,-(q.z)));
 for(int i=0;i<3;i++){float yy=i==0?-.36f:i==1?.42f:.5f;float ry_=.78f-.42f*powf((yy+.55f)/1.35f,.55f)+.16f*expf(-(yy+.55f)/1.35f*9);float qx=R0-ry_,qy=y-yy;bl=mn(bl,sqrtf(qx*qx+qy*qy)-.03f);}
 r=u(r,bl,BRONZE);
 for(int s=-1;s<=1;s+=2){V e=sub(q,v(.27f*s,.12f,.5f));e=rz(e,-.42f*s);r=u(r,ell(e,v(0,0,-.05f),v(.17f,.085f,.1f)),DARK);r=u(r,ell(e,v(0,-.005f,.0f),v(.12f,.035f,.09f)),CYAN);}
 r=u(r,cap(q,v(0,.3f,.0f),v(.02f+S1*.16f,-.66f,.12f),.045f,.05f),INK);r=u(r,sph(q,v(.02f+S1*.18f,-.76f,.14f),.16f),INK);
 r=u(r,box(sub(p,v(0,1.12f,0)),v(.82f,.12f,.13f),.03f)+(fb(v(p.x*2,p.y*14,p.z*14))-.5f)*.04f,WOOD);
 r=u(r,box(sub(p,v(0,.95f,0)),v(.16f,.1f,.1f),.02f),INK);
 r=u(r,ell(p,v(0,1.28f,0),v(.84f,.11f,.2f))+(fb(mul(p,6))-.5f)*.08f,SNOW);
 for(int s=-1;s<=1;s+=2){V a=v(.74f*s,1.06f,.05f);for(int i=0;i<9;i++){float k=i/8.f;V c=v((.78f+.34f*sinf(k*2.4f))*s,1.0f-1.15f*k+(s<0?S2*.08f*k:0),.1f+.35f*k);V d=sub(p,c);if(i%2)d=ry(d,1.57f);V z=v(d.x,mx(fabsf(d.y)-.05f,0),d.z);float w=sqrtf(z.x*z.x+z.y*z.y)-.062f;r=u(r,sqrtf(w*w+z.z*z.z)-.026f,INK);}
  V h=v((.78f+.34f*sinf(2.4f))*s,-.24f+(s<0?S2*.08f:0),.48f);r=u(r,sph(p,h,.12f),INK);for(int j=-1;j<=1;j++)r=u(r,cap(p,h,add(h,v(.1f*j,-.27f,.09f)),.055f,.012f),INK);
  /* the posts it still drags about as legs */
  r=u(r,cap(p,v(.4f*s,-.35f,-.05f),v(.46f*s,-.98f,.02f),.1f,.12f)+(fb(v(p.x*12,p.y*3,p.z*12))-.5f)*.03f,WOOD);}
 return r;}

/* 6. Ül weñefe: the song thief, all snow-caked cloak, with a cage of ice */
static R mThi(V p){R r={9,0};p=ry(p,.5f);float b=S1*.02f;
 float y=p.y;float lean=-.28f*ss(-.3f,1.0f,y);V q=v(p.x-lean+.06f,p.y,p.z);float R0=sqrtf(q.x*q.x+q.z*q.z*1.25f),a=atan2f(q.z,q.x);
 float pr=.66f-.36f*ss(-1,.75f,y);pr+=.035f*sinf(a*11+y*2)+.03f*sinf(a*23+y*5);float ck=mx((R0-pr)*.6f,mx(-1.0f-y-.06f*sinf(a*9),y-.74f));
 ck=sm(ck,ell(p,v(.24f,.5f+b,-.12f),v(.44f,.4f,.4f)),.16f);ck+=(fb(v(p.x*9,p.y*3,p.z*9))-.5f)*.09f;r=u(r,ck*.75f,FUR);
 V h=sub(p,v(-.4f,.86f+b,.08f));h=rz(h,.3f);float hd=ell(h,v(0,0,0),v(.32f,.33f,.3f));hd=sm(hd,cap(h,v(-.12f,.12f,0),v(.38f,.42f,-.05f),.2f,.03f),.14f);hd=-sm(-hd,ell(h,v(-.2f,-.05f,.14f),v(.24f,.25f,.26f)),.04f);hd+=(fb(mul(p,8))-.5f)*.05f;r=u(r,hd*.8f,FUR);
 r=u(r,ell(h,v(-.12f,-.04f,.04f),v(.22f,.22f,.22f)),DARK);r=u(r,cap(h,v(-.2f,-.09f,.2f),v(-.56f,-.3f,.42f),.075f,.012f),BONE);
 for(int s=-1;s<=1;s+=2)r=u(r,sph(h,v(-.2f+.07f*s,.03f,.24f+.0f*s),.036f),CYAN);
 V sh=v(-.3f,.42f+b,.28f),el=v(-.72f,.12f,.5f),ha=v(-1.02f,.5f+S2*.04f,.42f);r=u(r,cap(p,sh,el,.09f,.055f),DARK);r=u(r,cap(p,el,ha,.055f,.04f),DARK);for(int j=0;j<4;j++)r=u(r,cap(p,ha,add(ha,v(-.12f+.07f*j,.1f-.02f*j,.03f)),.03f,.012f),DARK);
 V c=sub(p,v(-1.04f,-.02f+S2*.04f,.42f));c=rz(c,S1*.05f);r=u(r,cap(c,v(0,.3f,0),v(0,.52f,0),.018f,.018f),INK);
 for(int i=0;i<8;i++){float t=i*.7854f;V k=v(cosf(t)*.21f,0,sinf(t)*.21f);r=u(r,cap(c,v(k.x,-.2f,k.z),v(k.x,.12f,k.z),.02f,.02f),ICE);r=u(r,cap(c,v(k.x,.12f,k.z),v(0,.32f,0),.02f,.02f),ICE);}
 r=u(r,torx(sub(c,v(0,-.2f,0)),.21f,.03f),ICE);r=u(r,torx(sub(c,v(0,.12f,0)),.21f,.022f),ICE);r=u(r,sph(c,v(0,-.04f+.03f*S1,0),.1f),GOLD);
 V sk=v(.52f,.42f+b,-.05f);r=u(r,sph(p,add(sk,v(.12f,.05f,.2f)),.05f),GOLD);r=u(r,sph(p,add(sk,v(.05f,.22f,.28f)),.04f),GOLD);r=u(r,sph(p,v(.12f,.36f,.4f),.04f),GOLD);
 for(int i=0;i<7;i++){float t=.2f+i*.45f;V k=v(cosf(t)*.6f,-.62f-.1f*h3(i,1,1),sinf(t)*.5f);r=u(r,cap(p,k,add(k,v(0,-.28f,0)),.045f,.005f),ICE);}
 return r;}

/* 7. Ülkantulayay: the oath itself, standing up. Horned, faceless, thin; its ribs are a cage and the songs of the lof glow inside */
static R mOat(V p){R r={9,0};p=ry(p,.38f);float b=S1*.018f,op=PH?.2f:0;
 /* the lower body: a long tapering robe of ice that never reaches the ground */
 float y=p.y,sw=.09f*sinf(y*3+1.2f*S2);V q=v(p.x-sw*ss(-.1f,-1,y),y,p.z);float R0=sqrtf(q.x*q.x+q.z*q.z*1.7f),a=atan2f(q.z,q.x);
 float pr=.5f-.33f*ss(-1.0f,.02f,y)-.22f*ss(-1.0f,-1.35f,y);pr+=.028f*sinf(a*8+y*4);float rb=mx((R0-pr)*.6f,mx(-1.3f-y-.09f*sinf(a*5+1),y-.03f));rb+=(fb(v(p.x*7,p.y*2.2f,p.z*7))-.5f)*.05f;r=u(r,rb*.8f,ICE);
 for(int i=0;i<13;i++){float t=i*.483f;float yy=-.35f-.1f*(i%3);V k=v(cosf(t)*.44f+sw*.5f,yy-.35f,sinf(t)*.36f);r=u(r,cap(p,k,add(k,v(sw*.4f,-.5f-.25f*h3(i,5,3),0)),.065f,.005f),ICE);}
 /* spine and the cage of ribs */
 r=u(r,cap(p,v(.02f,-.05f,-.12f),v(-.04f,.86f+b,-.1f),.075f,.06f),FROST);
 for(int i=0;i<6;i++){float yy=.02f+i*.115f+b*(i/6.f),rr=.2f+.1f*sinf((i+1)*.5f)+op*.4f;V k=sub(p,v(-.02f,yy,.02f));k=rx(k,.28f);float g=atan2f(k.z,k.x);float gap=PH?mx(0,(.62f-fabsf(g-1.57f)))*rr:mx(0,(.09f-fabsf(g-1.57f)))*rr;float qx=sqrtf(k.x*k.x+k.z*k.z*1.35f)-rr;r=u(r,mx(sqrtf(qx*qx+k.y*k.y)-.034f,gap),FROST);}
 /* the stolen songs */
 for(int i=0;i<5;i++){V c=v(-.02f+.1f*sinf(i*2.1f+S1*.5f),.12f+i*.115f+.02f*S2*((i%2)*2-1),.02f+.07f*cosf(i*1.7f));r=u(r,sph(p,c,PH?.078f:.062f),GOLD);}
 if(PH)for(int i=0;i<4;i++){V c=v(-.3f-.17f*i,.35f+.2f*i+.04f*S1,.45f+.06f*i);r=u(r,sph(p,c,.045f-.005f*i),GOLD);}
 /* shoulders and arms */
 r=u(r,(cap(p,v(-.38f,.8f+b,.02f),v(.38f,.84f+b,-.06f),.085f,.085f)+(fb(mul(p,8))-.5f)*.04f),FROST);
 V s1=v(-.4f,.8f+b,.04f),e1=v(-.74f,.42f+b,.34f),h1=PH?v(-1.05f,.86f+b,.42f):v(-.34f,1.02f+b,.5f);
 r=u(r,cap(p,s1,e1,.075f,.045f),FROST);r=u(r,cap(p,e1,h1,.05f,.035f),FROST);
 if(PH)for(int j=0;j<4;j++)r=u(r,cap(p,h1,add(h1,v(-.2f+.05f*j,.14f-.11f*j,.05f)),.032f,.006f),ICE);
 else{r=u(r,cap(p,h1,add(h1,v(.14f,.27f,-.04f)),.034f,.016f),FROST);for(int j=0;j<3;j++)r=u(r,cap(p,h1,add(h1,v(.12f+.02f*j,.02f-.05f*j,.02f)),.034f,.022f),FROST);}
 V s2=v(.4f,.84f+b,-.08f),e2=v(.74f,.34f+b,.0f),h2=v(.8f,-.24f+S2*.04f,.22f);r=u(r,cap(p,s2,e2,.075f,.045f),FROST);r=u(r,cap(p,e2,h2,.05f,.035f),FROST);for(int j=0;j<4;j++)r=u(r,cap(p,h2,add(h2,v(-.12f+.08f*j,-.3f+.03f*abs(j-1),.06f)),.032f,.005f),ICE);
 for(int s=-1;s<=1;s+=2)for(int i=0;i<4;i++)r=u(r,cap(p,v((.24f+.08f*i)*s,.86f+b,-.06f),v((.32f+.14f*i)*s,1.12f+.05f*(i%2)+b-.05f*i,-.18f),.05f,.005f),ICE);
 /* the head: smooth, eyeless on the brow, a slit of cold light; horns like bent icicles */
 r=u(r,cap(p,v(-.03f,.84f+b,-.04f),v(-.07f,1.05f+b,.02f),.07f,.06f),FROST);
 V h=mul(sub(p,v(-.09f,1.26f+b,.05f)),.88f);h=rx(h,-.12f);float hd=ell(h,v(0,0,0),v(.165f,.25f,.18f));hd=sm(hd,ell(h,v(0,-.17f,.07f),v(.09f,.13f,.09f)),.07f);V e=v(fabsf(h.x)-.075f,h.y-.03f,h.z-.17f);e=rz(e,-.45f);hd=-sm(-hd,ell(e,v(0,0,0),v(.06f,.024f,.08f)),.015f);r=u(r,hd,SNOW);
 e.z+=.05f;r=u(r,ell(e,v(0,0,0),v(.05f,.02f,.03f)),PH?GOLD:CYAN);
 if(PH){float cr=fabsf(h.x-.03f*sinf(h.y*30))-.01f;r.m=(r.m==SNOW&&cr<0&&h.z>0)?GOLD:r.m;}
 for(int s=-1;s<=1;s+=2){V A=v(.12f*s,.16f,0),B_=v(.33f*s,.33f,-.05f),C=v(.42f*s,.6f,.0f),D=v(.3f*s,.86f,.07f);r=u(r,cap(h,A,B_,.065f,.055f),ICE);r=u(r,cap(h,B_,C,.055f,.038f),ICE);r=u(r,cap(h,C,D,.038f,.006f),ICE);r=u(r,cap(h,B_,add(B_,v(.17f*s,.12f,0)),.035f,.005f),ICE);}
 return r;}

/* ---- the open world (Dec 22) ---- */
/* 8. Kachuche: a scarecrow with its mouth sewn shut, from the fields where nobody speaks */
static int WK;static inline float wk(float);static inline float wl(float);
static R mEsp(V p){R r={9,0};p=ry(p,.38f);float g=S1*.05f+.1f*wk(0);p.y-=.3f*wl(0);V q=rz(sub(p,v(0,-1.3f,0)),g);q=add(q,v(0,-1.3f,0));
 r=u(r,cap(p,v(0,-1.45f,0),v(0,-.2f,0),.055f,.05f),WOOD);
 r=u(r,cap(q,v(-1.02f,.2f,0),v(1.02f,.3f,0),.045f,.045f),WOOD);
 for(int s=-1;s<=1;s+=2)for(int i=0;i<9;i++){float a=(i-4)*.2f;V c=v(s*1.0f,.25f+s*.05f,0);r=u(r,cap(q,c,v(c.x+s*(.34f+.1f*h3(i,s+2,4))*cosf(a),c.y+sinf(a)*.42f-.1f+S2*.02f*s,(h3(i,2,s+3)-.5f)*.3f),.03f,.01f)*.85f,STRAW);}
 {V k=q;float y=cl((k.y+.95f)/1.3f,0,1);float w=.62f-.3f*y,ang=atan2f(k.z,k.x);float rr=sqrtf(k.x*k.x+k.z*k.z*3.2f);float hem=-.95f+.13f*sinf(ang*9)+.05f*sinf(ang*23);float d=mx(rr-w-.045f*sinf(ang*11+k.y*2),mx(k.y-.34f,hem-k.y));r=u(r,d*.45f,WOOL);}
 for(int s=-1;s<=1;s+=2){V a=v(s*.12f,.26f,0),b=v(s*.78f,.27f+s*.04f,0);float d=cap(q,a,b,.2f,.17f);r=u(r,mx(d,-(q.y+.02f+.04f*sinf(q.x*22)))*.7f,WOOL);}
 for(int i=0;i<12;i++){float a=i*.5236f;r=u(r,cap(q,v(cosf(a)*.12f,.36f,sinf(a)*.1f),v(cosf(a)*.34f,.24f+.07f*h3(i,1,1),sinf(a)*.28f),.03f,.01f)*.85f,STRAW);}
 V h=sub(q,v(0,.68f,.03f));h=rz(h,g*1.5f+.1f);float hd=ell(h,v(0,0,0),v(.33f,.37f,.31f))+(fb(mul(h,6))-.5f)*.05f;r=u(r,hd*.85f,SACK);
 for(int s=-1;s<=1;s+=2){V e=v(h.x-s*.13f,h.y-.06f,h.z-.27f);r=u(r,ell(e,v(0,0,0),v(.075f,.085f,.06f)),DARK);r=u(r,sph(e,v(0,-.005f,.05f),.03f),LAMP);}
 r=u(r,cap(h,v(-.17f,-.15f,.27f),v(.17f,-.15f,.27f),.013f,.013f),DARK);for(int i=0;i<5;i++){float x=-.15f+i*.075f;r=u(r,cap(h,v(x-.02f,-.105f,.285f),v(x+.02f,-.2f,.265f),.013f,.013f),DARK);}
 V t=rz(sub(h,v(0,.23f,-.02f)),-.13f);float R0=sqrtf(t.x*t.x+t.z*t.z);float br=mx(R0-(.62f+.03f*sinf(atan2f(t.z,t.x)*13)),fabsf(t.y+.12f*R0*R0-.02f*sinf(atan2f(t.z,t.x)*4))-.026f);r=u(r,br*.7f,STRAW);
 r=u(r,mx(ell(t,v(0,.02f,0),v(.3f,.4f,.3f)),-t.y)*.8f,STRAW);r=u(r,torx(sub(t,v(0,.06f,0)),.3f,.035f),RED);
 return r;}
/* 9. Trukur challwa: a deep-sea fish made of fog, with a lamp that looks like a house with its light on */
static R mNie(V p){R r={9,0};p=ry(p,-.45f);p.y-=S1*.04f;float b=S1*.12f+.5f*wk(0);V q=p;q.z+=b*mx(0,q.x+.1f)*mx(0,q.x+.1f);
 float f=ell(q,v(-.25f,0,0),v(.82f,.62f,.46f));f=sm(f,cap(q,v(.3f,.0f,0),v(1.15f,.12f,0),.34f,.09f),.3f);
 V m=rz(sub(q,v(-1.02f,-.16f,0)),-.12f);f=-sm(-f,ell(m,v(0,0,0),v(.46f,.23f,.42f)),.05f);
 f+=(fb(add(mul(q,4),v(0,S1*.3f,0)))-.5f)*.1f;r=u(r,f*.8f,MIST);
 r=u(r,ell(q,v(-.62f,-.12f,0),v(.3f,.2f,.3f)),DARK);
 for(int i=0;i<9;i++){float z=-.3f+i*.075f,x=-1.0f+z*z*1.5f;r=u(r,cap(q,v(x,.1f,z),v(x-.04f,-.1f-.05f*(i%2),z),.036f,.005f)*.9f,ICE);r=u(r,cap(q,v(x+.03f,-.42f,z),v(x-.03f,-.2f+.05f*(i%2),z),.036f,.005f)*.9f,ICE);}
 for(int s=-1;s<=1;s+=2){V e=sub(q,v(-.55f,.26f,.37f*s));r=u(r,sph(e,v(0,0,0),.13f),FROST);r=u(r,sph(e,v(-.05f,.0f,.07f*s),.085f),CYAN);r=u(r,sph(e,v(-.075f,0,.135f*s),.035f),DARK);
  r=u(r,tri(q,v(-.1f,-.1f,.42f*s),v(.42f,-.5f-S1*.1f,.85f*s),v(.3f,-.08f,.42f*s),.03f),MIST);}
 r=u(r,tri(q,v(1.0f,.12f,0),v(1.62f,.66f,.1f),v(1.38f,.12f,0),.03f),MIST);r=u(r,tri(q,v(1.0f,.12f,0),v(1.58f,-.42f,-.1f),v(1.38f,.12f,0),.03f),MIST);
 for(int i=0;i<6;i++){float x=-.35f+i*.2f;r=u(r,cap(q,v(x,.45f-.05f*i,0),v(x+.18f,.88f-.09f*i+.04f*(i%2),0),.03f,.01f),MIST);if(i<5)r=u(r,tri(q,v(x,.45f-.05f*i,0),v(x+.18f,.86f-.09f*i,0),v(x+.22f,.4f-.05f*i,0),.012f),MIST);}
 V a=v(-.5f,.52f,0),c=v(-.95f,1.05f,0),d=v(-1.36f,.72f+S1*.05f,.05f);r=u(r,cap(q,a,c,.04f,.026f),MIST);r=u(r,cap(q,c,d,.026f,.02f),MIST);
 V L=sub(q,v(-1.36f,.55f+S1*.05f,.05f));r=u(r,box(L,v(.085f,.1f,.085f),.02f),LAMP);r=u(r,mx(box(rz(sub(L,v(0,.13f,0)),.785f),v(.1f,.1f,.12f),.01f),-(L.y-.1f)),WOOD);r=u(r,box(L,v(.018f,.125f,.115f),.005f),WOOD);
 return r;}
/* 10. Papel wekufü: a rubber stamp that walks on folded forms: it decides who may pass */
static R mTim(V p){R r={9,0};p=ry(p,.45f);float g=S1*.05f;V q=p;q.y-=mx(0,S1)*.12f;
 r=u(r,box(sub(q,v(0,-.32f,0)),v(.66f,.13f,.42f),.05f),WOOD);r=u(r,box(sub(q,v(0,-.52f,0)),v(.62f,.055f,.38f),.02f),RUBBER);
 for(int i=0;i<6;i++){float x=-.48f+i*.19f;r=u(r,box(sub(q,v(x,-.61f,.02f)),v(.055f,.05f,.33f-.09f*(i%3)),.01f),INKRED);}
 float n=cap(q,v(0,-.25f,0),v(0,.12f,0),.27f,.15f);n=sm(n,ell(q,v(0,.55f,0),v(.42f,.44f,.4f)),.12f);r=u(r,n,WOOD);r=u(r,torx(sub(q,v(0,.1f,0)),.17f,.04f),BRONZE);
 for(int s=-1;s<=1;s+=2){V e=v(q.x-s*.17f,q.y-.6f,q.z-.34f);e=rz(e,-s*.35f);r=u(r,ell(e,v(0,0,0),v(.11f,.075f,.07f)),PAPER);r=u(r,sph(e,v(.0f,0,.055f),.04f),DARK);r=u(r,cap(q,v(s*.05f,.67f,.4f),v(s*.32f,.8f,.31f),.035f,.03f),RUBBER);
  V sh=v(s*.62f,-.3f,0),el=v(s*1.0f,-.02f+g*s,.1f),ha=v(s*1.16f,-.5f+g*s*2,.32f);r=u(r,cap(q,sh,el,.05f,.045f),STEEL);r=u(r,cap(q,el,ha,.045f,.03f),STEEL);
  r=u(r,box(rz(ry(sub(q,add(ha,v(s*.05f,-.12f,0))),.3f*s),.25f*s+g),v(.2f,.25f,.012f),.004f),PAPER);
  float ph=s>0?0:3.1416f;V hp=v(s*.34f,-.55f,0),kn=v(s*.52f-.16f*wk(ph),-.82f+.12f*wl(ph),.2f),ft=v(s*.4f-.36f*wk(ph),-1.18f+.22f*wl(ph),.1f+.2f*wk(ph));r=u(r,cap(p,hp,kn,.045f,.04f),STEEL);r=u(r,cap(p,kn,ft,.04f,.04f),STEEL);r=u(r,ell(p,add(ft,v(s*.03f,-.03f,.1f)),v(.12f,.07f,.22f)),RUBBER);}
 r=u(r,cap(q,v(-.13f,.36f,.36f),v(.13f,.39f,.36f),.024f,.024f),DARK);
 return r;}
/* 11. Trafon komutuwe: a broken screen that still talks, and never says anything */
static R mPan(V p){R r={9,0};p=ry(p,.42f);float g=S1*.05f;V q=rz(sub(p,v(0,.2f,0)),.07f+g*.6f);
 float bx=box(q,v(.92f,.62f,.2f),.07f);V sc=sub(q,v(0,.02f,.27f));bx=-sm(-bx,box(sc,v(.78f,.48f,.05f),.03f),.02f);r=u(r,bx,RUBBER);
 r=u(r,box(sub(q,v(0,.02f,.21f)),v(.79f,.49f,.02f),.01f),GLASS);
 r=u(r,ell(sub(q,v(0,0,-.22f)),v(0,0,0),v(.62f,.44f,.28f)),STEEL);
 V k0=v(.34f,.2f,.245f);float A[7]={.3f,1.2f,2.1f,2.9f,3.8f,4.7f,5.6f};for(int i=0;i<7;i++){float a=A[i],l=.2f+.24f*h3(i,5,2);V e=v(k0.x+cosf(a)*l,k0.y+sinf(a)*l*.8f,k0.z);r=u(r,cap(q,k0,e,.012f,.004f),DARK);V e2=v(e.x+cosf(a+.7f)*.16f,e.y+sinf(a+.7f)*.14f,k0.z);r=u(r,cap(q,e,e2,.007f,.003f),DARK);}
 for(int s=-1;s<=1;s+=2){V e=sub(q,v(s*.3f-.08f,.1f,.245f));r=u(r,box(e,v(.13f,(s>0?.035f:.1f)+.01f*S2,.012f),.01f),PINK);}
 for(int i=0;i<7;i++){float x=-.42f+i*.11f,h=.03f+.07f*h3(i,FR,7);r=u(r,box(sub(q,v(x,-.24f,.245f)),v(.035f,h,.012f),.005f),PINK);}
 for(int s=-1;s<=1;s+=2)r=u(r,cap(q,v(s*.1f,.66f,-.05f),v(s*(.55f+g),1.12f,-.15f),.022f,.014f),STEEL),r=u(r,sph(q,v(s*(.55f+g),1.12f,-.15f),.05f),PINK);
 for(int i=0;i<6;i++){float x=-.75f+i*.3f,b=(i%2?1:-1)*(S1*.09f+.2f*wk(0)),lf=.2f*wl(i%2?0:3.1416f);V a=v(x,-.6f,(i%2)*.2f-.1f),k=v(x*1.3f+b,-.95f+lf*.6f,(i%2)*.4f-.1f),f=v(x*1.15f-b,-1.32f-.05f*(i%3)+lf,(i%2)*.55f-.1f);r=u(r,cap(p,a,k,.05f,.042f),i%3==1?RED:DARK);r=u(r,cap(p,k,f,.042f,.03f),i%3==1?RED:DARK);r=u(r,cap(p,f,add(f,v(-.1f,-.02f,.1f)),.045f,.02f),STEEL);}
 return r;}
/* ---- Concepción (Dec 22) ---- WK: walking phase 0..3 (frames 20..23), for the map */
static int WK=-1;static inline float wk(float off){return WK<0?0:sinf(WK*1.5708f+off);} static inline float wl(float off){float s=WK<0?0:cosf(WK*1.5708f+off);return s>0?s:0;}
static float leg2(V p,V hp,float dx,float lift,float len,float r){V ft=v(hp.x+dx,hp.y-len+lift,hp.z+.02f),kn=v(hp.x+dx*.5f-.1f*(lift>0?2.f:.6f),hp.y-len*.5f+lift*.5f,hp.z+.05f);return mn(cap(p,hp,kn,r,r*.85f),mn(cap(p,kn,ft,r*.85f,r*.7f),ell(p,add(ft,v(-.07f,0,.04f)),v(r*2.1f,r*1.1f,r*1.6f))));}
/* 12. Kutama wekufü: a suitcase that bites; what it swallowed hangs out like a tongue */
static R mMal(V p){R r={9,0};p=ry(p,.42f);float hop=WK<0?0:wl(0)*.22f,op=.42f+S1*.12f+(WK<0?0:.25f*wl(1.5f));p.y-=hop;
 V b=sub(p,v(0,-.62f,0));r=u(r,box(b,v(.78f,.3f,.42f),.08f),LEATH);r=u(r,mx(box(b,v(.8f,.32f,.44f),.05f),fabsf(b.y-.27f)-.035f),BRONZE);
 V l=sub(p,v(0,-.3f,-.44f));l=rx(l,op);l=sub(l,v(0,.22f,.44f));r=u(r,box(l,v(.78f,.19f,.42f),.08f),LEATH);r=u(r,mx(box(l,v(.8f,.21f,.44f),.05f),fabsf(l.y+.17f)-.035f),BRONZE);
 r=u(r,box(sub(p,v(0,-.34f,-.04f)),v(.7f,.08f,.34f),.03f),DARK);
 for(int i=0;i<8;i++){float x=-.66f+i*.188f;r=u(r,cap(p,v(x,-.32f,.4f),v(x,-.1f-.05f*(i%2),.42f),.055f,.008f)*.9f,BONE);r=u(r,cap(l,v(x,-.18f,.4f),v(x,-.42f+.05f*(i%2),.42f),.055f,.008f)*.9f,BONE);}
 for(int s=-1;s<=1;s+=2){V e=sub(l,v(s*.32f,.08f,.46f));r=u(r,ell(e,v(0,0,0),v(.15f,.12f,.05f)),BRONZE);r=u(r,ell(e,v(0,0,.04f),v(.095f,.075f,.04f)),LAMP);r=u(r,ell(e,v(.0f,0,.075f),v(.022f,.07f,.02f)),DARK);}
 {V q=sub(p,v(.1f,-.36f,.4f));float y=-q.y;float d=mx(fabsf(q.x+.04f*sinf(y*9+S2))-.17f,mx(fabsf(q.z-.12f-.05f*sinf(y*7+S1))-.03f,mx(q.y-.06f,y-.72f)));r=u(r,d*.6f,RED);r=u(r,ell(q,v(0,0,.05f),v(.2f,.08f,.14f)),RED);}
 r=u(r,torx(rx(rz(sub(l,v(0,.24f,.0f)),0),1.5708f),.17f,.035f),LEATH);
 for(int s=-1;s<=1;s+=2)r=u(r,box(sub(b,v(s*.48f,0,0)),v(.06f,.33f,.455f),.015f),DARK);
 for(int s=-1;s<=1;s+=2)for(int z=-1;z<=1;z+=2)r=u(r,sph(p,v(s*.6f,-1.0f,z*.3f),.11f),RUBBER);
 {V q=sub(p,v(-.98f,-.55f+S1*.03f,.3f));r=u(r,cap(p,v(-.74f,-.36f,.42f),v(-.96f,-.42f,.34f),.014f,.014f),DARK);r=u(r,box(rz(q,.3f),v(.12f,.19f,.012f),.01f),PAPER);}
 return r;}
/* 13. Llampüdken papel: a moth made of bus tickets */
static R mMot(V p){R r={9,0};p=ry(p,.55f);p=rx(p,-.25f);float w=WK<0?S1*.45f:.75f*sinf(WK*1.5708f);
 for(int i=0;i<6;i++){float y=.42f-i*.17f;r=u(r,ell(p,v(0,y,-.02f*i),v(.17f-.018f*i,.11f,.15f-.015f*i)),i%2?PAPER:CREAM);}
 r=u(r,sph(p,v(0,.62f,.05f),.17f),DARK);for(int s=-1;s<=1;s+=2){r=u(r,sph(p,v(s*.1f,.66f,.17f),.07f),LAMP);r=u(r,cap(p,v(s*.06f,.76f,.05f),v(s*.36f,1.12f+S2*.03f,.12f),.018f,.01f),INK);r=u(r,sph(p,v(s*.36f,1.12f+S2*.03f,.12f),.04f),RED);
  for(int k=0;k<5;k++){float a=(.95f-k*.42f);float len=1.05f-.12f*fabsf(k-1.3f);V d=v(s*cosf(a)*cosf(w),sinf(a),-sinf(w)*cosf(a)*.9f-.02f*k);V q=sub(p,add(v(0,.25f-.07f*k,-.02f*k),mul(d,len*.55f)));
   V ax=nrm(d),up=nrm(v(-ax.y*s,fabsf(ax.x)+.01f,0));V nn=v(ax.y*up.z-ax.z*up.y,ax.z*up.x-ax.x*up.z,ax.x*up.y-ax.y*up.x);V t=v(dot(q,ax),dot(q,up),dot(q,nn));r=u(r,box(t,v(len*.46f,.17f,.012f),.006f)*.9f,k%2?PAPER:CREAM);r=u(r,box(sub(t,v(len*.32f,0,.004f)),v(.035f,.165f,.014f),.004f)*.9f,RED);r=u(r,box(sub(t,v(-.02f,.03f,.004f)),v(len*.2f,.03f,.014f),.004f)*.9f,INK);}}
 return r;}
/* 14. Küla lipang: the turnstile that lets you out and never in */
static R mTor(V p){R r={9,0};p=ry(p,.4f);float a=S1*.12f+.35f;
 r=u(r,box(sub(p,v(0,-.62f,0)),v(.42f,.62f,.36f),.06f),STEEL);r=u(r,box(sub(p,v(0,.12f,0)),v(.52f,.14f,.44f),.05f),TEAL);r=u(r,box(sub(p,v(0,-1.26f,0)),v(.56f,.08f,.48f),.03f),RUBBER);
 V h=sub(p,v(0,.66f+S1*.015f,.02f));r=u(r,cap(p,v(0,.2f,0),v(0,.5f,0),.12f,.12f),RUBBER);r=u(r,box(h,v(.46f,.3f,.3f),.08f),TEAL);r=u(r,box(sub(h,v(0,.02f,.36f)),v(.36f,.21f,.06f),.03f),DARK);
 for(int k=-1;k<=1;k++){V q=sub(h,v(k*.21f,.07f,.455f));if(k==0){r=u(r,box(rz(q,.785f),v(.085f,.02f,.012f),.006f),RED);r=u(r,box(rz(q,-.785f),v(.085f,.02f,.012f),.006f),RED);}else r=u(r,box(rz(q,k*.35f),v(.075f,.026f,.012f),.008f),RED);}
 r=u(r,box(sub(h,v(0,-.1f,.455f)),v(.2f,.018f,.012f),.004f),RED);
 V c=v(0,-.18f,.42f);r=u(r,sph(p,c,.17f),RUBBER);r=u(r,sph(p,add(c,v(0,0,.1f)),.1f),RED);
 for(int k=0;k<3;k++){float t=a+k*2.0944f;V d=v(cosf(t),sinf(t)*.92f,.35f);V e=add(c,mul(d,.98f));r=u(r,cap(p,c,e,.062f,.055f),STEEL);r=u(r,sph(p,e,.1f),YELL);V f=add(e,v(cosf(t)*.22f,sinf(t)*.22f,.05f));for(int j=-1;j<=1;j++){V g=add(f,v(-sinf(t)*.13f*j,cosf(t)*.13f*j,.04f));r=u(r,cap(p,e,g,.042f,.012f),STEEL);}}
 for(int s=-1;s<=1;s+=2)r=u(r,box(sub(p,v(s*.43f,-.6f,.2f)),v(.012f,.4f,.05f),.006f),YELL);
 return r;}
/* 15. Wiñonolu: the bus that does not come back */
static R mBus(V p){R r={9,0};p=ry(p,.52f);p.y-=S1*.02f;V b=sub(p,v(0,.1f,-.35f));
 float bd=box(b,v(.82f,.86f,.95f),.16f);r=u(r,bd,CREAM);r=u(r,mx(bd-.012f,fabsf(b.y+.22f)-.13f),RED);r=u(r,mx(bd-.012f,fabsf(b.y+.42f)-.025f),TEAL);
 V f=sub(p,v(0,.1f,.76f));r=u(r,box(sub(f,v(0,.36f,-.05f)),v(.66f,.3f,.08f),.05f),GLASS);r=u(r,box(sub(f,v(0,.36f,.03f)),v(.02f,.3f,.02f),.01f),RUBBER);
 r=u(r,box(sub(f,v(0,.8f,-.02f)),v(.46f,.085f,.06f),.02f),DARK);for(int i=0;i<4;i++)r=u(r,box(sub(f,v(-.27f+i*.18f,.8f,.05f)),v(.045f,.018f,.01f),.004f),LAMP);
 for(int s=-1;s<=1;s+=2){r=u(r,ell(f,v(s*.5f,-.2f,.05f),v(.19f,.15f,.08f)),STEEL);r=u(r,ell(f,v(s*.5f,-.2f,.1f),v(.14f,.105f,.07f)),LAMP);r=u(r,cap(f,v(s*.3f,-.04f,.13f),v(s*.7f,.06f,.08f),.045f,.035f),RUBBER);
  r=u(r,cap(f,v(s*.12f,.08f,.06f),v(s*(.42f+S1*.05f),.52f,.09f),.02f,.014f),RUBBER);
  V sh=v(s*.96f,.0f,.3f),el=v(s*1.32f,-.34f+S1*.05f,.52f),ha=v(s*1.1f,-.78f+S2*.04f,.86f);r=u(r,cap(p,sh,el,.09f,.08f),RUBBER);r=u(r,cap(p,el,ha,.08f,.065f),RUBBER);r=u(r,sph(p,ha,.12f),STEEL);for(int j=-1;j<=1;j++)r=u(r,cap(p,ha,add(ha,v(j*.12f-s*.05f,-.2f,.1f)),.045f,.015f),STEEL);
  for(int z=0;z<2;z++){V w=sub(p,v(s*.72f,-.92f,z?.32f:-.85f));V q=v(w.y,w.x,w.z);r=u(r,mx(sqrtf(w.y*w.y+w.z*w.z)-.27f,fabsf(w.x)-.13f),RUBBER);r=u(r,mx(sqrtf(w.y*w.y+w.z*w.z)-.12f,fabsf(w.x)-.15f),STEEL);(void)q;}}
 r=u(r,box(sub(f,v(0,-.52f,.02f)),v(.6f,.16f,.06f),.04f),DARK);for(int i=0;i<9;i++){float x=-.52f+i*.13f;r=u(r,cap(f,v(x,-.37f,.1f),v(x,-.55f-.04f*(i%2),.12f),.05f,.01f),STEEL);r=u(r,cap(f,v(x+.05f,-.69f,.1f),v(x+.05f,-.53f+.03f*(i%2),.12f),.045f,.01f),STEEL);}
 r=u(r,box(sub(f,v(0,-.78f,.04f)),v(.78f,.06f,.1f),.03f),STEEL);
 return r;}
/* 16. Wiñolayay: the second oath's body: a traveller made of suitcases with a door tied to its back; the sign that is its face is blank.
   PH: the cases burst open and the earth, the letters and the light of the lof come out */
static R mWin(V p){R r={9,0};p=ry(p,.4f);float g=S1*.02f;
 for(int s=-1;s<=1;s+=2){float z=s*.05f;V hp=v(s*.24f,-.62f,0),kn=v(s*.34f,-1.15f,.12f),ft=v(s*.3f,-1.72f,-.02f);r=u(r,cap(p,hp,kn,.12f,.1f),ASPH);r=u(r,cap(p,kn,ft,.1f,.085f),ASPH);r=u(r,ell(p,add(ft,v(0,-.05f,-.14f)),v(.13f,.085f,.27f)),LEATH);(void)z;} /* its feet point the other way */
 const float C[5][7]={{0,-.42f,.0f,.52f,.25f,.3f,.06f},{-.05f,.04f,.02f,.6f,.22f,.33f,-.05f},{.05f,.46f,.0f,.5f,.2f,.3f,.08f},{-.02f,.83f,.0f,.66f,.17f,.3f,-.04f},{0,0,0,0,0,0,0}};
 for(int i=0;i<4;i++){V q=sub(p,v(C[i][0]+g*(i-1),C[i][1],C[i][2]));q=rz(q,C[i][6]+g);float o=PH&&i%2==1?.0f:0;(void)o;r=u(r,box(q,v(C[i][3],C[i][4],C[i][5]),.05f),i%2?LEATH:CLOTHB);
  r=u(r,box(sub(q,v(0,0,0)),v(C[i][3]+.012f,.022f,C[i][5]+.012f),.03f),BRONZE);for(int s=-1;s<=1;s+=2)r=u(r,box(sub(q,v(s*C[i][3]*.55f,0,0)),v(.045f,C[i][4]+.012f,C[i][5]+.014f),.01f),i%2?DARK:LEATH);
  if(PH&&i){V m=sub(q,v(0,.0f,C[i][5]+.02f));r=u(r,ell(m,v(0,0,0),v(C[i][3]*.75f,C[i][4]*.62f,.05f)),GOLD);for(int k=0;k<5;k++){float x=(k-2)*C[i][3]*.32f;r=u(r,box(rz(ry(sub(m,v(x,(k%2?.07f:-.09f),.1f+.05f*(k%3))),.4f*(k-2)),.5f*(k-2)+S1*.1f),v(.09f,.065f,.008f),.004f),PAPER);}}}
 for(int s=-1;s<=1;s+=2)r=u(r,cap(p,v(s*.36f,1.0f,.32f),v(-s*.3f,-.5f,.34f),.035f,.035f),STRAW);
 V hd=sub(p,v(.0f,1.34f+g,.06f));hd=rz(hd,.07f+g);r=u(r,cap(p,v(0,.95f,0),v(0,1.2f,.02f),.07f,.06f),STEEL);r=u(r,box(hd,v(.5f,.24f,.05f),.05f),TEAL);r=u(r,box(sub(hd,v(0,0,.09f)),v(.43f,.175f,.02f),.02f),WHITE);
 for(int s=-1;s<=1;s+=2){r=u(r,box(rz(sub(hd,v(s*.19f,.03f,.14f)),s*.3f),v(.095f,PH?.04f:.024f,.012f),.008f),PH?GOLD:DARK);r=u(r,cap(hd,v(s*.44f,.24f,0),v(s*.6f,.5f,-.04f),.04f,.012f),STEEL);}
 if(PH)r=u(r,cap(hd,v(-.02f,.18f,.14f),v(.05f,-.16f,.14f),.018f,.012f),GOLD);
 {V d=sub(p,v(.0f,.38f,-.58f));d=rz(d,-.12f);r=u(r,box(d,v(.62f,1.12f,.05f),.03f),WOOD);for(int a=0;a<2;a++)for(int s=-1;s<=1;s+=2)r=u(r,box(sub(d,v(s*.3f,a?.5f:-.5f,.06f)),v(.2f,.38f,.02f),.02f),EARTH);r=u(r,box(d,v(.7f,1.2f,.03f),.02f),ASPH);}
 {V sh=v(-.62f,.78f,.02f),el=v(-1.12f,.32f+g,.16f),ha=PH?v(-1.55f,.62f+S1*.05f,.42f):v(-1.3f,-.3f+S1*.03f,.4f);r=u(r,cap(p,sh,el,.1f,.085f),ASPH);r=u(r,cap(p,el,ha,.085f,.07f),ASPH);r=u(r,sph(p,ha,.12f),ASPH);for(int j=-1;j<=1;j++)r=u(r,cap(p,ha,add(ha,PH?v(-.2f,.07f+j*.13f,.12f):v(j*.11f,-.24f,.08f)),.045f,.014f),ASPH);
  if(!PH){V k=sub(p,add(ha,v(0,-.5f,.0f)));r=u(r,box(k,v(.3f,.22f,.13f),.05f),LEATH);r=u(r,box(k,v(.312f,.02f,.142f),.03f),BRONZE);r=u(r,torx(rx(sub(k,v(0,.24f,0)),1.57f),.1f,.025f),DARK);}}
 {V sh=v(.62f,.78f,.02f),el=v(1.08f,.36f-g,.1f),ha=v(1.14f,-.24f+S2*.03f,.34f);r=u(r,cap(p,sh,el,.1f,.085f),ASPH);r=u(r,cap(p,el,ha,.085f,.07f),ASPH);r=u(r,sph(p,ha,.12f),ASPH);for(int j=-1;j<=1;j++)r=u(r,cap(p,ha,add(ha,v(j*.11f,-.24f,.08f)),.045f,.014f),ASPH);r=u(r,torx(rx(sub(p,add(ha,v(0,-.32f,.06f))),1.4f),.13f,.022f),BRONZE);for(int j=0;j<3;j++)r=u(r,cap(p,add(ha,v(-.05f+j*.05f,-.44f,.06f)),add(ha,v(-.1f+j*.1f,-.7f,.06f)),.025f,.03f),BRONZE);}
 if(PH)for(int i=0;i<7;i++){float a=i*.9f;r=u(r,sph(p,v(-.9f-.13f*i+.1f*sinf(a*3+S1),-.2f+.22f*i+.05f*S1,.55f),.05f+.012f*(i%3)),GOLD);}
 return r;}
/* things of the terminal, for its floors: 30 bench, 31 heap of cases, 32 ticket column, 33 bin, 34 stop sign, 35 shutter, 36 shutter open word */
static R mObj(V p){R r={9,0};switch(MODEL){
 case 30:p=ry(p,.0f);p=rx(p,.35f);for(int i=0;i<3;i++){V q=sub(p,v(-.62f+i*.62f,0,0));r=u(r,box(sub(q,v(0,-.05f,.12f)),v(.26f,.05f,.26f),.05f),TEAL);r=u(r,box(rx(sub(q,v(0,.32f,-.2f)),-.2f),v(.26f,.3f,.04f),.05f),TEAL);}r=u(r,box(sub(p,v(0,-.2f,.05f)),v(.95f,.045f,.06f),.02f),STEEL);for(int s=-1;s<=1;s+=2)r=u(r,box(sub(p,v(s*.75f,-.42f,.05f)),v(.05f,.24f,.22f),.02f),STEEL);return r;
 case 31:p=rx(ry(p,.35f),.3f);r=u(r,box(sub(p,v(-.1f,-.38f,0)),v(.7f,.26f,.4f),.06f),LEATH);r=u(r,box(sub(p,v(-.1f,-.38f,0)),v(.71f,.02f,.41f),.05f),BRONZE);r=u(r,box(rz(sub(p,v(.0f,.1f,.0f)),.06f),v(.52f,.2f,.34f),.05f),CLOTHB);r=u(r,box(sub(p,v(.0f,.1f,.0f)),v(.05f,.215f,.36f),.02f),LEATH);r=u(r,box(rz(sub(p,v(.05f,.45f,.0f)),-.12f),v(.34f,.14f,.26f),.04f),RED);r=u(r,torx(rx(sub(p,v(.05f,.62f,0)),1.57f),.1f,.024f),DARK);r=u(r,ell(p,v(.8f,-.42f,.15f),v(.24f,.26f,.22f)),SACK);return r;
 case 32:p=rx(ry(p,.3f),.25f);r=u(r,box(sub(p,v(0,-.1f,0)),v(.4f,.82f,.32f),.05f),YELL);r=u(r,box(sub(p,v(0,.32f,.3f)),v(.29f,.24f,.05f),.03f),GLASS);r=u(r,box(sub(p,v(-.08f,-.12f,.33f)),v(.16f,.03f,.03f),.01f),DARK);r=u(r,box(rx(sub(p,v(-.08f,-.24f,.4f)),-.5f),v(.12f,.12f,.01f),.005f),PAPER);r=u(r,box(sub(p,v(0,-.95f,0)),v(.45f,.07f,.37f),.03f),RUBBER);r=u(r,box(sub(p,v(.24f,-.12f,.33f)),v(.05f,.09f,.03f),.01f),RED);return r;
 case 33:p=rx(p,.3f);{float R0=sqrtf(p.x*p.x+p.z*p.z);r=u(r,mx(R0-(.36f+.05f*p.y),fabsf(p.y+.15f)-.5f)*.9f,TEAL);r=u(r,torx(sub(p,v(0,.35f,0)),.38f,.05f),STEEL);r=u(r,mx(R0-.3f,fabsf(p.y-.33f)-.02f),DARK);r=u(r,box(rz(sub(p,v(.1f,.42f,0)),.5f),v(.12f,.16f,.02f),.01f),PAPER);r=u(r,ell(p,v(-.12f,.38f,.1f),v(.13f,.1f,.12f)),CREAM);}return r;
 case 34:r=u(r,cap(p,v(0,-1.0f,0),v(0,.6f,0),.055f,.05f),STEEL);{V q=sub(p,v(0,.75f,.04f));r=u(r,mx(sqrtf(q.x*q.x+q.y*q.y)-.42f,fabsf(q.z)-.05f),WHITE);r=u(r,box(sub(q,v(0,.02f,.05f)),v(.22f,.15f,.02f),.03f),DARK);r=u(r,box(sub(q,v(0,.06f,.075f)),v(.18f,.06f,.01f),.01f),WHITE);for(int s=-1;s<=1;s+=2)r=u(r,sph(q,v(s*.12f,-.15f,.06f),.05f),DARK);}{V q=sub(p,v(0,-1.02f,0));float R0=sqrtf(q.x*q.x+q.z*q.z*3);r=u(r,mx(R0-.5f,fabsf(q.y)-.05f)*.7f,WHITE);}return r;
 case 38:p=rx(p,.3f);r=u(r,box(sub(p,v(0,-.1f,0)),v(.85f,.85f,.5f),.06f),EARTH);for(int j=0;j<6;j++)for(int i=-2;i<=2;i++){float x=i*.36f+(j%2?.18f:0);if(fabsf(x)<.8f&&!(fabsf(x)<.5f&&j<4&&j>0))r=u(r,box(sub(p,v(x,-.78f+j*.27f,.5f)),v(.15f,.1f,.04f),.03f),RED2);}{V q=sub(p,v(0,-.32f,.5f));float a=mx(sqrtf(q.x*q.x+mx(q.y,0)*mx(q.y,0))-.42f,mx(fabsf(q.z)-.06f,-q.y-.34f));r=u(r,a,DARK);r=u(r,ell(q,v(0,-.2f,.05f),v(.33f,.14f,.05f)),LAMP);for(int i=-1;i<=1;i++)r=u(r,cap(q,v(i*.18f,-.2f,.06f),v(i*.2f+.04f,.08f+.08f*(i==0),.06f),.09f,.015f),LAMP);}r=u(r,box(sub(p,v(0,.84f,0)),v(.95f,.09f,.58f),.04f),ASPH2);r=u(r,cap(p,v(.4f,.9f,-.2f),v(.4f,1.4f,-.2f),.17f,.17f),EARTH);return r;
 case 39:p=rx(p,.3f);for(int s=-1;s<=1;s+=2)r=u(r,box(sub(p,v(s*.85f,0,0)),v(.06f,.95f,.28f),.02f),WOOD);for(int j=0;j<4;j++){float y=-.8f+j*.52f;r=u(r,box(sub(p,v(0,y,0)),v(.86f,.045f,.3f),.02f),WOOD);if(j<3)for(int i=0;i<5;i++){V q=sub(p,v(-.64f+i*.32f,y+.15f,.08f));r=u(r,ell(q,v(0,0,0),j==1?v(.13f,.1f,.24f):v(.145f,.11f,.15f)),STRAW);}}return r;
 case 40:p=rx(ry(p,.2f),.3f);r=u(r,box(sub(p,v(0,-.35f,.05f)),v(.5f,.2f,.42f),.1f),WOOLB);r=u(r,box(sub(p,v(0,.15f,-.35f)),v(.55f,.6f,.14f),.12f),WOOLB);for(int s=-1;s<=1;s+=2){r=u(r,box(sub(p,v(s*.6f,-.2f,.05f)),v(.12f,.36f,.42f),.1f),WOOLB);r=u(r,cap(p,v(s*.55f,-.55f,.35f),v(s*.55f,-.75f,.35f),.05f,.04f),WOOD);}r=u(r,ell(p,v(0,-.1f,.1f),v(.38f,.1f,.32f)),RED);return r;
 case 41:for(int s=-1;s<=1;s+=2)r=u(r,box(sub(p,v(s*.66f,0,0)),v(.1f,1.2f,.1f),.02f),WOOD);r=u(r,box(sub(p,v(0,1.2f,0)),v(.78f,.12f,.12f),.02f),WOOD);r=u(r,box(sub(p,v(0,0,-.06f)),v(.6f,1.15f,.02f),.01f),DARK);for(int k=0;k<3;k++)r=u(r,sph(p,v(-.58f,-.7f+k*.7f,.1f),.055f),BRONZE);return r;
 default:{int o=MODEL-35;r=u(r,box(sub(p,v(0,0,-.1f)),v(.98f,1.12f,.06f),.02f),STEEL);for(int i=0;i<9;i++)r=u(r,cap(p,v(-.84f,-.98f+i*.22f,.0f),v(.84f,-.98f+i*.22f,.0f),.09f,.09f),o==1?YELL:STEEL);for(int s=-1;s<=1;s+=2)r=u(r,box(sub(p,v(s*.95f,0,.02f)),v(.09f,1.15f,.12f),.03f),TEAL);r=u(r,box(sub(p,v(0,1.12f,.04f)),v(1.05f,.16f,.16f),.04f),TEAL);
  if(o==0){V q=sub(p,v(0,.1f,.14f));r=u(r,ell(q,v(0,.06f,0),v(.34f,.26f,.07f)),WHITE);r=u(r,cap(q,v(-.12f,-.12f,0),v(-.24f,-.32f,0),.07f,.02f),WHITE);for(int i=-1;i<=1;i++)r=u(r,sph(q,v(i*.13f,.06f,.06f),.04f),DARK);}
  if(o==1){V q=sub(p,v(0,-.1f,.14f));r=u(r,box(q,v(.2f,.17f,.06f),.04f),BRONZE);r=u(r,torx(rx(sub(q,v(0,.18f,0)),1.57f),.13f,.035f),STEEL);r=u(r,sph(q,v(0,.02f,.07f),.045f),DARK);r=u(r,box(sub(q,v(0,-.06f,.07f)),v(.015f,.05f,.01f),.005f),DARK);}
  if(o==2)for(int i=0;i<3;i++)r=u(r,sph(p,v(-.4f+i*.4f,.1f,.1f),.13f),i==0?RED:i==1?YELL:CYAN);
  return r;}}}
/* 50+: the peoples of the voyages (Dec 22): people in their own clothes, houses, canoes and things. Own designs; sacred things are left out on purpose */
typedef struct{int cloak,trim,hat,hair,skirt,shape;float h;}PP; /* shape 0 short cape, 1 long cloak, 2 skirt and shawl, 3 trousers and jacket */
static const PP PEO[14]={{SEAL,SKIN,0,0,SKIN,0,1.f},{SEAL,BONE,0,1,SEAL,0,.94f},{SEAL,BONE,0,2,SEAL,1,.86f},{SEAL,SKIN,0,0,SKIN,0,.74f},
 {GUAN,GUANL,1,0,GUAN,1,1.06f},{GUAN,GUANL,0,1,GUAN,1,1.f},{GUANP,RED,2,1,GUANP,1,1.08f},{GUANP,GUANL,0,1,GUANP,1,1.f},
 {AGUAY,WHITE,5,1,DARK,2,.95f},{PONCH,DARK,4,0,DARK,3,1.f},{POLL2,YELL,3,1,POLL,2,.95f},{CLOTHB,WHITE,6,0,DARK,3,1.f},
 {FLOR,WHITE,7,2,FLOR,2,.94f},{WHITE,TEAL,0,0,TEAL,3,1.02f}};
static R mPeo(V p,int k){PP q=PEO[k];R r={9,0};p.y+=1;p=mul(p,1/q.h);p.y-=1;V a=v(fabsf(p.x),p.y,p.z);int hc=q.hair==2?SNOW:HAIR;
 r=u(r,ell(p,v(0,.56f,.02f),v(.25f,.29f,.24f)),SKIN);r=u(r,cap(p,v(0,.2f,0),v(0,.4f,0),.1f,.1f),SKIN);
 {float h=ell(p,v(0,.64f,-.06f),v(.31f,.3f,.27f));h=mx(h,-ell(p,v(0,.47f,.22f),v(.215f,.27f,.24f)));r=u(r,h,hc);} /* hair */
 if(q.hair)r=u(r,cap(a,v(.25f,.55f,-.02f),v(.27f,.02f,.1f),.085f,.05f),hc);else r=u(r,cap(a,v(.25f,.6f,-.04f),v(.25f,.32f,-.02f),.075f,.06f),hc);
 r=u(r,sph(a,v(.09f,.55f,.245f),.032f),DARK);r=u(r,cap(a,v(0,.42f,.25f),v(.05f,.425f,.245f),.012f,.012f),RED2);r=u(r,ell(p,v(0,.5f,.27f),v(.035f,.05f,.04f)),SKIN);
 if(q.shape==0||q.shape==3)for(int s=-1;s<=1;s+=2){r=u(r,cap(p,v(.13f*s,-.45f,0),v(.14f*s,-.9f,0),.095f,.08f),q.skirt);r=u(r,ell(p,v(.15f*s,-.96f,.05f),v(.09f,.06f,.14f)),q.shape==3?DARK:SKIN);}
 if(q.shape==0){r=u(r,cap(p,v(0,.1f,0),v(0,-.4f,0),.22f,.2f),k==1?SEAL:SKIN);r=u(r,box(sub(p,v(0,-.46f,.12f)),v(.17f,.15f,.1f),.04f),GUAN);for(int i=0;i<9;i++){float t=-1.2f+i*.3f;r=u(r,sph(p,v(sinf(t)*.2f,.1f-.05f*cosf(t*1.3f),.1f+cosf(t)*.16f),.034f),BONE);}float c=cap(v(p.x,p.y,p.z*1.1f),v(0,.14f,-.05f),v(0,-.24f,-.1f),.25f,.36f);c=mx(c,-(p.y+.36f));if(k!=1)c=mx(c,-ell(p,v(.02f,-.12f,.36f),v(.17f,.42f,.3f)));c+=(fb(mul(p,9))-.5f)*.05f;r=u(r,c*.8f,q.cloak);r=u(r,cap(a,v(.27f,.05f,.1f),v(.34f,-.3f,.2f),.075f,.06f),SKIN);}
 if(q.shape==1){int teh=q.cloak==GUANP,knee=q.cloak==GUAN;if(knee)for(int s=-1;s<=1;s+=2){r=u(r,cap(p,v(.14f*s,-.4f,0),v(.14f*s,-.86f,0),.09f,.075f),SKIN);r=u(r,ell(p,v(.15f*s,-.95f,.05f),v(.1f,.075f,.15f)),GUAN);}if(teh&&k==7)r=u(r,cap(p,v(0,.1f,.06f),v(0,-.76f,.1f),.24f,.34f),CLOTHB);float c=cap(v(p.x,p.y,p.z*1.15f),v(0,.1f,0),v(0,-.72f,0),.25f,.4f);c=mx(c,-(p.y+(knee?.62f:1.f)));if(teh&&k==7)c=mx(c,-ell(p,v(0,-.5f,.42f),v(.13f,.62f,.3f)));c+=(fb(mul(p,8))-.5f)*.06f;r=u(r,c*.8f,q.cloak);if(!(teh&&k==7))r=u(r,mx(cap(p,v(.05f,.2f,.24f),v(.12f,-.9f,.43f),.045f,.05f),-(p.y+(knee?.62f:1.f)))*.9f,q.trim);if(teh&&k==7)r=u(r,mx(len(v(p.x,p.y-.1f,0))-.1f,fabsf(p.z-.3f)-.03f),STEEL);if(knee&&q.hair){r=u(r,cap(p,v(-.2f,.12f,.24f),v(.2f,.12f,.24f),.025f,.025f),LEATH);r=u(r,cap(p,v(-.2f,.02f,.27f),v(.2f,.02f,.27f),.025f,.025f),LEATH);}r=u(r,torx(v(p.x,(p.y-.22f)*1.3f,p.z),.22f,.06f),q.trim);if(!knee)for(int s=-1;s<=1;s+=2)r=u(r,ell(p,v(.15f*s,-.97f,.2f),v(.1f,.05f,.16f)),LEATH);r=u(r,sph(p,v(.02f,-.12f,.4f),.075f),SKIN);}
 if(q.shape==2){float c=cap(p,v(0,-.2f,0),v(0,-.66f,0),.24f,.42f);c=mx(c,-(p.y+.78f));float an=atan2f(p.x,p.z);c+=.018f*sinf(an*22)*ss(-.2f,-.7f,p.y);r=u(r,c*.7f,q.skirt);for(int s=-1;s<=1;s+=2){r=u(r,cap(p,v(.13f*s,-.7f,0),v(.13f*s,-.92f,0),.06f,.055f),SKIN);r=u(r,ell(p,v(.13f*s,-.97f,.05f),v(.08f,.05f,.13f)),DARK);}
  r=u(r,cap(p,v(0,.12f,0),v(0,-.2f,0),.25f,.27f),q.cloak);r=u(r,cap(a,v(.27f,.06f,.04f),v(.16f,-.22f,.27f),.085f,.065f),q.cloak);r=u(r,sph(a,v(.06f,-.23f,.31f),.065f),SKIN);if(k==8){r=u(r,torx(sub(p,v(0,-.3f,0)),.29f,.05f),AGUAY);for(int s=-1;s<=1;s+=2)r=u(r,cap(p,v(.13f*s,.14f,.24f),v(.17f*s,-.04f,.27f),.022f,.012f),STEEL);}if(k!=12&&k!=8)r=u(r,cap(p,v(-.24f,.18f,.16f),v(.2f,-.1f,.28f),.05f,.05f),q.trim);}
 if(q.shape==3){r=u(r,cap(p,v(0,.12f,0),v(0,-.36f,0),.25f,.24f),q.cloak);for(int s=-1;s<=1;s+=2){r=u(r,cap(p,v(.28f*s,.08f,0),v(.36f*s,-.3f,.07f),.085f,.07f),q.cloak);r=u(r,sph(p,v(.37f*s,-.38f,.09f),.07f),SKIN);}if(q.cloak==PONCH){float c=box(sub(p,v(0,-.08f,0)),v(.33f,.3f,.2f),.08f);r=u(r,c,PONCH);}else r=u(r,box(sub(p,v(0,-.1f,.235f)),v(.02f,.26f,.02f),.01f),q.trim);}
 if(q.hat==1)r=u(r,tri(p,v(-.24f,.72f,.2f),v(.24f,.72f,.2f),v(0,1.06f,.16f),.05f),GUANL);
 if(q.hat==2)r=u(r,torx(sub(p,v(0,.69f,-.02f)),.285f,.035f),RED);
 if(q.hat==3){r=u(r,ell(p,v(.02f,.98f,-.02f),v(.2f,.17f,.2f)),HATB);r=u(r,ell(p,v(.02f,.85f,-.02f),v(.34f,.035f,.32f)),HATB);}
 if(q.hat==4){r=u(r,mx(ell(p,v(0,.72f,-.03f),v(.315f,.3f,.3f)),-(p.y-.66f)),PONCH);r=u(r,cap(a,v(.28f,.62f,.04f),v(.27f,.34f,.1f),.05f,.035f),PONCH);r=u(r,cap(p,v(0,1.f,-.03f),v(0,1.08f,-.03f),.05f,.03f),YELL);}
 if(q.hat==5){r=u(r,ell(p,v(0,.93f,-.02f),v(.21f,.18f,.21f)),STRAW);r=u(r,ell(p,v(0,.82f,0),v(.47f,.035f,.43f)),STRAW);r=u(r,torx(sub(p,v(0,.86f,-.02f)),.205f,.03f),RED);}
 if(q.hat==6){r=u(r,mx(ell(p,v(0,.7f,-.03f),v(.32f,.28f,.3f)),-(p.y-.7f)),RED2);r=u(r,ell(p,v(0,.72f,.3f),v(.2f,.03f,.16f)),RED2);}
 if(q.hat==7){for(int i=0;i<5;i++){float t=i*1.2566f;r=u(r,sph(p,v(-.27f+.06f*cosf(t),.72f+.06f*sinf(t),.14f),.045f),RED);}r=u(r,sph(p,v(-.27f,.72f,.18f),.035f),YELL);}
 return r;}
static R mBeast(V p,int fur,int tass){R r={9,0};p=ry(p,.35f);float b=ell(p,v(.12f,-.05f,0),v(.55f,.27f,.23f));b=sm(b,cap(p,v(-.36f,.05f,0),v(-.58f,.72f,0),.17f,.1f),.14f);b=sm(b,ell(rz(sub(p,v(-.68f,.8f,0)),.18f),v(0,0,0),v(.19f,.105f,.1f)),.05f);b+=(fb(mul(p,8))-.5f)*(tass?.1f:.04f);r=u(r,b*.75f,fur);
 r=u(r,ell(p,v(.1f,-.2f,0),v(.44f,.14f,.19f)),tass?fur:GUANL);const float L[4][2]={{-.3f,.11f},{-.24f,-.11f},{.48f,.12f},{.54f,-.11f}};for(int i=0;i<4;i++){r=u(r,cap(p,v(L[i][0],-.2f,L[i][1]),v(L[i][0]+.02f,-.94f,L[i][1]),.085f,.045f),fur);r=u(r,ell(p,v(L[i][0],-.97f,L[i][1]),v(.06f,.04f,.05f)),DARK);}
 r=u(r,cap(p,v(.62f,.08f,0),v(.78f,-.1f,0),.07f,.05f),fur);for(int s=-1;s<=1;s+=2){r=u(r,cap(p,v(-.6f,.88f,.05f*s),v(-.55f,1.08f,.09f*s),.04f,.015f),fur);r=u(r,sph(p,v(-.72f,.84f,.09f*s),.026f),DARK);if(tass){r=u(r,cap(p,v(-.56f,1.02f,.1f*s),v(-.5f,.88f,.17f*s),.03f,.05f),RED);r=u(r,box(sub(p,v(.12f,.02f,.24f*s)),v(.24f,.18f,.03f),.05f),AGUAY);}}
 r=u(r,ell(p,v(-.84f,.76f,0),v(.05f,.04f,.05f)),DARK);if(tass)r=u(r,cap(p,v(-.05f,.24f,0),v(.3f,.24f,0),.09f,.09f),AGUAY);return r;}
/* 18. Rüngalfe, 'the one who buries': a hill of building fill that has learnt to walk over wetlands; its jaw is the bucket of a digger */
static R mRun(V p){R r={9,0};p=ry(p,.35f);float g=S1*.03f;
 r=u(r,(ell(p,v(.2f,-.55f+g*.3f,0),v(.95f,.72f+g,.66f))+(fb(mul(p,3.4f))-.5f)*.32f)*.62f,EARTH);r=u(r,(ell(p,v(.35f,.05f+g,0),v(.52f,.5f+g,.42f))+(fb(mul(p,4))-.5f)*.24f)*.62f,EARTH);
 for(int s=-1;s<=1;s+=2){for(int i=0;i<7;i++){float a=i*.9f;V q=sub(p,v(.2f+.72f*cosf(a),-.95f+.16f*sinf(a),.52f*s));r=u(r,box(rz(q,-atan2f(.16f*cosf(a),-.72f*sinf(a))),v(.2f,.045f,.13f),.02f),RUBBER);}r=u(r,cap(p,v(-.4f,-.95f,.5f*s),v(.8f,-.95f,.5f*s),.14f,.14f),STEEL);}
 for(int i=0;i<12;i++){float t=i*1.9f;V k=sub(p,v(.25f+sinf(t)*.62f,-.5f+.085f*i,.45f+.12f*cosf(t)));k=rz(ry(k,t),t*.7f);r=u(r,box(k,v(.13f,.065f,.07f),.02f),i%3==0?ASPH2:i%3==1?RED2:CREAM);}
 V a=v(.05f,.35f+g,0),b=v(-.55f,.95f+S2*.05f,0),c=v(-1.0f,.3f+S1*.08f,0);r=u(r,cap(p,a,b,.13f,.1f),YELL);r=u(r,cap(p,b,c,.1f,.08f),YELL);r=u(r,sph(p,b,.13f),STEEL);r=u(r,cap(p,add(a,v(.0f,.12f,.12f)),add(b,v(.1f,-.06f,.12f)),.035f,.035f),STEEL);
 {V q=rz(sub(p,c),.3f+S1*.15f);float d=mx(len(v(q.x,q.y+.16f,0))-.33f,fabsf(q.z)-.34f);d=mx(d,-mx(len(v(q.x+.08f,q.y+.24f,0))-.28f,fabsf(q.z)-.28f));d=mx(d,-q.x*.75f-(q.y+.16f)*.66f-.02f);r=u(r,d*.7f,YELL);for(int i=0;i<5;i++){r=u(r,cap(q,v(-.24f,.1f,-.28f+i*.14f),v(-.42f,.02f,-.28f+i*.14f),.05f,.015f),STEEL);r=u(r,cap(q,v(.2f,-.38f,-.28f+i*.14f),v(.06f,-.52f,-.28f+i*.14f),.05f,.015f),STEEL);}}
 for(int s=-1;s<=1;s+=2){r=u(r,sph(p,v(.12f+.24f*s,.0f+g,.52f),.15f),STEEL);r=u(r,sph(p,v(.09f+.24f*s,.0f+g,.6f),.115f),LAMP);}
 r=u(r,cap(p,v(.6f,.35f+g,.1f),v(.75f,.98f+g,.15f),.04f,.035f),STEEL);{V q=rz(sub(p,v(.77f,1.02f+g,.18f)),.25f);r=u(r,box(q,v(.36f,.17f,.025f),.02f),WHITE);r=u(r,box(sub(q,v(0,0,.03f)),v(.31f,.12f,.01f),.01f),WOOLG);}
 return r;}
/* ---- the school of the past (Dec 22): 19 ink, 20 the mouse that eats copybooks, 21 the ruler, 22 the rubber, 23 Kimlayay ---- */
static R mInk(V p){R r={9,0};p=ry(p,.35f);float g=S1*.05f;if(WK>=0){g=WK==1?.16f:WK==3?-.1f:.02f;p.y-=WK==1?.1f:0;}float d=ell(p,v(0,-.78f,0),v(1.0f+g,.24f,.7f));d=sm(d,ell(p,v(-.05f,-.25f+g,0),v(.52f-g*.5f,.62f+g,.46f)),.28f);for(int i=0;i<5;i++){float a=i*1.35f;d=sm(d,cap(p,v(sinf(a)*.5f,-.7f,cosf(a)*.4f),v(sinf(a)*(1.05f+.1f*S2),-.86f,cosf(a)*.75f),.14f,.06f),.12f);}d=sm(d,cap(p,v(.05f,.2f+g,0),v(.28f+S2*.05f,.78f,0),.18f,.03f),.15f);r=u(r,d*.8f,INKB);
 for(int s=-1;s<=1;s+=2){r=u(r,ell(p,v(-.08f+.2f*s,.02f+g,.44f),v(.13f,.16f,.06f)),PAPER2);r=u(r,sph(p,v(-.12f+.2f*s,.0f+g,.5f),.055f),INKB);}
 r=u(r,cap(p,v(.32f,-.1f,.1f),v(.95f,1.0f,-.1f),.045f,.03f),WOOD);r=u(r,cap(p,v(.32f,-.1f,.1f),v(.16f,-.36f,.16f),.05f,.008f),STEEL);{V q=sub(p,v(-.62f,-.55f,.5f));float R0=sqrtf(q.x*q.x+q.z*q.z);r=u(r,mx(R0-.24f+.1f*ss(.1f,.25f,q.y),fabsf(q.y)-.26f)*.8f,GLASS2);r=u(r,mx(R0-.16f,fabsf(q.y-.27f)-.03f),BRONZE);}return r;}
static R mDew(V p){R r={9,0};p=ry(p,.45f);float g=S1*.03f;float b=ell(p,v(.2f,-.35f+g*.4f,0),v(.62f,.45f+g*.4f,.44f));b=sm(b,ell(p,v(-.45f,-.2f+g,0),v(.36f,.3f,.29f)),.14f);b=sm(b,cap(p,v(-.6f,-.24f+g,0),v(-.92f,-.34f+g,0),.16f,.07f),.08f);b+=(fb(mul(p,9))-.5f)*.05f;r=u(r,b*.8f,SEAL);r=u(r,sph(p,v(-.98f,-.35f+g,0),.055f),PINKN);
 for(int s=-1;s<=1;s+=2){V q=rz(ry(sub(p,v(-.32f,.2f+g,.24f*s)),.5f*s),-.25f);r=u(r,box(q,v(.2f,.26f,.02f),.02f),PAPER2);for(int k=0;k<4;k++)r=u(r,box(sub(q,v(0,-.16f+k*.11f,.03f)),v(.17f,.008f,.012f),.002f),BLUEL);r=u(r,sph(p,v(-.68f,-.08f+g,.2f*s),.055f),DARK);r=u(r,sph(p,v(-.7f,-.06f+g,.235f*s),.02f),WHITE);for(int k=0;k<3;k++)r=u(r,cap(p,v(-.88f,-.34f+g,.08f*s),v(-1.05f,-.4f+.07f*k,.34f*s),.009f,.004f),BONE);for(int k=0;k<2;k++)r=u(r,cap(p,v(-.35f+k*.75f,-.6f,.22f*s),v(-.42f+k*.75f+(WK>=0?.17f*sinf(1.571f*WK+3.1416f*((k+(s>0))%2)):S2*.03f*s),-.9f+(WK>=0?.07f*mx(0,cosf(1.571f*WK+3.1416f*((k+(s>0))%2))):0),.25f*s),.09f,.06f),SEAL);}
 r=u(r,box(rz(sub(p,v(-.98f,-.6f+g,0)),.35f),v(.2f,.02f,.24f),.01f),PAPER2);r=u(r,box(sub(p,v(.28f,.08f+g*.6f,0)),v(.34f,.05f,.28f),.02f),CLOTHB);r=u(r,box(sub(p,v(.28f,.02f+g*.6f,0)),v(.32f,.06f,.26f),.01f),PAPER2);
 V a=v(.78f,-.45f,0);for(int i=0;i<7;i++){V c=add(a,v(.13f,.1f*sinf(i*1.1f+S1*.4f),.05f*sinf(i*2.f)));r=u(r,cap(p,a,c,.06f-.006f*i,.054f-.006f*i),PINKN);a=c;}return r;}
static R mRul(V p){R r={9,0};p=ry(p,.4f);float g=S1*.03f;const float C[6][3]={{.75f,-.75f,-.5f},{.1f,-.55f,.45f},{-.15f,-.02f,-.55f},{.2f,.5f,.5f},{-.1f,1.0f,-.4f},{0,0,0}};
 V a=v(1.0f,-.85f,0);V pts[6]={v(1.0f,-.9f,-.1f),v(.05f,-.72f,.1f),v(.62f,-.1f+g,-.05f),v(-.28f,.32f+g,.08f),v(.3f,.85f+g,0),v(-.35f,1.28f+g*1.5f,.1f)};(void)a;(void)C;
 for(int i=0;i<5;i++){V d=sub(pts[i+1],pts[i]);float L=len(d);V m=mul(add(pts[i],pts[i+1]),.5f);V q=sub(p,m);q=rz(q,-atan2f(d.y,d.x));r=u(r,box(q,v(L*.5f+.05f,.17f-.012f*i,.045f),.02f),RULW);float t=fmodf(q.x+4.f,.115f)-.0575f;if(fabsf(q.x)<L*.5f)r=u(r,box(v(t,q.y-.1f+.012f*i,q.z-.06f),v(.007f,((int)floorf((q.x+4.f)/.115f))%5==0?.09f:.05f,.01f),.002f),INKB);r=u(r,mx(len(v(p.x-pts[i].x,p.y-pts[i].y,0))-.07f,fabsf(p.z-pts[i].z)-.1f),BRONZE);
  if(i<3)for(int s=-1;s<=1;s+=2)for(int k=0;k<2;k++){V b=mixv(pts[i],pts[i+1],.3f+.4f*k);r=u(r,cap(p,b,add(b,v(.05f*s,-.2f,.3f*s)),.03f,.02f),WOOD);if(i==0)r=u(r,cap(p,add(b,v(.05f*s,-.2f,.3f*s)),add(b,v(.1f*s,-.32f,.42f*s)),.022f,.012f),WOOD);}}
 V h=sub(p,add(pts[5],v(-.16f,.02f,.06f)));h=rz(h,.25f+S2*.05f);r=u(r,box(h,v(.34f,.2f,.13f),.06f),RULW);r=u(r,box(sub(h,v(-.16f,-.2f,0)),v(.2f,.035f,.12f),.02f),DARK);for(int k=0;k<5;k++)r=u(r,cap(h,v(-.32f+k*.08f,-.18f,.1f),v(-.32f+k*.08f,-.27f,.1f),.025f,.004f),STEEL);for(int s=-1;s<=1;s+=2){r=u(r,ell(rz(sub(h,v(-.12f+.17f*s,.06f,.17f)),-.4f*s),v(0,0,0),v(.075f,.035f,.04f)),RED);}
 r=u(r,torx(rx(sub(p,v(.98f,-.9f,-.1f)),1.57f),.14f,.03f),LEATH);return r;}
static R mGom(V p){R r={9,0};p=ry(p,.45f);float g=S1*.03f;V q=rz(sub(p,v(0,-.1f+g,0)),-.12f+S1*.03f);r=u(r,box(q,v(.62f,.72f,.4f),.14f)+(fb(mul(p,4))-.5f)*.03f,q.y>.18f?BLUER:PINKN);r=u(r,box(sub(q,v(0,.2f,0)),v(.64f,.045f,.42f),.12f),CREAM);
 for(int s=-1;s<=1;s+=2){r=u(r,ell(q,v(.02f+.26f*s,.36f,.54f),v(.15f,.17f,.06f)),PAPER2);r=u(r,sph(q,v(-.03f+.26f*s,.34f,.59f),.05f),DARK);V sh=v(.7f*s,-.05f+g,0),el=v(1.05f*s,-.35f+S2*.04f,.2f),ha=v(.98f*s,-.72f,.42f);r=u(r,cap(p,sh,el,.15f,.12f),PINKN);r=u(r,cap(p,el,ha,.12f,.17f),PINKN);r=u(r,cap(p,v(.3f*s,-.8f,0),v(.34f*s,-1.05f,.08f),.17f,.15f),PINKN);}
 r=u(r,ell(q,v(-.02f,-.12f,.52f),v(.26f,.08f+.02f*S2,.07f)),DARK);for(int i=0;i<14;i++){float t=i*2.3f;r=u(r,cap(p,v(sinf(t)*(.6f+.05f*i),-1.1f,cosf(t)*.6f),v(sinf(t)*(.6f+.05f*i)+.08f,-1.08f,cosf(t)*.6f+.05f),.045f,.03f),i%3?PINKN:BLUER);}
 {V b=sub(p,v(-1.02f,-.86f,.5f));b=rx(b,-.5f);r=u(r,box(b,v(.42f,.03f,.3f),.02f),PAPER2);for(int k=0;k<2;k++)r=u(r,box(sub(b,v(-.14f,.045f,-.12f+k*.12f)),v(.22f,.008f,.012f),.002f),INKB);}return r;}
static R mSab(V p){R r={9,0};p=ry(p,.3f);float g=S1*.03f;
 float yy=p.y+1.75f;float R0=sqrtf(p.x*p.x+p.z*p.z*1.7f);float w=.95f-.23f*yy+.08f*sinf(atan2f(p.x,p.z)*7+yy)*ss(1.6f,0,yy);float d=mx(R0-w,mx(p.y-.95f,-yy));d=mx(d,-mx(R0-w+.07f,p.y+1.5f));if(PH)d=mx(d,-box(sub(p,v(0,-.15f,.6f)),v(.15f+.1f*(p.y+.6f),.72f,.5f),.02f));r=u(r,d*.6f,SLATE);
 for(int i=0;i<4;i++){float y=-1.25f+i*.52f;float a=.2f*sinf(i*2.f);V q=sub(p,v((i%2?.22f:-.2f)*(PH?1.7f:1.f),y,.0f));float ww=(.95f-.23f*(y+1.75f));r=u(r,box(rz(sub(q,v(0,0,ww/1.3f)),a),v(.3f,.19f,.03f),.01f),SLATE);r=u(r,box(rz(sub(q,v(0,0,ww/1.3f-.01f)),a),v(.35f,.24f,.025f),.01f),WOOD);for(int k=0;k<2;k++)r=u(r,box(sub(rz(sub(q,v(0,0,ww/1.3f+.04f)),a),v(-.03f,.07f-.12f*k,0)),v(.2f-.05f*k,.012f,.008f),.003f),PH?GOLD:PAPER2);}
 if(PH){r=u(r,ell(p,v(0,-.2f,.1f),v(.28f,.75f,.25f)),GOLD);const float ST[6][2]={{-.05f,.2f},{.08f,-.1f},{-.06f,-.42f},{.04f,-.7f},{.1f,.36f},{-.1f,-.02f}};for(int i=0;i<6;i++){V c=v(ST[i][0]*1.4f,ST[i][1],.52f+.05f*(i%2));for(int k=0;k<3;k++){float a=k*1.047f+i;r=u(r,cap(p,add(c,v(cosf(a)*.09f,sinf(a)*.09f,0)),add(c,v(-cosf(a)*.09f,-sinf(a)*.09f,0)),.016f,.016f),CYAN);}}
  for(int i=0;i<8;i++){float a=i*.8f+S1*.2f;V c=v(-.75f-.09f*i+.12f*sinf(a*2),-.5f+.27f*i+.05f*S2,.6f);r=u(r,i%3==0?sph(p,c,.05f):i%3==1?box(rz(sub(p,c),a),v(.075f,.05f,.008f),.004f):ell(rz(sub(p,c),a),v(0,0,0),v(.11f,.045f,.02f)),i%3==2?WOOLG:GOLD);}}
 r=u(r,cap(p,v(0,.8f,0),v(0,1.12f,0),.12f,.09f),WOOD);V h=sub(p,v(0,1.5f+g,0));h=rz(h,.12f);r=u(r,sph(h,v(0,0,0),.4f),GLOBE);r=u(r,torx(rx(h,1.57f+.2f),.47f,.03f),BRONZE);for(int s=-1;s<=1;s+=2){r=u(r,ell(rz(sub(h,v(.0f+.15f*s,.03f,.36f)),.28f*s),v(0,0,0),v(.085f,PH?.06f:.03f,.06f)),PH?GOLD:DARK);V e=v(.2f*s,.34f,-.02f);r=u(r,cap(h,e,add(e,v(.13f*s,.52f+.04f*S2,-.05f)),.12f,.05f),SEAL);r=u(r,cap(h,add(e,v(.01f*s,.06f,.08f)),add(e,v(.11f*s,.42f+.04f*S2,.02f)),.045f,.02f),PINKN);}
 for(int s=-1;s<=1;s+=2){V sh=v(.52f*s,.72f,.05f),el=v(1.02f*s,.25f+g*s,.2f),ha=s<0?v(-1.25f,PH?.75f:.05f,.55f):v(1.15f,-.45f,.45f);r=u(r,cap(p,sh,el,.16f,.13f),SLATE);r=u(r,cap(p,el,ha,.13f,.15f),SLATE);r=u(r,sph(p,ha,.11f),CHK);for(int k=-1;k<=1;k++)r=u(r,cap(p,ha,add(ha,s<0?v(-.24f,.06f+k*.12f,.1f):v(k*.1f,-.26f,.06f)),.045f,.03f),CHK);if(s<0){V m=add(ha,v(-.2f,.02f,.12f));V q=rz(sub(p,m),1.05f+S1*.06f);r=u(r,box(sub(q,v(.42f,0,0)),v(.75f,.075f,.025f),.01f),RULW);}else{V q=sub(p,add(ha,v(0,-.42f,.08f)));r=u(r,box(rz(q,.2f),v(.2f,.27f,.03f),.02f),CLOTHB);r=u(r,box(rz(sub(q,v(.0f,0,.03f)),.2f),v(.13f,.09f,.015f),.01f),PAPER2);}}
 return r;}
/* 24 Adkintufe: a storm lantern on two long legs, looking for whoever is awake */
static R mLam(V p){R r={9,0};float w=WK>=0?1.571f*WK:0,g=WK>=0?.04f*cosf(2*w):S1*.03f;p=ry(p,.3f);V q=rz(sub(p,v(0,.15f+g,0)),WK>=0?.07f*sinf(w):S1*.04f);float R0=sqrtf(q.x*q.x+q.z*q.z);
 r=u(r,mx(R0-(.44f-.12f*q.y*q.y),fabsf(q.y)-.44f)*.8f,GLASSL);r=u(r,mx(R0-.5f,fabsf(q.y+.5f)-.13f),STEEL);r=u(r,mx(R0-.56f,fabsf(q.y+.64f)-.035f),BRONZE);r=u(r,mx(R0-(.52f-.75f*(q.y-.42f)),mx(q.y-.78f,.42f-q.y))*.7f,STEEL);r=u(r,mx(R0-.16f,fabsf(q.y-.84f)-.09f),STEEL);
 for(int i=0;i<4;i++){float a=i*1.571f+.785f;r=u(r,cap(q,v(.47f*sinf(a),-.45f,.47f*cosf(a)),v(.47f*sinf(a),.46f,.47f*cosf(a)),.03f,.03f),STEEL);}
 {V k=sub(q,v(0,.95f,0));float a=len(v(k.x,k.y,0))-.46f;r=u(r,mx(sqrtf(a*a+k.z*k.z)-.028f,-k.y-.12f),STEEL);}
 r=u(r,ell(q,v(0,0,.36f),v(.27f,.2f,.1f)),GOLD);r=u(r,ell(q,v(.05f*S2-.04f,-.01f,.45f),v(.06f,.15f,.05f)),DARK);
 for(int s=-1;s<=1;s+=2){float f=WK>=0?.3f*sinf(w+(s>0?3.1416f:0)):0,l=WK>=0?.14f*mx(0,cosf(w+(s>0?3.1416f:0))):0;V hp=v(.2f*s,-.45f+g,0),kn=v(.27f*s,-.95f+l,f*.5f+.12f),ft=v(.26f*s,-1.45f+l,f);r=u(r,cap(p,hp,kn,.06f,.05f),DARK);r=u(r,cap(p,kn,ft,.05f,.045f),DARK);r=u(r,ell(p,add(ft,v(0,-.04f,.13f)),v(.13f,.08f,.25f)),LEATH);}
 {V sh=v(.5f,.0f+g,0),ha=v(.85f,-.4f+g,.25f+(WK>=0?.12f*sinf(w):0));r=u(r,cap(p,sh,ha,.05f,.045f),DARK);r=u(r,torx(rx(sub(p,add(ha,v(0,-.13f,0))),1.5f),.13f,.022f),BRONZE);for(int j=0;j<3;j++)r=u(r,cap(p,add(ha,v(-.05f+j*.05f,-.25f,0)),add(ha,v(-.1f+j*.1f,-.5f,.02f)),.025f,.035f),BRONZE);}
 return r;}
/* ---- the quiet house (Dec 23): 25 dust moth, 26 the chair under a sheet, 27 the wardrobe that hides, 28 Tukulpalayay ---- */
static inline float fold(V p,float k,float a){return a*sinf(atan2f(p.x,p.z)*k+p.y*2.2f)*ss(1.1f,-.6f,p.y);}
static R mPol(V p){R r={9,0};p=ry(p,.55f);p=rx(p,-.3f);float w=WK<0?S1*.4f:.75f*sinf(WK*1.5708f);
 r=u(r,(ell(p,v(0,.02f,0),v(.2f,.52f,.2f))+(fb(mul(p,9))-.5f)*.09f)*.7f,DUST);r=u(r,(sph(p,v(0,.62f,.02f),.2f)+(fb(mul(p,10))-.5f)*.06f)*.7f,DUST2);
 for(int s=-1;s<=1;s+=2){V q=sub(p,v(.12f*s,.2f,-.04f));q=ry(q,-s*w);float x=q.x*s;V e=v(x,q.y,q.z);float a=ell(rz(e,-.45f),v(.62f,.12f,0),v(.66f,.4f,.05f)),b=ell(rz(e,.6f),v(.46f,-.3f,0),v(.46f,.3f,.045f));r=u(r,(mn(a,b)+(fb(mul(q,7))-.5f)*.05f)*.6f,DUST2);
  r=u(r,ell(rz(e,-.45f),v(.72f,.14f,.04f),v(.17f,.15f,.03f)),PHOTO);r=u(r,sph(rz(e,-.45f),v(.72f,.14f,.07f),.055f),DARK);
  r=u(r,sph(p,v(.09f*s,.66f,.17f),.07f),PAPER2);r=u(r,sph(p,v(.09f*s,.66f,.23f),.032f),DARK);r=u(r,cap(p,v(.06f*s,.78f,.02f),v(.26f*s,1.1f,.12f),.018f,.012f),DUST);r=u(r,sph(p,v(.26f*s,1.1f,.12f),.045f),DUST2);}
 return r;}
static R mShe(V p){R r={9,0};float h=WK<0?0:wl(0)*.2f;p.y-=h;p=ry(p,.5f+(WK<0?S1*.03f:.12f*wk(0)));float g=S1*.02f;
 float seat=box(sub(p,v(0,-.35f,.12f)),v(.44f,.06f,.42f),.1f),back=box(rx(sub(p,v(0,.38f,-.32f)),-.08f),v(.42f,.62f+g,.05f),.1f);float d=sm(seat,back,.22f);float R0=mx(fabsf(p.x)-.5f-.16f*ss(-.2f,-1.f,p.y),fabsf(p.z-.05f)-.48f-.14f*ss(-.2f,-1.f,p.y));float sk=mx(R0,mx(p.y+.25f,-p.y-1.02f));d=sm(d,sk,.12f)+fold(p,9,.05f);
 r=u(r,d*.55f,SHEET);for(int s=-1;s<=1;s+=2){r=u(r,ell(p,v(.15f*s,.55f,-.17f),v(.085f,.12f+.02f*S2,.05f)),DARK);for(int k=-1;k<=1;k+=2)r=u(r,cap(p,v(.36f*s,-1.f,.05f+.36f*k),v(.36f*s,-1.24f+(WK>=0?.1f*mx(0,sinf(WK*1.5708f+(s*k>0?0:3.14f))):0),.05f+.36f*k),.05f,.045f),WOOD);}
 r=u(r,ell(p,v(0,.24f,-.15f),v(.13f,.04f,.05f)),DARK);return r;}
static R mWar(V p){R r={9,0};p=ry(p,.35f);float g=S1*.03f;r=u(r,box(sub(p,v(0,.05f,-.12f)),v(.82f,1.12f,.36f),.03f),WOOD);r=u(r,box(sub(p,v(0,1.24f,-.1f)),v(.94f,.08f,.46f),.04f),BARK);r=u(r,box(sub(p,v(0,-1.16f,-.1f)),v(.9f,.09f,.42f),.03f),BARK);{float k=sph(p,v(0,1.34f,.1f),.3f);r=u(r,mx(k,-(p.y-1.3f)),BARK);}
 r.d=mx(r.d,-box(sub(p,v(0,.02f,.2f)),v(.66f,.96f,.3f),.02f));r=u(r,box(sub(p,v(0,.02f,-.12f)),v(.68f,.98f,.03f),.01f),DARK);
 for(int s=-1;s<=1;s+=2){V q=sub(p,v(.74f*s,.02f,.27f));q=ry(q,-s*(1.05f+g*3));q.x+=.35f*s;r=u(r,box(q,v(.35f,.98f,.035f),.02f),WOOD);r=u(r,box(sub(q,v(0,.42f,.03f)),v(.24f,.38f,.02f),.01f),BARK);r=u(r,box(sub(q,v(0,-.48f,.03f)),v(.24f,.36f,.02f),.01f),BARK);r=u(r,sph(q,v(-.27f*s*-1,0,.07f),.05f),BRONZE);r=u(r,ell(sub(q,v(0,.46f,.07f)),v(0,0,0),v(.15f,.1f+.02f*S2,.04f)),LAMP);r=u(r,sph(q,v(.02f,.45f,.12f),.045f),DARK);
  V ha=v(1.05f*s,-.5f+g,.85f);r=u(r,cap(p,v(.55f*s,.1f,.1f),v(.75f*s,-.35f+g,.5f),.12f,.11f),s>0?CLOTHB:RED2);r=u(r,cap(p,v(.75f*s,-.35f+g,.5f),ha,.12f,.14f),s>0?CLOTHB:RED2);for(int j=-1;j<=1;j++)r=u(r,cap(p,ha,add(ha,v(.03f*s+j*.08f,-.18f,.1f)),.035f,.02f),DARK);}
 for(int i=0;i<4;i++){float x=-.42f+i*.28f;float d=cap(v(p.x,p.y,p.z*1.5f),v(x,.62f,.02f),v(x+.02f*S1,-.45f,.05f),.09f,.17f)+.02f*sinf(p.x*34);r=u(r,d*.7f,i==0?PONCH:i==1?GUANL:i==2?WOOLG:CLOTHB);}
 for(int i=0;i<7;i++)r=u(r,cap(p,v(-.54f+i*.18f,.98f,.22f),v(-.54f+i*.18f,.8f,.24f),.05f,.008f),BONE);r=u(r,ell(p,v(0,-.75f,.42f+g),v(.36f,.06f,.42f)),RED);return r;}
static R mRel(V p){R r={9,0};p=ry(p,.4f);float g=S1*.02f;r=u(r,box(sub(p,v(0,-.15f,0)),v(.4f,.78f,.26f),.03f),WOOD);r=u(r,box(sub(p,v(0,-1.1f,0)),v(.52f,.2f,.34f),.04f),BARK);r=u(r,box(sub(p,v(0,.92f,.02f)),v(.52f,.38f,.32f),.05f),BARK);{V q=rz(sub(p,v(0,1.36f,.02f)),.785f);r=u(r,mx(box(q,v(.3f,.3f,.28f),.02f),1.36f-p.y),WOOD);}
 r=u(r,mx(len(v(p.x,p.y-.92f,0))-.33f,fabsf(p.z-.38f)-.03f),CREAM);r=u(r,torx(v(p.x,p.z-.4f,p.y-.92f),.33f,.04f),BRONZE);for(int s=-1;s<=1;s+=2){r=u(r,ell(p,v(.13f*s,.98f,.43f),v(.065f,.085f+.02f*S2,.03f)),DARK);r=u(r,cap(p,v(.0f,.8f,.43f),v(.12f*s,.74f,.43f),.022f,.02f),DARK);}
 r.d=mx(r.d,-box(sub(p,v(0,-.15f,.25f)),v(.27f,.62f,.2f),.02f));r=u(r,box(sub(p,v(0,-.15f,.0f)),v(.3f,.65f,.03f),.01f),DARK);{V q=rz(sub(p,v(0,.42f,.16f)),.35f+g*4);r=u(r,cap(q,v(0,0,0),v(0,-.72f,0),.022f,.022f),BRONZE);r=u(r,ell(q,v(0,-.78f,0),v(.15f,.15f,.05f)),GOLD);}
 for(int s=-1;s<=1;s+=2){V a=v(.44f*s,.45f,.1f),b=v(.85f*s,.15f+g*s,.35f),h=v((s<0?1.15f:.8f)*s,s<0?.55f:-.4f,.6f);r=u(r,cap(p,a,b,.07f,.06f),WOOD);r=u(r,cap(p,b,h,.06f,.05f),WOOD);{V q=sub(p,h);r=u(r,s<0?box(rz(sub(q,v(-.1f,.28f,0)),.35f),v(.05f,.34f,.02f),.02f):cap(q,v(0,0,0),v(0,-.3f,.05f),.05f,.012f),STEEL);}r=u(r,ell(p,v(.3f*s,-1.36f,.12f),v(.16f,.09f,.22f)),BRONZE);}
 for(int i=0;i<4;i++)r=u(r,cap(p,v(.4f,.55f-.08f*i,.3f),v(.62f+.03f*i,.3f-.16f*i,.42f),.012f,.012f),FROST);return r;}
static R mTuk(V p){R r={9,0};p=ry(p,.28f);float g=S1*.03f;float y=p.y+1.75f;float R0=sqrtf(p.x*p.x+p.z*p.z*1.5f),w=1.02f-.24f*y+.06f*sinf(y*3)*ss(2.6f,.6f,y);float d=mx(R0-w-fold(p,8,.09f),mx(p.y-.86f,-y));d=mx(d,-mx(R0-w+.08f,p.y+1.55f));
 if(PH)d=mx(d,-(ell(p,v(.02f,-.25f,.62f),v(.3f,.85f,.6f))+.05f*sinf(p.y*13)));r=u(r,d*.5f,SHEET);
 {float s1=ell(p,v(0,.72f,0),v(.66f,.3f,.44f))+fold(p,7,.03f);r=u(r,s1*.6f,SHEET);}
 if(PH){r=u(r,ell(p,v(0,-.3f,.05f),v(.3f,.8f,.25f)),GOLD);for(int i=0;i<8;i++){float a=i*.85f+S1*.2f;V c=v(-.65f-.11f*i+.12f*sinf(a*2),-.6f+.27f*i+.05f*S2,.7f);r=u(r,i%2?box(rz(sub(p,c),.4f*sinf(a)),v(.1f,.075f,.01f),.006f):sph(p,c,.05f),i%2?PHOTO:GOLD);}}
 /* the picture frame it has for a head */
 V h=rz(sub(p,v(.0f,1.38f+g,.12f)),.07f+g);r=u(r,cap(p,v(0,.9f,0),v(0,1.1f,.05f),.09f,.08f),SHEET);r=u(r,box(h,v(.4f,.5f,.05f),.03f),BRONZE);{float k=box(h,v(.3f,.4f,.2f),.01f);r.d=mx(r.d,-k);}r=u(r,box(sub(h,v(0,0,-.02f)),v(.32f,.42f,.02f),.005f),PHOTO);
 r=u(r,ell(h,v(0,-.36f,.0f),v(.24f,.17f,.03f)),PH?CLOTHB:DUST);r=u(r,ell(h,v(0,.02f,.01f),v(.16f,.21f,.03f)),PH?SKIN:DUST2);if(PH){r=u(r,ell(h,v(0,.2f,.02f),v(.25f,.05f,.04f)),HATB);r=u(r,ell(h,v(0,.27f,.02f),v(.15f,.08f,.04f)),HATB);for(int s=-1;s<=1;s+=2)r=u(r,sph(h,v(.06f*s,.04f,.045f),.022f),DARK);r=u(r,cap(h,v(-.06f,-.07f,.045f),v(.06f,-.07f,.045f),.018f,.018f),HAIR);}
 r=u(r,cap(h,v(-.12f,.5f,0),v(0,.72f,-.03f),.014f,.014f),STRAW);r=u(r,cap(h,v(.12f,.5f,0),v(0,.72f,-.03f),.014f,.014f),STRAW);
 for(int s=-1;s<=1;s+=2){V sh=v(.55f*s,.7f,.05f),el=v(1.02f*s,.2f+g*s,.25f),ha=s<0?v(-1.3f,PH?.5f:-.1f,.6f):v(1.1f,-.5f,.5f);float a=sm(cap(p,sh,el,.17f,.17f),cap(p,el,ha,.17f,.24f),.1f)+.03f*sinf(p.x*16+p.y*9);r=u(r,a*.6f,SHEET);for(int j=-1;j<=1;j++)r=u(r,cap(p,ha,add(ha,v(s<0?-.26f:j*.1f,s<0?j*.12f:-.28f,.06f)),.045f,.02f),DUST);
  if(s>0){V q=sub(p,add(ha,v(.02f,-.62f,.1f)));q=rz(q,.15f);r=u(r,box(q,v(.26f,.035f,.24f),.015f),WOOD);r=u(r,box(sub(q,v(0,.3f,-.24f)),v(.26f,.06f,.02f),.015f),WOOD);for(int i=-1;i<=1;i+=2){r=u(r,cap(q,v(.23f*i,.4f,-.24f),v(.23f*i,-.36f,-.22f),.03f,.025f),WOOD);r=u(r,cap(q,v(.23f*i,0,.22f),v(.23f*i,-.36f,.22f),.03f,.025f),WOOD);}}}
 return r;}
/* ---- the house in Puel mapu (Dec 23): 130 wind grass, 131 the scarf that ties, 132 the mill that cuts the wind, 133 the horn that hides songs, 134 Ülkantulayay of the steppe ---- */
static inline float cyl_z(V p,float a,float h){return mx(sqrtf(p.x*p.x+p.y*p.y)-a,fabsf(p.z)-h);}
static R mWgr(V p){R r={9,0};float bob=WK<0?S1*.03f:.12f*fabsf(sinf(WK*1.5708f));p.y-=bob;V q=p;if(WK>=0)q=rx(q,WK*1.5708f);else q=rx(q,S1*.12f);
 float R0=len(q);for(int i=0;i<15;i++){float a=i*2.39996f,z=1-2*(i+.5f)/15,s=sqrtf(1-z*z);V n=v(cosf(a)*s,z,sinf(a)*s);float h=n.x*q.x+n.y*q.y+n.z*q.z;float rr=sqrtf(mx(0,R0*R0-h*h));float o=.12f*sinf(i*3.1f);float d=sqrtf((rr-.8f+fabsf(o)*.4f)*(rr-.8f+fabsf(o)*.4f)+(h-o)*(h-o))-.04f;r=u(r,d*.7f,i%4==0?BARK:i%2?STRAW:RUSH);}
 r=u(r,(R0-.6f+(fb(mul(q,6))-.5f)*.3f)*.5f,RUSH);
 for(int i=0;i<10;i++){float a=i*2.4f,z=1-2*(i+.5f)/10,s=sqrtf(1-z*z);V n=v(cosf(a)*s,z,sinf(a)*s);r=u(r,cap(q,mul(n,.7f),mul(add(n,v(.15f*sinf(i*5.f),.12f,0)),1.02f),.035f,.012f),BARK);}
 for(int s=-1;s<=1;s+=2){r=u(r,sph(p,v(.26f*s,.14f,.74f),.17f),CREAM);r=u(r,sph(p,v(.24f*s,.12f,.89f),.075f),DARK);r=u(r,cap(p,v(.12f*s,.38f,.8f),v(.44f*s,.44f-.06f*S2,.74f),.045f,.03f),BARK);}
 r=u(r,ell(p,v(0,-.2f,.76f),v(.09f,.12f,.06f)),DARK);return r;}
static R mSca(V p){R r={9,0};float t0=WK<0?S1*.4f:WK*1.5708f;p=ry(p,.35f);float best=9;V pv=v(0,0,0);int st=0;const int N=16;for(int i=0;i<=N;i++){float t=i/(float)N;V c=v(.62f*sinf(t*7.2f+t0*.6f)*(1-.35f*t)+(t>.75f?(t-.75f)*1.1f:0),-.95f+(t>.55f?(t-.55f)*3.3f:0)+.03f*sinf(t*11+t0),-.55f+1.15f*t);if(i){V m=sub(p,mul(add(c,pv),.5f)),ax=sub(c,pv);float L=len(ax);ax=mul(ax,1/L);float h=m.x*ax.x+m.y*ax.y+m.z*ax.z;V w=sub(m,mul(ax,h));float d=mx(sqrtf(w.x*w.x*.8f+w.y*w.y*(t<.55f?2.6f:1.f)+w.z*w.z)-.2f,fabsf(h)-L*.6f)+.018f*sinf(p.y*30+p.x*30);if(d<best){best=d;st=i;}}pv=c;}
 r=u(r,best*.5f,st%3==0?CREAM:RED2);V h=pv;{V q=sub(p,add(h,v(0,.1f,.1f)));r=u(r,(ell(q,v(0,0,0),v(.36f,.27f,.36f))+.016f*sinf(q.x*32)*sinf(q.y*32))*.7f,RED2);r=u(r,ell(q,v(0,-.1f,.1f),v(.33f,.12f,.32f)),CREAM);for(int s=-1;s<=1;s+=2){r=u(r,sph(q,v(.17f*s,.13f,.28f),.1f),CREAM);r=u(r,sph(q,v(.17f*s,.13f,.37f),.048f),DARK);for(int k=0;k<3;k++)r=u(r,cap(q,v(.3f*s,.12f-.09f*k,.0f),v(.52f*s,.16f-.12f*k+.03f*S2,-.05f),.03f,.022f),k%2?CREAM:RED2);}
  r=u(r,cap(q,v(0,-.06f,.4f),v(.03f*S1,-.16f,.66f),.05f,.03f),PINK);}
 for(int k=-2;k<=2;k++)r=u(r,cap(p,v(.6f*sinf(t0*.6f)+k*.07f,-.96f,-.6f),v(.6f*sinf(t0*.6f)+k*.11f,-1.02f,-.92f),.032f,.022f),k%2?CREAM:RED2);return r;}
static R mMil(V p){R r={9,0};p=ry(p,.45f);for(int s=-1;s<=1;s+=2)for(int k=-1;k<=1;k+=2){V a=v(.5f*s,-1.25f,.4f*k),b=v(.12f*s,.62f,.1f*k);r=u(r,cap(p,a,b,.055f,.045f),STEEL);r=u(r,ell(p,add(a,v(0,-.04f,.08f)),v(.13f,.08f,.2f)),BRONZE);}
 for(int j=0;j<3;j++){float y=-.85f+.5f*j,w=.42f-.1f*j;for(int s=-1;s<=1;s+=2){r=u(r,cap(p,v(-w,y,.33f*s*(1-.24f*j)),v(w,y,.33f*s*(1-.24f*j)),.03f,.03f),STEEL);r=u(r,cap(p,v(-w,y,.33f*s*(1-.24f*j)),v(w-.1f,y+.5f,.25f*s*(1-.24f*j)),.022f,.022f),BRONZE);}}
 V c=v(0,.78f,.32f);r=u(r,cap(p,v(0,.78f,-.75f),c,.09f,.09f),BRONZE);{V q=sub(p,v(0,.86f,-1.0f));r=u(r,box(rx(q,.1f),v(.02f,.26f,.32f),.02f),RED2);}
 V q=rz(sub(p,c),S1*.5f+.2f);r=u(r,cyl_z(q,.74f,.03f),STEEL);{float d=torx(v(q.x,q.z,q.y),.74f,.035f);r=u(r,d,BRONZE);}
 for(int i=0;i<12;i++){float a=i*.5236f;V w=rz(q,a);V e=v(w.x,w.y-.5f,w.z-.05f);e=ry(e,.5f);r=u(r,box(e,v(.1f+.05f*(e.y+.25f),.25f,.014f),.012f)*.8f,i%3?STEEL:RED2);}
 V f=sub(p,add(c,v(0,0,.14f)));r=u(r,ell(f,v(0,0,0),v(.27f,.27f,.13f)),BRONZE);for(int s=-1;s<=1;s+=2){r=u(r,sph(f,v(.1f*s,.06f,.11f),.07f),CREAM);r=u(r,sph(f,v(.1f*s,.06f,.17f),.032f),DARK);r=u(r,cap(f,v(.03f*s,.13f,.15f),v(.18f*s,.2f,.12f),.022f,.02f),DARK);}r=u(r,ell(f,v(0,-.1f,.12f),v(.12f,.045f+.02f*S2,.04f)),DARK);return r;}
static R mHor(V p){R r={9,0};p=ry(p,.4f);float g=S1*.03f;r=u(r,box(sub(p,v(0,-.72f,-.1f)),v(.52f,.24f,.44f),.06f),WOOD);r=u(r,box(sub(p,v(0,-.47f,-.1f)),v(.57f,.045f,.49f),.03f),BARK);r=u(r,mx(sqrtf(p.x*p.x+(p.z+.1f)*(p.z+.1f))-.42f,fabsf(p.y+.4f)-.035f),DARK);
 for(int s=-1;s<=1;s+=2){r=u(r,cap(p,v(.36f*s,-.92f,.05f),v(.44f*s,-1.12f,.14f),.07f,.06f),BARK);r=u(r,ell(p,v(.46f*s,-1.18f,.24f),v(.13f,.08f,.22f)),BRONZE);}
 {float best=9;for(int i=0;i<18;i++){float t=i/17.f;V c=v(.02f,-.35f+1.05f*t-.1f*t*t,-.45f+.25f*t+.62f*t*t*t);float rr=.09f+.12f*t+.62f*powf(t,3.2f);V q=sub(p,c);V ax=v(0,1.05f-.2f*t,.25f+1.86f*t*t);ax=mul(ax,1/len(ax));float h=q.y*ax.y+q.z*ax.z;V w=sub(q,mul(ax,h));float L=len(w),d=mx(fabsf(L-rr*(1+.05f*cosf(8*atan2f(w.x,w.y))))-.035f,fabsf(h)-.07f);if(d<best)best=d;}r=u(r,best*.45f,BRONZE);}
 {V c=v(.02f,.62f+g,.16f);r=u(r,ell(p,c,v(.4f,.4f,.2f)),DARK);r=u(r,sph(p,add(c,v(0,.03f,.2f)),.19f),CREAM);r=u(r,sph(p,add(c,v(.02f*S2,.02f,.36f)),.08f),DARK);}
 {V q=sub(p,v(-.92f,-.72f,.12f));r=u(r,(ell(q,v(0,0,0),v(.36f,.42f,.34f))+(fb(mul(q,5))-.5f)*.06f)*.7f,SACK);r=u(r,cap(q,v(0,.38f,0),v(.03f,.56f,0),.09f,.15f),SACK);r=u(r,torx(sub(q,v(0,.4f,0)),.1f,.03f),RED2);r=u(r,cap(p,v(-.44f,-.45f,.05f),v(-.86f,-.28f,.12f),.06f,.07f),BRONZE);for(int i=0;i<3;i++){V n=sub(q,v(-.12f+.14f*i,.66f+.1f*(i%2)+g,.05f));r=u(r,ell(n,v(0,0,0),v(.055f,.042f,.03f)),GOLD);r=u(r,cap(n,v(.045f,0,0),v(.05f,.19f,0),.013f,.013f),GOLD);}}
 r=u(r,cap(p,v(.5f,-.6f,.05f),v(.78f,-.5f,.1f),.04f,.04f),STEEL);r=u(r,cap(p,v(.78f,-.5f,.1f),v(.8f,-.72f+g,.12f),.04f,.05f),STEEL);return r;}
static R mUlk(V p){R r={9,0};p=ry(p,.3f);float g=S1*.03f;/* a poncho with nobody's voice in it: a guitar with no strings for a chest */
 {float y=p.y+1.6f;float R0=sqrtf(p.x*p.x*.72f+p.z*p.z*1.7f),w=.98f-.25f*y+.05f*sinf(y*4);float d=mx(R0-w-fold(p,7,.07f),mx(p.y-.72f,-(p.y+1.35f+.09f*sinf(p.x*9))));float st=sinf(p.y*7.5f);r=u(r,d*.5f,st>.72f?CREAM:st<-.8f?RED2:PONCH);}
 for(int s=-1;s<=1;s+=2)r=u(r,cap(p,v(.24f*s,-1.2f,0),v(.27f*s,-1.75f,.05f),.13f,.11f),DARK),r=u(r,ell(p,v(.28f*s,-1.84f,.16f),v(.15f,.1f,.27f)),BARK);
 /* guitar */
 {V q=rz(sub(p,v(0,-.32f,.62f)),-.12f);float b=mn(ell(q,v(0,-.3f,0),v(.43f,.38f,.13f)),ell(q,v(0,.17f,0),v(.33f,.29f,.13f)));b=sm(b,box(sub(q,v(0,-.05f,0)),v(.2f,.2f,.08f),.05f),.1f);r=u(r,b*.8f,WOOD);{float hd=mx(len(v(q.x,q.y-.0f,0))-.15f,-(q.z-.02f));if(q.z>0)r=u(r,mx(len(v(q.x,q.y,0))-.15f,fabsf(q.z-.115f)-.03f),PH?LAMP:DARK);}r=u(r,torx(v(q.x,q.z-.12f,q.y),.165f,.022f),CREAM);r=u(r,box(sub(q,v(0,.72f,.04f)),v(.065f,.42f,.05f),.02f),BARK);r=u(r,box(sub(q,v(0,1.2f,.03f)),v(.11f,.13f,.045f),.02f),WOOD);r=u(r,box(sub(q,v(0,-.42f,.14f)),v(.16f,.03f,.03f),.01f),DARK);
  if(PH)for(int i=0;i<6;i++)r=u(r,cap(q,v(-.065f+.026f*i,-.42f,.17f),v(-.045f+.018f*i,1.18f,.12f),.009f,.008f),i%2?LAMP:GOLD);}
 /* head: a hat, a scarf wound round and round where the mouth is */
 V h=sub(p,v(0,1.12f+g,.06f));r=u(r,ell(h,v(0,.06f,0),v(.27f,.32f,.27f)),DARK);r=u(r,mx(sqrtf(h.x*h.x+h.z*h.z*1.1f)-.62f,fabsf(h.y-.24f-.09f*(h.x*h.x))-.03f),HATB);r=u(r,ell(h,v(0,.36f,-.02f),v(.29f,.2f,.28f)),HATB);r=u(r,torx(sub(h,v(0,.3f,0)),.285f,.025f),RED2);for(int s=-1;s<=1;s+=2)r=u(r,ell(h,v(.11f*s,.08f,.25f),v(.055f,.04f,.03f)),PH?GOLD:CREAM);
 for(int i=0;i<(PH?1:4);i++){float y=-.32f+.11f*i;V q=sub(h,v(0,y,.02f));q=rz(q,.12f*(i%2?1:-1));r=u(r,(torx(q,.29f-.02f*i,.085f)+.012f*sinf(atan2f(q.x,q.z)*26))*.8f,i%2?CREAM:RED2);}
 if(PH){for(int i=0;i<9;i++){float t=i/8.f;V c=v(-.35f-1.0f*t,-.2f+.75f*t+.16f*sinf(t*8+S1),.3f);r=u(r,ell(sub(h,c),v(0,0,0),v(.13f,.055f,.1f)),i%2?CREAM:RED2);}for(int i=0;i<6;i++){V n=sub(p,v(-1.0f-.1f*(i%2),-.7f+.3f*i+.05f*S2,.7f));r=u(r,ell(n,v(0,0,0),v(.075f,.055f,.04f)),GOLD);r=u(r,cap(n,v(.06f,0,0),v(.065f,.24f,0),.016f,.016f),GOLD);}}
 for(int s=-1;s<=1;s+=2){V sh=v(.5f*s,.55f,.1f),el=v(.95f*s,.05f+g*s,.3f),ha=s<0?v(-1.05f,PH?.55f:.35f,.75f):v(.5f,-.35f,.86f);r=u(r,cap(p,sh,el,.17f,.14f),PONCH);r=u(r,cap(p,el,ha,.12f,.09f),DARK);for(int j=-1;j<=1;j++)r=u(r,cap(p,ha,add(ha,s<0?v(-.05f+.07f*j,.2f,.06f):v(-.16f,.05f*j,.05f)),.04f,.024f),DARK);}
 return r;}
static R mKa(V p){int m=MODEL;R r={9,0};if(m<64)return mPeo(p,m-50);switch(m){case 130:return mWgr(p);case 131:return mSca(p);case 132:return mMil(p);case 133:return mHor(p);case 134:return mUlk(p);
 case 64:case 65:{ /* 64 dome of branches and skins (Kawésqar); 65 cone of trunks (Yagan) */
  p=ry(rx(p,-.18f),-.25f);if(m==64){float d=ell(p,v(0,-.75f,0),v(1.15f,1.15f,.9f));d+=(fb(mul(p,3.2f))-.5f)*.14f;d=mx(d,-(p.y+.8f));d=mx(d,-ell(p,v(.12f,-.72f,.85f),v(.27f,.5f,.35f)));int k=(int)floorf((atan2f(p.x,p.z)+3.2f)*1.6f)+(p.y>-.15f?5:0);r=u(r,d*.7f,k%3==0?SEAL:k%3==1?BARK:GUAN);r=u(r,mx(ell(p,v(.12f,-.72f,.6f),v(.3f,.5f,.1f)),-(p.y+.8f)),DARK);for(int i=0;i<5;i++){float t=-1.2f+i*.6f;r=u(r,cap(p,v(sinf(t)*1.14f,-.75f,cosf(t)*.88f),v(sinf(t)*.55f,.28f,cosf(t)*.42f),.03f,.025f),WOOD);}r=u(r,cap(p,v(-.05f,.38f,0),v(-.02f,.52f,.02f),.1f,.02f),MIST);}
  else{for(int i=0;i<17;i++){float t=i*6.283f/17;if(cosf(t)>.82f)continue;r=u(r,cap(p,v(sinf(t)*.98f,-.8f,cosf(t)*.8f),v(-sinf(t)*.1f,.78f+.12f*h3(i,2,3),-cosf(t)*.1f),.15f,.05f)*.8f,i%3==1?BARK:WOOD);}r=u(r,mx(cap(p,v(0,-.7f,-.1f),v(0,.2f,0),.55f,.15f),-(p.y+.8f)),DARK);for(int i=0;i<14;i++){float t=i*.45f;r=u(r,ell(p,v(sinf(t)*.98f,-.78f,cosf(t)*.8f),v(.17f,.1f,.14f)),WOOLB);}}return r;}
 case 66:{ /* windbreak of guanaco skins on poles (Selk'nam) */
  p=ry(rx(p,-.25f),.1f);for(int i=0;i<8;i++){float t=-1.45f+i*.414f;V a=v(sinf(t)*1.12f,-.8f,-cosf(t)*.6f+.15f),b=v(sinf(t)*.92f,.42f+.1f*h3(i,1,1),-cosf(t)*.42f+.2f);r=u(r,cap(p,a,b,.04f,.03f),WOOD);}
  {float an=atan2f(p.x/1.05f,-(p.z-.15f)/.55f);float R0=sqrtf(p.x*p.x/1.1f+(p.z-.15f)*(p.z-.15f)*3.3f);float k=1.0f-.13f*(p.y+.8f);float d=mx(fabsf(R0-k)-.03f,mx(fabsf(an)-1.5f,mx(p.y-.3f-.06f*sinf(an*9),-(p.y+.8f))));d+=(fb(mul(p,5))-.5f)*.03f;int sk=(int)floorf((an+3)*1.9f);r=u(r,d*.45f,sk%2?GUAN:GUANL);}return r;}
 case 67:{ /* toldo: skins over rows of posts, open to the east (Tehuelche) */
  p=ry(rx(p,-.3f),-.18f);float yy=.36f-.42f*cl((-p.z+.55f)/1.3f,0,1)-.05f*cosf(p.x*7.f);float d=mx(fabsf(p.y-yy)-.03f,mx(fabsf(p.x)-1.2f,fabsf(p.z)-.68f));d+=(fb(mul(p,4))-.5f)*.03f;int sk=(int)floorf(p.x*1.9f+9)+(p.z>0);r=u(r,d*.6f,sk%3==0?GUANL:sk%3==1?GUAN:GUANP);r=u(r,mx(box(sub(p,v(0,-.45f,-.66f)),v(1.18f,.4f,.02f),.02f),p.y-yy),GUAN);for(int s=-1;s<=1;s+=2)r=u(r,mx(box(sub(p,v(1.18f*s,-.4f,0)),v(.02f,.8f,.66f),.02f),p.y-yy)*.8f,GUAN);
  for(int i=-1;i<=1;i++)r=u(r,cap(p,v(i*1.05f,-.85f,.6f),v(i*1.05f,.42f,.6f),.045f,.04f),WOOD);r=u(r,box(sub(p,v(0,-.84f,0)),v(1.1f,.03f,.6f),.02f),GUANL);r=u(r,ell(p,v(-.5f,-.72f,.1f),v(.35f,.13f,.3f)),GUANP);return r;}
 case 68:case 69:{ /* 68 stone and adobe house with an ichu roof; 69 the same with a tin roof and flowers (Rapa Nui) */
  p=ry(rx(p,-.28f),-.12f);int tin=m==69;r=u(r,box(sub(p,v(0,-.42f,0)),v(1.0f,.45f,.55f),.03f)+(tin?0:(fb(mul(p,7))-.5f)*.04f),tin?WHITE:ADOB);{float y=p.y-.62f+fabsf(p.z)*.95f;float d=mx(fabsf(y)-(tin?.03f:.1f),mx(fabsf(p.x)-1.13f,fabsf(p.z)-.74f));d+=tin?.012f*sinf(p.x*42):(fb(v(p.x*16,p.y*3,p.z*3))-.5f)*.07f;r=u(r,d*.6f,tin?REDT:STRAW);r=u(r,mx(mx(fabsf(p.x)-.98f,y+.02f),-(p.y))*.7f,tin?WHITE:ADOB);}
  r=u(r,box(sub(p,v(.1f,-.52f,.58f)),v(.2f,.36f,.02f),.01f),tin?TEAL:WOOD);r=u(r,box(sub(p,v(.65f,-.35f,.58f)),v(.15f,.15f,.02f),.01f),DARK);r=u(r,box(sub(p,v(-.5f,-.35f,.58f)),v(.15f,.15f,.02f),.01f),DARK);if(tin)for(int i=0;i<9;i++){float x=-1.f+i*.11f;r=u(r,sph(p,v(x,-.8f+.09f*(i%3),.7f),.1f),WOOLB);r=u(r,sph(p,v(x+.03f,-.7f+.09f*(i%3),.78f),.05f),i%2?RED:YELL);}return r;}
 case 70:{ /* canoe of bark, a fire on its bed of earth in the middle */
  p=ry(rx(p,-.42f),-.2f);float t=p.x/1.35f;float w=.36f*(1-t*t),top=-.18f+.3f*t*t;float d=ell(v(p.x,p.y-.24f*t*t,p.z),v(0,-.2f,0),v(1.4f,.34f,.4f));d=mx(d,p.y-top);d=mx(d,-ell(v(p.x,p.y-.24f*t*t,p.z),v(0,-.12f,0),v(1.28f,.3f,.33f)));(void)w;d+=(fb(v(p.x*4,p.y*12,p.z*4))-.5f)*.03f;r=u(r,d*.6f,BARK);for(int i=-3;i<=3;i++){float x=i*.34f,tt=x/1.35f,yy=-.18f+.3f*tt*tt,zz=.35f*sqrtf(mx(0,1-tt*tt));r=u(r,cap(p,v(x,yy,-zz),v(x,yy,zz),.02f,.02f),WOOD);}
  r=u(r,ell(p,v(0,-.3f,0),v(.26f,.08f,.2f)),EARTH);for(int i=0;i<5;i++)r=u(r,cap(p,v(-.12f+i*.06f,-.24f,.04f*(i%2)),v(-.1f+i*.05f+.03f*S1,.06f+.12f*h3(i,FR,4),0),.07f,.01f)*.8f,i%2?LAMP:RED);r=u(r,cap(p,v(-.6f,-.1f,.38f),v(.35f,.28f,.36f),.025f,.025f),WOOD);r=u(r,ell(p,v(-.72f,-.15f,.38f),v(.2f,.075f,.02f)),WOOD);return r;}
 case 71:{ /* sea lion on a rock */
  p=ry(p,.4f);r=u(r,ell(p,v(0,-.95f,0),v(1.1f,.25f,.6f))+(fb(mul(p,4))-.5f)*.1f,ASPH2);float b=ell(rz(sub(p,v(.2f,-.42f,0)),-.25f),v(0,0,0),v(.72f,.3f,.29f));b=sm(b,cap(p,v(-.25f,-.25f,0),v(-.5f,.38f,0),.26f,.16f),.15f);b=sm(b,ell(p,v(-.6f,.46f,0),v(.2f,.14f,.14f)),.07f);r=u(r,b*.8f,SEAL);for(int s=-1;s<=1;s+=2){r=u(r,cap(p,v(-.2f,-.45f,.2f*s),v(-.4f,-.75f,.42f*s),.1f,.05f),SEAL);r=u(r,sph(p,v(-.66f,.51f,.11f*s),.03f),DARK);for(int i=0;i<3;i++)r=u(r,cap(p,v(-.76f,.42f,.05f*s),v(-.86f,.36f-.05f*i,.16f*s),.008f,.004f),BONE);}r=u(r,sph(p,v(-.8f,.47f,0),.035f),DARK);r=u(r,cap(p,v(.8f,-.62f,0),v(1.12f,-.6f,.12f),.12f,.04f),SEAL);return r;}
 case 72:for(int j=0;j<3;j++)for(int i=0;i<4-j;i++)r=u(r,cap(rx(ry(p,.5f),-.2f),v(-.75f+i*.42f+j*.21f,-.72f+j*.3f,-.55f),v(-.72f+i*.42f+j*.21f,-.72f+j*.3f,.55f),.17f,.15f),(i+j)%3?WOOD:BARK);for(int i=0;i<3;i++)r=u(r,cap(p,v(-.6f+i*.4f,.05f,.3f),v(.1f+i*.3f,.25f,-.1f),.06f,.03f),BARK);return r;
 case 73:{ /* basket of rushes */
  p=rx(p,-.35f);float R0=sqrtf(p.x*p.x+p.z*p.z),rr=.5f+.14f*sinf((p.y+.8f)*2.3f);float d=mx(R0-rr,mx(p.y-.2f,-(p.y+.8f)));d=mx(d,-mx(R0-rr+.07f,-(p.y+.7f)));float an=atan2f(p.x,p.z);d+=.02f*sinf(an*18+p.y*14)*cosf(p.y*30);r=u(r,d*.7f,RUSH);r=u(r,torx(sub(p,v(0,.2f,0)),.56f,.045f),STRAW);{V q=sub(p,v(0,.2f,0));float t=sqrtf(q.x*q.x+q.y*q.y)-.55f;r=u(r,mx(sqrtf(t*t+q.z*q.z)-.035f,-q.y),STRAW);}for(int i=0;i<6;i++)r=u(r,sph(p,v(-.3f+.12f*i,.06f+.05f*(i%2),.1f*(i%3-1)),.14f),i%2?RED2:WOOLB);return r;}
 case 74:for(int s=-1;s<=1;s+=2)r=u(r,cap(p,v(.9f*s,-1.f,0),v(.85f*s,.7f,0),.05f,.045f),WOOD);r=u(r,cap(p,v(-1.f,.6f,0),v(1.f,.62f,0),.04f,.04f),WOOD);for(int i=0;i<5;i++){float x=-.66f+i*.33f;V q=sub(p,v(x,.12f,.02f));r=u(r,ell(q,v(0,0,0),v(.105f,.36f,.06f)),FISH);r=u(r,tri(q,v(0,-.3f,0),v(-.13f,-.54f,0),v(.13f,-.54f,0),.02f),FISH);r=u(r,sph(q,v(.05f,.24f,.05f),.02f),DARK);r=u(r,cap(q,v(0,.34f,0),v(0,.5f,0),.012f,.012f),BONE);}return r;
 case 75:case 76:case 77:case 78:{int n=m-74;p=rx(p,-.6f);r=u(r,ell(p,v(0,-.4f,0),v(.95f,.12f,.62f)),ASPH2);for(int i=0;i<n;i++){float x=(i-(n-1)*.5f)*.5f,z=(i%2)*.22f-.1f;V q=ry(sub(p,v(n==4&&i==3?0:n==4?(i-1)*.52f:x,-.16f,n==4?(i==3?.3f:-.14f):z)),.5f*i);float d=ell(q,v(0,0,0),v(.15f,.13f,.3f));d+=.008f*sinf(len(v(q.x*1.f,0,q.z+.3f))*60);r=u(r,d,MUSS);}return r;}
 case 79:for(int i=0;i<6;i++){float t=i*1.047f;r=u(r,cap(p,v(sinf(t)*.6f,-.9f,cosf(t)*.45f),v(-sinf(t)*.1f,-.4f,0),.09f,.07f),WOOD);r=u(r,sph(p,v(sinf(t+.5f)*.75f,-.95f,cosf(t+.5f)*.6f),.16f),ASPH2);}for(int i=0;i<9;i++){float t=i*.7f+FR;r=u(r,cap(p,v(sinf(t)*.28f,-.7f,cosf(t)*.2f),v(sinf(t)*.12f+.08f*S1*sinf(i*2.f),-.1f+.75f*h3(i,FR,7),0),.2f,.02f)*.7f,i%3==0?RED:LAMP);}return r;
 case 80:return mBeast(p,GUAN,0); case 81:return mBeast(p,CREAM,1);
 case 82:{p=ry(p,.5f);r=u(r,ell(p,v(.1f,-.45f,0),v(.6f,.33f,.34f)),RUSH);r=u(r,cap(p,v(-.35f,-.3f,0),v(-.45f,.25f,0),.14f,.1f),HAIR);r=u(r,ell(p,v(-.52f,.34f,0),v(.2f,.17f,.16f)),HAIR);r=u(r,ell(p,v(-.78f,.28f,0),v(.17f,.05f,.1f)),YELL);for(int s=-1;s<=1;s+=2){r=u(r,sph(p,v(-.6f,.4f,.13f*s),.03f),WHITE);r=u(r,ell(p,v(.18f,-.38f,.3f*s),v(.42f,.2f,.08f)),GUANL);r=u(r,cap(p,v(.1f,-.72f,.12f*s),v(.1f,-.95f,.12f*s),.035f,.03f),YELL);}r=u(r,cap(p,v(.6f,-.35f,0),v(.9f,-.15f,0),.14f,.03f),HAIR);return r;}
 case 83:{p=ry(p,.3f);V q=sub(p,v(.12f,-.3f,0));float a=atan2f(q.y,q.x),R0=sqrtf(q.x*q.x+q.y*q.y);float sp=.018f*sinf(R0*34-a*1.f);r=u(r,ell(q,v(0,0,0),v(.52f,.52f,.3f))+sp,SHELL);r=u(r,cap(p,v(.55f,-.82f,0),v(-.6f,-.84f,0),.13f,.11f),CREAM);r=u(r,cap(p,v(-.6f,-.8f,0),v(-.78f,-.5f,0),.1f,.08f),CREAM);for(int s=-1;s<=1;s+=2){r=u(r,cap(p,v(-.8f,-.45f,.04f*s),v(-.92f,-.12f,.12f*s),.03f,.02f),CREAM);r=u(r,sph(p,v(-.92f,-.1f,.12f*s),.04f),DARK);}return r;}
 case 84:{p=rx(p,-.4f);float R0=sqrtf(p.x*p.x+p.z*p.z);r=u(r,mx(R0-.55f-.12f*(p.y+.5f),fabsf(p.y+.4f)-.4f),LEATH);r=u(r,torx(sub(p,v(0,.0f,0)),.6f,.05f),STRAW);r=u(r,mx(R0-.56f,fabsf(p.y-.01f)-.03f),WATR);return r;}
 case 85:{p=rx(ry(p,.3f),-.3f);float d=ell(p,v(0,-.55f,0),v(.62f,.45f,.5f));r=u(r,mx(d,p.y+.2f),SACK);r=u(r,torx(sub(p,v(0,-.22f,0)),.42f,.07f),SACK);for(int i=0;i<12;i++){float t=i*2.4f,q=.1f*sqrtf(i);r=u(r,ell(p,v(sinf(t)*q,-.12f+.1f*(1-q*2),cosf(t)*q),v(.13f,.1f,.11f)),i%3?POTA:RED2);}r=u(r,ell(p,v(.66f,-.88f,.3f),v(.13f,.1f,.1f)),POTA);return r;}
 case 86:p=rx(ry(p,.25f),-.7f);r=u(r,box(sub(p,v(0,-.3f,0)),v(.62f,.07f,.46f),.03f),AGUAY);r=u(r,box(sub(p,v(0,-.2f,.01f)),v(.58f,.05f,.43f),.01f),PAPER);r=u(r,box(sub(p,v(0,-.12f,0)),v(.62f,.02f,.46f),.02f),RED);r=u(r,box(sub(p,v(0,-.09f,0)),v(.2f,.02f,.12f),.01f),YELL);return r;
 case 87:{ /* a flat rock from which the sky is looked at: the pool on it holds one star */
  p=rx(p,-.45f);r=u(r,ell(p,v(0,-.55f,0),v(1.0f,.32f,.7f))+(fb(mul(p,4))-.5f)*.12f,ASPH2);r=u(r,ell(p,v(0,-.28f,.05f),v(.55f,.08f,.36f)),INK);for(int i=0;i<4;i++){float t=i*1.5708f;r=u(r,cap(p,v(0,-.17f,.1f),v(cosf(t)*.27f,-.17f,.1f+sinf(t)*.2f),.05f,.004f),GOLD);}r=u(r,sph(p,v(0,-.16f,.1f),.07f),GOLD);return r;}
 case 88:{p=rx(p,-.45f);r=u(r,ell(p,v(0,-.6f,0),v(1.f,.2f,.62f))+(fb(mul(p,5))-.5f)*.1f,SACK);for(int i=0;i<3;i++){float x=-.5f+i*.5f;V q=sub(p,v(x,-.42f,.05f*i-.1f));float R0=len(v(q.x,q.y,0));r=u(r,mx(fabsf(R0-.24f)-.05f,mx(-q.y,fabsf(q.z)-.3f)),WATR);r=u(r,cap(q,v(-.1f,.24f,.2f),v(.2f,.18f,.24f),.05f,.02f),SNOW);}return r;}
 case 89:{p=rx(ry(p,.15f),-.25f);r=u(r,box(sub(p,v(0,-.88f,0)),v(1.5f,.12f,.4f),.05f)+(fb(mul(p,6))-.5f)*.06f,ASPH2);for(int i=-1;i<=1;i++){V q=sub(p,v(i*.95f,.02f+.07f*(i==0),0));r=u(r,box(sub(q,v(0,-.35f,0)),v(.23f+.0f,.42f,.15f),.07f)+(fb(mul(q,8))-.5f)*.03f,MOAI);float d=box(sub(q,v(0,.42f,.03f)),v(.17f,.33f,.13f),.06f);d=sm(d,box(sub(q,v(0,.58f,.17f)),v(.2f,.04f,.05f),.03f),.04f);d=sm(d,cap(q,v(0,.58f,.2f),v(0,.32f,.26f),.04f,.07f),.04f);d=sm(d,box(sub(q,v(0,.16f,.18f)),v(.12f,.05f,.05f),.03f),.03f);d+=(fb(mul(q,8))-.5f)*.03f;r=u(r,d*.85f,MOAI);}return r;}
 case 90:p=rx(p,-.6f);r=u(r,ell(p,v(0,-.45f,0),v(.95f,.08f,.66f)),WOOLB);for(int i=0;i<4;i++)r=u(r,ell(ry(sub(p,v(-.45f+.3f*i,-.3f,.18f*((i%2)*2-1))),i),v(0,0,0),v(.2f,.12f,.13f)),i%2?POTA:RED2);r=u(r,ell(p,v(.1f,-.28f,.05f),v(.36f,.1f,.14f)),FISH);return r;
 case 92:for(int s=-1;s<=1;s+=2)r=u(r,cap(p,v(.62f*s,-1.f,0),v(.62f*s,.75f,0),.05f,.05f),STEEL);r=u(r,box(sub(p,v(0,.35f,.05f)),v(1.02f,.36f,.03f),.03f),WHITE);r=u(r,box(sub(p,v(0,.35f,.08f)),v(.95f,.29f,.02f),.02f),WOOLG);return r;
 case 93:{p=ry(rx(p,-.16f),-.1f);r=u(r,box(sub(p,v(0,.02f,0)),v(1.55f,.42f,.3f),.08f),WHITE);r=u(r,box(sub(p,v(0,-.24f,.02f)),v(1.56f,.13f,.31f),.06f),CLOTHP);r=u(r,box(sub(p,v(0,-.08f,.02f)),v(1.56f,.03f,.31f),.06f),RED2);for(int i=0;i<6;i++){float x=-1.32f+i*.53f;r=u(r,box(sub(p,v(x,.17f,.36f)),v(.17f,.15f,.03f),.02f),GLASS);}for(int i=0;i<2;i++)r=u(r,box(sub(p,v(-.78f+i*1.6f,-.02f,.37f)),v(.1f,.36f,.03f),.01f),CLOTHP);for(int i=0;i<4;i++)r=u(r,cap(p,v(-1.2f+i*.8f,-.52f,.2f),v(-1.2f+i*.8f,-.52f,.34f),.12f,.12f),RUBBER);r=u(r,cap(p,v(-.2f,.5f,0),v(.1f,.78f,0),.025f,.025f),STEEL);r=u(r,cap(p,v(-.3f,.8f,0),v(.4f,.8f,0),.025f,.025f),STEEL);return r;}
 case 94:{p=ry(rx(p,-.42f),-.15f);float t=p.x/1.45f;float d=ell(v(p.x,p.y-.1f*t*t,p.z),v(0,-.2f,0),v(1.5f,.2f,.2f));d=mx(d,p.y+.14f-.1f*t*t);d=mx(d,-ell(p,v(0,-.12f,0),v(.75f,.16f,.13f)));r=u(r,d*.6f,RED2);r=u(r,box(sub(p,v(0,-.16f,0)),v(.12f,.03f,.13f),.02f),WHITE);for(int s=-1;s<=1;s+=2){r=u(r,cap(p,v(0,-.08f,.1f*s),v(.35f,-.1f,.95f*s),.022f,.022f),WHITE);r=u(r,ell(p,v(.42f,-.1f,1.08f*s),v(.1f,.03f,.17f)),YELL);}return r;}
 case 95:{p=ry(rx(p,-.28f),.12f);r=u(r,box(sub(p,v(0,-.82f,.1f)),v(1.5f,.1f,.5f),.02f),ASPH2);r=u(r,box(sub(p,v(0,-.72f,.52f)),v(1.5f,.01f,.05f),.01f),YELL);for(int i=0;i<3;i++)r=u(r,cap(p,v(-1.2f+i*1.2f,-.75f,-.2f),v(-1.2f+i*1.2f,.45f,-.2f),.05f,.05f),STEEL);r=u(r,box(rx(sub(p,v(0,.52f,.02f)),.14f),v(1.42f,.05f,.45f),.03f),CLOTHP);r=u(r,box(sub(p,v(-.5f,-.45f,-.1f)),v(.42f,.04f,.14f),.02f),WOOD);r=u(r,box(sub(p,v(.75f,-.05f,-.16f)),v(.3f,.3f,.03f),.02f),WHITE);return r;}
 case 96:{p=ry(rx(p,-.3f),-.3f);float t=p.x/1.35f;float top=.0f+.28f*t*t;float d=ell(v(p.x,p.y-.22f*t*t,p.z),v(0,-.05f,0),v(1.4f,.55f,.5f));d=mx(d,p.y-top);d=mx(d,-ell(v(p.x,p.y-.22f*t*t,p.z),v(0,.05f,0),v(1.25f,.45f,.42f)));r=u(r,d*.6f,p.y>top-.13f?RED2:p.y>top-.34f?YELL:CLOTHP);r=u(r,box(sub(p,v(.35f,.12f,0)),v(.28f,.3f,.25f),.03f),WHITE);r=u(r,box(sub(p,v(.35f,.2f,.27f)),v(.2f,.1f,.02f),.01f),GLASS);r=u(r,cap(p,v(-.3f,-.1f,0),v(-.3f,.95f,0),.03f,.025f),WOOD);r=u(r,ell(p,v(-.75f,.12f,.05f),v(.28f,.13f,.25f))+.02f*sinf(p.x*50)*sinf(p.z*50),TEAL);return r;}
 case 97:{p=ry(rx(p,-.12f),-.22f);r=u(r,box(sub(p,v(0,0,0)),v(1.2f,1.05f,.42f),.02f),fabsf(p.x)<.24f?RED2:CREAM);for(int j=0;j<4;j++){float y=-.72f+j*.5f;for(int i=0;i<4;i++){float x=i<2?-.98f+i*.42f:.56f+(i-2)*.42f;r=u(r,box(sub(p,v(x,y,.44f)),v(.13f,.13f,.02f),.01f),GLASS);r=u(r,box(sub(p,v(x,y-.17f,.47f)),v(.16f,.02f,.04f),.01f),WHITE);}r=u(r,box(sub(p,v(0,y-.1f,.44f)),v(.18f,.17f,.02f),.01f),DARK);r=u(r,box(sub(p,v(0,y-.2f,.5f)),v(.2f,.03f,.06f),.01f),STEEL);}r=u(r,box(sub(p,v(0,1.09f,0)),v(1.26f,.04f,.48f),.02f),ASPH2);{V q=sub(p,v(-.77f,-.9f,.5f));r=u(r,cap(q,v(-.3f,0,0),v(.3f,.0f,0),.012f,.012f),WHITE);for(int i=0;i<4;i++)r=u(r,box(sub(q,v(-.24f+i*.16f,-.07f,0)),v(.055f,.06f,.005f),.005f),i%2?RED:i?YELL:CLOTHP);}return r;}
 case 98:{p=rx(p,-.2f);r=u(r,(ell(p,v(0,-.95f,0),v(1.25f,.85f,.7f))+(fb(mul(p,4))-.5f)*.3f)*.6f,EARTH);for(int i=0;i<9;i++){float t=i*2.1f,q=.35f+.09f*i;V k=sub(p,v(sinf(t)*q,-.25f-.42f*q,.35f+.3f*cosf(t)));k=rz(ry(k,t),t);r=u(r,box(k,v(.15f,.07f,.08f),.02f),i%3?RED2:ASPH2);}r=u(r,torx(rx(sub(p,v(-.62f,-.62f,.55f)),1.1f),.2f,.08f),RUBBER);r=u(r,cap(p,v(.3f,-.4f,.2f),v(.62f,.35f,.1f),.03f,.03f),STEEL);return r;}
 case 99:p=rx(p,-.6f);r=u(r,box(sub(p,v(0,-.45f,0)),v(1.2f,.1f,.62f),.04f)+(fb(mul(p,7))-.5f)*.05f,EARTH);for(int j=0;j<3;j++)for(int i=0;i<6;i++){V q=sub(p,v(-1.f+i*.4f,-.28f,-.42f+j*.42f));if(j==1){r=u(r,cap(q,v(0,0,0),v(0,.3f,0),.03f,.02f),WOOLG);r=u(r,sph(q,v(.06f,.16f,.06f),.06f),RED);r=u(r,sph(q,v(-.05f,.28f,.03f),.09f),WOOLG);}else r=u(r,ell(q,v(0,.02f,0),v(.14f,.11f,.14f))+.02f*sinf(q.x*60)*sinf(q.z*60),WOOLG);}return r;
 case 100:{p.y+=.1f;float d=9;for(int i=0;i<9;i++){float t=i*.7f;d=sm(d,ell(p,v(sinf(t)*.5f,-.35f+.4f*h3(i,1,2),cosf(t)*.35f),v(.34f,.32f,.3f)),.1f);}d+=(fb(mul(p,11))-.5f)*.22f;r=u(r,d*.6f,WOOLG);for(int i=0;i<26;i++){float t=i*2.4f;r=u(r,sph(p,v(sinf(t)*(.25f+.5f*h3(i,5,1)),-.5f+.85f*h3(i,7,3),.35f+.22f*h3(i,2,8)),.05f),i%4?YELL:LAMP);}return r;}
 case 101:{p=ry(rx(p,-.42f),-.3f);r=u(r,box(rx(sub(p,v(0,.12f,-.12f)),.22f),v(.95f,.045f,.34f),.02f),WOOD);r=u(r,box(sub(p,v(0,-.32f,.55f)),v(.95f,.04f,.17f),.02f),WOOD);for(int s=-1;s<=1;s+=2){r=u(r,box(sub(p,v(.82f*s,-.3f,-.1f)),v(.04f,.42f,.3f),.02f),RED2);r=u(r,box(sub(p,v(.82f*s,-.55f,.45f)),v(.04f,.22f,.12f),.02f),RED2);r=u(r,box(sub(p,v(.82f*s,-.72f,.15f)),v(.05f,.04f,.5f),.02f),RED2);}r=u(r,box(rx(sub(p,v(-.35f,.2f,-.08f)),.22f),v(.2f,.012f,.15f),.006f),PAPER2);r=u(r,mx(len(v(p.x-.55f,0,p.z+.3f))-.07f,fabsf(p.y-.22f)-.06f),INKB);return r;}
 case 102:p=rx(p,-.12f);r=u(r,box(sub(p,v(0,.25f,0)),v(1.25f,.72f,.04f),.02f),WOOD);r=u(r,box(sub(p,v(0,.25f,.04f)),v(1.15f,.62f,.02f),.01f),SLATE);r=u(r,box(sub(p,v(0,-.5f,.1f)),v(1.15f,.03f,.08f),.01f),WOOD);for(int s=-1;s<=1;s+=2)r=u(r,cap(p,v(.95f*s,-.4f,0),v(1.05f*s,-1.f,.12f),.05f,.045f),WOOD);r=u(r,cap(p,v(.2f,-.44f,.12f),v(.38f,-.44f,.12f),.025f,.025f),CHK);r=u(r,box(sub(p,v(-.5f,-.42f,.12f)),v(.13f,.045f,.05f),.02f),RED2);return r;
 case 103:{p=rx(p,-.3f);for(int i=0;i<7;i++){V q=ry(sub(p,v(.08f*sinf(i*2.f),-.85f+.2f*i,.05f*cosf(i*3.f))),.5f*sinf(i*1.7f));if(i==6)q=rz(q,.1f);r=u(r,box(q,v(.52f-.03f*(i%3),.085f,.38f),.01f),PAPER2);r=u(r,box(sub(q,v(0,.085f,0)),v(.55f-.03f*(i%3),.012f,.4f),.01f),i%3==0?CLOTHB:i%3==1?RED2:WOOLG);r=u(r,box(sub(q,v(0,-.085f,0)),v(.55f-.03f*(i%3),.012f,.4f),.01f),i%3==0?CLOTHB:i%3==1?RED2:WOOLG);}return r;}
 case 104:{p=ry(rx(p,-.35f),.2f);r=u(r,box(sub(p,v(0,-.2f,0)),v(1.05f,.06f,.5f),.02f),WOOD);r=u(r,box(sub(p,v(0,-.6f,-.1f)),v(.95f,.38f,.35f),.02f),EARTH);for(int s=-1;s<=1;s+=2)r=u(r,box(sub(p,v(.55f*s,-.55f,.26f)),v(.3f,.22f,.02f),.01f),WOOD);V h=sub(p,v(.6f,.22f,0));r=u(r,sph(h,v(0,0,0),.24f),GUANL);r=u(r,torx(rx(h,1.3f),.28f,.02f),BRONZE);r=u(r,cap(p,v(.6f,-.14f,0),v(.6f,-.05f,0),.14f,.03f),BRONZE);r=u(r,box(ry(sub(p,v(-.45f,-.08f,.05f)),.2f),v(.24f,.05f,.18f),.01f),CLOTHB);r=u(r,box(sub(p,v(.0f,-.12f,.3f)),v(.5f,.015f,.035f),.005f),RULW);return r;}
 case 105:{p=rx(p,-.15f);r=u(r,box(sub(p,v(0,.55f,0)),v(1.1f,.1f,.05f),.02f),WOOD);for(int i=0;i<4;i++){float x=-.8f+i*.53f;r=u(r,cap(p,v(x,.52f,.05f),v(x,.56f,.2f),.03f,.04f),BRONZE);if(i<3){float d=cap(v(p.x,p.y,p.z*1.6f),v(x,.35f,.2f),v(x+.02f,-.45f,.24f),.13f,.27f);d+=.02f*sinf(p.x*30);r=u(r,mx(d,-(p.y+.55f))*.7f,i==0?PONCH:i==1?GUANL:CLOTHB);}}for(int s=-1;s<=1;s+=2)r=u(r,cap(p,v(1.0f*s,.55f,0),v(1.0f*s,-1.f,0),.06f,.06f),WOOD);return r;}
 case 106:{r=u(r,cap(p,v(-.55f,-1.f,0),v(-.55f,1.f,0),.08f,.07f),WOOD);r=u(r,cap(p,v(.55f,-1.f,0),v(.55f,1.f,0),.08f,.07f),WOOD);r=u(r,cap(p,v(-.75f,.92f,0),v(.75f,.92f,0),.08f,.08f),WOOD);r=u(r,cap(p,v(0,.9f,0),v(0,.55f,.03f),.02f,.02f),STRAW);r=u(r,torx(rx(sub(p,v(0,.48f,.03f)),1.57f),.07f,.018f),BRONZE);return r;}
 case 107:{p=rx(p,-.35f);float R0=sqrtf(p.x*p.x+p.z*p.z);r=u(r,mx(R0-.36f,fabsf(p.y+.35f)-.4f),DARK);r=u(r,mx(R0-.42f,fabsf(p.y-.08f)-.035f),STEEL);r=u(r,cap(p,v(.05f,.1f,-.1f),v(.05f,1.2f,-.1f),.1f,.1f),DARK);for(int i=0;i<3;i++)r=u(r,cap(p,v(sinf(i*2.1f+.5f)*.3f,-.7f,cosf(i*2.1f+.5f)*.3f),v(sinf(i*2.1f+.5f)*.4f,-1.f,cosf(i*2.1f+.5f)*.4f),.05f,.04f),STEEL);r=u(r,box(sub(p,v(0,-.35f,.35f)),v(.15f,.12f,.03f),.02f),LAMP);return r;}
 case 108:case 109:case 110:{int o=MODEL-108;r=u(r,box(p,v(.82f,1.12f,.08f),.03f),WOOD);r=u(r,box(sub(p,v(0,-.55f,.08f)),v(.62f,.38f,.03f),.02f),WOOLG);r=u(r,box(sub(p,v(0,.42f,.08f)),v(.64f,.5f,.03f),.02f),SLATE);for(int s=-1;s<=1;s+=2)r=u(r,box(sub(p,v(.93f*s,.0f,.0f)),v(.08f,1.2f,.13f),.02f),EARTH);r=u(r,box(sub(p,v(0,1.2f,0)),v(1.0f,.08f,.14f),.02f),EARTH);V q=sub(p,v(0,.42f,.14f));
  if(o==0){for(int k=0;k<3;k++)r=u(r,cap(q,v(-.4f,.26f-k*.22f,0),v(.12f+.12f*(k%2),.26f-k*.22f,0),.03f,.03f),CHK);r=u(r,cap(q,v(.28f,-.2f,0),v(.5f,-.2f,0),.03f,.03f),YELL);}
  if(o==1){r=u(r,box(q,v(.2f,.17f,.06f),.04f),BRONZE);r=u(r,torx(rx(sub(q,v(0,.18f,0)),1.57f),.13f,.035f),STEEL);r=u(r,sph(q,v(0,.02f,.07f),.045f),DARK);}
  if(o==2)for(int k=0;k<2;k++)r=u(r,box(sub(q,v(-.24f+k*.48f,0,0)),v(.16f,.16f,.02f),.02f),k?YELL:CHK);return r;}
 case 111:{p=rx(p,-.62f);r=u(r,box(sub(p,v(0,.1f,0)),v(1.25f,.05f,.55f),.03f),WOOD);r=u(r,box(sub(p,v(0,.16f,0)),v(.9f,.012f,.4f),.02f),GUANL);for(int s=-1;s<=1;s+=2)for(int k=-1;k<=1;k+=2)r=u(r,cap(p,v(1.1f*s,.05f,.42f*k),v(1.1f*s,-.38f,.42f*k),.06f,.05f),WOOD);for(int i=0;i<6;i++){V c=v(-.75f+.75f*(i%3),.24f,i<3?-.26f:.26f);float R0=sqrtf((p.x-c.x)*(p.x-c.x)+(p.z-c.z)*(p.z-c.z));r=u(r,mx(R0-.1f,fabsf(p.y-c.y)-.09f),i==4?CLOTHB:CREAM);}r=u(r,ell(p,v(.1f,.24f,0),v(.22f,.12f,.13f)),STRAW);return r;}
 case 112:{p=ry(rx(p,-.3f),.35f);r=u(r,box(sub(p,v(0,-.2f,.08f)),v(.42f,.045f,.4f),.02f),RUSH);for(int i=0;i<3;i++)r=u(r,box(sub(p,v(0,.2f+.3f*i,-.34f)),v(.36f,.06f,.025f),.02f),WOOD);for(int s=-1;s<=1;s+=2){r=u(r,cap(p,v(.38f*s,.95f,-.34f),v(.38f*s,-.95f,-.3f),.05f,.045f),WOOD);r=u(r,cap(p,v(.38f*s,-.2f,.42f),v(.38f*s,-.95f,.44f),.05f,.045f),WOOD);}return r;}
 case 113:{p=ry(rx(p,-.3f),.3f);float d=sm(box(sub(p,v(-.25f,-.25f,0)),v(.5f,.5f,.4f),.14f),box(sub(p,v(.45f,-.55f,.1f)),v(.36f,.25f,.35f),.12f),.25f);d=sm(d,mx(box(sub(p,v(.05f,-.85f,.05f)),v(.95f,.12f,.55f),.05f),0)-.0f,.2f)+fold(p,8,.05f);r=u(r,d*.55f,SHEET);return r;}
 case 114:{p=ry(rx(p,-.25f),.25f);float s1=.5f;r=u(r,box(sub(p,v(0,-.62f,0)),v(.5f,.05f,.4f),.03f),WOOD);for(int s=-1;s<=1;s+=2)r=u(r,cap(p,v(.38f*s,-.62f,.2f),v(.46f*s,-1.1f,.26f),.05f,.045f),WOOD);for(int s=-1;s<=1;s+=2){r=u(r,box(sub(p,v(.52f*s,.0f,0)),v(.13f,.46f,.3f),.05f),RED2);for(int k=0;k<5;k++)r=u(r,sph(p,v(.68f*s,-.3f+.15f*k,.14f),.04f),CREAM);r=u(r,box(sub(p,v(.52f*s,.0f,.32f)),v(.1f,.36f,.015f),.01f),BRONZE);}r=u(r,(box(p,v(.4f,.4f,.24f),.02f)+.05f*sinf(p.x*42))*.6f,DARK);(void)s1;return r;}
 case 115:{p=ry(rx(p,-.35f),.4f);for(int s=-1;s<=1;s+=2){V q=sub(p,v(.28f*s,0,.1f*s));r=u(r,cap(q,v(0,.6f,0),v(0,-.45f,0),.2f,.17f),DARK);r=u(r,ell(q,v(0,-.55f,.18f),v(.18f,.16f,.36f)),DARK);r=u(r,box(sub(q,v(0,-.72f,.14f)),v(.17f,.04f,.36f),.03f),EARTH);r=u(r,torx(sub(q,v(0,.62f,0)),.18f,.04f),CREAM);}return r;}
 case 116:{p=rz(rx(p,-.1f),-.12f);r=u(r,cap(p,v(0,1.2f,0),v(0,-.5f,0),.05f,.05f),STRAW);r=u(r,ell(p,v(0,-.85f,0),v(.2f,.45f,.05f)),BLUER);{V q=sub(p,v(.4f,-.6f,.05f));r=u(r,(ell(q,v(0,0,0),v(.42f,.45f,.25f))+.04f*sinf(q.x*24)*sinf(q.y*24))*.6f,RUSH);r=u(r,sph(q,v(-.1f,.3f,.24f),.08f),RED2);r=u(r,sph(q,v(.2f,.1f,.26f),.08f),RED2);}return r;}
 case 117:{p=rz(rx(p,-.1f),.14f);r=u(r,cap(p,v(0,1.25f,0),v(0,-.95f,0),.05f,.055f),WOOD);{V q=rx(sub(p,v(0,-.98f,.18f)),.6f);r=u(r,box(q,v(.24f,.035f,.24f),.02f),STEEL);}r=u(r,ell(p,v(.42f,-.85f,.05f),v(.34f,.28f,.28f)),SACK);r=u(r,torx(sub(p,v(.42f,-.62f,.05f)),.14f,.04f),STRAW);return r;}
 case 118:case 119:{int o=MODEL-118;r=u(r,box(p,v(.72f,.92f,.06f),.05f),BRONZE);{float k=box(p,v(.56f,.76f,.3f),.01f);r.d=mx(r.d,-k);}r=u(r,box(sub(p,v(0,0,-.03f)),v(.58f,.78f,.02f),.005f),PHOTO);if(o){r=u(r,ell(p,v(0,-.62f,0),v(.44f,.36f,.05f)),CLOTHB);r=u(r,ell(p,v(0,.03f,.02f),v(.26f,.35f,.06f)),SKIN);r=u(r,ell(p,v(0,.3f,.04f),v(.46f,.07f,.07f)),HATB);r=u(r,ell(p,v(0,.44f,.03f),v(.27f,.16f,.07f)),HATB);for(int s=-1;s<=1;s+=2)r=u(r,sph(p,v(.1f*s,.08f,.08f),.035f),DARK);r=u(r,cap(p,v(-.11f,-.08f,.08f),v(.11f,-.08f,.08f),.035f,.035f),HAIR);r=u(r,cap(p,v(-.06f,-.17f,.075f),v(.06f,-.17f,.075f),.02f,.02f),RED);}return r;}
 case 120:{r=u(r,box(p,v(1.0f,.85f,.06f),.03f),WOOD);{float k=box(p,v(.86f,.7f,.3f),.01f);r.d=mx(r.d,-k);}r=u(r,box(sub(p,v(0,0,-.03f)),v(.88f,.72f,.01f),.005f),GLASS2);r=u(r,box(p,v(.035f,.72f,.04f),.01f),WOOD);r=u(r,box(p,v(.88f,.03f,.04f),.01f),WOOD);for(int s=-1;s<=1;s+=2)r=u(r,(box(sub(p,v(.68f*s,.02f,.1f)),v(.2f,.76f,.03f),.02f)+.03f*sinf(p.x*30))*.6f,GUANL);r=u(r,box(sub(p,v(0,-.95f,.08f)),v(1.08f,.05f,.14f),.02f),WOOD);return r;}
 case 122:case 124:{p=ry(rx(p,-.12f),MODEL==122?.18f:0);r=u(r,box(p,v(.8f,1.05f,.35f),.03f),WOOD);r=u(r,box(sub(p,v(0,1.13f,.02f)),v(.92f,.08f,.44f),.03f),BARK);r=u(r,box(sub(p,v(0,-1.1f,.02f)),v(.88f,.09f,.42f),.03f),BARK);for(int s=-1;s<=1;s+=2){r=u(r,box(sub(p,v(.39f*s,.02f,.37f)),v(.35f,.92f,.03f),.02f),RULW);r=u(r,box(sub(p,v(.39f*s,.42f,.41f)),v(.23f,.36f,.02f),.02f),WOOD);r=u(r,box(sub(p,v(.39f*s,-.46f,.41f)),v(.23f,.34f,.02f),.02f),WOOD);r=u(r,sph(p,v(.09f*s,.0f,.45f),.06f),BRONZE);}if(MODEL==124){r=u(r,box(sub(p,v(0,-.12f,.5f)),v(.15f,.13f,.05f),.03f),GOLD);r=u(r,torx(v(p.x,p.z-.5f,p.y-.05f),.12f,.03f),STEEL);}return r;}
 case 123:{p=rz(rx(p,-.9f),.25f);r=u(r,box(p,v(.8f,.6f,.02f),.02f),CREAM);r=u(r,box(sub(p,v(0,.0f,.02f)),v(.68f,.48f,.02f),.005f),PHOTO);for(int i=-1;i<=1;i++){r=u(r,ell(p,v(.36f*i,-.2f,.05f),v(.15f,.22f,.03f)),i?CLOTHB:RED2);r=u(r,ell(p,v(.36f*i,.1f,.06f),v(.1f,.12f,.03f)),SKIN);}return r;}
 case 121:{p=ry(rx(p,-.2f),.2f);r=u(r,box(p,v(.85f,.5f,.28f),.08f),WOOD);r=u(r,mx(len(v(p.x+.35f,p.y,0))-.32f,fabsf(p.z-.33f)-.03f),STRAW);r=u(r,box(sub(p,v(.42f,.16f,.34f)),v(.3f,.12f,.02f),.02f),LAMP);for(int s=-1;s<=1;s+=2)r=u(r,mx(len(v(p.x-.42f-.17f*s,p.y+.2f,0))-.09f,fabsf(p.z-.38f)-.05f),BRONZE);return r;}
 case 140:{p=ry(rx(p,-.12f),.25f);for(int s=-1;s<=1;s+=2)r=u(r,cap(p,v(.78f*s,1.15f,0),v(.82f*s,-1.15f,0),.07f,.08f),BARK);for(int s=-1;s<=1;s+=2)r=u(r,cap(p,v(-.95f,.95f*s,.02f),v(.95f,.95f*s,.02f),.065f,.065f),WOOD);
  {float d=box(sub(p,v(0,-.33f,.05f)),v(.56f,.56f,.025f),.01f)+.008f*sinf(p.x*60);int k=(int)floorf((p.y+.9f)*7.f);float zz=fabsf(fmodf(p.x*3.f+10.f,1.f)-.5f);int c=(k%4==1&&zz>.25f)||(k%4==2&&zz<.25f);r=u(r,d,k%4==0?RED2:c?CREAM:DARK);}
  for(int i=0;i<15;i++){float x=-.54f+i*.077f;r=u(r,cap(p,v(x,.2f,.05f),v(x,.92f,.03f),.014f,.014f),CREAM);}r=u(r,cap(p,v(-.75f,.34f,.1f),v(.75f,.34f,.1f),.035f,.035f),STRAW);r=u(r,ell(p,v(.95f,-.95f,.35f),v(.24f,.2f,.22f)),RED2);r=u(r,ell(p,v(.62f,-1.02f,.5f),v(.19f,.16f,.18f)),CREAM);return r;}
 case 141:{p=ry(rx(p,-.15f),-1.05f);{float b=sm(ell(p,v(0,.05f,-.1f),v(.42f,.42f,.85f)),ell(p,v(0,.12f,-.6f),v(.36f,.36f,.36f)),.2f);float sp=fb(mul(add(p,v(3,1,2)),2.6f));r=u(r,b*.8f,sp>.54f?CREAM:HIDE);}for(int s=-1;s<=1;s+=2)for(int k=-1;k<=1;k+=2){V a=v(.22f*s,-.15f,.5f*k-.1f);r=u(r,cap(p,a,v(.22f*s,-.88f,.5f*k-.08f),.12f,.075f),k>0?CREAM:HIDE);r=u(r,ell(p,v(.22f*s,-.95f,.5f*k-.05f),v(.1f,.08f,.12f)),DARK);}
  {V h=v(0,.42f,.98f);r=u(r,cap(p,v(0,.2f,.55f),h,.25f,.19f),HIDE);r=u(r,ell(p,add(h,v(0,-.06f,.14f)),v(.2f,.22f,.3f)),HIDE);r=u(r,ell(p,add(h,v(0,-.02f,.24f)),v(.08f,.2f,.2f)),CREAM);r=u(r,ell(p,add(h,v(0,-.17f,.38f)),v(.16f,.11f,.12f)),PINKN);for(int s=-1;s<=1;s+=2){r=u(r,ell(p,add(h,v(.29f*s,.06f,-.02f)),v(.15f,.07f,.05f)),HIDE);r=u(r,cap(p,add(h,v(.13f*s,.15f,0)),add(h,v(.24f*s,.33f,.03f)),.045f,.018f),BONE);r=u(r,sph(p,add(h,v(.17f*s,.03f,.27f)),.045f),DARK);}}r=u(r,cap(p,v(0,.3f,-.9f),v(.05f,-.35f,-1.02f),.04f,.03f),HIDE);r=u(r,ell(p,v(.05f,-.45f,-1.03f),v(.07f,.14f,.07f)),DARK);r=u(r,ell(p,v(0,-.36f,-.42f),v(.18f,.13f,.2f)),PINKN);return r;}
 case 142:{for(int i=0;i<34;i++){float a=h3(i,1,1)*6.28f,q=h3(i,2,2);V b=v(cosf(a)*.42f*q,-.9f,sinf(a)*.3f*q),t=v(cosf(a)*(.35f+.5f*q),.35f+.5f*h3(i,3,3)-.35f*q,sinf(a)*(.3f+.4f*q));r=u(r,cap(p,b,t,.055f,.015f)*.8f,i%4==0?STRAW:LEAFG);if(i%5==0)r=u(r,ell(p,t,v(.05f,.11f,.05f)),STRAW);}return r;}
 case 143:{p=rx(p,-.3f);float b=ell(p,v(0,-1.0f,0),v(.95f,.62f,.62f))+(fb(mul(p,5))-.5f)*.12f;r=u(r,b*.7f,EARTH);for(int i=0;i<9;i++){float a=i*.7f;V t=v(cosf(a)*.42f,.0f+.3f*h3(i,4,4),sinf(a)*.3f);r=u(r,cap(p,v(0,-.5f,0),t,.045f,.03f),LEAFG);r=u(r,ell(p,t,v(.17f,.11f,.13f)),LEAFG);}r=u(r,ell(p,v(.0f,.32f,.02f),v(.08f,.06f,.08f)),CREAM);return r;}
 case 144:{p=rx(p,-.3f);float b=ell(p,v(0,-1.0f,0),v(.95f,.5f,.62f))+(fb(mul(p,5))-.5f)*.12f;b=mx(b,-ell(p,v(0,-.52f,.1f),v(.42f,.3f,.35f)));r=u(r,b*.7f,EARTH);return r;}
 case 145:{p=rx(p,-.14f);r=u(r,box(sub(p,v(0,-.62f,.05f)),v(1.15f,.42f,.4f),.03f),RULW);for(int i=0;i<9;i++)r=u(r,box(sub(p,v(-1.04f+.26f*i,-.62f,.46f)),v(.012f,.4f,.01f),.004f),WOOD);r=u(r,box(sub(p,v(0,-.17f,.12f)),v(1.25f,.05f,.5f),.03f),WOOD);for(int s=-1;s<=1;s+=2)r=u(r,cap(p,v(1.1f*s,-.2f,-.3f),v(1.1f*s,1.0f,-.3f),.06f,.06f),BARK);r=u(r,box(sub(p,v(0,.42f,-.42f)),v(1.1f,.62f,.04f),.02f),BARK);r=u(r,box(sub(p,v(0,.32f,-.3f)),v(1.05f,.03f,.13f),.01f),WOOD);{V q=rx(sub(p,v(0,1.08f,.12f)),.42f);int k=(int)floorf((p.x+3)*3.4f);r=u(r,box(q,v(1.32f,.035f,.58f),.02f),k%2?TEAL:CREAM);}
  for(int i=0;i<5;i++)r=u(r,ell(p,v(-.82f+.36f*i,-.03f,.2f),v(.16f,.1f,.12f)),STRAW);for(int i=0;i<6;i++){float x=-.85f+.34f*i;r=u(r,mx(len(v(p.x-x,p.z+.28f,0))-.085f,fabsf(p.y-.47f)-.13f),i%3==0?RED2:i%3==1?CREAM:WOOLG);}return r;}
 case 146:{p=rx(p,-.1f);float b=ell(p,v(0,-.45f,-.1f),v(1.35f,1.35f,.7f))+(fb(mul(p,2.4f))-.5f)*.3f;b=mx(b,-(p.y+1.0f));b=mx(b,-(ell(p,v(.0f,-.55f,.55f),v(.55f,.75f,.75f))+.05f*sinf(p.y*9)));r=u(r,b*.6f,BARDA);r=u(r,ell(p,v(0,-.5f,-.05f),v(.7f,.85f,.12f)),DARK);for(int s=-1;s<=1;s+=2)r=u(r,mx(ell(p,v(.92f*s,-.1f+.25f*s,.35f),v(.11f,.14f,.3f)),0),DARK);return r;}
 case 147:{float y=p.y;float w=.34f+.16f*sinf(y*3.4f+.6f)+.1f*sinf(y*8);if(y>.55f)w+=.22f;float d=mx(sqrtf(p.x*p.x+p.z*p.z)-w+(fb(mul(p,3))-.5f)*.14f,fabsf(y)-1.05f);r=u(r,d*.5f,BARDA);return r;}
 case 148:{p=ry(rx(p,-.15f),.3f);float b=ell(p,v(0,-.35f,0),v(.85f,.95f,.5f))+(fb(mul(p,2.6f))-.5f)*.24f;b=mx(b,-(p.y+1.0f));b=mx(b,-(sph(p,v(.12f,.05f,0),.34f)));b=mx(b,-ell(p,v(.12f,.05f,0),v(.27f,.25f,2)));b=mx(b,-sph(p,v(-.42f,-.45f,.45f),.17f));r=u(r,b*.55f,BARDA);return r;}
 case 149:{p=rx(p,-.3f);for(int i=0;i<5;i++){float a=i*1.4f;r=u(r,(ell(p,v(cosf(a)*.5f,-.62f,sinf(a)*.3f),v(.36f,.28f,.3f))+(fb(mul(p,4))-.5f)*.1f)*.7f,BARDA);}return r;}
 case 150:case 151:{p=rx(p,-.1f);float b=box(p,v(.82f,1.1f,.26f),.12f)+(fb(mul(p,3))-.5f)*.12f;for(int i=0;i<(MODEL==150?5:3);i++){float x=-.4f+.4f*(i%3),y=.45f-.62f*(i/3)-(i==3?.0f:0)+.05f*(i%2);b=mx(b,-ell(p,v(x+(i>2?.2f:0),y,.2f),v(.13f,.19f,.4f)));}r=u(r,b*.6f,BARDA);if(MODEL==151){r=u(r,box(sub(p,v(0,-.42f,.3f)),v(.17f,.15f,.06f),.03f),GOLD);r=u(r,torx(v(p.x,p.z-.3f,p.y+.25f),.13f,.03f),STEEL);}r=u(r,box(sub(p,v(0,0,-.12f)),v(.7f,.95f,.03f),.02f),DARK);return r;}
 case 152:{V q=rz(rx(p,-.12f),-.22f);q.y+=.25f;float b=mn(ell(q,v(0,-.5f,0),v(.5f,.44f,.14f)),ell(q,v(0,.05f,0),v(.39f,.33f,.14f)));r=u(r,b*.8f,STRAW);r=u(r,mx(len(v(q.x,q.y+.12f,0))-.16f,fabsf(q.z-.13f)-.02f),DARK);r=u(r,torx(v(q.x,q.z-.14f,q.y+.12f),.18f,.02f),RED2);r=u(r,box(sub(q,v(0,.75f,.03f)),v(.07f,.5f,.05f),.02f),BARK);r=u(r,box(sub(q,v(0,1.32f,.02f)),v(.12f,.14f,.045f),.02f),WOOD);for(int i=0;i<4;i++)r=u(r,cap(q,v(-.05f+.034f*i,-.6f,.17f),v(-.04f+.027f*i,1.3f,.1f),.009f,.009f),CREAM);return r;}
 case 153:{p=rx(p,-.2f);{V q=sub(p,v(-.4f,-.35f,0));r=u(r,ell(q,v(0,0,0),v(.44f,.4f,.4f)),DARK);r=u(r,cap(q,v(.3f,.0f,.1f),v(.66f,.24f,.16f),.08f,.05f),DARK);r=u(r,torx(v(q.x,q.z,q.y-.38f),.34f,.03f),STEEL);r=u(r,ell(q,v(0,.38f,0),v(.2f,.09f,.2f)),STEEL);}{V q=sub(p,v(.55f,-.55f,.3f));r=u(r,ell(q,v(0,0,0),v(.22f,.24f,.22f)),HIDE);r=u(r,mx(ell(q,v(0,.2f,0),v(.17f,.08f,.17f)),0),LEAFG);r=u(r,cap(q,v(.03f,.1f,.02f),v(.22f,.6f,.05f),.025f,.022f),STEEL);}return r;}
 default:{ /* 91 dolphin back in the water */p=ry(p,.2f);float b=ell(rz(sub(p,v(0,-.55f,0)),.05f),v(0,0,0),v(.8f,.36f,.26f));b=mx(b,-(p.y+.52f));r=u(r,b,STEEL);r=u(r,tri(p,v(-.1f,-.25f,0),v(.35f,-.25f,0),v(.32f,.2f,0),.04f),STEEL);r=u(r,torx(sub(p,v(0,-.52f,0)),.86f,.04f),SNOW);return r;}
 }}
static float YAW=0;static R map(V p){if(YAW!=0)p=ry(p,YAW);if(MODEL>=50)return mKa(p);if(MODEL>=30)return mObj(p);switch(MODEL){case 19:return mInk(p);case 20:return mDew(p);case 21:return mRul(p);case 22:return mGom(p);case 23:return mSab(p);case 24:return mLam(p);case 25:return mPol(p);case 26:return mShe(p);case 27:return mWar(p);case 28:return mTuk(p);case 29:return mRel(p);case 18:return mRun(p);case 12:return mMal(p);case 13:return mMot(p);case 14:return mTor(p);case 15:return mBus(p);case 16:return mWin(p);case 1:return mNuk(p);case 2:return mUl(p);case 3:return mChi(p);case 4:return mWem(p);case 5:return mKam(p);case 6:return mThi(p);case 8:return mEsp(p);case 9:return mNie(p);case 10:return mTim(p);case 11:return mPan(p);default:return mOat(p);}}
static V nor(V p){const float e=.004f;float d=map(p).d;return nrm(v(map(v(p.x+e,p.y,p.z)).d-d,map(v(p.x,p.y+e,p.z)).d-d,map(v(p.x,p.y,p.z+e)).d-d));}
#define HX(h) v(powf(((h>>16)&255)/255.f,2.2f),powf(((h>>8)&255)/255.f,2.2f),powf((h&255)/255.f,2.2f))
int main(int c,char**a){if(getenv("FOEYAW"))YAW=atof(getenv("FOEYAW"));MODEL=atoi(a[1]);FR=atoi(a[2]);if(FR>=20){WK=FR-20;FR=0;}PH=FR>=10;if(PH)FR-=10;int W=atoi(a[3]),H=atoi(a[4]);float cx=atof(a[6]),cy=atof(a[7]),sc=atof(a[8]); /* centre and units per pixel */
 S1=FR==0?0:FR==1?1:-1;S2=FR==0?.4f:FR==1?-1:1;
 unsigned char*o=calloc(W*H,4);V L=nrm(v(-.55f,.75f,.62f)),L2=nrm(v(.8f,.25f,-.5f)),L3=nrm(v(.2f,-.8f,.4f));
 INNERK=0;if(MODEL==2){INNER=v(0,-.15f,.1f);INNERK=.8f;}if(MODEL==4){INNER=v(-.25f,.05f,.1f);INNERK=.0f;}if(MODEL==6){INNER=v(-1.13f,-.06f,-.1f);INNERK=.55f;}if(MODEL==7){INNER=v(0,.35f,.1f);INNERK=PH?1.2f:.6f;}if(MODEL==9){INNER=v(-1.05f,.55f,.7f);INNERK=.8f;}
 #pragma omp parallel for schedule(dynamic,4)
 for(int j=0;j<H;j++)for(int i=0;i<W;i++){V ro=v(cx+(i+.5f-W*.5f)*sc,cy-(j+.5f-H*.5f)*sc,4),rd=v(0,-.1f,-1);rd=nrm(rd);ro.y+=.4f;float t=0;R r;int hit=0;
  for(int k=0;k<170;k++){r=map(add(ro,mul(rd,t)));if(r.d<.0016f){hit=1;break;}t+=r.d*.72f;if(t>8)break;}
  if(!hit)continue;V p=add(ro,mul(rd,t)),n=nor(p);float df=mx(0,dot(n,L)),bk=mx(0,dot(n,L2)),fr=powf(1-mx(0,-dot(n,rd)),2.6f);
  float sh=1;{float q=.03f;for(int k=0;k<26;k++){float d=map(add(p,mul(L,q))).d;sh=mn(sh,9*d/q);if(sh<.02f)break;q+=cl(d,.02f,.14f);if(q>1.8f)break;}sh=cl(sh,0,1);}
  float ao=1;for(int k=1;k<=4;k++){float hh=.05f*k;ao-=(hh-map(add(p,mul(n,hh))).d)*(1.5f/k);}ao=cl(ao,.15f,1);
  V hv=nrm(sub(L,rd));float sp=powf(mx(0,dot(n,hv)),50),sp2=powf(mx(0,dot(n,nrm(sub(L2,rd)))),30);
  float in=INNERK?INNERK*expf(-2.6f*len(sub(p,INNER))):0;V q=p;V col;float N=fb(mul(q,9)),N2=fb(v(q.x*4,q.y*16,q.z*4));V sky=v(.055f,.075f,.19f);
  V key=mul(v(1.1f,1.08f,1.04f),df*sh*1.12f);V rim=mul(v(.32f,.5f,.9f),bk*.55f*ao);V amb=mul(add(sky,mul(v(.085f,.12f,.2f),n.y*.5f+.5f)),ao*ao*1.1f);V lit=add(add(key,rim),amb);
  switch(r.m){
   case ICE:{V b=MODEL==7&&p.y<.05f?mixv(HX(0x0c1c50),HX(0x5fa8e0),cl(-.3f+1.1f*N2+.35f*n.y,0,1)):mixv(HX(0x123a86),HX(0x7ccdf0),cl(-.05f+.85f*N2+.3f*n.y,0,1));col=had(b,lit);col=add(col,mul(HX(0xd8f8ff),fr*.75f+sp*1.3f+sp2*.4f));col=add(col,mul(HX(0x2a60c0),.1f));col=add(col,mul(HX(0xffb84a),in*1.7f));break;}
   case FROST:{V b=mixv(HX(0x3f74ac),HX(0xe6f5ff),cl(-.12f+1.25f*N+.3f*n.y,0,1));col=had(b,lit);col=add(col,mul(HX(0xbfe8ff),fr*.3f+sp*.35f));col=add(col,mul(HX(0xffa838),in*.9f));break;}
   case SNOW:{col=had(mixv(HX(0xc4dcf0),HX(0xffffff),N),lit);col=add(col,mul(HX(0xffb040),in*.3f));break;}
   case GOLD:col=mixv(HX(0xffc23c),HX(0xfffbe0),cl(-dot(n,rd)*1.15f-.15f,0,1));col=mul(col,1.25f);break;
   case CYAN:col=mixv(HX(0x3fd8ff),HX(0xf4ffff),cl(-dot(n,rd)*1.1f-.1f,0,1));col=mul(col,1.2f);break;
   case BRONZE:{float pt=ss(.45f,.7f,fb(v(q.x*5,q.y*3,q.z*5)));V b=mixv(HX(0x8a5a24),HX(0x3f7f72),pt*.85f);b=mul(b,.65f+.6f*N2);col=had(b,mul(lit,1.15f));col=add(col,mul(HX(0xffe0a0),sp*1.1f*(1-pt*.7f)+fr*.12f));float fz=ss(.1f,.7f,n.y)*ss(.45f,.6f,N);col=mixv(col,had(HX(0xe8f6ff),lit),fz*.8f);break;}
   case WOOD:{V b=mixv(HX(0x3c2414),HX(0x7a5230),fb(v(q.x*3,q.y*18,q.z*18)));if(MODEL==5&&p.y<0)b=mixv(HX(0x3c2414),HX(0x74492a),fb(v(q.x*20,q.y*3,q.z*20)));if(MODEL==10&&p.y>-.17f)b=mixv(HX(0x1c6a52),HX(0x4cb088),N);col=had(b,lit);if(MODEL==10)col=add(col,mul(v(1,1,.95f),sp*.6f));float fz=MODEL>=8?0:ss(.5f,.9f,n.y);col=mixv(col,had(HX(0xf0faff),lit),fz);break;}
   case PAPER:{V b=HX(0xf0e6c8);V k=rz(ry(p,-.62f),-.1f);float ln=fabsf(fmodf(k.x*.55f+k.y*1.0f+k.z*(k.z>0?.35f:-.35f)+20,.105f)-.052f);if(ln<.0105f)b=HX(0x7aa6d8);float mg=fabsf(k.x-.18f-.25f*fabsf(k.z));if(mg<.014f)b=HX(0xd05048);if(fb(mul(q,3))>.62f)b=mul(b,.86f);V l2=add(lit,mul(v(1,.95f,.85f),mx(0,-dot(n,L))*.28f));col=had(b,l2);break;}
   case INK:{V b=mixv(HX(0x2a3040),HX(0x5a6274),N);col=add(had(b,lit),mul(v(.9f,.95f,1),sp*.9f+fr*.15f));break;}
   case DARK:col=add(had(mixv(HX(0x12162a),HX(0x2c3654),N),lit),mul(HX(0x5078c0),fr*.25f));break;
   case FUR:{V b=mixv(HX(0x2c456e),HX(0xe8f2ff),cl(1.6f*fb(v(q.x*13,q.y*2.4f,q.z*13))-.42f+.4f*n.y,0,1));col=had(b,lit);col=add(col,mul(HX(0xffa838),in*.55f));break;}
   case BONE:col=had(mixv(HX(0xb8a880),HX(0xf4ecd0),N),lit);break;
   case STRAW:{V b=mixv(HX(0x8a5c18),HX(0xf4d468),cl(1.5f*fb(v(q.x*16,q.y*7,q.z*16))-.3f,0,1));col=add(had(b,mul(lit,1.1f)),mul(HX(0xffe080),fr*.1f));break;}
   case SACK:{V b=mixv(HX(0xc89850),HX(0xffe4a8),cl(.2f+N,0,1));if(fabsf(sinf(q.x*46))<.3f||fabsf(sinf(q.y*46))<.3f)b=mul(b,.85f);col=add(had(b,mul(lit,1.2f)),mul(b,.14f));break;}
   case WOOL:{V k=ry(p,.38f);float y=k.y+.95f;V b=HX(0xb02a24);float zz=fabsf(fmodf(k.x*3+30,1.f)-.5f);if(fabsf(y-.42f-zz*.22f)<.075f)b=HX(0xf0e2c0);else if(y<.24f&&y>.1f)b=HX(0x201a22);else if(y>.86f&&y<.96f)b=HX(0xe0a030);b=mul(b,.7f+.6f*N);col=add(had(b,mul(lit,1.15f)),mul(HX(0xff9070),fr*.05f));break;}
   case MIST:{V b=mixv(HX(0x2c5470),HX(0xd4ecee),cl(-.15f+1.2f*fb(v(q.x*3,q.y*7,q.z*3))+.35f*n.y,0,1));col=had(b,lit);col=add(col,mul(HX(0x9fe0e8),fr*.75f));col=add(col,mul(HX(0xffb850),in*.8f));break;}
   case RUBBER:{V b=mixv(HX(0x1c1a26),HX(0x4a4658),N);col=add(had(b,lit),mul(HX(0xa0a8e0),fr*.3f+sp*.4f));break;}
   case INKRED:col=add(had(HX(0xd02040),lit),mul(HX(0xffc0c0),sp*.7f+.0f));col=add(col,mul(HX(0xd02040),.12f));break;
   case STEEL:{V b=mixv(HX(0x4c5468),HX(0xb4c0d0),cl(N2*1.2f,0,1));col=add(had(b,lit),mul(v(.9f,.95f,1),sp*1.1f+fr*.25f));break;}
   case GLASS:{V k=rz(sub(ry(p,.42f),v(0,.2f,0)),.07f);float ln=.75f+.25f*sinf(k.y*70);V b=mixv(HX(0x0c2a5c),HX(0x1ca0c0),cl(.5f+.7f*k.y+.35f*(fb(v(k.x*2,k.y*26,FR*3))-.5f),0,1));col=mul(b,ln*.9f);col=add(col,mul(v(1,1,1),sp*.8f));if(k.x+k.y*.6f>-.62f&&k.x+k.y*.6f<-.5f)col=add(col,mul(HX(0xa0e8ff),.18f));break;}
   case LEATH:{V b=mixv(HX(0x5a2e16),HX(0xa8642e),cl(.1f+N,0,1));col=add(had(b,lit),mul(HX(0xffd8a0),sp*.35f+fr*.08f));break;}
   case CREAM:{V b=mixv(HX(0xc8b890),HX(0xf6ecd2),cl(.2f+N,0,1));if(fb(mul(q,2.2f))>.66f)b=mul(b,.8f);col=add(had(b,lit),mul(v(1,1,1),sp*.35f));break;}
   case TEAL:{V b=mixv(HX(0x125a62),HX(0x2ea096),cl(N2*1.2f,0,1));if(fb(mul(q,5))>.64f)b=mixv(b,HX(0x8a4a28),.7f);col=add(had(b,lit),mul(v(1,1,1),sp*.5f+fr*.08f));break;}
   case YELL:{V b=mixv(HX(0xc8881c),HX(0xffd04a),cl(.2f+N,0,1));if(fb(mul(q,4))>.68f)b=mul(b,.6f);col=add(had(b,lit),mul(v(1,1,1),sp*.4f));break;}
   case ASPH:{V b=mixv(HX(0x26262e),HX(0x5c5c68),cl(N*1.2f,0,1));float ln=fabsf(fmodf(q.x*.7f+q.y*2.2f+20,1.f)-.5f);if(ln<.07f)b=HX(0xf0d860);col=add(had(b,lit),mul(HX(0x90a0d0),fr*.2f));break;}
   case EARTH:{V b=mixv(HX(0x54301c),HX(0x94603a),N);col=had(b,lit);break;}
   case RED2:{V b=mixv(HX(0x8a3c26),HX(0xc86a44),N);col=had(b,lit);break;}
   case ASPH2:{V b=mixv(HX(0x3a3640),HX(0x78727e),N);col=had(b,lit);break;}
   case WOOLB:{V b=mixv(HX(0x3c5a3c),HX(0x7a9a5c),cl(.1f+N,0,1));float zz=fabsf(fmodf(q.x*3+30,1.f)-.5f);if(fabsf(fmodf(q.y*2.4f+zz*.5f+20,1.f)-.5f)<.1f)b=HX(0xe0d0a0);col=had(b,lit);break;}
   case CLOTHB:{V b=mixv(HX(0x24407a),HX(0x4c7cba),cl(.1f+N,0,1));float ck=fmodf(fabsf(q.x*3.2f)+.5f,1.f)<.18f||fmodf(fabsf(q.y*3.2f)+.5f,1.f)<.18f;if(ck)b=mul(b,.68f);col=add(had(b,lit),mul(v(1,1,1),sp*.15f));break;}
   case WHITE:{V b=mixv(HX(0xd8d8d0),HX(0xffffff),N);col=add(had(b,mul(lit,1.1f)),mul(v(1,1,1),sp*.3f));break;}
   case PINK:col=mul(HX(0xff64d0),1.25f);col=add(col,mul(v(1,.8f,1),.12f));break;
   case LAMP:col=mixv(HX(0xffa030),HX(0xfff4c0),cl(-dot(n,rd)*1.1f-.1f,0,1));col=mul(col,1.3f);break;
   #define TWO(m,a,b,f,g) case m:{V b_=mixv(HX(a),HX(b),cl(f,0,1));col=add(had(b_,mul(lit,1.12f)),mul(v(1,.95f,.9f),(g)*(sp+fr*.25f)));break;}
   TWO(SKIN,0x9a5c38,0xc98a5c,.35f+.5f*N,.12f) TWO(HAIR,0x14121c,0x3a3440,N,.3f) TWO(SEAL,0x3a2c26,0x86705c,1.4f*fb(v(q.x*12,q.y*4,q.z*12))-.2f,.25f)
   TWO(GUAN,0x8a5226,0xd49a5a,1.5f*fb(v(q.x*12,q.y*4,q.z*12))-.25f,.05f) TWO(GUANL,0xc8a478,0xfaecd0,.1f+N,.05f) TWO(BARK,0x5a3a24,0xa87a50,1.5f*fb(v(q.x*3,q.y*14,q.z*3))-.25f,.05f)
   TWO(HATB,0x2a1c18,0x5a4234,N,.15f) TWO(REDT,0x9a3024,0xd8644c,N,.3f) TWO(RUSH,0x7a6a2c,0xc8b45c,1.3f*fb(v(q.x*14,q.y*14,q.z*6))-.15f,.1f) TWO(FISH,0x6a8a9a,0xdce8ea,N2*1.2f,.6f)
   TWO(MUSS,0x141a3c,0x4a5c9a,N,.9f) TWO(SHELL,0x8a5a34,0xe8c490,.5f+.6f*sinf(len(v(q.x-.12f,q.y+.3f,0))*26),.4f) TWO(WATR,0x1c5a8c,0x7cc8e0,N,.9f) TWO(POTA,0x9a7040,0xd8b070,N,.1f)
   TWO(MOAI,0x5a5248,0xa89c88,1.4f*fb(mul(q,6))-.15f,.03f) TWO(ADOB,0x8a6644,0xccaa7c,1.4f*fb(mul(q,5))-.2f,.0f) TWO(POLL2,0x2a6a5a,0x4aa888,N,.05f)
   TWO(WOOLG,0x1c5a3a,0x4a9a62,N,.1f) TWO(CLOTHP,0x1c4a86,0x3f7cc0,N,.3f)
   TWO(INKB,0x0a0c1e,0x2c3a78,N,1.2f) TWO(PAPER2,0xd8ccaa,0xfaf4e0,.2f+N,.05f) TWO(GLASS2,0x2a4a6a,0x9ac4dc,N,1.f) TWO(PINKN,0xb8686a,0xeaa8a0,.1f+N,.15f) TWO(BLUEL,0x5a7ac0,0x7a9ad8,N,0.f) TWO(BLUER,0x3a5a8a,0x7a9ac8,.1f+N,.1f)
   TWO(RULW,0xc8963c,0xf4d078,.15f+.9f*fb(v(q.x*3,q.y*3,q.z*14)),.25f) TWO(SLATE,0x1c2a2c,0x4a6260,.1f+.9f*fb(v(q.x*3,q.y*9,q.z*3)),.2f) TWO(CHK,0xc8c8c0,0xffffff,N,0.f)
   TWO(HIDE,0x5a3018,0x9a5c30,N2,.1f) TWO(LEAFG,0x4a6a24,0xa8b850,1.2f*fb(v(q.x*16,q.y*6,q.z*16))-.05f,.05f)
   case BARDA:{float k=q.y*1.25f+.5f*fb(mul(q,2.2f));k-=floorf(k);V b=k<.3f?mixv(HX(0x7a3420),HX(0xb4583a),N):k<.55f?mixv(HX(0xb07848),HX(0xe0b480),N):k<.72f?mixv(HX(0x9a4a2c),HX(0xc8704a),N):mixv(HX(0xa8845c),HX(0xdcc090),N);col=had(b,lit);break;}
   TWO(DUST,0x5a5260,0x968c94,1.3f*fb(mul(q,8))-.1f,.03f) TWO(DUST2,0x8a8288,0xcfc6c0,1.3f*fb(mul(q,8))-.1f,.03f) TWO(SHEET,0xb4b2c4,0xfaf8f4,.35f+.6f*N,.06f) TWO(PHOTO,0xb09a70,0xe8d8b0,N,.35f)
   case GLASSL:{V b=mixv(HX(0xffb848),HX(0xfff2b8),cl(-dot(n,rd)*1.2f-.2f,0,1));col=add(mul(b,.95f),mul(v(1,1,1),sp*.8f));break;}
   case GLOBE:{V k=v(q.x,q.y-1.5f,q.z);float a=atan2f(k.x,k.z)*6,b=k.y*9;V b_=mixv(HX(0xd0c8a8),HX(0xf4eed8),N);if(fabsf(fmodf(a+40,1.6f)-.8f)<.07f||fabsf(fmodf(b+40,1.4f)-.7f)<.07f)b_=HX(0xa09470);col=add(had(b_,mul(lit,1.12f)),mul(v(1,1,.9f),sp*.6f));break;}
   case GUANP:{V b_=mixv(HX(0xb89468),HX(0xf0dcb4),.1f+N);float gx=fabsf(fmodf(q.x*3.4f+40,1.f)-.5f),gy=fmodf(q.y*3.4f+40,1.f);if(gx<gy*.42f&&gy<.8f)b_=HX(0xa03820);else if(gy>.9f)b_=HX(0x28242c);col=had(b_,mul(lit,1.12f));break;}
   case AGUAY:{float t=fmodf(fabsf(q.y*2.6f+q.x*.9f)+20,1.f);V b_=t<.16f?HX(0xe83890):t<.28f?HX(0x3a9a4a):t<.4f?HX(0xf0b830):t<.62f?HX(0xc82848):t<.72f?HX(0x3a58c0):HX(0x8a1c50);col=had(b_,mul(lit,1.15f));break;}
   case POLL:{V b_=mixv(HX(0x6a2a8a),HX(0xb058c8),.2f+N);if(q.y<-.6f&&q.y>-.66f)b_=HX(0xf0d060);col=had(b_,mul(lit,1.15f));break;}
   case PONCH:{float t=fmodf(fabsf(q.x*3.f)+20,1.f);V b_=t<.12f?HX(0xf0d8a0):t<.2f?HX(0x2a2a34):mixv(HX(0x8a2030),HX(0xc04848),N);col=had(b_,mul(lit,1.15f));break;}
   case FLOR:{V b_=mixv(HX(0x1c6a9a),HX(0x3a98c4),N);float f=ns(mul(q,8));if(f>.72f)b_=HX(0xfff0d0);else if(f<.2f)b_=HX(0xf06080);col=had(b_,mul(lit,1.15f));break;}
   case RED:col=mul(HX(0xe03028),1.2f);break; default:col=lit;}
  unsigned char*d=o+4*(j*W+i);float x[3]={col.x,col.y,col.z};for(int k=0;k<3;k++){float g=x[k];g=g*(1+g*.12f)/(1+g*.42f);d[k]=cl(powf(mx(g,0),1/2.2f)*255*1.04f,0,255);}d[3]=255;
 }
 FILE*f=fopen(a[5],"wb");fwrite(o,4,W*H,f);fclose(f);return 0;}
