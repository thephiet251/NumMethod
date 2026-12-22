// khớp đa thức bậc m theo bình phương bé nhất (hệ phương trình chuẩn)
function khop(p,m){const n=m+1,A=[...Array(n)].map((_,i)=>[...Array(n)].map((_,j)=>p.reduce((a,q)=>a+q[0]**(i+j),0)).concat(p.reduce((a,q)=>a+q[1]*q[0]**i,0)));
 for(let i=0;i<n;i++){let r=i;for(let k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[r][i]))r=k;[A[i],A[r]]=[A[r],A[i]];for(let k=0;k<n;k++)if(k!==i){const f=A[k][i]/A[i][i];for(let j=i;j<=n;j++)A[k][j]-=f*A[i][j]}}
 return[0,1,2].map(i=>i<n?A[i][n]/A[i][i]:0)}
const gt3=(c,x)=>c[0]+x*(c[1]+x*c[2]),SS=(p,c)=>p.reduce((a,q)=>a+(gt3(c,q[0])-q[1])**2,0);
// q: hai điểm kéo của đường thẳng tùy ý (chỉ kéo lên xuống)
const duong=q=>{const b=(q[1][1]-q[0][1])/(q[1][0]-q[0][0]);return[q[0][1]-b*q[0][0],b,0]};
const mX='#1540c4',mT='#13713a';
chay({ten:['Phương pháp bình phương bé nhất','Least squares fitting'],keo:true,zoom:false,nhip:2600,ms:(E,D,s)=>s>1?1600:700,
vd:[
{ten:'A + Bx: 6 điểm',te:'A + Bx: 6 points',m:1,p:[[1,2.1],[2,3.9],[3,6.2],[4,7.8],[5,10.1],[6,12]],q:[[.5,3.5],[6.5,9.5]],v:[0,10.5,-.5,14]},
{ten:'So sánh A + Bx và A + Bx + Cx²',te:'A + Bx versus A + Bx + Cx²',m:2,p:[[0,2.1],[1,1.2],[2,1.1],[3,2.2],[4,4.8],[5,8.1]],q:[[-.5,4],[5.5,4]],v:[-1,8,-2,10]}],
tinh:E=>({c:[duong(E.q),khop(E.p,1),khop(E.p,2)],max:E.m+1}),nhin:E=>E.v,
ve(g,E,D,s,t){const p=E.p,T0=D.c[0];
 const vuong=(c,m,mo)=>p.forEach(([x,y])=>{const f=gt3(c,x),a=g.x(x),u=g.y(y),w=g.y(f),h=Math.abs(u-w);g.add(`<rect x="${a}" y="${Math.min(u,w)}" width="${h}" height="${h}" fill="${m}" fill-opacity="${mo}" stroke="${m}" stroke-opacity="${mo>.1?1:.55}" stroke-width="1.5" clip-path="url(#k)"/>`)});
 const nhanS=(i,ten,v,m)=>g.add(`<text x="${g.L+16}" y="${g.T+g.fs*(1.4+1.5*i)}" font-size="${g.fs*1.2}" fill="${m}" stroke="#fff" stroke-width="5" paint-order="stroke">${ten}: <tspan font-style="italic">S</tspan> = ${v.toFixed(4)}</text>`);
 if(s){vuong(T0,mT,s>1?.05:.2);
  let c=null;if(s>1){const B=D.c[s-1],A=D.c[s-2];c=B.map((z,i)=>A[i]+(z-A[i])*t);vuong(c,mX,.2)}
  g.cong(x=>gt3(T0,x),mT,3,s>1?'10 6':'');
  if(c)g.cong(x=>gt3(c,x),mX,4);
  E.q.forEach(([x,y])=>{const X=g.x(x),Y=g.y(y);g.add(`<rect class="nut" x="${X-8}" y="${Y-8}" width="16" height="16" fill="#fff" stroke="${mT}" stroke-width="3" transform="rotate(45 ${X} ${Y})"/>`)});
  nhanS(0,T('Đường tùy ý','Arbitrary line'),SS(p,T0),mT);
  if(c)nhanS(1,t<1?T('Đang điều chỉnh','Adjusting'):s>2?T('Parabol tốt nhất','Best parabola'):T('Đường tốt nhất','Best line'),SS(p,c),mX)}
 p.forEach(q=>g.nut(q[0],q[1],'#a30000'))},
cot:()=>['<i>x<sub>k</sub></i>','<i>y<sub>k</sub></i>',`<span style="color:${mT}">${T('lệch, tùy ý','dev., arbitrary')}</span>`,`<span style="color:${mX}">${T('lệch, tốt nhất','dev., best')}</span>`],
gt:()=>`<p class="m"><i>S</i> = ∑ (<i>f</i>(<i>x<sub>k</sub></i>) − <i>y<sub>k</sub></i>)² → min</p><p class="goi">${T('Kéo hai hình thoi để đổi đường tùy ý, kéo các điểm đỏ để đổi số liệu.','Drag the two diamonds to change the arbitrary line, the red points to change the data.')}</p>`,
chu(E,D,s){const p=E.p,c=s>1?D.c[s-1]:null,a=D.c[0],Sa=SS(p,a),h=(v,u)=>` ${v<0?'−':'+'} ${Math.abs(v).toFixed(4)}${u}`;
 const f=(c,k)=>`<span class="m"><i>f</i>(<i>x</i>) = ${so(c[0],4)}${h(c[1],'<i>x</i>')}${k?h(c[2],'<i>x</i>²'):''}</span>`,S=v=>`<br><span class="m"><i>S</i> = <b>${v.toFixed(4)}</b></span>`;
 const b=!s?T('Tìm hàm đi gần các điểm nhất. Mỗi sai lệch được vẽ thành một hình vuông.','Find the function closest to the points. Each deviation is drawn as a square.'):s===1?T('Một đường thẳng tùy ý:','An arbitrary line:')+'<br>'+f(a)+S(Sa):(s===2?T('Đường thẳng tốt nhất:','Best straight line:'):T('Parabol tốt nhất:','Best parabola:'))+'<br>'+f(c,s>2)+S(SS(p,c));
 const hang=p.map(([x,y])=>[g4(x),g4(y),s?so(gt3(a,x)-y,4):'',c?so(gt3(c,x)-y,4):'']);
 if(s)hang.push(['<b><i>S</i></b>','',`<b style="color:${mT}">${Sa.toFixed(4)}</b>`,c?`<b style="color:${mX}">${SS(p,c).toFixed(4)}</b>`:'']);
 return{buoc:b,loai:'tot',moi:s?p.length:-1,hang,tb:s===2?T('Mọi đường thẳng khác đều có S lớn hơn.','Every other straight line has a larger S.'):s===3?T('Parabol cho S nhỏ hơn đường thẳng tốt nhất.','The parabola gives a smaller S than the best line.'):''}}
});
