// Dùng chung cho các hình nội suy
const Lk=(p,k,x)=>p.reduce((a,q,j)=>j===k?a:a*(x-q[0])/(p[k][0]-q[0]),1);
const Pn=(p,x)=>p.reduce((a,q,k)=>a+q[1]*Lk(p,k,x),0);
const goiKeo=()=>`<p class="goi">${T('Kéo các điểm trên hình để đổi bảng số.','Drag the points on the plot to change the data.')}</p>`;
const g4=v=>String(+v.toFixed(4)).replace('-','−');
// spline bậc ba: bien = null (tự nhiên) hoặc [alpha, beta] (ràng buộc)
function spline(p,bien){const n=p.length-1,h=[],s=[];for(let k=0;k<n;k++){h[k]=p[k+1][0]-p[k][0];s[k]=(p[k+1][1]-p[k][1])/h[k]}
 const a=[],b=[],c=[],r=[];for(let k=0;k<=n;k++){if(k===0){[b[0],c[0],r[0]]=bien?[2*h[0],h[0],3*s[0]-3*bien[0]]:[1,0,0]}
  else if(k===n){[a[n],b[n],r[n]]=bien?[h[n-1],2*h[n-1],3*bien[1]-3*s[n-1]]:[0,1,0]}
  else{a[k]=h[k-1];b[k]=2*(h[k-1]+h[k]);c[k]=h[k];r[k]=3*s[k]-3*s[k-1]}}
 for(let k=1;k<=n;k++){const m=a[k]/b[k-1];b[k]-=m*c[k-1];r[k]-=m*r[k-1]}
 const C=[];C[n]=r[n]/b[n];for(let k=n-1;k>=0;k--)C[k]=(r[k]-c[k]*C[k+1])/b[k];
 return h.map((H,k)=>({x:p[k][0],e:p[k+1][0],a:p[k][1],b:s[k]-H/3*(C[k+1]+2*C[k]),c:C[k],d:(C[k+1]-C[k])/(3*H)}))}
const gs=(q,x)=>{const u=x-q.x;return q.a+u*(q.b+u*(q.c+u*q.d))};
const Sx=(m,x)=>gs(m.find(q=>x<=q.e)||m.at(-1),x);
