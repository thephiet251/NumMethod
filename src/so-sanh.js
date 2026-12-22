const PP=[[euler,DO,()=>'Euler'],[heun,CA,()=>T('cải tiến','improved')],[rk4,LU,()=>'RK4']],HE=[.4,.2,.1,.05,.025];
chay({ten:['So sánh ba phương pháp','Comparing the three methods'],zoom:false,nhip:1700,ms:()=>900,gon:true,
vd:[{ten:'',v:[-.08,2.2,0,5.8]}],tinh:()=>({max:9,r:PP.map(p=>HE.map(h=>day(p[0],h,Math.round(2/h))))}),nhin:E=>E.v,
ve(g,E,D,s,t){g.cong(Y,XA,s?7:4,'',0,2.05);if(s)g.o[g.o.length-1]=g.o.at(-1).replace('fill="none"','fill="none" stroke-opacity=".35"');
 D.r.forEach((R,p)=>{const m=PP[p][1];if(s<=5){for(let k=0;k<s;k++){const u=k===s-1?t:1,q=R[0];g.doan(k*.4,q[k],(k+u)*.4,q[k]+(q[k+1]-q[k])*u,m,3)}for(let k=0;k<=s;k++)if(k<s||t===1||!s)g.diem(k*.4,R[0][k],m,6)}
  else{const j=s-5,h=HE[j],q=R[j],a=R[j-1],o=k=>k%2?(a[(k-1)/2]+a[(k+1)/2])/2:a[k/2],z=k=>o(k)+(q[k]-o(k))*t;for(let k=1;k<q.length;k++){g.doan((k-1)*h,z(k-1),k*h,z(k),m,3);if(j<3)g.diem(k*h,z(k),m,4.5)}g.diem(2,z(q.length-1),m,6)}
  const yy=g.T+g.fs*(1.3+1.35*p);g.add(`<path d="M${g.x(.1)} ${yy-g.fs*.3}h34" stroke="${m}" stroke-width="4"/><text x="${g.x(.1)+44}" y="${yy}" font-size="${g.fs}" fill="${m}" stroke="#fff" stroke-width="4" paint-order="stroke">${PP[p][2]()}</text>`)})},
cot:(E,D,s)=>[s<=5?I('t','k'):'<i>h</i>',...PP.map(p=>`<span style="color:${p[1]}">${p[2]()}</span>`)],gt:()=>BT,
chu(E,D,s){const e=(p,j,k)=>Math.abs(Y(k*HE[j])-D.r[p][j][k]);let b,tb='';
 if(!s)b=T('Cùng điểm đầu, cùng bước <i>h</i> = 0.4. Đường xanh là nghiệm đúng.','Same starting point, same step <i>h</i> = 0.4. The blue curve is the exact solution.');
 else if(s<=5){b=T(`Bước ${s}: bảng ghi sai số của từng phương pháp.`,`Step ${s}: the table lists the error of each method.`);if(s===5)tb=T('RK4 nằm sát nghiệm đúng dù bước lớn.','RK4 stays on the exact solution even with a large step.')}
 else{b=T('Giảm bước một nửa: ','Halve the step: ')+mm(`<i>h</i> = ${HE[s-5]}`)+'.<br>'+T('Bảng ghi sai số tại <i>t</i> = 2.','The table lists the errors at <i>t</i> = 2.');if(s===9)tb=T('h giảm 2 lần, sai số giảm khoảng 2, 4 và 16 lần.','Halving h divides the errors by about 2, 4 and 16.')}
 const hang=[];if(s<=5)for(let k=1;k<=s;k++)hang.push([(k*.4).toFixed(1),...[0,1,2].map(p=>kh(e(p,0,k),1))]);else for(let j=0;j<=s-5;j++)hang.push([HE[j],...[0,1,2].map(p=>kh(e(p,j,Math.round(2/HE[j])),2))]);
 return{buoc:b,tb,loai:'tot',hang}}
});
