// Trình tự: với mỗi k hiện L_k, rồi nhân y_k; sau cùng cộng tất cả các số hạng một lần.
const MAU=['#c75b00','#13713a','#7a2a9c','#00798c'];
chay({ten:['Đa thức nội suy Lagrange','Lagrange interpolation'],keo:true,zoom:false,
vd:[
{ten:'(−1; 4), (1; 2), (2; 7)',te:'(−1, 4), (1, 2), (2, 7)',p:[[-1,4],[1,2],[2,7]],xs:1.5,v:[-1.6,2.6,-3,8.5]},
{ten:'f(x) = 1/x; 2; 2.5; 4',te:'f(x) = 1/x; 2, 2.5, 4',p:[[2,.5],[2.5,.4],[4,.25]],xs:3,v:[1.7,4.3,-.6,1.5],f:x=>1/x,khoa:true},
{ten:'(0; 3), (1; 2), (2; −1), (3; 0)',te:'(0, 3), (1, 2), (2, −1), (3, 0)',p:[[0,3],[1,2],[2,-1],[3,0]],xs:1.5,v:[-.4,3.6,-3,4.5]}],
tinh:E=>({max:2*E.p.length+1}),nhin:E=>E.v,
nhip:2200,ms:(E,D,s)=>s===D.max?2600:900,
ve(g,E,D,s,t){const p=E.p,n=p.length,cong=s===D.max,k=cong?n:Math.ceil(s/2)-1,nhan=!cong&&s>0&&s%2===0;
 const nhanTen=(h,x,y,m)=>{const Y=Math.min(g.v[3]-(g.v[3]-g.v[2])*.06,Math.max(g.v[2]+(g.v[3]-g.v[2])*.06,y));g.chu(x,Y,h,m,12,-10,'start')};
 g.doan(g.v[0],1,g.v[1],1,'#bbb',1.5,'4 6');g.chu(g.v[0],1,'1','#777',8,-6,'start');
 // các số hạng đã nhân xong
 for(let i=0;i<Math.min(k,n);i++)g.cong(x=>p[i][1]*Lk(p,i,x),MAU[i%4],cong?2.5:2,cong?'':'7 6');
 if(!cong&&s){const m=MAU[k%4],[xk,yk]=p[k];
  if(nhan)g.cong(x=>Lk(p,k,x),m,1.8,'2 5');
  const h=nhan?1+t*(yk-1):t;g.cong(x=>h*Lk(p,k,x),m,4.5);
  if(nhan&&Math.abs(h-1)*(g.pb-g.T)/(g.v[3]-g.v[2])>14){const X0=g.x(xk),a=g.y(1),b=g.y(h),d=b<a?1:-1;g.add(`<path d="M${X0} ${a}V${b+d*9}M${X0-6} ${b+d*19}L${X0} ${b+d*9}L${X0+6} ${b+d*19}" stroke="${m}" stroke-width="3" fill="none"/>`)}
  p.forEach(([x],i)=>{if(i!==k)g.add(`<circle cx="${g.x(x)}" cy="${g.y(0)}" r="7" fill="#fff" stroke="${m}" stroke-width="3"/>`)});
  g.add(`<circle cx="${g.x(xk)}" cy="${g.y(h)}" r="7" fill="${nhan?m:'#fff'}" stroke="${m}" stroke-width="3"/>`);
  if(t===1)nhanTen(nhan?sx('y',k)+`<tspan dy="-.2em"> </tspan>`+sx('L',k):sx('L',k),xk,h,m)}
 if(cong){const u=t*n,S=x=>p.reduce((a,q,i)=>a+Math.min(1,Math.max(0,u-i))*q[1]*Lk(p,i,x),0);
  if(E.f)g.cong(E.f,'#777',2.5,'3 5');
  g.cong(S,'#1540c4',5);g.doan(E.xs,g.v[2],E.xs,g.v[3],'#aaa',1.5,'3 5');
  p.forEach((q,i)=>g.diem(E.xs,q[1]*Lk(p,i,E.xs),MAU[i%4],5));g.diem(E.xs,S(E.xs),'#1540c4',7)}
 p.forEach(([x,y],i)=>{g.nut(x,y,cong?'#1540c4':i===k?'#a30000':'#777',!E.khoa);g.chu(x,0,sx('x',i),'#1c1c1c',0,y<0?-14:g.fs*1.55)})},
cot:E=>['<i>k</i>','<i>x<sub>k</sub></i>','<i>y<sub>k</sub></i>',`<i>L<sub>k</sub></i>(${E.xs})`,`<i>y<sub>k</sub>L<sub>k</sub></i>(${E.xs})`],
gt:E=>`<p class="m"><i>L<sub>k</sub></i>(<i>x</i>) = ∏<sub><i>j</i>≠<i>k</i></sub> (<i>x</i> − <i>x<sub>j</sub></i>)/(<i>x<sub>k</sub></i> − <i>x<sub>j</sub></i>)</p>`+(E.khoa?'':goiKeo()),
chu(E,D,s){const p=E.p,n=p.length,cong=s===D.max,k=cong?n-1:Math.ceil(s/2)-1,Y=v=>`<i>y</i><sub>${v}</sub>`,L=v=>`<i>L</i><sub>${v}</sub>`,ma=i=>`style="color:${MAU[i%4]}"`;let b;
 const khac=p.map((_,i)=>i).filter(i=>i!==k).map(i=>`${L(k)}(${X(i)})`).join(' = ');
 if(!s)b=T('Mỗi nút có một đa thức cơ sở. Dựng từng đa thức, nhân với giá trị tại nút, rồi cộng lại.','Each node has a basis polynomial. Build each one, multiply it by the node value, then add them all.');
 else if(cong)b=T('Cộng tất cả các số hạng:','Add all the terms:')+`<br><span class="m"><b style="color:#1540c4">P(<i>x</i>)</b> = ${p.map((_,i)=>`<b ${ma(i)}>${Y(i)}${L(i)}</b>`).join(' + ')}</span>`;
 else if(s%2)b=T('Đa thức cơ sở','Basis polynomial')+` <b class="m" ${ma(k)}>${L(k)}(<i>x</i>)</b>:<br><span class="m">${L(k)}(${X(k)}) = 1, &nbsp; ${khac} = 0</span>`;
 else b=T('Nhân với','Multiply by')+` <span class="m">${Y(k)} = ${g4(p[k][1])}</span>: <b class="m" ${ma(k)}>${Y(k)}${L(k)}(<i>x</i>)</b><br>`+(p[k][1]===0?T('Số hạng này bằng 0.','This term is zero.'):T('Tại','At')+` <span class="m">${X(k)}</span> `+T(`giá trị thành ${g4(p[k][1])}; tại các nút khác vẫn bằng 0.`,`the value becomes ${g4(p[k][1])}; it stays 0 at the other nodes.`));
 let a=0;const hang=p.map(([x,y],i)=>{const l=Lk(p,i,E.xs);a+=y*l;return[`<b ${ma(i)}>${i}</b>`,g4(x),g4(y),s>2*i?g4(l):'',s>2*i+1?g4(y*l):'']});
 if(cong)hang.push([`<b>${T('Tổng','Sum')}</b>`,'','','',`<b>${g4(a)}</b>`]);
 return{buoc:b,hang,moi:cong?n:s?k:-1,loai:'tot',tb:cong?T(`Đồ thị đi qua mọi điểm. Giá trị tại x = ${E.xs}: ${g4(a)}.`,`The curve passes through every point. Value at x = ${E.xs}: ${g4(a)}.`):''}}
});
