// 2x1 + x2 = 4, x1 + 2x2 = 5, nghiệm (1, 2); ví dụ 3: đổi chỗ hai phương trình
const TH={t:{g1:y=>(4-y)/2,g2:x=>(5-x)/2,d1:x=>4-2*x,d2:x=>(5-x)/2},x:{g1:y=>5-2*y,g2:x=>4-2*x,d1:x=>(5-x)/2,d2:x=>4-2*x}};
const lap=(H,X0,n,gs)=>{const r=[X0];for(let m=0;m<n;m++){const[x,y]=r[m],a=H.g1(y);r.push([a,H.g2(gs?a:x)])}return r},ss=p=>Math.max(Math.abs(p[0]-1),Math.abs(p[1]-2));
chay({ten:['Jacobi và Gauss–Seidel','Jacobi and Gauss–Seidel'],zoom:false,nhip:2100,ms:()=>1300,gon:true,
vd:[{ten:'Jacobi',te:'Jacobi',k:'t',x:[0,0],n:7,v:[-.25,2.75,-.2,2.95]},{ten:'Gauss–Seidel',te:'Gauss–Seidel',k:'t',gs:1,x:[0,0],n:6,v:[-.25,2.75,-.2,2.95]},{ten:'Jacobi, đổi chỗ hai phương trình',te:'Jacobi with the equations swapped',k:'x',x:[.5,1.875],n:4,v:[-9,7,-4,8]}],
tinh(E){const H=TH[E.k];return{H,r:lap(H,E.x,E.n,E.gs),max:E.n}},nhin:E=>E.v,
ve(g,E,D,s,t){const{H,r}=D;g.cong(H.d1,XA,3.5);g.cong(H.d2,LU,3.5);
 const p1=u=>Math.min(1,u*2),p2=u=>Math.max(0,u*2-1),V=g.v;
 for(let m=0;m<s;m++){const c=m===s-1,u=c?t:1,[x,y]=r[m],[a,b]=r[m+1],w=c?4:2;
  if(E.gs){g.doan(x,y,x+(a-x)*p1(u),y,XA,w);if(p2(u)>0||!c)g.doan(a,y,a,y+(b-y)*p2(u),LU,w)}
  else if(c){g.doan(x,y,x+(a-x)*p1(u),y,XA,4);g.doan(x,y,x,y+(b-y)*p1(u),LU,4);if(p2(u)>0){g.doan(a,y,a,y+(b-y)*p2(u),'#888',2,'6 5');g.doan(x,b,x+(a-x)*p2(u),b,'#888',2,'6 5')}}
  else g.doan(x,y,a,b,'#bbb',2)}
 r.slice(0,s+1).forEach((p,m)=>{if(m<s||t===1||!s)g.diem(...p,DO,m===s?9:6)});
 g.diem(1,2,DE,7);
 [[XA,T('phương trình 1','equation 1')],[LU,T('phương trình 2','equation 2')]].forEach(([c,n],i)=>{const y=g.T+g.fs*(1.2+1.3*i),X0=g.w-g.R-g.fs*8.6;g.add(`<path d="M${X0} ${y-g.fs*.3}h28" stroke="${c}" stroke-width="4"/><text x="${X0+36}" y="${y}" font-size="${g.fs}" fill="${c}" stroke="#fff" stroke-width="4" paint-order="stroke">${n}</text>`)})},
cot:()=>['<i>m</i>',I('x',1),I('x',2),T('sai số','error')],
gt:E=>E.k==='t'?`<p class="m">2${I('x',1)} + ${I('x',2)} = 4<br>${I('x',1)} + 2${I('x',2)} = 5</p>`:`<p class="m">${I('x',1)} + 2${I('x',2)} = 5<br>2${I('x',1)} + ${I('x',2)} = 4</p>`,
chu(E,D,s){const{r}=D,v=x=>x<0?`(${so(x,2)})`:+x.toFixed(4)+'',p=r[Math.max(0,s-1)],q=r[s],tt=E.k==='t';let b,tb='';
 const c1=y=>tt?`(4 − ${v(y)})/2`:`5 − 2·${v(y)}`,c2=x=>tt?`(5 − ${v(x)})/2`:`4 − 2·${v(x)}`;
 if(!s)b=T('Nghiệm (1, 2) là giao điểm. Phương trình 1 dùng để tính ','The solution (1, 2) is the intersection. Equation 1 gives ')+mm(I('x',1))+T(', phương trình 2 để tính ',', equation 2 gives ')+mm(I('x',2))+'.'+(tt?'':'<br>'+T('Ma trận không còn đường chéo trội.','The matrix is no longer diagonally dominant.'));
 else b=(E.gs?T('Đi ngang đến đường 1, rồi từ <b>chỗ vừa đến</b> đi dọc đến đường 2.','Move horizontally to line 1, then <b>from there</b> vertically to line 2.'):T('Từ điểm cũ, đi ngang đến đường 1 <b>và</b> đi dọc đến đường 2. Ghép hai kết quả thành điểm mới.','From the old point move horizontally to line 1 <b>and</b> vertically to line 2. Combine both into the new point.'))+`<br>${mm(`${I('x',1)} = ${c1(p[1])} = ${so(q[0],4)}<br>${I('x',2)} = ${c2(E.gs?q[0]:p[0])} = ${so(q[1],4)}`)}`;
 if(s===E.n)tb=tt?(E.gs?T('Sai số giảm 4 lần mỗi bước; Jacobi chỉ giảm 2 lần.','The error falls 4 times per step; with Jacobi only 2 times.'):T('Sai số giảm 2 lần mỗi bước (q = 0.5).','The error halves at each step (q = 0.5).')):T('Phân kỳ: điểm mới ngày càng xa nghiệm.','Divergence: the new points move further and further away.');
 return{buoc:b,tb,loai:tt?'tot':'xau',hang:r.slice(0,s+1).map((z,m)=>[m,so(z[0],4),so(z[1],4),ss(z).toFixed(4)])}}
});
