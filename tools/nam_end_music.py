"""The end, played by real instruments (Dec 24, Brandon: "the final dunguain sequence is a good idea, but the music is kind of corny").
  shout   the ten seconds of Dunguaiñ and their echo. Nothing marches. It starts with one cello; every 70 frames (1.1667 s) a group of people arrives and with it
          one more voice, a step higher each time, over chords that do not settle; on the word (7 s) all of them are there, in G, on the kuku's tune, once,
          broad; then they leave one by one and a cello is left. No trumpets, no snare; one deep drum, on the word.
  home    the kuku's waltz after the rain, at home and under the names: the same tune as SONGS.nmFin1, 32 bars, cut so that it goes round without a seam.
Sampled with FluidR3 GM (MIT licence); the hall is computed here.   python3 tools/nam_end_music.py"""
import mido,subprocess,os,base64,tempfile,json,random,re,numpy as np,wave
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';TB=480
PR=dict(cello=42,celli=49,contra=43,vla=41,vln=40,str=48,slow=49,ooh=53,choir=52,horn=60,flute=73,oboe=68,clar=71,harp=46,piano=0,gtr=24,cel=8,timp=47)
PAN=dict(cello=74,contra=84,vla=70,vln=48,str=52,slow=66,ooh=58,choir=66,horn=82,flute=56,oboe=68,clar=72,harp=40,piano=60,gtr=46,cel=44)
N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def nn(s):m=re.match(r'([A-G])(#|b)?(\d)',s);return 12*(int(m[3])+1)+N[m[1]]+{'#':1,'b':-1,None:0}[m[2]]
class Score:
    def __init__(s,spb):s.spb=spb;s.ev={};s.cc={};s.r=random.Random(7)
    def n(s,ins,note,t,d,v,hum=.012):
        if isinstance(note,str):note=nn(note)
        s.ev.setdefault(ins,[]).append((max(0,t*s.spb+s.r.uniform(-hum,hum)),d*s.spb,note,max(1,min(127,int(v+s.r.uniform(-3,3))))))
    def swell(s,ins,pts):s.cc.setdefault(ins,[]).extend(pts)      # [(beat, 0..127)] joined by lines
    def wav(s,dur):
        mf=mido.MidiFile(ticks_per_beat=TB);T=lambda x:int(x*TB*2)   # 120 bpm: seconds -> ticks
        for c,(ins,L) in enumerate(s.ev.items()):
            c+=c>=9;tr=mido.MidiTrack();mf.tracks.append(tr);es=[(0,0,mido.Message('program_change',channel=c,program=PR[ins.split('_')[0]])),(0,0,mido.Message('control_change',channel=c,control=10,value=PAN[ins.split('_')[0]]))]
            p=sorted(s.cc.get(ins,[]))
            for (a,x),(b,y) in zip(p,p[1:]):
                k=max(1,int((b-a)*s.spb*20))
                for i in range(k):es.append((T((a+(b-a)*i/k)*s.spb),1,mido.Message('control_change',channel=c,control=11,value=int(x+(y-x)*i/k))))
            for t,d,x,v in L:es+= [(T(t),2,mido.Message('note_on',channel=c,note=x,velocity=v)),(T(t+d),0,mido.Message('note_off',channel=c,note=x,velocity=0))]
            now=0
            for t,_,m in sorted(es,key=lambda e:(e[0],e[1])):tr.append(m.copy(time=t-now));now=t
        d=tempfile.mkdtemp();mf.save(d+'/a.mid');subprocess.run(['fluidsynth','-ni','-q','-g','.45','-R','0','-C','0','-r','44100','-F',d+'/a.wav',SF,d+'/a.mid'],check=True,capture_output=True)
        w=wave.open(d+'/a.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2)/32768.;L=int(dur*44100);o=np.zeros((L,2));o[:min(L,len(a))]=a[:L];return o
def hall(a,wet,rt=3.2,seed=3):
    r=np.random.RandomState(seed);n=int(rt*44100);t=np.arange(n)/44100;o=a.copy()
    for ch in(0,1):
        ir=r.randn(n)*np.exp(-6.9*t/rt)*np.minimum(1,t/.018);f=np.fft.rfft(ir);q=np.fft.rfftfreq(n,1/44100);f*=1/(1+(q/3400)**2)*(q/(q+140));ir=np.fft.irfft(f,n);ir/=np.sqrt((ir**2).sum());m=1
        while m<len(a)+n:m*=2
        o[:,ch]+=wet*np.fft.irfft(np.fft.rfft(a[:,ch]*.75+a[:,1-ch]*.25,m)*np.fft.rfft(ir,m),m)[:len(a)]
    return o
def drum(a,t,g):   # one deep skin
    n=int(2.4*44100);x=np.arange(n)/44100;ph=2*np.pi*np.cumsum(46+34*np.exp(-x*16))/44100;d=np.sin(ph)*np.exp(-x*2.6)+.25*np.random.RandomState(1).randn(n)*np.exp(-x*60);i=int(t*44100);k=min(n,len(a)-i);a[i:i+k]+=(d[:k]*g)[:,None]
def out(name,a,peak=.86,br='128k'):
    a=np.tanh(a*1.05/np.abs(a).max()*1.0);a*=peak/np.abs(a).max();d=tempfile.mkdtemp();w=wave.open(d+'/a.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(44100);w.writeframes((a*32767).astype(np.int16).tobytes());w.close();o=f'art/nam/cues/{name}.mp3';subprocess.run(['ffmpeg','-y','-loglevel','error','-i',d+'/a.wav','-b:a',br,o],check=True);return base64.b64encode(open(o,'rb').read()).decode()
def shout():
    s=Score(70/60);n=s.n
    lead=['B3','E4','G4','A4','B4','D5']   # one step for each group that arrives
    ch=[['E2','B2'],['C2','G2','E3','B3'],['B1','G2','D3','B3'],['A1','E2','C3','G3'],['C2','G2','E3','B3','D4'],['D2','A2','D3','G3','A3']]
    for i,x in enumerate(lead):n('cello',x,i,1.06,74+i*5,.02)
    for i,c in enumerate(ch):
        n('contra',nn(c[0])+(12 if nn(c[0])<28 else 0),i,1.04,58+i*6)
        if i>=1:
            for j,x in enumerate(c):n('harp',x,i+j*.055,1.6,50+i*4);n('harp',nn(x)+12,i+.45+j*.09,1.2,40+i*4)
            for x in c[1:]:n('slow',x,i,1.08,60+i*5)
        if i>=2:
            for x in c[-3:]:n('ooh',nn(x)+(12 if nn(x)<55 else 0),i,1.06,66+i*4)
        if i>=3:n('flute',nn(lead[i])+12,i,1.04,54+i*4)
        if i>=4:n('horn',{4:'G3',5:'A3'}[i],i,1.04,66+i*3)
    for t,x in((5.5,'E5'),(5.75,'F#5')):n('cello_b',x,t,.3,84);n('flute',nn(x)+12,t,.3,70);n('str',x,t,.3,78)
    for x in('A3','D4','F#4','A4'):n('choir',x,5.5,.52,84);n('slow',x,5.5,.52,78)
    tune=[('G5',6,.68),('A5',6.68,.34),('B5',7.02,1),('A5',8.02,.5),('G5',8.52,.5),('E5',9.02,.52),('D5',9.54,.24),('F#5',9.78,.3),('G5',10.1,3.4)]
    for x,t,d in tune:
        for ins,o,v in(('str',0,112),('str',-12,104),('slow',0,96),('choir',0,104),('choir',-12,92),('cello_b',-12,104),('flute',0,72)):
            if t>=10 and ins in('choir','str'):v-=18
            n(ins,nn(x)+o,t,d*1.03,v)
    big=[(6,1,['G1','G2','D3','B3','D4']),(7,1,['B1','G2','D3','G3','D4']),(8,1,['C2','G2','E3','G3','C4']),(9,.52,['A1','E2','C3','G3','C4']),(9.53,.56,['D2','A2','D3','A3','C4']),(10.1,4,['G1','D2','G2','D3','B3'])]
    for t,d,c in big:
        k=0 if t<10 else 26
        for x in c[:2]:n('contra',nn(x)+(12 if nn(x)<28 else 0),t,d*1.02,96-k)
        for x in c[2:]:n('slow',x,t,d*1.03,92-k);n('choir',nn(x),t,d*1.03,90-k);n('horn',x,t,d*1.02,82-k)
        for j,x in enumerate(c+[nn(y)+12 for y in c[2:]]):n('harp',x,t+j*.05,1.8,70-k/2)
    for x,t,d in(('B4',11.4,.9),('A4',12.2,.5),('G4',12.65,2.6)):n('cello',x,t,d,64,.02)   # what is left: the one who began
    s.swell('slow',[(1,34),(3,62),(5,92),(5.95,120),(6.05,124),(8,108),(10,88),(11,64),(13,20)]);s.swell('ooh',[(2,40),(4,84),(6,104)]);s.swell('choir',[(5.5,60),(6,124),(8,112),(10,92),(11.5,58),(13.3,10)]);s.swell('str',[(5.5,70),(6,122),(8,112),(10,86),(11.5,52),(13.3,8)]);s.swell('horn',[(4,60),(6,112),(9,96),(11,56),(13,16)])
    s.swell('cello',[(0,70),(1,104),(5,112),(11,100),(12.6,104),(14.6,30)])
    a=hall(s.wav(19.5),.55,3.6);b=np.zeros_like(a);drum(b,7.0,1.);a=a/np.abs(a).max()+hall(b,.35,2.2)*.42;e=np.arange(len(a))/44100;a*=10**(np.clip((6.4-e)/6.4,0,1)*7/20)[:,None];k=int(3*44100);a[-k:]*=(np.linspace(1,0,k)**1.5)[:,None];return out('fin_shout',a)
def home():
    src=open('src/namfin.js',encoding='utf-8').read();g=lambda k:re.search(k+r"=\[('[^\]]*')\]",src)[1].strip("'").split("','")
    m,v2=g('const m'),g('const v2');h=['G','C','e','D','G','C','D','G','C','a','G','D','C','a','D','G']
    C=dict(G=['G2','D3','B3'],D=['D3','A3','F#4'],e=['E2','B2','G3'],C=['C3','G3','E4'],a=['A2','E3','C4'])
    s=Score(.272);n=s.n   # an eighth
    def line(L,off,f):
        ev=[];pos=off
        for bar in L:
            t=0
            for x in bar.split():
                if x=='-':
                    if ev:ev[-1][2]+=1
                elif x!='.':ev.append([x,pos+t,1])
                t+=1
            pos+=6
        for x,t,d in ev:f(x,t,d)
    A,B=0,96
    def f1(x,t,d):n('flute',x,t,d*.98,78);n('cello',nn(x)-12,t,d*1.02,62) if t%96>=48 else None
    def f2(x,t,d):n('str',x,t,d*1.03,84);n('str',nn(x)-12,t,d*1.03,72);n('choir',nn(x)-12,t,d*1.03,66);n('flute',x,t,d*.98,54)
    line(m,A,f1);line(m,B,f2);line(v2[8:],A+48,lambda x,t,d:n('clar',nn(x)-12,t,d,56));line(v2,B,lambda x,t,d:n('vla',nn(x)-12,t,d*1.02,58))
    for i in range(32):
        c=[nn(x) for x in C[h[i%16]]];t=i*6;q=i>=16
        n('contra',c[0]+(12 if c[0]<40 else 0)-(12 if q and c[0]>47 else 0),t,5.6,62+q*10)
        for j,k in enumerate([0,1,2,1,2,1]):n('gtr' if q else 'harp',c[k]+(0 if q else 0),t+j,1.8,(58 if j==0 else 44)+q*4)
        if q:
            for j,x in enumerate(c+[c[1]+12,c[2]+12]):n('harp',x,t+j*.16,4,44)
        for x in c[1:]:n('slow',x,t,6.1,40+q*14+(i%16>7)*6)
        if q and i%2==0:n('horn',c[1]+(12 if c[1]<50 else 0),t,11.6 if h[(i+1)%16]==h[i%16] else 5.8,52)
    s.swell('slow',[(0,60),(48,84),(92,74),(96,92),(150,112),(186,84),(192,60)]);s.swell('choir',[(96,64),(120,88),(150,112),(170,104),(192,56)]);s.swell('str',[(96,84),(144,108),(165,116),(192,78)])
    L=192*.272;a=hall(s.wav(L+6),.42,3.);n0=int(L*44100);tail=a[n0:];a=a[:n0].copy();a[:len(tail)]+=tail;a=np.vstack([a,a[:int(.6*44100)]]);return out('fin_home',a,.8,'112k'),L
if __name__=='__main__':
    a=shout();b,L=home();open('src/namendmus.js','w').write('/* made by tools/nam_end_music.py */\nconst NMEND={shout:"data:audio/mpeg;base64,'+a+'",home:"data:audio/mpeg;base64,'+b+'",L:'+str(L)+'};\n'
+"""/* long pieces of real instruments: 'shout' plays once and rings out over what comes next; 'home' stands in for SONGS.nmFin1 and goes round */
const NMENDB={},NMENDP={s:null,k:null};function nmEndLoad(){if(!AU.c)return;for(const k of ['shout','home'])if(!NMENDB[k]){NMENDB[k]=1;try{const b=atob(NMEND[k].split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);AU.c.decodeAudioData(u.buffer,q=>{NMENDB[k]=q;if(k==='home'&&AU.name==='nmFin1'&&NMENDP.k!=='home'&&!AU.muted)playSong('nmFin1')},()=>{NMENDB[k]=0})}catch(e){NMENDB[k]=0}}}
function nmEndStop(f){const p=NMENDP;if(!p.s)return;try{const t=AU.c.currentTime;p.g.gain.cancelScheduledValues(t);p.g.gain.setValueAtTime(p.g.gain.value,t);p.g.gain.linearRampToValueAtTime(0,t+(f||.6));p.s.stop(t+(f||.6)+.05)}catch(e){}p.s=p.k=null}
function nmEndPlay(k){const q=NMENDB[k];if(!AU.c)return false;if(!q||q===1){nmEndLoad();return false}nmEndStop(.4);const c=AU.c,t=c.currentTime,s=c.createBufferSource(),g=c.createGain();s.buffer=q;if(k==='home'){s.loop=true;s.loopStart=.3;s.loopEnd=.3+NMEND.L}
  g.gain.setValueAtTime(k==='home'?0:.8,t);if(k==='home')g.gain.linearRampToValueAtTime(.62,t+1.6);s.connect(g);g.connect(AU.m);s.start(t);NMENDP.s=s;NMENDP.g=g;NMENDP.t=t;NMENDP.k=k;s.onended=()=>{if(NMENDP.s===s)NMENDP.s=NMENDP.k=null};return true}
{const _p=playSong;playSong=function(n){const m=window.FNMONT?'nmFin1':n;if(m==='nmFin1'){if(NMENDP.k==='home'){AU.name='nmFin1';return}if(NMENDP.k==='shout'&&NMENDB.home&&NMENDB.home!==1){AU.song=null;AU.name='nmFin1';const s0=NMENDP.s;setTimeout(()=>{if(NMENDP.s===s0&&AU.name==='nmFin1')nmEndPlay('home')},Math.max(0,15.6-(AU.c.currentTime-NMENDP.t))*1000);return}
   if(nmEndPlay('home')){AU.song=null;AU.name='nmFin1';return}}else if(NMENDP.k&&n!=='win'&&n!=='winS')nmEndStop(NMENDP.k==='shout'?1.2:.8);return _p.apply(this,arguments)}}
""");print(len(a)//1024,len(b)//1024,'KB',L)
