/* Dec 26 check: the bridge at Concepción (Wallmapu, fantepu) was two rows of planks set a step apart; now it is one straight span, two tiles wide */
{const R=NWROWS.f,W=(y,x0,x1)=>{const a=[...R[y]];for(let x=x0;x<=x1;x++)if(a[x]==='~'||a[x]==='b')a[x]='b';R[y]=a.join('')};W(23,27,38);W(24,26,38)}
