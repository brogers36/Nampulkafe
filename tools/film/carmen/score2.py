# the same score, arranged for piano and violin
src=open('score.py').read();exec(src[:src.index("GA={")])
old=E[:];E.clear()
SOLO=[]
for i,t,d,m,v,p,g in old:
    if i in('hn','ch','tr'):continue                 # no horn, no choir, no tremolo
    if i=='st':
        if t<12:continue                             # the opening is piano alone
        E.append(('en',t,d,m,v*(.42 if t<128 or t>=250 else .55),p,0));continue
    if i=='ce':
        if 16<=t<28:E.append(('pn',t,d+.6,m+12,v*1.05,.05,0));E.append(('pn',t,d+.6,m,v*.6,-.05,0));continue   # the piano sings first
        E.append(('v1',t,d,m,v*(1.0 if v>.5 else 1.15),-.12,g));continue
    if i=='sm':E.append(('v1' if (100<=t<132 or 52<=t<64 or 191<t<214) and p<=0 else 'v2',t,d,m,v*(1 if m<82 else .8),p,g));continue
    if i=='hp':E.append(('pn',t,3,m,v*(.55 if v<.25 else .9),p,0));continue
    if i=='nc':v*=.45
    if i=='ti':v*=.5
    if i=='pn':v*=1.12
    E.append((i,t,d,m,v,p,g))
def add(inst,bar,line,v,o=0,p=0):
    t=bar*4.
    for a,d in line:
        if a!='-':E.append((inst,t,d+(.7 if inst=='pn' else 0),n(a)+12*o,v,p,0))
        t+=d
# piano takes the tune with the violin where it is biggest, in octaves; and answers it where it is quiet
for j,i in enumerate(sea):add('pn',32+j,A[i],.62+.02*j,1,.15);add('pn',32+j,A[i],.5,0,.1)
for i in range(6):add('pn',54+i,M[i],.62,1,.15);add('pn',54+i,M[i],.5,0,.1)
for i in range(2,7):add('pn',24+i,Bm[i],.40,0,.1)
for b,l in ((17,'-:3 F5:.5 G5:.5'),(19,'-:2 C5:.5 E5:.5 G5:1'),(21,'-:2 A5:.5 F5:.5 D5:1'),(23,'-:1 A4:.5 C#5:.5 E5:.5 A5:1.5'),(40,'-:3 F5:.5 D5:.5'),(42,'-:2 C5:.5 E5:.5 C5:1'),(44,'-:2.5 D5:.5 F5:1'),(63,'-:2 D5:.5 G5:.5 B5:1'),(66,'-:2 D5:.5 B4:.5 G4:1')):add('pn',b,P(l),.34,0,.15)
# octaves in the left hand under the full passages
for b in list(range(26,39))+list(range(53,60)):
    c=(chA[sea[b-32]] if 32<=b<39 else chB[b-24] if b<32 else 'A' if b==53 else chM[b-54]);k=n(C[c][0]);k=k if k>=33 else k
    E.append(('pn',b*4.,4,k,.55,-.2,0));E.append(('pn',b*4.,4,k+12,.42,-.2,0));E.append(('pn',b*4+2.,2.2,k+12,.36,-.2,0))
open('score2.txt','w').write('\n'.join('%s %.4f %.4f %.3f %.4f %.3f %.3f'%(i,t,d,m,v,max(-1,min(1,p)),g) for i,t,d,m,v,p,g in E));print(len(E))
