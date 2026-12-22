// thanh dài 1, c = 1, hai đầu giữ ở 0: f = sin πx + 0.3 sin 4πx
const P2=Math.PI**2,AM=[[1,1],[4,.3]],u=(x,t)=>AM.reduce((a,[m,c])=>a+c*Math.exp(-m*m*P2*t)*Math.sin(m*Math.PI*x),0),uxx=(x,t)=>AM.reduce((a,[m,c])=>a-c*m*m*P2*Math.exp(-m*m*P2*t)*Math.sin(m*Math.PI*x),0);
const TT=[0,0,.002,.005,.01,.02,.05,.1,.2];
const mau=v=>{const z=Math.max(0,Math.min(1,v/1.2)),a=[40,90,200],b=[245,225,120],c=[205,20,20],[p,q,k]=z<.5?[a,b,z*2]:[b,c,z*2-1];return`rgb(${p.map((w,i)=>Math.round(w+(q[i]-w)*k))})`};
chay({ten:['Phương trình nhiệt làm san phẳng nhiệt độ','The heat equation smooths out temperature'],zoom:false,nhip:1900,duoi:.14,ms:()=>1300,
vd:[{ten:'',v:[-.03,1.03,-.08,1.32]}],tinh:()=>({max:8}),nhin:E=>E.v,
ve(g,E,D,s,t){const a=TT[Math.max(0,s-1)],tt=a+(TT[s]-a)*t;
 g.cong(x=>u(x,0),'#aaa',2,'7 6',0,1);g.cong(x=>u(x,tt),DE,4,'',0,1);
 if(s>=1)for(let i=1;i<20;i++){const x=i/20,w=uxx(x,tt),l=Math.sign(w)*Math.min(g.h*.16,Math.abs(w)*g.h*.0032)*(s===1?t:1),X0=g.x(x),Y0=g.y(u(x,tt));g.mui(X0,Y0,X0,Y0-l,w<0?XA:DO,3)}
 const y=g.pb+10,H=g.h-g.B-g.pb-14,n=100,W=(g.x(1)-g.x(0))/n;for(let i=0;i<n;i++)g.add(`<rect x="${g.x(0)+i*W}" y="${y}" width="${W+.6}" height="${H}" fill="${mau(u((i+.5)/n,tt))}"/>`);
 g.add(`<rect x="${g.x(0)}" y="${y}" width="${n*W}" height="${H}" fill="none" stroke="#555"/>`)},
cot:()=>['<i>t</i>',T('gợn chậm','slow part'),T('gợn nhanh','fast part')],
gt:()=>`<p class="m">${I('u','t')} = ${I('u','xx')}, &nbsp;<i>u</i>(0) = <i>u</i>(1) = 0<br><i>u</i>(<i>x</i>, 0) = sin π<i>x</i> + 0.3 sin 4π<i>x</i></p>`,
chu(E,D,s){const b=s>1?T('Chỗ lõm được lấp, chỗ nhô bị hạ xuống. Gợn nhanh tắt trước.','Dips fill in, bumps come down. The fast ripple dies first.')+`<br>${mm(`<i>t</i> = ${TT[s]}`)}`:s?mc(XA,T('Chỗ nóng hơn xung quanh','Hotter than the neighbours'))+` (${mm(I('u','xx')+' &lt; 0')}): `+T('nguội đi.','cools down.')+'<br>'+mc(DO,T('Chỗ lạnh hơn xung quanh','Colder than the neighbours'))+` (${mm(I('u','xx')+' &gt; 0')}): `+T('nóng lên.','warms up.'):T('Nhiệt độ ban đầu của thanh. Dải màu phía dưới là chính thanh đó: đỏ là nóng, xanh là lạnh.','Initial temperature of the rod. The strip below is the rod itself: red is hot, blue is cold.');
 return{buoc:b,loai:'tot',hang:s>1?[0,...TT.slice(2,s+1)].map(t=>[t,Math.exp(-P2*t).toFixed(3),(.3*Math.exp(-16*P2*t)).toFixed(4)]):[],tb:s===8?T('Thành phần sin mπx tắt với tốc độ tỉ lệ m²: ở đây nhanh gấp 16 lần.','The component sin mπx decays at a rate proportional to m²: here 16 times faster.'):''}}
});
