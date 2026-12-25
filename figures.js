const exactFigures={"408": "tasks-408.png", "411": "tasks-411.png", "605": "tasks-605.webp", "608": "tasks-608.png", "611": "tasks-611.png", "702": "tasks-702.png", "708": "tasks-708.png", "711": "tasks-711.png", "805": "tasks-805.webp", "808": "tasks-808.png", "809": "tasks-809.webp", "811": "tasks-811.png", "902": "tasks-902.png", "908": "tasks-908.png", "911": "tasks-911.png", "1002": "tasks-1002.png", "1008": "tasks-1008.png", "1011": "tasks-1011.png", "1108": "tasks-1108.png", "1111": "tasks-1111.png", "1202": "tasks-1202.png", "1208": "tasks-1208.png", "1211": "tasks-1211.png", "108": "tasks-108.png", "111": "tasks-111.png", "308": "tasks-308.png", "311": "tasks-311.png", "1311": "tasks-1311.png", "502": "tasks-502.jpg", "504": "tasks-504.jpg", "505": "tasks-505.jpg", "506": "tasks-506.jpg", "507": "tasks-507.jpg", "508": "tasks-508.jpg", "510": "tasks-510.jpg", "511": "tasks-511.jpg"};
const playerErrors={402:12,1006:5,907:6,1108:2,1404:0.2,506:2029,1008:5,804:0.6,1412:1,1308:2,1107:2,1208:3,105:0.512,1104:0.5,710:10}
function attempt(row){
 const a=playerErrors[row[4]]??row[2]
 return [a===row[2],String(a).replace('.',',').replace('-','−')]
}
function typeset(s){
 return esc(s).replace(/\^\(((?:[^()]|\([^()]*\))*)\)/g,'<sup>$1</sup>').replaceAll('log₍sin(π/3)₎','log<sub>sin(π/3)</sub>').replaceAll('log₍ₓ₊₂₎','log<sub>x+2</sub>').replace(/([abc])⃗/g,'<i class="vec">$1</i>').replaceAll('⁵√','<sup>5</sup>√').replaceAll('⁶√','<sup>6</sup>√')
}
function enlargeGraph(i){
 pop('Рисунок к заданию','<img style="display:block;width:100%;max-height:76vh;object-fit:contain;background:white" src="'+exactFigures[i]+'" alt="Увеличенный рисунок">')
 dlg.classList.add('largeGraph')
 dlg.addEventListener('close',()=>dlg.classList.remove('largeGraph'),{once:true})
}
function showTaskSource(button){
 const link=button.nextElementSibling
 button.remove()
 link.style.display='flex'
 link.focus({preventScroll:true})
}
function taskSource(url,label){
 const icon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;width:18px;height:18px"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19"/></svg>'
 return '<div style="margin-top:10px"><button type="button" aria-label="Показать источник задания" onclick="showTaskSource(this)" style="display:flex;align-items:center;justify-content:center;width:40px;height:40px;min-width:40px;min-height:40px;padding:0;border:1px solid #d5e3eb;background:#f1f7fa;color:#325979;border-radius:12px;cursor:pointer">'+icon+'</button><a class="sourcePDF" style="display:none;align-items:center;gap:9px;min-height:40px;margin:0;padding:0 10px;box-sizing:border-box;max-width:100%;border-radius:12px;background:#f1f7fa" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+icon+'<span>'+esc(label)+' · PDF ↗</span></a></div>'
}
function newDrawing(k,t){
 const row=banks[Math.floor(k/40)][k%40],i=row[4],url=row[5],label=row[6],pic=exactFigures[i]
 let fig=''
 if(pic)fig=(pic.endsWith('.png')||[508,511].includes(i))?'<button type="button" class="origGraph" onclick="enlargeGraph('+i+')"><img src="'+pic+'" alt="'+(row[0]===2?'Векторы':i===108?'График и касательная':[808,908,1008,308].includes(i)?'График производной':'График из условия')+'"><span>Увеличить рисунок ↗</span></button>':'<img class="winterPic" alt="" src="'+pic+'">'
 return '<div class="paperRow"><div class="problemText">'+typeset(t)+(k%40>=20&&k%40<30?'<div class="proposed">Ответ игрока <b>'+attempt(row)[1]+'</b></div>':'')+taskSource(url,label)+'</div>'+fig+'</div>'
}
