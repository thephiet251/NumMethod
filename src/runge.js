chay({ten:['Hiện tượng Runge: đa thức bậc cao và spline','Runge phenomenon: high-degree polynomial vs spline'],zoom:false,
vd:[
{ten:'1/(1 + 25x²), [−1; 1]',te:'1/(1 + 25x²), [−1, 1]',f:x=>1/(1+25*x*x),ab:[-1,1],v:[-1.08,1.08,-.7,2.1]},
{ten:'1/(1 + x²), [−2; 2]',te:'1/(1 + x²), [−2, 2]',f:x=>1/(1+x*x),ab:[-2,2],v:[-2.15,2.15,-.3,1.6]}],
tinh(E){const[a,b]=E.ab,r=[];for(let n=2;n<=16;n+=2){const p=[...Array(n+1)].map((_,i)=>{const x=a+(b-a)*i/n;return[x,E.f(x)]}),m=spline(p,null);let e=0,u=0;for(let i=0;i<=1000;i++){const x=a+(b-a)*i/1000;e=Math.max(e,Math.abs(E.f(x)-Pn(p,x)));u=Math.max(u,Math.abs(E.f(x)-Sx(m,x)))}r.push({n,p,m,e,u})}return{r,max:r.length}},
nhin:E=>E.v,
ve(g,E,D,s,t){const[a,b]=E.ab;g.cong(E.f,'#1c1c1c',3,'',a,b);
 if(s){const q=D.r[s-1],o=D.r[s-2]||null,u=1-t,F=(A,B)=>x=>u&&o?u*A(x)+t*B(x):B(x);
  g.cong(F(x=>Pn(o.p,x),x=>Pn(q.p,x)),'#a30000',3,'',a,b);g.cong(F(x=>Sx(o.m,x),x=>Sx(q.m,x)),'#1540c4',3,'9 6',a,b);q.p.forEach(z=>g.diem(z[0],z[1],'#444',5))}
 const x=g.x((a+b)/2)-g.fs*4.5,L=[['#1c1c1c','','f(x)'],['#a30000','',T('đa thức nội suy','polynomial')],['#1540c4','9 6',T('spline tự nhiên','natural spline')]];
 L.forEach(([m,d,c],i)=>{const y=g.T+g.fs*(1+1.35*i);g.add(`<path d="M${x} ${y-g.fs*.3}h40" stroke="${m}" stroke-width="3" ${d&&`stroke-dasharray="${d}"`}/><text x="${x+50}" y="${y}" font-size="${g.fs*.9}" fill="${m}" stroke="#fff" stroke-width="4" paint-order="stroke">${c}</text>`)})},
cot:()=>['<i>n</i>',T('đa thức','polynomial'),'spline'],
gt:()=>`<p>${T('Các nút cách đều. Bảng ghi sai số lớn nhất trên đoạn.','Equally spaced nodes. The table lists the maximum error on the interval.')}</p>`,
chu(E,D,s){const q=D.r[s-1];const b=!s?T('Tăng dần số nút và so sánh hai cách nội suy.','Increase the number of nodes and compare the two interpolants.'):T(`Dùng ${q.n+1} nút: đa thức bậc ${q.n} và spline bậc ba.`,`${q.n+1} nodes: a polynomial of degree ${q.n} and a cubic spline.`);
 const xau=s>1&&q.e>D.r[0].e;return{buoc:b,hang:D.r.slice(0,s).map(r=>[r.n,r.e.toFixed(4),r.u.toFixed(4)]),loai:xau?'xau':'tot',tb:s<2?'':xau?T('Sai số của đa thức tăng khi thêm nút: dao động gần hai đầu.','The polynomial error grows as nodes are added: oscillation near the ends.'):T('Sai số của spline giảm nhanh khi thêm nút.','The spline error falls quickly as nodes are added.')}}
});
