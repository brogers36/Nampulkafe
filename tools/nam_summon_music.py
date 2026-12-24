"""The entrances of those who come when you call (Dec 24, Brandon: "the music for the player's summons should be higher quality").
Thirteen cues of about five seconds, played by a sampled orchestra (FluidR3 GM, MIT licence) and kept as mp3 in src/namcue.js.
Every one is built on the kuku's tune; each group has its own instruments and its own turn of it, in the key of the place it is heard in.
Shape: two beats of run-up, the blow (0.73 s, where the picture strikes), two bars, a last chord.   python3 tools/nam_summon_music.py"""
import mido,subprocess,os,base64,tempfile,json,random
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';BPM=164;TB=480
D,E,Fs,G,A,B,Cs=62,64,66,67,69,71,73
CH={'D':[50,57,62,66],'G':[43,55,59,62],'b':[47,54,59,62],'A':[45,57,61,64],'e':[52,55,59,64],'F':[41,53,57,60],'C':[48,55,60,64],'Bb':[46,53,58,62]}
P=dict(vln=48,trem=44,pizz=45,horn=60,tpt=56,tbn=57,tuba=58,brass=61,choir=52,ooh=53,flute=73,picc=72,pan=75,shaku=77,oboe=68,harp=46,bell=14,cel=8,gtr=24,cello=42,contra=43,piano=0,timp=47,glock=9,taiko=116,mel=117,vla=41,ens2=49)
# melodies: (note, beats) after the blow; eight beats, then the last chord
T0=[(D+12,1),(E+12,1),(Fs+12,1.5),(E+12,.5),(D+12,1),(B,1),(D+12,1),(E+12,1)];T1=[(Fs+12,1),(E+12,.5),(D+12,.5),(B,1),(A,1),(D+12,1),(Fs+12,1),(A+12,2)]
T2=[(A,.5),(D+12,.5),(E+12,.5),(Fs+12,.5),(E+12,1),(D+12,1),(B,.5),(D+12,.5),(G+12,1),(Fs+12,1),(E+12,1)];T3=[(D+12,2),(A,1),(B,1),(D+12,1.5),(E+12,.5),(Cs,2)]
T4=[(A+12,1),(Fs+12,.5),(D+12,.5),(E+12,1),(Fs+12,1),(G+12,.5),(Fs+12,.5),(E+12,.5),(D+12,.5),(E+12,1),(Cs+12,1)]
H0=['D','G','D','A'];H1=['b','G','D','A'];H2=['D','e','G','A'];H3=['D','Bb','C','A']
# key: semitones up from D for each place: C, Db, D, Eb, E, and D for the last battle
Q={'pewen':(-2,T3,H0,['horn','horn2','pan'],['choir','cello'],'hall'),'inst':(-2,T2,H1,['pan','flute','oboe'],['pizz','mel'],'play'),
   'lelfun':(-1,T1,H0,['tpt','gtr'],['vln','gtr2'],'gallop'),'liwnaw':(-1,T4,H0,['flute','glock','vln'],['pizz','harp'],'play'),
   'mawida':(0,T3,H3,['tbn','horn','cello'],['choir','contra'],'heavy'),'lof':(0,T0,H1,['choir','vln','oboe'],['gtr2','cello'],'walk'),
   'kuruf':(1,T2,H3,['flute','picc','trem'],['trem','harp'],'wind'),'her1':(1,T4,H1,['tpt','horn'],['vln','cello'],'march'),
   'lafken':(2,T0,H2,['horn','choir','ooh'],['harp','cello'],'sea'),'her2':(2,T1,H1,['tpt','vln'],['horn','cello'],'march'),
   'ngen':(0,T3,H0,['horn','tbn','choir','bell'],['vln','contra','harp'],'full'),'heroes':(0,T4,H1,['tpt','horn','vln','picc'],['trem','cello'],'full'),
   'ten':(0,T0,H0,['choir','vln','oboe','horn'],['harp','cello'],'full'),'two':(0,T0,H0,['flute','vln','cel'],['harp','choir','cello'],'sing')}
Q['lof2']=None;del Q['lof2']
def cue(name,q):
    key,mel,har,lead,bed,st=q;rnd=random.Random(name);ev={}
    def n(ins,note,t,d,v,dr=False):ev.setdefault((ins,dr),[]).append((max(0,t+rnd.uniform(-.012,.012)),d,int(note),max(1,min(127,int(v+rnd.uniform(-5,5))))))
    pr=lambda i:{'horn2':P['horn'],'gtr2':25}.get(i,P.get(i));big=st in('full','heavy','march')
    # run-up: a climbing scale, a swell on cymbal and drum
    run=[62,64,66,67,69,71,73,74]
    if st!='sing':
        for i,x in enumerate(run):
            for ins in(['vln','flute'] if st not in('heavy',) else ['cello','horn']):n(ins,x+key+(0 if ins!='flute' else 12),i*.25,.24,52+i*8)
    else:
        for i,x in enumerate([62,66,69,74,78,81]):n('harp',x+key,i*.33,1.5,56+i*5)
    for i in range(12):n('timp',38+key+(12 if key<0 else 0),i/6,.16,34+i*6)
    n('dr',49,1.15,1.4,38,True)
    # the blow
    for ins in(['horn','tbn','vln','tuba'] if big else ['horn','vln']):
        for x in CH[har[0]][:3 if ins=='tuba' else 4][:1 if ins=='tuba' else 4]:n(ins,x+key,2,1.2 if ins!='vln' else 1.8,96)
    n('dr',49,2,3,112 if big else 88,True);n('taiko',45,2,1,118);n('timp',38+key+(12 if key<0 else 0),2,1,110)
    # the tune
    t=2.
    for x,d in mel:
        for i,ins in enumerate(lead):
            o={'horn':-12,'horn2':-5,'tbn':-12,'cello':-24,'glock':12,'cel':12,'picc':12,'gtr':-12,'choir':0,'bell':0,'ooh':0,'pan':0}.get(ins,0)
            if ins=='bell' and d<1.5:continue
            n(ins,x+key+o,t,d*.96,{'glock':64,'picc':74,'bell':84,'choir':100,'ooh':88}.get(ins,102 if i==0 else 86))
        if st in('march','full') and d>=1:   # a second voice, a third or a sixth below
            h=CH[har[int((t-2)//2)]];m=max([y+12*k for y in h for k in(0,1,2) if y+12*k<x-2] or [x-12]);n('tpt' if st=='march' else 'horn',m+key,t,d*.95,84)
        t+=d
    # what is underneath
    for b,hn in enumerate(har):
        h=CH[hn];t=2+b*2
        for x in h[:2]:n('contra',x+key-(12 if x>47 else 0),t,1.95,88)
        for ins in bed:
            if ins in('choir','ooh','cello','vln','horn','trem','contra'):
                for x in h[1:]:n(ins,x+key+(12 if ins in('vln','trem') else 0),t,2.02,{'choir':84,'trem':74}.get(ins,68))
            elif ins=='harp':
                for i in range(8):n(ins,[h[1],h[2],h[3],h[1]+12,h[2]+12,h[3]+12,h[2]+12,h[3]][i]+key,t+i*.25,.8,74)
            elif ins=='pizz':
                for i in range(4):n(ins,h[[0,2,1,3][i]]+key+12,t+i*.5,.3,88)
            elif ins=='gtr2':
                for i in range(6):
                    for j,x in enumerate(h[1:]):n(ins,x+key+12,t+[0,.5,.75,1,1.5,1.75][i]+j*.02,.4,66+(i%3==0)*18)
            elif ins=='mel':
                for i in range(8):n('dr',[75,70][i%2],t+i*.25,.1,60+(i%4==0)*24,True)
        pat={'gallop':[0,.5,.75,1,1.5,1.75],'march':[0,.5,1,1.25,1.5,1.75],'heavy':[0,1,1.5],'full':[0,.5,.75,1,1.5,1.75],'walk':[0,1],'play':[0,.75,1.5],'hall':[0,1.5],'wind':[0,.5,1,1.5],'sea':[0],'sing':[0]}[st]
        for i,p in enumerate(pat):n('taiko',45 if i==0 else 50,t+p,.5,(98 if i==0 else 74)*(1 if big or st=='gallop' else .72))
        if st in('march','full'):
            for i in range(8):n('dr',38,t+i*.25,.1,30+(i%4==0)*26,True)
        if b==2:n('dr',49,t,2,64,True)
    # the last chord: everybody
    for x in range(8):n('timp',38+key+(12 if key<0 else 0),9+x/8,.12,50+x*8)
    last=[50,57,62,66,69,74]
    for ins in set(lead+bed+['vln','horn']+(['tpt','tbn'] if big else []))-{'mel','pizz','gtr2','glock','bell','picc','gtr'}:
        for x in(last if ins in('vln','choir','harp','trem') else last[2:5] if ins not in('cello','contra','tbn') else last[:2]):n(ins,x+key,10,3.4,96 if ins!='choir' else 110)
    n('bell',74+key,10,4,80);n('dr',49,10,4,100 if big else 74,True);n('taiko',43,10,1,116);n('timp',38+key+(12 if key<0 else 0),10,1.5,108)
    mf=mido.MidiFile(ticks_per_beat=TB);chn=0
    for (ins,dr),L in ev.items():
        tr=mido.MidiTrack();mf.tracks.append(tr)
        if dr:c=9
        else:
            c=chn;chn+=1
            if chn==9:chn=10
            if c>15:c=15
        if len(mf.tracks)==1:tr.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(BPM)))
        if not dr:tr.append(mido.Message('program_change',channel=c,program=pr(ins)))
        pan={'vln':44,'flute':52,'horn':80,'tpt':74,'tbn':92,'cello':88,'contra':84,'harp':36,'choir':64,'gtr':50,'gtr2':96,'trem':40,'picc':48,'pizz':50}.get(ins,64)
        tr.append(mido.Message('control_change',channel=c,control=10,value=pan));tr.append(mido.Message('control_change',channel=c,control=91,value=92))
        es=[]
        for t,d,x,v in L:es+= [(int(t*TB),1,x,v),(int((t+d)*TB),0,x,0)]
        now=0
        for t,on,x,v in sorted(es):tr.append(mido.Message('note_on' if on else 'note_off',channel=c,note=x,velocity=v,time=t-now));now=t
    d=tempfile.mkdtemp();m=d+'/a.mid';mf.save(m)
    subprocess.run(['fluidsynth','-ni','-q','-g','.5','-R','1','-C','1','-r','44100','-o','synth.reverb.room-size=0.75','-o','synth.reverb.level=0.6','-F',d+'/a.wav',SF,m],check=True,capture_output=True)
    os.makedirs('art/nam/cues',exist_ok=True);o=f'art/nam/cues/{name}.mp3'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',d+'/a.wav','-t','6.2','-af','highpass=f=32,acompressor=threshold=-20dB:ratio=2.5:attack=12:release=180:makeup=2,loudnorm=I=-15:TP=-1.5:LRA=11,afade=t=out:st=4.9:d=1.3','-ar','44100','-b:a','112k',o],check=True)
    return base64.b64encode(open(o,'rb').read()).decode()
if __name__=='__main__':
    R={k:cue(k,q) for k,q in Q.items()}
    open('src/namcue.js','w').write('/* made by tools/nam_summon_music.py: the entrances of those who come when you call */\nconst NMCUE='+json.dumps({k:'data:audio/mpeg;base64,'+v for k,v in R.items()})+';\n'
"""const NMCUEB={};function nmCueLoad(){if(!AU.c)return;for(const k in NMCUE)if(!NMCUEB[k]){NMCUEB[k]=1;try{const b=atob(NMCUE[k].split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);AU.c.decodeAudioData(u.buffer,q=>{NMCUEB[k]=q},()=>{NMCUEB[k]=0})}catch(e){NMCUEB[k]=0}}}
/* the place's own music steps back while they come in, and returns */
function nmCue(k){const q=NMCUEB[k];if(!AU.c||AU.muted)return true;if(!q||q===1||q===0){nmCueLoad();return false}const c=AU.c,t=c.currentTime,s=c.createBufferSource(),g=c.createGain();s.buffer=q;g.gain.value=.62;s.connect(g);g.connect(AU.m);s.start(t);
  if(AU.mus){const m=AU.mus.gain,v=AU.musV||m.value;m.cancelScheduledValues(t);m.setValueAtTime(m.value,t);m.linearRampToValueAtTime(v*.1,t+.25);m.setValueAtTime(v*.1,t+4.1);m.linearRampToValueAtTime(v,t+5.4)}nmCue.last=k;return true}
""")
    print({k:len(v)//1024 for k,v in R.items()})
