'use strict';
const $=id=>document.getElementById(id), E=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}, A='assets/';
const stage=$('stage'),body=$('body'),panel=$('panel'),check=$('check'),music=$('music'),shade=$('shade'),sctx=shade.getContext('2d'),snow=$('snow'),nctx=snow.getContext('2d'),walker=$('walker'),wctx=walker.getContext('2d');
function resize(){stage.style.setProperty('--scale',Math.min(innerWidth/1600,innerHeight/900));} addEventListener('resize',resize);resize();
const places=[
  {
    "name": "Домик фонарщика",
    "p": [
      0.21875,
      0.982222
    ],
    "light": [
      0.171875,
      0.861111,
      0.17375,
      0.215556
    ],
    "via": []
  },
  {
    "name": "Заснеженный мостик",
    "p": [
      0.264375,
      0.376667
    ],
    "light": [
      0.17375,
      0.405556,
      0.17875,
      0.197778
    ],
    "via": [
      [
        0.25625,
        0.98
      ],
      [
        0.29375,
        0.966667
      ],
      [
        0.334375,
        0.946667
      ],
      [
        0.37125,
        0.916667
      ],
      [
        0.405625,
        0.877778
      ],
      [
        0.4375,
        0.826667
      ],
      [
        0.459375,
        0.776667
      ],
      [
        0.469375,
        0.735556
      ],
      [
        0.476875,
        0.688889
      ],
      [
        0.435,
        0.678889
      ],
      [
        0.390625,
        0.664444
      ],
      [
        0.35125,
        0.644444
      ],
      [
        0.3175,
        0.616667
      ],
      [
        0.29375,
        0.587778
      ],
      [
        0.28,
        0.556667
      ],
      [
        0.28125,
        0.531111
      ],
      [
        0.29375,
        0.501111
      ],
      [
        0.30875,
        0.473333
      ],
      [
        0.315625,
        0.448889
      ],
      [
        0.308125,
        0.425556
      ],
      [
        0.29125,
        0.397778
      ]
    ]
  },
  {
    "name": "Почта",
    "p": [
      0.235625,
      0.316667
    ],
    "light": [
      0.2225,
      0.183333,
      0.16375,
      0.22
    ],
    "via": [
      [
        0.274375,
        0.357778
      ],
      [
        0.289375,
        0.34
      ],
      [
        0.291875,
        0.327778
      ],
      [
        0.265625,
        0.317778
      ]
    ]
  },
  {
    "name": "Рождественская пекарня",
    "p": [
      0.4725,
      0.315556
    ],
    "light": [
      0.43875,
      0.173333,
      0.16125,
      0.22
    ],
    "via": [
      [
        0.270625,
        0.318889
      ],
      [
        0.30625,
        0.314444
      ],
      [
        0.340625,
        0.311111
      ],
      [
        0.378125,
        0.312222
      ],
      [
        0.415625,
        0.314444
      ],
      [
        0.444375,
        0.315556
      ]
    ]
  },
  {
    "name": "Магазин игрушек",
    "p": [
      0.631875,
      0.316667
    ],
    "light": [
      0.6625,
      0.173333,
      0.1625,
      0.218889
    ],
    "via": [
      [
        0.504375,
        0.316667
      ],
      [
        0.5375,
        0.315556
      ],
      [
        0.57125,
        0.313333
      ],
      [
        0.60375,
        0.315556
      ]
    ]
  },
  {
    "name": "Жилые дома",
    "p": [
      0.85625,
      0.245556
    ],
    "light": [
      0.90625,
      0.184444,
      0.125,
      0.163333
    ],
    "via": [
      [
        0.66375,
        0.32
      ],
      [
        0.69875,
        0.318889
      ],
      [
        0.73375,
        0.317778
      ],
      [
        0.76875,
        0.313333
      ],
      [
        0.8,
        0.3
      ],
      [
        0.830625,
        0.285556
      ],
      [
        0.851875,
        0.271111
      ],
      [
        0.86125,
        0.256667
      ]
    ]
  },
  {
    "name": "Маленький каток",
    "p": [
      0.66875,
      0.442222
    ],
    "light": [
      0.845,
      0.42,
      0.20125,
      0.197778
    ],
    "via": [
      [
        0.86125,
        0.256667
      ],
      [
        0.851875,
        0.271111
      ],
      [
        0.830625,
        0.285556
      ],
      [
        0.8,
        0.3
      ],
      [
        0.76875,
        0.313333
      ],
      [
        0.73375,
        0.317778
      ],
      [
        0.69875,
        0.318889
      ],
      [
        0.675625,
        0.335556
      ],
      [
        0.661875,
        0.354444
      ],
      [
        0.658125,
        0.377778
      ],
      [
        0.66,
        0.401111
      ],
      [
        0.666875,
        0.423333
      ]
    ]
  },
  {
    "name": "Праздничная ярмарка",
    "p": [
      0.68125,
      0.6
    ],
    "light": [
      0.84,
      0.722222,
      0.21875,
      0.255556
    ],
    "via": [
      [
        0.666875,
        0.466667
      ],
      [
        0.6725,
        0.491111
      ],
      [
        0.684375,
        0.516667
      ],
      [
        0.69,
        0.537778
      ],
      [
        0.68625,
        0.558889
      ],
      [
        0.671875,
        0.581111
      ]
    ],
    "face": 1
  },
  {
    "name": "Улица с гирляндами",
    "p": [
      0.486875,
      0.828889
    ],
    "light": [
      0.49375,
      0.85,
      0.2,
      0.241111
    ],
    "via": [
      [
        0.671875,
        0.581111
      ],
      [
        0.656875,
        0.608889
      ],
      [
        0.636875,
        0.628889
      ],
      [
        0.611875,
        0.645556
      ],
      [
        0.5775,
        0.66
      ],
      [
        0.540625,
        0.672222
      ],
      [
        0.508125,
        0.677778
      ],
      [
        0.49,
        0.683333
      ],
      [
        0.48625,
        0.726667
      ],
      [
        0.48625,
        0.776667
      ]
    ]
  },
  {
    "name": "Центральная площадь",
    "p": [
      0.488125,
      0.652222
    ],
    "light": [
      0.49,
      0.486667,
      0.225,
      0.261111
    ],
    "via": [
      [
        0.486875,
        0.777778
      ],
      [
        0.486875,
        0.727778
      ],
      [
        0.488125,
        0.687778
      ]
    ]
  }
];
const groups=[['Первое слагаемое','Второе слагаемое','Сумма','Уменьшаемое','Вычитаемое','Разность'],['Первый множитель','Второй множитель','Произведение','Делимое','Делитель','Частное']];
const components=[{q:['х','+','24','=','67'],g:0,k:[0,1,2]},{q:['85','−','х','=','32'],g:0,k:[3,4,5]},{q:['х','·','7','=','42'],g:1,k:[0,1,2]},{q:['72',':','х','=','8'],g:1,k:[3,4,5]}];
const rules=['Из суммы вычесть известное слагаемое','К разности прибавить вычитаемое','Из уменьшаемого вычесть разность','Произведение разделить на известный множитель','Частное умножить на делитель','Делимое разделить на частное'];
const terms=['Слагаемое','Уменьшаемое','Вычитаемое','Множитель','Делимое','Делитель'];
const write3=[['х + 28 = 65','х = 65 − 28','х = 37'],['74 − х = 29','х = 74 − 29','х = 45'],['х − 36 = 47','х = 47 + 36','х = 83'],['19 + х = 53','х = 53 − 19','х = 34']];
const write4=[['х · 8 = 56','х = 56 : 8','х = 7'],['54 : х = 9','х = 54 : 9','х = 6'],['х : 7 = 6','х = 6 · 7','х = 42'],['9 · х = 81','х = 81 : 9','х = 9']];
const digitData=[['х + 2',' = 63','36','7'],['8 · х = 5','','7','6'],['х − ','8 = 24','62','3'],['4',' : х = 6','8','8'],['х : ',' = 9','63','7'],['х · 6 = ','8','8','4']];
const errData=[{q:['х + 26 = 54','х = 54 + 26','х = 80','80 + 26 = 106'],k:1},{q:['х · 7 = 56','х = 56 : 7','х = 9','9 · 7 = 63'],k:2},{q:['х − 24 = 36','х = 36 + 24','х = 60','60 + 24 = 36'],k:3},{q:['х : 8 = 7','х = 7 · 8','х = 56','56 : 8 = 7'],k:4}];
const fixData=[{q:['х − 18 = 27','х = 27 − 18','х = 9'],k:1,expr:['27','+','18'],root:'45',swap:true},{q:['18 : х = 3','х = 18 · 3','х = 54'],k:1,expr:['18',':','3'],root:'6'},{q:['82 − х = 36','х = 36 − 82','х = 46'],k:1,expr:['82','−','36'],root:'46'},{q:['х · 6 = 42','х = 42 : 6','х = 8'],k:2,expr:['42',':','6'],root:'7'}];
const choices=[['х + 18 = 25',false],['48 : х = 8',true],['х · 7 = 42',true],['х − 15 = 9',false],['х : 2 = 4',false],['25 + х = 31',true],['36 − х = 30',true],['х · 9 = 45',false]];
const write9=[['х + 18 = 7 · 6','х + 18 = 42','х = 42 − 18','х = 24'],['х · 4 = 50 − 18','х · 4 = 32','х = 32 : 4','х = 8'],['х − 17 = 6 · 5','х − 17 = 30','х = 30 + 17','х = 47'],['72 : х = 14 − 6','72 : х = 8','х = 72 : 8','х = 9']];
const problems=[['Я задумал число, прибавил к нему 28 и получил 63. Какое число я задумал?','Пусть х — задуманное число.','х + 28 = 63','х = 63 − 28','х = 35','Ответ: 35.'],['Я задумал число, разделил его на 7 и получил 8. Какое число я задумал?','Пусть х — задуманное число.','х : 7 = 8','х = 8 · 7','х = 56','Ответ: 56.']];
const tasks=[['Подпиши компоненты','Выбери названия компонентов и результатов арифметических действий.'],['Вспомни правила','Соедини неизвестный компонент с правилом его нахождения.'],['Реши уравнения','Запиши решения уравнений на полях в клетку.'],['Реши уравнения','Запиши решения уравнений на полях в клетку.'],['Восстанови пропущенные цифры','Впиши пропущенные цифры. Корни уравнений уже известны.'],['Найди ошибку','Укажи первую ошибочную строку в каждом решении или проверке. Если всё верно, выбери «Ошибок нет».'],['Исправь ошибки','Нажми на первую ошибочную строку. Исправь её и последующие записи.'],['Найди уравнения','Выбери все уравнения, корень которых равен 6.'],['Реши уравнения','Сначала вычисли значение выражения справа, затем реши уравнение.'],['Угадай задуманное число','Составь и реши уравнения. Запиши ответы.']];
let scene='cover',step=0,lit=[],token=0,muted=false,audioStarted=false,actx=null,checker=null,writeState=null,phase='task',pos=places[0].p.slice(),facing=1,walking=false,walkStart=0,animationId=0,storyTimer=null,feedbackTimer=null,finalFade=0;
const sprite=new Image();sprite.src=A+'walk.webp'; ['story','map','final','think','happy','stand','button','again'].forEach(n=>{const im=new Image();im.src=A+n+'.webp'});
function playMusic(){if(!audioStarted)audioStarted=true;music.volume=.07;music.muted=muted; if(!muted)music.play().catch(()=>{});}
function chime(){if(muted)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume().catch(()=>{});let t=actx.currentTime;[659.25,880,1046.5].forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+i*.09);g.gain.linearRampToValueAtTime(.035,t+i*.09+.025);g.gain.exponentialRampToValueAtTime(.0001,t+i*.09+.65);o.connect(g);g.connect(actx.destination);o.start(t+i*.09);o.stop(t+i*.09+.7);});}catch(e){}}
$('sound').onclick=()=>{muted=!muted;music.muted=muted;if(!muted)playMusic();$('sound').firstElementChild.src=A+(muted?'mute':'sound')+'.webp';$('sound').setAttribute('aria-label',muted?'Включить звук':'Выключить звук');$('sound').title=muted?'Включить звук':'Выключить звук';};
function display(name){scene=name; $('scene').className='scene '+name;for(const n of ['cover','story','map','final'])$(n+'UI').hidden=n!==name; $('home').hidden=name==='cover'; $('hud').hidden=name!=='map'; shade.hidden=name!=='map';$('hero').hidden=name!=='map';$('modal').hidden=true;$('confirm').hidden=true;}
function stopAsync(){token++;clearInterval(storyTimer);clearTimeout(feedbackTimer);walking=false;}
function reset(){stopAsync();step=0;lit=[];finalFade=0;phase='task';writeState=null;checker=null;pos=places[0].p.slice();facing=1;setHero('stand');$('startTask').hidden=true;$('mapMessage').textContent='';renderHUD();renderShade();}
function home(){reset();display('cover');music.pause();music.currentTime=0;}
$('home').onclick=()=>{$('confirm').hidden=false;};$('yesHome').onclick=home;$('noHome').onclick=()=>{$('confirm').hidden=true;};
const story='В канун Нового года в маленьком зимнем городке случилось странное происшествие: погасли все праздничные огни.\n\nУлицы погрузились в сумерки, фонари перестали светить, а главная ёлочка осталась без огоньков.\n\nМаленький фонарщик отправляется возвращать свет. Но одному ему не справиться! Выполняй задания и помоги зажечь каждый уголок зимнего городка!';
function startStory(){reset();playMusic();display('story');$('storyText').textContent='';let i=0;clearInterval(storyTimer);storyTimer=setInterval(()=>{i+=3;$('storyText').textContent=story.slice(0,i);if(i>=story.length)clearInterval(storyTimer);},90);}
$('play').onclick=startStory;$('again').onclick=startStory;$('go').onclick=()=>{clearInterval(storyTimer);playMusic();display('map');setPos(places[0].p);$('hero').hidden=false;renderShade();renderHUD();$('startTask').hidden=false;};$('startTask').onclick=()=>{ $('startTask').hidden=true;openTask(); };
function renderHUD(){ $('count').textContent=lit.length+' / 10';$('dots').replaceChildren(...Array.from({length:10},(_,i)=>E('i',i<lit.length?'lit':'')));$('place').textContent=places[Math.min(step,9)].name; }
function setPos(p){pos=p.slice();$('hero').style.left=(p[0]*1600)+'px';$('hero').style.top=(p[1]*900)+'px';const h=125+110*Math.max(0,Math.min(1,(p[1]-.23)/.75));$('hero').style.height=h+'px';$('hero').style.width=(h*1.05)+'px';}
function setHero(type){walking=type==='walk';walker.hidden=!walking;$('pose').hidden=walking;if(walking)walkStart=performance.now();else $('pose').src=A+type+'.webp';walker.style.transform=$('pose').style.transform='scaleX('+facing+')';}
function drawWalk(now){if(!walking||!sprite.complete||!sprite.naturalWidth)return;const f=Math.floor((now-walkStart)/20)%42;wctx.clearRect(0,0,316,400);wctx.drawImage(sprite,(f%7)*316,Math.floor(f/7)*400,316,400,0,0,316,400);}
// Soft elliptical masks are permanently accumulated; finalFade reveals the remaining unlit road/snow.
function renderShade(){sctx.clearRect(0,0,1600,900);sctx.globalCompositeOperation='source-over';sctx.fillStyle='rgba(12,29,60,'+(.78*(1-finalFade))+')';sctx.fillRect(0,0,1600,900);sctx.globalCompositeOperation='destination-out';for(const l of lit){const [x,y,rx,ry]=places[l.i].light;sctx.save();sctx.translate(x*1600,y*900);sctx.scale(rx*1600,ry*900);let g=sctx.createRadialGradient(0,0,.22,0,0,1);g.addColorStop(0,'rgba(0,0,0,'+l.p+')');g.addColorStop(.58,'rgba(0,0,0,'+l.p+')');g.addColorStop(1,'rgba(0,0,0,0)');sctx.fillStyle=g;sctx.fillRect(-1,-1,2,2);sctx.restore();}sctx.globalCompositeOperation='source-over';}
const delay=ms=>new Promise(r=>setTimeout(r,ms));
function animate(ms,fn,t){return new Promise(resolve=>{let start=performance.now();function frame(now){if(t!==token){resolve(false);return;}let p=Math.min(1,(now-start)/ms);fn(p);if(p<1)animationId=requestAnimationFrame(frame);else resolve(true);}animationId=requestAnimationFrame(frame);});}
async function moveTo(i,t){let path=[pos,...(places[i].via||[]),places[i].p],lens=path.slice(1).map((p,j)=>Math.hypot((p[0]-path[j][0])*1600,(p[1]-path[j][1])*900)),total=lens.reduce((a,b)=>a+b,0);$('hero').hidden=false;setHero('walk');let ok=await animate(Math.max(1200,total/182*1000),p=>{let d=p*total,j=0;while(j<lens.length-1&&d>lens[j])d-=lens[j++];let a=path[j],b=path[j+1],k=lens[j]?d/lens[j]:1;if(Math.abs(b[0]-a[0])*1600>7)facing=b[0]>a[0]?1:-1;walker.style.transform='scaleX('+facing+')';setPos([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]);},t);if(ok){if(places[i].face)facing=places[i].face;setHero('stand');}return ok;}
async function complete(skipped=false){
 if(check.disabled||$('modal').hidden)return;
 const t=token;check.disabled=true;$('skip').disabled=true;$('modal').hidden=true;$('hero').hidden=false;$('startTask').hidden=true;setHero('stand');$('mapMessage').textContent='';
 const l={i:step,p:0};lit.push(l);renderHUD();if(!skipped)chime();
 const lighting=animate(1000,p=>{l.p=p;renderShade();},t);
 if(step===9){if(!await lighting)return;if(!await animate(1200,p=>{finalFade=p;renderShade();},t))return;await delay(850);if(t===token)display('final');return;}
 step++;renderHUD();const results=await Promise.all([lighting,moveTo(step,t)]);if(t!==token||results.some(v=>!v))return;$('startTask').hidden=false;
}
const flakes=Array.from({length:80},()=>({x:Math.random()*1600,y:Math.random()*900,r:.8+Math.random()*2.2,s:.3+Math.random()*1.05,o:.2+Math.random()*.55}));let last=0;
function loop(now){let dt=Math.min(2,(now-last)/16.67||1);last=now;nctx.clearRect(0,0,1600,900);for(const f of flakes){f.y+=f.s*dt;f.x+=Math.sin(f.y/80)*.22*dt;if(f.y>905){f.y=-5;f.x=Math.random()*1600}nctx.beginPath();nctx.fillStyle='rgba(255,255,255,'+f.o+')';nctx.arc(f.x,f.y,f.r,0,Math.PI*2);nctx.fill();}drawWalk(now);requestAnimationFrame(loop);}requestAnimationFrame(loop);
function shuffle(arr){let a=arr.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function select(opts,placeholder='Выбери'){let s=E('select');let blank=E('option','',placeholder);blank.value='';blank.disabled=true;blank.selected=true;s.append(blank);for(const v of opts){let o=E('option','',v);o.value=v;s.append(o);}return s;}
function inputNum(max=2){let i=E('input');i.type='text';i.inputMode='numeric';i.maxLength=max;i.autocomplete='off';i.addEventListener('input',()=>{i.value=i.value.replace(/\D/g,'').slice(0,max);i.classList.remove('wrong');clearFeedback();});return i;}
function clearFeedback(){if(phase==='task'&&$('feedback').classList.contains('bad')){$('feedback').textContent='';$('feedback').className='';$('reaction').hidden=false;$('reactionImg').src=A+'stand.webp';$('reaction').dataset.pose='stand';}}
function mark(el,ok,lock=true){el.classList.toggle('ok',ok);el.classList.toggle('wrong',!ok);if(ok&&lock)el.disabled=true;return ok;}
function msg(ok,text){$('feedback').textContent=text;$('feedback').className=ok?'good':'bad';$('reaction').hidden=false;$('reactionImg').src=A+(ok?'happy':'think')+'.webp';$('reaction').dataset.pose=ok?'happy':'think';}
function openTask(){phase='task';check.disabled=false;$('skip').disabled=false;$('skip').hidden=false;check.textContent='Проверить';$('backAnswer').hidden=true;$('feedback').textContent='';$('feedback').className='';$('hero').hidden=true;$('reaction').hidden=false;$('reactionImg').src=A+'stand.webp';$('reaction').dataset.pose='stand';panel.className='task'+(step+1);$('stepTag').textContent='Задание '+(step+1)+' / 10';$('taskTitle').textContent=tasks[step][0];$('instruction').textContent=tasks[step][1];body.replaceChildren();body.scrollTop=0;writeState=null;checker=null;$('modal').hidden=false;switch(step){case 0:renderComponents();break;case 1:renderMatch();break;case 2:renderWrite(write3);break;case 3:renderWrite(write4);break;case 4:renderDigits();break;case 5:renderErrors();break;case 6:renderFix();break;case 7:renderChoices();break;case 8:renderWrite(write9,true);break;case 9:renderWrite(problems,true,true);break;}}
check.onclick=()=>{if(phase==='success'){complete();return;}if(phase==='answers'){phase='success';msg(true,'Всё верно!');check.textContent='Далее';$('backAnswer').hidden=true;$('skip').hidden=true;return;}if(writeState){showAnswers();return;}if(!checker)return;let r=checker();if(r===true){phase='success';msg(true,'Отлично! Зажжём огонь!');check.textContent='Далее';$('skip').hidden=true;}else if(r===null){msg(false,'Выполни все части задания.');}else msg(false,'Почти получилось! Исправь ошибки и попробуй ещё.');};
$('skip').onclick=()=>complete(true);
function renderComponents(){let grid=E('div','grid2'),all=[];for(const d of components){let tile=E('div','tile componentTile'),g=E('div','component-grid');for(const q of d.q)g.append(E('div','eq',q));for(let j=0;j<5;j++)g.append(E('div','arrow',j%2?'':'↓'));for(let j=0;j<5;j++){if(j%2){g.append(E('span'));continue;}let s=select(shuffle(groups[d.g]));s.setAttribute('aria-label','Компонент '+d.q[j]);s.onchange=()=>{s.classList.remove('wrong');clearFeedback()};g.append(s);all.push([s,groups[d.g][d.k[j/2]]]);}tile.append(g);grid.append(tile);}body.append(grid);checker=()=>{let complete=all.every(([s])=>s.value!=='');let ok=true;for(const [s,k] of all){if(s.value)ok=mark(s,s.value===k)&&ok;else ok=false;}return complete?ok:null;};}
function renderMatch(){let area=E('div','matcharea'),l=E('div','matchcol'),r=E('div','matchcol'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.id='connections';area.append(l,E('div'),r,svg);body.append(area);let links=Array(6).fill(-1),locked=new Set(),active=-1,rb=[],lb=[];function draw(){svg.replaceChildren();let base=area.getBoundingClientRect(),scale=base.width/area.clientWidth;links.forEach((v,i)=>{if(v<0)return;let a=lb[i].getBoundingClientRect(),b=rb[v].getBoundingClientRect(),line=document.createElementNS(svg.namespaceURI,'path');let x1=(a.right-base.left)/scale,y1=(a.top+a.height/2-base.top)/scale,x2=(b.left-base.left)/scale,y2=(b.top+b.height/2-base.top)/scale;line.setAttribute('d',`M${x1} ${y1} C${x1+75} ${y1},${x2-75} ${y2},${x2} ${y2}`);line.setAttribute('stroke',locked.has(i)?'#438450':'#b98640');line.setAttribute('stroke-width','4');line.setAttribute('fill','none');svg.append(line);});}terms.forEach((s,i)=>{let b=E('button','match',s);lb[i]=b;l.append(b);b.onclick=()=>{if(locked.has(i))return;active=i;lb.forEach((e,j)=>e.classList.toggle('active',j===i));clearFeedback();};});[4,0,5,2,3,1].forEach(i=>{let b=E('button','match right',rules[i]);rb[i]=b;r.append(b);b.onclick=()=>{if(active<0||b.disabled)return;let prev=links.indexOf(i);if(prev>=0&&!locked.has(prev))links[prev]=-1;links[active]=i;active=-1;lb.forEach(e=>e.classList.remove('active','wrong'));rb.forEach(e=>e.classList.remove('wrong'));draw();clearFeedback();};});requestAnimationFrame(draw);checker=()=>{let all=links.every(v=>v>=0),ok=true;links.forEach((v,i)=>{if(v<0){ok=false;return;}if(v===i){locked.add(i);mark(lb[i],true);mark(rb[v],true);}else{mark(lb[i],false);mark(rb[v],false);ok=false;}});draw();return all?ok:null;};}
function renderDigits(){let grid=E('div','grid2 digitgrid'),all=[];for(const [a,b,x,k] of digitData){let tile=E('div','tile digit-tile'),row=E('div','digit-row'),i=inputNum(1);i.classList.add('digit');i.setAttribute('aria-label','Пропущенная цифра: '+a+' пропуск '+b);row.append(E('span','',a),i,E('span','',b));tile.append(row,E('div','rootlabel','х = '+x));grid.append(tile);all.push([i,k]);}body.append(grid);checker=()=>{let allFilled=all.every(([i])=>i.value!==''),ok=true;all.forEach(([i,k])=>{if(i.value)ok=mark(i,i.value===k)&&ok;else ok=false;});return allFilled?ok:null;};}
function renderErrors(){let grid=E('div','grid2 errorgrid'),all=[];errData.forEach((d,i)=>{let tile=E('div','tile error-tile'),a={k:d.k,sel:-1,btn:[],locked:false};tile.append(E('div','label','Уравнение '+(i+1)));d.q.forEach((s,j)=>{if(j===3)tile.append(E('div','checklabel','Проверка:'));let b=E('button','line',s);a.btn.push(b);tile.append(b);b.onclick=()=>choose(j);});let b=E('button','line noerror','Ошибок нет');a.btn.push(b);tile.append(b);b.onclick=()=>choose(4);function choose(j){if(a.locked)return;a.sel=j;a.btn.forEach((x,k)=>{x.classList.toggle('selected',k===j);x.classList.remove('wrong');});clearFeedback();}all.push(a);grid.append(tile);});body.append(grid);checker=()=>{let filled=all.every(a=>a.sel>=0),ok=true;for(const a of all){if(a.sel<0){ok=false;continue;}let good=a.sel===a.k;mark(a.btn[a.sel],good,false);if(good){a.locked=true;a.btn.forEach(b=>b.disabled=true);}else ok=false;}return filled?ok:null;};}
function renderFix(){let grid=E('div','grid2 errorgrid'),all=[];fixData.forEach((d,i)=>{let tile=E('div','tile error-tile fix-tile'),a={d,opened:false,inputs:[],locked:false};grid.append(tile);all.push(a);function original(){tile.replaceChildren(E('div','label','Уравнение '+(i+1)));d.q.forEach((s,j)=>{let b=E('button','line',s);tile.append(b);b.onclick=()=>{if(j!==d.k){b.classList.add('wrong');msg(false,'Найди первую ошибочную строку.');return;}edit();};});}function edit(){a.opened=true;tile.replaceChildren(E('div','label','Уравнение '+(i+1)),E('div','fixrow',d.q[0]));if(d.k===1){let row=E('div','fixrow'),n1=inputNum(),op=select(['−',':','+','·'],'?'),n2=inputNum();n1.setAttribute('aria-label','Первое число');n2.setAttribute('aria-label','Второе число');op.setAttribute('aria-label','Знак действия');op.onchange=()=>{op.classList.remove('wrong');clearFeedback()};row.append(E('span','','х ='),n1,op,n2);tile.append(row);a.inputs.push(n1,op,n2);}else tile.append(E('div','fixrow',d.q[1]));let row=E('div','fixrow'),root=inputNum();root.setAttribute('aria-label','Корень уравнения');row.append(E('span','','х ='),root);tile.append(row);a.inputs.push(root);clearFeedback();}original();});body.append(grid);checker=()=>{let filled=all.every(a=>a.opened&&a.inputs.every(i=>i.value!=='')),ok=true;for(const a of all){if(!a.opened){ok=false;continue;}let exp=a.d.k===1?[...a.d.expr,a.d.root]:[a.d.root];let v=a.inputs.map(i=>i.value);if(a.d.swap&&v[0]==='18'&&v[1]==='+'&&v[2]==='27')exp=['18','+','27',a.d.root];let good=a.inputs.every((i,j)=>i.value===exp[j]);if(good){a.locked=true;a.inputs.forEach(i=>mark(i,true));}else{ok=false;a.inputs.forEach((i,j)=>{if(i.value)mark(i,i.value===exp[j],false);});}}return filled?ok:null;};}
function renderChoices(){let grid=E('div','grid2 choicegrid'),all=[];choices.forEach(([s,k])=>{let b=E('button','choice',s),a={b,k,sel:false,locked:false};b.setAttribute('aria-pressed','false');b.onclick=()=>{if(a.locked)return;a.sel=!a.sel;b.classList.toggle('selected',a.sel);b.classList.remove('wrong');b.setAttribute('aria-pressed',String(a.sel));clearFeedback();};grid.append(b);all.push(a);});body.append(grid);checker=()=>{if(!all.some(a=>a.sel))return null;let ok=true;for(const a of all){if(a.sel&&a.k){a.locked=true;mark(a.b,true);}else if(a.sel&&!a.k){mark(a.b,false,false);ok=false;}else if(!a.sel&&a.k)ok=false;}return ok;};}
const toolIcons={pen:'<path d="M4 20l5-1 11-11-4-4L5 15zM14 6l4 4"/>',eraser:'<path d="M4 14l9-10 7 6-9 10H8zM10 20h11"/>',undo:'<path d="M9 5l-6 6 6 6M3 11h11a6 6 0 010 12"/>',clear:'<path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 10v8M14 10v8"/>'};
function renderWrite(data,long=false,isProblem=false){check.textContent='Я выполнил!';let wrap=E('div'),tools=E('div','tools'),grid=E('div','writing-grid'+(long?' long':'')),state={data,isProblem,wrap,canvases:[],mode:'pen',active:null,history:[],answerView:null};writeState=state;wrap.append(tools,grid);body.append(wrap);function tool(id,label,fn){let b=E('button','tool'+(id==='pen'?' active':''));b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+toolIcons[id]+'</svg>';b.append(document.createTextNode(label));b.onclick=fn;tools.append(b);return b;}let pen=tool('pen','Ручка',()=>mode('pen')),eraser=tool('eraser','Ластик',()=>mode('eraser'));tool('undo','Отменить',()=>{let h=state.history.pop();if(h){let ctx=h.c.getContext('2d');ctx.putImageData(h.before,0,0);}});tool('clear','Очистить',()=>{let c=state.active;if(!c){msg(false,'Сначала выбери поле для очистки.');return;}save(c);c.getContext('2d').clearRect(0,0,c.width,c.height);});function mode(m){state.mode=m;pen.classList.toggle('active',m==='pen');eraser.classList.toggle('active',m==='eraser');state.canvases.forEach(c=>c.style.cursor=m==='pen'?'crosshair':'cell');}function save(c){if(state.history.length>=25)state.history.shift();state.history.push({c,before:c.getContext('2d').getImageData(0,0,c.width,c.height)});}
 data.forEach((d,i)=>{let tile=E('div','tile write-tile'+(isProblem?' problem-tile':'')),head=E('div',isProblem?'problem':'equation',isProblem?('Задача '+(i+1)+'. '+d[0]):d[0]),c=E('canvas','paper');c.setAttribute('aria-label','Поле для записи '+(i+1));c.tabIndex=0;c.width=1060;c.height=isProblem?560:long?360:308;tile.append(head,c);grid.append(tile);state.canvases.push(c);let drawing=false,pointer=null,prev=null,ctx=c.getContext('2d');function point(e){let r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height];}function style(){ctx.globalCompositeOperation=state.mode==='eraser'?'destination-out':'source-over';ctx.lineWidth=state.mode==='eraser'?36:5;ctx.strokeStyle=ctx.fillStyle='#174e93';ctx.lineCap=ctx.lineJoin='round';}function dot(p){style();ctx.beginPath();ctx.arc(p[0],p[1],ctx.lineWidth/2,0,Math.PI*2);ctx.fill();}c.onpointerdown=e=>{if(drawing||e.button>0)return;e.preventDefault();clearFeedback();state.active=c;state.canvases.forEach(z=>z.style.borderColor=z===c?'#3f79b1':'#92b0d1');save(c);drawing=true;pointer=e.pointerId;c.setPointerCapture(pointer);prev=point(e);dot(prev);};c.onpointermove=e=>{if(!drawing||e.pointerId!==pointer)return;e.preventDefault();let p=point(e);style();ctx.beginPath();ctx.moveTo(...prev);ctx.lineTo(...p);ctx.stroke();prev=p;};function stop(e){if(e.pointerId===pointer){drawing=false;pointer=null;ctx.globalCompositeOperation='source-over';}}c.onpointerup=stop;c.onpointercancel=stop;c.onlostpointercapture=stop;c.onfocus=()=>state.active=c;});state.active=state.canvases[0];}
function showAnswers(){let st=writeState;phase='answers';$('reaction').hidden=false;$('reactionImg').src=A+'stand.webp';$('reaction').dataset.pose='stand';$('feedback').textContent='';$('feedback').className='';$('instruction').textContent='Сравни свои записи с образцами. При необходимости вернись к решению.';st.wrap.hidden=true;let w=E('div','answerView'),note=E('p','answerNote','Самопроверка — сравни ход решения и ответ, а не только корень.'),grid=E('div','answerlayout');st.data.forEach((d,i)=>{let s=E('div','solution');s.append(E('span','soltag',st.isProblem?'Задача '+(i+1):'Уравнение '+(i+1)),document.createTextNode((st.isProblem?d.slice(1):d).join('\n')));grid.append(s);});w.append(note,grid);body.append(w);st.answerView=w;check.textContent='Всё верно!';$('backAnswer').hidden=false;$('backAnswer').onclick=()=>{w.remove();st.wrap.hidden=false;phase='task';$('instruction').textContent=tasks[step][1];check.textContent='Я выполнил!';$('backAnswer').hidden=true;body.scrollTop=0;};}
reset();display('cover');
