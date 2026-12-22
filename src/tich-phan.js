// Một đoạn trước, rồi nhiều đoạn. Cùng một hàm cho cả ba công thức.
const f=x=>1+.6*Math.sin(1.3*x)+.25*x,F=x=>x-.6/1.3*Math.cos(1.3*x)+.125*x*x,A=.6,B=3.4,DUNG=F(B)-F(A);
const nut=n=>[...Array(n+1)].map((_,i)=>A+(B-A)*i/n);
const par=(x,p)=>p.reduce((a,q,k)=>a+q[1]*p.reduce((b,r,j)=>j===k?b:b*(x-r[0])/(q[0]-r[0]),1),0);
const LO={
 t:{n:[1,4,4,8,16],w:(k,n)=>k===0||k===n?1:2,gt:n=>{const x=nut(n),h=(B-A)/n;return h/2*x.reduce((a,z,k)=>a+f(z)*LO.t.w(k,n),0)},manh:n=>nut(n).slice(0,-1).map((a,k)=>{const b=nut(n)[k+1];return{a,b,g:x=>f(a)+(f(b)-f(a))*(x-a)/(b-a)}}),mau:'#a30000'},
 s:{n:[2,4,4,8,16],w:(k,n)=>k===0||k===n?1:k%2?4:2,gt:n=>{const x=nut(n),h=(B-A)/n;return h/3*x.reduce((a,z,k)=>a+f(z)*LO.s.w(k,n),0)},manh:n=>{const x=nut(n),r=[];for(let k=0;k<n;k+=2){const p=[0,1,2].map(i=>[x[k+i],f(x[k+i])]);r.push({a:x[k],b:x[k+2],g:z=>par(z,p)})}return r},mau:'#a30000'},
 m:{n:[1,4,4,8,16],gt:n=>{const h=(B-A)/n;return h*[...Array(n)].reduce((a,_,k)=>a+f(A+(k+.5)*h),0)},manh:n=>nut(n).slice(0,-1).map((a,k)=>{const b=nut(n)[k+1],y=f((a+b)/2);return{a,b,giua:(a+b)/2,g:()=>y}}),mau:'#a30000'}};
chay({ten:['Tính gần đúng tích phân','Numerical integration'],zoom:false,nhip:2800,ms:(E,D,s)=>s===3?2200:1000,
vd:[{ten:'Công thức hình thang',te:'Trapezoidal rule',k:'t',v:[-.1,3.9,-.28,2.45]},{ten:'Công thức Simpson',te:'Simpson’s rule',k:'s',v:[-.1,3.9,-.28,2.45]},{ten:'Công thức điểm giữa',te:'Midpoint rule',k:'m',v:[-.1,3.9,-.28,2.45]}],
tinh:E=>({max:6}),nhin:E=>E.v,
ve(g,E,D,s,t){const L=LO[E.k],n=s<2?L.n[0]:L.n[s-2],M=L.manh(n),O=()=>0,h=(B-A)/n;
 if(s<2)g.vung(f,O,A,B,'#1540c4',s?.08:.2);
 M.forEach((q,i)=>{let e=q.b;if(s===3||s===1){const T1=A+(B-A)*(s===3||s===1?t:1);e=Math.min(q.b,T1)}if(s===0||e<=q.a)return;
  if(s>=2){g.vung(q.g,O,q.a,e,L.mau,i%2?.13:.22);if(n<=8)g.doan(q.a,0,q.a,q.g(q.a),L.mau,1.5);if(e===q.b)g.doan(q.b,0,q.b,q.g(q.b),L.mau,1.5)}
  g.cong(q.g,L.mau,3.5,'',q.a,e)});
 g.cong(f,'#1540c4',4,'',.25,3.65);
 if(E.k==='m'){if(s)M.forEach(q=>{if(q.giua<=A+(B-A)*(s===3?t:1)+1e-9){g.doan(q.giua,0,q.giua,f(q.giua),'#888',1.5,'6 5');g.diem(q.giua,f(q.giua),L.mau,n>8?4:7)}})}
 else if(s)nut(n).forEach((x,k)=>{if(s===3&&x>A+(B-A)*t+1e-9)return;if(E.k==='s'&&k%2)g.doan(x,0,x,f(x),'#888',1.5,'6 5');g.diem(x,f(x),L.mau,n>8?4:7)});
 if(s===4&&L.w)nut(n).forEach((x,k)=>{const w=L.w(k,n),m=w===1?'#1c1c1c':w===4?'#a30000':'#1540c4',r=g.fs*.85,X0=g.x(x),Y0=g.y(f(x))-g.fs*1.9;g.add(`<circle cx="${X0}" cy="${Y0}" r="${r}" fill="#fff" stroke="${m}" stroke-width="2.5"/><text x="${X0}" y="${Y0+g.fs*.36}" text-anchor="middle" font-size="${g.fs*1.1}" font-weight="700" fill="${m}">${w}</text>`)});
 if(n===4&&s>2&&E.k!=='m')nut(n).forEach((x,k)=>g.chu(x,0,sx('x',k),'#1c1c1c',0,g.fs*1.35));else{g.chu(A,0,'<tspan font-style="italic">a</tspan>','#1c1c1c',0,g.fs*1.35);g.chu(B,0,'<tspan font-style="italic">b</tspan>','#1c1c1c',0,g.fs*1.35)}
 if(!s)g.chu(2,.75,T('<tspan font-style="italic">I</tspan> = ?','<tspan font-style="italic">I</tspan> = ?'),'#1540c4')},
cot:()=>[T('số đoạn','intervals'),T('giá trị','value'),T('sai số','error')],
gt:()=>`<p class="m"><i>f</i>(<i>x</i>) = 1 + 0.6 sin 1.3<i>x</i> + 0.25<i>x</i>, [<i>a</i>, <i>b</i>] = [0.6, 3.4]<br><i>I</i> = ${DUNG.toFixed(6)}</p>`,
chu(E,D,s){const L=LO[E.k],n=s<2?L.n[0]:L.n[s-2],k=E.k,v=x=>`<span class="m">${x}</span>`,Y=i=>`<i>y</i><sub>${i}</sub>`;
 const CT={t:['<i>I</i> ≈ (<i>b</i> − <i>a</i>)/2 · (<i>f</i>(<i>a</i>) + <i>f</i>(<i>b</i>))',`<i>h</i>/2 · (${Y(0)} + 2${Y(1)} + 2${Y(2)} + 2${Y(3)} + ${Y(4)})`],s:['<i>I</i> ≈ <i>h</i>/3 · (<i>f</i>(<i>a</i>) + 4<i>f</i>(<i>a</i>+<i>h</i>) + <i>f</i>(<i>b</i>))',`<i>h</i>/3 · (${Y(0)} + 4${Y(1)} + 2${Y(2)} + 4${Y(3)} + ${Y(4)})`],m:['<i>I</i> ≈ (<i>b</i> − <i>a</i>) · <i>f</i>((<i>a</i>+<i>b</i>)/2)','<i>h</i> · (<i>f</i>(<i>x̄</i><sub>0</sub>) + <i>f</i>(<i>x̄</i><sub>1</sub>) + <i>f</i>(<i>x̄</i><sub>2</sub>) + <i>f</i>(<i>x̄</i><sub>3</sub>))']}[k];
 const b=[T('Cần tính diện tích dưới đồ thị.','We want the area under the graph.'),
  {t:T('Thay đồ thị bằng đường thẳng qua hai đầu mút.','Replace the graph by the straight line through the two endpoints.'),s:T('Thay đồ thị bằng parabol qua ba điểm: hai đầu và điểm giữa.','Replace the graph by the parabola through three points: the two ends and the middle.'),m:T('Thay đồ thị bằng đường nằm ngang qua điểm giữa.','Replace the graph by the horizontal line through the midpoint.')}[k],
  {t:T('Diện tích hình thang:','Area of the trapezoid:'),s:T('Diện tích dưới parabol:','Area under the parabola:'),m:T('Diện tích hình chữ nhật:','Area of the rectangle:')}[k]+'<br>'+v(CT[0]),
  {t:T('Chia thành 4 đoạn, mỗi đoạn một hình thang.','Split into 4 intervals, one trapezoid each.'),s:T('Chia thành 4 đoạn, cứ hai đoạn một parabol.','Split into 4 intervals, one parabola per pair.'),m:T('Chia thành 4 đoạn, mỗi đoạn một hình chữ nhật.','Split into 4 intervals, one rectangle each.')}[k],
  {t:T('Nút bên trong thuộc hai hình thang nên được đếm hai lần:','An interior node belongs to two trapezoids, so it counts twice:'),s:T('Nút lẻ có hệ số 4; nút chẵn bên trong thuộc hai parabol nên có hệ số 1 + 1 = 2:','Odd nodes have weight 4; interior even nodes belong to two parabolas, so weight 1 + 1 = 2:'),m:T('Cộng diện tích các hình chữ nhật:','Add the areas of the rectangles:')}[k]+'<br>'+v(CT[1])][s]||T(`Chia thành ${n} đoạn.`,`Split into ${n} intervals.`);
 const ds=[];if(s>=2)ds.push(L.n[0]);if(s>=3)ds.push(4);if(s>=5)ds.push(8);if(s>=6)ds.push(16);
 const e=x=>Math.abs(x)<1e-3?((+Math.abs(x).toExponential(2).split('e')[0]).toFixed(2)+'·10'+mu(+Math.abs(x).toExponential(2).split('e')[1])):Math.abs(x).toFixed(5),er=n=>L.gt(n)-DUNG;
 return{buoc:b,loai:'tot',hang:ds.map(n=>[n,L.gt(n).toFixed(6),e(er(n))]),tb:s===6?T(`Từ 8 lên 16 đoạn, sai số giảm ${Math.abs(er(8)/er(16)).toFixed(1)} lần.`,`From 8 to 16 intervals the error falls ${Math.abs(er(8)/er(16)).toFixed(1)} times.`):''}}
});
