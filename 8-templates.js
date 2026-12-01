(function(){
const H=(k,en,ar,v)=>({k,en,ar,v});
const C=(k,en,ar,t)=>({k,en,ar,t:t||'text'});
const TPL={
pr:{en:'Purchase Requisition',ar:'طلب شراء داخلي',
 h:[H('docno','Requisition No.','رقم الطلب','PR-2026-0001'),H('date','Date','التاريخ','2026-12-01'),H('dept','Requesting department','الإدارة الطالبة','Production'),H('plant','Plant','المصنع','Plant 01'),H('needby','Needed by','مطلوب بتاريخ','2026-12-15'),H('to','To (purchasing contact)','إلى (مسؤول المشتريات)','Purchasing Team'),H('from','From','من','Plant Manager')],
 c:[C('item','Material / description','الصنف / الوصف'),C('qty','Quantity','الكمية','num'),C('uom','Unit','الوحدة'),C('price','Est. unit price','سعر تقديري للوحدة','num')],
 r:[['Packing bags 50 kg','2000','pcs','0.45'],['Pallets (wooden)','100','pcs','8.50'],['Conveyor belt spare part','2','pcs','120.00']],cur:'USD',
 es:'Purchase requisition {docno} - {dept}',eb:'Hello {to},\n\nPlease find our purchase requisition {docno} dated {date} for {plant}.\nEstimated total: {total} {cur}. Needed by {needby}.\n\nLines:\n{lines}\n\nKind regards,\n{from}',
 as:'طلب شراء {docno} - {dept}',ab:'السلام عليكم {to}،\n\nمرفق طلب الشراء {docno} بتاريخ {date} للمصنع {plant}.\nالإجمالي التقديري: {total} {cur}، المطلوب بتاريخ {needby}.\n\nالبنود:\n{lines}\n\nمع التحية،\n{from}'},
po:{en:'Purchase Order',ar:'أمر شراء',
 h:[H('docno','PO No.','رقم أمر الشراء','PO-4500001'),H('date','Date','التاريخ','2026-12-01'),H('to','Vendor','المورد','Vendor Contact'),H('vendor','Vendor name','اسم المورد','Example Grain Trading Co.'),H('terms','Payment terms','شروط الدفع','30 days net'),H('delivery','Delivery date','تاريخ التسليم','2026-12-20'),H('incoterm','Incoterm / place','شرط التسليم','CIF Alexandria'),H('from','From','من','Purchasing Manager')],
 c:[C('item','Material / description','الصنف / الوصف'),C('qty','Quantity','الكمية','num'),C('uom','Unit','الوحدة'),C('price','Unit price','سعر الوحدة','num')],
 r:[['Yellow corn, feed grade','5000','MT','245.00'],['Soybean meal 46%','1000','MT','410.00']],cur:'USD',
 es:'Purchase order {docno} - {vendor}',eb:'Dear {to},\n\nPlease find purchase order {docno} dated {date}.\nTotal: {total} {cur}. Payment terms: {terms}. Delivery: {delivery}, {incoterm}.\n\nLines:\n{lines}\n\nPlease confirm receipt and delivery date.\n\nBest regards,\n{from}',
 as:'أمر شراء {docno} - {vendor}',ab:'السادة {vendor}،\n\nمرفق أمر الشراء {docno} بتاريخ {date}.\nالإجمالي: {total} {cur}. شروط الدفع: {terms}. التسليم: {delivery} ({incoterm}).\n\nالبنود:\n{lines}\n\nنرجو تأكيد الاستلام وموعد التسليم.\n\nمع التحية،\n{from}'},
gr:{en:'Goods Receipt',ar:'إذن استلام بضاعة',
 h:[H('docno','GR No.','رقم الاستلام','GR-5000001'),H('date','Posting date','تاريخ الترحيل','2026-12-20'),H('po','PO reference','مرجع أمر الشراء','PO-4500001'),H('vendor','Vendor','المورد','Example Grain Trading Co.'),H('loc','Storage location','موقع التخزين','Silo 3'),H('to','To','إلى','Purchasing Team'),H('from','Received by','استلمه','Warehouse Keeper')],
 c:[C('item','Material','الصنف'),C('ord','Ordered qty','الكمية المطلوبة','num'),C('qty','Received qty','الكمية المستلمة','num'),C('uom','Unit','الوحدة')],
 r:[['Yellow corn, feed grade','5000','4980','MT'],['Soybean meal 46%','1000','1000','MT']],cur:'',sum:'qty',
 es:'Goods receipt {docno} against {po}',eb:'Hello {to},\n\nGoods against {po} from {vendor} were received on {date} in {loc} (GR {docno}).\n\nReceived:\n{lines}\n\nPlease note any differences versus the order.\n\nRegards,\n{from}',
 as:'استلام بضاعة {docno} مقابل {po}',ab:'السلام عليكم {to}،\n\nتم استلام بضاعة {po} من {vendor} بتاريخ {date} في {loc} (استلام {docno}).\n\nالمستلم:\n{lines}\n\nيرجى ملاحظة أي فروق عن الأمر.\n\nمع التحية،\n{from}'},
vinv:{en:'Vendor Invoice Posting',ar:'ترحيل فاتورة مورد',
 h:[H('docno','Invoice No. (vendor)','رقم فاتورة المورد','INV-88231'),H('date','Invoice date','تاريخ الفاتورة','2026-12-21'),H('po','PO reference','مرجع أمر الشراء','PO-4500001'),H('vendor','Vendor','المورد','Example Grain Trading Co.'),H('due','Due date','تاريخ الاستحقاق','2027-01-20'),H('to','To (accounts payable)','إلى (الحسابات الدائنة)','Accounts Payable'),H('from','From','من','Purchasing')],
 c:[C('item','Description','الوصف'),C('qty','Quantity','الكمية','num'),C('uom','Unit','الوحدة'),C('price','Unit price','سعر الوحدة','num')],
 r:[['Yellow corn, feed grade','4980','MT','245.00'],['Soybean meal 46%','1000','MT','410.00']],cur:'USD',
 es:'Invoice {docno} from {vendor} for {po}',eb:'Hello {to},\n\nInvoice {docno} dated {date} from {vendor} matches {po}.\nTotal: {total} {cur}. Due {due}.\n\nLines:\n{lines}\n\nPlease post and schedule payment.\n\nRegards,\n{from}',
 as:'فاتورة {docno} من {vendor} لأمر {po}',ab:'السلام عليكم {to}،\n\nفاتورة {docno} بتاريخ {date} من {vendor} مطابقة لأمر {po}.\nالإجمالي: {total} {cur}، الاستحقاق {due}.\n\nالبنود:\n{lines}\n\nيرجى الترحيل وجدولة الدفع.\n\nمع التحية،\n{from}'},
so:{en:'Sales Order',ar:'أمر بيع',
 h:[H('docno','Order No.','رقم الأمر','SO-100001'),H('date','Date','التاريخ','2026-12-01'),H('to','Customer','العميل','Customer Contact'),H('customer','Customer name','اسم العميل','Example Feed Mill'),H('terms','Payment terms','شروط الدفع','14 days net'),H('delivery','Delivery date','تاريخ التسليم','2026-12-10'),H('place','Delivery place','مكان التسليم','Customer silo'),H('from','From','من','Sales Manager')],
 c:[C('item','Product','المنتج'),C('qty','Quantity','الكمية','num'),C('uom','Unit','الوحدة'),C('price','Unit price','سعر الوحدة','num')],
 r:[['Soybean meal 46%','100','MT','420.00'],['Wheat bran','50','MT','190.00']],cur:'USD',
 es:'Sales order confirmation {docno} - {customer}',eb:'Dear {to},\n\nThank you for your order. Sales order {docno} dated {date}:\n{lines}\n\nTotal: {total} {cur}. Payment terms: {terms}. Delivery: {delivery}, {place}.\n\nBest regards,\n{from}',
 as:'تأكيد أمر بيع {docno} - {customer}',ab:'السادة {customer}،\n\nشكرًا على طلبكم. أمر البيع {docno} بتاريخ {date}:\n{lines}\n\nالإجمالي: {total} {cur}. شروط الدفع: {terms}. التسليم: {delivery} ({place}).\n\nمع التحية،\n{from}'},
dn:{en:'Outbound Delivery Note',ar:'إذن تسليم / صرف',
 h:[H('docno','Delivery No.','رقم التسليم','DL-80001'),H('date','Delivery date','تاريخ التسليم','2026-12-10'),H('so','Sales order','أمر البيع','SO-100001'),H('customer','Customer','العميل','Example Feed Mill'),H('truck','Truck / plate','الشاحنة / اللوحة','ABC 1234'),H('to','To','إلى','Customer Contact'),H('from','From','من','Logistics')],
 c:[C('item','Product','المنتج'),C('qty','Delivered qty','الكمية المسلّمة','num'),C('uom','Unit','الوحدة')],
 r:[['Soybean meal 46%','100','MT'],['Wheat bran','50','MT']],cur:'',sum:'qty',
 es:'Delivery {docno} for order {so}',eb:'Hello {to},\n\nDelivery {docno} for order {so} leaves on {date} with truck {truck}:\n{lines}\n\nRegards,\n{from}',
 as:'تسليم {docno} لأمر {so}',ab:'السلام عليكم {to}،\n\nالتسليم {docno} لأمر {so} بتاريخ {date} بالشاحنة {truck}:\n{lines}\n\nمع التحية،\n{from}'},
cinv:{en:'Customer Invoice',ar:'فاتورة عميل',
 h:[H('docno','Invoice No.','رقم الفاتورة','INV-2026-0100'),H('date','Invoice date','تاريخ الفاتورة','2026-12-10'),H('so','Order / delivery ref.','مرجع الأمر/التسليم','SO-100001'),H('customer','Customer','العميل','Example Feed Mill'),H('due','Due date','تاريخ الاستحقاق','2026-12-24'),H('to','To','إلى','Customer Accounts'),H('from','From','من','Accounts Receivable')],
 c:[C('item','Description','الوصف'),C('qty','Quantity','الكمية','num'),C('uom','Unit','الوحدة'),C('price','Unit price','سعر الوحدة','num')],
 r:[['Soybean meal 46%','100','MT','420.00'],['Wheat bran','50','MT','190.00']],cur:'USD',
 es:'Invoice {docno} - {customer}',eb:'Dear {to},\n\nPlease find invoice {docno} dated {date} for {so}.\nTotal due: {total} {cur} by {due}.\n\nLines:\n{lines}\n\nThank you for your business.\n\nBest regards,\n{from}',
 as:'فاتورة {docno} - {customer}',ab:'السادة {customer}،\n\nمرفق الفاتورة {docno} بتاريخ {date} عن {so}.\nالمبلغ المستحق: {total} {cur} حتى {due}.\n\nالبنود:\n{lines}\n\nشكرًا لتعاملكم.\n\nمع التحية،\n{from}'},
pay:{en:'Payment Advice',ar:'إشعار دفع',
 h:[H('docno','Payment ref.','مرجع الدفع','PAY-7001'),H('date','Payment date','تاريخ الدفع','2026-12-22'),H('party','Paid to / received from','المدفوع له / المستلم منه','Example Grain Trading Co.'),H('bank','Bank account','الحساب البنكي','Main account'),H('to','To','إلى','Finance Contact'),H('from','From','من','Treasury')],
 c:[C('item','Invoice','الفاتورة'),C('qty','Amount','المبلغ','num')],
 r:[['INV-88231','1219800.00'],['INV-88240','410000.00']],cur:'USD',sum:'qty',
 es:'Payment advice {docno}',eb:'Hello {to},\n\nPayment {docno} was made on {date} from {bank} to {party}.\nTotal: {total} {cur}.\n\nInvoices:\n{lines}\n\nRegards,\n{from}',
 as:'إشعار دفع {docno}',ab:'السلام عليكم {to}،\n\nتم الدفع {docno} بتاريخ {date} من {bank} إلى {party}.\nالإجمالي: {total} {cur}.\n\nالفواتير:\n{lines}\n\nمع التحية،\n{from}'},
po2:{en:'Production Order',ar:'أمر إنتاج',
 h:[H('docno','Order No.','رقم الأمر','PRD-1000123'),H('date','Start date','تاريخ البدء','2026-12-02'),H('prod','Finished product','المنتج النهائي','Poultry feed mix'),H('qty','Planned qty (MT)','الكمية المخططة (طن)','5'),H('plant','Plant','المصنع','Plant 01'),H('to','To','إلى','Production Supervisor'),H('from','From','من','Planner')],
 c:[C('item','Component','المكوّن'),C('qty','Qty per order','الكمية للأمر','num'),C('uom','Unit','الوحدة')],
 r:[['Yellow corn','3.2','MT'],['Soybean meal 46%','1.4','MT'],['Premix','0.1','MT'],['Limestone','0.3','MT']],cur:'',sum:'qty',
 es:'Production order {docno} - {prod}',eb:'Hello {to},\n\nProduction order {docno} for {qty} MT of {prod} at {plant} starts {date}.\n\nComponents:\n{lines}\n\nRegards,\n{from}',
 as:'أمر إنتاج {docno} - {prod}',ab:'السلام عليكم {to}،\n\nأمر الإنتاج {docno} لإنتاج {qty} طن من {prod} في {plant} يبدأ {date}.\n\nالمكونات:\n{lines}\n\nمع التحية،\n{from}'},
qi:{en:'Quality Inspection Record',ar:'سجل فحص جودة',
 h:[H('docno','Inspection lot','دفعة الفحص','QL-900001'),H('date','Date','التاريخ','2026-12-20'),H('material','Material','الصنف','Yellow corn, feed grade'),H('batch','Batch / lot','التشغيلة','B-2026-1220'),H('to','To','إلى','Purchasing Team'),H('from','Inspector','الفاحص','QC Lab')],
 c:[C('item','Characteristic','الخاصية'),C('qty','Result','النتيجة','num'),C('uom','Unit / limit','الوحدة / الحد')],
 r:[['Moisture','13.5','% max 14.0'],['Protein','8.4','% min 8.0'],['Aflatoxin','4','ppb max 20']],cur:'',sum:'none',
 es:'Inspection result {docno} - {material}',eb:'Hello {to},\n\nInspection {docno} for {material} (batch {batch}) on {date}:\n{lines}\n\nRegards,\n{from}',
 as:'نتيجة فحص {docno} - {material}',ab:'السلام عليكم {to}،\n\nنتيجة الفحص {docno} للصنف {material} (تشغيلة {batch}) بتاريخ {date}:\n{lines}\n\nمع التحية،\n{from}'}
};
const ARV={"Accounts Payable": "الحسابات الدائنة", "Accounts Receivable": "الحسابات المدينة", "Aflatoxin": "الأفلاتوكسين", "CIF Alexandria": "CIF الإسكندرية", "Conveyor belt spare part": "قطعة غيار سير ناقل", "Customer Accounts": "حسابات العملاء", "Customer Contact": "مسؤول العميل", "Customer silo": "صومعة العميل", "Example Feed Mill": "مصنع أعلاف نموذجي", "Example Grain Trading Co.": "شركة حبوب نموذجية للتجارة", "Finance Contact": "مسؤول المالية", "Limestone": "الحجر الجيري", "Logistics": "اللوجستيات", "MT": "طن", "Main account": "الحساب الرئيسي", "Moisture": "الرطوبة", "Packing bags 50 kg": "شكاير تعبئة 50 كجم", "Pallets (wooden)": "طبليات خشبية", "Planner": "المخطط", "Plant 01": "مصنع 01", "Plant Manager": "مدير المصنع", "Poultry feed mix": "خلطة علف دواجن", "Premix": "بريمكس", "Production": "الإنتاج", "Production Supervisor": "مشرف الإنتاج", "Protein": "البروتين", "Purchasing": "المشتريات", "Purchasing Manager": "مدير المشتريات", "Purchasing Team": "فريق المشتريات", "QC Lab": "معمل الجودة", "Sales Manager": "مدير المبيعات", "Silo 3": "صومعة 3", "Soybean meal 46%": "كسب فول صويا 46%", "Treasury": "الخزينة", "Vendor Contact": "مسؤول المورد", "Warehouse Keeper": "أمين المستودع", "Wheat bran": "نخالة القمح", "Yellow corn": "ذرة صفراء", "Yellow corn, feed grade": "ذرة صفراء درجة أعلاف", "pcs": "قطعة", "ppb max 20": "بحد أقصى 20 ppb", "% max 14.0": "بحد أقصى 14.0%", "% min 8.0": "بحد أدنى 8.0%", "30 days net": "30 يومًا صافي", "14 days net": "14 يومًا صافي", "ABC 1234": "أ ب ج 1234"};
const MAP={ME51N:'pr',ME21N:'po',ME22N:'po',MIGO:'gr',MIRO:'vinv',FB60:'vinv',VA01:'so',VA02:'so',VL01N:'dn',VL02N:'dn',VF01:'cinv',FB70:'cinv','F-28':'pay','F-53':'pay',CO01:'po2',QA01:'qi',QE01:'qi'};
ERP.tplMap=MAP;ERP.TPL=TPL;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let cur=null;
ERP.tplKey=e=>e.tpl||MAP[e.code]||null;
ERP.tplHtml=(e,lang)=>{const k=ERP.tplKey(e);if(!k)return'';const t=TPL[k],a=lang==='ar',L=o=>a?o.ar:o.en;cur={k,lang};
 const T=a?{title:'نموذج جاهز',note:'نموذج عام للتعبئة، غير متصل بأي نظام ERP. غيّر الكميات والحقول وسيتحدث النص أدناه.',lines:'البنود',total:'الإجمالي',email:'نص الإيميل الجاهز',subj:'الموضوع',copy:'نسخ النص',print:'طباعة / PDF',add:'إضافة بند',csv:'تنزيل Excel'}:{title:'Ready template',note:'Generic fill-in template, not connected to any ERP. Change quantities and fields and the email text updates.',lines:'Lines',total:'Total',email:'Ready email text',subj:'Subject',copy:'Copy text',print:'Print / PDF',add:'Add line',csv:'Download Excel'};
 return `<div class="box tpl" id="tpl"><h3>📄 ${T.title}: ${esc(L(t))}</h3><div class="note">${T.note}</div><div class="hgrid">`+t.h.map(h=>`<label>${esc(L(h))}<input type="text" data-h="${h.k}" value="${esc(a?(ARV[h.v]||h.v):h.v)}"></label>`).join('')+`</div><div class="tw"><table id="tplT"><thead><tr>`+t.c.map(c=>`<th>${esc(L(c))}</th>`).join('')+(t.sum==='none'||t.sum==='qty'?'':`<th>${T.total}</th>`)+`<th></th></tr></thead><tbody>`+t.r.map(r=>row(t,r,a)).join('')+`</tbody></table></div><div class="row noprint"><button class="btn" id="tplAdd">${T.add}</button><span id="tplTot" class="code"></span></div>
 <h3>✉️ ${T.email}</h3><label>${T.subj}<input type="text" id="tplS" style="width:100%"></label><textarea id="tplB" style="min-height:220px;margin-top:8px"></textarea><div class="row noprint" style="margin-top:8px"><button class="btn p" id="tplCp">${T.copy}</button><button class="btn" id="tplPr">${T.print}</button><button class="btn" id="tplX">${T.csv}</button></div></div>`};
function row(t,r,a){const V=x=>a?(ARV[x]||x):x;return '<tr>'+t.c.map((c,i)=>`<td><input type="${c.t==='num'?'number':'text'}" step="any" data-c="${c.k}" value="${esc(V(r[i]??''))}"></td>`).join('')+(t.sum==='none'||t.sum==='qty'?'':'<td class="lt code"></td>')+'<td class="noprint"><button class="star" data-del>✕</button></td></tr>'}
ERP.tplBind=()=>{if(!cur||!document.getElementById('tpl'))return;const t=TPL[cur.k],a=cur.lang==='ar',root=document.getElementById('tpl'),tpl=a?t.ab:t.eb,sj=a?t.as:t.es;
 const fmt=n=>n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
 function calc(){const hv={};root.querySelectorAll('[data-h]').forEach(i=>hv[i.dataset.h]=i.value);let tot=0,lines=[];
  root.querySelectorAll('#tplT tbody tr').forEach((tr,n)=>{const v={};tr.querySelectorAll('[data-c]').forEach(i=>v[i.dataset.c]=i.value);
   let lt=0;if(t.sum==='qty')lt=+v.qty||0;else if(t.sum!=='none'&&'price' in v)lt=(+v.qty||0)*(+v.price||0);const c=tr.querySelector('.lt');if(c)c.textContent=fmt(lt);tot+=lt;
   lines.push((n+1)+'. '+t.c.map(c=>v[c.k]).filter(x=>x!=='').join(' | ')+(c?' = '+fmt(lt):''))});
  hv.total=t.sum==='none'?'':fmt(tot);hv.cur=t.cur;hv.lines=lines.join('\n');document.getElementById('tplTot').textContent=t.sum==='none'?'':fmt(tot)+' '+t.cur;
  const f=s=>s.replace(/\{(\w+)\}/g,(m,k)=>hv[k]??m);document.getElementById('tplS').value=f(sj);document.getElementById('tplB').value=f(tpl)}
 root.addEventListener('input',e=>{if(e.target.id!=='tplB'&&e.target.id!=='tplS')calc()});
 root.addEventListener('click',e=>{if(e.target.dataset.del!==undefined){e.target.closest('tr').remove();calc()}});
 document.getElementById('tplAdd').onclick=()=>{document.querySelector('#tplT tbody').insertAdjacentHTML('beforeend',row(t,t.c.map(()=>''),a));calc()};
 document.getElementById('tplCp').onclick=()=>{const x=document.getElementById('tplS').value+'\n\n'+document.getElementById('tplB').value;navigator.clipboard?navigator.clipboard.writeText(x):0;document.getElementById('tplCp').textContent='✓'};
 document.getElementById('tplPr').onclick=()=>print();
 document.getElementById('tplX').onclick=()=>{const rows=[t.c.map(c=>a?c.ar:c.en)];root.querySelectorAll('#tplT tbody tr').forEach(tr=>rows.push([...tr.querySelectorAll('[data-c]')].map(i=>i.value)));
  const html='<html><head><meta charset="utf-8"></head><body><table border="1">'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</table></body></html>';
  const A=document.createElement('a');A.href=URL.createObjectURL(new Blob(['\ufeff'+html],{type:'application/vnd.ms-excel'}));A.download=cur.k+'-template.xls';A.click()};
 calc()};
})();
