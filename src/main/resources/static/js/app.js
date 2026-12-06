const $=id=>document.getElementById(id);
const base='/api/v1/marks';
const modal=new bootstrap.Modal($('editor'));
let activePath='', activeLabel='All records', sequence=0;
const today=new Date(); $('examDate').max=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
function alertBox(message,type='success',target='alert'){
 const el=$(target); el.className='alert alert-'+type; el.textContent=message;
}
function clearAlert(target){$(target).className='';$(target).textContent='';}
async function api(path='',options={}){
 const res=await fetch(base+path,options);
 if(res.status===204)return null;
 const raw=await res.text(); let data;
 try{data=raw?JSON.parse(raw):null;}catch{throw new Error('Unexpected server response');}
 if(!res.ok)throw new Error(data?.errors?Object.entries(data.errors).map(([k,v])=>k+': '+v).join('; '):data?.message||'HTTP '+res.status);
 return data;
}
function renderTable(rows){
 $('rows').replaceChildren();
 if(!rows.length){const tr=$('rows').insertRow();const td=tr.insertCell();td.colSpan=6;td.textContent='No records found.';return;}
 for(const r of rows){
 const tr=$('rows').insertRow();
 for(const value of [r.usn,r.studentName,r.subject,r.marks,r.examDate])tr.insertCell().textContent=value;
 const actions=tr.insertCell();
 for(const [label,style,fn] of [['View','outline-secondary',()=>details(r.studentId)],['Edit','outline-primary',()=>edit(r.studentId)],['Delete','outline-danger',()=>remove(r.studentId)]]){
 const b=document.createElement('button');b.type='button';b.className='btn btn-sm btn-'+style+' me-2';b.textContent=label;b.addEventListener('click',fn);actions.append(b);}
 }
}
async function load(path=activePath,label=activeLabel){
 const token=++sequence;
 try{const rows=await api(path);if(token!==sequence)return;activePath=path;activeLabel=label;$('view').textContent=label;render(rows);}
 catch(e){if(token===sequence)alertBox(e.message,'danger');}
}
function openEditor(r={}){
 $('markForm').reset();clearAlert('formError');
 $('studentId').value=r.studentId??'';$('usn').value=r.usn??'';$('studentName').value=r.studentName??'';if(r.subject && !Array.from($('subject').options).some(o=>o.value===r.subject)) $('subject').add(new Option(r.subject,r.subject));$('subject').value=r.subject??'';$('marks').value=r.marks??'';$('examDate').value=r.examDate??$('examDate').max;
 $('editorTitle').textContent=r.studentId?'Edit record':'Add record';modal.show();
}
async function edit(id){try{openEditor(await api('/'+id));}catch(e){alertBox(e.message,'danger');}}
async function remove(id){if(!confirm('Delete record #'+id+'?'))return;try{await api('/'+id,{method:'DELETE'});alertBox('Record deleted.');await load();}catch(e){alertBox(e.message,'danger');}}
$('studentName').addEventListener('input', e=>{e.target.value=e.target.value.replace(/[^A-Za-z ]/g,'');});
$('usn').addEventListener('input', e=>{e.target.value=e.target.value.replace(/[^A-Za-z0-9]/g,'').toUpperCase();});
$('add').addEventListener('click',()=>openEditor());
$('markForm').addEventListener('submit',async e=>{
 e.preventDefault();clearAlert('formError');
 const id=$('studentId').value;
 const dto={usn:$('usn').value.trim().toUpperCase(),studentName:$('studentName').value.trim(),subject:$('subject').value.trim(),marks:Number($('marks').value),examDate:$('examDate').value};
 if(!dto.studentName||!dto.subject||!Number.isInteger(dto.marks)||dto.marks<0||dto.marks>100||!dto.examDate||dto.examDate>$('examDate').max){alertBox('Enter valid name, subject, marks and exam date.','danger','formError');return;}
 $('save').disabled=true;
 try{await api(id?'/'+id:'',{method:id?'PUT':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(dto)});modal.hide();alertBox(id?'Record updated.':'Record added.');await load('','All records');}
 catch(e){alertBox(e.message,'danger','formError');}finally{$('save').disabled=false;}
});
function report(form,route,key,input,label){
 $(form).addEventListener('submit',e=>{e.preventDefault();const value=$(input).value.trim();if(!value){alertBox('Enter a filter value.','danger');return;}clearAlert('alert');load('/reports/'+route+'?'+new URLSearchParams({[key]:value}),label+value);});
}
report('threshold','threshold','minMarks','minMarks','Marks ≥ ');
report('subjectFilter','subject','subject','filterSubject','Subject: ');
report('top','top','limit','limit','Top scorers: ');
$('reset').addEventListener('click',()=>{clearAlert('alert');for(const id of ['search','gradeFilter','fromDate','toDate'])$(id).value='';$('sort').value='default';load('','All records');});
let reportRows=[], visibleRows=[], page=1;
const pageSize=8;
function bars(id,items){
 const host=$(id);host.replaceChildren();
 if(!items.length){host.textContent='No data';return;}
 for(const item of items){
 const row=document.createElement('div');row.className='chart-row';
 const label=document.createElement('div');label.className='d-flex justify-content-between small';const name=document.createElement('span');name.textContent=item.label;const value=document.createElement('strong');value.textContent=item.value;label.append(name,value);
 const track=document.createElement('div');track.className='chart-track';const bar=document.createElement('div');bar.className='chart-fill '+item.color;bar.style.width=Math.max(0,Math.min(100,item.percent))+'%';track.append(bar);row.append(label,track);host.append(row);
 }
}
function render(rows){reportRows=rows;page=1;refresh();}
function refresh(){
 const q=$('search').value.trim().toLowerCase();
 visibleRows=reportRows.filter(r=>[r.usn,r.studentName,r.subject].some(v=>String(v).toLowerCase().includes(q)));
 const g=$('gradeFilter').value, from=$('fromDate').value, to=$('toDate').value;
 visibleRows=visibleRows.filter(r=>(!g||grade(r.marks)===g)&&(!from||r.examDate>=from)&&(!to||r.examDate<=to));
 const sort=$('sort').value;
 if(sort==='high')visibleRows.sort((a,b)=>b.marks-a.marks);
 if(sort==='low')visibleRows.sort((a,b)=>a.marks-b.marks);
 if(sort==='name')visibleRows.sort((a,b)=>a.studentName.localeCompare(b.studentName));
 if(sort==='date')visibleRows.sort((a,b)=>b.examDate.localeCompare(a.examDate));
 const n=visibleRows.length, pass=visibleRows.filter(r=>r.marks>=40).length;
 $('count').textContent=n;$('average').textContent=n?(visibleRows.reduce((a,r)=>a+r.marks,0)/n).toFixed(1):'—';
 $('highest').textContent=n?visibleRows.reduce((a,r)=>Math.max(a,r.marks),0):'—';
 $('passRate').textContent=n?(100*pass/n).toFixed(1)+'%':'—';$('failCount').textContent=n-pass;
 const bands=[[0,39,'Below 40','red'],[40,59,'40–59','amber'],[60,79,'60–79','blue'],[80,100,'80–100','green']];
 bars('distribution',bands.map(([lo,hi,label,color])=>{const value=visibleRows.filter(r=>r.marks>=lo&&r.marks<=hi).length;return {label,color,value,percent:n?100*value/n:0};}));
 const groups=new Map();for(const r of visibleRows){const key=r.subject.toLowerCase();const g=groups.get(key)||{label:r.subject,sum:0,n:0};g.sum+=r.marks;g.n++;groups.set(key,g);}
 bars('subjectsChart',[...groups.values()].map(g=>({label:g.label,value:(g.sum/g.n).toFixed(1),percent:g.sum/g.n,color:'purple'})).sort((a,b)=>b.percent-a.percent));
 advancedAnalytics(visibleRows);
 const pages=Math.max(1,Math.ceil(n/pageSize));page=Math.min(page,pages);
 renderTable(visibleRows.slice((page-1)*pageSize,page*pageSize));
 $('pageInfo').textContent=`${n?((page-1)*pageSize+1):0}–${Math.min(page*pageSize,n)} of ${n} records`;
 $('prev').disabled=page<=1;$('next').disabled=page>=pages;
}
$('search').addEventListener('input',()=>{page=1;refresh();});
$('sort').addEventListener('change',()=>{page=1;refresh();});
$('prev').addEventListener('click',()=>{page--;refresh();});
$('next').addEventListener('click',()=>{page++;refresh();});
$('export').addEventListener('click',()=>{
 const quote=v=>{let t=String(v);if(/^[=+@\\-\\t\\r]/.test(t))t="'"+t;return '"'+t.replaceAll('"','""')+'"';};
 const csv=[['USN','Student Name','Subject Name','Marks','Exam date'],...visibleRows.map(r=>[r.usn,r.studentName,r.subject,r.marks,r.examDate])].map(r=>r.map(quote).join(',')).join('\\r\\n');
 const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='student-marks-report.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
$('print').addEventListener('click',()=>{renderTable(visibleRows);window.print();refresh();});
function setTheme(dark){document.documentElement.setAttribute('data-bs-theme',dark?'dark':'light');$('theme').textContent=dark?'Light mode':'Dark mode';}
try{setTheme(localStorage.getItem('marks-theme')==='dark');}catch{setTheme(false);}
$('theme').addEventListener('click',()=>{const dark=document.documentElement.getAttribute('data-bs-theme')!=='dark';setTheme(dark);try{localStorage.setItem('marks-theme',dark?'dark':'light');}catch{}});
function grade(m){return m>=90?'A+':m>=80?'A':m>=70?'B':m>=60?'C':m>=40?'D':'F';}
for(const id of ['gradeFilter','fromDate','toDate'])$(id).addEventListener('change',()=>{page=1;refresh();});
function advancedAnalytics(rows){
 const leaders=$('leaders');leaders.replaceChildren();
 [...rows].sort((a,b)=>b.marks-a.marks||a.studentId-b.studentId).slice(0,5).forEach((r,i)=>{
 const el=document.createElement('div');el.className='leader-row';const rank=document.createElement('span');rank.className='rank';rank.textContent=['🥇','🥈','🥉','4','5'][i];const name=document.createElement('div');name.className='flex-grow-1';const strong=document.createElement('strong');strong.textContent=r.studentName;const sub=document.createElement('small');sub.className='d-block text-secondary';sub.textContent=r.subject;name.append(strong,sub);const score=document.createElement('strong');score.textContent=r.marks+'/100';el.append(rank,name,score);leaders.append(el);
 });
 if(!rows.length)leaders.textContent='No matching records.';
 const n=rows.length, low=rows.filter(r=>r.marks<40).length, excellent=rows.filter(r=>r.marks>=90).length;
 const avg=n?rows.reduce((a,r)=>a+r.marks,0)/n:0;
 const insights=$('insightList');insights.replaceChildren();
 for(const [label,value] of [['Excellent performance (90+)',excellent+' records'],['Needs academic support',low+' records'],['Class average',n?avg.toFixed(1)+'/100':'—'],['Unique student names',new Set(rows.map(r=>r.studentName.trim().toLowerCase())).size],['Subjects represented',new Set(rows.map(r=>r.subject.toLowerCase())).size]]){
 const el=document.createElement('div');el.className='insight-row';const a=document.createElement('span');a.textContent=label;const b=document.createElement('strong');b.textContent=value;el.append(a,b);insights.append(el);}
 bars('gradeChart',['A+','A','B','C','D','F'].map((label,i)=>{const value=rows.filter(r=>grade(r.marks)===label).length;return {label,value,percent:n?100*value/n:0,color:['green','green','blue','purple','amber','red'][i]};}));
 const months=new Map();for(const r of rows){const key=r.examDate.slice(0,7);const m=months.get(key)||{sum:0,n:0};m.sum+=r.marks;m.n++;months.set(key,m);}
 bars('monthChart',[...months.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([label,m])=>({label,value:(m.sum/m.n).toFixed(1),percent:m.sum/m.n,color:'blue'})));
}
const detailModal=new bootstrap.Modal($('details'));
async function details(id){
 try{const r=await api('/'+id);const host=$('detailBody');host.replaceChildren();
 const score=document.createElement('div');score.className='report-score';score.textContent=r.marks+'/100 · '+grade(r.marks);host.append(score);
 for(const [k,v] of [['USN',r.usn],['Student',r.studentName],['Subject',r.subject],['Exam date',r.examDate],['Result',r.marks>=40?'Pass':'Fail']]){const line=document.createElement('div');line.className='insight-row';const a=document.createElement('span');a.textContent=k;const b=document.createElement('strong');b.textContent=v;line.append(a,b);host.append(line);}
 detailModal.show();}catch(e){alertBox(e.message,'danger');}
}
load();
