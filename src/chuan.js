const nh=([x,y])=>[x+2*y,3*x+4*y],AB=Math.abs;
const LO={v:{b:[[1,1],[-1,1],[-1,-1],[1,-1]],n:([x,y])=>Math.max(AB(x),AB(y)),m:7,x:[1,1],k:'∞'},m:{b:[[0,1],[-1,0],[0,-1],[1,0]],n:([x,y])=>AB(x)+AB(y),m:6,x:[0,1],k:'1'}};
const vong=(b,u)=>{const k=Math.min(3,Math.floor(u*4)),e=u*4-k,p=b[k],q=b[(k+1)%4];return[p[0]+(q[0]-p[0])*e,p[1]+(q[1]-p[1])*e]};
chay({ten:['Chuẩn của ma trận','Matrix norm'],zoom:false,nhip:2600,ms:(E,D,s)=>s===2?6000:1100,
vd:[{ten:'Chuẩn ∞',te:'∞-norm',k:'v'},{ten:'Chuẩn 1',te:'1-norm',k:'m'}],
truc(g){g.deu();g.truc();g.doan(0,g.v[2],0,g.v[3],DE,1.8)},tinh:()=>({max:4}),
nhin:(E,D,s)=>s?[-8,8,-8,8]:[-1.7,1.7,-1.7,1.7],
ve(g,E,D,s,t){const Q=LO[E.k],hinh=(p,m,op,w=3,d='')=>g.add(`<path d="M${p.map(q=>g.x(q[0]).toFixed(1)+' '+g.y(q[1]).toFixed(1)).join('L')}Z" fill="${m}" fill-opacity="${op}" stroke="${m}" stroke-width="${w}" ${d&&`stroke-dasharray="${d}"`} clip-path="url(#k)"/>`);
 const u=s===1?t:1,X1=s===2?vong(Q.b,t):Q.x,AX=nh(X1);
 if(s>=3)hinh(Q.b.map(([x,y])=>[x*Q.m,y*Q.m]),CA,.05*(s===3?t:1),3,'9 7');
 if(s)hinh(Q.b.map(p=>{const q=nh(p);return[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u]}),DO,.14);
 hinh(Q.b,XA,.2);
 const O=[g.x(0),g.y(0)];if(s>=2||s===0){g.mui(...O,g.x(X1[0]),g.y(X1[1]),XA,3.5);if(s)g.mui(...O,g.x(AX[0]),g.y(AX[1]),DO,3.5)}
 if(!s)g.chu(X1[0],X1[1],it('X'),XA,16,-6,'start');else if(s>=2){const d=AX[0]>=0?1:-1;g.chu(AX[0],AX[1],it('AX'),DO,16*d,AX[1]>0?-8:20,d>0?'start':'end')}
 if(s===3||s===4)g.chu(Q.k==='1'?3:7,Q.k==='1'?-3:-7,`‖·‖ = ${Q.m}`,CA,Q.k==='1'?12:-10,Q.k==='1'?16:-12,Q.k==='1'?'start':'end')},
cot:()=>[],gt:E=>`<p class="m"><i>A</i> = <span style="display:inline-block;vertical-align:middle;border-left:2px solid;border-right:2px solid;padding:0 .5em;text-align:center">1 &nbsp;2<br>3 &nbsp;4</span></p>`,
chu(E,D,s){const Q=LO[E.k],v=Q.k==='∞',k=`<sub>${Q.k}</sub>`,X1=mm(`‖<i>X</i>‖${k} = 1`);
 const b=[T('Các véctơ có ','Vectors with ')+X1+(v?T(' lấp đầy biên của hình vuông.',' form the boundary of the square.'):T(' lấp đầy biên của hình thoi.',' form the boundary of the diamond.')),
 T('Nhân với <i>A</i>: hình xanh bị kéo thành hình đỏ.','Multiply by <i>A</i>: the blue shape is stretched into the red one.'),
 T('Cho <i>X</i> chạy một vòng trên biên. Độ dài của <i>AX</i> thay đổi; chuẩn của <i>A</i> là giá trị <b>lớn nhất</b>.','Let <i>X</i> run once around the boundary. The length of <i>AX</i> changes; the norm of <i>A</i> is its <b>largest</b> value.'),
 T('Lớn nhất tại ','The largest value occurs at ')+mm(`<i>X</i> = (${Q.x})`.replace(',',', '))+`:<br>${mm(`<i>AX</i> = (${nh(Q.x).join(', ')})<br>‖<i>AX</i>‖${k} = <b>${Q.m}</b>`)}<br>`+T('Khung nét đứt là quả cầu nhỏ nhất chứa hình đỏ.','The dashed frame is the smallest ball containing the red shape.'),
 v?T('Tính nhanh: tổng trị tuyệt đối theo <b>hàng</b>, lấy lớn nhất.','Shortcut: sum absolute values along each <b>row</b>, take the largest.')+`<br>${mm(`max{1 + 2, 3 + 4} = <b>7</b>`)}`:T('Tính nhanh: tổng trị tuyệt đối theo <b>cột</b>, lấy lớn nhất.','Shortcut: sum absolute values down each <b>column</b>, take the largest.')+`<br>${mm(`max{1 + 3, 2 + 4} = <b>6</b>`)}`][s];
 return{buoc:b,hang:[],loai:'tot',tb:s===4?(v?T('Chuẩn ∞ là chuẩn hàng.','The ∞-norm is the row norm.'):T('Chuẩn 1 là chuẩn cột.','The 1-norm is the column norm.')):''}}
});
