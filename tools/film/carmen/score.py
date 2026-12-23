import re,sys,math
E=[];BAR=4.0
nm={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def n(s):
    m=re.match(r'([A-G])([#b]?)(\d)',s);return 12*(int(m[3])+1)+nm[m[1]]+{'#':1,'b':-1,'':0}[m[2]]
def ev(i,t,d,m,v,p=0,g=0):E.append((i,t,d,n(m) if isinstance(m,str) else m,v,p,g))
def mel(inst,bar,line,v,oct=0,pan=0,leg=1.02,dyn=None):
    t=bar*BAR;prev=0
    for k,(a,d) in enumerate(line):
        if a!='-':
            m=n(a)+12*oct;vv=v*(1.08 if d>=2 else .95)*(dyn(t) if dyn else 1);ev(inst,t+(.01*((k*7)%3)),d*leg,m,vv,pan,prev if prev and abs(prev-m)<=9 else 0);prev=m
        else: prev=0
        t+=d
P=lambda s:[(a,float(d)) for a,d in (x.split(':') for x in s.split())]
A=[P(x) for x in ['A4:1 F5:2 E5:.5 D5:.5','D5:3 C5:.5 Bb4:.5','A4:1 C5:2 Bb4:.5 A4:.5','G4:3 A4:.5 Bb4:.5','Bb4:1 G5:2 F5:.5 E5:.5','F5:2 D5:1 A4:1','E5:2 D5:1 Bb4:1','D5:1 C#5:3']]
Bm=[P(x) for x in ['D5:1.5 F5:1.5 Bb5:1','G5:2.5 F5:.5 E5:1','C5:1 E5:1 A5:2','F5:3 E5:.5 D5:.5','D5:1 F5:1 Bb5:2','C6:1.5 Bb5:.5 A5:1 G5:1','A5:3 F5:1','E5:2 C#5:2']]
M=[P(x) for x in ['A4:1 F#5:2 E5:.5 D5:.5','D5:3 C#5:.5 B4:.5','B4:1 D5:2 C#5:.5 B4:.5','A4:3 B4:.5 C#5:.5','B4:1 G5:2 F#5:.5 E5:.5','F#5:2 A5:2','B5:2 A5:1 G5:1','F#5:1 E5:3']]
# chords: bass, tenor/alto/soprano pad, arpeggio
C={'Dm':('D2','D3 A3 D4 F4','D3 A3 D4 F4 A4 F4 D4 A3'),'Bb':('Bb1','Bb2 F3 D4 F4','Bb2 F3 Bb3 D4 F4 D4 Bb3 F3'),'F':('F2','F3 A3 C4 F4','F2 C3 A3 C4 F4 C4 A3 C3'),'C/E':('E2','E3 G3 C4 E4','E2 C3 G3 C4 E4 C4 G3 C3'),
 'Gm':('G2','G3 Bb3 D4 G4','G2 D3 Bb3 D4 G4 D4 Bb3 D3'),'Dm/F':('F2','F3 A3 D4 A4','F2 D3 A3 D4 F4 D4 A3 D3'),'Eo':('G2','G3 Bb3 D4 E4','G2 E3 Bb3 D4 E4 D4 Bb3 E3'),'A':('A1','A2 E3 A3 C#4','A2 E3 A3 C#4 E4 C#4 A3 E3'),'Asus':('A1','A2 E3 A3 D4','A2 E3 A3 D4 E4 D4 A3 E3'),
 'C':('C2','C3 G3 C4 E4','C3 G3 C4 E4 G4 E4 C4 G3'),'Am':('A1','A2 E3 C4 E4','A2 E3 A3 C4 E4 C4 A3 E3'),
 'D':('D2','D3 A3 D4 F#4','D3 A3 D4 F#4 A4 F#4 D4 A3'),'Bm':('B1','B2 F#3 D4 F#4','B2 F#3 B3 D4 F#4 D4 B3 F#3'),'G':('G2','G3 B3 D4 G4','G2 D3 B3 D4 G4 D4 B3 D3'),'D/F#':('F#2','F#3 A3 D4 A4','F#2 D3 A3 D4 F#4 D4 A3 D3'),'Em':('E2','E3 B3 D4 G4','E2 B2 G3 B3 D4 B3 G3 B2'),'G/A':('A1','A2 E3 B3 D4','A2 E3 A3 D4 G4 D4 A3 E3')}
def pad(b,c,v,oct=0,ln=1,inst='st',only=None):
    bs,vo,_=C[c];vs=vo.split()
    ev(inst,b*BAR,BAR*ln,n(bs)+(0 if n(bs)>=33 else 12),v*1.05,.35)
    for k,x in enumerate(vs[1:] if only is None else vs[only:]): ev(inst,b*BAR,BAR*ln,n(x)+12*oct,v*.8,[-.5,-.15,.3,.1][k%4])
def arp(b,c,v,div=8,oct=0,inst='pn'):
    a=C[c][2].split();step=BAR/div
    for k in range(div):
        t=b*BAR+k*step
        if inst=='pn':ev('pn',t+.004*(k%3),min(BAR*(b+1)-t+.15,3),n(a[k%8])+12*oct,v*(1.12 if k==0 else .8+.12*math.sin(k)),-.25+.5*(k%8)/8)
        else:ev('hp',t,2,n(a[k%8])+12+12*oct,v,.3)
    if inst=='pn':ev('pn',b*BAR,4,n(C[c][0]),v*.9,-.2)
chA=['Dm','Bb','F','C/E','Gm','Dm/F','Eo','A'];chB=['Bb','C','Am','Dm','Bb','C','F','A'];chM=['D','Bm','G','D/F#','Em','D/F#','G','G/A']
# ---- 0-2 intro
ev('st',0.3,12,n('D2'),.45,0);ev('st',2,10,n('A2'),.32,.3);ev('st',4,8,n('D5'),.16,-.4)
for t,m,v in [(1,'D4',.35),(2,'A4',.38),(4,'F5',.42),(5.5,'E5',.3),(6,'D5',.34),(8,'A3',.3),(9,'D4',.3),(10,'E4',.32)]:ev('pn',t,4,n(m),v,0)
ev('nw',0,14,0,.10)
# ---- I
arp(3,'Dm',.36)
for i in range(8):arp(4+i,chA[i],.36);pad(4+i,chA[i],.20 if i<3 else .30,only=2 if i<4 else None)
for i in range(8):mel('ce',4+i,A[i],.62,-1,-.15)
arp(12,'Dm',.34);pad(12,'Dm',.26)
for i,c in enumerate(['Gm','Bb','A']):
    arp(13+i,c,.34+.05*i,oct=0);pad(13+i,c,.36+.12*i)
mel('sm',13,P('D5:2 G5:2'),.34);mel('sm',14,P('F5:3 D5:1'),.40);mel('sm',15,P('E5:2 C#5:2'),.52)
ev('nc',58.5,6.6,0,.16);ev('tr',60,4,n('A3'),.35,-.3);ev('tr',60,4,n('E4'),.32,.3)
for k in range(10):ev('ti',62+k*.2,1,n('A2'),.12+.05*k,.1)
ev('nf',14,38,0,.05)
# ---- II : violin, cold and high; harp
ev('ti',64,3,n('D2'),.6,.1)
for i in range(8):
    b=16+i;pad(b,chA[i],.32+.02*i);arp(b,chA[i],.17,inst='hp');ev('pn',b*BAR,4,n(C[chA[i]][0])+12,.3,-.2)
    mel('ce',b,A[i],.44,0,.2);
    if i>=4:mel('sm',b,A[i],.26,0,-.3)
ev('nw',64,64,0,.13)
# letter: B, soaring
for i in range(8):
    b=24+i;v=[.42,.50,.58,.60,.62,.70,.62,.50][i];pad(b,chB[i],v);arp(b,chB[i],.34+.02*i,div=8);mel('sm',b,Bm[i],v*.95,0,-.25);mel('sm',b,Bm[i],v*.6,-1,.25)
    if i>=2:ev('ch',b*BAR,3.6,n(C[chB[i]][1].split()[3])+12*(0 if i%2 else 0),.30+.03*i,0)
ev('nc',102,6.5,0,.14);ev('ti',107.6,3,n('A2'),.4,0)
for t in (104,112):ev('ti',t,3,n('D2'),.5,0)
for t,m in [(114.2,'A5'),(114.6,'D6'),(115,'F6'),(115.5,'A6')]:ev('hp',t,2,n(m),.32,.2)
# seasons: theme, whole orchestra
sea=[0,1,2,3,4,6,7]
for j,i in enumerate(sea):
    b=32+j;v=[.62,.64,.68,.70,.80,.84,.88][j];pad(b,chA[i],v);arp(b,chA[i],.44,div=16 if j>=4 else 8);mel('sm',b,A[i],v,0,-.25);mel('sm',b,A[i],v*.62,1,-.4);mel('ce',b,A[i],v*.6,-1,.2)
    ev('ch',b*BAR,3.7,n(C[chA[i]][1].split()[3]),.42+.04*j,0);ev('ch',b*BAR,3.7,n(C[chA[i]][1].split()[2]),.36+.04*j,.2);ev('hn',b*BAR,3.7,n(C[chA[i]][1].split()[1]),.4+.05*j,.4)
    ev('ti',b*BAR,3,n(C[chA[i]][0]) if n(C[chA[i]][0])>=33 else n(C[chA[i]][0])+12,.5+.05*j,0);
ev('nc',122.5,6.7,0,.2);ev('nc',146,9.6,0,.26)
for k in range(20):ev('ti',152+k*.2,1,n('A2'),.10+.035*k,.1)
# ---- III rain, alone
ev('nr',154.5,34,0,.045)
for j in range(6):
    b=39+j;arp(b,chA[j],.27,div=4);mel('ce',b,A[j],.56,-1,-.1)
    if j>=2:pad(b,chA[j],.20+.02*j,only=2)
# three things
for j,c in enumerate(['Bb','C','Asus']):arp(45+j,c,.26+.05*j,inst='hp');pad(45+j,c,.30+.06*j);ev('pn',(45+j)*4,4,n(C[c][0]),.35)
for j,m in enumerate(['F5','G5','A5']):ev('pn',180+3*j,3,n(m),.42,.1);ev('hp',180+3*j,3,n(m)+12,.3,.1)
ev('ch',186,5,n('A4'),.22)
# he walks: almost nothing
ev('sm',191.5,9,n('A5'),.13,-.3);ev('st',192,8,n('D2'),.22,.2)
t=192.0;k=0
while t<200:ev('hb',t,.5,0,.36+.05*k);ev('hb',t+.28,.5,0,.24+.04*k);k+=1;t+=1.0 if t<197 else .85
# his words: piano
for j,c in enumerate(['Bb','C','Gm','A']):arp(50+j,c,.28+.05*j,div=8);pad(50+j,c,.16+.12*j,only=2 if j<2 else None)
mel('pn',50,P('D5:1.5 F5:1.5 Bb5:1'),.40);mel('pn',51,P('G5:2.5 F5:.5 E5:1'),.42);mel('sm',52,P('D5:1 G5:2 A5:1'),.40);mel('sm',53,P('Bb5:1 A5:1 G5:1 E5:1'),.56)
ev('nc',210.5,6.8,0,.26)
for k in range(12):ev('ti',213.6+k*.2,1,n('A2'),.14+.05*k,.1)
# ---- D major
for i in range(8):
    b=54+i;v=[.92,.80,.76,.90,.98,1.0,.70,.52][i];pad(b,chM[i],v*.85);arp(b,chM[i],.46*v,div=16 if i<6 else 8)
    mel('sm',b,M[i],v*.95,0,-.25);mel('ce',b,M[i],v*.6,-1,.2)
    if i<6:mel('sm',b,M[i],v*.5,1,-.4)
    ev('ch',b*BAR,3.7,n(C[chM[i]][1].split()[3]),.55*v,0);ev('ch',b*BAR,3.7,n(C[chM[i]][1].split()[2]),.45*v,.2);ev('hn',b*BAR,3.7,n(C[chM[i]][1].split()[1]),.7*v,.4)
    if i<6:m=n(C[chM[i]][0]);ev('ti',b*BAR,3,m if m>=33 else m+12,.72*v,0)
ev('nc',226,7,0,.2);ev('ti',234,2,n('A2'),.5);ev('ti',235,2,n('A2'),.6)
# the wink: harp sweep up
for k,m in enumerate('D4 E4 F#4 A4 B4 D5 E5 F#5 A5 B5 D6 E6 F#6 A6'.split()):ev('hp',245.3+k*.045,2,n(m),.26+.01*k,-.4+.06*k)
# the door
for j,c in enumerate(['D','G','D/F#']):arp(62+j,c,.34-.04*j);pad(62+j,c,.34-.05*j)
mel('ce',62,P('F#4:3 E4:.5 D4:.5'),.5);mel('ce',63,P('D4:1 B3:2 A3:1'),.46);mel('ce',64,P('A3:3 -:1'),.42)
# coda
for j,c in enumerate(['Bm','G','G/A']):arp(65+j,c,.27);pad(65+j,c,.26)
mel('ce',65,P('A3:1 F#4:2 E4:.5 D4:.5'),.52);mel('ce',66,P('D4:3 C#4:.5 B3:.5'),.48);mel('ce',67,P('B3:1 G4:2 E4:1'),.48)
pad(68,'D',.30,ln=1.9);mel('ce',68,P('F#4:4.5'),.46);ev('sm',272,7,n('D6'),.12,-.3);ev('ch',272,6,n('A4'),.24)
for t,m in [(272,'D3'),(272.5,'A3'),(273,'D4'),(273.5,'F#4'),(274,'A4'),(275,'D5'),(276,'F#5'),(277.2,'A5')]:ev('pn',t,6,n(m),.30,0)
GA={'st':.62,'sm':1.25,'ce':1.35,'pn':.95,'hp':7.0,'ch':2.0,'hn':2.0,'ti':.75,'nc':.7,'hb':1.0}
E=[(i,t,d,m,v*GA.get(i,1),p,g) for i,t,d,m,v,p,g in E]
open('score.txt','w').write('\n'.join('%s %.4f %.4f %.3f %.4f %.3f %.3f'%(i,t,d,(m),v,max(-1,min(1,p)),g) for i,t,d,m,v,p,g in E));print(len(E))
