from comp import *
from comp import _im
MW=3.2                                              # closeness of the portraits
A1="Feypienew fentreke che 'Rume küme adngerkey feychi dewmalfilu tüfachi awkantun' pingerken.";A2='Pewmangele pepi kimnieafiñ kiñe antü.'
B1='Feymu mülepan kuyfi mew ñi kintuafiel faw püle tati.';B2='"\'Na küme lonko nierkey" pikeenew kom pu che. "Ñi nge ta lafken kechiley" pingeken tati.';B3='Müley ñi kimnieafiel. Müley ñi leliñmayafiel feychi nge...';B4='Re rakiduamfiel mew müten, pürümpürümkey ñi piwke.'
C1='Wiñoturken Kuyfi Mapu mew.';C2='Epe tripaenew tañi püllü tañi kimnieafiel feychi dewmafilu fachi awkantun.';C3='Pefili, ñamngean feychi kallfü nge mew trokin...'
D1="'Kiñe domo rume kümengelu pemekeymew' pingen.";D2='Eymi am ta feychi domo?';D3='Iñche dewmafiñ fachi awkantun.'
E1='May! Iñche ürke tati!';E2='Küpange ñi ruka mew mi kimnieafiel ñi reñmawen.';E3='Eymi iñchiw tayu ayünüwafiel wangelen wenu mapu mew wirintungey.'
def lag():
    return pre('lag','a/kb08_lagoon.png',1.6)
HOUSE='/home/claude/Nampulkafe/art/nam/cand/carmen_house_brandon.png'
def house(b):return pre('house%d'%b,HOUSE,b,(262,352,536,302))
# each shot: t = seconds since the film began, u = seconds since the shot began
def s_open(t,u):
    f=cam(lag(),.5,.40,1.02+.012*u);f=grade(f,(.72,.78,.95));stars(f,t,150,.8,.40);person(f,'back',W*.5,H*.86,300,(.50,.56,.80),t=t,rim=(1,(60,70,90)));f=vig(f,.8)
    if u>3:
        op=sm((u-3)/1.6)*sm((11.6-u)/1.2);s=text([('Carmen ñi kintumekefiel ñi ayün','SemiBold',112,IV,2),('Kewün Newen  ·  Kuyfi Mapu  ·  Ñampulkafe','Regular',50,(222,206,170),2)],gap=1.2);over(f,s,0,H*.30-s.shape[0]/2,op)
    k=sm(u/2.5);return cv2.convertScaleAbs(f,alpha=k)
def s_c1(t,u):
    f=cam(pre('ev',KY+'bg_ed_lof_evening.png'),.5+.012*u,.45,1.10+.01*u);f=embers(f,t,40,.55,.8);f=vig(grade(f,(.78,.74,.80)),.7);return card(f,t,12.5,16.6,'I','Kewün Newen')
def s_k1(t,u):
    e=sm(u/12);f=clip('k1',u,lerp(440,350,e),lerp(230,262,e),lerp(1.25,2.55,e));f=grade(f,(1.12,1.06,1.06),(4,3,4));f=light(f,W*lerp(.72,.93,e),H*.5,520,(110,62,20),.55);f=vig(dim(f),.6);return capt(f,t,19,27.6,es='Carmen Lienkura sigue revolviendo una olla vacía.')
def s_close1(t,u):
    f=cam(pre('ev6',KY+'bg_ed_lof_evening.png',9),.42+.006*u,.5,1.22);f=grade(f,(.70,.60,.66));f=light(f,W*.86,H*.86,700,(255,120,40),.30+.04*math.sin(t*9)+.03*math.sin(t*5.3))
    person(f,'soft',W*.5,H*1.62+4*u,1500+10*u if 0 else 1560,(.94,.80,.76),t=t,shadow=False,blinkseed=1.2,rim=(1,(120,64,24)));f=embers(f,t,34,.62);f=vig(dim(f),.65);f=capt(f,t,29,36.4,A1);return capt(f,t,37.2,43.8,A2)
def s_k2(t,u):
    f=clip('k2',u,365,250,2.7+.03*u);f=grade(f,(1.12,1.06,1.06),(4,3,4));f=light(f,W*.96,H*.5,520,(110,62,20),.5);f=vig(dim(f),.6);f=capt(f,t,44.4,47.9,'Küla maki eluaen.','«Me vas a dar tres maki.»');return capt(f,t,48.2,51.8,'Küla maki elueyu.','«Te doy tres maki.»')
def s_wait1(t,u):
    f=cam(lag(),.5,.42,1.30-.022*u);f=grade(f,(.85,.88,1.05));stars(f,t,190,1,.42);person(f,'back',W*.40,H*.90,470,(.56,.62,.86),t=t,rim=(1,(80,92,120)))
    p=(u-2.6)/1.1
    if 0<p<1:
        x,y=lerp(W*.85,W*.55,p),lerp(H*.14,H*.34,p);o=f.copy();cv2.line(o,(int(x),int(y)),(int(x+150*(1-p*.3)),int(y-66)),(255,246,230),3,cv2.LINE_AA);k=math.sin(p*math.pi);f=cv2.addWeighted(o,.8*k,f,1-.8*k,0);bigstar(f,x,y,9,k)
    return vig(f,.7)
def tunnel(t,u,T,walk=True,back=False):
    s=pre('pass',KY+'bg_passage.png');e=u/T;z=1.02*math.exp(1.05*e) if not back else 1.02*math.exp(1.05*(1-e));cx,cy=.728,.50;h,w=s.shape[:2];k=W/w*z;ang=2.2*math.sin(u*.5)
    M=cv2.getRotationMatrix2D((cx*w,cy*h),ang,k);M[0,2]+=W*.5-cx*w;M[1,2]+=H*.47-cy*h;f=cv2.warpAffine(s,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT);f=grade(f,(.72,.70,.84));f=light(f,W*.5,H*.47,420+60*math.sin(t*2),(190,150,240),.35)
    n=['back','b1','b2','b3'];hh=lerp(620,170,sm(e)) ;hh=round(hh/6)*6;i=int(u*5)%4;person(f,['b1','back','b3','back'][i],W*.5,H*lerp(.98,.62,sm(e))+(-5 if i%2 else 0),hh,(.74,.68,.86),t=t,shadow=False,breath=0,op=1-.9*sm((e-.80)/.2))
    for q in dots(33,90):
        p=(q[2]+t*.35*(1+q[3]))%1;a=q[0]*6.283;r=(p**2)*1200+20;disc(f,W*.5+math.cos(a)*r,H*.47+math.sin(a)*r*.7,1+3*p,(255,240,250),.7*p)
    return vig(f,.75)
def s_t1(t,u):f=tunnel(t,u,8.6);return card(f,t,63.4,68.2,'II','Kuyfi Mapu',.30)
def s_y1(t,u):
    e=sm(u/9);f=clip('y1',u,lerp(420,352,e),lerp(200,150,e),lerp(1.2,2.5,e));f=grade(f,(.90,.96,1.10));f=snow(f,t,120,50);f=vig(dim(f),.6);return capt(f,t,69.6,75.8,B1)
SN=(.86,.90,1.02)
def s_close2(t,u):
    f=cam(pre('sm8',KY+'bg_k_snow_mount.png',8),.60-.005*u,.48,1.2);f=grade(f,(.74,.82,.98));f=snow(f,t,70,46,.7,3);person(f,'soft',W*.5,H*1.62,1560,SN,t=t,shadow=False,blinkseed=2.4,rim=(-1,(40,52,70)));f=snow(f,t,90,60);f=vig(dim(f),.6);f=capt(f,t,76.6,84.2,B2);return capt(f,t,84.9,91.6,B3)
def s_side2(t,u):
    f=cam(pre('sl5',KY+'bg_k_snow_lake.png',4),.42+.006*u,.5,1.2);f=grade(f,(.78,.86,1.0));person(f,'side',W*.66,H*1.42,1300,SN,t=t,shadow=False,rim=(-1,(60,74,96)));f=snow(f,t,130,70);f=vig(dim(f),.6);return capt(f,t,92.3,98.2,B4)
def s_y2(t,u):
    f=clip('y2',u,400,338,2.05+.03*u);f=grade(f,(.90,.96,1.10));f=snow(f,t,110,60);f=vig(dim(f),.6);return capt(f,t,98.9,103.4,es='Dejas la chillka de Carmen sobre la piedra.',top=1)
def letter(f,x,y,s,rot,tilt,op=1):
    c,si=math.cos(rot),math.sin(rot);ty=math.cos(tilt);P=lambda a,b:[(x+(a*c-b*ty*si)*s)*16,(y+(a*si+b*ty*c)*s)*16]
    q=np.int32([P(-1,-.68),P(1,-.68),P(1,.68),P(-1,.68)]);sh=.72+.28*abs(ty);o=f.copy()
    cv2.fillPoly(o,[q],tuple(int(v*sh) for v in (206,232,246)),cv2.LINE_AA,4);cv2.polylines(o,[q],True,(60,84,110),max(1,int(s*.018)),cv2.LINE_AA,4)
    if s>7:
        for a,b in (((-1,-.68),(0,.12)),((1,-.68),(0,.12))):cv2.line(o,tuple(np.int32(P(*a))),tuple(np.int32(P(*b))),(96,128,156),max(1,int(s*.03)),cv2.LINE_AA,4)
        cv2.circle(o,tuple(np.int32(P(0,.12))),int(s*.15*16),(44,44,176),-1,cv2.LINE_AA,4)
    if op<1:o=cv2.addWeighted(o,op,f,1-op,0)
    f[:]=o
def s_fly(t,u):
    e=sm(u/11.5);f=cam(pre('sl',KY+'bg_k_snow_lake.png'),lerp(.36,.60,e),lerp(.62,.40,e),lerp(1.45,1.08,e));f=grade(f,(.84,.91,1.06));f=light(f,W*.60,H*.30,700,(120,130,150),.25+.2*e)
    p=min(1,u/10.2);q=p**.8;x=W*(.22+.50*q)+math.sin(u*1.5)*150*(1-p);y=H*(.80-.42*q)+math.sin(u*2.1+1)*95*(1-p);s=lerp(170,3.2,min(1,p**.62))
    for k in range(5):disc(f,x-34*(k+1)*(1-p)-8,y+22*(k+1)*(1-p),2.4*(1-p)+.8,(255,252,246),.45*(1-k/5))
    letter(f,x,y,s,-.35+.55*math.sin(u*1.7),u*2.6,1-sm((p-.9)/.1));bigstar(f,x,y,5,sm((p-.88)/.1)*(1-sm((u-10.4)/1)));f=snow(f,t,190,170);f=vig(dim(f),.55);return capt(f,t,105,112.6,es='El viento la levanta y la lleva sobre el hielo, lejos, hasta que no se ve.')
def ice():
    if 'ice' not in _im:
        s=pre('icebase',KY+'bg_k_snow_lake.png',5,(330,210,700,250))[:, :];s=cv2.resize(s,(W,H));r=np.random.default_rng(4);fr=np.zeros((H,W),np.float32)
        for k,(a,b) in enumerate(((14,.5),(40,.3),(130,.2),(420,.12))):fr+=cv2.resize(r.random((int(a*.56)+1,a)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)*b
        fr=(fr-fr.min())/(fr.max()-fr.min());b=s.astype(np.float32)*.55+np.array([150,128,104])*.45;b=b*(.72+.55*fr[...,None]);o=b.clip(0,255).astype(np.uint8)
        for k in range(16):                         # cracks in the ice
            x,y=r.random()*W,r.random()*H;a=r.random()*6.3;c=o.copy()
            for j in range(22):
                a+=(r.random()-.5)*.8;x2,y2=x+math.cos(a)*42,y+math.sin(a)*30;cv2.line(c,(int(x),int(y)),(int(x2),int(y2)),(252,246,238),1 if j>8 else 2,cv2.LINE_AA);x,y=x2,y2
            o=cv2.addWeighted(c,.5,o,.5,0)
        _im['ice']=o;_im['frost']=fr
    return _im['ice'],_im['frost']
def frost(f,mask,p,op=1):                           # letters that grow like frost: mask float 0..1, p 0..1
    fr=_im['frost'];g=np.clip((p*1.5-fr-.15)*5,0,1)*mask;gl=cv2.resize(cv2.GaussianBlur(cv2.resize((g*255).astype(np.uint8),(W//4,H//4),interpolation=cv2.INTER_AREA),(0,0),7),(W,H));f=cv2.add(f,cv2.merge([cv2.convertScaleAbs(gl,alpha=.75*op),cv2.convertScaleAbs(gl,alpha=.62*op),cv2.convertScaleAbs(gl,alpha=.5*op)]))
    a=(g*255*op).astype(np.uint8);return over(f,np.dstack([np.full((H,W),255,np.uint8),np.full((H,W),253,np.uint8),np.full((H,W),248,np.uint8),a]),0,0)
def mask(k,s,w,sz,y,tr=0):
    if k not in _im:
        i=Image.new('L',(W,H),0);d=ImageDraw.Draw(i);ft=fnt(w,sz);tw=ft.getlength(s);d.text(((W-tw)/2,y),s,font=ft,fill=255);_im[k]=np.array(i).astype(np.float32)/255
    return _im[k]
def s_ice(t,u):
    b,_=ice();f=b.copy();f=grade(f,(.62,.70,.84));f=light(f,W*.5,H*.42,760,(90,110,140),.35);f=frost(f,mask('m1','Pewayu','SemiBoldItalic',300,250),sm((u-.7)/3.2))
    if u>4:f=frost(f,mask('m2','en el próximo juego','Italic',84,640),sm((u-4)/2.2),.85)
    M=cv2.getRotationMatrix2D((W/2,H*.45),0,1.03+.009*u);f=cv2.warpAffine(f,M,(W,H),flags=cv2.INTER_LINEAR)
    for q in dots(44,26):
        k=max(0,math.sin(t*1.4+q[2]*20))**8
        if u>1.5 and k>.05:bigstar(f,W*(.3+.4*q[0]),H*(.30+.30*q[1]),3+3*q[3],k*.8)
    f=snow(f,t,80,40,.8);return vig(f,.75)
def s_yes(t,u):
    f=cam(pre('sm8',KY+'bg_k_snow_mount.png',8),.52+.005*u,.48,1.2);f=grade(f,(.82,.86,.98),(8,5,2));f=snow(f,t,70,46,.7,3);person(f,'smile',W*.5,H*1.62,1560,(.94,.93,.98),t=t,shadow=False,blinkseed=1.6,rim=(-1,(70,66,60)));f=snow(f,t,90,60);f=vig(dim(f),.55);return capt(f,t,122.4,127.8,'Pewayu! Eymi iñchiu!','«¡Nos vamos a ver! ¡Los dos!»')
SEA=[('bg_k_snow_mount.png',(.80,.88,1.04),(.66,.72,.90)),('bg_k_spring_field.png',(.92,.98,.92),(.86,.90,.84)),('bg_k_wheat_summer.png',(1.0,.93,.82),(.95,.88,.76)),('bg_k_forest_autumn.png',(.96,.86,.80),(.92,.80,.70)),('bg_k_snow_mount.png',(.55,.64,.90),(.50,.56,.80))]
def s_season(t,u):
    D=4.0;k=min(4,int(u/D));z=1.06+.011*u
    def one(k):
        n,g,ti=SEA[k];s=grade(cam(pre('sea'+n,KY+n),.5,.52,z),g);person(s,'back',W*.5,H*.885,440+0*u,ti,t=t,rim=(1,(46,42,40)))
        if k in (0,4):snow(s,t,150,60 if k==0 else 120)
        if k==1:
            for q in dots(51,46):disc(s,(q[0]*W+t*46*(.5+q[2]))%W,H*(.2+.65*q[1])+math.sin(t*1.3+q[3]*9)*24,1.6+2.6*q[4],(236,250,255),.65)
        if k==2:s=light(s,W*.80,H*.20,620,(255,190,90),.35);embers(s,t,40,.5,.7,(120,214,255))
        if k==3:
            for q in dots(52,60):
                x=(q[0]*W*1.1-t*90*(.6+q[2]))%(W*1.1);y=(q[1]*H+t*70*(.6+q[3]))%H;a=t*2.4*(q[4]+.4)+q[5]*6;o=int(7+8*q[2]);cv2.ellipse(s,(int(x),int(y)),(o,max(1,int(o*.55*abs(math.cos(a))))),math.degrees(a*.7),0,360,[(28,92,214),(34,60,176),(40,140,228)][int(q[3]*3)],-1,cv2.LINE_AA)
        return s
    f=one(k);r=u-k*D
    if k<4 and r>D-1.3:f2=one(k+1);a=sm((r-(D-1.3))/1.3);f=cv2.addWeighted(f2,a,f,1-a,0)
    f=vig(dim(f),.6);return capt(f,t,130,136.6,es='«En el próximo juego. Puedo esperar.»')
def s_t2(t,u):f=tunnel(t,u,8.6);return card(f,t,150.6,155.9,'III','Ñampulkafe',.30)
def s_n1(t,u):
    e=sm(u/9);f=clip('n1',u,lerp(430,367,e),lerp(200,282,e),lerp(1.12,2.5,e));f=grade(f,(.74,.80,.94));f=rain(f,t,110,.8);f=vig(dim(f),.65);return capt(f,t,158,163.4,C1)
def s_close3(t,u):
    f=cam(house(9),.58-.004*u,.45,1.12);f=grade(f,(.56,.62,.76));f=rain(f,t,60,.6);person(f,'soft',W*.5,H*1.62,1560,(.76,.80,.92),t=t,shadow=False,blinkseed=.4,rim=(-1,(30,38,52)));f=rain(f,t,120,1);f=vig(dim(f),.65);f=capt(f,t,164.8,172,C2);return capt(f,t,172.8,179.6,C3)
def s_three(t,u):
    k=min(2,int(u/3));r=u-3*k
    if k==0:f=clip('n2',r,331,150,2.9+.12*r);f=grade(f,(1.0,.98,.96));w='Maki.'
    elif k==1:f=clip('n3',r,lerp(400,450,sm(r/3)),190,2.7+.12*r);f=light(grade(f,(1.08,1.0,.90)),W*.2,H*.55,560,(150,80,24),.6);w='Kofke.'
    else:f=clip('n4',r,400,222,3.2+.25*r);f=grade(f,(1.0,1.0,1.1));bigstar(f,W/2,H*.49,34+5*math.sin(t*3),.85);w='Wangelen.'
    f=vig(dim(f),.75);return capt(f,t,180.3+3*k,182.95+3*k,w,fi=.45,fo=.35)
def s_n5(t,u):
    e=sm((u-.6)/6.5);f=clip('n5',u+.6,lerp(560,400,e),lerp(300,250,e),lerp(1.5,2.2,e));f=grade(f,lerp3((.80,.84,.94),(1.0,.98,.96),sm(u/9)));return vig(f,.7)
def lerp3(a,b,u):return tuple(round(lerp(x,y,u)*50)/50 for x,y in zip(a,b))
def two(t,u,sp,warm,dx=0):
    f=cam(house(5),.545,.47,1.02+.006*u);g=lerp3((.80,.80,.86),(1.02,.94,.82),warm);f=grade(f,g);f=light(f,W*.5,H*.28,800,(255,180,90),.10+.25*warm);ti=lerp3((.90,.90,.96),(1.04,.97,.90),warm)
    person(f,'side',W*.27+dx,H*1.13,900,ti,flip=True,t=t,rim=(1,(60,48,30)));person(f,'dside',W*.735-dx,H*1.13,930,ti,t=t+1,rim=(-1,(60,48,30)));return f
def motes(f,t,n=60,op=1):
    for q in dots(61,n):
        p=(q[1]+t*.045*(1+q[2]))%1;disc(f,W*q[0]+math.sin(t+q[3]*9)*34,H*(1-p),1.4+2.6*q[4],(140,220,255),op*(.3+.6*q[5])*math.sin(p*math.pi))
    return f
def s_two1(t,u):
    f=two(t,u,0,.25*sm(u/14));f=motes(f,t,30,.6);f=vig(dim(f),.6);f=capt(f,t,200.8,206,D1);f=capt(f,t,206.5,210.6,D2);return capt(f,t,211.1,215.6,D3)
def s_may(t,u):
    f=cam(house(9),.52,.45,1.12+.01*u);f=grade(f,(1.0,.90,.78));f=light(f,W*.5,H*.34,900,(255,190,100),.45*sm(u/1.0));person(f,'smile',W*.5,H*1.62-0*u,1560,(1.05,.98,.92),t=t,shadow=False,blinkseed=2.9,rim=(1,(120,86,40)))
    for k in range(9):
        q=dots(70,9)[k];p=(u-.1*k)/3.4
        if 0<p<1:bigstar(f,W*(.24+.52*q[0])+math.sin(u*2+k)*20,H*(.85-.75*p),9+9*q[1],math.sin(p*math.pi),(120,215,255))
    f=vig(dim(f),.5);return capt(f,t,216.25,219.8,E1,fi=.35)
def s_two2(t,u):f=two(t,u+14,0,.6+.4*sm(u/6),dx=26*sm(u/7));f=motes(f,t,70);f=vig(dim(f),.5);return capt(f,t,220.8,227.7,E2)
def s_sky(t,u):                                     # her line: the three times, among the stars
    f=night(t);stars(f,t,420,1)
    if 'ov' not in _im:
        yy,xx=np.mgrid[0:H,0:W];d=((xx/W-.5)/.40)**2+((yy/H-.44)/.40)**2;_im['ov']=np.clip(1.25-d,0,1).astype(np.float32)
    for a,b,g in ((0,3.2,lambda r:grade(clip('k1',6+r,350,258,2.5+.05*r),(1.05,.98,1.0))),(2.6,5.8,lambda r:s_season(t,1+r)),(5.2,8.4,lambda r:snow(grade(clip('y1',5+r,352,150,2.4+.05*r),(.9,.96,1.1)),t,80))):
        if a<u<b:
            op=sm((u-a)/.9)*sm((b-u)/.9);m=(_im['ov']*op*225).astype(np.uint8);A=cv2.merge([m,m,m]);p=g(u-a);f=cv2.add(cv2.multiply(f,255-A,scale=1/255),cv2.multiply(p,A,scale=1/255))
    e=sm((u-7.6)/1.6)
    if e>0:
        g=cam(lag(),.5,.36,1.12);g=grade(g,(.9,.92,1.08));stars(g,t,200,1,.42);person(g,'back',W*.435,H*.93,520,(.66,.70,.92),t=t,rim=(1,(84,90,110)));person(g,'dback',W*.585,H*.93,540,(.66,.70,.92),t=t+1,rim=(1,(84,90,110)));f=cv2.addWeighted(g,e,f,1-e,0)
        p=sm((u-8.6)/1.4);bigstar(f,W*.46,H*.20,16,p);bigstar(f,W*.56,H*.17,16,p)
    f=vig(dim(f),.6);return capt(f,t,228.6,238.6,E3)
def s_n6(t,u):
    c=u;i=c*30
    if 97<=i<210:f=clip('n6',c,400,224,1.0);return vig(f,.4)
    z=2.5 if i<97 else 2.5+.02*(c-7);f=clip('n6',c,400,lerp(262,236,sm(c/3)) if i<97 else 236,z);f=grade(f,(1.04,.98,.90));f=motes(f,t,50,.8);f=vig(dim(f),.55);return capt(f,t,250.6,255.8,es='La puerta se cierra. La calle se queda como siempre, solo que un poco más.')
def s_n7(t,u):
    z=2.0-.055*u;f=clip('n7',u,400,212,z);f=grade(f,(.62,.68,.95))
    k=z*W/800
    for x,y,r in ((255,219,95),(490,219,85),(400,228,52)):X=W/2+(x-400)*k;Y=H/2+(y-212)*k;f=light(f,X,Y,r*k*.9,(255,170,70),1.0*sm((u-.8)/2)*(.95+.05*math.sin(t*7+x)))
    return vig(f,.8)
def s_end(t,u):
    f=night(t);stars(f,t,480,1,1,3);e=sm(u/6.5);x1=lerp(W*.30,W*.475,e);x2=lerp(W*.70,W*.525,e);y1=lerp(H*.36,H*.27,e);y2=lerp(H*.22,H*.27,e)
    if u>5.6:
        o=f.copy();cv2.line(o,(int(x1),int(y1)),(int(x2),int(y2)),(255,236,206),2,cv2.LINE_AA);a=.7*sm((u-5.6)/1.4);f=cv2.addWeighted(o,a,f,1-a,0)
    bigstar(f,x1,y1,17+2*math.sin(t*2),sm(u/1.5),(214,236,255));bigstar(f,x2,y2,17+2*math.sin(t*2+1),sm(u/1.5),(255,232,206))
    if u>7:
        c=text([('Piano: Salamander Grand, Alexander Holm (CC BY 3.0).  Violin and cello: tonejs-instruments (CC BY 3.0).','Regular',30,(168,176,196),0)]);over(f,c,0,H-BAR-c.shape[0]+4,sm((u-7)/1.2))
    if u>4.6:
        s=text([('Carmen ñi kintumekefiel ñi ayün','SemiBold',104,IV,2),('Kewün Newen  ·  Kuyfi Mapu  ·  Ñampulkafe','Regular',48,(222,206,170),2)],gap=1.22);over(f,s,0,H*.50-s.shape[0]/2+10,sm((u-4.6)/1.6))
    f=vig(f,.6);return cv2.convertScaleAbs(f,alpha=sm((14-u)/3.0))
SH=[(0,s_open,0),(12,s_c1,1.2),(16.6,s_k1,1.0),(28,s_close1,1.2),(44,s_k2,.9),(52,s_wait1,1.2),(60,s_t1,1.0),(68.2,s_y1,1.0),(76,s_close2,1.0),(92,s_side2,1.0),(98.5,s_y2,.8),(103.6,s_fly,.8),(114.4,s_ice,1.2),(122,s_yes,.7),(128,s_season,1.2),(148,s_t2,1.2),(156,s_n1,1.2),(164.2,s_close3,1.0),(180,s_three,.5),(189,s_n5,1.4),(200,s_two1,1.0),(216,s_may,.25),(220,s_two2,.8),(228,s_sky,1.4),(240,s_n6,1.2),(256,s_n7,1.4),(266,s_end,2.2)]
END=280
def frame(T):
    k=max(i for i,s in enumerate(SH) if s[0]<=T+1e-6);a,fn,x=SH[k];f=fn(T,T-a)
    if k and T-a<x:
        g=SH[k-1][1](T,T-SH[k-1][0]);u=sm((T-a)/x);f=cv2.addWeighted(f,u,g,1-u,0)
    return bars(f)
if __name__=='__main__':
    if sys.argv[1]=='still':
        for x in sys.argv[2:]:cv2.imwrite('st/%07.2f.jpg'%float(x),frame(float(x)),[1,92])
    else:                                            # film.py seg k : one file per shot
        os.makedirs('seg',exist_ok=True)
        for k in map(int,sys.argv[2:]):
            a=SH[k][0];b=SH[k+1][0] if k+1<len(SH) else END;i0,i1=round(a*30),round(b*30);out=f'seg/{k:02d}.mp4';tmp=f'seg/tmp{k:02d}.mp4'
            p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-video_track_timescale','15360',tmp],stdin=subprocess.PIPE)
            for i in range(i0,i1):p.stdin.write(frame(i/30).tobytes())
            p.stdin.close()
            if p.wait()==0:os.replace(tmp,out);print(k,i1-i0,flush=True)
