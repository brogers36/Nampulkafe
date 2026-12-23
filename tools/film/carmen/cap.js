const L=require('./lib'),fs=require('fs');
const CL={
 k1:{g:'k',c:'Williche · completa$',map:'w_lof',cam:[14,7.5],t:.75,s:15},
 k2:{g:'k',c:'Williche · completa$',map:'w_lof',cam:[14,7.5],t:.75,s:9,hero:[13,8,'left'],set:'S.flags.carmen_q=1'},
 y1:{g:'y',c:'Kuyfi · Pukem · lof$',map:'k_lof',cam:[13,6.5],t:.3,s:14},
 y2:{g:'y',c:'Kuyfi · Pukem · lago helado$',map:'k_lafken',cam:[14,7],t:.3,s:8,hero:[13,11,'down']},
 n1:{g:'n',c:'Ñampulkafe · Candelaria$',map:'sp_cand',cam:[21,13],t:.3,s:14,wx:'mawun'},
 n2:{g:'n',c:'Ñampulkafe · Candelaria$',map:'nw_k',cam:[28,28],t:.3,s:5,set:'S.flags.cl_q=1'},
 n3:{g:'n',c:'Ñampulkafe · Candelaria$',map:'nc_kofke',cam:[6,4],t:.3,s:5,set:'S.flags.cl_q=1'},
 n4:{g:'n',c:'Ñampulkafe · Candelaria$',map:'nw_z',cam:[28,28],t:.3,s:5,set:'S.flags.cl_q=1'},
 n5:{g:'n',c:'Ñampulkafe · Candelaria$',map:'sp_cand',cam:[21,14],t:.3,s:13,pre:()=>{const C=ents.find(e=>e.id==='cl_carm');C.x=C.fx=21;C.y=C.fy=14;C.dir='down';C.bub=null;ents=ents.filter(e=>e.id!=='sp_gato'&&e.id!=='cl_vec')},
   at:[[1.2,()=>{const D={id:'cl_dew',kind:'npc',look:'dewma',x:35,y:18,fx:35,fy:18,dir:'left',fixed:1,wait:0,cd:0,pi:0,bt:0,talk(){}};ents.push(D);clWalk(D,[[21,18],[21,16]],()=>{active=null},360)}]]},
 n6:{g:'n',c:'Ñampulkafe · Candelaria$',map:'sp_cand',cam:[21,13],t:.3,s:17,pre:()=>{const C=ents.find(e=>e.id==='cl_carm');C.x=C.fx=21;C.y=C.fy=14;C.dir='down';C.bub=null;ents=ents.filter(e=>e.id!=='sp_gato'&&e.id!=='cl_vec');ents.push({id:'cl_dew',kind:'npc',look:'dewma',x:21,y:16,fx:21,fy:16,dir:'up',fixed:1,wait:0,cd:0,pi:0,bt:0,talk(){}})},
   at:[[.6,()=>{const C=ents.find(e=>e.id==='cl_carm'),D=ents.find(e=>e.id==='cl_dew');CLGO=1;clWait(800,()=>clWalk(C,[[21,13]],()=>clWait(300,()=>{ents=ents.filter(e=>e!==C);clWalk(D,[[21,14]],()=>clWait(420,()=>{D.dir='down';clWait(480,()=>clWink(()=>{D.dir='up';clWait(350,()=>clWalk(D,[[21,13]],()=>clWait(260,()=>{ents=ents.filter(e=>e!==D);clWait(700,()=>{CLGO=0;})})))}))}),340)}),340))}]]},
 n7:{g:'n',c:'Ñampulkafe · Candelaria$',map:'sp_cand',cam:[21,12],t:.78,s:14,set:'S.flags.cl_met=1'},
};
(async()=>{const [g,mode,...ids]=process.argv.slice(2);const H=await L.open(g),p=H.p;let first=true;
for(const id of (ids.length?ids:Object.keys(CL).filter(k=>CL[k].g===g))){const q=CL[id];
 const info=await p.evaluate(([c,first,WX])=>{const k=MCHK.find(k=>new RegExp(c).test(k.m));mStart(k);setView(400);
   window.__wx=WX||null;if(first){wxNow=()=>window.__wx;const no=()=>{};drawHUD=no;bubble=no;for(const n of ['drawExits','drawGuide','drawMainMarks','drawOptGuide','kySparkles','ngOverlay'])try{eval(n+'=function(){}')}catch(e){}
     window.__HIDE=true;const h=heroLook;const dc=drawChar;window.__PL=h;let pl=false;
     drawChar=function(c,look,x,y,...r){if(look==='kallfutrewa'||look==='liwen')return;if(window.__HIDE&&look===h()&&Math.abs(x-Math.round(P.fx*T-CAM.x))<1&&Math.abs(y-Math.round(P.fy*T-CAM.y+VY))<1)return;return dc.call(this,c,look,x,y,...r)}}
   return k.m},[q.c,first,q.wx]);first=false;await H.run(2.4);
 await p.evaluate(([q,pre])=>{active=null;if(q.set)eval(q.set);const cyc=43200;S.wtime=Math.floor(cyc*q.t);loadMap(q.map,q.hero?q.hero[0]:Math.round(q.cam[0]),q.hero?q.hero[1]:Math.round(q.cam[1]));
   if(M.edges)M.edges={};window.__HIDE=!q.hero;if(q.hero)P.dir=q.hero[2];else{let c=q.cam;if(q.find){const e=ents.find(e=>new RegExp(q.find,'i').test(e.id||''));if(e)c=[e.x,e.y];else console.log('nofind',ents.map(e=>e.id).join())}P.x=P.fx=P.ox=c[0];P.y=P.fy=P.oy=c[1];P.moving=false}
   ents=ents.filter(e=>!(e.kind==='enemy')&&!/portal|dog$|kompa|trewa|_fol$/i.test((e.id||'')));
   if(pre)eval('('+pre+')()')},[{set:q.set,t:q.t,map:q.map,cam:q.cam,hero:q.hero,find:q.find},q.pre?q.pre.toString():null]);
 await H.run(2.6);
 await p.evaluate(()=>{fade=0;active=null;if(typeof WXS!=='undefined')WXS.toast=0;const d=document.getElementById('dlg');if(d)d.style.display='none'});
 if(mode==='still'){await H.run(.4);await H.still('cs_'+id);console.log(id,info,await p.evaluate(()=>[CUR,mode,!!active,ents.map(e=>e.id).join(',').slice(0,300)].join(' ')));continue}
 const dir='/home/claude/film/fr/'+id;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});const N=Math.round(q.s*30);let at=(q.at||[]).slice();const t0=Date.now();
 for(let i=0;i<N;i++){while(at.length&&i/30>=at[0][0]){await p.evaluate('('+at.shift()[1].toString()+')()')}
   await p.clock.runFor(i%3===2?34:33);fs.writeFileSync(dir+'/'+String(i).padStart(4,'0')+'.jpg',await H.grab())}
 console.log(id,N,((Date.now()-t0)/1000).toFixed(0)+'s')}
console.log(H.errs.slice(0,5));await H.b.close()})()
