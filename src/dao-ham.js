// Từng bước: tiếp tuyến, cát tuyến tiến, lùi, hướng tâm; sau đó giảm h một nửa nhiều lần.
const f=x=>.3+.12*x**3,x0d=1.5,dung=.81,MD={t:'#1540c4',l:'#c75b00',c:'#13713a',tt:'#a30000'};
const xap=h=>({t:(f(x0d+h)-f(x0d))/h,l:(f(x0d)-f(x0d-h))/h,c:(f(x0d+h)-f(x0d-h))/(2*h)});
chay({ten:['Tính gần đúng đạo hàm','Numerical differentiation'],zoom:false,coX0:true,giu:true,nhanTruot:'<i>h</i>',nhip:2600,ms:()=>1100,
vd:[{ten:'',x0:.9,mien:[.2,1.2],v:[-.1,3,-.35,2.6]}],
tinh:(E,h)=>({h,max:8}),nhin:E=>E.v,
ve(g,E,D,s,t){const j=Math.max(0,s-4),hc=D.h/2**j,h=s>4?2*hc+(hc-2*hc)*t:D.h,y0=f(x0d),k=xap(h);
 g.cong(f,'#1c1c1c',4);
 const lo=u=>s>u?1:s===u?t:0,tia=(x,y,m,mau,dai,w,dash)=>{if(dai<=0)return;g.doan(x-1.5*dai,y-1.5*dai*m,x+1.5*dai,y+1.5*dai*m,mau,w,dash)};
 if(s>=1)tia(x0d,y0,dung,MD.tt,lo(1),4);
 if(s>=4)tia((x0d*2)/2,(f(x0d+h)+f(x0d-h))/2,k.c,MD.c,lo(4),4,'12 7');
 if(s>=2)tia(x0d,y0,k.t,MD.t,lo(2),s>=4&&s<5?2:3);
 if(s>=3)tia(x0d,y0,k.l,MD.l,lo(3),s>=4&&s<5?2:3);
 for(const[c,ten,u]of[[x0d-h,'<tspan font-style="italic">x</tspan><tspan font-size="70%" dy=".3em">0</tspan><tspan dy="-.2em"> − <tspan font-style="italic">h</tspan></tspan>',3],[x0d+h,'<tspan font-style="italic">x</tspan><tspan font-size="70%" dy=".3em">0</tspan><tspan dy="-.2em"> + <tspan font-style="italic">h</tspan></tspan>',2],[x0d,sx('x',0),0]]){if(s<u)continue;g.doan(c,0,c,f(c),'#888',1.5,'6 5');g.diem(c,f(c),c===x0d?MD.tt:'#1c1c1c',8);
  if(c===x0d||h*(g.w-g.L-g.R)/(g.v[1]-g.v[0])>g.fs*3)g.chu(c,0,ten,'#1c1c1c',0,g.fs*1.35)}},
cot:()=>['<i>h</i>',`<span style="color:${MD.t}">${T('tiến','forward')}</span>`,`<span style="color:${MD.l}">${T('lùi','backward')}</span>`,`<span style="color:${MD.c}">${T('hướng tâm','central')}</span>`],
gt:()=>`<p class="m"><i>f</i>(<i>x</i>) = 0.3 + 0.12<i>x</i>³, ${X(0)} = 1.5, <i>f</i>′(${X(0)}) = 0.81</p>`,
chu(E,D,s){const j=Math.max(0,s-4),h=D.h/2**j,k=xap(h),q=v=>v.toFixed(4),sp=(m,t)=>`<b style="color:${m}">${t}</b>`,A=`<i>f</i>(${X(0)})`,B=`<i>f</i>(${X(0)} + <i>h</i>)`,C=`<i>f</i>(${X(0)} − <i>h</i>)`;
 const b=[T('Cần tính độ dốc của đồ thị tại một điểm, chỉ biết giá trị hàm tại vài điểm.','We want the slope of the graph at a point, knowing only a few function values.'),
  sp(MD.tt,T('Tiếp tuyến','Tangent'))+T(' có hệ số góc đúng bằng ',' has slope exactly ')+`<span class="m"><i>f</i>′(${X(0)}) = 0.81</span>.`,
  sp(MD.t,T('Sai phân tiến','Forward difference'))+T(': cát tuyến qua điểm bên phải.',': secant through the point on the right.')+`<br><span class="m">(${B} − ${A}) / <i>h</i> = <b>${q(k.t)}</b></span>`,
  sp(MD.l,T('Sai phân lùi','Backward difference'))+T(': cát tuyến qua điểm bên trái.',': secant through the point on the left.')+`<br><span class="m">(${A} − ${C}) / <i>h</i> = <b>${q(k.l)}</b></span>`,
  sp(MD.c,T('Hướng tâm','Central difference'))+T(': cát tuyến qua hai điểm hai bên, gần như song song với tiếp tuyến.',': secant through both side points, almost parallel to the tangent.')+`<br><span class="m">(${B} − ${C}) / 2<i>h</i> = <b>${q(k.c)}</b></span>`][Math.min(s,5)]
  ||T('Giảm <i>h</i> một nửa: ba cát tuyến cùng tiến về tiếp tuyến.','Halve <i>h</i>: all three secants approach the tangent.')+`<br><span class="m"><i>h</i> = ${+h.toFixed(6)}</span>`;
 const hang=[];if(s>=2)for(let i=0;i<=j;i++){const u=D.h/2**i,z=xap(u),e=v=>Math.abs(v-dung).toFixed(5);hang.push([+u.toFixed(5),e(z.t),s>=3?e(z.l):'',s>=4?e(z.c):''])}
 return{buoc:b,loai:'tot',hang,tb:s===8?T('h giảm 2 lần: sai số tiến, lùi giảm khoảng 2 lần, hướng tâm giảm 4 lần.','Halving h: forward and backward errors fall about 2 times, central 4 times.'):s>=2?T('Bảng ghi sai số tuyệt đối.','The table lists absolute errors.'):''}}
});
