const mI='<i>x</i>',ND=7;
chay({ten:['Phương pháp chia đôi','Bisection method'],duoi:.3,
vd:[
{ten:'x³ − x − 1 = 0',ab:[1,2],f:x=>x**3-x-1,v:[.93,2.07,-1.8,5.6]},
{ten:'5x³ − cos 3x = 0',ab:[0,1],f:x=>5*x**3-Math.cos(3*x),v:[-.07,1.07,-1.8,6.6]},
{ten:'√x − cos x = 0',ab:[0,1],f:x=>x<0?NaN:Math.sqrt(x)-Math.cos(x),v:[-.07,1.07,-1.2,.7]}],
tinh(E){const r=[];let[a,b]=E.ab;for(let n=0;n<=ND;n++){const x=(a+b)/2,y=E.f(x);r.push({a,b,x,y});if(E.f(a)*y<0)b=x;else a=x}return{r,max:2*ND+1}},
nhin(E,D,s,z){if(!z)return E.v;const{a,b}=D.r[Math.floor(s/2)],p=(b-a)*.2,y=[0,E.f(a),E.f(b)],l=Math.min(...y),h=Math.max(...y),q=(h-l)*.25;return[a-p,b+p,l-q,h+q]},
ve(g,E,D,s,t){const n=Math.floor(s/2),R=D.r[n],ph=s%2;let a=R.a,b=R.b;if(!ph&&s&&t<1){const o=D.r[n-1];a=o.a+(a-o.a)*t;b=o.b+(b-o.b)*t}
 g.add(`<rect clip-path="url(#k)" x="${g.x(a)}" y="${g.T}" width="${g.x(b)-g.x(a)}" height="${g.pb-g.T}" fill="#1540c4" fill-opacity=".09"/>`);
 g.cong(E.f,'#1540c4');
 for(const[c,l]of[[a,'a'],[b,'b']]){g.doan(c,0,c,E.f(c),'#777',2,'6 5');g.diem(c,E.f(c),'#1540c4',6);g.chu(c,0,sx(l,n),'#1540c4',l==='a'?-6:6,E.f(c)<0?-8:g.fs*1.2,l==='a'?'end':'start')}
 if(ph){g.doan(R.x,0,R.x,R.y*t,'#a30000',3);g.diem(R.x,0,'#a30000',7);if(t===1)g.diem(R.x,R.y,'#a30000',7);g.chu(R.x,0,sx('x',n),'#a30000',0,R.y<0?-10:g.fs*1.3)}
 const top=g.pb+14,hh=(g.h-g.B-top)/(ND+1),x1=g.L,x2=g.w-g.R,kep=v=>Math.min(x2,Math.max(x1,v));
 for(let i=0;i<=n;i++){const q=D.r[i],y=top+hh*(i+.5),A=i===n?a:q.a,B=i===n?b:q.b,m=i===n?'#a30000':'#9a9a9a',u=kep(g.x(A)),w=Math.max(u+2,kep(g.x(B)));
  g.add(`<path d="M${u} ${y}H${w}M${u} ${y-hh*.3}V${y+hh*.3}M${w} ${y-hh*.3}V${y+hh*.3}" stroke="${m}" stroke-width="3"/><text x="${x1-8}" y="${y+hh*.3}" text-anchor="end" font-size="${Math.min(hh*.85,g.fs*.85)}" fill="${m}">${i}</text>`)}},
cot:()=>['<i>n</i>','<i>a<sub>n</sub></i>','<i>b<sub>n</sub></i>','<i>x<sub>n</sub></i>','<i>f</i>(<i>x<sub>n</sub></i>)',T('cận sai số','error bound')],
gt:E=>`<p class="m"><i>f</i>(${mI}) = ${E.ten.replace(' = 0','').replace(/x/g,mI)}, [<i>a</i>, <i>b</i>] = [${E.ab[0]}, ${E.ab[1]}]</p>`,
chu(E,D,s){const n=Math.floor(s/2),R=D.r[n],dau=y=>y>0?'+':'−',g=v=>String(+v.toFixed(7));let buoc;
 if(s%2)buoc=T('Tính điểm giữa:','Compute the midpoint:')+`<br><span class="m">${X(n)} = (${g(R.a)} + ${g(R.b)}) / 2 = <b>${g(R.x)}</b><br><i>f</i>(${X(n)}) ${R.y>0?'&gt;':'&lt;'} 0</span>`;
 else if(!s)buoc=`<span class="m"><i>f</i>(${g(R.a)}) = ${so(E.f(R.a),4)}, <i>f</i>(${g(R.b)}) = ${so(E.f(R.b),4)}</span><br>`+T('Hai đầu mút trái dấu nên có nghiệm trong khoảng.','The endpoint values have opposite signs, so a root lies between them.');
 else{const o=D.r[n-1],tr=R.a===o.x;buoc=`<span class="m">${X(n-1)}</span> `+T(`thay đầu mút ${tr?'trái':'phải'} vì hàm cùng dấu tại đó:`,`replaces the ${tr?'left':'right'} endpoint, where the function has the same sign:`)+`<br><span class="m">[<i>a</i><sub>${n}</sub>, <i>b</i><sub>${n}</sub>] = <b>[${g(R.a)}, ${g(R.b)}]</b></span>`}
 const N=s%2?n+1:n;return{buoc,hang:D.r.slice(0,N).map((r,i)=>[i,g(r.a),g(r.b),g(r.x),dau(r.y),can((E.ab[1]-E.ab[0])/2**(i+1))]),tb:s===D.max?T('Sau mỗi bước, khoảng chứa nghiệm giảm một nửa.','Each step halves the interval containing the root.'):'',loai:'tot'}}
});
