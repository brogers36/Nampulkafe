// score: inst t dur midi vel pan [midi2 for glide-from]   -> renders dry stereo + send stereo as float32
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define SR 44100
#define TAU 6.283185307179586
static float *L,*R,*SL,*SR_;static long N;
static unsigned rs=1;static inline float rnd(){rs=rs*1664525u+1013904223u;return (rs>>8)/8388608.f-1.f;}
static inline double pblep(double t,double dt){if(t<dt){t/=dt;return t+t-t*t-1;}if(t>1-dt){t=(t-1)/dt;return t*t+t+t+1;}return 0;}
static inline void out(long i,float v,float pan,float send){if(i<0||i>=N)return;float l=cosf((pan+1)*.785398f),r=sinf((pan+1)*.785398f);L[i]+=v*l;R[i]+=v*r;SL[i]+=v*l*send;SR_[i]+=v*r*send;}
typedef struct{double b0,b1,b2,a1,a2,z1,z2;}BQ;
static inline double bq(BQ*f,double x){double y=f->b0*x+f->z1;f->z1=f->b1*x-f->a1*y+f->z2;f->z2=f->b2*x-f->a2*y;return y;}
static void lp(BQ*f,double fc,double q){double w=TAU*fmin(fc,18000)/SR,a=sin(w)/(2*q),c=cos(w),n=1+a;f->b0=(1-c)/2/n;f->b1=(1-c)/n;f->b2=f->b0;f->a1=-2*c/n;f->a2=(1-a)/n;}
static void bp(BQ*f,double fc,double q){double w=TAU*fc/SR,a=sin(w)/(2*q),c=cos(w),n=1+a;f->b0=a/n;f->b1=0;f->b2=-a/n;f->a1=-2*c/n;f->a2=(1-a)/n;}
static double hz(double m){return 440*pow(2,(m-69)/12);}
// bowed: nv voices, body peaks
static void bowed(double t,double d,double m,double v,double pan,double from,int nv,double att,double rel,double bright,int solo,double send){
  long n=(d+rel)*SR,s0=t*SR;double f0=hz(m);
  for(int k=0;k<nv;k++){double ph=(rnd()+1)/2,det=nv>1?(k-(nv-1)/2.)*.045+rnd()*.03:0,vr=solo?5.6:5.0+rnd()*.6,vp=rnd()*3,vd=solo?.20:.13;BQ a={0},b1={0},b2={0},b3={0},b4={0};
    int cel=m<57;bp(&b1,cel?240:480,2.2);bp(&b2,cel?430:1000,2.5);bp(&b3,cel?900:2300,2);bp(&b4,3100,2.2);double pk=nv>1?pan+(k-(nv-1)/2.)*.13:pan;double nz=0;
    for(long i=0;i<n;i++){double x=(double)i/SR;double e=x<att?sin(x/att*1.5708):1;e*=e;if(x>d){double q=1-(x-d)/rel;e*=q*q;}
      double sw=.78+.22*sin(3.14159*fmin(1,x/fmax(d,.3)));      // each bow swells
      double gl=from>0&&x<.14?(from-m)*pow(1-x/.14,2):0,vib=vd*fmin(1,fmax(0,(x-.18)/.5))*sin(TAU*vr*x+vp);
      double f=f0*pow(2,(det+gl+vib)/12),dt=f/SR;ph+=dt;if(ph>=1)ph-=1;double s=2*ph-1-pblep(ph,dt);
      if((i&63)==0)lp(&a,(f0*2.2+bright*(500+3800*v)*e),.6);
      nz=nz*.6+rnd()*.4;double y=bq(&a,s+nz*(solo?.10:.03));y=y*.42+bq(&b1,y)*1.1+bq(&b2,y)*.9+bq(&b3,y)*.5+bq(&b4,y)*(solo?.35:.15);
      out(s0+i,y*e*sw*v*(solo?.30:.17/sqrt(nv/4.)),pk<-1?-1:pk>1?1:pk,send);}}}
static void piano(double t,double d,double m,double v,double pan,double soft){double f0=hz(m);long s0=t*SR;double B=.00035*pow(2,(m-60)/14.);int np=fmin(18,9000/f0);if(np<3)np=3;double T=5.5*pow(2,-(m-50)/20.);double len=fmin(d+.7,T*1.6);long n=len*SR;
  for(int p=1;p<=np;p++){double f=f0*p*sqrt(1+B*p*p);double a=pow(p,-1.15-soft*(1-v))*(p%7==0?.4:1),tau=T/(1+.45*p)*.75;for(int u=0;u<2;u++){double ph=rnd()*.3,df=f*(1+(u?.0004:-.0004));double c=cos(TAU*df/SR),s=sin(TAU*df/SR),x=cos(ph)*0+1,y=0;x=cos(ph);y=sin(ph);double dk=exp(-1./(tau*SR)),dk2=exp(-1./(tau*3.2*SR)),e1=.72,e2=.28;
    for(long i=0;i<n;i++){double nx=x*c-y*s;y=x*s+y*c;x=nx;e1*=dk;e2*=dk2;double at=i<130?i/130.:1,k=(double)i/SR,rl=k>d?fmax(0,1-(k-d)/.7):1;out(s0+i,y*(e1+e2)*a*at*rl*rl*v*.15,pan,.55);}}}
  double lpz=0;for(long i=0;i<1800;i++){lpz=lpz*.86+rnd()*.14;out(s0+i,lpz*v*.10*(1-i/1800.),pan,.4);}}
static void harp(double t,double m,double v,double pan){double f=hz(m);int D=(int)(SR/f-.5);if(D<4)D=4;double ra=(D+.5)*f/SR;float*b=malloc((D+2)*4);double z=0;for(int i=0;i<D;i++){z=z*.55+rnd()*.45;b[i]=z;}long n=3.2*SR,s0=t*SR,nn=n*ra+4;float*y=malloc(nn*4);int p=0;double pr=0,g=pow(.001,1/(f*2.6));
  for(long i=0;i<nn;i++){double x=b[p];b[p]=(x*.5+pr*.5)*g;pr=x;y[i]=x;p=(p+1)%D;}
  for(long i=0;i<n;i++){double q=i*ra;long k=q;double u=q-k;if(k+1>=nn)break;out(s0+i,(y[k]*(1-u)+y[k+1]*u)*v*.30*fmin(1,(n-i)/8000.),pan,.8);}free(b);free(y);}
static void choir(double t,double d,double m,double v,double pan){double att=1.1,rel=1.4;long n=(d+rel)*SR,s0=t*SR;double f0=hz(m);for(int k=0;k<5;k++){double ph=(rnd()+1)/2,det=rnd()*.09,vr=4.6+rnd()*.8,vp=rnd()*3;BQ a={0},b={0},c={0};bp(&a,720,5);bp(&b,1120,6);bp(&c,2700,7);double pk=pan+(k-2)*.3;
  for(long i=0;i<n;i++){double x=(double)i/SR,e=x<att?x/att:1;e=e*e*(3-2*e);if(x>d){double q=1-(x-d)/rel;e*=q*q;}double f=f0*pow(2,(det+.16*sin(TAU*vr*x+vp))/12),dt=f/SR;ph+=dt;if(ph>=1)ph-=1;double s=2*ph-1-pblep(ph,dt)+rnd()*.05;double y=bq(&a,s)*1.2+bq(&b,s)*.8+bq(&c,s)*.3;out(s0+i,y*e*v*.13,pk<-1?-1:pk>1?1:pk,1.);}}}
static void horn(double t,double d,double m,double v,double pan){double att=.35,rel=.7;long n=(d+rel)*SR,s0=t*SR;double f0=hz(m),ph[2]={.1,.6};BQ a={0};for(long i=0;i<n;i++){double x=(double)i/SR,e=x<att?sin(x/att*1.5708):1;if(x>d){double q=1-(x-d)/rel;e*=q*q;}double s=0;for(int k=0;k<2;k++){double f=f0*(1+(k?.0015:-.0015))*(1+.002*sin(TAU*4.6*x)),dt=f/SR;ph[k]+=dt;if(ph[k]>=1)ph[k]-=1;s+=2*ph[k]-1-pblep(ph[k],dt);}if((i&63)==0)lp(&a,f0*1.4+(300+1500*v)*e*e,.8);out(s0+i,bq(&a,s)*e*v*.13,pan,.9);}}
static void timp(double t,double m,double v,double pan){double f=hz(m);long n=2.6*SR,s0=t*SR;double r[5]={1,1.5,1.99,2.44,2.9},a[5]={1,.6,.35,.2,.12};for(int k=0;k<5;k++){double ph=0;for(long i=0;i<n;i++){double x=(double)i/SR,ff=f*r[k]*(1+.06*exp(-x*25));ph+=TAU*ff/SR;out(s0+i,sin(ph)*a[k]*exp(-x*(1.6+k*1.3))*fmin(1,i/80.)*v*.42,pan,.8);}}double z=0;for(long i=0;i<4000;i++){z=z*.93+rnd()*.07;out(s0+i,z*v*.6*(1-i/4000.),pan,.8);}}
static void heart(double t,double v){long n=.5*SR,s0=t*SR;double ph=0;for(long i=0;i<n;i++){double x=(double)i/SR;ph+=TAU*(48+40*exp(-x*30))/SR;out(s0+i,sin(ph)*exp(-x*9)*fmin(1,i/60.)*v*.7,0,.15);}}
// noises: wind, rain, cymbal swell, fire, door
static void noise(char k,double t,double d,double v){long n=d*SR,s0=t*SR;for(int ch=0;ch<2;ch++){BQ a={0},b={0};double z=0,q0=rnd()*3;if(k=='r'){bp(&a,2600,.5);bp(&b,7000,.6);}if(k=='c'){bp(&a,6500,.5);bp(&b,10500,.7);}
  for(long i=0;i<n;i++){double x=(double)i/SR,u=x/d,w=rnd(),y=0,e=fmin(1,fmin(x/1.5,(d-x)/1.5));
    if(k=='w'){if((i&127)==0)bp(&a,420+260*sin(x*.7+q0)+140*sin(x*1.9+q0*2),1.6);y=bq(&a,w)*(.55+.45*sin(x*.9+q0));}
    if(k=='r')y=bq(&a,w)*.5+bq(&b,w)*.5;
    if(k=='c'){y=bq(&a,w)+bq(&b,w);double p=.82;e=u<p?pow(u/p,2.6):pow(1-(u-p)/(1-p),2);}
    if(k=='d'){z=z*.94+w*.06;y=(z*3*exp(-x*38)+sin(TAU*82*x)*exp(-x*22)*.8+(x>.09?(z*2)*exp(-(x-.09)*70):0));e=1;}
    if(k=='f'){z=z*.985+w*.015;y=z*1.5+(rand()%5200==0?w*4:0);}
    float s=y*e*v;long j=s0+i;if(j>=0&&j<N){if(ch){R[j]+=s;SR_[j]+=s*.25;}else{L[j]+=s;SL[j]+=s*.25;}}}}}
int main(int c,char**a){double len=atof(a[2]);N=len*SR;L=calloc(N,4);R=calloc(N,4);SL=calloc(N,4);SR_=calloc(N,4);FILE*f=fopen(a[1],"r");char in[8];double t,d,m,v,p,g;while(fscanf(f,"%7s %lf %lf %lf %lf %lf %lf",in,&t,&d,&m,&v,&p,&g)==7){rs=(unsigned)(t*977+m*131+7)*2654435761u;
  if(!strcmp(in,"st"))bowed(t,d,m,v,p,0,6,.45,.7,.75,0,.75);else if(!strcmp(in,"sm"))bowed(t,d,m,v,p,g,6,.16,.45,1.1,0,.75);else if(!strcmp(in,"tr")){double x=0;while(x<d){bowed(t+x,.085,m,v*(.35+.65*x/d),p,0,3,.02,.05,.9,0,.7);x+=.0833;}}
  else if(!strcmp(in,"ce"))bowed(t,d,m,v,p,g,1,.09,.35,.95,1,.6);else if(!strcmp(in,"pn"))piano(t,d,m,v,p,.8);else if(!strcmp(in,"hp"))harp(t,m,v,p);else if(!strcmp(in,"ch"))choir(t,d,m,v,p);else if(!strcmp(in,"hn"))horn(t,d,m,v,p);else if(!strcmp(in,"ti"))timp(t,m,v,p);else if(!strcmp(in,"hb"))heart(t,v);else if(in[0]=='n')noise(in[1],t,d,v);}
  FILE*o=fopen(a[3],"wb");fwrite(L,4,N,o);fwrite(R,4,N,o);fwrite(SL,4,N,o);fwrite(SR_,4,N,o);fclose(o);return 0;}
