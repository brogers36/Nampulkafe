"""The companions of the road, in battle: a painted sheet of 4 x 4 poses facing left -> src/namguestdata.js        python3 tools/nam_guest.py
0-1 ready, 2-3 running, 4-7 cutting one, 8-9 the wide sweep, 10-11 the rope, 12-13 lawen, 14 struck, 15 sitting. Each: [picture at 2x, x of the middle of its cell in it]"""
import sys,os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import nam_sheets as NS,cv2,numpy as np
D={}
for k,f,H in(('aukan','aukan_battle',116),):
    cl=NS.cells(NS.S+f+'.png',4,4);b=[NS.box(m) for _,m in cl];cw=cl[0][1].shape[1]/4;z=H/(b[0][3]-b[0][1]);D[k]=[]
    for i,(c,m) in enumerate(cl):x0,y0,x1,y1=b[i];a=NS.small(*NS.crop(c,m,x0,y0,x1,y1),z);D[k].append([NS.uri(a),round(((i%4+.5)*cw-x0)*z)]);cv2.imwrite(f'/tmp/au{i:02d}.png',cv2.cvtColor(a,cv2.COLOR_RGBA2BGRA))
open('src/namguestdata.js','w').write('/* made by tools/nam_guest.py */\nconst NMGUI='+json.dumps(D)+';\n')
