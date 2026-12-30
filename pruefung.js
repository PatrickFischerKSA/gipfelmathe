const storageKey='gipfel-pruefung-v1'
let exam=null
try{exam=JSON.parse(sessionStorage.getItem(storageKey))}catch{}
function persist(){
 try{
  if(exam)sessionStorage.setItem(storageKey,JSON.stringify(exam))
  else sessionStorage.removeItem(storageKey)
 }catch{$('#save').textContent='Speichern ist gesperrt. Lass diese Seite bis zur Abgabe geöffnet.'}
}
function leaveExam(){
 if(!exam||exam.sent||confirm('Prüfung verlassen? Im selben Tab kannst du später fortsetzen.'))location.href='index.html'
}
function screen(content){
 main.innerHTML='<article>'+content+'</article>'
 scrollTo(0,0)
}
function setup(){
 screen(`<small>${icon('Prüfung')} Gleichungen · 9 Etappen</small>
 <h2>Prüfungsmodus</h2>
 <p>Aus jeder Etappe bekommst du gleich viele zufällig ausgewählte Aufgaben. Wie lang soll deine Prüfung sein?</p>
 <div class="lengths">${[1,2,3].map(n=>`<button aria-pressed="${n===2}" onclick="selectLength(this)"><b>${9*n}</b> Aufgaben<span>${n} pro Etappe</span></button>`).join('')}</div>
 <p>Du kannst Aufgaben überspringen und Antworten ändern. Tipps und Lösungen bleiben bis zur Abgabe verborgen.</p>
 <p>Jede vollständig richtige Antwort gibt einen Punkt. Offene Aufgaben zählen null Punkte. Deine XP und deine Fehlerliste bleiben unverändert.</p>
 <button class="primary" onclick="beginExam()">Prüfung starten ${icon('arrow')}</button>`)
}
function selectLength(button){
 for(const b of document.querySelectorAll('.lengths button'))b.setAttribute('aria-pressed',b===button)
}
function beginExam(){
 const per=Number($('.lengths [aria-pressed=true] b').textContent)/9
 const keys=kurs.flatMap((_,i)=>shuffle(ids(i)).slice(0,per))
 exam={pos:0,sent:false,rows:keys.map(key=>{
  const task=tasks[key],options=task.items.length===1?[]:shuffle(task.items)
  if(task.kind==='Reihenfolge'&&options.every((x,i)=>x===task.items[i]))options.reverse()
  return {key,options,selected:[],value:''}
 })}
 go(0)
}
function complete(row){
 const task=tasks[row.key]
 if(task.items.length===1)return !!row.value.trim()
 return task.kind==='Reihenfolge'?row.selected.length===task.items.length:row.selected.length>0
}
function go(pos){
 exam.pos=pos
 persist()
 if(pos===exam.rows.length)return overview()
 const row=exam.rows[pos],total=exam.rows.length
 t=tasks[row.key];opts=row.options;pick=row.selected
 screen(`<div class="row"><b>Aufgabe ${pos+1} / ${total}</b><button class="link" onclick="go(${total})">Übersicht</button></div>
 ${bar(pos+1,total)}<small>${num(t.i)} · ${kurs[t.i][0]} &nbsp; / &nbsp; ${t.kind}</small>
 <h2>${t.q}</h2>${t.eq?`<div class="eq">${t.eq}</div>`:''}
 <form><div id="answers"></div><div class="row"><button type="button" class="link" ${pos?'':'disabled'} onclick="go(${pos-1})">← Zurück</button>
 <button class="primary">${pos===total-1?'Zur Übersicht':'Weiter'} →</button></div></form>`)
 draw()
 $('#answers').onchange=persist
 if($('#answers input')){
  const field=$('#answers input')
  field.value=row.value
  field.maxLength=120
  field.oninput=()=>{row.value=field.value;persist()}
 }
 $('form').onsubmit=e=>{e.preventDefault();go(pos+1)}
}
function overview(){
 const total=exam.rows.length,answered=exam.rows.filter(complete).length
 screen(`<small>Prüfungsmodus</small><h2>Vor der Abgabe</h2>
 <p>${answered} von ${total} Aufgaben beantwortet. ${answered===total?'Du kannst alle Antworten nochmals ansehen.':'Bei '+(total-answered)+' von '+total+' Aufgaben fehlt noch eine Antwort oder ein Teil der Reihenfolge.'}</p>
 <div class="overview">${exam.rows.map((r,i)=>`<button class="${complete(r)?'filled':''}" onclick="go(${i})">${i+1}<span>${complete(r)?'Beantwortet':'Offen'}</span></button>`).join('')}</div>
 <p>Wähle eine Nummer, um deine Antwort zu ändern. Nach der Abgabe ist das Ergebnis endgültig.</p>
 <button class="primary" onclick="submitExam()">Prüfung abgeben</button>
 <button class="soft" onclick="discard()">Abbrechen</button>`)
}
function discard(){
 if(confirm('Diese Prüfung ohne Auswertung löschen?')){exam=null;persist();setup()}
}
function submitExam(){
 if(!confirm('Prüfung jetzt verbindlich abgeben? Offene Aufgaben zählen null Punkte.'))return
 exam.date=new Date().toLocaleDateString('de-CH',{day:'2-digit',month:'2-digit',year:'numeric'})
 exam.sent=true
 persist()
 results()
}
function swissGrade(points,total){
 return (1+5*points/total).toFixed(1)
}
function results(){
 const scores=exam.rows.map(r=>evaluateAnswer(r.key,r.selected,r.value))
 const points=scores.filter(s=>s.ok).length,total=scores.length
 screen(`<small>Prüfung abgeschlossen</small><h2 id="grade">Note ${swissGrade(points,total)}</h2>
 <p><b>${points} von ${total} Punkten · ${Math.round(100*points/total)} %</b></p>
 ${bar(points,total)}
 <details><summary>Wie wird die Note berechnet?</summary><p>Note = 1 + 5 × (erreichte Punkte ÷ mögliche Punkte)</p>
 <p>1 + 5 × (${points} ÷ ${total}) ≈ ${swissGrade(points,total)}</p>
 <p>Die Note wird direkt aus den Punkten berechnet und auf eine Dezimalstelle gerundet. 60 % entsprechen der Note 4.0, 100 % der Note 6.0.</p></details>
 <p>${points===total?'Alles richtig! Du hast jede Etappe gemeistert.':'Hier siehst du deine Antworten und die Rechenwege. Aufgaben ohne Punkt sind aufgeklappt.'}</p>
 <form id="report">
 <label for="reportName">Name für die PDF-Auswertung</label>
 <input id="reportName" maxlength="80" autocomplete="off" required pattern=".*\\S.*" placeholder="Vorname und Nachname">
 <button class="download">${icon('Prüfung')} PDF herunterladen</button>
 <div role="status" id="reportStatus">Der Name wird nur für das PDF verwendet.</div>
 </form>
 <button class="primary" onclick="setup()">Neue Prüfung</button>
 ${points<total?'<button class="soft" onclick="toggleResults(this)">Nur Fehler zeigen</button>':''}
 <div class="review">${exam.rows.map((r,i)=>{
  const task=tasks[r.key],score=scores[i],sep=task.kind==='Reihenfolge'?' → ':' und '
  const label=score.ok?'Richtig':!complete(r)?'Offen':score.invalid?'Ungültig':'Falsch'
  return `<details class="${score.ok?'correct':'miss'}" ${score.ok?'':'open'}>
  <summary>${i+1}. ${kurs[task.i][0]} · ${label}</summary>
  <p><b>${task.q}</b></p>${task.eq?`<div class="eq">${task.eq}</div>`:''}
  <p>Deine Antwort · <span class="given"></span></p>
  <div class="${score.ok?'ok':'notice'}"><b>Lösung · ${task.answer.join(sep)}</b>
  ${!score.ok&&complete(r)&&(score.invalid||score.reason)?`<p>${score.invalid||score.reason}</p>`:''}
  <p>${task.why}</p>${steps(r.key)}</div></details>`
 }).join('')}</div><button class="primary" onclick="leaveExam()">Zum Lernpfad</button>`)
 $('#report').onsubmit=e=>{e.preventDefault();downloadReport(exam,scores,points)}
 document.querySelectorAll('.given').forEach((el,i)=>{
  const r=exam.rows[i]
  el.textContent=r.value.trim()||r.selected.join(tasks[r.key].kind==='Reihenfolge'?' → ':' und ')||'Keine Antwort'
 })
}
function toggleResults(button){
 const hidden=$('.review').classList.toggle('onlyErrors')
 button.textContent=hidden?'Alle anzeigen':'Nur Fehler zeigen'
}
if(!exam)setup()
else if(exam.sent)results()
else go(exam.pos)
