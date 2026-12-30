// Die Bibliothek und die eingebetteten Schriften werden erst beim Export geladen.
const pdfFiles=new Map()
function pdfScript(src){
 if(!pdfFiles.has(src))pdfFiles.set(src,new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.onload=resolve
  script.onerror=()=>{pdfFiles.delete(src);script.remove();reject(new Error(src))}
  script.src=src
  document.head.append(script)
 }))
 return pdfFiles.get(src)
}
async function downloadReport(session,scores,points){
 const name=$('#reportName').value.trim().normalize('NFC')
 const button=$('.download'),status=$('#reportStatus')
 if(!name||!session.sent)return
 button.disabled=true
 status.textContent='Das PDF wird erstellt …'
 try{
  await Promise.all(['pdf/jspdf.umd.min.js','pdf/fonts.js'].map(pdfScript))
  const date=session.date||new Date().toLocaleDateString('de-CH')
  const doc=createReport(session,scores,points,name,date)
  const filename=name.replace(/[^\p{L}\p{N}-]+/gu,'-').slice(0,70)
  doc.save('Gipfelmathe-'+filename+'-'+date.replace(/[^0-9.]/g,'-')+'.pdf')
  status.textContent='PDF erstellt. Der Name bleibt auf deinem Gerät.'
 }catch(error){
  console.error(error)
  status.textContent='PDF konnte nicht erstellt werden. Bitte versuche es erneut.'
 }finally{button.disabled=false}
}
function createReport(session,scores,points,name,date){
 const doc=new jspdf.jsPDF({unit:'pt',format:'a4',compress:true,putOnlyUsedFonts:true})
 for(const [style,data] of [['normal',pdfRegular],['bold',pdfBold]]){
  doc.addFileToVFS(style+'.ttf',data)
  doc.addFont(style+'.ttf','DejaVu',style)
 }
 doc.setProperties({title:'Gipfelmathe – Prüfungsauswertung'})
 const ink='#142E4E',blue='#195AC2',muted='#455F7C',green='#12634E',orange='#974612'
 const total=scores.length,margin=40,width=515
 let y=0
 function font(size,bold,color){
  doc.setFont('DejaVu',bold?'bold':'normal').setFontSize(size).setTextColor(color)
 }
 function text(value,x,baseline,size,bold=false,color=ink,align='left'){
  font(size,bold,color)
  doc.text(value,x,baseline,{align})
 }
 function lines(value,size,bold,max){
  font(size,bold,ink)
  return doc.splitTextToSize(value,max)
 }
 function heading(){
  text('Gipfelmathe',margin,40,14,true,blue)
  text('GLEICHUNGEN    /    PRÜFUNG',555,40,9,true,muted,'right')
  doc.setDrawColor('#C9D7E5').line(margin,52,555,52)
  y=75
 }
 heading()
 text('Prüfungsauswertung',margin,y+10,21,true)
 y+=36
 for(const line of lines(name,12,true,width)){text(line,margin,y,12,true);y+=17}
 text((session.date?'Abgabedatum':'Exportdatum')+'   '+date,margin,y,10,false,muted)
 y+=15
 doc.setFillColor('#EAF3FF').roundedRect(margin,y,width,62,8,8,'F')
 for(const [x,label,value] of [[55,'NOTE',swissGrade(points,total)],[222,'PUNKTE',points+' von '+total],[395,'ERGEBNIS',Math.round(100*points/total)+' %']]){
  text(label,x,y+20,9,true,muted)
  text(value,x,y+46,18,true,blue)
 }
 y+=81
 text('Note = 1 + 5 × (erreichte Punkte ÷ mögliche Punkte), auf eine Dezimalstelle gerundet.',margin,y,9,false,muted)
 y+=24
 session.rows.forEach((row,i)=>{
  const task=tasks[row.key],score=scores[i],color=score.ok?green:orange
  const status=score.ok?'Richtig':!complete(row)?'Offen':score.invalid?'Ungültig':'Falsch'
  const sep=task.kind==='Reihenfolge'?' → ':' und '
  const given=row.value.trim()||row.selected.join(sep)||'Keine Antwort'
  const block=[]
  function add(value,size=10,bold=false,tone=ink,space=4){
   lines(value,size,bold,width-24).forEach((line,k)=>block.push({line,size,bold,tone,gap:k?0:space}))
  }
  add(task.q,10.5,true)
  if(task.eq)add(task.eq,11,true,blue)
  add('Deine Antwort: '+given,10,false,muted)
  if(!score.ok){
   add('Lösung: '+task.answer.join(sep),10,true,green)
   if(complete(row)&&(score.invalid||score.reason))add(score.invalid||score.reason,10,false,orange)
   add(task.why)
   for(const [label,eq] of wege[row.key]||[]){
    add(label,9,false,muted,6)
    add(eq,10,true,ink,1)
   }
  }
  const height=34+block.reduce((sum,b)=>sum+b.gap+b.size*1.4,0)
  if(y+height>787){doc.addPage();heading()}
  doc.setFillColor(score.ok?'#EDF8F4':'#FFF2E2').roundedRect(margin,y,width,23,4,4,'F')
  text((i+1)+'.  '+kurs[task.i][0],52,y+15,10,true,color)
  text(status,543,y+15,10,true,color,'right')
  y+=24
  for(const b of block){
   y+=b.gap+b.size*1.4
   text(b.line,52,y-2,b.size,b.bold,b.tone)
  }
  y+=16
 })
 const pages=doc.getNumberOfPages()
 for(let i=1;i<=pages;i++){
  doc.setPage(i)
  doc.setDrawColor('#C9D7E5').line(margin,794,555,794)
  text(lines(name,9,false,320)[0],margin,813,9,false,muted)
  text(date+'     ·     Seite '+i+' / '+pages,555,813,9,false,muted,'right')
 }
 return doc
}
