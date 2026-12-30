const $=s=>document.querySelector(s), main=$('main')
const paths={
 Prüfung:'M6 4H3v18h18V4h-3 M8 2h8v5H8z M7 14l3 3 7-7',
 Lernpfad:'M3 20l6-16 4 9 3-6 6 13z M7 10l2 2 2-2',
 Wissen:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 Wiederholen:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
 star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
 arrow:'M4 12h16m-6-6 6 6-6 6',
 flag:'M5 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0',
 chat:'M4 3h16q2 0 2 2v10q0 2-2 2H10l-6 4v-4q-2 0-2-2V5q0-2 2-2M7 10l3 3 6-6',
 set:'M9 3Q6 3 6 6v3q0 3-3 3 3 0 3 3v3q0 3 3 3M15 3q3 0 3 3v3q0 3 3 3-3 0-3 3v3q0 3-3 3',
 target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12 22 2m-1 5h-4V3',
 balance:'M12 3v18M6 21h12M3 6h18M5 6l-4 9q4 5 8 0zM19 6l-4 9q4 5 8 0z',
 brackets:'M7 3q-9 9 0 18M17 3q9 9 0 18M9 9l6 6M9 15l6-6',
 fraction:'M4 12h16M11 5l2-2v6M10 17q3-4 4 0l-4 4h5',
 square:'M3 9l11 11m0-11L3 20M16 5q3-5 5 0l-5 5h6',
 fork:'M12 22V13L4 5M4 12V5h7M13 5h7v7m0-7-8 8'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'
const motifs=['chat','set','target','balance','brackets','fraction','square','fork','flag']
const colors=['#1265da','#00876f','#7952cf','#be6911','#1365ce','#00826d','#804bca','#be5215','#c03662']
const tasks=kurs.flatMap(([title,level,note,data],i)=>data.trim().split('\n').map((row,j)=>{
 let [q,eq,key,hint,why]=row.split('|').map(s=>s.trim())
 let kind=key.startsWith('+')?'Mehrfachauswahl':key.startsWith('>')?'Reihenfolge':key.includes(';')?'Einzelauswahl':'Zahl eingeben'
 let items=key.replace(/^[+>]/,'').split(';'),answer=kind==='Mehrfachauswahl'?items.slice(0,2):kind==='Reihenfolge'?items:items.slice(0,1)
 if(kind==='Mehrfachauswahl')answer=items.slice(0,({12:3,15:4,22:5})[8*i+j]||2)
 return {i,j,q,eq,kind,items,answer,hint,why}
}))
let done=[],retry=[],last=0,queue,id,t,pick,opts,attempt,solved,mode
try{({done,retry,last}=JSON.parse(localStorage.gipfel1||'null')||{done,retry,last})}catch{}
function save(){
 try{localStorage.gipfel1=JSON.stringify({done,retry,last})}catch{$('#save').textContent='Speichern ist in diesem Browser gesperrt.'}
}
function topbar(active){
 $('nav').innerHTML=['Lernpfad','Wissen','Prüfung','Wiederholen'].map((v,i)=>`<button onclick="${['home','wissen','openExam','repeat'][i]}()" class="${active===[0,1,3,2][i]?'active':''}">${icon(v)}${v}${i===3&&retry.length?' ('+retry.length+')':''}</button>`).join('')
 $('#xp').innerHTML=icon('star')+done.length*10+' XP'
}
function page(html,active=0){topbar(active);main.innerHTML=html;scrollTo(0,0)}
const ids=i=>Array.from({length:8},(_,j)=>8*i+j)
const num=i=>String(i+1).padStart(2,'0')
const bar=(a,b)=>`<div class="track"><div style="width:${100*a/b}%"></div></div>`
function openExam(){location.href='pruefung.html'}
function home(){
 const next=done.length===72?0:!done.includes(last)?last:tasks.findIndex((_,i)=>!done.includes(i))
 page(`<section><div class="wrap"><small>${icon('flag')} ALGEBRA &nbsp; / &nbsp; LERNPFAD</small><h1>Gleichungen</h1><p>Vom ersten Einsetzen bis zur Gipfelprüfung.</p><button class="primary" onclick="start(${Math.floor(next/8)},${next})">${done.length===72?'Nochmals üben':done.length?'Weiterlernen':'Lernpfad starten'} ${icon('arrow')}</button><button class="soft examLink" onclick="openExam()">Prüfungsmodus</button></div></section>
 <div class="wrap"><div class="row heading"><h2>Deine Etappen</h2><div class="progress">${bar(done.length,72)} ${done.length} / 72 gelöst</div></div>
 <div class="grid">${kurs.map(([title,level],i)=>{
 const n=ids(i).filter(k=>done.includes(k)).length
 return `<button class="card" style="--tone:${colors[i]}" onclick="start(${i})"><div class="row"><span class="tile">${icon(motifs[i])}</span><span class="badge">${n===8?'✓ Geschafft':level}</span></div><small>ETAPPE ${num(i)}</small><div class="row"><b>${title}</b>${icon('arrow')}</div><div class="progress">${bar(n,8)} ${n} / 8</div></button>`
 }).join('')}</div></div>`)
}
function wissen(){page(`<article><h2>Wissen zum Nachschlagen</h2><p>Es gilt G = ℝ, sofern die Aufgabe keine andere Grundmenge nennt.</p>${kurs.map(([title,,note],i)=>`<details><summary>${num(i)} · ${title}</summary><p>${note}</p><button class="link" onclick="start(${i})">Etappe üben →</button></details>`).join('')}</article>`,1)}
function repeat(){
 page(`<article><h2>Wiederholen</h2><p>${retry.length?'Diese Aufgaben hast du beim ersten Versuch noch nicht gelöst. Schaffst du sie jetzt auf Anhieb?':'Deine Fehlerliste ist leer. Bei einem Fehler landet die Aufgabe hier, bis du sie auf Anhieb löst.'}</p>${retry.length?`<button class="primary" onclick="run([...retry],true)">Fehler üben (${retry.length}) →</button>`:''}<button class="soft" onclick="run(shuffle(tasks.map((_,k)=>k)).slice(0,8),true)">8 gemischte Aufgaben</button></article>`,2)
}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let r=Math.floor(Math.random()*(i+1));[a[i],a[r]]=[a[r],a[i]]}return a}
function start(i,k){
 const a=ids(i),first=k??a.find(x=>!done.includes(x))??a[0]
 run([first,...a.filter(x=>x!==first&&(!done.includes(x)||a.every(y=>done.includes(y))))],false)
}
let count,clean
function run(a,r){queue=a;mode=r;count=a.length;clean=0;show()}
function show(){
 id=queue[0];t=tasks[id];pick=[];attempt=0;solved=false
 if(!mode){last=id;save()}
 opts=shuffle(t.items)
 if(t.kind==='Reihenfolge'&&opts.join()===t.items.join())opts.reverse()
 page(`<article><div class="row"><button class="link" onclick="${mode?'repeat':'home'}()">← ${mode?'Wiederholen':'Lernpfad'}</button><b>${count-queue.length+1} / ${count}</b></div>${bar(count-queue.length,count)}
 <small>${num(t.i)} · ${kurs[t.i][0]} &nbsp; / &nbsp; ${t.kind}</small><h2>${t.q}</h2>${t.eq?`<div class="eq">${t.eq}</div>`:''}
 <form><div id="answers"></div><div id="feedback" role="status"></div><div class="actions"><button class="primary" id="check">Prüfen</button><button type="button" id="help" class="soft" onclick="hint()">Tipp</button></div></form>
 <details><summary>Merkwissen</summary><p>${kurs[t.i][2]}</p></details></article>`,mode?2:0)
 draw();$('form').onsubmit=e=>{e.preventDefault();solved?advance():check()}
}
function draw(){
 $('#answers').innerHTML=t.items.length===1?'<input aria-label="Antwort" autocomplete="off" placeholder="Exakte Zahl oder Bruch">':
 (t.kind==='Reihenfolge'?'<p>Tippe die Schritte der Reihe nach an. Erneutes Antippen entfernt einen Schritt.</p>':'')+opts.map((v,k)=>`<button type="button" aria-pressed="${pick.includes(v)}" class="option" onclick="choose(${k})"><span>${t.kind==='Reihenfolge'?pick.indexOf(v)+1||'–':pick.includes(v)?'✓':String.fromCharCode(65+k)}</span>${v}</button>`).join('')
}
function choose(k){
 let v=opts[k]
 if(t.kind==='Einzelauswahl')pick.splice(0,pick.length,v)
 else if(pick.includes(v))pick.splice(pick.indexOf(v),1)
 else pick.push(v)
 draw();$('#answers').dispatchEvent(new Event('change'));document.querySelectorAll('.option')[k].focus({preventScroll:true})
}
// Dezimalzahlen und Brüche ohne Rundung vergleichen.
function fraction(raw){
 const s=raw.trim().replace(/−/g,'-').replace(/,/g,'.').replace(/\s*\/\s*/g,'/')
 if(s.length>120 || !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/[+-]?\d+)?$/.test(s))return null
 const [a,b='1']=s.split('/')
 const digits=(a.split('.')[1]||'').length
 const den=BigInt(b)*10n**BigInt(digits)
 if(!den)return null
 const sign=den<0n?-1n:1n
 return [sign*BigInt(a.replace('.','')),sign*den]
}
// Polynome beider Seiten in absteigenden Potenzen, optional mit Nenner.
const probes={
 7:[[2,28],[48]],25:[[1,-8],[3]],26:[[-4,0],[20]],27:[[0,1,6,3],[7]],
 30:[[6,1],[4]],31:[[-3,4],[2,19]],38:[[-2,6,0],[-2,-4,80]],
 39:[[-3,6,0],[-3,-2,28]],46:[[0,6,-3,6],[0,3,-3,6]],47:[[0,7,-8,12],[0,1,-1,3]],
 54:[[18,-22,1],[18,0,-21]],55:[[-12,10],[16]]
}
function probe(n,d,id){
 function fmt(p,q){
  let a=p<0n?-p:p,b=q
  while(b)[a,b]=[b,a%b]
  return String(p/a)+(q===a?'':'/'+(q/a))
 }
 function side(c){
  const [a,b,k,den=1n]=[...Array(Math.max(0,3-c.length)).fill(0n),...c.map(BigInt)]
  return fmt(a*n*n+b*n*d+k*d*d,den*d*d)
 }
 const [left,right]=probes[id].map(side)
 return 'Probe mit '+fmt(n,d)+' ergibt links '+left+' und rechts '+right+'.'
}
function feedback(html,ok=false){
 const box=$('#feedback');box.className=ok?'ok':'notice';box.innerHTML=html
 $('.actions').scrollIntoView({block:'nearest'})
}
function hint(){feedback('<b>Tipp</b> · '+t.hint+(attempt?explain():''))}
function steps(key=id){
 return wege[key]?'<ol>'+wege[key].map(([label,line])=>`<li>${label}<br><strong>${line}</strong></li>`).join('')+'</ol>':''
}
function explain(){return `<details${attempt>1?' open':''}><summary>Fehler erklären</summary><p>${t.why}</p>${steps()}<b>Richtig ist</b> &nbsp; ${t.answer.join(t.kind==='Reihenfolge'?' → ':' und ')}</details>`}
function evaluateAnswer(id,pick,input){
 const t=tasks[id]
 let a=t.answer,v=pick[0],ok,reason=''
 if(t.items.length===1){
 const raw=input.trim()
 const variable=[7,62,63,71].includes(id)?'a':[25,26,27,30,31,38,39,46,47,54,55,65,66,67].includes(id)?'x':''
 const value=fraction(variable?raw.replace(new RegExp('^'+variable+'\\s*=\\s*','i'),''):raw)
 if(!value)return {ok:false,invalid:'Gib nur die gesuchte Zahl oder einen Bruch mit Nenner ungleich null ein.'}
 const [n,d]=value,[r,s]=fraction(a[0])
 ok=n*s===r*d
 if(n*s===-r*d&&r!==0n)reason='Der Betrag stimmt. Prüfe das Vorzeichen.'
 else if(n*r===s*d)reason='Du hast den Kehrwert. Prüfe, welche Zahl durch welche geteilt wird.'
 if(!ok&&probes[id])reason+=(reason?' ':'')+probe(n,d,id)
 }else{
 if(!pick.length)return {ok:false,invalid:'Wähle zuerst eine Antwort.'}
 if(t.kind==='Reihenfolge'){
 if(pick.length<a.length)return {ok:false,invalid:'Ordne noch alle übrigen Schritte ein.'}
 let k=a.findIndex((x,j)=>pick[j]!==x);ok=k===-1;reason='Prüfe Schritt '+(k+1)+'. '+(k>0?'Alle vorherigen Schritte stimmen.':id===14?'Beginne mit den positiven ganzen Zahlen.':'Beginne mit der Ausgangsgleichung.')
 }else{
 let wrong=pick.filter(x=>!a.includes(x)),missing=a.filter(x=>!pick.includes(x));ok=!wrong.length&&!missing.length
 if(t.kind==='Mehrfachauswahl')reason=wrong.length?'«'+wrong[0]+'» gehört nicht dazu.':'Alles Ausgewählte stimmt. '+(missing.length===1?'Es fehlt noch eine Antwort.':'Es fehlen noch '+missing.length+' Antworten.')
 else if(id===0)reason='Falsch wäre die Aussage nur, wenn links und rechts verschiedene Zahlen stünden.'
 else if(v.includes('{0}')||(id===21&&v==='∅'))reason='{0} enthält die Zahl null. ∅ enthält gar keinen Wert.'
 else if(id===33||id===35||id===42)reason='Das Minus wirkt auf jedes Glied der Klammer.'
 else if(id===49)reason='Beim Quadrieren entsteht ein gemischter Term. Multipliziere die Klammer mit sich selbst.'
 else if(id===69)reason='Eine Quadratwurzel ist immer nichtnegativ. Prüfe die rechte Seite.'
 }
 }
 return {ok,reason:ok?'':reason}
}
function check(){
 const {ok,reason,invalid}=evaluateAnswer(id,pick,$('#answers input')?.value)
 if(invalid)return feedback(invalid)
 if(!ok){
 attempt++;if(!retry.includes(id))retry.push(id);save();topbar(mode?2:0)
 feedback('<b>Noch nicht ganz.</b> '+reason+' '+t.hint+explain())
 $('#check').textContent='Erneut prüfen';$('#help').hidden=true;return
 }
 solved=true
 if(!attempt){clean++;retry=retry.filter(x=>x!==id)}
 let fresh=!done.includes(id);if(fresh)done.push(id)
 save();topbar(mode?2:0)
 document.querySelectorAll('#answers button,input').forEach(x=>x.disabled=true)
 $('#check').textContent=queue.length>1?'Weiter →':'Auswertung →';$('#help').hidden=true
 feedback('<b>'+(attempt?'Jetzt stimmt’s!':'Richtig!')+(fresh?' +10 XP':'')+'</b> '+t.why+(wege[id]?'<details><summary>Schritt für Schritt</summary>'+steps()+'</details>':''),true)
 $('#check').focus({preventScroll:true})
}
function advance(){
 queue.shift();if(queue.length)return show()
 let i=t.i
 page(`<article><small>✓ ${mode?'Training':kurs[i][0]} abgeschlossen</small><h2>${done.length===72?'Gipfel erreicht!':'Geschafft!'}</h2><p>Alle ${count} Aufgaben dieser Runde gelöst, davon ${clean} auf Anhieb. Insgesamt hast du ${done.length*10} XP gesammelt.</p>
 ${!mode&&i<8?`<button class="primary" onclick="start(${i+1})">Weiter zu ${kurs[i+1][0]} →</button>`:'<button class="primary" onclick="home()">Zum Lernpfad</button>'}
 ${retry.length?'<button class="soft" onclick="repeat()">Fehler wiederholen</button>':''}</article>`,mode?2:0)
}
if(!document.body.classList.contains('exam'))home()
