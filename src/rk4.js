// một bước h = 1 từ (0, 0.5): bốn hệ số góc
const y0=.5,k1=f(0,y0),a2=y0+k1/2,k2=f(.5,a2),a3=y0+k2/2,k3=f(.5,a3),a4=y0+k3,k4=f(1,a4),yr=y0+(k1+2*k2+2*k3+k4)/6;
const HS=[[0,y0,k1,DO,1],[.5,a2,k2,LU,2],[.5,a3,k3,CA,2],[1,a4,k4,XA,1]];
chay({ten:['Runge–Kutta bậc bốn','Fourth-order Runge–Kutta'],zoom:false,nhip:3000,ms:()=>1300,
vd:[{ten:'',v:[-.1,1.38,0,3.5]}],tinh:()=>({max:6}),nhin:E=>E.v,
ve(g,E,D,s,t){const di=(m,x,mau,w,d)=>{if(x>0)g.doan(0,y0,x,y0+m*x,mau,w,d)},dau=([a,b,m,mau],l)=>g.doan(a-l,b-l*m,a+l,b+l*m,mau,5);
 g.cong(Y,DE,3.5,'',0,1.3);for(const x of[.5,1])g.doan(x,0,x,3.4,'#bbb',1.5,'6 6');
 const so1=(i,u)=>{const[a,b,,mau]=HS[i];g.diem(a,b,mau,8);if(u)g.chu(a,b,sx('K',i+1),mau,i===0?-8:i===1?16:i===2?-14:16,i===0?-16:i===1?20:i===2?-16:12,i===2||i===0?'end':'start')};
 // bước i: đi từ điểm đầu theo hướng trước đó, rồi đo hướng mới tại điểm đến
 const tr=u=>Math.min(1,u*2),sa=u=>Math.max(0,u*2-1);
 for(let i=0;i<4;i++){if(s<i+1)continue;const c=s===i+1,u=c?t:1,H=HS[i];
  if(i&&s<5)di(HS[i-1][2],H[0]*tr(u),HS[i-1][3],c?3.5:2,c?'':'7 5');
  if(!i||tr(u)===1){if(s<5)dau(H,.13*(i?sa(u):u));if(s<5)so1(i,!i||sa(u)>.3)}}
 if(s>=5){HS.forEach(H=>di(H[2],1,H[3],2,'7 5'));const u=s===5?t:1;di((k1+2*k2+2*k3+k4)/6,u,DE,5.5);if(u===1){g.diem(1,yr,DE,9);}
  HS.forEach((H,i)=>{const yy=g.y(y0+H[2])+(i===1?8:i===3?-12:0),x=i===3?.95:1.12;g.add(`<text x="${g.x(x)}" y="${yy+g.fs*.35}" font-size="${g.fs}" fill="${H[3]}" text-anchor="${i===3?'end':'start'}" stroke="#fff" stroke-width="4" paint-order="stroke">${H[4]} × ${sx('K',i+1)}</text>`)})}
 g.diem(0,y0,DE,8);g.chu(0,0,sx('t','k'),DE,0,-10);g.chu(.5,0,`${sx('t','k')}<tspan dy="-.2em"> + ${it('h')}/2</tspan>`,DE,46,-10);g.chu(1,0,sx('t','k+1'),DE,30,-10)},
cot:()=>['',T('hệ số góc','slope'),T('trọng số','weight')],gt:()=>BT+mm('<i>h</i> = 1'),
chu(E,D,s){const K=n=>I('K',n),yk=I('y','k'),b=[T('Dò hướng ở bốn chỗ trong một bước, rồi lấy trung bình.','Probe the direction at four places within one step, then average.'),
 mc(DO,'1')+T('. Hướng ở <b>đầu</b> đoạn.','. Direction at the <b>start</b>.')+`<br>${mm(`${K(1)} = ${k1}`)}`,
 mc(LU,'2')+T('. Đi nửa bước theo hướng 1, đo hướng ở <b>giữa</b>.','. Go half a step along direction 1 and measure at the <b>middle</b>.')+`<br>${mm(`${K(2)} = <i>h</i> <i>f</i>(${I('t','k')} + <i>h</i>/2, ${yk} + ${K(1)}/2) = ${k2}`)}`,
 mc(CA,'3')+T('. Đi lại nửa bước theo hướng 2, đo lại hướng ở <b>giữa</b>.','. Go half a step again along direction 2 and measure the <b>middle</b> again.')+`<br>${mm(`${K(3)} = <i>h</i> <i>f</i>(${I('t','k')} + <i>h</i>/2, ${yk} + ${K(2)}/2) = ${k3}`)}`,
 mc(XA,'4')+T('. Đi cả bước theo hướng 3, đo hướng ở <b>cuối</b>.','. Go the full step along direction 3 and measure at the <b>end</b>.')+`<br>${mm(`${K(4)} = <i>h</i> <i>f</i>(${I('t','k')} + <i>h</i>, ${yk} + ${K(3)}) = ${k4}`)}`,
 T('Trung bình với trọng số 1, 2, 2, 1:','Average with weights 1, 2, 2, 1:')+`<br>${mm(`${I('y','k+1')} = ${yk} + (${K(1)} + 2${K(2)} + 2${K(3)} + ${K(4)})/6 = <b>${yr}</b>`)}`,
 T('Nghiệm đúng','Exact value')+`: ${mm(Y(1).toFixed(4))}.<br>`+T('Sai số cùng bước <i>h</i> = 1','Errors for the same step <i>h</i> = 1')+`:<br>${mm(`Euler ${(Y(1)-euler(0,.5,1)).toFixed(4)}<br>${T('cải tiến','improved')} ${(Y(1)-heun(0,.5,1)).toFixed(4)}<br>RK4 <b>${(Y(1)-yr).toFixed(4)}</b>`)}`][s];
 return{buoc:b,hang:HS.slice(0,Math.min(s,4)).map((H,i)=>[K(i+1),H[2],s>=5?H[4]:'']),moi:s>4?-1:s-1,loai:'tot',tb:''}}
});
