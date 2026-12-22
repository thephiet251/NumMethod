chay({ten:['Spline bậc ba','Cubic spline'],keo:true,zoom:false,coX0:true,nhanTruot:'<i>α</i> = <i>g</i>′(<i>a</i>)',
vd:[
{ten:'Tự nhiên: (0; 1), (1; 2), (3; 0), (4; 3)',te:'Natural: (0, 1), (1, 2), (3, 0), (4, 3)',p:[[0,1],[1,2],[3,0],[4,3]],v:[-.4,4.4,-1.6,4]},
{ten:'Tự nhiên: (1; 2), (2; 4), (3; 3)',te:'Natural: (1, 2), (2, 4), (3, 3)',p:[[1,2],[2,4],[3,3]],v:[.7,3.3,-.6,5.4]},
{ten:'Ràng buộc: (0; 0), (1; 1), (2; 0)',te:'Clamped: (0, 0), (1, 1), (2, 0)',p:[[0,0],[1,1],[2,0]],x0:1,mien:[-4,4],be:-1,v:[-.35,2.35,-1.2,1.8]},
{ten:'Ràng buộc: (0; 1), (2; 5)',te:'Clamped: (0, 1), (2, 5)',p:[[0,1],[2,5]],x0:0,mien:[-6,6],be:6,v:[-.4,2.5,-1.5,7]},
{ten:'Lưng con vịt: 21 điểm',te:'Duck’s back: 21 points',khoa:true,p:[[.9,1.3],[1.3,1.5],[1.9,1.85],[2.1,2.1],[2.6,2.6],[3,2.7],[3.9,2.4],[4.4,2.15],[4.7,2.05],[5,2.1],[6,2.25],[7,2.3],[8,2.25],[9.2,1.95],[10.5,1.4],[11.3,.9],[11.6,.7],[12,.6],[12.6,.5],[13,.4],[13.3,.25]],v:[.4,13.8,-1.3,5.2]}],
tinh(E,a){return{m:spline(E.p,E.mien?[a,E.be]:null),a,max:E.p.length-1+(E.khoa?1:0)}},nhin:E=>E.v,
ve(g,E,D,s,t){const p=E.p,n=D.m.length,M=['#1540c4','#c75b00'];
 if(E.khoa&&s>n)g.cong(x=>{const y=Sx(D.m,x);return y+t*(Pn(p,x)-y)},'#a30000',2.5,'',p[0][0],p.at(-1)[0]);
 D.m.forEach((q,k)=>{if(k>=s)return;const e=k===s-1?q.x+(q.e-q.x)*t:q.e;g.cong(x=>gs(q,x),M[k%2],4,'',q.x,e)});
 if(E.mien){const d=(g.v[1]-g.v[0])*.11,z=(x,y,m)=>g.doan(x-d,y-m*d,x+d,y+m*d,'#13713a',3);z(p[0][0],p[0][1],D.a);z(p.at(-1)[0],p.at(-1)[1],E.be)}
 p.forEach(([x,y],i)=>{if(E.khoa)g.diem(x,y,'#444',4);else{g.doan(x,0,x,y,'#999',1.5,'6 5');g.nut(x,y,'#a30000');g.chu(x,0,sx('x',i),'#1c1c1c',0,y<0?-9:g.fs*1.3)}})},
cot:()=>['<i>k</i>','<i>a<sub>k</sub></i>','<i>b<sub>k</sub></i>','<i>c<sub>k</sub></i>','<i>d<sub>k</sub></i>'],
gt:E=>`<p>${E.mien?T('Điều kiện biên','Boundary conditions')+`: <span class="m"><i>g</i>′(<i>a</i>) = <i>α</i>, <i>g</i>′(<i>b</i>) = <i>β</i> = ${g4(E.be)}</span>`:T('Điều kiện biên','Boundary conditions')+': <span class="m"><i>g</i>″(<i>a</i>) = <i>g</i>″(<i>b</i>) = 0</span>'}</p>`+(E.khoa?'':goiKeo()),
chu(E,D,s){const n=D.m.length,k=s-1,q=D.m[k];let b;
 if(!s)b=T(`Trên mỗi đoạn dùng một đa thức bậc ba; ghép ${n} đoạn sao cho trơn tại các nút.`,`One cubic on each subinterval; ${n} pieces joined smoothly at the nodes.`);
 else if(s>n)b=T('Đa thức nội suy bậc 20 qua cùng 21 điểm (đỏ) dao động mạnh gần hai đầu.','The degree-20 polynomial through the same 21 points (red) oscillates strongly near the ends.');
 else{const u=q.x===0?'<i>x</i>':`(<i>x</i> ${q.x<0?'+':'−'} ${g4(Math.abs(q.x))})`,h=(v,e)=>Math.abs(v)<5e-5?'':` ${v<0?'−':'+'} ${Math.abs(Math.abs(v)-1)<5e-5?'':g4(Math.abs(v))}${u}${e}`;
  b=T('Đoạn','Interval')+` [${g4(q.x)}, ${g4(q.e)}]:<br><span class="m"><i>g</i><sub>${k}</sub> = ${g4(q.a)}${h(q.b,'')}${h(q.c,'²')}${h(q.d,'³')}</span>`+(k?'<br>'+T('Khớp','Matches')+` <span class="m"><i>g</i>, <i>g</i>′, <i>g</i>″</span> `+T('với đoạn trước tại','with the previous piece at')+` <span class="m">${X(k)}</span>.`:'')}
 return{buoc:b,loai:'tot',hang:D.m.slice(0,s).map((q,i)=>[i,g4(q.a),g4(q.b),g4(q.c),g4(q.d)]),tb:s===n&&n>1?T('Đường cong trơn trên cả đoạn.','The curve is smooth on the whole interval.'):''}}
});
