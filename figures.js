const exactFigures={"408": "assets/tasks/408.png", "411": "assets/tasks/411.png", "605": "assets/tasks/605.webp", "608": "assets/tasks/608.png", "611": "assets/tasks/611.png", "702": "assets/tasks/702.png", "708": "assets/tasks/708.png", "711": "assets/tasks/711.png", "805": "assets/tasks/805.webp", "808": "assets/tasks/808.png", "809": "assets/tasks/809.webp", "811": "assets/tasks/811.png", "902": "assets/tasks/902.png", "908": "assets/tasks/908.png", "911": "assets/tasks/911.png", "1002": "assets/tasks/1002.png", "1008": "assets/tasks/1008.png", "1011": "assets/tasks/1011.png", "1108": "assets/tasks/1108.png", "1111": "assets/tasks/1111.png", "1202": "assets/tasks/1202.png", "1208": "assets/tasks/1208.png", "1211": "assets/tasks/1211.png", "108": "assets/tasks/108.png", "111": "assets/tasks/111.png", "308": "assets/tasks/308.png", "311": "assets/tasks/311.png", "1311": "assets/tasks/1311.png", "502": "assets/tasks/502.jpg", "504": "assets/tasks/504.jpg", "505": "assets/tasks/505.jpg", "506": "assets/tasks/506.jpg", "507": "assets/tasks/507.jpg", "508": "assets/tasks/508.jpg", "510": "assets/tasks/510.jpg", "511": "assets/tasks/511.jpg"};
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
function newDrawing(k,t){
 const row=banks[Math.floor(k/40)][k%40],i=row[4],url=row[5],label=row[6],pic=exactFigures[i]
 let fig=''
 if(pic)fig=(pic.endsWith('.png')||[508,511].includes(i))?'<button type="button" class="origGraph" onclick="enlargeGraph('+i+')"><img src="'+pic+'" alt="'+(row[0]===2?'Векторы':i===108?'График и касательная':[808,908,1008,308].includes(i)?'График производной':'График из условия')+'"><span>Увеличить рисунок ↗</span></button>':'<img class="winterPic" alt="" src="'+pic+'">'
 return '<div class="paperRow"><div class="problemText">'+typeset(t)+(k%40>=20&&k%40<30?'<div class="proposed">Ответ игрока <b>'+attempt(row)[1]+'</b></div>':'')+'<a class="sourcePDF" href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' · PDF ↗</a></div>'+fig+'</div>'
}
