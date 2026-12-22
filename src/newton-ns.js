// Newton tiến: thêm nút x0, x1, ...; Newton lùi: thêm nút xn, x(n-1), ... trên cùng một bảng số.
const he=p=>{const c=p.map(q=>q[1]),n=p.length;for(let j=1;j<n;j++)for(let i=n-1;i>=j;i--)c[i]=(c[i]-c[i-1])/(p[i][0]-p[i-j][0]);return c};
const Nk=(p,c,m,x)=>{let a=0,w=1;for(let i=0;i<m;i++){a+=c[i]*w;w*=x-p[i][0]}return a};
// B[j][i] = f[x_i, ..., x_{i+j}]
const bangTSP=p=>{const B=[p.map(q=>q[1])];for(let j=1;j<p.length;j++)B[j]=B[j-1].slice(1).map((v,i)=>(v-B[j-1][i])/(p[i+j][0]-p[i][0]));return B};
const BANG=()=>[[0,2],[1,3],[3,5],[4,1],[6,8]];
chay({ten:['Đa thức nội suy Newton','Newton interpolation'],keo:true,zoom:false,nhip:2400,gon:true,ms:()=>900,
vd:[
{ten:'Newton tiến, từ x₀',te:'Forward Newton, from x₀',p:BANG(),xs:.5,v:[-.6,6.6,-4,12],m:'#1540c4',n:'#a9b9ec'},
{ten:'Newton lùi, từ xₙ',te:'Backward Newton, from xₙ',lui:true,p:BANG(),xs:5.5,v:[-.6,6.6,-4,12],m:'#a30000',n:'#e2abab'}],
tinh(E){const o=E.p.map((_,i)=>E.lui?E.p.length-1-i:i),q=o.map(i=>E.p[i]);return{o,q,c:he(q),B:bangTSP(E.p),max:E.p.length}},nhin:E=>E.v,
ve(g,E,D,s,t){const q=D.q;g.doan(E.xs,g.v[2],E.xs,g.v[3],'#aaa',1.5,'3 5');
 if(s>1)g.cong(x=>Nk(q,D.c,s-1,x),E.n,2.5);
 if(s){const f=x=>Nk(q,D.c,s-1,x)+t*(Nk(q,D.c,s,x)-Nk(q,D.c,s-1,x));g.cong(f,E.m,4);g.diem(E.xs,f(E.xs),E.m,6)}
 E.p.forEach(([x,y],i)=>{const u=D.o.indexOf(i);if(u===s-1&&s)g.add(`<circle cx="${g.x(x)}" cy="${g.y(y)}" r="14" fill="none" stroke="${E.m}" stroke-width="2.5"/>`);g.nut(x,y,u<s?E.m:'#aaa');g.chu(x,0,sx('x',i),u<s?'#1c1c1c':'#999',0,y<0?-9:g.fs*1.3)})},
cot:E=>['<i>x<sub>k</sub></i>','<i>y<sub>k</sub></i>',...[1,2,3,4].map(j=>T('cấp ','order ')+j)],
gt:E=>`<p>${E.lui?T('Xuất phát từ nút cuối, dùng đường chéo dưới của bảng tỉ sai phân. Hợp khi x gần cuối bảng.','Starts at the last node and uses the lower diagonal of the table. Suited to x near the end.'):T('Xuất phát từ nút đầu, dùng đường chéo trên của bảng tỉ sai phân. Hợp khi x gần đầu bảng.','Starts at the first node and uses the upper diagonal of the table. Suited to x near the start.')}</p>`+goiKeo(),
chu(E,D,s){const n=E.p.length,k=s-1,Z=i=>X(D.o[i]);let b;
 if(!s)b=T('Bắt đầu từ một nút, rồi thêm từng nút một. Mỗi nút mới chỉ thêm một số hạng.','Start from one node, then add nodes one at a time. Each new node adds just one term.');
 else{const te=`<i>f</i>[${(E.lui?D.o.slice(0,s).reverse():D.o.slice(0,s)).map(X).filter((_,i,a)=>a.length<4||i===0||i===a.length-1).join(s>3?',…,':', ')}]`;
  b=(k?T('Thêm nút','Add node'):T('Nút đầu tiên','First node'))+` <span class="m">${Z(k)}</span>`+(k?T(', cộng thêm số hạng',', add the term'):'')+`:<br><span class="m">`+(k?`${te} ${D.o.slice(0,k).map(i=>`(<i>x</i> − ${X(i)})`).join('')}<br>${te} = <b style="color:${E.m}">${g4(D.c[k])}</b>`:`<i>N</i>(<i>x</i>) = <b style="color:${E.m}">${g4(D.c[0])}</b>`)+`</span><br><span class="m"><i>N</i>(${E.xs}) = ${g4(Nk(D.q,D.c,s,E.xs))}</span>`}
 const hang=[];for(let r=0;r<2*n-1;r++){const h=r%2?['','']:[g4(E.p[r/2][0]),0];for(let j=0;j<n;j++){let v='';if(r>=j&&(r-j)%2===0&&(r-j)/2<n-j){const i=(r-j)/2,dung=E.lui?i+j===n-1:i===0;v=g4(D.B[j][i]);if(dung&&j<s)v=`<b style="color:${E.m}">${v}</b>`;else v=`<span style="color:#666">${v}</span>`}if(j===0){if(r%2===0)h[1]=v}else h[j+1]=v}hang.push(h)}
 return{buoc:b,loai:'tot',moi:-1,hang,tb:s===D.max?T('Newton tiến và lùi cho cùng một đa thức.','Forward and backward give the same polynomial.'):''}}
});
