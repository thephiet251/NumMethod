// một bước h = 1 từ (0, 0.5)
const y0=.5,k1=f(0,y0),du=y0+k1,k2=f(1,du),tb0=(k1+k2)/2,yc=y0+tb0;
chay({ten:['Euler cải tiến','Improved Euler method'],zoom:false,nhip:2800,ms:()=>1100,
vd:[{ten:'',v:[-.1,1.38,0,3.5]}],tinh:()=>({max:5}),nhin:E=>E.v,
ve(g,E,D,s,t){const lo=k=>s>k?1:s===k?t:0,tu=(a,b,m,x,mau,w,d)=>{if(x>a)g.doan(a,b,x,b+m*(x-a),mau,w,d)};
 if(s!==4&&s!==5)g.truong(f);
 g.cong(Y,DE,3.5,'',0,1.3);g.doan(1,0,1,3.4,'#bbb',1.5,'6 6');
 if(s>=1){tu(0,y0,k1,lo(1),DO,s>=4?2.5:4);if(lo(1)===1)g.diem(1,du,DO,8)}
 if(s===2){const l=.26*t;g.doan(1-l,du-l*k2,1+l,du+l*k2,CA,5)}
 if(s===3){const a=(1-t),b=du+(y0-du)*t;g.doan(a,b,a+.26+.74*t,b+k2*(.26+.74*t),CA,5);g.doan(.74,du-.26*k2,1.26,du+.26*k2,CA,2,'5 5')}
 if(s>=4){tu(0,y0,k2,1,CA,2.5);const x=lo(4);tu(0,y0,tb0,x,XA,5);if(x===1)g.diem(1,yc,XA,8);g.diem(1,y0+k2,CA,6)}
 if(s===5)g.diem(1,Y(1),DE,8);
 g.diem(0,y0,DE,8);
 if(s>=1&&s<4||s===5)g.chu(1,du,T('dự báo','predicted'),DO,14,18,'start');
 if(s>=4&&t>.9)g.chu(1,yc,T('hiệu chỉnh','corrected'),XA,14,8,'start');
 if(s===5)g.chu(1,Y(1),T('đúng','exact'),DE,-12,-12,'end');
 g.chu(0,0,sx('t','k'),DE,0,-10);g.chu(1,0,sx('t','k+1'),DE,26,-10)},
cot:()=>['',T('giá trị','value'),T('sai số','error')],gt:()=>BT+mm('<i>h</i> = 1'),
chu(E,D,s){const n=[T('Euler chỉ dùng hướng ở <b>đầu</b> đoạn. Nghiệm cong lên nên hướng này thiếu.','Euler uses only the direction at the <b>start</b>. The solution bends upwards, so that slope is too small.'),
 mc(DO,T('Dự báo','Predict'))+T(': đi theo hướng ở đầu đoạn, hệ số góc ',': follow the direction at the start, slope ')+mm(k1)+`.<br>${mm(`${I('K',1)} = <i>h</i> <i>f</i>(${I('t','k')}, ${I('y','k')}) = ${k1}`)}`,
 T('Tại điểm dự báo, tính ','At the predicted point compute the ')+mc(CA,T('hướng ở cuối đoạn','direction at the end'))+`.<br>${mm(`${I('K',2)} = <i>h</i> <i>f</i>(${I('t','k')} + <i>h</i>, ${I('y','k')} + ${I('K',1)}) = ${k2}`)}`,
 T('Mang hướng đó về điểm xuất phát.','Bring that direction back to the starting point.'),
 mc(XA,T('Hiệu chỉnh','Correct'))+T(': đi lại theo <b>trung bình</b> hai hướng.',': go again along the <b>average</b> of the two directions.')+`<br>${mm(`${I('y','k+1')} = ${I('y','k')} + ½(${I('K',1)} + ${I('K',2)})<br>= 0.5 + ½(${k1} + ${k2}) = <b>${yc}</b>`)}`,
 T('Hai lần tính <i>f</i>, không phải giải phương trình.','Two evaluations of <i>f</i>, and no equation to solve.')][s];
 const h=[];if(s>=1)h.push(['Euler',du.toFixed(4),(Y(1)-du).toFixed(4)]);if(s>=4)h.push([T('cải tiến','improved'),yc.toFixed(4),(Y(1)-yc).toFixed(4)]);if(s===5)h.push([T('đúng','exact'),Y(1).toFixed(4),'0']);
 return{buoc:n,hang:h,moi:s>=4?1:0,loai:'tot',tb:s===5?T('Bước h = 1 rất lớn. Với bước nhỏ, cách này có cấp hai.','The step h = 1 is very large. For small steps this method is of order two.'):''}}
});
