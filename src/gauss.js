const f=t=>1+t*t+.4*t**3,DUNG=8/3,CG=1/Math.sqrt(3);
const duong=c=>{const a=f(-c),b=f(c),m=c>1e-9?(b-a)/(2*c):0;return t=>(a+b)/2+m*t};
// phần thừa: đường thẳng nằm trên đồ thị; phần thiếu: nằm dưới
const thuaThieu=c=>{const g=duong(c),N=4000;let u=0,v=0;for(let i=0;i<N;i++){const t=-1+2*(i+.5)/N,d=(g(t)-f(t))*2/N;if(d>0)u+=d;else v-=d}return[u,v]};
chay({ten:['Công thức Gauss hai điểm','Two-point Gauss formula'],zoom:false,coX0:true,giu:true,nhanTruot:'<i>c</i>',nhip:3000,ms:(E,D,s)=>s===2?2600:1000,
vd:[{ten:'',x0:.58,mien:[0,1],v:[-1.25,1.25,-.25,2.7]}],
tinh:(E,c)=>({c:Math.abs(c-.58)<.004?CG:c,max:3}),nhin:E=>E.v,
ve(g,E,D,s,t){const O=()=>0,c=s<2?1:s===2?1+(D.c-1)*t:D.c,L=duong(c);
 if(!s)g.vung(f,O,-1,1,'#1540c4',.2);
 else{g.vung(L,O,-1,1,'#999',.13);const N=200;let a=-1,d=L(-1+1e-6)>f(-1+1e-6);for(let i=1;i<=N;i++){const x=-1+2*i/N,q=L(x)>f(x);if((q!==d&&Math.abs(L(x)-f(x))>1e-9)||i===N){g.vung(L,f,a,x,d?'#a30000':'#1540c4',.38);a=x;d=q}}}
 g.doan(-1,0,-1,f(-1),'#888',1.5);g.doan(1,0,1,f(1),'#888',1.5);
 g.cong(f,'#1540c4',4,'',-1.12,1.12);
 if(s){const u=s===1?t:1;g.cong(L,'#a30000',4,'',-1,-1+2*u);[[-c,1],[c,2]].forEach(([x,i])=>{g.doan(x,0,x,f(x),'#a30000',2,'6 5');g.diem(x,f(x),'#a30000',8);if(c>.13)g.chu(x,0,sx('t',i),'#a30000',0,g.fs*1.35)})}
 if(!s||c<.9){g.chu(-1,0,'−1','#1c1c1c',0,g.fs*1.35);g.chu(1,0,'1','#1c1c1c',0,g.fs*1.35)}
 if(s){const X0=g.L+16;[['#a30000',T('phần thừa','excess')],['#1540c4',T('phần thiếu','deficit')]].forEach(([m,c],i)=>{const y=g.T+g.fs*(1.2+1.35*i);g.add(`<rect x="${X0}" y="${y-g.fs*.75}" width="${g.fs*1.2}" height="${g.fs*.85}" fill="${m}" fill-opacity=".45"/><text x="${X0+g.fs*1.6}" y="${y}" font-size="${g.fs}" fill="${m}" stroke="#fff" stroke-width="4" paint-order="stroke">${c}</text>`)})}},
cot:()=>[T('nút','nodes'),T('giá trị','value'),T('thừa','excess'),T('thiếu','deficit')],
gt:()=>`<p class="m"><i>f</i>(<i>t</i>) = 1 + <i>t</i>² + 0.4<i>t</i>³, [−1, 1], <i>I</i> = 8/3 ≈ 2.6667</p>`,
chu(E,D,s){const c=D.c,dg=Math.abs(c-CG)<1e-9,v=x=>`<span class="m">${x}</span>`,ten=dg?'±1/√3':'±'+g4(c),r=c=>{const[a,b]=thuaThieu(c);return[(f(-c)+f(c)).toFixed(4),a.toFixed(4),b.toFixed(4)]};
 const b=[T('Cần tính diện tích dưới đồ thị, chỉ dùng hai giá trị hàm.','We want the area under the graph, using only two function values.'),
  T('Công thức hình thang lấy hai nút ở hai đầu: đường thẳng nằm trên đồ thị, chỉ có phần thừa.','The trapezoidal rule takes the nodes at the ends: the line lies above the graph, so there is only excess.'),
  T('Dời hai nút vào trong, tới','Move the two nodes inward, to')+' '+v('<i>t</i> = '+ten)+T('. Phần thừa ở giữa giảm, hai đầu xuất hiện phần thiếu.','. The excess in the middle shrinks and a deficit appears at both ends.'),
  dg?T('Tại','At')+' '+v('<i>t</i> = ±1/√3')+T(' phần thừa bằng phần thiếu, nên diện tích đúng tuyệt đối:',' the excess equals the deficit, so the area is exact:')+'<br>'+v('<i>f</i>(−1/√3) + <i>f</i>(1/√3) = 8/3'):T('Với hai nút này, phần thừa và phần thiếu chưa bằng nhau:','With these nodes the excess and deficit are not equal:')+'<br>'+v(`<i>f</i>(−${g4(c)}) + <i>f</i>(${g4(c)}) = ${(f(-c)+f(c)).toFixed(4)}`)][s];
 const hang=[];if(s)hang.push(['±1',...r(1)]);if(s>1)hang.push([ten,...r(c)]);
 return{buoc:b,hang,loai:dg?'tot':'xau',tb:s===3?(dg?T('Đúng với mọi đa thức bậc không quá 3.','Exact for every polynomial of degree at most 3.'):T('Kéo c về khoảng 0.58 để hai phần bù nhau.','Move c to about 0.58 so that the two parts cancel.')):''}}
});
