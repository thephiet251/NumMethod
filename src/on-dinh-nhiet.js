// dữ liệu đầu tam giác, h = 0.1; thanh kéo λ
const N=10,h=.1,TG=[...Array(N+1)].map((_,i)=>1-Math.abs(i-5)/5);
const F={h:(u,l)=>u.map((v,i)=>i&&i<N?l*u[i-1]+(1-2*l)*v+l*u[i+1]:0),
 a:(u,l)=>{const c=[],d=[];for(let i=1;i<N;i++){const m=1+2*l+(i>1?l*c[i-2]:0);c.push(-l/m);d.push((u[i]+(i>1?l*d[i-2]:0))/m)}const r=Array(N+1).fill(0);for(let i=N-1;i>=1;i--)r[i]=d[i-1]-(i<N-1?c[i-1]*r[i+1]:0);return r}};
const dung0=(x,t)=>{let a=0;for(let m=1;m<200;m+=2)a+=8/(Math.PI*m)**2*(m%4===1?1:-1)*Math.sin(m*Math.PI*x)*Math.exp(-m*m*Math.PI**2*t);return a};
chay({ten:['Ổn định và không ổn định','Stability and instability'],zoom:false,coX0:true,giu:true,nhanTruot:'λ',nhip:800,ms:()=>450,gon:true,
vd:[{ten:'Sơ đồ hiện',te:'Explicit scheme',k:'h',x0:.6,mien:[.1,1]},{ten:'Sơ đồ ẩn',te:'Implicit scheme',k:'a',x0:3,mien:[.1,5]}],
tinh(E,l){const L=[TG];for(let j=0;j<20;j++)L.push(F[E.k](L[j],l));return{L,l,on:E.k==='a'||l<=.5+1e-9,max:20}},
nhin:(E,D)=>D.on?[-.03,1.03,-.12,1.12]:[-.03,1.03,-2.3,2.3],
ve(g,E,D,s,t){const a=D.L[Math.max(0,s-1)],b=D.L[s],z=i=>a[i]+(b[i]-a[i])*t,m=D.on?LU:DO,tt=s*D.l*h*h;
 g.cong(x=>1-Math.abs(x-.5)*2,'#aaa',2,'7 6',0,1);if(s)g.cong(x=>dung0(x,tt),XA,3,'',0,1);
 for(let i=0;i<N;i++)g.doan(i*h,z(i),(i+1)*h,z(i+1),m,3.5);for(let i=0;i<=N;i++)g.diem(i*h,z(i),m,7);
 [[m,T('sơ đồ','scheme')],[XA,T('nghiệm đúng','exact')]].forEach(([c,n],i)=>{const y=g.T+g.fs*(1.2+1.3*i);g.add(`<path d="M${g.w-g.R-g.fs*7.6} ${y-g.fs*.3}h30" stroke="${c}" stroke-width="4"/><text x="${g.w-g.R-g.fs*7.6+36}" y="${y}" font-size="${g.fs}" fill="${c}" stroke="#fff" stroke-width="4" paint-order="stroke">${n}</text>`)})},
cot:()=>['<i>j</i>',I('t','j'),T('lớn nhất |<i>u</i>|','largest |<i>u</i>|')],
gt:(E,l)=>`<p class="m"><i>h</i> = 0.1, &nbsp;λ = ${so(l,2)}, &nbsp;<i>k</i> = λ<i>h</i>² = ${(l*h*h).toFixed(4)}</p>`,
chu(E,D,s){const l=D.l,hi=E.k==='h',M=j=>Math.max(...D.L[j].map(Math.abs));let b,tb='';
 if(!s)b=T('Nhiệt độ đầu có dạng tam giác. Bấm Tự chạy, rồi kéo λ để so sánh.','The initial temperature is a triangle. Press Play, then drag λ to compare.');
 else if(!hi){b=T('Sơ đồ ẩn: đường cong trơn, giảm dần, dù λ lớn.','Implicit scheme: smooth and decaying, even for large λ.');tb=T('Ổn định với mọi λ. Kéo λ để kiểm tra.','Stable for every λ. Drag λ to check.')}
 else if(D.on){b=T('Hệ số giữa ','The middle coefficient ')+mm(`1 − 2λ = ${so(1-2*l,2)}`)+T(' không âm: giá trị mới là trung bình có trọng số của ba giá trị cũ.',' is non-negative: each new value is a weighted average of three old ones.');tb=T('λ ≤ 0.5: ổn định.','λ ≤ 0.5: stable.')}
 else{b=T('Hệ số giữa ','The middle coefficient ')+mm(`1 − 2λ = ${so(1-2*l,2)}`)+T(' âm. Răng cưa bị nhân với ',' is negative. The sawtooth is multiplied by about ')+mm(`1&nbsp;−&nbsp;4λ&nbsp;=&nbsp;${so(1-4*l,2)}`)+T(' sau mỗi bước.',' at every step.');tb=T('λ > 0.5: không ổn định.','λ > 0.5: unstable.')}
 const hang=[];for(let j=Math.max(0,s-6);j<=s;j++)hang.push([j,(j*l*h*h).toFixed(4),M(j)>1e4?kh(M(j)):M(j).toFixed(4)]);
 return{buoc:b,tb,loai:D.on?'tot':'xau',hang}}
});
