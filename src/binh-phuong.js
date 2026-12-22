// khớp đa thức bậc m theo bình phương bé nhất (hệ phương trình chuẩn)
function khop(p,m){const n=m+1,A=[...Array(n)].map((_,i)=>[...Array(n)].map((_,j)=>p.reduce((a,q)=>a+q[0]**(i+j),0)).concat(p.reduce((a,q)=>a+q[1]*q[0]**i,0)));
 for(let i=0;i<n;i++){let r=i;for(let k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[r][i]))r=k;[A[i],A[r]]=[A[r],A[i]];for(let k=0;k<n;k++)if(k!==i){const f=A[k][i]/A[i][i];for(let j=i;j<=n;j++)A[k][j]-=f*A[i][j]}}
 return[0,1,2].map(i=>i<n?A[i][n]/A[i][i]:0)}
const gt3=(c,x)=>c[0]+x*(c[1]+x*c[2]),SS=(p,c)=>p.reduce((a,q)=>a+(gt3(c,q[0])-q[1])**2,0);
chay({ten:['Phương pháp bình phương bé nhất','Least squares fitting'],keo:true,zoom:false,
vd:[
{ten:'A + Bx: 6 điểm',te:'A + Bx: 6 points',m:1,p:[[1,2.1],[2,3.9],[3,6.2],[4,7.8],[5,10.1],[6,12]],v:[0,10.5,-.5,14]},
{ten:'So sánh A + Bx và A + Bx + Cx²',te:'A + Bx versus A + Bx + Cx²',m:2,p:[[0,2.1],[1,1.2],[2,1.1],[3,2.2],[4,4.8],[5,8.1]],v:[-1,8,-2,10]}],
tinh:E=>({c:[0,1,2].slice(0,E.m+1).map(m=>khop(E.p,m)),max:E.m+1}),nhin:E=>E.v,
ve(g,E,D,s,t){const p=E.p;if(s){const B=D.c[s-1],A=s>1?D.c[s-2]:B,c=B.map((z,i)=>A[i]+(z-A[i])*t);
  p.forEach(([x,y])=>{const f=gt3(c,x),a=g.x(x),u=g.y(y),w=g.y(f),h=Math.abs(u-w);g.add(`<rect x="${a}" y="${Math.min(u,w)}" width="${h}" height="${h}" fill="#c75b00" fill-opacity=".2" stroke="#c75b00" stroke-width="1.5" clip-path="url(#k)"/>`)});
  g.cong(x=>gt3(c,x),'#1540c4',4);
  g.add(`<text x="${g.L+16}" y="${g.T+g.fs*1.6}" font-size="${g.fs*1.35}" fill="#a35000" stroke="#fff" stroke-width="5" paint-order="stroke"><tspan font-style="italic">S</tspan> = ${SS(p,c).toFixed(4)}</text>`)}
 p.forEach(q=>g.nut(q[0],q[1],'#a30000'))},
cot:()=>['<i>x<sub>k</sub></i>','<i>y<sub>k</sub></i>','<i>f</i>(<i>x<sub>k</sub></i>)','<i>f</i>(<i>x<sub>k</sub></i>) − <i>y<sub>k</sub></i>'],
gt:()=>`<p class="m"><i>S</i> = ∑ (<i>f</i>(<i>x<sub>k</sub></i>) − <i>y<sub>k</sub></i>)² → min</p>`+goiKeo(),
chu(E,D,s){const p=E.p,c=s?D.c[s-1]:null,h=(v,u)=>` ${v<0?'−':'+'} ${Math.abs(v).toFixed(4)}${u}`;
 const f=c&&`<span class="m"><i>f</i>(<i>x</i>) = ${so(c[0],4)}${s>1?h(c[1],'<i>x</i>'):''}${s>2?h(c[2],'<i>x</i>²'):''}</span>`;
 const b=!s?T('Tìm hàm đi gần các điểm nhất. Mỗi sai lệch được vẽ thành một hình vuông.','Find the function closest to the points. Each deviation is drawn as a square.'):[T('Hằng số tốt nhất (trung bình cộng):','Best constant (the mean):'),T('Đường thẳng tốt nhất:','Best straight line:'),T('Parabol tốt nhất:','Best parabola:')][s-1]+'<br>'+f+`<br><span class="m"><i>S</i> = <b>${SS(p,c).toFixed(4)}</b></span>`;
 return{buoc:b,loai:'tot',moi:-1,hang:p.map(([x,y])=>[g4(x),g4(y),c?so(gt3(c,x),4):'',c?so(gt3(c,x)-y,4):'']),tb:s===D.max?T('Tổng diện tích các hình vuông là nhỏ nhất với dạng hàm này.','The total area of the squares is minimal for this type of function.'):''}}
});
