const A=[[2,1,1],[4,5,3],[6,9,9]],L=[[1,0,0],[2,1,0],[3,2,1]],U=[[2,1,1],[0,3,1],[0,0,4]],BV=[3,11,15],YV=[3,5,-4],XV=[1,2,-1];
// bước tính ra từng phần tử; 0: có sẵn
const bL=[[0,0,0],[2,0,0],[2,5,0]],bU=[[1,1,1],[0,3,4],[0,0,6]];
chay({ten:['Phân tích LU (Doolittle)','LU decomposition (Doolittle)'],zoom:false,nhip:2600,ms:()=>700,
vd:[{ten:'',v:[0,1,0,1]}],truc(){},tinh:()=>({max:8}),nhin:E=>E.v,
ve(g,E,D,s,t){const W=g.w,c=Math.min(W/12.6,g.h/8.2),fs=c*.46,X0=(W-11.8*c)/2,yT=g.h*.09+c*(.7+1.5*(s<7?1:s===7?Math.max(0,1-3*t):0));
 const chu=(x,y,h,m=DE,k=1,w=400)=>g.add(`<text x="${x}" y="${y+fs*k*.35}" text-anchor="middle" font-size="${fs*k}" fill="${m}" font-weight="${w}">${h}</text>`);
 const ngoac=(x,y,w,h)=>g.add(`<path d="M${x+9} ${y}H${x}V${y+h}H${x+9}M${x+w-9} ${y}H${x+w}V${y+h}H${x+w-9}" fill="none" stroke="${DE}" stroke-width="2.5"/>`);
 const o=(x,y,i,j,m,op)=>g.add(`<rect x="${x+j*c+3}" y="${y+i*c+3}" width="${c-6}" height="${c-6}" rx="6" fill="${m}" fill-opacity="${op}"/>`);
 const ten=['L','U','A'],xs=[X0,X0+4.1*c,X0+8.5*c],so3=v=>String(v).replace('-','−');
 const dang={3:[1,1],4:[1,2],5:[2,1],6:[2,2]}[s];
 if(s===1){for(let j=0;j<3;j++){o(xs[1],yT,0,j,DO,.22*t);o(xs[2],yT,0,j,DO,.22*t)}}
 if(s===2){for(let i=1;i<3;i++){o(xs[0],yT,i,0,XA,.2*t);o(xs[2],yT,i,0,XA,.2*t)}o(xs[1],yT,0,0,CA,.3*t)}
 if(dang){const[i,j]=dang,n=Math.min(i,j);for(let k=0;k<n;k++){o(xs[0],yT,i,k,CA,.3*t);o(xs[1],yT,k,j,CA,.3*t)}if(i>j)o(xs[1],yT,j,j,CA,.3*t);o(xs[i>j?0:1],yT,i,j,i>j?XA:DO,.3*t);o(xs[2],yT,i,j,i>j?XA:DO,.25*t)}
 [L,U,A].forEach((M,q)=>{chu(xs[q]+1.5*c,yT-c*.45,it(ten[q]),q===0?XA:q===1?DO:DE,1.15);ngoac(xs[q]-6,yT,3*c+12,3*c);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){const b=q===2?0:q?bU[i][j]:bL[i][j],x=xs[q]+(j+.5)*c,y=yT+(i+.5)*c,goc=q<2&&(q?i>j:i<=j);
   if(b>s||(b===s&&b&&t<.5))chu(x,y,'?','#aaa');else chu(x,y,so3(M[i][j]),goc?'#999':q===0?XA:q===1?DO:DE,1,b&&b===s?700:400)}});
 chu(X0+3.55*c,yT+1.5*c,'×',DE,1.2);chu(X0+7.8*c,yT+1.5*c,'=',DE,1.2);
 if(s>=7){const y=yT+3.75*c,cot=(x,v,m,an,f)=>{ngoac(x,y,c*1.05,3*c);v.forEach((z,i)=>chu(x+c*.52,y+(i+.5)*c,an&&!f(i)?'?':so3(z),m,.95,an&&f(i)?700:400))};
  const k=s===7?Math.floor(t*3.01):3,mt=(x,M,m)=>{ngoac(x-6,y,3*c*.8+12,3*c);M.forEach((r,i)=>r.forEach((z,j)=>chu(x+(j+.5)*c*.8,y+(i+.5)*c,z,z||(m===XA)?m:'#999',.85)))};
  const q=s===7,x=X0+1.7*c;mt(x,q?L:U,q?XA:DO);cot(x+2.85*c,q?YV:XV,q?LU:CA,true,q?i=>i<k:i=>i>=3-Math.floor(t*3.01));chu(x+4.45*c,y+1.5*c,'=',DE,1.2);cot(x+5*c,q?BV:YV,q?DE:LU,false);
  chu(x+7.55*c,y+1.5*c,q?T('từ trên xuống','top to bottom'):T('từ dưới lên','bottom to top'),q?LU:CA,.75)}},
cot:()=>[],gt:()=>`<p>${T('Viết','Write')} ${mm('<i>A</i> = <i>LU</i>')}: ${mm('<i>L</i>')} ${T('tam giác dưới, đường chéo bằng 1;','lower triangular with ones on the diagonal;')} ${mm('<i>U</i>')} ${T('tam giác trên.','upper triangular.')}</p>`,
chu(E,D,s){const l=n=>I('ℓ',n),u=n=>I('u',n),a=n=>I('a',n);const b=[T('Các số 0 và 1 đã biết. Tìm các ô còn lại bằng cách so sánh từng phần tử với <i>A</i>, xen kẽ hàng của <i>U</i> và cột của <i>L</i>.','The zeros and ones are known. Find the rest by matching entries with <i>A</i>, alternating rows of <i>U</i> and columns of <i>L</i>.'),
 mc(DO,T('Hàng 1 của','Row 1 of')+' <i>U</i>')+T(': chép hàng 1 của <i>A</i>.',': copy row 1 of <i>A</i>.')+`<br>${mm(`${u('1j')} = ${a('1j')}`)}`,
 mc(XA,T('Cột 1 của','Column 1 of')+' <i>L</i>')+T(': chia cột 1 của <i>A</i> cho ',': divide column 1 of <i>A</i> by ')+mm(u(11))+`.<br>${mm(`${l(21)} = 4/2 = <b>2</b><br>${l(31)} = 6/2 = <b>3</b>`)}`,
 mc(DO,T('Hàng 2 của','Row 2 of')+' <i>U</i>')+`.<br>${mm(`${u(22)} = ${a(22)} − ${l(21)}${u(12)}<br>= 5 − 2·1 = <b>3</b>`)}`,
 mc(DO,T('Hàng 2 của','Row 2 of')+' <i>U</i>')+`.<br>${mm(`${u(23)} = ${a(23)} − ${l(21)}${u(13)}<br>= 3 − 2·1 = <b>1</b>`)}`,
 mc(XA,T('Cột 2 của','Column 2 of')+' <i>L</i>')+`.<br>${mm(`${l(32)} = (${a(32)} − ${l(31)}${u(12)})/${u(22)}<br>= (9 − 3·1)/3 = <b>2</b>`)}`,
 mc(DO,T('Hàng 3 của','Row 3 of')+' <i>U</i>')+`.<br>${mm(`${u(33)} = ${a(33)} − ${l(31)}${u(13)} − ${l(32)}${u(23)}<br>= 9 − 3·1 − 2·1 = <b>4</b>`)}`,
 T('Dùng để giải <i>AX</i> = <i>B</i>. Trước hết ','Now solve <i>AX</i> = <i>B</i>. First ')+mc(LU,'<i>LY</i> = <i>B</i>')+T(', thế xuôi.',', forward substitution.')+`<br>${mm(`${I('y',1)} = 3<br>${I('y',2)} = 11 − 2·3 = 5<br>${I('y',3)} = 15 − 3·3 − 2·5 = −4`)}`,
 T('Rồi ','Then ')+mc(CA,'<i>UX</i> = <i>Y</i>')+T(', thế ngược.',', back substitution.')+`<br>${mm(`${I('x',3)} = −4/4 = −1<br>${I('x',2)} = (5 + 1)/3 = 2<br>${I('x',1)} = (3 − 2 + 1)/2 = 1`)}`][s];
 return{buoc:b,hang:[],loai:'tot',tb:s===6?`det A = 2·3·4 = 24.`:s===8?T('Vế phải B mới chỉ cần hai lần thế, không phải phân tích lại.','A new right-hand side needs only two substitutions, not a new factorisation.'):''}}
});
