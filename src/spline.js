// Ví dụ 1: nối các điểm bằng đường bậc 1, 2, 3. Ví dụ 2: spline ràng buộc so với spline tự nhiên.
const DL=()=>[[0,1],[1,3],[2,2.5],[3,3.5],[4,1.5],[5,2]];
const doc=p=>p.slice(1).map((q,k)=>(q[1]-p[k][1])/(q[0]-p[k][0]));
const bac1=p=>doc(p).map((s,k)=>({x:p[k][0],e:p[k+1][0],a:p[k][1],b:s,c:0,d:0}));
// bậc 2: g' liên tục, thiếu một điều kiện nên lấy đoạn đầu là đoạn thẳng
const bac2=p=>{let b=doc(p)[0];return doc(p).map((s,k)=>{const h=p[k+1][0]-p[k][0],q={x:p[k][0],e:p[k+1][0],a:p[k][1],b,c:(s-b)/h,d:0};b=2*s-b;return q})};
const d1=(q,x)=>q.b+2*q.c*(x-q.x)+3*q.d*(x-q.x)**2,d2=(q,x)=>2*q.c+6*q.d*(x-q.x);
const MB=['','#13713a','#c75b00','#1540c4'];
chay({ten:['Spline: nối các điểm','Spline: joining the points'],keo:true,zoom:false,coX0:true,giu:true,nhanTruot:'<i>α</i> = <i>g</i>′(<i>a</i>)',duoi:.36,nhip:2800,ms:(E,D,s)=>E.mien||s%2?1500:500,
vd:[
{ten:'Từ bậc 1, bậc 2 đến bậc 3',te:'From degree 1 and 2 to degree 3',p:DL(),v:[-.35,5.35,-1,4.9]},
{ten:'Spline ràng buộc',te:'Clamped spline',p:DL(),v:[-.35,5.35,-1,4.9],x0:-1,mien:[-6,8],be:3}],
tinh(E,a){const p=E.p;return E.mien?{g:[null,spline(p,null),spline(p,[a,E.be])],a,max:2}:{g:[null,bac1(p),bac2(p),spline(p,null)],max:6}},nhin:E=>E.v,
ve(g,E,D,s,t){const p=E.p,A=p[0][0],B=p.at(-1)[0],rb=!!E.mien,b=rb?s:Math.ceil(s/2),ve=rb||s%2===1,xem=!rb&&s>0&&s%2===0,den=ve&&!(rb&&s===2)?A+(B-A)*t:B,mau=i=>rb?['','#777','#1540c4'][i]:MB[i];
 for(let i=1;i<b;i++)D.g[i].forEach(q=>g.cong(x=>gs(q,x),mau(i),2,'7 6',q.x,q.e));
 let M=b?D.g[b]:null;if(rb&&s===2&&t<1)M=M.map((q,k)=>{const o=D.g[1][k],r={x:q.x,e:q.e};for(const c of'abcd')r[c]=o[c]+(q[c]-o[c])*t;return r});
 if(M)M.forEach(q=>g.cong(x=>gs(q,x),mau(b),4.5,'',q.x,Math.min(q.e,den)));
 if(rb&&s===2){const d=.55,z=(x,y,m)=>g.doan(x-d,y-m*d,x+d,y+m*d,'#a30000',3);z(A,p[0][1],D.a);z(B,p.at(-1)[1],E.be)}
 // hai dải dưới: g' và g''
 const H=(g.h-g.B-g.pb-10)/2;[[d1,'g′'],[d2,'g″']].forEach(([f,ten],i)=>{const tr=g.pb+10+i*H,gi=tr+H/2;
  let m=.5;D.g.forEach(G=>G&&G.forEach(q=>{m=Math.max(m,Math.abs(f(q,q.x)),Math.abs(f(q,q.e)),Math.abs(f(q,(q.x+q.e)/2)))}));const Y=v=>gi-v/m*(H/2-7);
  g.add(`<rect x="${g.L}" y="${tr+3}" width="${g.w-g.L-g.R}" height="${H-6}" fill="#f6f6f6"/><path d="M${g.L} ${gi}H${g.w-g.R}" stroke="#aaa"/><text x="${g.L-9}" y="${gi+g.fs*.3}" text-anchor="end" font-size="${g.fs}" font-style="italic" fill="#1c1c1c">${ten}</text>`);
  if(!M||(b===1&&!rb&&i===1)){if(M)g.add(`<text x="${(g.L+g.w-g.R)/2}" y="${gi-6}" text-anchor="middle" font-size="${g.fs*.85}" fill="#555" stroke="#f6f6f6" stroke-width="4" paint-order="stroke">${T('không xét: g′ đã gián đoạn','not considered: g′ already jumps')}</text>`);return}
  M.forEach((q,k)=>{const e=Math.min(q.e,den);if(e<=q.x)return;let d='';for(let j=0;j<=24;j++){const x=q.x+(e-q.x)*j/24;d+=(j?'L':'M')+g.x(x).toFixed(1)+' '+Y(f(q,x)).toFixed(1)}g.add(`<path d="${d}" stroke="${mau(b)}" stroke-width="3" fill="none"/>`);
   if(k&&q.x<=den){const u=Y(f(M[k-1],q.x)),w=Y(f(q,q.x));if(Math.abs(u-w)>2)g.add(`<path d="M${g.x(q.x)} ${u}V${w}" stroke="#a30000" stroke-width="${xem?4:2}" stroke-dasharray="4 3"/>`)}})});
 p.forEach(([x,y],i)=>{const tr=i&&i<p.length-1;if(xem&&b===1&&tr)g.add(`<circle cx="${g.x(x)}" cy="${g.y(y)}" r="16" fill="none" stroke="#a30000" stroke-width="3"/>`);g.nut(x,y,'#a30000');g.chu(x,y,sx('x',i),'#1c1c1c',0,y>g.v[3]-.7?g.fs*1.7:-16)})},
cot:E=>E.mien?['<i>k</i>','<i>a<sub>k</sub></i>','<i>b<sub>k</sub></i>','<i>c<sub>k</sub></i>','<i>d<sub>k</sub></i>']:[T('bậc','degree'),T('số ẩn','unknowns'),T('điều kiện','conditions'),T('thiếu','missing'),T('liên tục','continuous')],
gt:E=>(E.mien?`<p>${T('Điều kiện biên','Boundary conditions')}: <span class="m"><i>g</i>′(<i>a</i>) = <i>α</i>, <i>g</i>′(<i>b</i>) = <i>β</i> = ${g4(E.be)}</span></p>`:`<p>${T('Hai dải dưới hình vẽ đạo hàm cấp một và cấp hai.','The two strips below the plot show the first and second derivatives.')}</p>`)+goiKeo(),
chu(E,D,s){const n=E.p.length-1,G=c=>`<span class="m">${c}</span>`;let b,tb='',loai='tot',hang,moi;
 if(E.mien){b=[T('Cùng các điểm đó, nhưng biết thêm hướng của đường cong tại hai đầu.','The same points, but now the direction of the curve at both ends is known.'),T('Spline tự nhiên:','Natural spline:')+' '+G('<i>g</i>″(<i>a</i>) = <i>g</i>″(<i>b</i>) = 0')+T('. Hướng tại hai đầu do các điểm quyết định.','. The end directions are determined by the points.'),T('Spline ràng buộc: hai đầu đi theo tiếp tuyến cho trước (đỏ).','Clamped spline: the ends follow the given tangents (red).')+`<br>`+G(`<i>α</i> = ${g4(D.a)}, <i>β</i> = ${g4(E.be)}`)][s];
  if(s===2)tb=T('Kéo thanh α để đổi hướng tại đầu trái.','Move the α slider to change the direction at the left end.');hang=s?D.g[s].map((q,i)=>[i,g4(q.a),g4(q.b),g4(q.c),g4(q.d)]):[];moi=-1}
 else{const c=['<i>g</i>','<i>g</i>, <i>g</i>′','<i>g</i>, <i>g</i>′, <i>g</i>″'];
  b=[T('Cho 6 điểm. Nối chúng bằng đường gì để được một đường cong trơn?','Given 6 points. How should we join them to get a smooth curve?'),
   T('Bậc 1: nối hai điểm liên tiếp bằng đoạn thẳng.','Degree 1: join consecutive points by straight segments.')+'<br>'+G('<i>g<sub>k</sub></i> = <i>a<sub>k</sub></i> + <i>b<sub>k</sub></i>(<i>x</i> − <i>x<sub>k</sub></i>)'),
   T('Đường nối bị gãy tại các nút:','The curve has corners at the nodes:')+' '+G('<i>g</i>′')+T(' nhảy bậc.',' jumps.'),
   T('Bậc 2: thêm','Degree 2: add')+' '+G('<i>c<sub>k</sub></i>(<i>x</i> − <i>x<sub>k</sub></i>)²')+T(' để hai đoạn kề nhau có chung tiếp tuyến.',' so that adjacent pieces share a tangent.'),
   T('Hết gãy, nhưng','No more corners, but')+' '+G('<i>g</i>″')+T(' nhảy bậc: độ cong đổi đột ngột. Đường cong còn võng mạnh vì chỉ chọn được một điều kiện ở một đầu.',' jumps: the curvature changes abruptly. The curve also swings widely, since only one condition can be chosen, at one end.'),
   T('Bậc 3: thêm','Degree 3: add')+' '+G('<i>d<sub>k</sub></i>(<i>x</i> − <i>x<sub>k</sub></i>)³')+T(' để độ cong cũng khớp tại các nút.',' so that the curvature also matches at the nodes.'),
   G('<i>g</i>, <i>g</i>′, <i>g</i>″')+T(' đều liên tục. Còn thiếu 2 điều kiện: lấy',' are all continuous. Two conditions are missing: take')+' '+G('<i>g</i>″ = 0')+T(' tại hai đầu (spline tự nhiên).',' at both ends (natural spline).')][s];
  if(s===2){tb=T('Liên tục nhưng không trơn.','Continuous but not smooth.');loai='xau'}if(s===4){tb=T('Trơn, nhưng độ cong không liên tục.','Smooth, but the curvature is discontinuous.');loai='xau'}if(s===6)tb=T('Đó là spline bậc ba.','This is the cubic spline.');
  hang=[1,2,3].slice(0,Math.ceil(s/2)).map(m=>[`<b style="color:${MB[m]}">${m}</b>`,(m+1)*n,(m+1)*n-m+1,m-1,G(c[m-1])]);moi=hang.length-1}
 return{buoc:b,loai,tb,hang,moi}}
});
