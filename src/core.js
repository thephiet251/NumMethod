const Q=new URLSearchParams(location.search);
let lang=Q.get('lang')==='en'?'en':'vi';
const T=(v,e)=>lang==='en'?e:v;
const $=id=>document.getElementById(id);
const so=(x,d=6)=>(!isFinite(x)?'—':x.toFixed(d).replace('-','−'));
const ng=(x,d)=>x<0?'('+so(x,d)+')':so(x,d);
const mu=k=>String(k).replace('-','⁻').replace(/\d/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
// cận sai số: luôn làm tròn lên
function can(e){if(!isFinite(e))return'—';if(e<1e-12)return'&lt; 10⁻¹²';
 if(e>=.01){return (Math.ceil(e*1e4-1e-9)/1e4).toFixed(4)}
 let k=Math.floor(Math.log10(e)),m=Math.ceil(e/10**k*100-1e-7)/100;if(m>=10){m/=10;k++}
 return m.toFixed(2)+'·10'+mu(k)}
const X=n=>`<i>x</i><sub>${n}</sub>`;
const sx=(c,n)=>`<tspan font-style="italic">${c}</tspan><tspan font-size="70%" dy=".3em">${n}</tspan>`;
class Ve{
 constructor(w,h,v,duoi=0){this.w=w;this.h=h;this.v=v;this.L=58;this.R=18;this.T=18;this.B=36;this.fs=Math.max(15,Math.min(24,w/42));
  this.pb=h-this.B-duoi;this.o=[]}
 x(a){return this.L+(a-this.v[0])/(this.v[1]-this.v[0])*(this.w-this.L-this.R)}
 y(b){return this.pb-(b-this.v[2])/(this.v[3]-this.v[2])*(this.pb-this.T)}
 add(s){this.o.push(s)}
 static vach(a,b,n){const r=(b-a)/n,p=10**Math.floor(Math.log10(r)),s=[1,2,5,10].find(k=>k*p>=r)*p,o=[];
  for(let k=Math.ceil(a/s);k*s<=b;k++)o.push(k*s);return{o,d:Math.max(0,-Math.floor(Math.log10(s)+1e-9))}}
 truc(){const[a,b,c,d]=this.v,f=this.fs*.8;
  const tx=Ve.vach(a,b,Math.max(3,Math.min(8,this.w/110))),ty=Ve.vach(c,d,Math.max(3,Math.min(6,(this.pb)/70)));
  for(const t of tx.o){const p=this.x(t);this.add(`<path d="M${p} ${this.T}V${this.h-this.B}" stroke="#ececec"/><text x="${p}" y="${this.h-this.B+f*1.25}" font-size="${f}" fill="#555" text-anchor="middle">${so(t,tx.d)}</text>`)}
  for(const t of ty.o){const p=this.y(t);this.add(`<path d="M${this.L} ${p}H${this.w-this.R}" stroke="#ececec"/><text x="${this.L-7}" y="${p+f*.33}" font-size="${f}" fill="#555" text-anchor="end">${so(t,ty.d)}</text>`)}
  if(c<0&&d>0)this.doan(a,0,b,0,'#1c1c1c',1.8)}
 doan(a,b,c,d,m,w=2.5,dash=''){this.add(`<path clip-path="url(#k)" d="M${this.x(a)} ${this.y(b)}L${this.x(c)} ${this.y(d)}" stroke="${m}" stroke-width="${w}" ${dash&&`stroke-dasharray="${dash}"`} fill="none"/>`)}
 cong(f,m,w=3,dash='',tu=this.v[0],den=this.v[1]){let s='',up=true;const N=500,[,,c,d]=this.v,a=Math.max(tu,this.v[0]),b=Math.min(den,this.v[1]),H=d-c;if(!(b>a))return;for(let i=0;i<=N;i++){const x=a+(b-a)*i/N,y=f(x);
   if(!isFinite(y)||y>d+4*H||y<c-4*H){up=true;continue}s+=(up?'M':'L')+this.x(x).toFixed(1)+' '+this.y(y).toFixed(1);up=false}
  this.add(`<path clip-path="url(#k)" d="${s}" stroke="${m}" stroke-width="${w}" ${dash&&`stroke-dasharray="${dash}"`} fill="none"/>`)}
 nut(a,b,m,keo=true){if(this.trong(a,b))this.add(`<circle class="${keo?'nut':''}" cx="${this.x(a)}" cy="${this.y(b)}" r="8" fill="${m}" stroke="#fff" stroke-width="2"/>`)}
 trong(a,b){return a>=this.v[0]&&a<=this.v[1]&&(b===undefined||(b>=this.v[2]&&b<=this.v[3]))}
 diem(a,b,m,r=6){if(this.trong(a,b))this.add(`<circle cx="${this.x(a)}" cy="${this.y(b)}" r="${r}" fill="${m}" stroke="#fff" stroke-width="1.5"/>`)}
 chu(a,b,h,m='#1c1c1c',dx=0,dy=0,anc='middle'){this.add(`<text x="${this.x(a)+dx}" y="${this.y(b)+dy}" font-size="${this.fs}" fill="${m}" text-anchor="${anc}" stroke="#fff" stroke-width="4" paint-order="stroke">${h}</text>`)}
 // nhãn x_n dưới trục; nhãn mới được ưu tiên khi quá sát nhau
 nhanX(xs,m,y=0){const g=[];for(let n=xs.length-1;n>=0;n--){const p=this.x(xs[n]);if(!this.trong(xs[n])||g.some(q=>Math.abs(q-p)<this.fs*1.5))continue;g.push(p);this.chu(xs[n],y,sx('x',n),m,0,this.fs*1.35)}}
 xong(mo){return`<svg width="${this.w}" height="${this.h}" role="img" aria-label="${mo}"><defs><clipPath id="k"><rect x="${this.L}" y="${this.T}" width="${this.w-this.L-this.R}" height="${this.pb-this.T}"/></clipPath></defs>${this.o.join('')}</svg>`}
}
function chay(P){
 let vd=Math.min(P.vd.length,Math.max(1,parseInt(Q.get('vd'))||1))-1,E=P.vd[vd],x0,D,s=0,t=1,zoom=false,cur=null,from,raf=0,play=0;
 const coX0=!!P.coX0;
 const kep=v=>Math.min(E.mien[1],Math.max(E.mien[0],v));
 const q0=Q.get('x0');x0=coX0&&E.mien?(q0!==null&&isFinite(+q0)&&q0!==''?kep(+q0):E.x0):0;
 const goc=P.vd.map(e=>[e.p,e.q].map(u=>u&&u.map(q=>[...q]))),tra=()=>{const[u,w]=goc[vd];if(u)E.p=u.map(q=>[...q]);if(w)E.q=w.map(q=>[...q])};let tay=-1;let G=null,keo=-1;
 $('app').innerHTML=`<header><h1></h1><a href="../index.html" id="ve"></a><button id="nn"></button></header>
 <main><div id="hinh"></div><aside><div id="ham"><label for="cvd"></label><select id="cvd"></select></div><div id="gt"></div><div id="buoc" aria-live="polite"></div><p id="tb" role="status"></p><table></table></aside></main>
 <div id="dk"><button id="tu" class="chinh"></button><button id="lui"></button><button id="toi"></button><button id="lai"></button><button id="ph" aria-pressed="false"></button>${coX0?'<div id="ox0"><label for="rx"><span class="m">'+(P.nhanTruot||X(0))+'</span></label><input id="rx" type="range"><output></output></div>':''}</div>`;
 const tinh=()=>{D=P.tinh(E,x0)};
 const nhin=()=>P.nhin(E,D,s,zoom);
 const dung=()=>{clearInterval(play);play=0;$('tu').textContent=T('▶ Tự chạy','▶ Play')};
 function ve(){const r=$('hinh').getBoundingClientRect();if(r.width<50||r.height<50)return;
  const g=G=new Ve(r.width,r.height,cur,P.duoi?r.height*P.duoi:0);if(P.truc)P.truc(g);else g.truc();P.ve(g,E,D,s,t);$('hinh').innerHTML=g.xong(document.title)}
 function dong(tien){cancelAnimationFrame(raf);const to=nhin();from=cur||to;t=tien?0:1;const b=performance.now(),ms=matchMedia('(prefers-reduced-motion: reduce)').matches||!cur?0:tien?(P.ms?P.ms(E,D,s):650):350;
  const k=now=>{const u=ms?Math.min(1,Math.max(0,(now-b)/ms)):1,e=u*u*(3-2*u);if(tien)t=e;else t=1;cur=to.map((z,i)=>from[i]+(z-from[i])*e);ve();if(u<1)raf=requestAnimationFrame(k)};
  if(ms)raf=requestAnimationFrame(k);else k(b)}
 function bang(){const o=P.chu(E,D,s);$('buoc').innerHTML=o.buoc;$('tb').textContent=o.tb||'';$('tb').className=o.loai||'';
  document.querySelector('table').innerHTML='<tr>'+P.cot(E,D,s).map(c=>`<th>${c}</th>`).join('')+'</tr>'+o.hang.map((h,i)=>`<tr${i===(o.moi??o.hang.length-1)?' class="moi"':''}>`+h.map(c=>`<td>${c}</td>`).join('')+'</tr>').join('');
  $('lui').disabled=s===0;$('toi').disabled=s>=D.max;$('gt').innerHTML=P.gt(E,x0);
  if(coX0){$('rx').value=x0;document.querySelector('#ox0 output').textContent=so(x0,2)}
  const u=new URLSearchParams();u.set('vd',vd+1);if(coX0&&E.mien)u.set('x0',+x0.toFixed(2));if(lang==='en')u.set('lang','en');try{history.replaceState(null,'','?'+u)}catch(e){}}
 function di(d){if(d>0&&s>=D.max){dung();return}if(d<0&&s===0)return;s+=d;bang();dong(d>0);if(s>=D.max)dung()}
 function moi(){dung();s=0;tinh();bang();dong(false)}
 function chonvd(){E=P.vd[vd];if(coX0)$('ox0').style.display=E.mien?'':'none';if(coX0&&E.mien){const r=$('rx');r.min=E.mien[0];r.max=E.mien[1];r.step=.01}}
 function nhan(){document.documentElement.lang=lang;document.title=T(...P.ten);document.querySelector('h1').textContent=document.title;
  $('ve').textContent=T('Mục lục','Contents');$('ve').href='../index.html'+(lang==='en'?'?lang=en':'');$('nn').textContent=lang==='en'?'Tiếng Việt':'English';
  document.querySelector('#ham label').textContent=T('Ví dụ','Example');
  $('cvd').innerHTML=P.vd.map((e,i)=>`<option value="${i}"${i===vd?' selected':''}>${T(e.ten,e.te||e.ten)}</option>`).join('');
  $('lui').textContent=T('← Lùi','← Back');$('toi').textContent=T('Tiếp →','Next →');$('tu').textContent=T('▶ Tự chạy','▶ Play');$('lai').textContent=T('Làm lại','Reset');if($('ph'))$('ph').textContent=T('Phóng to','Zoom in')}
 $('toi').onclick=()=>{dung();di(1)};$('lui').onclick=()=>{dung();di(-1)};$('lai').onclick=()=>{tra();moi()};
 $('tu').onclick=()=>{if(play){dung();return}if(s>=D.max){s=0;bang();dong(false)}$('tu').textContent=T('❚❚ Dừng','❚❚ Pause');play=setInterval(()=>di(1),P.nhip||1300);di(1)};
 if($('ph'))$('ph').onclick=()=>{zoom=!zoom;$('ph').setAttribute('aria-pressed',zoom);dong(false)};
 $('nn').onclick=()=>{dung();lang=lang==='en'?'vi':'en';nhan();bang();ve()};
 $('cvd').onchange=e=>{vd=+e.target.value;chonvd();tra();x0=coX0&&E.mien?E.x0:0;cur=null;moi();e.target.blur()};
 if(coX0)$('rx').oninput=e=>{x0=+e.target.value;if(P.giu){dung();tinh();s=Math.min(s,D.max);bang();cancelAnimationFrame(raf);t=1;cur=nhin();ve()}else{cur=null;moi()}};
 addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const tag=e.target.tagName;if(tag==='SELECT'||(tag==='INPUT'&&e.key.startsWith('Arrow')))return;if(tag==='BUTTON'&&(e.key===' '||e.key==='Enter'))return;
  if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();dung();di(1)}else if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();dung();di(-1)}
  else if(e.key==='r')$('lai').click();else if(e.key==='z')$('ph')?.click()});
 if(P.keo){const h=$('hinh'),toa=e=>{const r=h.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  h.addEventListener('pointerdown',e=>{if(!E.p||E.khoa||!G)return;const[u,w]=toa(e);let b=30;keo=-1;E.p.forEach(([x,y],i)=>{const d=Math.hypot(G.x(x)-u,G.y(y)-w);if(d<b){b=d;keo=i}});tay=-1;if(s>0&&E.q)E.q.forEach(([x,y],i)=>{const d=Math.hypot(G.x(x)-u,G.y(y)-w);if(d<b){b=d;tay=i;keo=0}});if(keo<0)return;e.preventDefault();dung();cancelAnimationFrame(raf);t=1;cur=nhin();h.setPointerCapture(e.pointerId)});
  h.addEventListener('pointermove',e=>{if(keo<0)return;const[u,w]=toa(e),v=G.v,q=E.p,lam=z=>Math.round(z*20)/20;
   let x=v[0]+(u-G.L)/(G.w-G.L-G.R)*(v[1]-v[0]),y=v[2]+(G.pb-w)/(G.pb-G.T)*(v[3]-v[2]);const k=(v[1]-v[0])*.04;
   x=Math.min(keo<q.length-1?q[keo+1][0]-k:v[1],Math.max(keo?q[keo-1][0]+k:v[0],x));y=Math.min(v[3],Math.max(v[2],y));if(tay>=0)E.q[tay][1]=lam(y);else q[keo]=[lam(x),lam(y)];tinh();bang();ve()});
  for(const n of['pointerup','pointercancel'])h.addEventListener(n,()=>{keo=-1})}
 if(P.gon)document.querySelector('table').className='gon';
 if(P.vd.length===1)$('ham').style.display='none';
 if(P.zoom===false)$('ph').remove();
 chonvd();nhan();moi();new ResizeObserver(ve).observe($('hinh'));
}
