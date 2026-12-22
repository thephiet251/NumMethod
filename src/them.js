// tiện ích: mũi tên (tọa độ pixel), khung nhìn đều hai trục, chữ in nghiêng trong SVG
Ve.prototype.mui=function(a,b,c,d,m,w=2.5){const l=Math.hypot(c-a,d-b);if(l<3)return;const u=(c-a)/l,v=(d-b)/l,k=Math.min(11,l*.6),p=k*.45;
 this.add(`<path d="M${a} ${b}L${c-u*k*.8} ${d-v*k*.8}" stroke="${m}" stroke-width="${w}"/><path d="M${c} ${d}L${c-u*k-v*p} ${d-v*k+u*p}L${c-u*k+v*p} ${d-v*k-u*p}Z" fill="${m}"/>`)};
Ve.prototype.deu=function(){const[a,b,c,d]=this.v,W=(this.w-this.L-this.R)/(b-a),H=(this.pb-this.T)/(d-c),k=Math.min(W,H),x=(a+b)/2,y=(c+d)/2,p=(b-a)/2*W/k,q=(d-c)/2*H/k;this.v=[x-p,x+p,y-q,y+q]};
const it=c=>`<tspan font-style="italic">${c}</tspan>`,mc=(m,t)=>`<b style="color:${m}">${t}</b>`,I=(c,n)=>`<i>${c}</i><sub>${n}</sub>`,mm=t=>`<span class="m">${t}</span>`;
const kh=(v,d=2)=>{if(v===0)return'0';const[a,c]=Math.abs(v).toExponential(d).split('e');return a+'·10'+mu(+c)};
const DO='#a30000',XA='#1540c4',LU='#13713a',CA='#c75b00',DE='#1c1c1c';
