const HE=[.4,.2,.1,.05];
chay({ten:['Phương pháp Euler','Euler’s method'],zoom:false,nhip:2000,ms:()=>900,
vd:[{ten:'',v:[-.08,2.2,0,5.8]}],tinh:()=>({max:9,y:HE.map(h=>day(euler,h,Math.round(2/h)))}),nhin:E=>E.v,
ve(g,E,D,s,t){g.truong(f);const q=D.y[0];
 if(s>=1&&s<=5&&s>1)g.cong(qua((s-1)*.4,q[s-1]),'#888',2,'6 6',(s-1)*.4,2.2);
 g.cong(Y,XA,4,'',0,2.05);
 if(s<=6){const n=Math.min(s,5);for(let k=0;k<n;k++){const u=k===s-1?t:1;g.doan(k*.4,q[k],(k+u)*.4,q[k]+(q[k+1]-q[k])*u,DO,4)}
  for(let k=0;k<=n;k++)if(k<s||t===1||s===0||s>5)g.diem(k*.4,q[k],DO,8)}
 else{const j=s-6,h=HE[j],r=D.y[j],a=D.y[j-1];r.forEach((y,k)=>{if(!k)return;const o=k=>k%2?(a[(k-1)/2]+a[(k+1)/2])/2:a[k/2],z=i=>o(i)+(r[i]-o(i))*t;g.doan((k-1)*h,z(k-1),k*h,z(k),DO,4);g.diem(k*h,z(k),DO,j>2?3.5:5)});g.diem(0,.5,DO,8)}
 if(s>=6){const e=s===6?D.y[0][5]:D.y[s-6].at(-1);g.doan(2,e,2,Y(2),CA,5);g.chu(2,(e+Y(2))/2,T('sai số','error'),CA,12,s===6?8:24,'start')}},
cot:(E,D,s)=>s<6?['<i>k</i>',I('t','k'),I('y','k'),`<i>y</i>(${I('t','k')})`]:['<i>h</i>',T('<i>y</i> tại 2','<i>y</i> at 2'),T('sai số','error')],
gt:()=>BT,
chu(E,D,s){const q=D.y[0],v=x=>+x.toFixed(4);let b,tb='';
 if(!s)b=T('Tại mỗi điểm, phương trình cho biết <b>hướng đi</b>. Đường xanh là nghiệm cần tìm; ta chỉ biết điểm đầu.','At every point the equation gives the <b>direction</b> to follow. The blue curve is the unknown solution; only the starting point is known.');
 else if(s<=5){const k=s-1,m=f(k*.4,q[k]);b=T(`Từ điểm ${k}, đi thẳng theo hướng tại đó với bước 0.4.`,`From point ${k}, go straight along the direction there with step 0.4.`)+`<br>${mm(`${I('y',s)} = ${I('y',k)} + <i>h</i> <i>f</i>(${I('t',k)}, ${I('y',k)})<br>= ${v(q[k])} + 0.4 · ${v(m)} = <b>${v(q[s])}</b>`)}`;
  if(s>1)tb=T('Nét đứt là nghiệm qua điểm hiện tại: ta đã rời khỏi nghiệm đúng.','The dashed curve is the solution through the current point: we have left the true one.')}
 else if(s===6)b=T('Các sai lệch tích lũy qua từng bước.','The deviations accumulate from step to step.');
 else{b=T('Giảm bước <i>h</i> một nửa: ','Halve the step: ')+mm(`<i>h</i> = ${HE[s-6]}`)+'.';if(s===9)tb=T('h giảm 2 lần thì sai số giảm gần 2 lần: cấp chính xác một.','Halving h nearly halves the error: first-order accuracy.')}
 return{buoc:b,tb,loai:s<=5?'xau':'tot',hang:s<6?q.slice(0,s+1).map((y,k)=>[k,(k*.4).toFixed(1),y.toFixed(4),Y(k*.4).toFixed(4)]):HE.slice(0,s-5).map((h,j)=>[h,D.y[j].at(-1).toFixed(4),(Y(2)-D.y[j].at(-1)).toFixed(4)])}}
});
