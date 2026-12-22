const mI='<i>x</i>';
chay({ten:['Phương pháp Newton','Newton’s method'],coX0:true,
vd:[
{ten:'ln(x−1) + cos(x−1) = 0',ab:[1.3,2],m1:.158,x0:1.3,mien:[1.05,2.3],v:[.9,2.4,-1.3,1],dk:x=>x>1,bien:1,f:x=>x>1?Math.log(x-1)+Math.cos(x-1):NaN,d:x=>1/(x-1)-Math.sin(x-1),h:x=>-1/(x-1)**2-Math.cos(x-1)},
{ten:'x³ − 3x + 1 = 0',ab:[0,.5],m1:2.25,x0:0,mien:[-.5,.9],v:[-.6,1,-1.4,2.6],dk:()=>true,f:x=>x**3-3*x+1,d:x=>3*x*x-3,h:x=>6*x},
{ten:'x² − 5 = 0',ab:[2,3],m1:4,x0:3,mien:[.5,4],v:[.2,4.3,-6,12],dk:()=>true,f:x=>x*x-5,d:x=>2*x,h:()=>2}],
tinh(E,x0){const xs=[x0];let dung='';for(let n=0;n<5;n++){const a=xs[n];if(Math.abs(E.d(a))<1e-9){dung='ngang';break}const b=a-E.f(a)/E.d(a);xs.push(b);if(!E.dk(b)){dung='mien';break}if(Math.abs(b-a)<1e-10)break}
 return{xs,dung,max:2*(xs.length-1)}},
nhin(E,D,s,z){const n=Math.floor((s+1)/2),k=Math.floor(s/2);let[a,b,c,d]=E.v;
 if(z&&k>=1&&E.dk(D.xs[k])){const u=D.xs[k-1],w=D.xs[k],lo=Math.min(u,w),hi=Math.max(u,w),p=Math.max((hi-lo)*.45,5e-4);a=lo-p;b=hi+p;if(E.bien)a=Math.max(a,E.bien+1e-3);
  const y=[0,E.f(u),E.f(w)],l=Math.min(...y),h=Math.max(...y),q=Math.max((h-l)*.3,1e-5);return[a,b,l-q,h+q]}
 for(const x of D.xs.slice(0,k+1)){if(x<a+.05)a=Math.max(x-.3,-8);if(x>b-.05)b=Math.min(x+.3,12)}return[a,b,c,d]},
ve(g,E,D,s,t){const[a,b]=E.ab,k=Math.floor(s/2),xs=D.xs;
 g.add(`<rect x="${g.x(a)}" y="${g.T}" width="${g.x(b)-g.x(a)}" height="${g.pb-g.T}" fill="#1540c4" fill-opacity=".06" clip-path="url(#k)"/>`);
 if(E.bien&&g.trong(E.bien)){g.doan(E.bien,g.v[2],E.bien,g.v[3],'#777',2,'3 5')}
 g.cong(E.f,'#1540c4');
 const H=g.v[3]-g.v[2];
 for(let i=0;2*i<s;i++){const x=xs[i],y=E.f(x),last=2*i+1===s,m=last||2*i+2===s?'#a30000':'#d99a9a';
  const u=last?t:1;g.doan(x,0,x,y*u,'#777',2,'6 5');if(u===1||!last)g.diem(x,y,m,7);
  if(s>=2*i+2){const w=2*i+2===s?t:1,z=xs[i+1],xe=x+(z-x)*w;g.doan(x,y,xe,y+E.d(x)*(xe-x),m,3);
   const o=x-(z-x)*.25;g.doan(x,y,o,y+E.d(x)*(o-x),m,3)}}
 const c=s%2===0&&t<1&&s?k:k+1;xs.slice(0,c).forEach((x,i)=>g.diem(x,0,i===c-1?'#a30000':'#c75b00',7));g.nhanX(xs.slice(0,c),'#a30000')},
cot:()=>['<i>n</i>','<i>x<sub>n</sub></i>',T('cận sai số','error bound')],
gt(E,x0){const[a,b]=E.ab,tr=x0>=a&&x0<=b,ok=E.f(x0)*E.h((a+b)/2)>0,m=`<span class="m"><i>f</i>(${X(0)})</span>`,h='<span class="m"><i>f</i>″</span>';
 return`<p class="m"><i>f</i>(${mI}) = ${E.ten.replace(' = 0','').replace(/x/g,mI)}, [<i>a</i>, <i>b</i>] = [${a}, ${b}]</p><p>${!tr?`<span class="m">${X(0)}</span> `+T('nằm ngoài [a, b]','is outside [a, b]'):m+(ok?T(' cùng dấu ',' has the same sign as '):T(' trái dấu ',' has the opposite sign to '))+h+': '+(ok?T('thỏa điều kiện Fourier','Fourier condition holds'):T('không thỏa điều kiện Fourier','Fourier condition fails'))}</p>`},
chu(E,D,s){const k=Math.floor(s/2),xs=D.xs,[a,b]=E.ab,tr=x=>x>=a&&x<=b;let buoc,tb='',loai='';
 if(!s)buoc=T('Chọn ','Choose ')+`<span class="m">${X(0)} = ${so(xs[0],2)}</span>.<br><span class="m">${X('n')} = ${X('n−1')} − <i>f</i>(${X('n−1')}) / <i>f</i>′(${X('n−1')})</span>`;
 else if(s%2)buoc=T(`Lấy điểm trên đồ thị tại `,`Take the point on the graph at `)+`<span class="m">${X(k)}</span>:<br><span class="m"><i>f</i>(${X(k)}) = ${so(E.f(xs[k]))}<br><i>f</i>′(${X(k)}) = ${so(E.d(xs[k]))}</span>`;
 else buoc=T('Tiếp tuyến cắt trục <i>Ox</i> tại ','The tangent meets the <i>x</i>-axis at ')+`<span class="m">${X(k)}</span>:<br><span class="m">${X(k)} = ${so(xs[k-1])} − ${ng(E.f(xs[k-1]))} / ${ng(E.d(xs[k-1]))}<br>&nbsp;&nbsp;&nbsp; = <b>${so(xs[k],8)}</b></span>`;
 if(s===D.max){loai='xau';if(D.dung==='mien')tb=T(`x${'₀₁₂₃₄₅'[k]} nằm ngoài miền xác định (x > 1): phương pháp thất bại.`,`x${'₀₁₂₃₄₅'[k]} is outside the domain (x > 1): the method fails.`);
  else if(D.dung==='ngang')tb=T('Tiếp tuyến nằm ngang: không tính được bước tiếp theo.','The tangent is horizontal: the next step is undefined.');
  else if(!tr(xs[k]))tb=T('Dãy không về nghiệm trong [a, b].','The sequence does not reach the root in [a, b].');
  else{loai='tot';tb=T('Dãy hội tụ về nghiệm trong [a, b].','The sequence converges to the root in [a, b].')}}
 else if(s%2===0&&k&&!tr(xs[k])){loai='xau';tb=T('Điểm vừa tính nằm ngoài [a, b].','This iterate is outside [a, b].')}
 return{buoc,tb,loai,hang:xs.slice(0,k+1).map((x,i)=>[i,so(x,8),i&&tr(x)?can(Math.abs(E.f(x))/E.m1):i?'—':''])}}
});
