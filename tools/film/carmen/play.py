import numpy as np,glob,re,subprocess
from scipy.io import wavfile
from scipy.signal import fftconvolve,butter,sosfilt
SR=44100;D=282;N=SR*D;S='/tmp/snd/';nm={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def midi(s):return 12*(int(s[-1])+1)+nm[s[0]]+('#' in s or 's' in s[1:])
def rd(p):
    sr,x=wavfile.read(p);x=x.astype(np.float32)/32768.;assert sr==SR,p;return x
CT={'A4':7,'A5':-8,'A6':7,'C5':5,'C6':-15,'E5':7,'E6':12,'G5':4,'G6':21,'G4':-3}
vio={midi(p.split('/')[-1][:-4]):(rd(p),CT.get(p.split('/')[-1][:-4],0)) for p in glob.glob(S+'node_modules/tonejs-instrument-violin-wav/*.wav')}
cel={midi(p.split('/')[-1][:-4]):(rd(p),0) for p in glob.glob(S+'node_modules/tonejs-instrument-cello-wav/*.wav')}
for bank in (vio,cel):
    for k in bank:
        x,c=bank[k];x=x if x.ndim==1 else x.mean(1);w=int(.25*SR);e=np.sqrt(fftconvolve(x**2,np.hanning(w)/np.hanning(w).sum(),'same').clip(1e-7));mid=np.median(e);bank[k]=((x*.12/np.maximum(e,mid*.35)*1).astype(np.float32),c)
def longer(x,L=15):                                 # hold a short bowed note by overlapping its middle
    a=int(.75*SR);b=len(x)-int(.65*SR);f=int(.45*SR);g=x[a:b];o=x[:b].copy();w=np.sin(np.linspace(0,np.pi/2,f))**2
    while len(o)<L*SR:o=np.concatenate([o[:-f],o[-f:]*np.sqrt(1-w)+g[:f]*np.sqrt(w),g[f:]])
    return o.astype(np.float32)
for k in (38,40,52,59,65,70,72):cel.pop(k,None)     # these recordings are a little out of tune
cel={k:(longer(x),c) for k,(x,c) in cel.items()}
pno={}
for v in (5,8,12):
    for p in glob.glob(S+'pno/*v%d.wav'%v):
        s=re.match(r'(.*)v\d+$',p.split('/')[-1][:-4])[1];x=rd(p);pno[(v,midi(s))]=x
# even the piano out: each sample to the same level over its first half second, keeping the natural slope from bass to treble
for k in pno:
    x=pno[k];r=np.sqrt((x[:int(.4*SR)]**2).mean())+1e-6;pno[k]=x*(.185*2**(-(k[1]-60)/40.)/r)
dry=np.zeros((N,2),np.float32);wet=np.zeros((N,2),np.float32);rng=np.random.default_rng(11)
def put(x,t,pan,send,ch=None):
    i=int(t*SR);n=min(len(x),N-i)
    if n<=0:return
    a=(pan+1)*np.pi/4;q=x[:n] if x.ndim==2 else np.stack([x[:n]*np.cos(a)*1.2,x[:n]*np.sin(a)*1.2],1)
    if x.ndim==2:q=q*np.array([np.cos(a),np.sin(a)])*1.4
    dry[i:i+n]+=q;wet[i:i+n]+=q*send
def piano(t,d,m,v,pan):
    L=5 if v<.30 else 8 if v<.52 else 12;ks=[k[1] for k in pno if k[0]==L];k=min(ks,key=lambda q:abs(q-m));x=pno[(L,k)];r=2**((m-k)/12);n=int(min((d+.9)*SR,(len(x)-2)/r));p=np.arange(n)*r;i=p.astype(int);u=(p-i)[:,None].astype(np.float32);y=x[i]*(1-u)+x[i+1]*u
    rel=int(.8*SR);e=np.ones(n,np.float32);k0=max(0,min(n-1,int(d*SR)));q=np.arange(n-k0)/rel;e[k0:]=np.clip(1-q,0,1)**1.6;put(y*e[:,None]*v,t+rng.normal(0,.006)+.012,pan*.6,.42)
def bow(bank,t,d,m,v,pan,frm=0,leg=False,players=1,send=.6,att=.09,rel=.32,vib=11):
    ks=sorted(bank);k=min(ks,key=lambda q:abs(q-m)+(.4 if q>m else 0));x,ct=bank[k]
    for j in range(players):
        n=int((d+rel)*SR);tt=np.arange(n)/SR;c=(m-k)*100.-ct+(rng.normal(0,5.5) if players>1 else rng.normal(0,1.5))
        vr=5.3+rng.normal(0,.25);c=c+vib*np.clip((tt-.25)/.7,0,1)*np.sin(2*np.pi*vr*tt+rng.random()*6)
        if frm:c=c+(frm-m)*100.*np.clip(1-tt/.11,0,1)**2*(.9 if abs(frm-m)>2 else .6)
        r=2**(c/1200);need=r.max()*n;st=0 if not leg and players==1 else rng.uniform(.35,max(.4,len(x)/SR-need/SR-1.6))*SR;p=st+np.cumsum(r);p=np.clip(p,0,len(x)-3)
        i=p.astype(int);u=p-i
        # four points: smoother than a straight line, keeps the top of the violin clean
        a,b,cc,dd=x[np.maximum(i-1,0)],x[i],x[i+1],x[i+2];y=b+.5*u*(cc-a+u*(2*a-5*b+4*cc-dd+u*(3*(b-cc)+dd-a)))
        at=att if players==1 else .5;e=np.sin(np.clip(tt/at,0,1)*np.pi/2)**(1 if leg else 1.4);z=np.clip((tt-d)/rel,0,1);e*=np.cos(z*np.pi/2)**1.5
        if players==1:e*=.80+.30*np.sin(np.pi*np.clip(tt/max(d,.5),0,1)**.8)
        lo=sosfilt(butter(1,min(12000,900+7500*v),'low',fs=SR,output='sos'),y);y=(lo*.8+y*.2) if v<.9 else y
        put((y*e*v/np.sqrt(players)).astype(np.float32),t+(rng.uniform(0,.05) if players>1 else 0),np.clip(pan+(j-(players-1)/2)*.22 if players>1 else pan,-1,1),send)
ev=[l.split() for l in open('score2.txt')];ev=[(q[0],)+tuple(map(float,q[1:])) for q in ev]
last={}
for i,t,d,m,v,p,g in sorted(ev,key=lambda q:q[1]):
    if i=='pn':piano(t,d,m,v,p)
    elif i in('v1','v2'):
        key=(i,round(p,1));e=last.get(key,(-9,0));leg=t-e[0]<.12;last[key]=(t+d,m)
        bow(vio,t,d,max(55,m) if m>=55 else m+12,v*(1.45 if i=='v1' else .9),p,frm=e[1] if leg and abs(e[1]-m)<=9 else 0,leg=leg,send=.62)
    elif i=='en':
        if m<43:bow(cel,t,d,max(36,m),v*.8,p,players=2,send=.7,rel=.9,vib=6)
        elif m<57:bow(cel,t,d,m,v*.6,p,players=2,send=.7,rel=.9,vib=7)
        else:bow(vio,t,d,m,v*.62,p,players=4,send=.8,rel=.9,vib=8)
# what is left from the first version: heartbeat, soft drums, wind, rain, the door
open('fx.txt','w').write('\n'.join(' '.join(map(str,q)) for q in ev if q[0] in('hb','ti') or q[0][0]=='n'))
subprocess.run(['./syn','fx.txt',str(D),'fx.f32'],check=True);a=np.fromfile('fx.f32',np.float32).reshape(4,-1)[:,:N]
dry+=a[:2].T*.62;wet+=a[2:].T*.45
rn=np.random.default_rng(3);n=int(3.2*SR);tt=np.arange(n)/SR;out=[]
for ch in range(2):
    ir=rn.standard_normal(n);lo=sosfilt(butter(1,900,'low',fs=SR,output='sos'),ir);mi=sosfilt(butter(1,[900,6000],'band',fs=SR,output='sos'),ir);h=lo*np.exp(-tt*2.3)*1.15+mi*np.exp(-tt*3.1);h[:int(.02*SR)]=0;h/=np.sqrt((h**2).sum())
    s=sosfilt(butter(2,160,'high',fs=SR,output='sos'),wet[:,ch]);out.append(dry[:,ch]+fftconvolve(s,h)[:N]*.42)
x=np.stack(out,1);x=sosfilt(butter(2,28,'high',fs=SR,output='sos'),x,axis=0)
w=int(1.5*SR);pw=np.sqrt(fftconvolve((x**2).mean(1),np.hanning(w)/np.hanning(w).sum(),'same').clip(1e-10));ref=np.percentile(pw,80);x*=((np.maximum(pw,ref*.06)/ref)**-.22)[:,None]
x*=.64/np.percentile(np.abs(x),99.97);x=np.where(np.abs(x)>.7,np.sign(x)*(.7+.25*np.tanh((np.abs(x)-.7)/.25)),x)
L=280*SR;x=x[:L];k=4*SR;x[-k:]*=(np.cos(np.linspace(0,np.pi/2,k))**1.5)[:,None];wavfile.write('score2.wav',SR,(x*32767).astype(np.int16))
print([round(20*np.log10(np.sqrt((x[b*SR:(b+20)*SR]**2).mean())),1) for b in range(0,280,20)])
