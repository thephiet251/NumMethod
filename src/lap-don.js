const mI='<i>x</i>';
chay({ten:['Phương pháp lặp đơn','Fixed-point iteration'],coX0:true,
vd:[
{ten:'x = cos x',g:Math.cos,x0:.1,mien:[0,1],ab:[0,1],q:.8415,qs:'0.8415',v:[-.05,1.15,-.05,1.15]},
{ten:'x = ∛(x+1)',g:x=>Math.cbrt(x+1),x0:.1,mien:[0,2],ab:[0,2],q:1/3,qs:'1/3',v:[-.1,2.1,-.1,2.1]},
{ten:'x = 3 + 5/x²',g:x=>3+5/x**2,x0:3.5,mien:[3,4],ab:[3,4],q:10/27,qs:'10/27',v:[2.95,4.05,2.95,4.05]},
{ten:'x = x³ − 1',g:x=>x**3-1,x0:1.35,mien:[1,2],ab:[1,2],q:null,v:[-1.6,3.2,-1.6,3.2]}],
tinh(E,x0){const xs=[x0];let xa=false;for(let n=0;n<12;n++){const y=E.g(xs[n]);xs.push(y);if(Math.abs(y)>4&&E.q===null){xa=true;break}}return{xs,xa,max:2*(xs.length-1)}},
nhin(E,D,s,z){const k=Math.floor(s/2);if(z&&k>=1){const u=D.xs[k-1],w=D.xs[k],r=E.q===null?null:D.xs.at(-1),l=Math.min(u,w,r??u),h=Math.max(u,w,r??u),p=Math.max((h-l)*.4,1e-3);return[l-p,h+p,l-p,h+p]}
 let[a,b]=E.v;if(E.q===null)for(const x of D.xs.slice(0,Math.floor((s+1)/2)+1)){a=Math.min(a,Math.max(x-.5,-9));b=Math.max(b,Math.min(x+.5,9))}return[a,b,a,b]},
ve(g,E,D,s,t){const xs=D.xs,k=Math.floor(s/2),[a,b]=g.v;
 g.doan(a,a,b,b,'#1c1c1c',2);g.cong(E.g,'#1540c4');
 const c=s%2===0&&t<1&&s?k:k+1,day=g.v[2]>0||g.v[3]<0?g.v[2]:0;
 for(let i=0;2*i<s;i++){const x=xs[i],y=xs[i+1],tu=i?x:day,m=2*i+2>=s?'#a30000':'#d28080',u=2*i+1===s?t:1;g.doan(x,tu,x,tu+(y-tu)*u,m,3);
  if(s>=2*i+2){const w=2*i+2===s?t:1;g.doan(x,y,x+(y-x)*w,y,m,3)}}
 if(c>1)g.doan(xs[c-1],xs[c-1],xs[c-1],day,'#777',2,'6 5');
 xs.slice(0,c).forEach((x,i)=>{if(i)g.diem(x,x,i===c-1?'#a30000':'#d28080',i===c-1?7:4)});
 if(day!==0){const hs=[];for(let n=c-1;n>=0;n--){const p=g.x(xs[n]);if(!g.trong(xs[n])||hs.some(q=>Math.abs(q-p)<g.fs*1.5))continue;hs.push(p);g.chu(xs[n],day,sx('x',n),'#a30000',0,-8)}}
 else g.nhanX(xs.slice(0,c),'#a30000');
 const r=a+(b-a)*.93;g.chu(r,r,'<tspan font-style="italic">y = x</tspan>','#1c1c1c',-10,-6,'end');
 for(const f of[.12,.2,.3,.75]){const u=a+(b-a)*f,y=E.g(u);if(y>g.v[2]+.12*(b-a)&&y<g.v[3]-.1*(b-a)&&Math.abs(y-u)>.15*(b-a)){g.chu(u,y,'<tspan font-style="italic">y = g(x)</tspan>','#1540c4',8,-12,'start');break}}},
cot:()=>['<i>n</i>','<i>x<sub>n</sub></i>',T('cận sai số','error bound')],
gt(E){return`<p class="m"><i>g</i>(${mI}) = ${E.ten.replace('x = ','').replace(/x/g,mI).replace('cos <i>x','cos <i>x')}, [<i>a</i>, <i>b</i>] = [${E.ab[0]}, ${E.ab[1]}]</p><p>`+(E.q===null?`<span class="m">|<i>g</i>′(${mI})| = 3${mI}² ≥ 3</span>: ${T('không phải hàm co','not a contraction')}`:`${T('Hệ số co','Contraction constant')} <span class="m"><i>q</i> = ${E.qs}</span>`)+'</p>'},
chu(E,D,s){const k=Math.floor(s/2),xs=D.xs;let buoc,tb='',loai='';
 if(!s)buoc=T('Chọn ','Choose ')+`<span class="m">${X(0)} = ${so(xs[0],2)}</span>.<br><span class="m">${X('n')} = <i>g</i>(${X('n−1')})</span>`;
 else if(s%2)buoc=T('Đi thẳng đứng tới đồ thị ','Move vertically to the graph ')+`<span class="m"><i>y</i> = <i>g</i>(<i>x</i>)</span>:<br><span class="m"><i>g</i>(${X(k)}) = ${so(xs[k+1])}</span>`;
 else buoc=T('Đi ngang tới đường thẳng ','Move horizontally to the line ')+`<span class="m"><i>y</i> = <i>x</i></span>:<br><span class="m">${X(k)} = <i>g</i>(${X(k-1)}) = <b>${so(xs[k])}</b></span>`;
 if(E.q===null&&k>=2){loai='xau';tb=T('|g′| > 1 gần nghiệm: dãy rời xa nghiệm.','|g′| > 1 near the root: the iterates move away.')}
 else if(E.q!==null&&s===D.max){loai='tot';tb=T('Dãy hội tụ về điểm bất động.','The sequence converges to the fixed point.')}
 return{buoc,tb,loai,hang:xs.slice(0,k+1).map((x,i)=>[i,so(x),i?(E.q===null?'—':can(E.q/(1-E.q)*Math.abs(x-xs[i-1]))):''])}}
});
