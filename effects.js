const winterFX=(()=>{
 const labels=['Снежок в экран','Ледяное стекло','Следы Полимона','Поликоинопад','Северное сияние','Снежная атака','Подарки с неба','Ёлочный маятник','Сюрприз от пса','Снежный вихрь','Звёздный дождь','Праздничная гонка']
 const rnd=(a,b)=>a+Math.random()*(b-a),tau=Math.PI*2,cl=x=>Math.min(1,Math.max(0,x)),ease=x=>1-(1-cl(x))**3
 const pref=matchMedia('(prefers-reduced-motion: reduce)')
 const assets=['assets/effects/04.webp','assets/effects/05.webp','assets/effects/06.webp','assets/backgrounds/02.webp','assets/effects/07.webp'].map(n=>{const img=new Image();img.src=n;return img})
 let frame,canvas,off=localStorage.getItem('winterQuiet')==='yes'
 let deck=JSON.parse(localStorage.getItem('winterDeck12')||'null')||[],last=Number(localStorage.getItem('winterLast')??-1)
 function drawNext(){
  if(!deck.length){
   deck=labels.map((_,i)=>i)
   for(let i=deck.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
   if(last<0){deck.splice(deck.indexOf(0),1);deck.unshift(0)}
   else if(deck[0]===last)deck.push(deck.shift())
  }
  last=deck.shift();localStorage.setItem('winterDeck12',JSON.stringify(deck));localStorage.setItem('winterLast',last);return last
 }
 function clear(){cancelAnimationFrame(frame);canvas?.remove();document.querySelector('.reward')?.remove()}
 function menu(){
  pop('Зимние эффекты','<p>Предпросмотр не меняет счёт.</p><div class="fxmenu">'+labels.map((n,i)=>btn(n,'dlg.close();winterFX.play('+i+',true)')).join('')+'</div><label><input type="checkbox" '+(off?'checked':'')+' onchange="winterFX.quiet(this.checked)">Отключить анимации в игре</label>'+(pref.matches?'<p>Системное уменьшение движения включено. В игре эффекты отключены.</p>':''))
 }
 function quiet(v){off=v;localStorage.setItem('winterQuiet',v?'yes':'no');document.body.classList.toggle('quiet',v);villageScene.refresh()}
 document.body.classList.toggle('quiet',off)
 function play(kind,trial=false,final=false){
  clear()
  const box=document.createElement('aside');box.className='reward';box.setAttribute('role','status')
  box.innerHTML='<img alt="" src="assets/effects/08.webp"><div><b>'+(trial?labels[kind]:final?'Шоу началось!':'+'+price(id(q))+' ПК')+'</b><br>'+(trial?'Предпросмотр':final?'С Новым годом!':splitNotice())+'</div>'
  document.body.append(box);setTimeout(()=>box.remove(),final?4000:2300)
  if(!trial&&(off||pref.matches))return
  canvas=document.createElement('canvas');canvas.className='fx';canvas.setAttribute('aria-hidden','true');document.body.append(canvas)
  const c=canvas.getContext('2d'),w=innerWidth,h=innerHeight,m=Math.min(w,h),scale=Math.min(devicePixelRatio||1,1.6,2000/Math.max(w,h))
  canvas.width=w*scale;canvas.height=h*scale;c.scale(scale,scale)
  const flip=Math.random()<.5?1:-1,seed=rnd(0,tau)
  function img(i,x,y,d,rotation=0,sx=1){
   if(!assets[i].naturalWidth)return
   c.save();c.translate(x,y);c.rotate(rotation);c.scale(sx,1);c.drawImage(assets[i],-d/2,-d/2,d,d);c.restore()
  }
  function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
  function glow(x,y,r,col){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
  }
  function star(x,y,r){
   c.fillStyle='#ffefac';c.beginPath()
   for(let k=0;k<8;k++){let a=tau*k/8,v=k%2?r*.21:r;c.lineTo(x+Math.cos(a)*v,y+Math.sin(a)*v*1.35)}c.fill()
  }
  const flakes=Array.from({length:145},()=>[Math.random(),Math.random(),rnd(1,6),rnd(0,tau)])
  function shot(x,y,R,side){
   const bits=Array.from({length:155},(_,j)=>{
    let a=rnd(0,tau),speed=rnd(.6,5.5)
    return [Math.cos(a)*speed,Math.sin(a)*speed,rnd(.01,.12),j%3?'#fff':'#c6ebff']
   })
   const stain=document.createElement('canvas');stain.width=stain.height=600
   const b=stain.getContext('2d')
   for(let j=0;j<320;j++){
    const a=rnd(0,tau),dist=j<48?rnd(128,273):rnd(0,132),u=300+Math.cos(a)*dist,v=300+Math.sin(a)*dist,size=j<48?rnd(3,19):rnd(9,65)
    const g=b.createRadialGradient(u,v-size*.35,0,u,v,size)
    g.addColorStop(0,'white');g.addColorStop(.8,'#ecfaff');g.addColorStop(1,'#c7e6f4')
    b.fillStyle=g;b.beginPath();b.arc(u,v,size,0,tau);b.fill()
   }
   for(let j=0;j<5000;j++){let a=rnd(0,tau),v=rnd(0,165);b.fillStyle=j%3?'#ffffffb0':'#97bfdf66';b.fillRect(300+Math.cos(a)*v,300+Math.sin(a)*v,2,2)}
   return t=>{
    if(t<0||t>1.68)return
    c.save()
    if(t<.42){
     const u=t/.42,z=1/(1+10*(1-u)),X=x+side*w*.47*(1-u),Y=y+(1-u)*h*.3-Math.sin(u*Math.PI)*m*.23
     for(let j=0;j<35;j++){let [p,v,r]=flakes[j];dot(X+side*p*R*z*3,Y+(v-.5)*R*z*2,r*z,'#fff9')}
     img(0,X,Y,R*2.7*z,side*u*2)
    }else{
     let u=t-.42,k=cl(u/.13),d=R*(2.2+1.9*ease(k)+.19*Math.sin(u*19)*Math.exp(-u*4)),fall=R*.62*u*u
     c.globalAlpha=cl((1.24-u)*2.1)
     glow(x,y,3*R*(1+k),'rgba(222,248,255,'+.8*(1-k)+')')
     c.drawImage(stain,x-d/2,y-d/2+fall,d,d)
     for(const [vx,vy,r,col] of bits){
      let z=.18+u*1.85
      dot(x+vx*R*z,y+R*(vy*z+3.1*u*u),R*r*(1-.5*u),col)
     }
    }
    c.restore()
   }
  }
  const shots=kind===0?[shot(w*rnd(.38,.62),h*rnd(.35,.52),m*.24,flip)]:kind===5?[0,1,2].map((_,i)=>shot(w*(.5+flip*(i-1)*.28),h*(i===1?.37:.55),m*(.13+i*.025),i%2?-1:1)):[]
  const branches=[]
  function branch(x,y,a,l,depth,time){
   if(depth<=0)return
   const X=x+l*Math.cos(a),Y=y+l*Math.sin(a)
   branches.push([x,y,X,Y,depth,time])
   branch(X,Y,a+rnd(-.19,.19),l*.91,depth-1,time+.075)
   for(let side of [-1,1])branch(X,Y,a+side*1.04,l*.55,depth-2,time+.075)
  }
  if(kind===1)for(let i=0;i<18;i++)branch(w*(i%2),h*i/17,i%2?Math.PI+rnd(-.7,.7):rnd(-.7,.7),Math.min(w*.08,100),7,rnd(0,.31))
  function ice(t){
   const f=ease(t/.84)
   c.globalAlpha*=cl(t/.22)
   const fog=c.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.hypot(w,h)*.54)
   fog.addColorStop(0,'#487fe03a');fog.addColorStop(.54,'#16498fbd');fog.addColorStop(1,'#0d2f73f7')
   c.fillStyle=fog;c.fillRect(0,0,w,h)
   c.lineCap='round'
   for(let [x,y,X,Y,d,start] of branches){
    let u=cl((t-start)/.19);if(!u)continue
    c.strokeStyle=d%2?'#efffff':'#9eeaff';c.lineWidth=.6+d*.72;c.beginPath();c.moveTo(x,y);c.lineTo(x+(X-x)*u,y+(Y-y)*u);c.stroke()
   }
   for(let i=0;i<11;i++){
    const [x,y,v,a]=flakes[i],R=(i===0?m*.225:m*(.05+.014*v))*ease((t-i*.045)/.82)
    if(R<1)continue
    c.save();c.translate(i?x*w:w*.5,i?y*h:h*.45);c.rotate(i?a+t*.18:t*.25)
    for(let k=0;k<6;k++){
     c.rotate(tau/6)
     for(let p=0;p<2;p++){
      c.strokeStyle=p?'#edffff':'#3e94de';c.lineWidth=(p?.026:.06)*R;c.beginPath();c.moveTo(0,0);c.lineTo(0,R)
      for(let dir of [-1,1])for(let n=0;n<3;n++){let l=.32+.19*n;c.moveTo(0,R*l);c.lineTo(dir*(.28-.05*n)*R,(l+.2)*R)}
      c.stroke()
     }
    }
    c.restore()
   }
   for(let [x,y,r,a] of flakes)star(x*w,y*h,r*f*(1+.8*Math.cos(t*7+a)))
  }
  function surprise(t){
   if(kind===8){
    const u=ease(t/.48)*cl((2.1-t)*2.5),d=m*.57
    if(assets[4].naturalWidth)c.drawImage(assets[4],798,266,266,266,w*.5-d*.5,h-d*.87*u,d,d)
    for(let i=0;i<12;i++){let a=tau*i/12;star(w*.5+Math.cos(a)*d*.5,h-d*u*(.39+.48*Math.sin(a)),8+4*Math.sin(t*7+i))}
   }else if(kind===9){
    for(let i=0;i<42;i++){
     let u=cl((t-i*.018)/1.46);if(!u||u===1)continue
     let a=tau*u*1.72+i*.55,r=m*.46*Math.sin(u*Math.PI)
     img(i%3?0:3,w*.5+r*Math.cos(a),h*(1.1-1.25*u)+r*.3*Math.sin(a),m*(.06+.037*Math.cos(a)),a)
    }
   }else if(kind===10){
    for(let i=0;i<10;i++){
     const x=w*(i+.5)/10, y=h*cl((t-i*.065)/1.36)**2*1.3
     c.strokeStyle='#e99c28';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-h*.33);c.stroke()
     glow(x,y,m*.12,'#ffb92caa');star(x,y,m*(.04+.012*Math.sin(5*t+i)))
    }
   }else{
    for(let i=0;i<46;i++){
     let [x,y,v,a]=flakes[i],z=cl((t-y*.91)/1.2)
     if(z<=0||z>=1)continue
     img(i%2?1:2,w*(flip>0?z:1-z),h*(x+.13*Math.cos(a+z*6)),m*.025*v*Math.sin(z*Math.PI),a+z*6)
    }
   }
  }
  function paws(t){
   // A single silhouette per stamp, with alternating left and right steps.
   const size=Math.min(36,m*.043),angle=Math.atan2(w*.105,h*.075)
   for(let i=0;i<8;i++){
    const u=t-i*.16
    if(u<0||u>1.02)continue
    const side=i%2?1:-1,r=size*(1+.09*Math.exp(-u*16))
    c.save()
    c.globalAlpha*=cl(u*16)*cl((1.02-u)*2.7)
    c.translate(w*(flip>0?.13+.105*i:.87-.105*i),h*(.8-.075*i))
    c.rotate(flip*angle);c.translate(side*r*.65,0);c.rotate(side*.105)
    c.scale(r,r)
    c.beginPath()
    c.moveTo(0,-.17)
    c.bezierCurveTo(.23,-.17,.29,.04,.47,.23)
    c.bezierCurveTo(.69,.46,.54,.73,.29,.67)
    c.bezierCurveTo(.04,.60,-.04,.60,-.29,.67)
    c.bezierCurveTo(-.54,.73,-.69,.46,-.47,.23)
    c.bezierCurveTo(-.29,.04,-.23,-.17,0,-.17)
    c.closePath()
    for(const d of [-1,1]){
     for(const [x,y,rx,ry,a] of [[.22,-.54,.165,.247,.13],[.59,-.23,.145,.214,.42]]){
      c.moveTo(d*x+rx*Math.cos(a),y+rx*Math.sin(d*a))
      c.ellipse(d*x,y,rx,ry,d*a,0,tau)
      c.closePath()
     }
    }
    c.lineWidth=.055;c.strokeStyle='#225572b3';c.stroke()
    c.fillStyle=i===7?'#ffc653':'#e3f7ff';c.fill()
    c.restore()
   }
  }
  function shower(t,gift){
   for(let i=0;i<(gift?14:42);i++){
    let [p,v,r,a]=flakes[i],u=t-v*.85;if(u<0)continue
    let d=m*(gift?.14:.067)*(.6+r/7),Y=u*u*1.52
    if(u>.8)Y=.973-1.42*(u-.8)+2.5*(u-.8)**2
    let x=w*p+Math.sin(a)*m*u*.13,y=Y*h-d*.62
    img(gift?2:3,x,y,d,gift?Math.sin(u*6+a)*.52:a+u,gift?1:Math.max(.09,Math.abs(Math.cos(a+u*7))))
   }
  }
  function sky(t){
   c.fillStyle='#002427ae';c.fillRect(0,0,w,h)
   for(let i=0;i<94;i++){
    let x=w*i/93,top=h*(.18+.1*Math.sin(x/w*8+seed+t*2)+.04*Math.sin(x/w*15-t*4))
    let g=c.createLinearGradient(x,0,x,top+.26*h);g.addColorStop(0,'#00ffd500');g.addColorStop(.7,i<55?'#49ffd645':'#a289ff52');g.addColorStop(1,'#46ffe100')
    c.fillStyle=g;c.fillRect(x,0,w/92,top+.27*h)
   }
   for(let [x,y,r,a] of flakes)star(x*w,y*h,r*(.58+.42*Math.sin(t*5+a)))
   for(let i=0;i<4;i++){
    let u=(t-i*.39)*1.6;if(u<0||u>1.35)continue
    const x=(flip>0?u:1-u)*w,y=h*(.04+i*.12+u*.36)
    const g=c.createLinearGradient(x,y,x-flip*w*.24,y-h*.0864);g.addColorStop(0,'white');g.addColorStop(1,'transparent')
    c.strokeStyle=g;c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x-flip*w*.24,y-h*.0864);c.stroke();star(x,y,m*.027)
   }
  }
  function pendulum(t){
   for(let i=0;i<5;i++){
    let u=t-.11*i;if(u<0)continue
    let L=h*(.3+.28*Math.sin(i*.785))*ease(u*2.6),A=flip*Math.cos(5*u)*.82*Math.exp(-1.35*u)
    c.save();c.translate(w*(.09+.205*i),-h*cl((t-1.6)*2)**2);c.rotate(A)
    c.strokeStyle='#e2b85b';c.lineWidth=2;c.beginPath();c.moveTo(0,0);c.lineTo(0,L);c.stroke()
    img(i%2?3:1,0,L,m*.17);star(-m*.035,L-m*.03,m*.013*(1+Math.sin(t*7+i)));c.restore()
   }
  }
  const start=performance.now(),duration=final?3.9:[1.72,2.65,2.25,2.4,2.55,2.25,2.48,2.18,2.12,2.32,2.18,2.18][kind]
  function render(now){
   let t=(now-start)/1000
   if(t>duration){canvas.remove();return}
   c.clearRect(0,0,w,h);c.save();c.globalAlpha=cl((duration-t)/.46)*cl(t/.12)
   if(final){sky(t);shower(t-.45,false);pendulum(t-1.45)}
   else if(shots.length)shots.forEach((f,i)=>f(t-.24*i))
   else if(kind>=8)surprise(t)
   else if(kind===1)ice(t)
   else if(kind===2)paws(t)
   else if(kind===4)sky(t)
   else if(kind===7)pendulum(t)
   else shower(t,kind===6)
   c.restore();frame=requestAnimationFrame(render)
  }
  frame=requestAnimationFrame(render)
 }
 return {menu,play,quiet,clear,drawNext}
})()
