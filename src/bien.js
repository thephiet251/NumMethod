// y'' − y' − 2y = cos x, y(0) = −0.3, y(π/2) = −0.1
const DN=x=>-.1*(Math.sin(x)+3*Math.cos(x)),BB=Math.PI/2;
const giai=n=>{const h=BB/n,l=1/h/h+1/(2*h),d=-2-2/h/h,u=1/h/h-1/(2*h),c=[],e=[];for(let k=1;k<n;k++){let b=Math.cos(k*h);if(k===1)b-=l*-.3;if(k===n-1)b-=u*-.1;const m=d-(k>1?l*c[k-2]:0);c.push(u/m);e.push((b-(k>1?l*e[k-2]:0))/m)}const y=Array(n+1);y[0]=-.3;y[n]=-.1;for(let k=n-1;k>=1;k--)y[k]=e[k-1]-(k<n-1?c[k-1]*y[k+1]:0);return y};
const NN=[4,8,16],YY=NN.map(giai),SO=NN.map((n,j)=>Math.max(...YY[j].map((y,k)=>Math.abs(y-DN(k*BB/n))))),CHO=-.2;
chay({ten:['Bài toán biên: sai phân hữu hạn','Boundary value problem: finite differences'],zoom:false,nhip:2300,ms:()=>1000,
vd:[{ten:'',v:[-.12,1.72,-.36,-.04]}],tinh:()=>({max:7}),nhin:E=>E.v,
ve(g,E,D,s,t){const h=BB/4,j=Math.max(0,s-5);
 for(let k=0;k<=4;k++)if(s<6)g.doan(k*h,-.36,k*h,-.04,'#ccc',1.5,'5 6');
 if(s>=5)g.cong(DN,XA,4,'',0,BB);
 if(s>=1&&s<=5){for(let k=1;k<4;k++){const y=s===5?CHO+(YY[0][k]-CHO)*t:CHO;if(s===5)g.diem(k*h,y,DO,9);else{g.add(`<circle cx="${g.x(k*h)}" cy="${g.y(CHO)}" r="${g.fs*.85}" fill="#fff" stroke="${DE}" stroke-width="2"/><text x="${g.x(k*h)}" y="${g.y(CHO)+g.fs*.36}" text-anchor="middle" font-size="${g.fs}">?</text>`)}}}
 if(s>=6){const n=NN[j],r=YY[j];r.forEach((y,k)=>{g.diem(k*BB/n,DN(k*BB/n)+(y-DN(k*BB/n))*1,DO,j>1?5:7)})}
 if(s>=2&&s<=4){const i=s-1,yy=k=>k===0?-.3:k===4?-.1:CHO,P=[i-1,i,i+1].map(k=>[g.x(k*h),g.y(yy(k))]),r=g.fs*1.15;g.add(`<path d="M${P[0]}L${P[1]}L${P[2]}" stroke="${CA}" stroke-width="5" fill="none" stroke-opacity="${.55*t}"/>`);P.forEach(p=>g.add(`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="none" stroke="${CA}" stroke-width="3.5" stroke-opacity="${t}"/>`))}
 g.diem(0,-.3,DE,9);g.diem(BB,-.1,DE,9);g.chu(0,-.3,T('biết','known'),DE,14,-14,'start');g.chu(BB,-.1,T('biết','known'),DE,-16,-12,'end');
 if(s>=1&&s<6)for(let k=0;k<=4;k++)g.chu(k*h,-.36,sx('x',k),DE,0,-10)},
cot:()=>['<i>n</i>',T('sai số lớn nhất','largest error')],
gt:()=>`<p class="m"><i>y</i>″ − <i>y</i>′ − 2<i>y</i> = cos <i>x</i><br><i>y</i>(0) = −0.3, &nbsp;<i>y</i>(π/2) = −0.1</p>`,
chu(E,D,s){const h=BB/4,l=1/h/h+1/(2*h),d=-2-2/h/h,u=1/h/h-1/(2*h),q=v=>so(Math.abs(v),2),pt=k=>`${q(l)}${I('y',k-1)} − ${q(d)}${I('y',k)} + ${q(u)}${I('y',k+1)} = ${so(Math.cos(k*h),4)}`;
 const b=s>5?T(`Lưới mịn hơn: ${NN[s-5]} đoạn, giải lại hệ.`,`Finer grid: ${NN[s-5]} intervals, solve again.`):[T('Biết giá trị ở <b>hai đầu</b>, không biết độ dốc ở đầu trái, nên không thể đi từng bước như Euler.','Values are known at <b>both ends</b>, but not the slope on the left, so we cannot march step by step as in Euler.'),
 T('Chia 4 đoạn. Ba nút bên trong là ba ẩn.','Use 4 intervals. The three interior nodes are the unknowns.'),
 ...[1,2,3].map(k=>T(`Thay đạo hàm tại nút ${k} bằng công thức hướng tâm: phương trình nối ba nút liền nhau.`,`Replace the derivatives at node ${k} by central differences: one equation linking three neighbouring nodes.`)+`<br>${mm(Array.from({length:k},(_,i)=>i===k-1?`<b>${pt(k)}</b>`:pt(i+1)).join('<br>'))}`),
 T('Ba phương trình, ba ẩn: giải <b>cùng lúc</b>. Ma trận ba đường chéo.','Three equations, three unknowns: solve them <b>all at once</b>. The matrix is tridiagonal.')+`<br>${mm([1,2,3].map(k=>`${I('y',k)} = ${so(YY[0][k],5)}`).join('<br>'))}`][s];
 return{buoc:b,loai:'tot',hang:s>=5?NN.slice(0,s-4).map((n,j)=>[n,kh(SO[j])]):[],tb:s===7?T(`h giảm 2 lần, sai số giảm khoảng 4 lần.`,`Halving h divides the error by about 4.`):''}}
});
