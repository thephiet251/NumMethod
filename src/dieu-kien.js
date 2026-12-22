// x1 + x2 = 2, x1 + a x2 = 1 + a, nghiệm (1, 1); mỗi thành phần của B lệch không quá 0.1
const e=.1;
chay({ten:['Số điều kiện','Condition number'],zoom:false,coX0:true,giu:true,nhanTruot:'<i>a</i>',nhip:2600,ms:()=>1100,
vd:[{ten:'Hệ ổn định',te:'Well-conditioned',x0:-1,mien:[-1,.9],v:[-.6,2.6,-.4,2.4]},{ten:'Hệ không ổn định',te:'Ill-conditioned',x0:.8,mien:[-1,.9],v:[-.6,2.6,-.4,2.4]}],
truc(g){g.deu();g.truc()},tinh:(E,a)=>({a,k:4/(1-a),max:3}),nhin:E=>E.v,
ve(g,E,D,s,t){const a=D.a,no=(p,q)=>{const y=(q-p)/(a-1);return[p-y,y]},duong=(m,c,mau,w,d='')=>{const V=g.v;if(Math.abs(m)<.02)g.doan(c,V[2],c,V[3],mau,w,d);else g.cong(x=>(c-x)/m,mau,w,d)};
 const u=s===1?t:1;
 if(s>=2){const dai=(m,c,mau)=>{const V=g.v,P=[],x=(b,y)=>b-m*y;P.push([x(c-e,V[2]),V[2]],[x(c-e,V[3]),V[3]],[x(c+e,V[3]),V[3]],[x(c+e,V[2]),V[2]]);g.add(`<path d="M${P.map(p=>g.x(p[0])+' '+g.y(p[1])).join('L')}Z" fill="${mau}" fill-opacity="${.13*(s===2?t:1)}" clip-path="url(#k)"/>`)};dai(1,2,XA);dai(a,1+a,LU);
  const Q=[[e,e],[e,-e],[-e,-e],[-e,e]].map(([p,q])=>no(2+p,1+a+q));g.add(`<path d="M${Q.map(p=>g.x(p[0])+' '+g.y(p[1])).join('L')}Z" fill="${DO}" fill-opacity="${.4*(s===2?t:1)}" stroke="${DO}" stroke-width="2.5" clip-path="url(#k)"/>`)}
 duong(1,2,XA,3.5);duong(a,1+a,LU,3.5);
 if(s===1){duong(1,2+e*u,XA,2.5,'8 6');duong(a,1+a-e*u,LU,2.5,'8 6');const q=no(2+e*u,1+a-e*u);g.mui(g.x(1),g.y(1),g.x(q[0]),g.y(q[1]),DO,3.5);g.diem(...q,DO,9)}
 g.diem(1,1,DE,9)},
cot:()=>[],gt:(E,a)=>`<p class="m">${I('x',1)} + ${I('x',2)} = 2<br>${I('x',1)} ${a<0?'−':'+'} ${Math.abs(a).toFixed(2)}${I('x',2)} = ${so(1+a,2)}<br>${I('k','∞')}(<i>A</i>) = <b>${(4/(1-a)).toFixed(1)}</b></p>`,
chu(E,D,s){const a=D.a,k=D.k,x=[1+(a*e+e)/(a-1),1-2*e/(a-1)],pc=v=>(v*100).toFixed(v*k<1?0:0)+'%';
 const b=[T('Nghiệm là giao điểm (1, 1) của hai đường thẳng. Kéo thanh <i>a</i> để đổi góc giữa hai đường.','The solution (1, 1) is where the two lines meet. Drag <i>a</i> to change the angle between them.'),
 T('Vế phải lệch 0.1: hai đường dời đi một chút, nghiệm dời theo.','Change the right-hand side by 0.1: the lines shift slightly and the solution moves.')+`<br>${mm(`(1, 1) → (${so(x[0],2)}, ${so(x[1],2)})`)}`,
 T('Mỗi vế phải lệch không quá 0.1: mỗi đường nằm trong một dải. Vùng đỏ là mọi nghiệm có thể có.','Each right-hand side is off by at most 0.1, so each line lies in a strip. The red region contains all possible solutions.'),
 T('Dữ liệu sai 5%, nghiệm có thể sai tới ','The data are off by 5%, the solution by up to ')+mm(`5% × ${k.toFixed(1)} = <b>${(5*k).toFixed(0)}%</b>`)+'.<br>'+mm(`‖Δ<i>X</i>‖/‖<i>X</i>‖ ≤ <i>k</i>(<i>A</i>) · ‖Δ<i>B</i>‖/‖<i>B</i>‖`)][s];
 return{buoc:b,hang:[],loai:k>8?'xau':'tot',tb:s>=1?(k>8?T('Hai đường gần song song: k(A) lớn, hệ không ổn định.','The lines are nearly parallel: k(A) is large and the system is ill-conditioned.'):T('Hai đường cắt nhau rõ: k(A) nhỏ, hệ ổn định.','The lines cross clearly: k(A) is small and the system is well-conditioned.')):''}}
});
