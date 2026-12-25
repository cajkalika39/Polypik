const icons=[
'M13 2 4 14h7l-1 8 10-13h-8z',
'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M7 10l2 2 4-4',
'M12 2a10 10 0 1 0 .01 0 M12 6v6l4 2',
'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l3 2',
'M3 21v-2a6 6 0 0 1 12 0v2 M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M17 4q6 3 0 7 M18 14q4 1 3 7',
'M7 3h10v5a5 5 0 0 1-10 0z M7 5H3q0 6 5 6 M17 5h4q0 6-5 6 M12 14v6 M7 21h10',
'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M9 9a3 3 0 1 1 4 3l-1 1v1 M12 17v.1',
'M12 2v20 M3.34 7l17.32 10 M3.34 17 20.66 7 M9 4l3 3 3-3 M9 20l3-3 3 3 M4 10l4-1-1-4 M17 19l-1-4 4-1 M4 14l4 1-1 4 M17 5l-1 4 4 1',
'M6 4v16l14-8z',
'M3 6h18v14H3z M7 3v6 M17 3v6 M3 11h18']
const ic=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(i===9?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[i]+'"/></svg>'
const rounds=[
['Снежный блиц',15,'Дайте числовой ответ за 90 секунд.','Решайте одновременно на бумаге. По сигналу поднимите ответы. Ведущий отмечает всех, кто успел решить верно. Каждая задача стоит 10 ПК.', '#05724d','#dcf7e9'],
['Биржа задач',25,'Выбирайте тему и стоимость задачи.','Команды по очереди выбирают карточку за 15 или 25. Все решают параллельно. Если команда, выбравшая карточку, ошиблась, право ответа переходит соперникам. Бюджет задачи делят участники всех команд, решивших её верно.', '#8b5a06','#fff2ce'],
['Поймай ошибку',15,'Проверьте ответ игрока и обоснуйте свой выбор.','Покажите большой палец вверх или вниз. Если ответ игрока неверен, назовите правильный. За вердикт с обоснованием разыгрываются 10 ПК.', '#b5372d','#ffecdf'],
['Шоу в полночь',25,'Рассчитайте время старта новогоднего шоу.','Распределите карточки света и звука между командами. За каждую задачу разыгрываются 20 ПК. Затем вместе рассчитайте время начала подготовки.', '#006942','#dcf6e5']]
const key='polimonEge26Winter',empty=()=>({names:[],teams:[],log:{},clocks:{}})
let s=JSON.parse(localStorage.getItem(key)||'null')||empty(),r=0,q=0,mode=0,back=0
const previous=JSON.parse(localStorage.getItem('polypeak27')||'null')
const priorClass=JSON.parse(localStorage.getItem('polypeak27class600')||'null')||previous
if(!localStorage.getItem(key)&&priorClass?.names?.length){s.names=priorClass.names.slice();s.teams=priorClass.teams.slice()}
if(!localStorage.getItem(key)){
 const saved=JSON.parse(localStorage.getItem('polimonOriginalTasks27')||'null')
 if(saved){
  s=saved
  for(const k of [3, 4, 5, 8, 19, 25, 26, 29, 35, 43, 45, 46, 50, 52, 55, 57, 61, 63, 67, 68, 69, 77, 80, 84, 86, 88, 89, 92, 94, 95, 96, 97, 98, 99, 105, 107, 108, 112, 114, 115, 118, 119]){delete s.log[k];if(s.timers)delete s.timers[k]}
  for(let i=0;i<3;i++)delete s['show'+i]
  s.clocks={}
  localStorage.setItem(key,JSON.stringify(s))
 }
}
function oldCSV(){
 const a=document.createElement('a')
 const data=[['Участник','Прежний итог ПК'],...previous.names.map((name,j)=>[name,Object.entries(previous.log).reduce((n,[k,v])=>n+(v.includes(j)?[10,k%2?40:20,15,25][Math.floor(k%40/10)]:0),0)])]
 a.href=URL.createObjectURL(new Blob(['\ufeff'+data.map(row=>row.map(x=>'"'+String(x).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
 a.download='previous.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
const bank=()=>s.bank||0, id=k=>bank()*40+k, current=()=>banks[bank()]
function variants(inRound=false){
 return '<div class="wrap variants"><b>Вариант</b>'+banks.map((_,b)=>btn(String(b+1),'changeBank('+b+','+inRound+')',b===bank()?'primary':'')).join('')+'<span class="muted small">Разыграно '+spent(bank())+' из 600 ПК · на весь класс</span>'+btn(ic(8)+'Эффекты','winterFX.menu()','fxbtn')+'</div>'
}
function changeBank(b,inside){s.bank=b;save();inside?board(r):home()}
let active=null
function limit(i){return [90,price(id(i))===25?180:120,90,150][Math.floor(i/10)]}
function fmt(t){return [Math.floor(t/60),t%60].map(v=>String(v).padStart(2,'0')).join(':')}
function remaining(c){return c.end?Math.max(0,Math.ceil((c.end-Date.now())/1000)):c.left}
function leave(){
 if(active===null)return
 const c=s.timers[active]
 if(c.end){c.left=remaining(c);c.end=0;c.auto=true}
 active=null;save()
}
function runTimer(){
 s.timers??={}
 active=id(q)
 const c=s.timers[active]??={left:limit(q),auto:true}
 if(c.auto&&c.left)c.end=Date.now()+1000*c.left
 c.auto=false;save();paint()
}
function adjust(action){
 if(active===null)return
 const c=s.timers[active],t=remaining(c)
 if(action===0){c.end=c.end||!t?0:Date.now()+1000*t;c.left=t}
 else {c.left=action===1?limit(q):t+30;c.end=c.end||!t||action===1?Date.now()+1000*c.left:0}
 save();paint()
}
function paint(){
 if(active===null)return
 const c=s.timers[active],t=remaining(c),el=document.getElementById('taskTime')
 if(!el)return
 el.classList.toggle('urgent',t<=15)
 el.querySelector('b').textContent=t?'Задача · '+fmt(t):'Время вышло'
 el.querySelector('button').textContent=!t?'Ещё попытка':c.end?'Пауза':'Продолжить'
 el.querySelector('button').hidden=!t
 el.querySelector('button').style.display=t?'flex':'none'
 el.querySelector('progress').value=Math.min(1,t/limit(q))
}
function timerUI(){return '<div class="timer" id="taskTime"><div class="row"><b></b><div class="wrap">'+btn('Пауза','adjust(0)')+btn('+30 с','adjust(2)')+btn('Сброс','adjust(1)')+'</div></div><progress max="1" value="1"></progress></div>'}
window.addEventListener('pagehide',leave)
window.addEventListener('pageshow',()=>{if(document.getElementById('taskTime')&&active===null)runTimer()})

const save=()=>localStorage.setItem(key,JSON.stringify(s)),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(t,f,c='')=>`<button class="${c}" onclick="${f}">${t}</button>`,tag=(i,t)=>'<span class="tag">'+ic(i)+t+'</span>',team=i=>i%2===1,done=i=>Object.keys(s.log).filter(k=>Math.floor(k/10)==i+4*bank()).length,price=i=>[10,(i===11?15:i===12?25:i%2?25:15),10,20][Math.floor(i%40/10)]
// Integer hundredths, rotating remainder by task. No cumulative rounding errors.
function share(k,j){
 const winners=s.log[k]||[],n=winners.length,i=winners.indexOf(j)
 if(i<0)return 0
 const cents=price(k)*100
 return Math.floor(cents/n)+Number((i+n-k%n)%n<cents%n)
}
const pc=n=>String(n/100).replace('.',',')
const total=(j,round=null,b=null)=>Object.keys(s.log).reduce((a,k)=>a+((round==null||Math.floor(k%40/10)===round)&&(b==null||Math.floor(k/40)===b)?share(+k,j):0),0)
const sum=(j,i)=>pc(total(j,i))
const spent=b=>Object.keys(s.log).reduce((n,k)=>n+(Math.floor(k/40)===b&&s.log[k].length?price(+k):0),0)
function splitNotice(){
 const a=s.log[id(q)]
 if(a.length===1)return 'Верный ответ!'
 const values=a.map(j=>share(id(q),j)),lo=Math.min(...values),hi=Math.max(...values)
 return 'На каждого '+pc(lo)+(hi===lo?'':'–'+pc(hi))+' ПК'
}
function view(h,m=0){winterFX.clear();leave();mode=m;nav.innerHTML='<div class="brand"><img alt="" src="assets/effects/08.webp">Полимон</div>'+['Турнир','Участники','Итоги','Правила'].map((a,i)=>btn(ic([1,5,6,7][i])+a,['home()','players()','scores()','rules()'][i],m===i?'on':'')).join('');app.innerHTML=h;window.scrollTo(0,0);tick();snow()}
function pop(t,h){dlg.innerHTML='<div class="row"><h3>'+t+'</h3>'+btn('Закрыть','dlg.close()','small')+'</div>'+h;dlg.showModal()}
function rules(){pop('План на 90 минут','<p>5 мин · Откройте «Участники». Для самостоятельной игры добавьте одно имя. Для класса используйте общий экран, внесите имена и распределите команды. Можно играть по псевдонимам.</p>'+rounds.map(([n,t,_,d])=>'<p><b>'+t+' мин · '+n+'</b><br>'+d+'</p>').join('')+'<p>Во время игры нажмите на снег, чтобы бросить снежок, или на пса, чтобы его погладить. Под карточками можно сменить сцену и фон.</p><p>5 мин · В «Итогах» сохраните CSV. На вариант выделено 600 ПК на весь класс. Цену задачи делят все верно ответившие ученики. Считаем до сотых, остаток распределяем по очереди. Неразыгранные ПК остаются в фонде. Ошибки не снимают поликоины.</p><p>Задания из тренировочных вариантов «Школково» для подготовки к ЕГЭ 2026 года. В каждой карточке есть ссылка на исходный вариант. В третьем раунде проверьте ответ игрока. В финале после разбора открывается длительность этапа шоу. <a target="_blank" rel="noopener" href="https://fipi.ru/ege/otkrytyy-bank-zadaniy-ege/otkrytyye-varianty-kim-ege">Открытые варианты ФИПИ</a>.</p><p>На 90 минут выберите один из трёх вариантов по 40 задач. Вариант можно сменить в раунде. Счёт общий, а расписание шоу в каждом варианте своё.</p><p>Таймер раунда включается вручную. Таймер задачи стартует сразу и останавливается при выходе из карточки. На блиц и проверку решений даётся 90 секунд, на биржу 120 или 180, на финал 150. После сигнала можно ответить или добавить время. В одиночной игре решайте все раунды самостоятельно. Данные остаются в этом браузере. Вкладки и устройства не синхронизируются.</p>')}
function home(){let next=rounds.findIndex((a,i)=>done(i)<10),n=rounds.reduce((a,_,i)=>a+done(i),0)
view(`<section class="hero"><div><div class="eyebrow">${ic(8)} Полимон · Задания «Школково» · 2027</div><h1>Зимний турнир</h1><div class="wrap">${tag(10,'ЕГЭ · Профиль')+tag(4,'90 минут')+tag(1,'120 задач')}</div>${btn(ic(9)+(n===40&&!won()?'Запустить шоу':n===40?'Смотреть итоги':n?'Продолжить игру':'Начать игру'),next<0?(won()?'scores()':'start(3)'):'start('+next+')')}</div></section>${variants()}<div class="row section"><h2>Раунды турнира</h2><span class="muted">${n} из 40 задач</span></div><div class="grid">${rounds.map(([name,time,d,_,ink,tint],i)=>`<button class="card" style="--ink:${ink};--tint:${tint}" onclick="start(${i})"><div class="row"><div class="badge"><img src="${['assets/effects/04.webp','assets/backgrounds/02.webp','assets/effects/06.webp','assets/effects/05.webp'][i]}" alt=""></div><span class="type">${team(i)?'Командный':'Личный'}</span></div><h3>${name}</h3><p>${d}</p><div class="tileSnow"><div style="width:${10*done(i)}%"></div></div><div class="row">${tag(4,time+' мин')}<span>${done(i)?done(i)+' / 10':'10 задач'}</span></div></button>`).join('')}</div><div class="row section muted small"><span>Профильная математика · № 2, 4–12</span><span>Фонд класса · 600 ПК на вариант</span></div>`)}
function start(i){r=i;if(s.names.length)return board(i);pop('Как играем?','<p>Один игрок вводит ответы сам. Для класса ведущий ведёт счёт на общем экране.</p><input id="nick" placeholder="Имя или псевдоним" maxlength="32"><div class="wrap">'+btn('Играть одному','solo()','primary')+btn('Играть классом','dlg.close();players(true)')+'</div>')}
function solo(){s.names=[nick.value.trim()||'Игрок'];s.teams=[1];save();dlg.close();board(r)}
function players(from=false){view(`<div class="row"><h2>Участники · ${s.names.length}</h2>${btn('К раунду','start(r)','primary')}</div><div class="panel"><p>Добавьте имена через запятую. Укажите номер команды для каждого игрока. Состав можно менять между раундами. Начисленные поликоины сохранятся за учениками.</p><form class="wrap" onsubmit="add();return false"><input id="names" placeholder="Ира, Антон, Саша" required><button class="primary">Добавить</button></form><p id="warn"></p>${s.names.map((n,j)=>`<div class="row"><b class="break">${esc(n)}</b><div class="wrap"><select aria-label="Команда" onchange="s.teams[${j}]=+this.value;save()">${Array.from({length:Math.max(s.names.length,...s.teams)},(_,k)=>'<option value="'+(k+1)+'" '+(s.teams[j]==k+1?'selected':'')+'>Команда '+(k+1)+'</option>').join('')}</select>${btn('Изменить','renamePlayer('+j+')','small')+(!Object.keys(s.log).length?btn('×','removePlayer('+j+')'):'')}</div></div>`).join('')}</div><p>Один участник включает автоматическую проверку. При двух и более участниках ответы сверяет ведущий. Удалять игроков можно до первого начисления или разбора.</p>`,1)}
function add(){let a=names.value.split(',').map(x=>x.trim()).filter(Boolean);if(!a.length||a.some(x=>x.length>32)||new Set([...s.names,...a]).size!==s.names.length+a.length){warn.textContent='Нужны разные имена длиной до 32 символов.';return}a.forEach(n=>{s.teams.push(s.names.length%2+1);s.names.push(n)});save();players()}
function renamePlayer(j){let n=prompt('Имя игрока',s.names[j])?.trim();if(n&&n.length<=32&&!s.names.includes(n)){s.names[j]=n;save();players()}}
function removePlayer(j){s.names.splice(j,1);s.teams.splice(j,1);save();players()}
function time(){let c=s.clocks[r];return !c?rounds[r][1]*60:c.end?Math.max(0,Math.ceil((c.end-Date.now())/1000)):c.left}
function tick(){paint();let el=document.getElementById('clock');if(!el)return;let t=time();el.textContent='Раунд · '+(t?s.clocks[r]?.end?'Пауза · ':'Старт · ':'Время вышло · ')+[Math.floor(t/60),t%60].map(x=>String(x).padStart(2,'0')).join(':')}
function toggle(){let t=time();s.clocks[r]=!t?null:s.clocks[r]?.end?{left:t}:{end:Date.now()+1000*t};save();tick()}
setInterval(tick,500)
function bar(){return '<div class="row">'+btn('Все раунды','home()')+'<div class="wrap"><span class="coin">'+(s.names.length===1?sum(0)+' ПК':s.names.length+' чел.')+'</span><button class="clock" id="clock" onclick="toggle()"></button></div></div>'}
const stages=['Подвесить гирлянды','Подключить питание','Настроить прожекторы','Записать сцены','Проверить свет','Расставить колонки','Подключить пульт','Настроить микрофоны','Свести музыку','Проверить звук']
function plan(){
 const m=[[5,5,7,3,4,4,5,2,6,4],[4,2,6,3,5,5,6,4,3,5],[6,4,4,5,7,5,7,3,6,4]][bank()],light=m.slice(0,5).reduce((a,b)=>a+b),sound=m.slice(5).reduce((a,b)=>a+b),test=[3,5,4][bank()]
 return {m,light,sound,test,total:Math.max(light,sound)+test}
}
function won(){return !!s['show'+bank()]}
function code(){
 const {m,light,sound,test,total}=plan()
 const strip=i=>'<div class="track"><b>'+(i?'Звук':'Свет')+'</b>'+m.slice(i,i+5).map((v,j)=>'<span class="'+(s.log[id(30+i+j)]?'lit':'')+'">'+(s.log[id(30+i+j)]?v:'?')+'</span>').join('')+'<small>мин</small></div>'
 return '<section class="panel stage"><div class="row"><h3>До первого удара курантов</h3><span class="type">Финал · '+done(3)+'/10</span></div><p>Свет и звук готовят одновременно. В каждой группе пять этапов идут строго по очереди. Когда обе группы закончат, понадобится ещё <b>'+test+' мин</b> на совместную репетицию. Шоу должно начаться ровно в 00:00.</p>'+strip(0)+strip(5)+(won()?'<div class="victory"><img src="assets/effects/08.webp" alt=""><div><h3>00:00 · С Новым годом!</h3>Свет займёт '+light+' мин, звук — '+sound+' мин. С учётом репетиции нужно '+total+' мин. Начинаем в 23:'+(60-total)+'.</div></div>':done(3)<10?'<p>Открывайте карточки ниже. После разбора каждой задачи на табло появится длительность этапа в минутах. Поликоины получают только те, кто решил верно.</p>':'<form onsubmit="unlock();return false"><b>Во сколько нужно начать подготовку обеим группам, чтобы закончить точно к полуночи?</b><div class="wrap"><input id="pin" aria-label="Время начала" placeholder="ЧЧ:ММ" maxlength="5" required><button class="primary">Запустить шоу</button></div><p id="msg" role="status"></p></form>')+'</section>'
}
function unlock(){
 const t=pin.value.trim().match(/^([01]\d|2[0-3]):?([0-5]\d)$/)
 if(!t){msg.textContent='Укажите часы и минуты в формате ЧЧ:ММ.';return}
 const delta=1440-60*Number(t[1])-Number(t[2])-plan().total
 if(delta){msg.textContent=(delta>0?'Начали слишком рано. ':'К полуночи не успеваем. ')+'Сложите минуты в каждой строке отдельно. Репетиция начнётся, когда закончит более долгая группа.';return}
 s['show'+bank()]=true;save();board(3);document.querySelector('.victory').scrollIntoView({block:'center'});celebrate(true)
}
function snow(){
 const field=document.querySelector('.hero')
 if(!field)return
 const layer=document.createElement('div');layer.className='snow';layer.setAttribute('aria-hidden','true')
 for(let i=0;i<60;i++){
 const a=document.createElement('i');a.style.cssText='left:'+Math.random()*100+'%;width:'+(1+Math.random()*4)+'px;animation-duration:'+(5+Math.random()*10)+'s;animation-delay:-'+Math.random()*15+'s';layer.append(a)}
 field.append(layer);field.insertAdjacentHTML("beforeend",lights())
}
function celebrate(final=false){
 villageScene.emote(final||s.log[id(q)]?.length>0)
 if(!final&&!s.log[id(q)]?.length)return
 winterFX.play(final?4:winterFX.drawNext(),false,final)
}
function lights(){
 return '<div class="lights" aria-hidden="true">'+Array.from({length:6},(_,i)=>'<div>'+Array.from({length:6},(_,j)=>{
 let u=(j+.5)/6
 return '<i style="left:'+100*u+'%;top:'+(22*Math.sqrt(1-(2*u-1)**2)-1)+'px;--bulb:'+['#ffcc52','#fc6051','#fff7cc','#70ffd4'][(i*6+j)%4]+';animation-delay:-'+Math.random()*3+'s"></i>'
 }).join('')+'</div>').join('')+'</div><div class="pendant"><img alt="" src="assets/effects/05.webp"></div>'
}
function showPlan(){document.querySelector('.stage').scrollIntoView({block:'center'})}
function board(i){r=i;view(bar()+variants(true)+'<section class="panel"><div class="row"><h2>'+rounds[r][0]+'</h2><b>'+done(i)+' / 10</b></div><p>'+(s.names.length===1?rounds[r][2]+' Решайте самостоятельно. На каждую задачу одна попытка.':rounds[r][3])+'</p>'+(team(r)&&s.names.length>1?'<div class="wrap">'+[...new Set(s.teams)].map(k=>'<span class="type" style="background:#edf2fb">Команда '+k+' · '+s.names.filter((_,j)=>s.teams[j]===k).map(esc).join(', ')+'</span>').join('')+btn('Составы','players()','small')+'</div>':'')+'</section>'+(r===3?code():'')+'<div class="tiles">'+current().map(([n],k)=>Math.floor(k/10)!==r?'':btn('<small>'+(r===3?(k<35?'Свет ':'Звук ')+(k%5+1)+' · ':'')+'№ '+n+'</small>'+(r===3?stages[k-30]:topics[n])+'<strong>'+(s.log[id(k)]?s.log[id(k)].length?'✓ Начислено':'Разобрано':price(id(k))+' ПК · '+fmt(limit(k)))+'</strong>','question('+k+')',s.log[id(k)]?s.log[id(k)].length?'done':'miss':'')).join('')+'</div><div class="row section"><p>ПК — поликоины</p>'+btn(r===3&&!won()?'К расписанию':r===3?'Итоги турнира':'Следующий раунд',r===3?(won()?'scores()':'showPlan()'):'board(r+1)','primary')+'</div>')}
function question(i){villageScene.first();q=i;let [n,t]=current()[i];view(bar()+'<section class="panel"><div class="row">'+btn('К заданиям','board(r)')+'<b>Вариант '+(bank()+1)+' · '+rounds[r][0]+' · '+(i%10+1)+'/10</b><span class="coin">'+price(id(i))+' ПК</span></div><strong>№ '+n+' · '+topics[n]+(r===3?' · '+stages[i-30]:'')+'</strong><div class="question">'+newDrawing(id(i),t)+'</div><div id="answer"></div></section>')
if(s.log[id(q)])return reveal()
document.querySelector('.question').insertAdjacentHTML('beforebegin',timerUI());runTimer();villageScene.encourage(n)
answer.innerHTML=s.names.length>1?'<p>Соберите ответы '+(team(r)?'команд':'учеников')+' до открытия разбора.</p><br>'+btn('Показать решение','reveal()','primary'):r===2?'<div class="wrap">'+btn('Верно','check(1)','primary')+btn('Есть ошибка','check(0)')+'</div>':'<form class="wrap" onsubmit="check(val.value);return false"><input required id="val" autocomplete="off" placeholder="Число, например −0,5"><button class="primary">Проверить</button></form><p id="error"></p>'}
function check(v){if(s.log[id(q)])return;let a=String(v).trim().replace(',','.').replace('−','-');if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(a)){error.textContent='Введите число без единиц измерения.';return}s.log[id(q)]=+a===(r===2?Number(attempt(current()[q])[0]):current()[q][2])?[0]:[];save();question(q);celebrate()}
function reveal(){leave();document.getElementById('taskTime')?.remove();let [,,a,d]=current()[q],old=s.log[id(q)],solo=s.names.length===1
answer.innerHTML='<div class="'+(solo&&old&&!old.length?'bad':'good')+'"><b>'+(solo?old.length?'Верно! +'+price(id(q))+' ПК. ':'Ошибка. ':'')+(r===2?(attempt(current()[q])[0]?'Игрок прав. ':'У игрока ошибка. '):'')+'Ответ '+String(a).replace('.',',')+'</b><br>'+typeset(d)+(r===3?'<br><b>Этап «'+stages[q-30]+'» займёт '+plan().m[q-30]+' мин.</b>':'')+'</div><br>'+(old?'<p>'+(old.length?'Поликоины получили '+old.map(j=>esc(s.names[j])+' · '+pc(share(id(q),j))+' ПК').join(', '):'Без начислений')+'</p><br><div class="wrap">'+btn('К заданиям','board(r)')+(current()[q+1]&&q%10!==9?btn('Дальше','question(q+1)','primary'):btn(r===3?'К расписанию':'Завершить раунд','board(r)','primary'))+(!solo?btn('Исправить начисление','creditForm(true)'):'')+'</div>':'')+'<div id="credits"></div>';if(!old)creditForm(false)}
function creditForm(edit){let groups=team(r)&&!edit,ids=groups?[...new Set(s.teams)]:s.names.map((_,j)=>j)
credits.innerHTML='<br><b>Кто ответил правильно?</b><br><br><div class="wrap">'+ids.map(j=>'<label><input type="checkbox" value="'+j+'" '+(edit&&s.log[id(q)].includes(j)?'checked':'')+'>'+(groups?'Команда '+j:esc(s.names[j]))+'</label>').join('')+'</div><br><div class="wrap">'+btn('Сохранить результат','credit('+groups+')','primary')+btn('Выбрать всех','credits.querySelectorAll(\'input\').forEach(e=>e.checked=true)')+'</div><p>Если никто не решил, сохраните без отметок.</p>'}
function credit(groups){const first=!s.log[id(q)];let ids=[...credits.querySelectorAll('input:checked')].map(e=>+e.value);s.log[id(q)]=s.names.map((_,j)=>j).filter(j=>ids.includes(groups?s.teams[j]:j));save();question(q);if(first)celebrate()}
function rows(){
 const columns=['Участник',...rounds.map(a=>a[0]),'Вариант 1','Вариант 2','Вариант 3','Итого ПК']
 const names=s.names.map((n,j)=>j).sort((a,b)=>total(b)-total(a))
 return [columns,...names.map(j=>[s.names[j],...rounds.map((_,i)=>sum(j,i)),...[0,1,2].map(b=>pc(total(j,null,b))),sum(j)]),
 ['Весь класс',...rounds.map((_,i)=>pc(names.reduce((n,j)=>n+total(j,i),0))),...[0,1,2].map(spent),spent(0)+spent(1)+spent(2)]]
}
function scores(){view('<div class="row"><h2>Итоги турнира</h2>'+btn('Скачать CSV','downloadCSV()','primary')+'</div><div class="panel scroll">'+(s.names.length?'<table>'+rows().map((row,i)=>'<tr>'+row.map(x=>i?'<td>'+esc(x)+'</td>':'<th>'+esc(x)+'</th>').join('')+'</tr>').join('')+'</table>':'Добавьте участников, чтобы начать подсчёт.')+'</div><p>Фонд класса — по 600 ПК на вариант, всего 1 800 ПК. Сначала показаны суммы по раундам, затем те же начисления по вариантам. В последнем столбце указана сумма для ручного перевода каждому ученику. Результаты хранятся в этом браузере.</p>'+(previous?.names?.length?btn('Скачать прежние итоги CSV','oldCSV()'):'')+'<div class="row section">'+btn('К турниру','home()')+btn('Новый турнир','resetGame()')+'</div>',2)}
function downloadCSV(){let csv=rows().map(row=>row.map(x=>'"'+String(x).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(';')).join('\r\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.download='policoins.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function resetGame(){pop('Начать заново?', '<p>Все участники и результаты будут удалены из этого браузера. Сохраните ведомость перед сбросом.</p><div class="wrap">'+btn('Скачать CSV','downloadCSV()')+btn('Удалить и начать заново','s=empty();r=0;save();dlg.close();home()','primary')+'</div>')}
home()

function snowMenu(){
 pop('Что слепим?', '<p>Выбери фигуру. Пёс слепит выбранную фигуру в центре поляны. Если он построил что-то вместо снеговика, нажми на постройку слева, чтобы вернуть снеговика. У снеговика можно снять шляпу и морковку.</p><div class="wrap">'+['Снеговик','Заяц','Крепость','Иглу','Домик','Паровоз','Тюлень'].map((name,i)=>btn(name,'dlg.close();villageScene.sculpt('+i+')','primary')).join('')+'</div>')
}
 const scenes={ice:'Каток наугад',fast:'Уверенный прокат',shy:'Первые шаги на льду',slip:'Падение на льду',sled:'С горки на санках',decorate:'Повесить шарик',present0:'Печенье-косточка',present1:'Мячик из коробки',present3:'Зимняя бабочка',flake:'Снежинки на язык',cocoa:'Горячий шоколад',warm:'Погреться в иглу',nap:'Вздремнуть',trip:'Длинный шарф',bowGift:'Подарок с бантом',invite:'Поймай снежок',fetch:'Бросок в экран',tail:'Догнать хвост',dive:'Прятки в сугробе',tracks:'Чьи следы?',snail:'Поиск улитки',fit:'Примерка шляпы',lights:'Распутать гирлянду',topple:'Ёлка падает!'}
function wardrobe(){
 pop('Гардероб','<p>Шарф можно носить с любым головным убором. Для другого узора и цвета выбери шарф ещё раз.</p><div class="wrap">'+Object.entries({scarf:'Случайный шарф',cap:'Новогодний колпак',horns:'Оленьи рожки',festive:'Колпак с рожками',bow:'Бант',noScarf:'Снять шарф',none:'Снять головной убор',clear:'Снять всё'}).map(([v,n])=>btn(n,"dlg.close();villageScene.dress('"+v+"')","primary")).join('')+'</div>')
}
const figures=['Снеговик','Заяц','Крепость','Иглу','Домик','Паровоз','Тюлень']
figures.forEach((v,i)=>scenes['build'+i]=v)
const groups=[
 ['На поляне','flake cocoa warm nap trip tail dive tracks snail'],
 ['Каток и санки','ice fast shy slip sled'],
 ['Подарки и ёлка','present0 present1 present3 bowGift decorate lights topple'],
 ['Снежки и шляпа','invite fetch fit'],
 ['Лепка из снега',figures.map((_,i)=>'build'+i).join(' ')]
]
function gamesMenu(){
 const cards=groups.map(([name,ids],i)=>'<details '+(!i?'open':'')+'><summary>'+name+'</summary><div class="fxmenu">'+ids.split(' ').map(v=>btn(scenes[v],"dlg.close();villageScene.activity('"+v+"')")).join('')+'</div></details>').join('')
 pop('Игры с псом',btn('Гардероб','dlg.close();wardrobe()','primary')+'<div class="dogGroups">'+cards+'</div>')
}
