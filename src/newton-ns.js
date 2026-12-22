const he=p=>{const c=p.map(q=>q[1]),n=p.length;for(let j=1;j<n;j++)for(let i=n-1;i>=j;i--)c[i]=(c[i]-c[i-1])/(p[i][0]-p[i-j][0]);return c};
const Nk=(p,c,m,x)=>{let a=0,w=1;for(let i=0;i<m;i++){a+=c[i]*w;w*=x-p[i][0]}return a};
chay({ten:['Đa thức nội suy Newton: thêm từng nút','Newton interpolation: adding nodes'],keo:true,zoom:false,
vd:[
{ten:'(0; 2), (1; 3), (3; 5), (4; 1), (6; 8)',te:'(0, 2), (1, 3), (3, 5), (4, 1), (6, 8)',p:[[0,2],[1,3],[3,5],[4,1],[6,8]],xs:2.5,v:[-.6,6.6,-4,12]},
{ten:'(0; 3), (1; 2), (2; −1), (3; 0)',te:'(0, 3), (1, 2), (2, −1), (3, 0)',p:[[0,3],[1,2],[2,-1],[3,0]],xs:1.5,v:[-.4,3.6,-5,6]}],
tinh:E=>({c:he(E.p),max:E.p.length}),nhin:E=>E.v,
ve(g,E,D,s,t){const p=E.p;g.doan(E.xs,g.v[2],E.xs,g.v[3],'#aaa',1.5,'3 5');
 if(s>1)g.cong(x=>Nk(p,D.c,s-1,x),'#a9b9ec',2.5);
 if(s){const f=x=>Nk(p,D.c,s-1,x)+t*(Nk(p,D.c,s,x)-Nk(p,D.c,s-1,x));g.cong(f,'#1540c4',4);g.diem(E.xs,f(E.xs),'#1540c4',6)}
 p.forEach(([x,y],i)=>{g.nut(x,y,i===s-1?'#a30000':i<s?'#1540c4':'#aaa');g.chu(x,0,sx('x',i),i<s?'#1c1c1c':'#999',0,y<0?-9:g.fs*1.3)})},
cot:E=>['<i>k</i>','<i>x<sub>k</sub></i>','<i>y<sub>k</sub></i>','<i>f</i>[<i>x</i><sub>0</sub>,…,<i>x<sub>k</sub></i>]',`<i>N<sub>k</sub></i>(${E.xs})`],
gt:()=>`<p class="m"><i>N<sub>k</sub></i> = <i>N</i><sub><i>k</i>−1</sub> + <i>f</i>[<i>x</i><sub>0</sub>,…,<i>x<sub>k</sub></i>](<i>x</i>−<i>x</i><sub>0</sub>)…(<i>x</i>−<i>x</i><sub><i>k</i>−1</sub>)</p>`+goiKeo(),
chu(E,D,s){const p=E.p,k=s-1;let b;
 if(!s)b=T('Bắt đầu từ một nút, rồi thêm từng nút một.','Start from one node, then add nodes one at a time.');
 else if(s===1)b=T('Một nút: đa thức hằng','One node: a constant polynomial')+`<br><span class="m"><i>N</i><sub>0</sub>(<i>x</i>) = ${g4(p[0][1])}</span>`;
 else{const w=p.slice(0,k).map(q=>q[0]===0?'<i>x</i>':`(<i>x</i> ${q[0]<0?'+':'−'} ${g4(Math.abs(q[0]))})`).join('');b=T('Thêm nút','Add node')+` <span class="m">${X(k)}</span>`+T(': chỉ cộng thêm một số hạng, bằng 0 tại các nút cũ.',': just one extra term, zero at the previous nodes.')+`<br><span class="m">${D.c[k]<0?'−':'+'} ${g4(Math.abs(D.c[k]))}·${w}</span>`}
 return{buoc:b,loai:'tot',moi:Math.max(k,0),hang:p.map(([x,y],i)=>[i,g4(x),g4(y),i<s?g4(D.c[i]):'',i<s?g4(Nk(p,D.c,i+1,E.xs)):'']),tb:s===D.max?T(`Đủ ${p.length} nút: N(${E.xs}) = ${g4(Nk(p,D.c,s,E.xs))}.`,`All ${p.length} nodes: N(${E.xs}) = ${g4(Nk(p,D.c,s,E.xs))}.`):''}}
});
