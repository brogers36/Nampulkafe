import numpy as np,subprocess,sys
from scipy.signal import fftconvolve,butter,sosfilt
from scipy.io import wavfile
SR=44100;D=282
subprocess.run(['./syn','score.txt',str(D),'raw.f32'],check=True)
a=np.fromfile('raw.f32',np.float32).reshape(4,-1);rng=np.random.default_rng(3);n=int(3.6*SR);t=np.arange(n)/SR
out=[]
for ch in range(2):
    ir=rng.standard_normal(n).astype(np.float32);lo=sosfilt(butter(1,900,'low',fs=SR,output='sos'),ir);mid=sosfilt(butter(1,[900,5000],'band',fs=SR,output='sos'),ir)
    h=lo*np.exp(-t*2.1)*1.3+mid*np.exp(-t*3.0);h[:int(.022*SR)]=0;h/=np.sqrt((h**2).sum())
    s=sosfilt(butter(2,130,'high',fs=SR,output='sos'),a[2+ch]);out.append(a[ch]*.8+fftconvolve(s,h.astype(np.float32))[:a.shape[1]]*.55)
x=np.stack(out,1);x=sosfilt(butter(2,28,'high',fs=SR,output='sos'),x,axis=0)
# gentle levelling: slow gain from loudness, compressing range so the quiet parts are heard on a phone
w=int(1.5*SR);p=np.sqrt(fftconvolve((x**2).mean(1),np.hanning(w)/np.hanning(w).sum(),'same').clip(1e-10));g=(np.maximum(p,.012)/.12)**-.17;x*=g[:,None]
x*=.9/np.percentile(np.abs(x),99.95)*.82;x=np.tanh(x*1.05);x/=np.abs(x).max()/.93
L=int(280*SR);x=x[:L];f=np.ones(L);k=int(4.0*SR);f[-k:]=np.cos(np.linspace(0,np.pi/2,k))**1.5;f[:int(.3*SR)]*=np.linspace(0,1,int(.3*SR));x*=f[:,None]
wavfile.write('score.wav',SR,(x*32767).astype(np.int16))
for b in range(0,280,20):print(b,round(20*np.log10(np.sqrt((x[b*SR:(b+20)*SR]**2).mean())),1),end=' | ')
