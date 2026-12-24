const villageScene=(()=>{
 const art=['pup.webp','fir.webp','ball.webp','ornament.webp','gift.webp','coin.webp','play.webp','mood.webp','reaction.webp'].map(src=>{let i=new Image();i.src=src;return i})
 const stage=document.getElementById('village'),c=stage.getContext('2d'),tau=2*Math.PI
 const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
 let w,h,H,X,Y,T,base,start=performance.now(),scene=0,prior=0,raf
 const colors=['#ffc134','#f64154','#5efaff','#ff87db','#fff7a4']
 const flakes=Array.from({length:86},()=>[Math.random(),Math.random(),Math.random(),Math.random()*tau])
 function size(){
  const d=Math.min(devicePixelRatio||1,2)
  w=stage.clientWidth;h=stage.clientHeight;stage.width=w*d;stage.height=h*d;c.setTransform(d,0,0,d,0,0)
  H=Math.min(h*.78,w*.32);X=Math.min(w*.2,Math.max(H*.88,w*.14));T=w-Math.min(.195*w,Math.max(H*.8,w*.155));base=h*.90;Y=base-H*.04
 }
 function oval(x,y,a,b,color){c.beginPath();c.ellipse(x,y,a,b,0,0,tau);c.fillStyle=color;c.fill()}
 function line(x,y,a,b,col,l){c.strokeStyle=col;c.lineWidth=l;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
 function shadow(x,y,r){oval(x,y,r,r*.15,'#35408038')}
 function prop(i,x,y,s,a=0){if(!art[i].naturalWidth)return;c.save();c.translate(x,y);c.rotate(a);c.drawImage(art[i],-s/2,-s/2,s,s);c.restore()}
 let px=0,py=0,face=1,dt=.033,stride=0,velocity=0,hoverSince=0,restUntil=0
 const feet=[.78,.85,.85,.865,.88,.88,.91,.89,.862,.87,.88,.93,.866,.895,.817,.84,.93,.93,.92,.906,.9,.9,.91,.91,.89,.8,.91,.91,.90,.91,.87,.91]
 function dog(x,y,pose,dir=1,angle=0){
  if(pose===16&&Math.sin(clock*3.4)>.975)pose=17
  if(pose>=4&&pose!==10&&pose!==14)angle+=.015*Math.sin(clock*4.2)
  // Bound transitions from an interrupted scene. Follow the terrain even while catching up.
  const seated=['pull','coast','ride'].includes(act?.name)&&act.boarded
  const limit=Math.max(3.1*H,w*.68)*dt
  if(px&&!quiet()&&!seated&&Math.abs(x-px)>limit){
   dir=Math.sign(x-px);x=px+dir*limit
   pose=Math.floor(stride*4)%4;angle=0;y=base
  }
  if(hill&&!seated)y-=lift(x)
  if(py&&!quiet()&&!seated)y=cap(y,py-2.25*H*dt,py+2.25*H*dt)
  px=x;py=y;face=dir
  const i=pose%8,sheet=art[pose<8?0:pose<16?6:pose<24?7:8]
  if(!sheet.naturalWidth)return
  const side=H*.75,bot=feet[pose]
  shadow(x,track(x),side*.30)
  c.save();c.translate(x,y-side*.26);c.scale(dir,1);c.rotate(angle)
  c.drawImage(sheet,(i%4)*266,i<4?0:266,266,266,-side*.5,side*(.26-bot),side,side);c.restore()
 }
 function sphere(x,y,r){
  const g=c.createRadialGradient(x-r*.28,y-r*.42,r*.04,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.64,'#f1f8ff');g.addColorStop(.92,'#afccf5');g.addColorStop(1,'#7899d1')
  oval(x,y,r,r,g);c.strokeStyle='#5474ad';c.lineWidth=1;c.stroke()
 }
 function snowman(t,busy,build=20){
  let sip=busy?0:smooth((t%7-1)*1.5)*(1-smooth((t%7-3)*1.32))
  c.save();c.translate(X,Y);c.scale(H/200,H/200);shadow(0,0,65)
  const coal='#16213f',berry='#da2546',wood='#603a32'
  if(build>=7.4){line(-28,-73,-69,-98,wood,6);line(-69,-98,-73,-111,wood,4);line(-69,-98,-81,-101,wood,4)}
  sphere(0,-51,53);if(build>=7.4)for(let y of [-36,-57,-78])oval(6,y,4,4,coal)
  if(build<6){c.restore();return}
  c.save();c.translate(0,-123+2*Math.sin(t*2));c.rotate(.06+.13*sip)
  sphere(0,0,40)
  if(build>=10&&!parts.hat){oval(-2,-32,45,9,coal);c.fillStyle=coal;c.fillRect(-32,-64,60,34);oval(-2,-64,30,7,'#41446e')
  c.fillStyle=berry;c.fillRect(-32,-46,60,9)}
  if(build>=7.4){oval(-19,5,7,5,'#ffb6bd');oval(29,5,6,5,'#ffb6bd')
  for(let i of [-7,20]){oval(i,-6,4,Math.sin(t*3)>.98||sip>.75?1:6,coal)}
  if(build>=8.6&&!parts.nose){c.fillStyle='#ff722a';c.beginPath();c.moveTo(6,-2);c.lineTo(39,5);c.lineTo(6,9);c.fill()}
  for(let i=-2;i<=2;i++)oval(6+6*i,19-1.3*i*i,2,2,coal)}
  c.restore()
  if(build<7.4){c.restore();return}
  line(-29,-94,31,-94,'#ae1235',18);line(-29,-96,30,-96,berry,14);line(-20,-93,-29,-57,berry,15)
  line(-27,-65,-18,-63,'#fff1c9',4);line(-32,-72,-20,-70,'#fff1c9',4)
  if(build<10.5){c.restore();return}
  let a=67-49*sip,b=-76-31*sip
  line(34,-76,49,-61-13*sip,wood,7);line(49,-61-13*sip,a+15,b+6,wood,6)
  c.save();c.translate(a,b);c.rotate(-.53*sip)
  oval(17,1,10,10,'#b11127');oval(17,1,6,6,'#ffe8cb');c.fillStyle=berry;c.fillRect(-16,-9,32,24);oval(0,14,16,5,berry)
  oval(0,-9,16,5,'#fff7dd');oval(0,-9,13,3,'#623730')
  c.fillStyle='white';c.font='15px Arial';c.fillText('❄',-6,10)
  for(let j=0;j<3;j++){c.beginPath();c.strokeStyle='#ffffffcf';c.lineWidth=2;for(let i=0;i<22;i++)c.lineTo(j*8-7+3*Math.sin(i/5+t*4+j),-16-i);c.stroke()}
  c.restore();c.restore()
 }
 function tree(t,angle){
  let img=art[1];if(!img.naturalWidth)return
  let width=H*img.naturalWidth/img.naturalHeight
  shadow(T,Y,width*.45);c.save();c.translate(T,Y);c.rotate(angle);c.drawImage(img,-width/2,-H,width,H)
  for(let i=0;i<22;i++){
   let f=(i+3)/28,x=Math.sin(i*2.35)*f*width*.38,y=-H*(.96-f*.86)
   c.globalAlpha=.55+.45*Math.sin(i+t*2);c.shadowBlur=11;c.fillStyle=c.shadowColor=colors[i%5];oval(x,y,H*.011,H*.011,c.fillStyle)
  }
  c.restore()
 }
 const times=[13,8,7.6,7,8,8,8.5,8,8,7,8.5,7,8,8,8,7.5]

 let from=.5,aim=.68,react=0,excited=false,firstTask=true,last=-1,clock=0
 const mix=(a,b,u)=>a+(b-a)*clamp(u),jump=u=>4*clamp(u)*(1-clamp(u))
 const quiet=()=>document.body.classList.contains('quiet')||matchMedia('(prefers-reduced-motion: reduce)').matches
 function cue(n){
  if(hold&&hold.mode!=='tap')return
  if(act&&['crash','angry','sad','hat','search','protest'].includes(act.name))until=0
  act=null;carried=null;restUntil=0
  if(n===0){west=null;parts.hat=parts.nose=null;mind.protect=broken>=0&&mind.losses>1;broken=-100;mind.repairAt=Infinity;mind.upset*=.55}
  from=px?px/w:.5;start=performance.now();last=scene;scene=n
 }
 // Utility-based decisions. Memory belongs to this play session.
 const mind={energy:.84,trust:.58,upset:0,losses:0,lastLoss:-500,lastPat:-500,
  lastToy:-500,lastSled:-500,lastHit:-500,lastKind:-500,recent:[],previousLoss:'',misses:0,
  task:false,repairAt:Infinity,protect:false,resting:false,interests:{sled:0,toy:0,hit:0,dog:0}}
 function remember(key){
  const m=mind,t=nowS()
  if(Object.hasOwn(m.interests,key)){
   for(const name in m.interests)m.interests[name]*=.88
   m.interests[key]=Math.min(4,m.interests[key]+1)
  }
  if(key==='dog'||key==='gift'||key==='decorate'){
   m.lastKind=t;m.trust=clamp(m.trust+.13);m.upset=clamp(m.upset-.42)
   if(key==='dog')m.lastPat=t
   if(key==='gift')m.energy=clamp(m.energy+.19)
   if(broken>=0)m.repairAt=Math.min(m.repairAt,t+4)
  }
  if(key==='toy')m.lastToy=t
  if(key==='sled')m.lastSled=t
  if(key==='hit'){
   m.upset=clamp(m.upset+(t-m.lastHit<12?.29:.065));m.lastHit=t
  }
  if(key==='loss'){
   m.protect=false
   m.losses=t-m.lastLoss<90?m.losses+1:1;m.lastLoss=t
   m.upset=clamp(m.upset+.24+.12*Math.min(3,m.losses))
   m.trust=clamp(m.trust-.075)
   m.repairAt=t+12+10*m.upset+Math.random()*7
  }
 }
 function choose(options){
  const valid=options.filter(([,score])=>score>0)
  let r=Math.random()*valid.reduce((sum,[,score])=>sum+score,0)
  for(const [key,score] of valid)if((r-=score)<=0)return key
  return valid.at(-1)?.[0]
 }
 function think(){
  const m=mind,t=nowS(),e=m.energy,u=m.upset
  if(broken>=0)return 'repair'
  if(e<.14)return 8
  if(m.protect&&broken<0){m.protect=false;return 'guard'}
  const working=!!document.getElementById('taskTime')&&m.task
  const choices=[
   [2,balls.length<7?(t-m.lastToy<30?3:.8):0],[4,.45],
   [5,hill?e*1.6:0],[8,Math.max(0,.63-e)*6],[12,e],
   ['sculpt',sculpture ? .6 : 2],['flop',.4+(1-e)*1.5],['invite',e*m.trust*(working?.12:2)],
   ['guard',!west&&broken<0&&m.losses&&t-m.lastLoss<100?3:0],
   ['fetch',t-m.lastHit<25?3*e:0],['lean',t-m.lastPat<23?m.trust*3:0],
   ['begRide',t-m.lastSled<29?e*2.5:0],['listen',working?2.5:0],
   ['comfort',working&&m.misses>0?3:0],['repair',broken>=0&&t-broken>6?1+m.trust*2:0]
  ]
  const likes={2:'toy',5:'sled',13:'hit',invite:'hit',lean:'dog',begRide:'sled'}
  return choose(choices.map(([key,score])=>[key,m.recent.includes(key)?0:score*(1+.44*(m.interests[likes[key]]||0))]))
 }
 function next(){
  if(hold)return
  const n=think()??4
  mind.recent.unshift(n);mind.recent.length=Math.min(5,mind.recent.length)
  mind.resting=n===8||n==='listen'||n==='flop'
  if(n==='sculpt')return sculpt(newPlan())
  if(typeof n==='string'){intent(n);return}
  cue(n)
  if(n===2)delivery(...(loose?[loose.x*w,track(loose.x*w)-.08*H]:orbPos()))
  else if(hill&&n===5)ride()
 }
 const lines={
  repair:['Начну с большого снежного кома.','Теперь слеплю покрепче.','План Б. Больше снега!'],
  angry:['Я вообще-то лапами лепил!','Ну всё. Пишу Деду Морозу.','Эй! У нас была договорённость!'],
  sad:['Он даже весны не дождался…','А я уже дал ему имя…','Жалко нашего снеговика…'],
  protest:['Пойду пожалуюсь ёлке!','Ёлка, ты всё видела?'],
  search:['Где морковка? Я только понюхаю.','Так, идём по следу…','Работает снежный сыск!'],
  hat:['Шляпу спас!','Мне идёт?','Главное, размер мой!'],
  fetch:['А если я тоже брошу?','Лови обратную подачу!','Теперь моя очередь!'],
  guard:['Я на посту. Даже не думай!','Охрана снеговика. Пароль?','Этот под моей защитой.'],
  lean:['А за вторым ушком?','А можно ещё разок?','Так бы и сидел.'],
  invite:['Кидай! Я поймаю!','Ну один снежок?','Смотри, что принёс!'],
  begRide:['Ещё кружок?','Я занял место!','Бери за петельку!'],
  comfort:['Можно и со второй попытки.','Ошибаться можно. Я рядом.','Выдохни. Начни с условия.']
 }
 function loss(){
  remember('loss');react=0;shook=-100
  const m=mind,u=m.upset,e=m.energy
  const reaction=choose([
   ['angry',u*u*3],['sad',(1-e)*2+.55],['protest',u*e*3],
   ['repair',m.trust*2.8*(1-u*.8)],['hat',1-u*.72],['search',.78],
   ['rebuild',1.25]
  ].filter(([key])=>key!==m.previousLoss&&!(key==='hat'&&parts.hat)&&!(key==='search'&&parts.nose)))
  m.previousLoss=reaction
  command('crash',3.2,{then:reaction})
  say(m.losses>1?['Опять?!','Мы же только закончили!','Я уже сбился со счёта…']:['Хрусь…','Это сейчас что было?','Снеговик? Ты где?'],3.1)
 }
 function intent(name){
  if(name==='rebuild'||name==='repair'&&broken>=0&&Math.random()<.66){
   sculpt(newPlan(),true);return
  }
  if(name==='repair'){
   if(broken<0)return pause()
   say(lines.repair);cue(0);return
  }
  const len={protest:5.8,hat:6.1,fetch:5.2,search:5.9,guard:6.6,begRide:5.3,listen:7,flop:6.3}
  command(name,(len[name]||4.65)/.68)
  if(!['sad','hat'].includes(name)&&lines[name]&&(!['lean','invite','begRide','guard'].includes(name)||Math.random()<.67))say(lines[name],3.1)
 }
 function story(a,s){
  s*=.68
  const k=a.name,x=a.x,d=a.dir,m=mind
  const near=X+.38*H,branch=T-.37*H
  const at=(z,p,dir=d,angle=0,lift=0)=>dog(z,base-lift*H,p,dir,angle)
  const approach=(z,dur=1.65)=>{
   if(s>=dur)return false
   const walk=travel(x,z)
   if(s/.68<walk)run(x,z,s/.68,walk)
   else at(z,k==='sad'?20:k==='protest'?27:8,z===branch?1:-1)
   return true
  }
  if(k==='crash')at(x,a.then==='sad'?20:s<.6?7:m.upset>.62?27:20,X>x?1:-1)
  else if(k==='angry'){
   at(x,27,s<1.9?d:-d,0)
  }else if(k==='sad'){
   at(x,20,X>x?1:-1,.025)
   if(!a.told){a.told=true;say(parts.hat?lines.sad:[...lines.sad,'Осталась одна шляпа…'],4.8)}
  }else if(k==='guard'||k==='hat'){
   if(approach(near))return
   if(k==='guard')at(near,s<2.5?8:16,-1)
   if(k==='hat'){
    const u=smooth((s-2.1)/1.1)*(1-smooth((s-4.9)/1.15))
    at(near,s<2.1?8:s<3.2?11:13,-1)
    if(s>=3.2&&!a.told){a.told=true;say(lines.hat,2.4)}
    c.save();c.translate(mix(X-.22*H,near,u),mix(base-.097*H,track(near)-H*.51,u)-.27*H*jump(u))
    c.rotate(-.53+.67*u);c.fillStyle='#192744';c.fillRect(-H*.1,-H*.11,H*.2,H*.11)
    oval(0,0,H*.16,H*.023,c.fillStyle);line(-.09*H,-.025*H,.09*H,-.025*H,'#eb3853',H*.025);c.restore()
   }
  }else if(k==='protest'){
   if(approach(branch,2))return
   const j=jump((s-2)/.75)
   at(branch,s<2.75?6:s<3.55?26:s<4.2?18:20,1,0,j*.16)
   if(s>2.32&&!a.done){a.done=true;shook=clock;say(['Так… Это было лишнее.','Она за тебя!','Апчхи! Мир?']);m.upset*=.58}
  }else if(k==='search'){
   if(approach(near,1.6))return
   const u=smooth((s-1.6)/2.45),z=near+.53*H*u
   at(z,s<4.1?8:s<4.65?9:13,1,.08*Math.sin(11*s))
   if(s>4.1){
    const v=smooth((s-4.1)/.64)
    c.save();c.translate(z+.2*H,track(z)-H*(.04+v*.27));c.rotate(-.4*v)
    line(0,0,.13*H,0,'#fc7626',.048*H);line(.13*H,0,.19*H,-.04*H,'#208956',.026*H);c.restore()
    if(!a.done){a.done=true;say('Улика найдена!',1.7)}
   }
  }else if(k==='fetch'||k==='invite'){
   const u=clamp((s-2.25)/.87),v=jump(u)
   at(x,s<.8?8:s<1.54?9:s<2.25?5:k==='invite'?29:s<3.1?6:22,d,0,.09*v)
   const z=x+d*H*.21
   if(k==='invite'||s<3.12)sphere(z,track(x)-H*(.062+(k==='invite'?0:.22*u+.43*v)),H*(.02+.068*smooth(s/1.6)+(k==='invite'?0:.37*u**3)))
   if(k==='fetch')spray(z,track(x)-.27*H,(s-3.1)/.9)
  }else if(k==='begRide'){
   const z=sled*w
   if(!approach(z))at(z,s<2.15?6:s<3.5?29:23,runner,0,.11)
  }else if(k==='flop')at(x,s<1.6?14:15,d,.036*Math.sin(s*3))
  else if(k==='lean')at(x,s<2?24:29,d,.14*Math.sin(s*2))
  else if(k==='listen'||k==='comfort')at(x,k==='listen'?16:23,d,.09*Math.sin(s*1.6))
  else cheer(x,s,d)
 }
 function snowball(x){
  if(quiet())return
  aim=Math.max(.24,Math.min(.76,x??(px>w/2?.3:.7)))
  cue(16)
 }
 function emote(win){
  if(quiet())return
  result(win)
 }
 function first(){if(firstTask&&!quiet())firstTask=false}
 function spray(x,y,u,col='#fff',count=32){
  if(u<0||u>1)return
  c.save();c.globalAlpha=1-u
  for(let i=0;i<count;i++){
   let a=i*2.39,v=H*(.16+.42*(i%9)/9)
   oval(x+Math.cos(a)*u*v,y+Math.sin(a)*u*v-H*u*.36+H*u*u*.6,H*.016,H*.016,col)
  }
  c.restore()
 }
 function text(x,y,s,size=.14,color='#233458'){
  c.save();c.font='bold '+H*size+'px Arial';c.textAlign='center';c.lineWidth=4;c.strokeStyle='white';c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);c.restore()
 }
 function travel(a,b){return Math.max(.26,Math.abs(b-a)/Math.max(H*2.65,w*.54))}
 function run(a,b,t,d){
  const dir=b>a?1:-1,z=clamp(t/d),k=stride%1
  if(Math.abs(b-a)<H*.09){dog(b,base,16,face);return}
  dog(mix(a,b,z),base-H*.038*(1+Math.cos(k*tau))*.5,Math.floor(k*4),dir)
  for(let i=1;i<=5;i++){let p=(i/6+k)%1;oval(px-dir*H*(.18+p*.24),base-H*.072*jump(p),H*.019*(1-p),H*.019*(1-p),'#fff')}
 }
 function rest(x,t,d=1){
  let b=t%3.1
  dog(x,base,b<.11||b>2.91?17:b<1.38?16:4,d,.043*Math.sin(t*2.6))
 }
 function cheer(x,t,d){
  dog(x,base,13,d,.02*Math.sin(t*2))
 }
 function build(t,A){
  const R=H*.265,P=X+H*.47
  if(t<3.6){
   let u=smooth((t-.85)/2.75),rad=H*(.06+.205*u),z=mix(A,X,u)
   prop(2,z,base-rad,2*rad,-u*10)
   dog(z+H*.254+rad,base,t<.48?8:t<.86?9:10,-1,.056*Math.sin(15*t))
   spray(z+rad,base,(t*1.55)%1,'#fff',12)
   return
  }
  snowman(t,true,t)
  if(t<6){
   let u=smooth((t-4.5)/1.5),r=H*(.055+.145*smooth((t-3.6)/.98))
   dog(P+H*.05,base-H*.1*jump(u),t<4.2?9:t<4.6?10:u<.7?11:6,-1)
   prop(2,mix(P-H*.19,X,u),mix(base-r,Y-H*.615,u)-H*.27*jump(u),2*r,-t*3)
  }else if(t<10){
   let u=clamp((t-6.35)/1.05),v=clamp((t-7.7)/.9),j=clamp((t-8.94)/1.06)
   dog(P,base-H*(.12*jump(u)+.14*jump(v)+.23*jump(j)),t<6.36?5:u<1?6:t<7.7?8:v<1?11:t<8.95?9:11,-1)
   if(t>7.7&&t<8.6){
    c.save();c.translate(mix(P-H*.2,X+H*.03,v),mix(base-H*.4,Y-H*.61,v)-H*.13*jump(v));c.rotate((v-1)*2)
    c.fillStyle='#ff722a';c.beginPath();c.moveTo(0,-H*.032);c.lineTo(H*.165,0);c.lineTo(0,H*.032);c.fill();c.restore()
   }
   if(t>8.94){
    c.save();c.translate(mix(P-H*.2,X,j),mix(base-H*.45,Y-H*.78,j)-H*.25*jump(j));c.rotate((1-j)*-1.6)
    c.fillStyle='#16213f';c.fillRect(-H*.15,-H*.16,.3*H,.16*H);oval(0,0,H*.224,H*.038,'#16213f');line(-.14*H,-.038*H,.14*H,-.038*H,'#da2546',H*.043);c.restore()
   }
  }else{cheer(P+H*.29*smooth((t-10)/.63),t-10,-1);spray(X,Y-H*.74,t-10,'#ffc752')}
 }
 function play(t,n){
  const A=X+.72*H,B=T-.5*H,M=(A+B)/2,D=B-A
  const seedBall=Math.min(M,B-H*.32)
  const origin=[seedBall+H*.314,A,B,A,M,A,B,A,M,M,A,M-H*.22,A,M,B,M,from*w,from*w][n]
  tree(clock,n===3&&t>1?Math.sin((t-1)*20)*.128*Math.exp(-(t-1)*1.8):0)
  if(n!==0)man(clock,n===1||n===10)
  if(t<0){
   const dt=Math.min(1.25,travel(from*w,origin))
   if(t< -dt||Math.abs(from*w-origin)<H*.06)rest(from*w,clock,origin>from*w?1:-1)
   else run(from*w,origin,t+dt,dt)
   return
  }
  t=Math.max(0,t)
  if(n===0){build(t,seedBall);return}
  if(n===17){
   const f=t%1.35
   dog(origin,base-.12*H*jump(f/.5),f<.23?17:f<.5?12:f<1.1?23:22,origin>w/2?-1:1,.06*Math.sin(t*8))
  }else if(n===16||n===1){
   const z=n===16?Math.min(B,Math.max(A,aim*w)):B,d=z>=origin?1:-1,x0=n===16?w*aim:X+H*.32,catchX=z-d*H*.12
   let f=clamp(t/2.1),a=clamp((t-2.1)/.82)
   if(t<.32)dog(origin,base,5,d)
   else if(t<2.1)run(origin,catchX,t-.32,1.78)
   else if(t<2.92)dog(catchX,base-H*.21*jump(a),a<.65?6:14,d)
   else if(t<4.1)dog(catchX,base,t<3.35?14:19,d,.08*Math.sin(39*t))
   else cheer(catchX,t-4.1,d)
   if(t<2.45)prop(2,mix(x0,z,f),base-H*(.36+.36*jump(f)+.16*jump(a)),.141*H,t*5)
   spray(z,base-H*.53,(t-2.45)/.85)
  }else if(n===2||n===3){
   let z=T-H*.21
   if(n===2){
    let u=smooth((t-.9)/1.2)
    dog(B,base-.12*H*jump(u),t<.5?8:t<.92?9:t<2.32?6:t<3?16:t<4.6?13:23,1,.05*Math.sin(t*4))
    prop(3,mix(B+.23*H,z,u),base-H*(.082+.45*u+.07*jump(u)),H*.156)
    if(t>2.1)for(let i=0;i<8;i++){let f=(t-2.1+i*.12)%1;oval(z+Math.cos(i*1.7)*f*H*.18,base-H*.53+Math.sin(i*1.7)*f*H*.18,H*.013*(1-f),H*.013*(1-f),'#fff7aa')}
   }else{
    let f=clamp((t-1.23)/.88)
    dog(mix(A,B,smooth(t/1.1)),base-H*.07*jump(t/1.1),t<1?Math.floor(t*13)%4:t<1.5?6:t<3.3?7:t<5?20:23,1,t>2&&t<3?.05*Math.sin(t*23):0)
    if(f<1)prop(3,z-H*.07*f,base-H*(.59-.535*f*f),H*.15,f*4)
    else{
     for(let i=0;i<15;i++){
      let v=clamp((t-2.11)/.66)
      c.save();c.translate(z+H*(-.07+.19*v*Math.cos(i*2)),base-H*(.018+jump(v)*(.05+.13*Math.abs(Math.sin(i)))))
      c.rotate(i+7*v);c.fillStyle=i%3?'#037253':'#ffb334';c.beginPath();c.moveTo(0,-H*.026);c.lineTo(H*.017,H*.01);c.lineTo(-H*.02,H*.021);c.fill();c.restore()
     }
     if(t<3.4)text(B-H*.19,base-H*.62,'?!',.135,'#af2045')
    }
   }
  }else if(n===4){
   let u=clamp((t-2.5)/.43)
   dog(M,base-.07*H*jump(u),t<1?16:t<2.5?21:t<3.2?18:t<3.9?19:t<5?7:22,1,t>3&&t<3.9?.12*Math.sin(35*t):0)
   if(t<2.55)text(M+H*(.14+.09*Math.sin(t*5)),base-H*(.83-.142*t),'❄',.093,'#4381b6')
   spray(M+H*.15,base-H*.34,(t-2.61)/.72)
  }else if(n===5){
   let v=smooth((t-1.1)/2.7),x=mix(A,B,v)
   if(t<1.1)dog(A,base,5)
   else if(t<3.8)dog(x,base-.14*H,4,1,-.14)
   else if(t<4.48)dog(B,base-H*.23*jump((t-3.8)/.68),0,1,(t-3.8)*tau/.68)
   else dog(B,base,t<5.2?14:t<5.8?7:22)
   if(t>=1.1){
    sled=x/w;runner=1;rope(false)
    const y=base-H*.06
    line(x-H*.33,y,x+H*.25,y,'#b62332',H*.035);line(x+H*.25,y,x+H*.32,y-H*.064,'#b62332',H*.035)
    line(x-H*.29,y-H*.067,x+H*.24,y-H*.067,'#99532b',H*.06)
    for(let d of [-1,1])line(x+d*H*.18,y,x+d*H*.18,y-H*.064,'#a35933',H*.019)
   }
   spray(B,base,t-4.35)
  }else if(n===6){
   let u=smooth((t-.7)/3.45),x=mix(B,A,u)
   dog(x,base,t<.7?8:u<1?Math.floor(t*13)%4:t<5?9:13,-1)
   line(x+H*.25,base-H*.26,x+H*.47,base-H*.09,'#c73532',H*.016)
   for(let i=0;i<3;i++)prop(4,x+H*(.46+.14*i),base-H*(.09+.036*Math.abs(Math.sin(t*8+i))),H*.19,.14*Math.cos(i+t*9))
  }else if(n===7){
   let f=smooth((t-1)/2.85),x=mix(A,B,f)
   if(t<1)rest(A,t)
   else if(t<2.25)run(A,mix(A,B,smooth(1.25/2.85)),t-1,1.25)
   else if(t<4.5)dog(x,base,t<2.52?7:14)
   else dog(x,base,t<5?19:22,1,.055*Math.sin(13*t))
   spray(x,base,(t-2.45)/.85)
  }else if(n===8){
   let u=clamp((t-1.25)/1.35)
   dog(M,base,t<.7?16:t<1.35?9:t<2.9?14:t<5.4?15:t<6?7:23,1,.03*Math.sin(t*4))
   if(t>2.75&&t<5.4)for(let i=0;i<3;i++){let z=(t+i*.47)%1.4;text(M+H*(.16+.1*z),base-H*(.29+.3*z),'z',.066+.038*z)}
  }else if(n===9){
   for(let i=0;i<3;i++){
    let u=(t/2+i/3)%1
    prop(5,M+H*.09+Math.cos(u*tau)*H*.26,base-H*(.44+.25*Math.sin(u*tau)),H*.105,t*4+i)
   }
   dog(M,base,t%2<.35?6:t%2<1?16:21,t%2<1?1:-1)
  }else if(n===10){
   const u=clamp((t-1)/3),x=mix(A,B,u),f=clamp((t-4.3)/.93)
   if(t<1)dog(A,base,8)
   else if(u<1)run(A,B,t-1,3)
   else if(t<5.25)dog(B,base-.21*H*jump(f),6)
   else dog(B,base,t<6?7:13)
   const z=mix(x+H*.21,T,f),y=base-H*(.28+f*.654+.1*jump(f))
   text(z,y,'★',.17,'#ffb112');spray(T,Y-H*.89,(t-5.22)/1.1,'#ffe07d')
  }else if(n===11){
   const u=clamp((t-1.6)/.7)
   dog(M-H*.22,base-.14*H*jump(u),t<.55?8:t<1.6?9:t<2.3?11:t<3.2?7:22)
   prop(4,M+H*.15,base-H*.16,.32*H,.15*Math.sin(t*16)*(1-u))
   for(let i=0;i<10;i++){let z=(t-1.82-i*.2)/1.65;if(z>0&&z<1)prop(5,M+H*(.15+.77*z*Math.sin(i*5)),base-H*(.2*(1-z)+.6*jump(z)),H*.135,t*4+i)}
  }else if(n===12){
   const dur=travel(A,B),u=clamp(t/.62/dur)
   if(u<1)run(A,B,t/.62,dur)
   else dog(B,base,16,-1)
   for(let i=0;i<19;i++){const f=i/19;if(f>u)continue;text(mix(A,B,f),base+H*(.028+.02*(i%2)),'•',.082,'#84a4c9')}
  }else if(n===13){
   let u=(t%2.2)/2.2
   dog(M,base-H*.12*jump(u),u<.32?5:u<.73?6:21,1)
   prop(2,M+H*(.19+.08*Math.sin(t*4)),base-H*(.31+.46*jump(u)),H*.127,t*3)
  }else if(n===14){
   let u=clamp(t/3.5),x=mix(B,M,u)
   if(t<3.5)run(B,M,t,3.5)
   else dog(M,base,t<4.15?19:t<5?7:22,1,.08*Math.sin(15*t))
   for(let i=0;i<17;i++){
    let a=i/16,y=base-H*(.28+.17*a+.053*Math.cos(i+t*3)),z=mix(T,x,a)
    if(i>0)line(mix(T,x,a-.0625),base-H*(.28+.17*(a-.0625)+.053*Math.cos(i-1+t*3)),z,y,'#213d49',2)
    c.save();c.shadowBlur=12;c.shadowColor=colors[i%5];oval(z,y,H*.021,H*.028,colors[(i+Math.floor(t*4))%5]);c.restore()
   }
  }else{
   const u=clamp(t/2.7)
   if(t<2.7)run(M,M-H*.26,t,2.7)
   else dog(M-H*.26,base,t<3.2?9:t<4?16:t<5?17:13)
   if(t>=3){let z=clamp((t-3)/1.2);text(M-H*.26,base-H*(.62+z*.18),'♥',.09+.05*z,'#ec4564')}
  }
 }
 // The playground owns pointer capture. All hit regions use CSS pixels, separate from the canvas backing resolution.
 const nowS=()=>performance.now()/1000
 const pick=a=>a[Math.floor(Math.random()*a.length)]
 const cap=(x,a,b)=>Math.max(a,Math.min(b,x))
 const dist=(x,y,a,b)=>Math.hypot(x-a,y-b)
 let hold=null,act=null,talk='',until=0,broken=-100,shook=-100,gift=-100,carried=null
 let hill=0,hillX=.5,sled=.29,runner=1,balls=[],flight=null,lastT=0,moveAt=-10,interest=0,petCount=0,hitCount=0,streak=0
 let cursor={x:0,y:0},idleAt=Infinity,topic=0,lastWords='',adviceIndex=-1
 // Objects stay where they were left, including when a new activity starts.
 const parts={hat:null,nose:null}
 let west=null,buildHistory=[],sculpture=null,loose=null,lastGift=-1,prizes=[],restPose=16
 const home=k=>k==='hat'?[X,Y-.84*H]:[X+.1*H,Y-.6*H]
 function partPoint(k){
  const p=parts[k]
  if(!p)return home(k)
  if(hold?.source===k)return [cursor.x,cursor.y]
  if(p.worn)return [px,py-H*.515]
  return [p.x*w,track(p.x*w)-(k==='hat'?.107:.055)*H]
 }
 function accessory(k,x,y,tilt=0){
  c.save();c.translate(x,y);c.rotate(tilt);c.scale(H/200,H/200)
  if(k==='hat'){
   oval(0,14,45,9,'#16213f');c.fillStyle='#16213f';c.fillRect(-30,-18,60,34)
   oval(0,-18,30,7,'#41446e');c.fillStyle='#da2546';c.fillRect(-30,0,60,9)
  }else{
   c.fillStyle='#ff722a';c.beginPath();c.moveTo(-16,-5);c.lineTo(17,2);c.lineTo(-16,6);c.fill()
   line(-9,-2,-6,-2,'#ffb766',2)
  }
  c.restore()
 }
 function putPart(k,x,y){
  if(dist(x,y,...home(k))<.205*H||Math.abs(x-X)<.23*H&&y<Y-.41*H){
   parts[k]=null;say(k==='hat'?'Снова джентльмен!':'Теперь он учует весну!');command('approve',4);return
  }
  const worn=k==='hat'&&dist(x,y,px,py-H*.44)<.29*H
  parts[k]={x:cap(x/w,.065,.935),worn}
  if(worn){command('model',6);say('Ну как, мне идёт?');return}
  command('inspect',6,{z:parts[k].x*w});say(k==='hat'?'Посторожу шляпу.':'Морковку не ем. Честно!')
 }

 function newPlan(){
  const pool=[4,5,6,1,2,3].filter(i=>i!==west&&i!==sculpture&&!buildHistory.includes(i))
  return pool.includes(4)&&!buildHistory.length?4:pick(pool)
 }
 function sculpt(i,left=false){
  if(hold||quiet())return
  if(!i){cue(0);return}
  buildHistory=[i,...buildHistory.slice(0,2)]
  const stand=left?X+H*.54:w*.56-H*.51
  const walk=travel(px||w*.5,stand)
  command('sculpt',walk+11.2,{i,left,walk})
  say(['','Сначала лапы, потом ушки.','Строю форт. Нужен караул!','Буду строить иглу.','Домик с тёплыми окнами!','Сначала колёса, потом труба.','Слеплю тюленя с мячиком!'][i],4)
 }
 function snowArt(i,x,y,p){
  const R=H/200
  c.save();c.translate(x,y);c.scale(R,R)
  shadow(0,0,65)
  const ice='#90b7dc',ink='#213957'
  function block(x,y,b,h,r=5){
   c.fillStyle='#e7f6ff';c.strokeStyle=ice;c.lineWidth=1.6;c.beginPath();c.roundRect(x,y,b,h,r);c.fill();c.stroke()
   line(x+3,y+3,x+b-3,y+3,'white',3)
  }
  if(i===1){
   sphere(0,-32*p,37*smooth(p*3))
   if(p>.2)for(let d of [-1,1])sphere(23*d,-10,13*smooth((p-.2)*7))
   if(p>.34)sphere(0,-77*smooth((p-.34)*4)-6,31*smooth((p-.34)*4))
   if(p>.59)for(let d of [-1,1]){
    let z=smooth((p-.59)*4);line(d*11,-100,d*(11+12*z),-100-38*z,'#e4f5ff',17*z+.1)
    line(d*11,-100,d*(11+12*z),-100-34*z,'#e7abba',7*z+.1)
   }
   if(p>.82){for(let d of [-1,1])oval(d*12,-85,3,4,ink);oval(0,-77,4,3,'#ec7590');line(-20,-57,20,-57,'#1d9196',9)}
  }else if(i===2){
   for(let j=0;j<4;j++)for(let n=0;n<5;n++)if(p>(5*j+n)/24&&(j<3||n!==2))block(n*24-60,-18*(j+1),24,19)
   if(p>.8){for(let x of [-60,-24,24,48])block(x,-84,12,14);oval(0,-16,12,17,'#719abe');line(-38,-81,-38,-116,ink,3);line(-36,-111,-13,-111,'#ee4858',12)}
  }else if(i===4){
   // Chalet, built in courses, with a snow-capped gable and warm windows.
   for(let j=0;j<4;j++)if(p>j*.105)block(-52,-17*(j+1),104,19)
   if(p>.42)block(26,-110,16,45)
   if(p>.46){
    const rise=46*smooth((p-.46)/.22)
    c.beginPath();c.moveTo(-62,-66);c.lineTo(0,-66-rise);c.lineTo(62,-66);c.fillStyle='#6896bc';c.fill()
    for(let d of [-1,1])line(0,-69-rise,d*64,-66,'#fbfeff',11)
   }
   if(p>.69){
    c.fillStyle='#3d5d83';c.beginPath();c.roundRect(-12,-38,24,39,[9,9,0,0]);c.fill()
    oval(6,-16,2,2,'#ffd484')
    for(let dx of [-32,32]){
     block(dx-12,-48,24,25)
     c.fillStyle=p>.93?'#ffc664':'#82b2d8';c.fillRect(dx-9,-45,18,19)
     line(dx,-45,dx,-26,'white',2);line(dx-9,-36,dx+9,-36,'white',2)
    }
   }
   if(p>.93){oval(0,-81,7,7,'#ffdc82');block(23,-114,22,8)}
  }else if(i===5){
   // A miniature locomotive with packed snow wheels.
   for(let j=0;j<3;j++)if(p>j*.09)sphere(-42+42*j,-17,17)
   if(p>.26)block(-65,-39,130,16)
   if(p>.35)block(-57,-89,48,53)
   if(p>.46)block(-11,-68,65,33,12)
   if(p>.56)block(-65,-99,64,13)
   if(p>.63){block(22,-97,17,30);block(16,-101,29,10)}
   if(p>.75){
    c.fillStyle='#568db9';c.fillRect(-48,-81,29,26)
    line(-33,-83,-33,-53,'white',3)
    for(let j=0;j<3;j++)oval(-42+j*42,-16,8,8,ink)
    line(-42,-16,42,-16,'#da4055',4);oval(55,-53,7,7,'#ffc556')
   }
   if(p>.9){sphere(30,-112,7);sphere(15,-124,10);sphere(-6,-133,12)}
  }else if(i===6){
   // A seal on a small snowbank.
   oval(0,-12,68*smooth(p*3),13,'#c7e4f8')
   if(p>.14)sphere(1,-34,35*smooth((p-.14)*4))
   if(p>.28)sphere(29,-55,30*smooth((p-.28)*4))
   if(p>.43)for(let j of [-1,1])line(-21,-26,-55,-30+12*j,'#eaf8ff',15)
   if(p>.53){line(-4,-30,-24,-10,'#b4d7ed',14);line(10,-30,29,-11,'#e2f5ff',14)}
   if(p>.67){
    for(let dx of [18,43]){oval(dx,-60,4,5,ink);oval(dx-1,-62,1.3,1.3,'white')}
    oval(32,-48,7,5,ink)
    for(let d of [-1,1])for(let q of [-1,1])line(32+d*7,-44,32+d*30,-44+q*5,'#50678b',1.5)
   }
   if(p>.86){sphere(30,-103,18);line(16,-103,44,-103,'#db4353',6)}
  }else{
   for(let j=0;j<4;j++){
    const count=7-j
    for(let n=0;n<count;n++)if(p>(j*7+n)/30)block((n-count/2)*18,-18*(j+1),19,20,6)
   }
   if(p>.82){block(-24,-40,48,41,14);c.fillStyle='#44719d';c.beginPath();c.roundRect(-15,-32,30,32,[14,14,0,0]);c.fill()}
  }
  c.restore()
 }
 function work(a,s){
  const z=a.left?X:w*.56,y=track(z),dir=a.left?-1:1,stand=z-dir*H*(a.left?.54:.51)
  if(s<a.walk){run(a.x,stand,s,a.walk);return}
  if(!a.started){if(a.left){west=null;mind.protect=false}else sculpture=null;a.started=true}
  const p=clamp((s-a.walk)/8.5),cycle=(s-a.walk)%2.83
  if(!a.done)snowArt(a.i,z,y,p)
  if(p===1&&!a.done){
   if(a.left){west=a.i;broken=-100}else sculpture=a.i
   a.done=true
   say(['','Уши длиннее моих!','Крепость готова. Пароль?','Внутри даже не дует!','Смотри, в окнах свет!','Следующая станция — Новый год!','Вот как держит мячик!'][a.i])
  }
  dog(stand,base,p===1?13:cycle<1.38?9:10,dir,.04*Math.sin(2*s))
  if(p<1){const u=smooth(cycle/2.83);sphere(mix(stand+dir*.19*H,z-dir*.15*H,u),mix(track(stand)-H*.06,y-H*(.07+p*.43),u)-H*.06*jump(u),H*(.04+.04*jump(u)))}
 }
 function delivery(x,y){
  loose={x:cap(x/w,.06,.94),y:y/h,at:nowS()}
  const z=loose.x*w,dir=z<T-.165*H?1:-1
  const stand=cap(z-dir*.22*H,.065*w,.935*w),end=T-.39*H
  const walk=Math.max(.61,travel(px,stand))
  const carry=Math.max(.55,travel(stand,end)*1.25)
  let spots=[[-.12,-.46],[.11,-.54],[-.03,-.7],[.19,-.29],[-.19,-.27],[.02,-.35],[.01,-.55]]
  const target=spots.find(([x,y])=>balls.every(o=>dist(x,y,o.x,o.y)>.124))||pick(spots)
  command('deliver',walk+carry+5.25,{stand,end,walk,carry,target,side:dir})
 }
 function deliveryFrame(a,s){
  const {stand,end,walk,carry,target,side}=a
  const v=s-walk-1.6,u=smooth((v-carry)/1.85)
  if(s<walk)run(a.x,stand,s,walk)
  else if(v<0)dog(stand,base,8,side)
  else if(v<carry&&Math.abs(stand-end)<H*.29)dog(mix(stand,end,smooth(v/carry)),base,24,1)
  else if(v<carry)run(stand,end,v,carry)
  else dog(end,base-H*.07*jump(u),u<1?6:13,1)
  if(s<walk)return
  const q=smooth((s-walk)/1.6)
  if(!a.picked){a.picked=true;a.floor=loose.x*w;loose=null}
  if(u<1){
   let direction=v<0?side:face
   const z=mix(a.floor,px+direction*.238*H,q)
   carried={x:mix(z,T+target[0]*H,u),y:mix(mix(track(a.floor)-H*.08,py-H*.23,q),Y+target[1]*H,u)}
   prop(3,carried.x,carried.y,.152*H,.045*Math.sin(clock*4))
  }else if(!a.done){a.done=true;balls.push({x:target[0],y:target[1]});if(balls.length>10)balls.shift()}
 }
 function present(){
  if(!prizes.length){
   prizes=[0,1,2,3].sort(()=>Math.random()-.5)
   if(prizes[0]===lastGift)prizes.push(prizes.shift())
  }
  lastGift=prizes.shift()
  const walk=travel(px,T-.115*H)
  command('gift',walk+7.5,{prize:lastGift,walk})
  gift=nowS()+walk+.8;say('Интересно, что внутри?',walk+1.25)
 }
 function showPrize(a,s){
  const z=T-.115*H,[gx,gy]=giftPos(),q=s-a.walk-.8,i=a.prize
  if(s<a.walk){run(a.x,z,s,a.walk);return}
  if(q>1&&!a.told){a.told=true;say(['Пахнет ванилью!','Ого, как высоко прыгает!','Теперь я сам подарок!','Бабочка? Зимой?!'][i],4)}
  const u=smooth((q-.65)/2.1)
  if(q<.63)return dog(z,base,4,1)
  if(i===1){
   const f=clamp((q-.7)/1.65),to=Math.max(.31*w,z-H*1.55),bx=mix(gx,to,f)
   if(q<1.45)dog(z,base,24)
   else if(q<1.45+travel(z,to+.25*H))run(z,to+.25*H,q-1.45,travel(z,to+.25*H))
   else dog(to+.25*H,base,5,-1)
   const by=mix(gy,track(bx)-.08*H,f)-H*.52*(1-f)*Math.abs(Math.sin(f*Math.PI*3))
   sphere(bx,by,.08*H);oval(bx,by,H*.065,H*.065,'#e44950');oval(bx-H*.021,by-H*.024,H*.019,H*.019,'#fff')
   return
  }
  dog(z,base,i===3?24:4,1)
  const x=mix(gx,z+.177*H,u),y=mix(gy,py-.344*H,u)-.29*H*jump(u)
  if(i===0){oval(x,y,H*.084,H*.084,'#8e4d22');oval(x,y,H*.077,H*.077,'#e2a35a');for(let j of [-1,0,1])oval(x+j*.039*H,y+Math.cos(j*3)*.03*H,.012*H,.012*H,'#783c22')}
  if(i===2){
   const bx=mix(gx,z-.048*H,u),by=mix(gy,py-(parts.hat?.worn ? .59 : .54)*H,u)-.25*H*jump(u)
   for(let d of [-1,1]){
    line(bx,by,bx+d*.053*H,by+.085*H,'#aa163d',.034*H)
    oval(bx+d*H*.056,by,H*.066,H*.052,'#c92648')
    oval(bx+d*H*.079,by-.022*H,H*.024,H*.009,'#ff8390')
   }
   oval(bx,by,H*.036,H*.036,'#ff5563')
  }
  if(i===3){let bx=gx-H*.39*smooth(q/2)+H*.22*Math.sin(q*2),by=gy-H*(.66*smooth(q/2)+.066*Math.sin(q*4))
   for(let d of [-1,1])oval(bx+d*H*.044,by,H*(.036+.025*Math.cos(q*9)),H*.066,'#ffbd50')
   line(bx,by-H*.04,bx,by+H*.039,'#433556',H*.017)}
 }
 const hint=document.getElementById('petTip')
 const pools={
   yes:['Точно! Дай лапу!','Есть! Лови пятёрку!','Вот это ход!','Я аж подпрыгнул!','Беру тебя в команду!','В самую точку!'],
   no:['Разберём по шагам?','Я рядом. Попробуем ещё!','Давай сверим с решением.','Ошибки тоже учат.','Один промах — не беда!'],
   support:['Я за тебя болею!','Не спеши. Шаг за шагом.','Верю в тебя!','Я пока посторожу ответ.','Какой первый шаг?','Проверим знаки?','Ты справишься!'],
   pet:['Ещё за ушком!','Мур… то есть гав!','Аж лапы подкашиваются!','Люблю, когда так!','Дай лапу!'],
   cold:['Ух! Прямо в нос!','Моя очередь!','Апчхи!','Попадание!','За что-о-о?!'],
   follow:['Сейчас поймаю!','А ну стой!','Это мне?','Вижу, вижу!'],
   tree:['Снег за шиворот!','Лови игрушки!','Ой, метель!','Только не звезда!']
 }
 const tips={2:'Проверь порядок координат.',4:'Какие исходы подходят?',5:'События независимы?',6:'Все корни подходят?',7:'Проверь знаки и скобки.',8:'Что означает производная?',9:'Единицы измерения совпали?',10:'Что обозначим за x?',11:'Какие точки нам известны?',12:'Ищем точку или значение?'}
 function say(value,seconds=4){
  const pool=Array.isArray(value)?value:[value]
  talk=pick(pool.filter(v=>v!==lastWords))||pool[0];lastWords=talk;until=nowS()+seconds
 }
 function bubble(t){
  if(t>until||!talk)return
  const font=cap(H*.081,12,17)
  c.save();c.font='bold '+font+'px Arial';const width=Math.min(c.measureText(talk).width+25,w-12)
  const x=cap(px-width*.5,6,w-width-6),y=Math.max(2,py-H*.62-font*2)
  c.fillStyle='#fffcf4';c.shadowColor='#1729543b';c.shadowBlur=9;c.shadowOffsetY=3
  c.beginPath();c.roundRect(x,y,width,font+16,13);c.fill()
  c.shadowBlur=0;c.shadowOffsetY=0;c.beginPath();c.moveTo(px-7,y+font+14);c.lineTo(px,y+font+22);c.lineTo(px+7,y+font+14);c.fill()
  c.fillStyle='#233853';c.textAlign='center';c.fillText(talk,x+width/2,y+font+6,width-14);c.restore()
 }
 function command(name,duration,extra={}){
  if(act&&['crash','angry','sad','hat','search','protest'].includes(act.name))until=0
  restUntil=0;velocity=0
  act={name,at:nowS(),duration,x:px||w*.5,dir:face,...extra}
 }
 function pause(){
  restPose=act?.name==='sad'?20:act?.name==='angry'?27:act?.name==='flop'?15:act?.name==='pat'?28:16
  act=null;carried=null;from=px/w
  restUntil=clock+4.4+Math.random()*3.8
 }
 function stopAct(){
  const after=act?.then
  pause()
  if(after&&broken>=0)intent(after)
 }
 function encourage(n){
  mind.task=true;topic=n;idleAt=nowS()+10+Math.random()*14
 }
 function result(correct){
  idleAt=Infinity
  mind.task=false;mind.misses=correct?0:mind.misses+1
  if(correct)mind.upset*=.65
  streak=correct?streak+1:0
  pendingResult=null
  if(quiet())return
  if(['crash','sad','angry','hat','protest','search'].includes(act?.name)){
   pendingResult={correct,at:nowS()};return
  }
  feedback(correct)
 }
 let pendingResult=null
 function feedback(correct){
  excited=correct;react=performance.now()
  const words=!correct&&mind.misses>1?['Давай найдём первый сложный шаг.','Вместе разберёмся. Я с тобой.']:streak>1&&Math.random()<.54?streak+' подряд! Вот это серия!':correct?pools.yes:pools.no
  say(words,4.2)
  if(!hold&&!['gift','deliver','sculpt','ride','crash','hat','protest'].includes(act?.name)&&!(scene===0&&!act&&!restUntil))command('praise',5.2,{pose:correct?pick([13,23,28]):16})
 }
 const lift=x=>hill*H*jump((x/w-hillX+.24)/.48)
 const track=x=>base-lift(x)
 function slope(){
  if(!hill)return
  c.save();c.beginPath();for(let i=0;i<=60;i++){let x=(hillX-.24+.48*i/60)*w;c.lineTo(x,track(x))}
  c.lineTo((hillX+.24)*w,h);c.lineTo((hillX-.24)*w,h);c.closePath()
  let g=c.createLinearGradient(0,base-H*hill,0,base+5);g.addColorStop(0,'#fff');g.addColorStop(.64,'#c1e3ff');g.addColorStop(1,'#e1eef9')
  c.fillStyle=g;c.fill();c.strokeStyle='#fffd';c.lineWidth=3;c.stroke()
  let x=hillX*w,y=track(x);line(x,y,x,y-H*.14,'#5c4970',2);c.fillStyle='#e14353';c.beginPath();c.moveTo(x,y-H*.15);c.lineTo(x+H*.11,y-H*.125);c.lineTo(x,y-H*.08);c.fill();c.restore()
 }
 function sledArt(x,y,dir,angle){
  let R=H*.88
  c.save();c.translate(x,y);c.rotate(angle);c.scale(dir,1)
  line(-R*.29,-R*.022,R*.25,-R*.022,'#ba1632',R*.034);line(R*.25,-R*.022,R*.32,-R*.08,'#ba1632',R*.034)
  line(-R*.26,-R*.101,R*.24,-R*.101,'#723622',R*.06)
  line(-R*.28,-R*.123,R*.26,-R*.123,'#efa34b',R*.032)
  for(let d of [-1,1])line(d*R*.18,-R*.025,d*R*.18,-R*.088,'#b52e38',R*.027)
  c.restore()
 }
 // Pull along the snow surface. Only horizontal separation takes up slack.
 let towSpeed=0
 function grip(){
  const z=sled*w
  return cap(z+runner*Math.min(.61*H,.163*w),9,w-9)
 }
 function tug(a){
  const z=sled*w,delta=cursor.x-z
  if(Math.abs(delta)>H*.28)runner=Math.sign(delta)
  const slack=Math.min(.61*H,.163*w)
  const stretch=Math.max(0,Math.abs(delta)-slack)
  const force=stretch*Math.sign(delta)*57
  const drag=stretch?10.6:6.9
  towSpeed=cap((towSpeed+force*dt)/(1+drag*dt),-w*.56,w*.56)
  if(Math.abs(towSpeed)<1)towSpeed=0
  sled=cap(sled+towSpeed*dt/w,.076,.924)
 }
 function rope(held){
  const z=sled*w,anchor=z+runner*H*.26
  const end=held?cap(cursor.x,Math.max(6,z-H*.72),Math.min(w-6,z+H*.72)):grip()
  const slack=clamp(1-Math.abs(end-anchor)/(.32*H))
  const y=track(z)-.062*H
  c.save();c.lineWidth=Math.max(2,H*.013);c.lineCap='round';c.strokeStyle='#804530';c.beginPath()
  for(let i=0;i<=18;i++){
   const u=i/18,x=mix(anchor,end,u)
   const level=mix(y,track(end)-H*.041,u)
   c.lineTo(x,Math.min(track(x)-.008*H,level+H*.045*slack*jump(u)))
  }
  c.stroke()
  c.beginPath();c.ellipse(end,track(end)-H*.041,.052*H,.031*H,0,0,tau)
  c.strokeStyle=held?'#cb323d':'#93382b';c.lineWidth=Math.max(3,.021*H);c.stroke();c.restore()
 }
 function shovel(){
  const x=w*.405,y=base+H*.055
  c.save();c.translate(x,y);c.rotate(.32);line(0,0,0,-H*.255,'#a4672e',H*.024)
  c.strokeStyle='#b42237';c.lineWidth=H*.023;c.beginPath();c.roundRect(-H*.048,-H*.308,H*.096,H*.064,5);c.stroke()
  c.fillStyle='#e33e4b';c.beginPath();c.roundRect(-H*.071,-H*.092,H*.142,H*.117,[4,4,10,10]);c.fill()
  line(-H*.043,-H*.06,-H*.043,-H*.003,'#ffb5a3',H*.012);c.restore()
 }
 const giftPos=()=>[T+.225*H,Y-.104*H]
 const orbPos=()=>{const z=T-.45*H;return [z,track(z)-.08*H]}
 function man(t,busy){
  if(west){snowArt(west,X,base,1);return}
  if(act?.left&&act.started)return
  let d=clock-broken
  if(broken>=0){
   for(let i=0;i<8;i++){
    let u=clamp(d*1.6),a=(i-4)*H*.081
    sphere(X+a*u,base-H*(.035+(1-u)*.62+jump(u)*.18),H*(.055+.019*(i%3)))
   }

   if(parts.hat||act?.name==='hat'&&(t-act.at)*.68>2.1)return
   c.save();c.translate(X-.22*H,base-.097*H);c.rotate(-.53)
   c.fillStyle='#1b2549';c.fillRect(-H*.1,-H*.11,H*.2,H*.11);oval(0,0,H*.16,H*.023,c.fillStyle);c.restore()
  }else snowman(t,busy)
 }
 function props(t){
  const [gx,gy]=giftPos(),[ox,oy]=orbPos()
  if(act?.name==='gift'&&t>=gift){
   c.fillStyle='#c12b3b';c.fillRect(gx-H*.115,gy,H*.23,H*.104)
   line(gx,gy,gx,gy+.1*H,'#ffda78',.045*H)
   const z=smooth((t-gift)/1.12)
   c.save();c.translate(gx+z*.149*H,gy-H*(.017+.22*z+.15*jump(z)));c.rotate(z*.68)
   line(-H*.12,0,H*.12,0,'#ef4256',H*.06);c.restore()
  }else prop(4,gx,gy,H*.25,.06)
  if(loose){const x=loose.x*w;prop(3,x,mix(loose.y*h,track(x)-.08*H,smooth((t-loose.at)/.58)),H*.156)}
  else if(act?.name!=='deliver'&&hold?.mode!=='toy'&&balls.length<7)prop(3,ox,oy,H*.166,.07*Math.sin(t*3))
  for(let o of balls)prop(3,T+o.x*H,Y+o.y*H,H*.147,.12*Math.sin(t*4+o.y*13))
  if(t-shook<1.6)for(let i=0;i<3;i++)spray(T,Y-H*(.33+i*.25),(t-shook-i*.12)/1.15)
  shovel()
  const x=sled*w,y=track(x)
  if(!['ride','pull','coast'].includes(act?.name)&&(act||scene!==5||restUntil)){sledArt(x,y,runner,0);rope(false)}
 }
 function hit(x,y){
  const near=(a,b,r)=>dist(x,y,a,b)<Math.max(14,r*H)
  for(let k of ['hat','nose']){
   const visible=parts[k]||!west&&!act?.left&&broken<0&&(act||restUntil||scene!==0||(clock-start/1000-1.25)*.62>10)
   if(visible&&near(...partPoint(k),k==='hat'?.15:.102))return k
  }
  if(loose&&near(loose.x*w,track(loose.x*w)-.08*H,.1))return 'loose'
  if(west&&Math.abs(x-X)<H*.33&&y>base-H*.63&&y<base+.02*H)return 'west'
  if(carried&&near(carried.x,carried.y,.12))return 'carry'
  if(!loose&&act?.name!=='deliver'&&balls.length<7&&near(...orbPos(),.08)&&y<track(x)-.046*H)return 'spare'
  if(near(grip(),track(grip())-.041*H,.07)&&Math.abs(y-track(grip())+.041*H)<Math.max(9,H*.064))return 'sled'
  if(near(...giftPos(),.14))return 'gift'
  if(near(...orbPos(),.104)&&Math.abs(x-w*sled)<.1*H&&y>track(x)-.042*H)return 'sled'
  if(!loose&&act?.name!=='deliver'&&balls.length<7&&near(...orbPos(),.104))return 'spare'
  if(near(w*.405+.033*H,base-.08*H,.113))return 'shovel'
  if(Math.abs(x-w*sled)<.29*H&&Math.abs(y-track(w*sled)+.06*H)<Math.max(.09*H,13))return 'sled'
  if(hill&&near(hillX*w,track(hillX*w)-.1*H,.082))return 'hill'
  if(broken>=0&&Math.abs(x-X)<H*.23&&y>base-H*.19&&y<base+.045*H)return 'man'
  if(Math.abs(x-px)<H*.26&&y>py-H*.56&&y<=py+3)return 'dog'
  if(!west&&Math.abs(x-X)<.3*H&&y>=Y-.94*H&&y<base+.045*H)return 'man'
  let j=balls.findIndex(o=>near(T+o.x*H,Y+o.y*H,.077))
  if(j>=0)return 'orn'+j
  if(Math.abs(x-T)<H*.32&&y>Y-H&&y<Y+.09*H)return 'tree'
  if(hill&&near(hillX*w,track(hillX*w),.16))return 'hill'
  return 'snow'
 }
 const help={west:'Нажми, чтобы слепить снеговика на этом месте',hat:'Перетащи шляпу на пса или на снег',nose:'Возьми морковку и верни её на место',loose:'Перетащи шар на ветку',gift:'Нажми на подарок',spare:'Перетащи шар на ёлку',carry:'Забери шар у пса',dog:'Погладь меня!',man:'Нажми, чтобы рассыпать или слепить заново',tree:'Потряси ветки из стороны в сторону',sled:'Тяни петлю в сторону. Отпусти санки на склоне',shovel:'Потяни лопату вверх, чтобы насыпать горку',snow:'Зажми снег, перетащи снежок и отпусти',hill:'Тяни вершину вниз, чтобы убрать горку'}
 function point(e){
  const rect=stage.getBoundingClientRect()
  return {x:cap(e.clientX-rect.left,0,w),y:cap(e.clientY-rect.top,0,h)}
 }
 function coords(e){
  cursor=point(e);let {x,y}=cursor,key=hit(x,y)
  stage.style.cursor=hold?'grabbing':key==='snow'?'crosshair':['man','dog','gift'].includes(key)?'pointer':'grab'
  if(!hold)hint.textContent=help[key]||'Перевесь игрушку или отдай её псу'
  return key
 }
 function down(e){
  if(quiet()||hold||e.button!==0)return
  e.preventDefault();const key=coords(e),t=nowS()
  stage.setPointerCapture(e.pointerId)
  hold={pointer:e.pointerId,source:key,at:t,x:cursor.x,y:cursor.y,travel:0,max:0,dx:0,dy:0}
  const k=hold
  const soothed=key==='dog'&&mind.upset>.22
  remember(key)
  if(key==='west'){
   k.mode='tap';cue(0);say('Слепим снеговика!')
  }else if(key==='hat'||key==='nose'){
   k.mode='part';k.old=parts[key];parts[key]={x:cursor.x/w}
   command('part',99);say(key==='hat'?'Примерим?':'А как же нос?')
  }else if(key==='loose'||key==='carry'||key==='spare'||key.startsWith('orn')){
   if(key==='loose')loose=null
   if(key.startsWith('orn'))balls.splice(+key.slice(3),1)
   remember('toy');carried=null;k.mode='toy';command('follow',99);say(key==='carry'?['Эй, это мой шар!','Я почти донёс!','А ну верни!']:pools.follow)
  }else if(key==='sled'){
   k.mode='sled';towSpeed=0;command('pull',99);say(['Поехали!','Чур, я пассажир!','Быстрее!'])
  }else if(key==='hill'||key==='shovel'){
   k.mode='hill';command('dig',99);say('Давай повыше!')
  }else if(key==='tree'){
   k.mode='tree';command('tree',99);shook=t;say(pools.tree)
  }else if(key==='man'){
   k.mode='tap'
   if(broken>=0){act=null;cue(0);say('Слеплю ещё лучше!')}
   else{broken=t;loss()}
  }else if(key==='dog'){
   k.mode='pet';petCount++;command('pat',5.5);say(soothed?['Мир? Давай лапу.','Ладно, уже не сержусь.','Ну вот, совсем другое дело!']:petCount%4===0?'Ты нашёл любимое ушко!':pools.pet);excited=true;react=performance.now()
  }else if(key==='gift'){
   k.mode='tap';present()
  }else{
   k.mode='snow';command('watch',99);say(['Ой, снег!','Слепим снежок?','Я готов!'],1.55)
  }
 }
 function move(e){
  if(quiet()||hold&&hold.pointer!==e.pointerId)return
  const prev=cursor,t=nowS(),key=coords(e),k=hold
  const dx=cursor.x-prev.x,dy=cursor.y-prev.y
  if(!k){
   // Mere entry into the canvas should not interrupt a scene.
   if(t-moveAt>.32){interest=0;hoverSince=t}
   else if(key==='snow'&&cursor.y>h*.25)interest+=Math.min(28,Math.abs(dx))
   moveAt=t
   if(act?.name==='track'&&Math.abs(dx)>1)act.at=t
   if(restUntil&&!act&&interest>H*1.2&&t-hoverSince>.28&&key==='snow'&&
      (restUntil||scene!==0&&scene!==5&&scene!==8&&scene!==10&&t-start/1000>2.5)){
    command('track',2.2);interest=0
   }
   return
  }
  k.travel+=Math.hypot(dx,dy);k.max=Math.max(k.max,dist(cursor.x,cursor.y,k.x,k.y))
  k.dx=dx;k.dy=dy
  if(k.mode==='tree'&&Math.abs(dx)>2)shook=t
  if(act&&k.mode==='pet'&&k.travel>H*.42){act.at=t;k.travel=0;if(t>until){react=performance.now();say(['Вот тут!','Ещё чуть-чуть!','Обожаю!'])}}
  if(k.mode==='hill'){
   hillX=cap(cursor.x/w,.35,.65)
   hill=cap((base-cursor.y)/H,0,.47)
  }
 }
 function release(e,cancel=false){
  if(!hold||e.pointerId!==hold.pointer)return
  if(!cancel)move(e)
  const k=hold,t=nowS(),{x,y}=cursor
  hold=null
  if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId)
  if(cancel){if(k.mode==='part')parts[k.source]=k.old;if(act?.duration===99)stopAct();return}
  if(k.mode==='part'){putPart(k.source,x,y)}else if(k.mode==='toy'){
   if(Math.abs(x-T)<.435*H&&y>Y-1.08*H){
    const v=cap((Y-y)/H,.17,.81),max=(1-v)*.32
    balls.push({x:cap((x-T)/H,-max,max),y:-v});if(balls.length>10)balls.shift()
    remember('decorate');command('delight',2.45);say(['Какая красота!','Вот сюда идеально!','Ещё один шарик?'])
   }else{delivery(x,y);say(['Теперь я понесу!','Донесу сам!'])}
  }else if(k.mode==='tree'){
   if(balls.length&&k.travel>H*.14)balls.pop()
   shook=t;command('tree',4.5)
  }else if(k.mode==='snow'){
   let direct=dist(x,y,px,py-H*.27)<H*.44
   let dest=direct||k.max<8?px:x
   flight={x:k.max<8?k.x:x,y:k.max<8?k.y:y,target:dest,hit:direct||k.max<8}
   command('throw',5.3,{reaction:pick([26,27,19,7,18])})
  }else if(k.mode==='sled'){
   if(hill>.07&&Math.abs(sled-hillX)<.22&&k.max>5){
    const dir=Math.abs(sled-hillX)<.018?runner:Math.sign(sled-hillX)
    command('coast',2.65,{from:sled,to:hillX+dir*.248,dir,downhill:true,boarded:act.boarded})
    runner=dir
   }else{
    const end=cap(sled+towSpeed*.21/w,.076,.924)
    command('coast',1.9,{from:sled,to:end,boarded:act.boarded})
    if(Math.abs(towSpeed)>w*.14)say(['Ещё круг!','Вот это скорость!','Хочу ещё!'])
   }
   towSpeed=0
  }else if(k.mode==='hill'){
   if(k.max<6)hill=k.source==='hill'?0:.39
   if(hill>.07){say('Сейчас прокачусь!');ride()}
   else{hill=0;command('delight',1.85);say('Снова ровно!')}
  }else if(k.mode==='pet')act.at=t
  hint.textContent='Потяни лопату вверх или возьми санки за петлю'
 }
 function ride(){
  const d=hillX>.5?-1:1
  command('ride',4.65,{from:sled,to:hillX+d*.248,dir:d})
 }
 function interact(t){
  let a=act,s=Math.max(0,t-a.at),x=a.x,d=a.dir,k=a.name
  const side=Math.abs(cursor.x-px)<H*.095?face:Math.sign(cursor.x-px)
  tree(t,.116*Math.sin(23*t)*Math.exp(-2.6*Math.max(0,t-shook)))
  man(t,false)
  const pose=(p,dir=d,angle=0)=>dog(x,base,p,dir,angle)
  if(k==='track'||k==='follow'){
   const gap=cursor.x-px
   const speed=Math.max(2.95*H,w*.67)*(k==='track'?.88:1)
   const want=side*Math.min(speed,Math.max(0,Math.abs(gap)-H*.235)*6)
   velocity+=cap(want-velocity,-speed*dt*5,speed*dt*5)
   const nextX=cap(px+velocity*dt,.08*w,.92*w)
   if(Math.abs(nextX-px)>H*.18*dt){
    dog(nextX,base-H*.032*jump(stride%1),Math.floor(stride*4)%4,Math.sign(velocity))
   }else dog(px,base,cursor.y<base-H*.45?29:5,side,.046*Math.sin(t*4))
   if(k==='follow')prop(3,cursor.x,cursor.y,.19*H,.23*Math.sin(t*6))
  }else if(k==='deliver'){deliveryFrame(a,s)
  }else if(k==='sculpt'){work(a,s)
  }else if(k==='part'){pose(16,side)
  }else if(k==='approve'||k==='model'){pose(13)
  }else if(k==='inspect'){
   const dir=a.z>x?1:-1,z=cap(a.z-dir*.24*H,.07*w,.93*w)
   if(s<travel(x,z))run(x,z,s,travel(x,z))
   else dog(z,base,8,dir)
  }else if(k==='watch'){
   pose(s<1.6?24:5,side,(cursor.y-base)*.12/H)
   sphere(cursor.x,cursor.y,H*(.038+.08*smooth(s)))
  }else if(k==='throw'){
   const f=flight,u=clamp(s/.47),z=f.target,y=track(z)-(f.hit?.32:0)*H
   if(s<.47){pose(7,f.x>x?1:-1);sphere(mix(f.x,z,u),mix(f.y,y,u)-H*.32*jump(u),H*.108)}
   else{
    if(!a.done){a.done=true;if(f.hit)remember('hit');say(f.hit?pools.cold:['Мимо!','Я принесу!'])}
    if(!f.hit&&s<.47+travel(x,z))run(x,z,s-.47,travel(x,z))
    else dog(z,base,f.hit?a.reaction:8,d,0)
    spray(z,y,(s-.47)/.84)
   }
  }else if(k==='dig'){
   dog(hillX*w,base,Math.sin(t*5)>0?9:10,side)
   spray(cursor.x,cursor.y,s%1)
  }else if(['ride','coast','pull'].includes(k)){
   if(k==='pull')tug(a)
   if(k==='coast'){
    const f=clamp(s/(a.downhill?1.55:.64))
    sled=mix(a.from,a.to,a.downhill?smooth(f):1-(1-f)**3)
   }
   if(!a.boarded){
    const target=sled*w
    if(Math.abs(target-px)>H*.08){
     sledArt(target,track(target),runner,0)
     rope(k==='pull')
     dog(target,base,Math.floor(stride*4)%4,Math.sign(target-px))
     return
    }
    a.boarded=true
    if(k==='ride'){a.at=t;s=0}
   }
   let up=k==='ride'&&s<1.5,u=clamp((s-1.5)/1.82),air=0
   if(k==='ride'){
    sled=up?mix(a.from,hillX,smooth(s/1.5)):mix(hillX,a.to,u*u)
    runner=up?Math.sign(hillX-a.from)||1:d
    air=.116*H*jump((s-3.18)/.55)
   }
   let z=sled*w,y=track(z)-air,angle=Math.atan((track(z+2)-track(z-2))/4)
   sledArt(z,y,runner,angle)
   dog(z,y-H*.113,k==='pull'?28:up?4:air?7:s>3.74?22:21,runner,runner*angle)
   if(k!=='ride')rope(k==='pull')
   if(air||k==='pull'&&Math.abs(towSpeed)>30)spray(z-runner*.22*H,y,s%.65)
  }else if(k==='gift'){showPrize(a,s)
  }else if(k==='tree'){
   pose(Math.abs(x-T)<H*.6?26:16,T>x?1:-1)
  }else if(k==='pat')pose(28,d,.05*Math.sin(3*t))
  else if(k==='praise'){
   pose(a.pose,d,.026*Math.sin(t*2))
  }else story(a,s)
 }
 function advice(t){
  if(t<idleAt||hold||act||!restUntil||broken>=0)return
  idleAt=t+21+Math.random()*18
  if(document.getElementById('taskTime')&&Math.random()<.66){
   say(tips[topic]&&Math.random()<.45?tips[topic]:pools.support,3.7)
   command('praise',5,{pose:16})
  }
 }

 function paint(now){
  if(now-prior<30){raf=requestAnimationFrame(paint);return}
  dt=cap((now-prior)/1000,.001,.065);stride+=dt*2.85
  prior=now;clock=now/1000
  if(!art[0].naturalWidth||!art[6].naturalWidth||!art[7].naturalWidth){start=now;raf=requestAnimationFrame(paint);return}

  if(act&&!hold&&clock-act.at>=act.duration)stopAct()
  if(pendingResult&&!hold&&restUntil&&clock>until&&clock>restUntil-3.5){
   const answer=pendingResult;pendingResult=null
   if(clock-answer.at<16)feedback(answer.correct)
  }
  if(restUntil&&clock>=restUntil&&!hold)next()
  const rest=restUntil||!act&&mind.resting||act&&['flop','listen','pat'].includes(act.name)
  mind.energy=clamp(mind.energy+dt*(rest?.038:-.014))
  mind.upset=clamp(mind.upset-dt*.009)
  advice(clock)
  const elapsed=(now-start)/1000-(scene>=16?0:1.25)
  let t=elapsed<0?elapsed:elapsed*(scene===16?1.13:.62)
  if(!restUntil&&!act&&!hold&&t>=(times[scene]??(scene===17?2.7:5.5))){pause()}
  c.clearRect(0,0,w,h)
  carried=null
  slope()
  if(sculpture)snowArt(sculpture,.56*w,track(.56*w),1)
  if(act)interact(clock)
  else if(restUntil){tree(clock,0);man(clock,false);dog(px,base,restPose,face,.018*Math.sin(clock*1.7))}
  else play(t,scene)
  props(clock)
  for(const name of ['hat','nose'])if(parts[name])accessory(name,...partPoint(name),parts[name].worn?.09:hold?.source===name?0:-.16)
  bubble(clock)
  let a=(now-react)/1000
  const grieving=broken>=0&&(['crash','sad','angry'].includes(act?.name)||restUntil&&[20,27].includes(restPose))
  document.getElementById('sky').style.opacity=grieving?'0':'1'
  if(!grieving&&react&&a<2.8){
   if(excited){for(let i=0;i<5;i++){let p=clamp((a-i*.24)/1.8);if(p>0&&p<1)text(px+Math.sin(i*15+p*2)*H*.22,base-H*(.48+p*.38),'♥',.065+.035*jump(p),'#e64954')}}
   else text(px,base-H*(.68+.03*Math.sin(clock*4)),'?',.15)
  }
  if(!grieving)for(let [x,y,v,a] of flakes)oval(x*w+12*Math.sin(a+clock),((y+clock*.19*(v+.45))%1)*h,1+v*1.7,1+v*1.7,'#ffffffcd')
  raf=requestAnimationFrame(paint)
 }
 function refresh(){
  cancelAnimationFrame(raf);size()
  if(quiet()){document.getElementById('sky').style.opacity='1';hold=act=null;c.clearRect(0,0,w,h);play(5.5,2)}
  else raf=requestAnimationFrame(paint)
 }
 function background(v){
  document.body.dataset.back=v;localStorage.setItem('poliTheme',v)
  document.getElementById('bgChoice').value=v
 }
 background(localStorage.getItem('poliTheme')||'forest')
 stage.addEventListener('pointerdown',down)
 stage.addEventListener('pointermove',move)
 stage.addEventListener('pointerleave',()=>{interest=0;moveAt=-10;if(act?.name==='track'&&!hold)pause()})
 stage.addEventListener('pointerup',e=>release(e))
 for(let event of ['pointercancel','lostpointercapture'])stage.addEventListener(event,e=>release(e,true))
 window.addEventListener('resize',refresh);art.forEach(i=>i.onload=refresh)
 refresh();next();return {sculpt,encourage,refresh,next,first,snowball,emote,background,cue}
})()
;(()=>{
const b=document.getElementById('sky')
for(let i=0;i<80;i++){const f=document.createElement('i');f.style.cssText='left:'+Math.random()*100+'%;width:'+(1+Math.random()*4)+'px;animation-duration:'+(7+Math.random()*12)+'s;animation-delay:-'+Math.random()*19+'s';b.append(f)}
})()
