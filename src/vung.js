const g4=v=>String(+v.toFixed(4)).replace('-','−');
// tô miền giữa hai đường f, g trên [a, b]
Ve.prototype.vung=function(f,h,a,b,m,mo=.2){if(!(b>a))return;const N=160;let d='';for(let i=0;i<=N;i++){const x=a+(b-a)*i/N;d+=(i?'L':'M')+this.x(x).toFixed(1)+' '+this.y(f(x)).toFixed(1)}for(let i=N;i>=0;i--){const x=a+(b-a)*i/N;d+='L'+this.x(x).toFixed(1)+' '+this.y(h(x)).toFixed(1)}this.add(`<path d="${d}Z" fill="${m}" fill-opacity="${mo}" clip-path="url(#k)"/>`)};
