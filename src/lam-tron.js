// Sai số thực khi tính f'(1), f = e^x bằng số thực 64 bit, h = 10^(-1), ..., 10^(-13)
const DU=Math.E,HK=[...Array(13)].map((_,i)=>i+1),SS2=HK.map(k=>{const h=10**-k;return[Math.abs((Math.exp(1+h)-Math.exp(1))/h-DU),Math.abs((Math.exp(1+h)-Math.exp(1-h))/(2*h)-DU)]});
const M1='#1540c4',M2='#13713a',l10=v=>Math.log10(Math.max(v,1e-13));
chay({ten:['Sai số khi h nhỏ dần','Error as h decreases'],zoom:false,nhip:1200,ms:()=>600,
vd:[{ten:'',v:[.4,13.6,-12,.6]}],
truc(g){const f=g.fs*.8;for(let k=1;k<=13;k++){const p=g.x(k);g.add(`<path d="M${p} ${g.T}V${g.pb}" stroke="#ececec"/><text x="${p}" y="${g.h-g.B+f*1.3}" font-size="${f}" fill="#555" text-anchor="middle">10<tspan font-size="75%" dy="-.45em">−${k}</tspan></text>`)}
 for(let k=0;k>=-12;k-=2){const p=g.y(k);g.add(`<path d="M${g.L} ${p}H${g.w-g.R}" stroke="#ececec"/><text x="${g.L-7}" y="${p+f*.33}" font-size="${f}" fill="#555" text-anchor="end">10<tspan font-size="75%" dy="-.45em">${k?'−'+(-k):0}</tspan></text>`)}
 g.add(`<text x="${g.w-g.R}" y="${g.pb-8}" text-anchor="end" font-size="${g.fs}" fill="#1c1c1c" font-style="italic">h →</text>`)},
tinh:()=>({max:14}),nhin:E=>E.v,
ve(g,E,D,s,t){const n=Math.min(s,13);
 if(s===14){const a=g.x(.4),m=g.x(5.5),e=g.x(8),z=g.x(13.6);g.add(`<rect x="${a}" y="${g.T}" width="${m-a}" height="${g.pb-g.T}" fill="${M1}" fill-opacity=".06"/><rect x="${e}" y="${g.T}" width="${z-e}" height="${g.pb-g.T}" fill="#a30000" fill-opacity=".07"/>`);
  g.add(`<text x="${(a+m)/2}" y="${g.pb-g.fs*1.2}" text-anchor="middle" font-size="${g.fs}" fill="${M1}">${T('sai số công thức','truncation error')}</text><text x="${(e+z)/2}" y="${g.pb-g.fs*1.2-g.fs*1.3}" text-anchor="middle" font-size="${g.fs}" fill="#a30000">${T('sai số làm tròn','round-off error')}</text>`)}
 [[0,M1],[1,M2]].forEach(([c,m])=>{for(let i=0;i<n;i++){const x=HK[i],y=l10(SS2[i][c]);if(i){const px=HK[i-1],py=l10(SS2[i-1][c]),u=i===n-1&&s<14?t:1;g.doan(px,py,px+(x-px)*u,py+(y-py)*u,m,3)}if(i<n-1||t===1||s===14||i===0)g.diem(x,y,m,i===n-1?8:6)}});
 [[M1,T('tiến','forward')],[M2,T('hướng tâm','central')]].forEach(([m,c],i)=>{const x=g.x(5.2),y=g.T+g.fs*(1.2+1.3*i);g.add(`<path d="M${x} ${y-g.fs*.3}h36" stroke="${m}" stroke-width="3"/><text x="${x+46}" y="${y}" font-size="${g.fs}" fill="${m}">${c}</text>`)})},
cot:()=>['<i>h</i>',`<span style="color:${M1}">${T('tiến','forward')}</span>`,`<span style="color:${M2}">${T('hướng tâm','central')}</span>`],
gt:()=>`<p>${T('Sai số thực khi máy tính tính','Actual errors when a computer evaluates')} <span class="m"><i>f</i>′(1)</span>, <span class="m"><i>f</i>(<i>x</i>) = <i>e<sup>x</sup></i></span> ${T('(khoảng 16 chữ số).','(about 16 digits).')}</p>`,
chu(E,D,s){const b=!s?T('Giảm <i>h</i> mỗi bước 10 lần. Sai số có giảm mãi không?','Divide <i>h</i> by 10 at each step. Does the error keep decreasing?'):s===14?T('<i>h</i> lớn: sai số công thức chiếm ưu thế. <i>h</i> quá nhỏ: phép trừ hai số gần bằng nhau mất chữ số có nghĩa, rồi lại chia cho <i>h</i>.','Large <i>h</i>: the truncation error dominates. Very small <i>h</i>: subtracting two nearly equal numbers loses significant digits, and the result is divided by <i>h</i>.'):`<span class="m"><i>h</i> = 10${mu(-s)}</span><br>${T('Sai số tiến','Forward error')}: ${SS2[s-1][0].toExponential(2).replace('e-','·10⁻').replace(/⁻(\d+)/,(_,d)=>mu(-d))}<br>${T('Sai số hướng tâm','Central error')}: ${SS2[s-1][1].toExponential(2).replace('e-','·10⁻').replace(/⁻(\d+)/,(_,d)=>mu(-d))}`;
 const e=v=>{const[a,c]=v.toExponential(1).split('e');return a+'·10'+mu(+c)};
 return{buoc:b,loai:'xau',moi:s-1,hang:SS2.slice(0,Math.min(s,13)).map((r,i)=>['10'+mu(-(i+1)),e(r[0]),e(r[1])]),tb:s===14?T('h nhỏ chưa chắc tốt hơn.','A smaller h is not always better.'):''}},
gon:true});
