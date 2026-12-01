(function(){
const $=s=>document.querySelector(s), LS=localStorage;
let lang=LS.lang||'ar', theme=LS.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
const T={
 ar:{brand:'موسوعة أنظمة تخطيط موارد المؤسسات',home:'الرئيسية',systems:'الأنظمة',compare:'مقارنة',workflow:'دليل سير العمل',favs:'المفضلة',sources:'المصادر',admin:'الإدارة',
  search:'ابحث بالكود أو بالاسم...',code:'الكود',nameEn:'الاسم بالإنجليزية',nameAr:'الاسم بالعربية',desc:'وصف الوظيفة',use:'طريقة الاستخدام',ver:'النظام والإصدار',rel:'الأكواد المرتبطة',
  steps:'خطوات الاستخدام',ex:'مثال عملي',err:'الأخطاء الشائعة',src:'المصادر',expl:'الشرح',codes:'كود',soon:'قيد الإعداد',ready:'متاح',noRes:'لا نتائج',
  intro:'مرجع تعليمي للأكواد والأوامر والوظائف في أنظمة ERP. مرجع فقط: لا يتصل بأي نظام حقيقي. كل كود مرتبط بمصدره، والأكواد المتاحة حاليًا مأخوذة من مصادر موثقة.',
  toCompare:'أضف للمقارنة',inCompare:'في المقارنة',cmpEmpty:'اختر كودين أو أكثر من صفحة أي كود (زر المقارنة).',clear:'مسح',
  xls:'تصدير Excel',pdf:'تصدير PDF',favEmpty:'لا مفضلة بعد. اضغط النجمة بجانب أي كود.',
  wfIntro:'تسلسل الأكواد في العمليات الشائعة. اضغط أي خطوة لفتح تفاصيلها.',
  adminNote:'لوحة الإدارة تحفظ التعديلات في متصفحك فقط (بدون خادم). صدّر ملف JSON لنقل التعديلات.',add:'إضافة/تعديل كود',save:'حفظ',exp:'تصدير JSON',imp:'استيراد JSON',reset:'مسح كل تعديلاتي',
  s4note:'كل نظام له الآن كود واحد على الأقل في كل قسم من الأقسام العشرة، لكنها تغطية أولية وليست قائمة كاملة. في Oracle EBS ثمانية أكواد بمسار قائمة موثق من Oracle، وكودان مؤكدان بالميزة من دليل Oracle دون ذكر مسار القائمة، وهو مذكور صراحة في صفحة الكود. أكواد ECC ليست ضمانًا للتوافق مع S/4HANA؛ راجع الإصدار والمصدر قبل الاستخدام.',
  back:'رجوع',mark:'مفضلة',gen:'بُني للمرجع فقط. تحقق من الأكواد في نظامك وإصدارك قبل الاستخدام الفعلي.',
  count:'عدد الأكواد',empty:'هذا القسم قيد الإعداد في هذه المكتبة.'},
 en:{brand:'ERP Encyclopedia',home:'Home',systems:'Systems',compare:'Compare',workflow:'Workflow guide',favs:'Favorites',sources:'Sources',admin:'Admin',
  search:'Search by code or name (Arabic/English)...',code:'Code',nameEn:'Process name (English)',nameAr:'Process name (Arabic)',desc:'Function',use:'How to use',ver:'System & version',rel:'Related codes',
  steps:'Usage steps',ex:'Practical example',err:'Common errors',src:'Sources',expl:'Explanation',codes:'codes',soon:'In preparation',ready:'Available',noRes:'No results',
  intro:'A reference for the codes, commands and functions used in ERP systems. Reference only: no connection to any real system. Every code links to its source; the codes available now come from documented sources.',
  toCompare:'Add to compare',inCompare:'In compare',cmpEmpty:'Pick two or more codes from any code page (Compare button).',clear:'Clear',
  xls:'Export Excel',pdf:'Export PDF',favEmpty:'No favorites yet. Tap the star next to any code.',
  wfIntro:'The order of codes in common processes. Click a step to open it.',
  adminNote:'The admin panel saves edits in this browser only (no server). Export JSON to move edits.',add:'Add / edit a code',save:'Save',exp:'Export JSON',imp:'Import JSON',reset:'Clear my edits',
  s4note:'Every system now has at least one code in each of the ten departments, but this is initial coverage, not a complete catalog. In Oracle EBS, eight codes carry a navigation path stated in Oracle documentation, and two are confirmed at feature level by Oracle documentation that does not state the menu path; each code page says which. ECC codes are not a guarantee of S/4HANA compatibility; check the release and source before use.',
  back:'Back',mark:'Favorite',gen:'For reference only. Verify codes in your own system and release before real use.',
  count:'Codes',empty:'This section is in preparation for this library.'}
};
const t=k=>T[lang][k]||k, L=(o,k)=>o[k+(lang==='ar'?'Ar':'En')]||o[k+'En'];
const D=ERP.depts, SYS=ERP.systems;
const ov=()=>JSON.parse(LS.erpEdits||'[]');
function entries(){const m=new Map();ERP.entries.forEach(e=>m.set(e.id,e));ov().forEach(e=>m.set(e.id,e));return [...m.values()]}
const byId=id=>entries().find(e=>e.id===id), sysOf=k=>SYS.find(s=>s.k===k), dOf=k=>D.find(d=>d.k===k);
const fav=()=>JSON.parse(LS.favs||'[]'), cmp=()=>JSON.parse(LS.cmp||'[]');
const setL=(k,v)=>LS[k]=JSON.stringify(v);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=s=>String(s||'').toLowerCase().replace(/[\u064B-\u065F\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').trim();
function apply(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.documentElement.dataset.theme=theme;
 $('#brandTxt').textContent=t('brand');$('#q').placeholder=t('search');$('#bLang').textContent=lang==='ar'?'EN':'عربي';
 $('#nav').innerHTML=[['#/',t('home')],['#/workflow',t('workflow')],['#/compare',t('compare')+' ('+cmp().length+')'],['#/favs',t('favs')+' ('+fav().length+')'],['#/sources',t('sources')],['#/admin',t('admin')]].map(([h,x])=>`<a href="${h}" class="${location.hash===h||(h==='#/'&&!location.hash)?'on':''}">${x}</a>`).join('');
 $('#foot').textContent=t('gen');}
function codeLink(c){const e=entries().find(x=>x.code===c);return e?`<a class="code" href="#/code/${encodeURIComponent(e.id)}">${esc(c)}</a>`:`<span class="code">${esc(c)}</span>`}
function starBtn(id){return `<button class="star" data-fav="${esc(id)}" title="${t('mark')}">${fav().includes(id)?'★':'☆'}</button>`}
function table(list,full){return `<div class="tw"><table><thead><tr><th></th><th>${t('code')}</th><th>${t('nameEn')}</th><th>${t('nameAr')}</th><th>${t('desc')}</th><th>${t('use')}</th><th>${t('ver')}</th><th>${t('rel')}</th></tr></thead><tbody>`+
 list.map(e=>`<tr><td>${starBtn(e.id)}</td><td><a class="code" href="#/code/${encodeURIComponent(e.id)}">${esc(e.code)}</a></td><td>${esc(e.en)}</td><td>${esc(e.ar)}</td><td>${esc(L(e,'d'))}</td><td>${esc(L(e,'u'))}</td><td>${esc(e.ver)}</td><td>${e.rel.map(codeLink).join(' ')}</td></tr>`).join('')+`</tbody></table></div>`}
const FLOWS=[
 {en:'Procure to Pay',ar:'من الطلب إلى الدفع',s:['ME51N','ME21N','MIGO','MIRO','F110']},
 {en:'Order to Cash',ar:'من أمر البيع إلى التحصيل',s:['VA01','VL01N','VF01','F-28']},
 {en:'Plan to Produce',ar:'من التخطيط إلى الإنتاج',s:['CS01','CA01','CR01','MD01N','CO01','CO11N','CO15']},
 {en:'Quality inspection',ar:'دورة الفحص',s:['QP01','QA01','QE01','QA32','QA03']},
 {en:'Bank statement to cash position',ar:'من كشف البنك إلى المركز النقدي',s:['FF_5','FEBAN','FF7A']},
 {en:'Warehouse movement',ar:'حركة المستودع',s:['LS01N','LT03','LT12','LX02']},
 {en:'Hire to payroll prep',ar:'من التعيين إلى تجهيز الرواتب',s:['PA40','PA30','PT60']}];
function view(){
 const h=decodeURIComponent(location.hash.slice(2)||''),p=h.split('/'),a=$('#app');apply();
 if(!h){const all=entries();a.innerHTML=`<h1>${t('brand')}</h1><p class="mut">${t('intro')}</p><h2>${t('systems')}</h2><div class="grid">`+SYS.map(s=>{const n=all.filter(e=>e.sys===s.k).length;return `<a class="card" href="#/sys/${s.k}"><div class="row"><b>${esc(L(s,''))||esc(s.en)}</b><span class="tag ${n?'':'soon'}">${n?n+' '+t('codes'):t('soon')}</span></div><div class="mut">${esc(s.vendor)}</div></a>`}).join('')+`</div><div class="note">${t('s4note')}</div>`;return}
 if(p[0]==='sys'){const s=sysOf(p[1]),all=entries().filter(e=>e.sys===s.k);
  if(!p[2]){a.innerHTML=`<div class="crumbs"><a href="#/">${t('home')}</a> / ${esc(s.en)}</div><h1>${esc(s.en)}</h1><div class="grid">`+D.map(d=>{const n=all.filter(e=>e.dept===d.k).length;return `<a class="card" href="#/sys/${s.k}/${d.k}"><div class="ic">${d.ic}</div><b>${esc(lang==='ar'?d.ar:d.en)}</b><span class="tag ${n?'':'soon'}">${n?n+' '+t('codes'):t('soon')}</span></a>`}).join('')+'</div>';return}
  const d=dOf(p[2]),l=all.filter(e=>e.dept===d.k);a.innerHTML=`<div class="crumbs"><a href="#/">${t('home')}</a> / <a href="#/sys/${s.k}">${esc(s.en)}</a> / ${esc(lang==='ar'?d.ar:d.en)}</div><h1>${d.ic} ${esc(lang==='ar'?d.ar:d.en)}</h1>`+(l.length?table(l):`<p class="mut">${t('empty')}</p>`);return}
 if(p[0]==='code'){const e=byId(p.slice(1).join('/'));if(!e){a.textContent=t('noRes');return}const d=dOf(e.dept),s=sysOf(e.sys),L2=(k)=>(lang==='ar'?e[k+'Ar']:e[k+'En'])||[];
  const ol=x=>`<ol>${(x||[]).map(i=>`<li>${esc(i)}</li>`).join('')}</ol>`,ul=x=>`<ul>${(x||[]).map(i=>`<li>${esc(i)}</li>`).join('')}</ul>`;
  const srcs=e.src.map(k=>ERP.sources.find(x=>x.k===k)).filter(Boolean);
  a.innerHTML=`<div class="crumbs"><a href="#/">${t('home')}</a> / <a href="#/sys/${s.k}">${esc(s.en)}</a> / <a href="#/sys/${s.k}/${d.k}">${esc(lang==='ar'?d.ar:d.en)}</a></div>
  <div class="row"><h1><span class="code">${esc(e.code)}</span></h1>${starBtn(e.id)}<button class="btn" data-cmp="${esc(e.id)}">${cmp().includes(e.id)?t('inCompare'):t('toCompare')}</button></div>
  <h2>${esc(lang==='ar'?e.ar:e.en)}</h2>
  <div class="box"><h3>${t('expl')}</h3><p>${esc(L(e,'d'))}</p><p><b>${t('use')}:</b> ${esc(L(e,'u'))}</p><p><b>${t('ver')}:</b> ${esc(e.ver)}</p></div>
  <div class="box"><h3>${t('steps')}</h3>${ol(L2('st'))}</div><div class="box"><h3>${t('ex')}</h3><p>${esc(L(e,'ex'))}</p></div>
  <div class="box"><h3>${t('err')}</h3>${ul(L2('er'))}</div>${ERP.tplHtml(e,lang)}<div class="box"><h3>${t('rel')}</h3><p>${e.rel.map(codeLink).join(' · ')}</p></div>
  <div class="box"><h3>${t('src')}</h3><ul>${srcs.map(x=>`<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)}</a></li>`).join('')}</ul></div>`;ERP.tplBind&&ERP.tplBind();return}
 if(p[0]==='compare'){const l=cmp().map(byId).filter(Boolean);
  if(!l.length){a.innerHTML=`<h1>${t('compare')}</h1><p class="mut">${t('cmpEmpty')}</p>`;return}
  const rows=[['code',e=>`<a class="code" href="#/code/${encodeURIComponent(e.id)}">${esc(e.code)}</a>`],['nameEn',e=>esc(e.en)],['nameAr',e=>esc(e.ar)],['desc',e=>esc(L(e,'d'))],['use',e=>esc(L(e,'u'))],['ver',e=>esc(e.ver)],['rel',e=>e.rel.map(codeLink).join(' ')]];
  a.innerHTML=`<h1>${t('compare')}</h1><button class="btn" id="clrC">${t('clear')}</button><div class="tw"><table><tbody>`+rows.map(([k,f])=>`<tr><th>${t(k)}</th>${l.map(e=>`<td>${f(e)}</td>`).join('')}</tr>`).join('')+'</tbody></table></div>';
  $('#clrC').onclick=()=>{setL('cmp',[]);view()};return}
 if(p[0]==='workflow'){a.innerHTML=`<h1>${t('workflow')}</h1><p class="mut">${t('wfIntro')}</p>`+FLOWS.map(f=>`<div class="box"><h3>${esc(lang==='ar'?f.ar:f.en)}</h3><div class="flow">`+f.s.map((c,i)=>{const e=entries().find(x=>x.code===c);return (i?'<span>→</span>':'')+`<a class="st" href="#/code/${encodeURIComponent(e?e.id:'')}"><span class="code">${c}</span><br><small>${e?esc(lang==='ar'?e.ar:e.en):''}</small></a>`}).join('')+'</div></div>').join('');return}
 if(p[0]==='favs'){const l=fav().map(byId).filter(Boolean);a.innerHTML=`<h1>${t('favs')}</h1>`+(l.length?`<div class="row noprint"><button class="btn p" id="xls">${t('xls')}</button><button class="btn p" id="pdf">${t('pdf')}</button></div>`+table(l):`<p class="mut">${t('favEmpty')}</p>`);
  if(l.length){$('#pdf').onclick=()=>print();$('#xls').onclick=()=>{const h=['Code','Name EN','Name AR','Description','Usage','System/Version','Related'];const rows=l.map(e=>[e.code,e.en,e.ar,e.dEn+' / '+e.dAr,e.uEn+' / '+e.uAr,e.ver,e.rel.join(', ')]);
   const html='<html><head><meta charset="utf-8"></head><body><table border="1"><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</table></body></html>';
   const u=URL.createObjectURL(new Blob(['\ufeff'+html],{type:'application/vnd.ms-excel'}));const A=document.createElement('a');A.href=u;A.download='erp-favorites.xls';A.click()}}return}
 if(p[0]==='sources'){a.innerHTML=`<h1>${t('sources')}</h1><div class="tw"><table><tbody>`+ERP.sources.map(x=>`<tr><td><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)}</a></td><td>${esc(x.type)}</td></tr>`).join('')+'</tbody></table></div>';return}
 if(p[0]==='admin'){const sel=(id,arr,f)=>`<select id="${id}">`+arr.map(x=>`<option value="${x.k}">${esc(f(x))}</option>`).join('')+'</select>';
  a.innerHTML=`<h1>${t('admin')}</h1><div class="note">${t('adminNote')}</div><div class="box"><h3>${t('add')}</h3><div class="row">${sel('aS',SYS,x=>x.en)}${sel('aD',D,x=>x.en)}<input type="text" id="aC" placeholder="${t('code')}"></div><div class="row" style="margin-top:8px"><input type="text" id="aEn" placeholder="${t('nameEn')}"><input type="text" id="aAr" placeholder="${t('nameAr')}"></div><div style="margin-top:8px"><input type="text" id="aDe" placeholder="${t('desc')}" style="width:100%"></div><div style="margin-top:8px"><input type="text" id="aU" placeholder="${t('use')}" style="width:100%"></div><div style="margin-top:8px"><input type="text" id="aV" placeholder="${t('ver')}" style="width:100%"></div><p><button class="btn p" id="aSv">${t('save')}</button></p></div>
  <div class="row"><button class="btn" id="aEx">${t('exp')}</button><label class="btn">${t('imp')}<input type="file" id="aIm" accept=".json" hidden></label><button class="btn" id="aRs">${t('reset')}</button></div><p class="mut">${ov().length}</p>`;
  $('#aSv').onclick=()=>{const c=$('#aC').value.trim();if(!c)return;const o=ov(),id=$('#aS').value+':'+c,n={id,sys:$('#aS').value,code:c,dept:$('#aD').value,en:$('#aEn').value,ar:$('#aAr').value,dEn:$('#aDe').value,dAr:$('#aDe').value,uEn:$('#aU').value,uAr:$('#aU').value,ver:$('#aV').value||'-',rel:[],src:[],stEn:[],stAr:[],exEn:'',exAr:'',erEn:[],erAr:[]};setL('erpEdits',o.filter(x=>x.id!==id).concat(n));view()};
  $('#aEx').onclick=()=>{const A=document.createElement('a');A.href=URL.createObjectURL(new Blob([JSON.stringify(ov(),null,1)],{type:'application/json'}));A.download='erp-edits.json';A.click()};
  $('#aIm').onchange=ev=>{const r=new FileReader();r.onload=()=>{try{setL('erpEdits',JSON.parse(r.result));view()}catch(e){}};r.readAsText(ev.target.files[0])};
  $('#aRs').onclick=()=>{delete LS.erpEdits;view()};return}
 a.textContent=t('noRes')}
document.addEventListener('click',ev=>{const f=ev.target.closest('[data-fav]'),c=ev.target.closest('[data-cmp]');
 if(f){const id=f.dataset.fav;let l=fav();l=l.includes(id)?l.filter(x=>x!==id):l.concat(id);setL('favs',l);view()}
 if(c){const id=c.dataset.cmp;let l=cmp();if(!l.includes(id))l=l.concat(id).slice(-4);setL('cmp',l);view()}
 if(!ev.target.closest('.search'))$('#sres').style.display='none'});
$('#q').addEventListener('input',()=>{const q=norm($('#q').value),r=$('#sres');if(!q){r.style.display='none';return}
 const res=entries().map(e=>{const hay=[e.code,e.en,e.ar,e.dEn,e.dAr].map(norm);let s=0;if(norm(e.code)===q)s=100;else if(norm(e.code).startsWith(q))s=80;else if(hay.slice(1,3).some(h=>h.includes(q)))s=60;else if(hay.slice(3).some(h=>h.includes(q)))s=30;return {e,s}}).filter(x=>x.s).sort((a,b)=>b.s-a.s).slice(0,12);
 r.innerHTML=res.length?res.map(({e})=>`<a href="#/code/${encodeURIComponent(e.id)}" onclick="document.getElementById('sres').style.display='none'"><span class="code">${esc(e.code)}</span> ${esc(lang==='ar'?e.ar:e.en)} <small class="mut">${esc(sysOf(e.sys).en)}</small></a>`).join(''):`<div style="padding:10px" class="mut">${t('noRes')}</div>`;r.style.display='block'});
$('#bLang').onclick=()=>{lang=lang==='ar'?'en':'ar';LS.lang=lang;view()};
$('#bTheme').onclick=()=>{theme=theme==='dark'?'light':'dark';LS.theme=theme;view()};
addEventListener('hashchange',()=>{view();scrollTo(0,0)});view();
})();
