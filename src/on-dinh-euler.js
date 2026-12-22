chay({ten:['Bước h quá lớn','When the step h is too large'],zoom:false,coX0:true,giu:true,nhanTruot:'<i>h</i>',nhip:1000,ms:()=>650,gon:true,
vd:[{ten:'',x0:.25,mien:[.05,.3],v:[-.05,1.55,-4.2,5.6]}],
tinh:(E,h)=>{const n=Math.floor(1.5/h+1e-9);return{h,r:1-10*h,max:n}},nhin:E=>E.v,
ve(g,E,D,s,t){const{h,r}=D,y=k=>r**k;
 g.cong(x=>Math.exp(-10*x),XA,4,'',0,1.5);
 if(s>=1&&Math.abs(y(s-1))<40)g.cong(x=>y(s-1)*Math.exp(-10*(x-(s-1)*h)),'#888',2,'6 6',(s-1)*h,1.5);
 for(let k=0;k<s;k++){const u=k===s-1?t:1;g.doan(k*h,y(k),(k+u)*h,y(k)+(y(k+1)-y(k))*u,DO,3.5)}
 for(let k=0;k<=s;k++)if(k<s||t===1||!s)g.diem(k*h,y(k),DO,7)},
cot:()=>['<i>k</i>',I('t','k'),I('y','k')],
gt:(E,h)=>`<p class="m"><i>y</i>′ = −10<i>y</i>, &nbsp;<i>y</i>(0) = 1<br>${I('y','k+1')} = (1 − 10<i>h</i>) ${I('y','k')} = <b>${so(1-10*h,1)}</b> · ${I('y','k')}</p>`,
chu(E,D,s){const{r}=D,a=Math.abs(r),y=k=>r**k;
 const kl=a>1+1e-9?T('Dao động và tăng vô hạn.','It oscillates and grows without bound.'):a>1-1e-9?T('Dao động mãi, không tắt.','It oscillates forever without decaying.'):r<-1e-9?T('Dao động nhưng tắt dần.','It oscillates but decays.'):T('Giảm về 0, đúng dáng điệu của nghiệm.','It decays to 0, like the true solution.');
 const b=!s?T('Nghiệm đúng (xanh) giảm nhanh về 0. Kéo thanh <i>h</i> để thử các bước khác nhau.','The true solution (blue) decays quickly to 0. Drag <i>h</i> to try different steps.'):r<0?T('Đi theo tiếp tuyến quá xa nên vượt sang phía bên kia trục.','Following the tangent too far overshoots to the other side of the axis.'):T('Bước đủ nhỏ: tiếp tuyến không vượt qua trục.','The step is small enough: the tangent does not cross the axis.');
 const hang=[];for(let k=0;k<=s;k++)hang.push([k,(k*D.h).toFixed(2),so(y(k),4)]);const cu=hang.slice(-8);
 return{buoc:b,loai:a>1-1e-9?'xau':'tot',tb:s>1?kl+' '+T('Cần h < 0.2.','We need h < 0.2.'):'',hang:cu}}
});
