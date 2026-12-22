chay({ten:['Đa thức nội suy Lagrange','Lagrange interpolation'],keo:true,zoom:false,
vd:[
{ten:'(−1; 4), (1; 2), (2; 7)',te:'(−1, 4), (1, 2), (2, 7)',p:[[-1,4],[1,2],[2,7]],xs:1.5,v:[-1.6,2.6,-6,10]},
{ten:'f(x) = 1/x; 2; 2.5; 4',te:'f(x) = 1/x; 2, 2.5, 4',p:[[2,.5],[2.5,.4],[4,.25]],xs:3,v:[1.7,4.3,-.5,.9],f:x=>1/x,khoa:true},
{ten:'(0; 3), (1; 2), (2; −1), (3; 0)',te:'(0, 3), (1, 2), (2, −1), (3, 0)',p:[[0,3],[1,2],[2,-1],[3,0]],xs:1.5,v:[-.4,3.6,-5,6]}],
tinh:E=>({max:2*E.p.length}),nhin:E=>E.v,
ve(g,E,D,s,t){const p=E.p,n=p.length,k=Math.ceil(s/2)-1,ghep=s>0&&s%2===0;
 if(E.f)g.cong(E.f,'#777',2.5,'3 5');
 g.doan(E.xs,g.v[2],E.xs,g.v[3],'#aaa',1.5,'3 5');
 const S=(m,x)=>{let a=0;for(let i=0;i<m;i++)a+=p[i][1]*Lk(p,i,x);return a};
 for(let i=0;i<k;i++)g.cong(x=>p[i][1]*Lk(p,i,x),'#e9b98f',1.8);
 if(s)g.cong(x=>p[k][1]*Lk(p,k,x)*(ghep?1:t),'#c75b00',ghep&&k===n-1&&t===1?1.8:3);
 if(k>0||ghep)g.cong(ghep?x=>S(k,x)+t*p[k][1]*Lk(p,k,x):x=>S(k,x),'#1540c4',4);
 if(ghep){const y=S(k,E.xs)+t*p[k][1]*Lk(p,k,E.xs);g.diem(E.xs,y,'#1540c4',6)}
 p.forEach(([x,y],i)=>{g.doan(x,0,x,y,'#999',1.5,'6 5');g.nut(x,y,i===k?'#a30000':'#444',!E.khoa);g.chu(x,0,sx('x',i),'#1c1c1c',0,y<0?-9:g.fs*1.3)})},
cot:E=>['<i>k</i>','<i>x<sub>k</sub></i>','<i>y<sub>k</sub></i>',`<i>y<sub>k</sub>L<sub>k</sub></i>(${E.xs})`,T('tổng','sum')],
gt:E=>`<p class="m"><i>L<sub>k</sub></i>(<i>x</i>) = ∏<sub><i>j</i>≠<i>k</i></sub> (<i>x</i> − <i>x<sub>j</sub></i>)/(<i>x<sub>k</sub></i> − <i>x<sub>j</sub></i>)</p>`+(E.khoa?'':goiKeo()),
chu(E,D,s){const p=E.p,k=Math.ceil(s/2)-1,Y=v=>`<i>y</i><sub>${v}</sub>`,L=v=>`<i>L</i><sub>${v}</sub>(<i>x</i>)`;let b;
 if(!s)b=T(`Đa thức nội suy là tổng của ${p.length} số hạng, mỗi nút một số hạng.`,`The interpolating polynomial is a sum of ${p.length} terms, one per node.`);
 else if(s%2)b=T('Số hạng của nút','The term for node')+` <span class="m">${X(k)}</span>: <span class="m">${Y(k)}${L(k)}</span><br>`+T(`bằng ${g4(p[k][1])} tại`,`equals ${g4(p[k][1])} at`)+` <span class="m">${X(k)}</span>, `+T('bằng 0 tại các nút khác.','and 0 at the other nodes.');
 else b=T('Cộng dồn','Partial sum')+`:<br><span class="m">${[...Array(k+1)].map((_,i)=>Y(i)+L(i)).join(' + ')}</span>`;
 const N=Math.floor(s/2);let a=0;const hang=p.map(([x,y],i)=>{const u=y*Lk(p,i,E.xs);a+=u;return[i,g4(x),g4(y),s>2*i?g4(u):'',i<N?g4(a):'']});
 return{buoc:b,hang,moi:Math.max(k,0),loai:'tot',tb:s===D.max?T(`Đồ thị đi qua mọi điểm. Giá trị tại x = ${E.xs}: ${g4(a)}.`,`The curve passes through every point. Value at x = ${E.xs}: ${g4(a)}.`):''}}
});
