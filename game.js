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
['Снежный блиц',15,'Дайте числовой ответ за 90 секунд.','Решайте одновременно на бумаге. По сигналу поднимите ответы. Ведущий отмечает всех, кто успел решить верно. За каждый ответ +10.', '#05724d','#dcf7e9'],
['Биржа задач',25,'Выбирайте тему и стоимость задачи.','Команды по очереди выбирают карточку за 20 или 40. Все решают параллельно. Если команда, выбравшая карточку, ошиблась, право ответа переходит соперникам. Награду получает каждый участник верной команды.', '#8b5a06','#fff2ce'],
['Поймай ошибку',15,'Проверьте чужие решения и найдите подвох.','Покажите большой палец вверх или вниз. При неверном решении объясните ошибку. За точный вердикт с обоснованием +15.', '#b5372d','#ffecdf'],
['Шоу в полночь',25,'Рассчитайте время старта новогоднего шоу.','Распределите карточки света и звука между командами. За каждый верный ответ участник получает 25 ПК. Затем вместе рассчитайте время начала подготовки.', '#006942','#dcf6e5']]
const key='polypeak27',empty=()=>({names:[],teams:[],log:{},clocks:{}})
let s=JSON.parse(localStorage.getItem(key)||'null')||empty(),r=0,q=0,mode=0,back=0
const bank=()=>s.bank||0, id=k=>bank()*40+k, current=()=>banks[bank()]
function variants(inRound=false){
 return '<div class="wrap variants"><b>Вариант</b>'+banks.map((_,b)=>btn(String(b+1),'changeBank('+b+','+inRound+')',b===bank()?'primary':'')).join('')+'<span class="muted small">Поликоины суммируются по всем вариантам</span>'+btn(ic(8)+'Эффекты','winterFX.menu()','fxbtn')+'</div>'
}
function changeBank(b,inside){s.bank=b;save();inside?board(r):home()}
let active=null
function limit(i){return [90,i%2?180:120,90,150][Math.floor(i/10)]}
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
const btn=(t,f,c='')=>`<button class="${c}" onclick="${f}">${t}</button>`,tag=(i,t)=>'<span class="tag">'+ic(i)+t+'</span>',team=i=>i%2===1,done=i=>Object.keys(s.log).filter(k=>Math.floor(k/10)==i+4*bank()).length,price=i=>[10,i%2?40:20,15,25][Math.floor(i%40/10)],sum=(j,i)=>Object.entries(s.log).reduce((a,[k,v])=>a+((i==null||Math.floor(k%40/10)==i)&&v.includes(j)?price(+k):0),0)
function view(h,m=0){winterFX.clear();leave();mode=m;nav.innerHTML='<div class="brand"><img alt="" src="polimoda.webp">Полимода</div>'+['Турнир','Участники','Итоги','Правила'].map((a,i)=>btn(ic([1,5,6,7][i])+a,['home()','players()','scores()','rules()'][i],m===i?'on':'')).join('');app.innerHTML=h;window.scrollTo(0,0);tick();snow()}
function pop(t,h){dlg.innerHTML='<div class="row"><h3>'+t+'</h3>'+btn('Закрыть','dlg.close()','small')+'</div>'+h;dlg.showModal()}
function rules(){pop('План на 90 минут','<p>5 мин · Откройте «Участники». Для самостоятельной игры добавьте одно имя. Для класса используйте общий экран, внесите имена и распределите команды. Можно играть по псевдонимам.</p>'+rounds.map(([n,t,_,d])=>'<p><b>'+t+' мин · '+n+'</b><br>'+d+'</p>').join('')+'<p>Во время игры нажмите на снег, чтобы бросить снежок, или на пса, чтобы его погладить. Под карточками можно сменить сцену и фон.</p><p>5 мин · В «Итогах» сохраните CSV. Каждый получает полную цену своей задачи. Ошибки не снимают поликоины.</p><p>На 90 минут выберите один из трёх вариантов по 40 задач. Вариант можно сменить в раунде. Счёт общий, а расписание шоу в каждом варианте своё.</p><p>Таймер раунда включается вручную. Таймер задачи стартует сразу и останавливается при выходе из карточки. На блиц и проверку решений даётся 90 секунд, на биржу 120 или 180, на финал 150. После сигнала можно ответить или добавить время. В одиночной игре решайте все раунды самостоятельно. Данные остаются в этом браузере. Вкладки и устройства не синхронизируются.</p>')}
function home(){let next=rounds.findIndex((a,i)=>done(i)<10),n=rounds.reduce((a,_,i)=>a+done(i),0)
view(`<section class="hero"><div><div class="eyebrow">${ic(8)} Полимода · Новый год 2027</div><h1>Зимний турнир</h1><div class="wrap">${tag(10,'ЕГЭ · Профиль')+tag(4,'90 минут')+tag(1,'120 задач')}</div>${btn(ic(9)+(n===40&&!won()?'Запустить шоу':n===40?'Смотреть итоги':n?'Продолжить игру':'Начать игру'),next<0?(won()?'scores()':'start(3)'):'start('+next+')')}</div></section>${variants()}<div class="row section"><h2>Раунды турнира</h2><span class="muted">${n} из 40 задач</span></div><div class="grid">${rounds.map(([name,time,d,_,ink,tint],i)=>`<button class="card" style="--ink:${ink};--tint:${tint}" onclick="start(${i})"><div class="row"><div class="badge"><img src="${['ball.webp','coin.webp','gift.webp','ornament.webp'][i]}" alt=""></div><span class="type">${team(i)?'Командный':'Личный'}</span></div><h3>${name}</h3><p>${d}</p><div class="tileSnow"><div style="width:${10*done(i)}%"></div></div><div class="row">${tag(4,time+' мин')}<span>${done(i)?done(i)+' / 10':'10 задач'}</span></div></button>`).join('')}</div><div class="row section muted small"><span>Профильная математика · № 2, 4–12</span><span>За верные ответы начисляются поликоины</span></div>`)}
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
 const m=current().slice(30).map(a=>a[2]),light=m.slice(0,5).reduce((a,b)=>a+b),sound=m.slice(5).reduce((a,b)=>a+b),test=[3,5,4][bank()]
 return {m,light,sound,test,total:Math.max(light,sound)+test}
}
function won(){return !!s['show'+bank()]}
function code(){
 const {m,light,sound,test,total}=plan()
 const strip=i=>'<div class="track"><b>'+(i?'Звук':'Свет')+'</b>'+m.slice(i,i+5).map((v,j)=>'<span class="'+(s.log[id(30+i+j)]?'lit':'')+'">'+(s.log[id(30+i+j)]?v:'?')+'</span>').join('')+'<small>мин</small></div>'
 return '<section class="panel stage"><div class="row"><h3>До первого удара курантов</h3><span class="type">Финал · '+done(3)+'/10</span></div><p>Свет и звук готовят одновременно. В каждой группе пять этапов идут строго по очереди. Когда обе группы закончат, понадобится ещё <b>'+test+' мин</b> на совместную репетицию. Шоу должно начаться ровно в 00:00.</p>'+strip(0)+strip(5)+(won()?'<div class="victory"><img src="polimoda.webp" alt=""><div><h3>00:00 · С Новым годом!</h3>Свет займёт '+light+' мин, звук — '+sound+' мин. С учётом репетиции нужно '+total+' мин. Начинаем в 23:'+(60-total)+'.</div></div>':done(3)<10?'<p>Открывайте карточки ниже. После разбора каждой задачи на табло появится длительность этапа в минутах. Поликоины получают только те, кто решил верно.</p>':'<form onsubmit="unlock();return false"><b>Во сколько нужно начать подготовку обеим группам, чтобы закончить точно к полуночи?</b><div class="wrap"><input id="pin" aria-label="Время начала" placeholder="ЧЧ:ММ" maxlength="5" required><button class="primary">Запустить шоу</button></div><p id="msg" role="status"></p></form>')+'</section>'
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
 }).join('')+'</div>').join('')+'</div><div class="pendant"><img alt="" src="ornament.webp"></div>'
}
function showPlan(){document.querySelector('.stage').scrollIntoView({block:'center'})}
function board(i){r=i;view(bar()+variants(true)+'<section class="panel"><div class="row"><h2>'+rounds[r][0]+'</h2><b>'+done(i)+' / 10</b></div><p>'+(s.names.length===1?rounds[r][2]+' Решайте самостоятельно. На каждую задачу одна попытка.':rounds[r][3])+'</p>'+(team(r)&&s.names.length>1?'<div class="wrap">'+[...new Set(s.teams)].map(k=>'<span class="type" style="background:#edf2fb">Команда '+k+' · '+s.names.filter((_,j)=>s.teams[j]===k).map(esc).join(', ')+'</span>').join('')+btn('Составы','players()','small')+'</div>':'')+'</section>'+(r===3?code():'')+'<div class="tiles">'+current().map(([n],k)=>Math.floor(k/10)!==r?'':btn('<small>'+(r===3?(k<35?'Свет ':'Звук ')+(k%5+1)+' · ':'')+'№ '+n+'</small>'+(r===3?stages[k-30]:topics[n])+'<strong>'+(s.log[id(k)]?s.log[id(k)].length?'✓ Начислено':'Разобрано':price(k)+' ПК · '+fmt(limit(k)))+'</strong>','question('+k+')',s.log[id(k)]?s.log[id(k)].length?'done':'miss':'')).join('')+'</div><div class="row section"><p>ПК — поликоины</p>'+btn(r===3&&!won()?'К расписанию':r===3?'Итоги турнира':'Следующий раунд',r===3?(won()?'scores()':'showPlan()'):'board(r+1)','primary')+'</div>')}
function question(i){villageScene.first();q=i;let [n,t]=current()[i];view(bar()+'<section class="panel"><div class="row">'+btn('К заданиям','board(r)')+'<b>Вариант '+(bank()+1)+' · '+rounds[r][0]+' · '+(i%10+1)+'/10</b><span class="coin">'+price(i)+' ПК</span></div><strong>№ '+n+' · '+topics[n]+(r===3?' · '+stages[i-30]:'')+'</strong><div class="question">'+esc(t)+'</div><div id="answer"></div></section>')
if(s.log[id(q)])return reveal()
document.querySelector('.question').insertAdjacentHTML('beforebegin',timerUI());runTimer();villageScene.encourage(n)
answer.innerHTML=s.names.length>1?'<p>Соберите ответы '+(team(r)?'команд':'учеников')+' до открытия разбора.</p><br>'+btn('Показать решение','reveal()','primary'):r===2?'<div class="wrap">'+btn('Верно','check(1)','primary')+btn('Есть ошибка','check(0)')+'</div>':'<form class="wrap" onsubmit="check(val.value);return false"><input required id="val" autocomplete="off" placeholder="Число, например −0,5"><button class="primary">Проверить</button></form><p id="error"></p>'}
function check(v){if(s.log[id(q)])return;let a=String(v).trim().replace(',','.').replace('−','-');if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(a)){error.textContent='Введите число без единиц измерения.';return}s.log[id(q)]=+a===current()[q][2]?[0]:[];save();question(q);celebrate()}
function reveal(){leave();document.getElementById('taskTime')?.remove();let [,,a,d]=current()[q],old=s.log[id(q)],solo=s.names.length===1
answer.innerHTML='<div class="'+(solo&&old&&!old.length?'bad':'good')+'"><b>'+(solo?old.length?'Верно! +'+price(q)+' ПК. ':'Ошибка. ':'')+(r===2?a?'Решение верно':'В решении ошибка':'Ответ '+String(a).replace('.',','))+'</b><br>'+esc(d)+(r===3?'<br><b>Этап «'+stages[q-30]+'» займёт '+a+' мин.</b>':'')+'</div><br>'+(old?'<p>'+(old.length?'Поликоины получили '+old.map(j=>esc(s.names[j])).join(', '):'Без начислений')+'</p><br><div class="wrap">'+btn('К заданиям','board(r)')+(current()[q+1]&&q%10!==9?btn('Дальше','question(q+1)','primary'):btn(r===3?'К расписанию':'Завершить раунд','board(r)','primary'))+(!solo?btn('Исправить начисление','creditForm(true)'):'')+'</div>':'')+'<div id="credits"></div>';if(!old)creditForm(false)}
function creditForm(edit){let groups=team(r)&&!edit,ids=groups?[...new Set(s.teams)]:s.names.map((_,j)=>j)
credits.innerHTML='<br><b>Кто ответил правильно?</b><br><br><div class="wrap">'+ids.map(j=>'<label><input type="checkbox" value="'+j+'" '+(edit&&s.log[id(q)].includes(j)?'checked':'')+'>'+(groups?'Команда '+j:esc(s.names[j]))+'</label>').join('')+'</div><br><div class="wrap">'+btn('Сохранить результат','credit('+groups+')','primary')+btn('Выбрать всех','credits.querySelectorAll(\'input\').forEach(e=>e.checked=true)')+'</div><p>Если никто не решил, сохраните без отметок.</p>'}
function credit(groups){const first=!s.log[id(q)];let ids=[...credits.querySelectorAll('input:checked')].map(e=>+e.value);s.log[id(q)]=s.names.map((_,j)=>j).filter(j=>ids.includes(groups?s.teams[j]:j));save();question(q);if(first)celebrate()}
function rows(){return [['Участник',...rounds.map(a=>a[0]),'Итого ПК'],...s.names.map((n,j)=>[n,...rounds.map((_,i)=>sum(j,i)),sum(j)]).sort((a,b)=>b[5]-a[5])]}
function scores(){view('<div class="row"><h2>Итоги турнира</h2>'+btn('Скачать CSV','downloadCSV()','primary')+'</div><div class="panel scroll">'+(s.names.length?'<table>'+rows().map((row,i)=>'<tr>'+row.map(x=>i?'<td>'+esc(x)+'</td>':'<th>'+esc(x)+'</th>').join('')+'</tr>').join('')+'</table>':'Добавьте участников, чтобы начать подсчёт.')+'</div><p>Учтены все три варианта. В последнем столбце указана сумма для ручного перевода каждому ученику. Результаты хранятся в этом браузере.</p><div class="row section">'+btn('К турниру','home()')+btn('Новый турнир','resetGame()')+'</div>',2)}
function downloadCSV(){let csv=rows().map(row=>row.map(x=>'"'+String(x).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(';')).join('\r\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.download='policoins.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function resetGame(){pop('Начать заново?', '<p>Все участники и результаты будут удалены из этого браузера. Сохраните ведомость перед сбросом.</p><div class="wrap">'+btn('Скачать CSV','downloadCSV()')+btn('Удалить и начать заново','s=empty();r=0;save();dlg.close();home()','primary')+'</div>')}
home()

function petGuide(){
 pop('Зимняя поляна',`<p>Играй мышкой или пальцем. Таймер задания продолжает идти.</p>
 <p><b>Горка и санки.</b> Потяни красную лопату вверх. Пёс сам скатится! Потяни петлю верёвки в сторону. Сначала верёвка натянется, потом санки поедут. Отпусти их на склоне, чтобы скатиться вниз. Опусти флажок до земли, чтобы убрать горку.</p>
 <p><b>Снежки.</b> Зажми свободное место на поляне. Перенеси снежок на пса и отпусти. Перетащи шляпу на пса или забери нос. Верни их на место тем же движением. Нажми на живот снеговика, чтобы рассыпать его. Понаблюдай за реакцией пса или погладь его. Ещё одно нажатие на обломки поможет собрать снеговика.</p>
 <p><b>Игрушки.</b> Возьми шар у ёлки или прямо у пса. Поводи им по поляне, затем отпусти на ветке. Если отпустить в стороне, пёс понесёт шар сам. Потряси ёлку или открой подарок.</p>
 <p><b>Дай лапу!</b> Нажми на пса или погладь его. Можно просто наблюдать, как он выбирает себе занятие.</p>`)
}
function snowMenu(){
 pop('Что слепим?', '<p>Выбери фигуру. Пёс слепит выбранную фигуру в центре поляны. Если он построил что-то вместо снеговика, нажми на постройку слева, чтобы вернуть снеговика. У снеговика можно снять шляпу и морковку.</p><div class="wrap">'+['Снеговик','Заяц','Крепость','Иглу','Домик','Паровоз','Тюлень'].map((name,i)=>btn(name,'dlg.close();villageScene.sculpt('+i+')','primary')).join('')+'</div>')
}
