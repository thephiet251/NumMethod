// lưới N = 5, ba lớp thời gian; vd 1: sơ đồ hiện, vd 2: sơ đồ ẩn
const N=5,LM={h:.4,a:1};
const buocH=(u,l)=>u.map((v,i)=>i&&i<N?l*u[i-1]+(1-2*l)*v+l*u[i+1]:0);
const buocA=(u,l)=>{const c=[],d=[];for(let i=1;i<N;i++){const m=1+2*l+(i>1?l*c[i-2]:0);c.push(-l/m);d.push((u[i]+(i>1?l*d[i-2]:0))/m)}const r=Array(N+1).fill(0);for(let i=N-1;i>=1;i--)r[i]=d[i-1]-(i<N-1?c[i-1]*r[i+1]:0);return r};
chay({ten:['Lưới sai phân của phương trình nhiệt','Finite difference grid for the heat equation'],zoom:false,nhip:2300,ms:()=>900,gon:true,
vd:[{ten:'Sơ đồ hiện',te:'Explicit scheme',k:'h',v:[-.85,5.45,-.5,3.6]},{ten:'Sơ đồ ẩn',te:'Implicit scheme',k:'a',v:[-.85,5.45,-.5,3.6]}],
truc(g){for(let j=0;j<=3;j++)g.add(`<path d="M${g.x(0)} ${g.y(j)}H${g.x(5)}" stroke="#ccc" stroke-width="1.5"/>`);for(let i=0;i<=5;i++)g.add(`<path d="M${g.x(i)} ${g.y(0)}V${g.y(3.3)}" stroke="#ccc" stroke-width="1.5"/>`);
 for(let i=0;i<=5;i++)g.chu(i,0,sx('x',i),'#444',0,g.fs*2.5);for(let j=0;j<=3;j++)g.chu(0,j,j?sx('t',j):`${it('t')} = 0`,'#444',-(g.x(1)-g.x(0)<g.fs*4.4?g.fs*1.4:g.fs*2.05)-9,g.fs*.35,'end')},
tinh(E){const l=LM[E.k],F=E.k==='h'?buocH:buocA,L=[[0,1,2,3,4,5].map(i=>i%5?Math.sin(Math.PI*i/5):0)];for(let j=0;j<3;j++)L.push(F(L[j],l));return{L,l,max:E.k==='h'?6:7}},nhin:E=>E.v,
ve(g,E,D,s,t){const hi=E.k==='h',lop=s<5?1:s-(hi?3:4),co=(i,j)=>i===0||i===N||j===0||(hi?(s<5?j===1&&(i<s||(i===s&&t>.6)):j<lop||(j===lop&&t>.4)||j===1):(s>=5&&(j<lop||(j===lop&&t>.4))));
 const kc=g.x(1)-g.x(0),hep=kc<g.fs*4.4,w=hep?Math.min(kc*.46,g.fs*1.35):g.fs*2.05,H=g.fs*.95,cs=hep?2:4;
 if(s>=1&&s<=4){const i=s,X0=g.x(i),tr=g.y(1),d=g.y(0),A=hi?d:tr;g.add(`<path d="M${g.x(i-1)} ${A}H${g.x(i+1)}M${X0} ${d}V${tr}" stroke="${CA}" stroke-width="9" stroke-opacity="${.5*t}"/>`);
  if(hi)[[-1,D.l],[0,1-2*D.l],[1,D.l]].forEach(([e,c])=>g.chu(i+e,0,'×'+(+c.toFixed(1)),CA,e||hep?0:g.fs*1.5,-g.fs*1.35))}
 if(!hi&&s===5||s>=5)g.add(`<rect x="${g.x(.5)}" y="${g.y(lop)-g.fs*1.5}" width="${g.x(4.5)-g.x(.5)}" height="${g.fs*3}" rx="10" fill="${CA}" fill-opacity="${.18*t}"/>`);
 for(let j=0;j<=3;j++)for(let i=0;i<=N;i++){const X0=g.x(i),Y0=g.y(j),m=j===0?DO:i%N===0?XA:DE,dg=s>=1&&s<=4&&(hi?(j===1&&i===s)||(j===0&&Math.abs(i-s)<2):(j===0&&i===s)||(j===1&&Math.abs(i-s)<2));
  if(co(i,j))g.add(`<rect x="${X0-w}" y="${Y0-H}" width="${2*w}" height="${2*H}" rx="7" fill="#fff" stroke="${dg?CA:m}" stroke-width="${dg?4:2}"/><text x="${X0}" y="${Y0+g.fs*.33}" text-anchor="middle" font-size="${g.fs*.95}" fill="${m}">${D.L[j][i]===0?'0':D.L[j][i].toFixed(cs)}</text>`);
  else g.add(`<circle cx="${X0}" cy="${Y0}" r="${dg?g.fs*.8:g.fs*.4}" fill="#fff" stroke="${dg?CA:'#777'}" stroke-width="${dg?4:2}"/>${dg?`<text x="${X0}" y="${Y0+g.fs*.33}" text-anchor="middle" font-size="${g.fs*.95}">?</text>`:''}`)}},
cot:()=>['<i>j</i>',...[1,2,3,4].map(i=>I('u',i+',j'))],
gt:E=>`<p class="m"><i>u</i>(<i>x</i>, 0) = sin π<i>x</i>, &nbsp;<i>h</i> = 0.2, &nbsp;λ = ${LM[E.k]}</p>`,
chu(E,D,s){const hi=E.k==='h',l=D.l,U=(i,j)=>I('u',i+','+j),v=(i,j)=>D.L[j][i]===0?'0':D.L[j][i].toFixed(4);let b,tb='';
 if(!s)b=mc(DO,T('Hàng dưới','Bottom row'))+T(': biết từ điều kiện đầu.<br>',': known from the initial condition.<br>')+mc(XA,T('Hai cạnh','Two sides'))+T(': biết từ điều kiện biên.<br>Các nút tròn là ẩn.',': known from the boundary conditions.<br>The round nodes are unknown.');
 else if(hi&&s<5)b=T('Giá trị mới tính <b>trực tiếp</b> từ ba giá trị ở lớp dưới.','The new value comes <b>directly</b> from three values in the layer below.')+`<br>${mm(`${U(s,1)} = ${l}·${v(s-1,0)} + ${+(1-2*l).toFixed(1)}·${v(s,0)} + ${l}·${v(s+1,0)} = <b>${v(s,1)}</b>`)}`;
 else if(hi){b=T(`Xong lớp ${s-4}, tính cả lớp ${s-3} theo cách đó.`,`Layer ${s-4} is done; compute layer ${s-3} the same way.`);if(s===6)tb=T('Đi lên từng lớp, không phải giải hệ.','Move up layer by layer, with no system to solve.')}
 else if(s<5)b=T(`Phương trình tại nút ${s} chứa <b>ba ẩn</b> của lớp mới, chưa tính ngay được.`,`The equation at node ${s} contains <b>three unknowns</b> of the new layer, so it cannot be solved yet.`)+`<br>${mm(Array.from({length:s},(_,k)=>{const i=k+1,z=[i>1?`−${U(i-1,1)}`:'',`${i>1?' + ':''}3${U(i,1)}`,i<4?` − ${U(i+1,1)}`:''].join('');return(i===s?'<b>':'')+z+' = '+v(i,0)+(i===s?'</b>':'')}).join('<br>'))}`;
 else if(s===5)b=T('Bốn phương trình, bốn ẩn: giải <b>cùng lúc</b>, được cả lớp.','Four equations, four unknowns: solve them <b>together</b> to get the whole layer.');
 else{b=T(`Lớp ${s-4}: lại giải một hệ ba đường chéo.`,`Layer ${s-4}: solve another tridiagonal system.`);if(s===7)tb=T('Tốn công hơn mỗi lớp, nhưng ổn định với mọi λ.','More work per layer, but stable for every λ.')}
 const lop=hi?(s<5?0:s-3):(s<5?0:s-4),hang=[];for(let j=0;j<=lop;j++)hang.push([j,...[1,2,3,4].map(i=>v(i,j))]);if(hi&&s>=1&&s<5)hang.push([1,...[1,2,3,4].map(i=>i<=s?v(i,1):'')]);
 return{buoc:b,tb,loai:'tot',hang}}
});
