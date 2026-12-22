// bài toán mẫu của chương: y' = y − t² + 1, y(0) = 0.5
const f=(t,y)=>y-t*t+1,Y=t=>(t+1)**2-.5*Math.exp(t);
const qua=(a,b)=>t=>(t+1)**2+(b-(a+1)**2)*Math.exp(t-a); // nghiệm đi qua (a, b)
const euler=(t,y,h)=>y+h*f(t,y),heun=(t,y,h)=>{const a=h*f(t,y);return y+(a+h*f(t+h,y+a))/2},
 rk4=(t,y,h)=>{const a=h*f(t,y),b=h*f(t+h/2,y+a/2),c=h*f(t+h/2,y+b/2),d=h*f(t+h,y+c);return y+(a+2*b+2*c+d)/6};
const day=(pp,h,n)=>{const r=[.5];for(let k=0;k<n;k++)r.push(pp(k*h,r[k],h));return r};
const BT='<p class="m"><i>y</i>′ = <i>y</i> − <i>t</i>² + 1, &nbsp;<i>y</i>(0) = 0.5</p>';
Ve.prototype.truong=function(F){const kx=(this.w-this.L-this.R)/(this.v[1]-this.v[0]),ky=(this.pb-this.T)/(this.v[3]-this.v[2]),nx=Math.floor((this.w-this.L-this.R)/46),ny=Math.floor((this.pb-this.T)/46);let s='';
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const a=this.v[0]+(i+.5)*(this.v[1]-this.v[0])/nx,b=this.v[2]+(j+.5)*(this.v[3]-this.v[2])/ny;if(a<0)continue;const m=F(a,b)*ky/kx,l=12/Math.hypot(1,m),X0=this.x(a),Y0=this.y(b);s+=`M${(X0-l).toFixed(1)} ${(Y0+l*m).toFixed(1)}L${(X0+l).toFixed(1)} ${(Y0-l*m).toFixed(1)}`}
 this.add(`<path d="${s}" stroke="#b9c4dd" stroke-width="2"/>`)};
