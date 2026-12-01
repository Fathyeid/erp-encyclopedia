/* Expansion pack: fills the 10-department grid for the six non-SAP-ERP systems.
   Every entry is tied to a source registered here or already in the library. No invented codes. */
(function(){
const S=(k,name,url,type)=>ERP.sources.push({k,name,url,type});
S('vl06o','ERPyourself - VL06O Outbound Delivery Monitor (SAP t-code page)','https://www.erpyourself.net/en/sap-transaction-codes/VL06O.html','Reference site');
S('orinv','Oracle Fusion Cloud Inventory Management - Inventory Management Work Area (26d)','https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/famli/inventory-management-work-area.html','Official docs');
S('orwo','Oracle Fusion Cloud Manufacturing - Work Orders (26b)','https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/faumm/manage-work-orders.html','Official docs');
S('orqm','Oracle Fusion Cloud Manufacturing - How You Manage Inspections (26d)','https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faumf/how-you-manage-inspections.html','Official docs');
S('orhr','Oracle Fusion Cloud HCM - Hire an Employee','https://docs.oracle.com/en/cloud/saas/human-resources/fawhr/hire-an-employee.html','Official docs');
S('orcash','Oracle Fusion Cloud Cash Management - How You Manually Reconcile a Bank Statement (26d)','https://docs.oracle.com/en/cloud/saas/financials/26d/faofc/how-you-manually-reconcile-a-bank-statement.html','Official docs');
S('orship','Oracle Fusion Cloud Shipping - Shipments (26c)','https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26c/famlo/shipments.html','Official docs');
S('orpay','Oracle Fusion Cloud Financials - Using Payables Invoice to Pay (26b, PDF)','https://docs.oracle.com/en/cloud/saas/financials/26b/fappp/using-payables-invoice-to-pay.pdf','Official docs');
S('orproc','Oracle Fusion Cloud Procurement - Considerations for Purchase Order Creation (25c)','https://docs.oracle.com/en/cloud/saas/procurement/25c/oaprc/considerations-for-purchase-order-creation.html','Official docs');
S('dinv','Microsoft Learn - Inventory on-hand list (D365 SCM)','https://learn.microsoft.com/en-us/dynamics365/supply-chain/inventory/inventory-on-hand-list','Official docs');
S('dwork','Microsoft Learn - Work blocking and blocking reasons (D365 warehouse work)','https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/work-blocking-reasons','Official docs');
S('dload','Microsoft Learn - Plan loads and shipments by using the outbound load planning workbench','https://learn.microsoft.com/en-us/dynamics365/supply-chain/transportation/use-load-planning-workbench-plan-loads-shipments','Official docs');
S('dhr','Microsoft Learn - Personnel management workspace (D365 Human Resources)','https://learn.microsoft.com/en-us/dynamics365/human-resources/hr-personnel-personnel-management-workspace','Official docs');
S('dqual','Microsoft Learn - Quality orders (D365 SCM)','https://learn.microsoft.com/en-us/dynamics365/supply-chain/inventory/quality-orders','Official docs');
S('dbank','Microsoft Learn - Reconcile a bank account (D365 Finance)','https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/reconcile-bank-account','Official docs');
S('odship','Odoo 20.0 docs - Add a new delivery method','https://www.odoo.com/documentation/20.0/applications/inventory_and_mrp/inventory/shipping_receiving/setup_configuration/new_delivery_method.html','Official docs');
S('m3gls','Infor M3 - Enter Journal Voucher (GLS100)','https://docs.infor.com/m3udi/16.x/en-us/m3beud/finaccths/gls120.html','Official docs');
S('m3stock','Infor M3 - Display Stock Transaction History (MWS070)','https://docs.infor.com/m3udi/16.x/en-us/m3beud/scexechs/mws070.html','Official docs');
S('m3trans','Infor M3 - Transportation Management (deliveries, MWS010-MWS420, Warehouse MMS005)','https://docs.infor.com/m3udi/2026.08/en-us/m3beud/scexechs/htm1567528667440.html','Official docs');
S('m3ois','Infor M3 - Entering a Customer Order: Normal Order Entry (OIS100)','https://docs.infor.com/m3udi/2026.09/en-us/m3beud/slsmgmths/ois110.html','Official docs');
S('m3pms','Infor M3 - Work Center Schedule Manufacturing Order (PMS230)','https://docs.infor.com/m3udi/16.x/en-us/m3beud/manexechs/pms230.html','Official docs');
S('m3crs','Infor M3 - Define Employee Information in Time and Attendance (CRS530)','https://docs.infor.com/m3udi/latest/en-us/m3beud/manexechs/crs530.html','Official docs');
S('m3qms','Infor M3 - Quality Tests, Sets and Specifications (QMS210/QMS301)','https://docs.infor.com/m3udi/16.x/en-us/m3beud/manexechs/qms210.html','Official docs');
S('m3abs','Infor M3 - Automatic Bank Statement Reconciliation Processing (ABS185)','https://docs.infor.com/m3udi/16.x/en-us/m3beud/finaccths/abs185.html','Official docs');
S('nsbill','NetSuite Help - Entering a Vendor Bill','https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_161968486146.html','Official docs');
S('nstrf','NetSuite Help - Basic Inventory Transfers','https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_4660882963.html','Official docs');
S('nsso','NetSuite Help - Entering Sales Orders','https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/bridgehead_1508339413.html','Official docs');
S('nsful','NetSuite Help - Fulfilling Orders Individually','https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_4576030995.html','Official docs');
S('nswork','NetSuite Help - Entering a Work Order','https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_161538823664.html','Official docs');
S('nsemp','NetSuite Help - Adding an Employee','https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N894212.html','Official docs');
S('nsqi','NetSuite Help - Creating a Quality Inspection','https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_0516021348.html','Official docs');
S('nsbank','NetSuite Help - Reconciling Bank and Credit Card Statements','https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_20260810009.html','Official docs');

// Inline SVG icons: emoji glyphs render as boxes on systems without an emoji font.
const IC={
proc:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/><path d="M2 3h3l2.6 11.2h11.2L21 7H6"/></svg>',
fin:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 12h.01M18 12h.01"/></svg>',
inv:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/></svg>',
wm:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 21V9l10-5 10 5v12"/><path d="M6 21v-6h5v6M14 21v-6h4v6"/></svg>',
sd:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg>',
log:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 7h11v9H2z"/><path d="M13 10h4l4 3.5V16h-8z"/><circle cx="6" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg>',
prod:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1"/></svg>',
hr:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16.5 5.6a3 3 0 0 1 0 5.6M18 14.4c2.1.6 3.5 2.3 3.5 5.6"/></svg>',
qm:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.4l2.6 2.6L16 9.6"/></svg>',
tr:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9.5 12 4l9 5.5"/><path d="M5 21h14M6.5 21V11M11 21V11M13 21V11M17.5 21V11"/></svg>'};
ERP.depts.forEach(function(d){ if(IC[d.k]) d.ic=IC[d.k]; });
// The Infor LN purchase-order code was filed under the Infor M3 system; M3 procurement is covered by PPS200.
ERP.entries=ERP.entries.filter(function(e){return e.id.indexOf('infor:tdpur4100m000')!==0;});
const V_S4='SAP S/4HANA (classic GUI; verify release and compatibility scope)';
const V_OR='Oracle Fusion Cloud (per Oracle docs 26b-26d)';
const V_D='Dynamics 365 Supply Chain Management / Finance (per Microsoft Learn)';
const V_OD='Odoo 20.0 (per official documentation; menus can differ by version and installed apps)';
const V_M3='Infor M3 (per M3 Business Engine user documentation)';
const V_NS='NetSuite (per NetSuite Applications Suite help)';
// ---------- SAP S/4HANA: fills fin, inv, wm, log, hr, qm ----------
E('s4','FB50','fin',['Post G/L Account Document','ترحيل مستند حساب عام'],
['Posts a journal entry directly to general ledger accounts, for accruals, corrections and reclassifications that do not come from a subledger.','يرحّل قيدًا محاسبيًا مباشرة على حسابات الأستاذ العام، للاستحقاقات والتصحيحات وإعادة التصنيف التي لا تأتي من دفتر مساعد.'],
['Use it for month-end accruals, reclassifications and corrections when no purchase or sales document exists.','يُستخدم لاستحقاقات نهاية الشهر وإعادة التصنيف والتصحيحات عند عدم وجود مستند شراء أو بيع.'],
V_S4,['FB60','MIRO'],['sapfi'],
[['Open FB50 and enter company code, document date, posting date and currency.','Enter the line items with G/L account, debit or credit amount, cost center or profit center, and a line text.','Check the document balance, simulate if needed, then post.','Note the document number for the reconciliation file.'],
['افتح FB50 وأدخل كود الشركة وتاريخ المستند وتاريخ الترحيل والعملة.','أدخل بنود القيد بحساب الأستاذ والمبلغ مدينًا أو دائنًا ومركز التكلفة أو مركز الربح ونص البند.','راجع توازن المستند، ونفّذ المحاكاة عند الحاجة، ثم رحّل.','سجّل رقم المستند لملف المطابقة.']],
['December electricity accrual: debit 6100 Utilities 12,000 EGP, credit 2100 Accrued liabilities 12,000 EGP, posting date 2026-12-31.','استحقاق كهرباء ديسمبر: مدين 6100 مرافق 12,000 جنيه، دائن 2100 مصروفات مستحقة 12,000 جنيه، بتاريخ ترحيل 2026-12-31.'],
[['Account is not defined in company code: the G/L account exists in the chart of accounts but is not created for this company code.','Posting period is not open: the period control for the posting date blocks entry.','Document is not balanced: debit and credit totals differ.'],
['الحساب غير معرّف في كود الشركة: الحساب موجود في دليل الحسابات لكنه غير مُنشأ لكود الشركة هذا.','فترة الترحيل غير مفتوحة: ضبط الفترات يمنع الترحيل في تاريخ المستند.','المستند غير متوازن: إجمالي المدين لا يساوي إجمالي الدائن.']]);
E('s4','MMBE','inv',['Stock Overview','نظرة عامة على المخزون'],
['Shows the stock of one material across plants, storage locations, batches and special stock types, with the stock values behind each quantity.','يعرض مخزون صنف واحد عبر المصانع ومواقع التخزين والتشغيلات وأنواع المخزون الخاصة، مع القيم وراء كل كمية.'],
['Use it before promising a delivery date, before ordering, and when a stock figure in a report needs to be explained.','يُستخدم قبل الوعد بموعد تسليم وقبل الشراء وعند الحاجة لتفسير رقم مخزون في تقرير.'],
V_S4,['MIGO','MD01N'],['sapfi'],
[['Open MMBE and enter the material number.','Choose the plant, and narrow by storage location or batch if needed.','Execute and expand the stock type rows: unrestricted, quality inspection, blocked, reserved.','Drill into a row to see the documents behind the quantity.'],
['افتح MMBE وأدخل رقم الصنف.','اختر المصنع، وضيّق النطاق بموقع التخزين أو التشغيلة عند الحاجة.','نفّذ ووسّع صفوف أنواع المخزون: متاح، تحت الفحص، محجوز، مخصص.','تعمّق في الصف لعرض المستندات التي تكوّن الكمية.']],
['Material 100-200 at Plant 01: 1,250 MT unrestricted, 300 MT in quality inspection, 50 MT blocked.','الصنف 100-200 في المصنع 01: 1,250 طن متاح، 300 طن تحت الفحص، 50 طن محجوز.'],
[['Material not maintained for plant: the material master has no view for this plant.','No stock exists: the material is valid but has no quant in this plant or storage location.','Missing plant authorization hides part of the stock picture.'],
['الصنف غير مُنشأ للمصنع: لا يوجد عرض لبيانات الصنف لهذا المصنع.','لا يوجد مخزون: الصنف صالح لكن لا توجد كمية في هذا المصنع أو موقع التخزين.','نقص صلاحية المصنع يخفي جزءًا من صورة المخزون.']]);
E('s4','LT01','wm',['Create Transfer Order (WM)','إنشاء أمر تحويل (إدارة المستودعات)'],
['Creates a warehouse management transfer order that moves a quantity from one storage bin to another inside a warehouse-managed storage location.','ينشئ أمر تحويل في إدارة المستودعات ينقل كمية من موقع تخزين إلى آخر داخل موقع تخزين مُدار بمستودع.'],
['Use it for putaway, internal moves, bin replenishment and corrections after a physical count.','يُستخدم للتخزين الداخلي والتحويلات الداخلية وتغذية المواقع وتصحيحات الجرد الفعلي.'],
V_S4,['MIGO','MMBE'],['netraywm'],
[['Open LT01 and enter the warehouse number and the movement type (for example 999 for an internal warehouse transfer).','Enter the source storage type and bin, the material, and the quantity to move.','Enter the destination storage type and bin, then save to create and confirm the transfer order.','Check the resulting quant in MMBE.'],
['افتح LT01 وأدخل رقم المستودع ونوع الحركة (مثلاً 999 للتحويل الداخلي).','أدخل نوع وموقع التخزين المصدر والصنف والكمية المطلوب نقلها.','أدخل نوع وموقع التخزين الهدف ثم احفظ لإنشاء أمر التحويل وتأكيده.','راجع الكمية الناتجة في MMBE.']],
['Move 20 pallets of material 100-200 from storage type 001, bin A-01 to storage type 002, bin B-07 using movement type 999.','نقل 20 طبلية من الصنف 100-200 من نوع التخزين 001 الموقع A-01 إلى نوع التخزين 002 الموقع B-07 بنوع الحركة 999.'],
[['Storage bin is blocked for stock placement: the destination bin has a block indicator.','Insufficient stock in the source bin: the quant is smaller than the requested quantity.','Movement type not allowed for this warehouse number.'],
['موقع التخزين محجوز ضد الإيداع: مؤشر الحجب مفعّل على الموقع الهدف.','المخزون في الموقع المصدر غير كافٍ: الكمية المتاحة أقل من المطلوب.','نوع الحركة غير مسموح لرقم المستودع هذا.']]);
E('s4','VL06O','log',['Outbound Delivery Monitor','مراقبة إذون الصرف'],
['A worklist of outbound deliveries that still need picking, loading, goods issue or transportation planning, and of those already processed.','قائمة عمل لإذون الصرف التي تحتاج التقاطًا أو تحميلًا أو صرفًا أو تخطيط نقل، وللتي تمت معالجتها.'],
['Use it to process deliveries in bulk at the end of the shipping day instead of opening them one by one.','يُستخدم لمعالجة الإذون بالجملة في نهاية يوم الشحن بدلًا من فتحها واحدًا واحدًا.'],
V_S4,['VL01N','VL02N'],['vl06o'],
[['Open VL06O and choose the function you need: for picking, for goods issue, for loading, or general.','Enter selection criteria such as shipping point, delivery date range and delivery type.','Execute and review the resulting worklist.','Select the deliveries and run the follow-on action, for example post goods issue.'],
['افتح VL06O واختر الوظيفة المطلوبة: للالتقاط أو للصرف أو للتحميل أو عرض عام.','أدخل معايير الاختيار مثل نقطة الشحن ونطاق تاريخ التسليم ونوع الإذن.','نفّذ وراجع قائمة العمل الناتجة.','اختر الإذون ونفّذ الإجراء التالي مثل ترحيل صرف البضاعة.']],
['Shipping point 1000, deliveries due 2026-12-01: the monitor lists 14 deliveries; 12 are ready and goods issue is posted for them in one step.','نقطة الشحن 1000، الإذون المستحقة 2026-12-01: تعرض القائمة 14 إذنًا، 12 منها جاهزة وتم ترحيل صرف البضاعة لها في خطوة واحدة.'],
[['Delivery is not due for goods issue: the delivery date or the picking status blocks the posting.','No authorization for the delivery object: the user role lacks VL authorizations.','Plant or shipping point not determined for the delivery.'],
['الإذن غير مستحق للصرف: تاريخ التسليم أو حالة الالتقاط تمنع الترحيل.','لا توجد صلاحية لكائن الإذن: دور المستخدم يفتقد صلاحيات VL.','لم يتم تحديد المصنع أو نقطة الشحن للإذن.']]);
E('s4','PA30','hr',['Maintain HR Master Data','صيانة بيانات الموظفين الأساسية'],
['Maintains employee master data through infotypes: personal data, organizational assignment, pay, working time, absences and bank details.','يصون بيانات الموظف الأساسية عبر أنواع المعلومات: البيانات الشخصية والتوزيع التنظيمي والأجر ووقت العمل والغياب والبيانات البنكية.'],
['Use it to hire, transfer, change pay, record absences and update employee data with a validity date.','يُستخدم للتعيين والنقل وتعديل الأجر وتسجيل الغياب وتحديث بيانات الموظف بتاريخ سريان.'],
V_S4,['FB50'],['pathlock'],
[['Open PA30 and enter the personnel number.','Choose the infotype you need, for example 0002 personal data, 0001 organizational assignment or 0008 basic pay.','Choose create, copy or change and enter the validity start date.','Enter the new values and save; the previous record is delimited automatically.'],
['افتح PA30 وأدخل الرقم الوظيفي.','اختر نوع المعلومات المطلوب، مثل 0002 البيانات الشخصية أو 0001 التوزيع التنظيمي أو 0008 الأجر الأساسي.','اختر إنشاء أو نسخ أو تعديل وأدخل تاريخ بداية السريان.','أدخل القيم الجديدة واحفظ؛ يُحدّد السجل السابق تلقائيًا.']],
['Employee 00012345: infotype 0008 basic pay raised from 12,000 to 13,500 EGP effective 2027-01-01.','الموظف 00012345: رفع الأجر الأساسي في نوع المعلومات 0008 من 12,000 إلى 13,500 جنيه بدءًا من 2027-01-01.'],
[['Personnel number does not exist: check the number and the hiring action behind it.','Infotype not planned for this date: the time constraint or entry date blocks the record.','No authorization for this infotype: the HR authorization profile excludes it.'],
['الرقم الوظيفي غير موجود: راجع الرقم وإجراء التعيين المرتبط به.','نوع المعلومات غير مخطط لهذا التاريخ: قيد الوقت أو تاريخ الدخول يمنع السجل.','لا توجد صلاحية لنوع المعلومات: ملف صلاحيات الموارد البشرية يستبعده.']]);
E('s4','QA01','qm',['Create Inspection Lot','إنشاء دفعة فحص'],
['Creates an inspection lot for goods receipt, production or delivery so that inspection results can be recorded and a usage decision taken.','ينشئ دفعة فحص لاستلام بضاعة أو إنتاج أو تسليم بحيث يمكن تسجيل نتائج الفحص واتخاذ قرار الاستخدام.'],
['Use it when material must be inspected before it is released to unrestricted stock or shipped to a customer.','يُستخدم عندما يجب فحص الصنف قبل إطلاقه للمخزون المتاح أو شحنه للعميل.'],
V_S4,['MIGO','QE01','QA11'],['pathlock'],
[['Open QA01 and choose the inspection lot origin: goods receipt, production or delivery.','Enter material, plant, batch and quantity, and the reference document when the lot comes from a receipt.','Save to create the lot and note the lot number.','Record results with QE01 and close with the usage decision in QA11.'],
['افتح QA01 واختر منشأ دفعة الفحص: استلام بضاعة أو إنتاج أو تسليم.','أدخل الصنف والمصنع والتشغيلة والكمية، ومستند المرجع عند تكوّن الدفعة من استلام.','احفظ لإنشاء الدفعة وسجّل رقمها.','سجّل النتائج في QE01 وأغلق بقرار الاستخدام في QA11.']],
['300 MT of soybean meal received against PO 4500001: QA01 creates the lot for batch B-2026-1220, QE01 records moisture and protein, QA11 accepts it to unrestricted stock.','استلام 300 طن كسب فول صويا مقابل أمر الشراء 4500001: ينشئ QA01 الدفعة للتشغيلة B-2026-1220، ويسجّل QE01 الرطوبة والبروتين، ويعتمد QA11 إطلاقها للمخزون المتاح.'],
[['No inspection plan found: the material has no plan or inspection characteristic for this plant.','Inspection lot already exists for this material document: the receipt was already inspected.','Inspection type not active for this material and plant.'],
['لا توجد خطة فحص: الصنف ليس له خطة أو خصائص فحص لهذا المصنع.','دفعة الفحص موجودة بالفعل لمستند المواد هذا: تم فحص الاستلام سابقًا.','نوع الفحص غير مُفعّل لهذا الصنف والمصنع.']]);
// ---------- Oracle Fusion Cloud: fills proc, fin, inv, log, prod, hr, qm, tr ----------
E('oracle','Purchase Orders (Procurement)','proc',['Purchase Orders','أوامر الشراء'],
['The purchase order in Oracle Procurement records the commitment to a supplier, carries the terms and lines, and is sent to the supplier after approval.','أمر الشراء في Oracle Procurement يوثّق الالتزام تجاه المورد ويحمل الشروط والبنود ويُرسل للمورد بعد الاعتماد.'],
['Use it once a requisition is approved, or when buying directly against a known supplier and price.','يُستخدم بعد اعتماد طلب الشراء أو عند الشراء المباشر من مورد وسعر معروفين.'],
V_OR,['MIRO','MIGO'],['orproc'],
[['Open the Procurement work area and go to the Purchase Orders page.','Create a new order, choose the procurement business unit, supplier and supplier site.','Add the lines with item, quantity, price, need-by date and the bill-to business unit.','Submit for approval, then communicate the order to the supplier by print, email or messaging.'],
['افتح مساحة عمل المشتريات وانتقل إلى صفحة أوامر الشراء.','أنشئ أمرًا جديدًا واختر وحدة العمل الشرائية والمورد وموقع المورد.','أضف البنود بالصنف والكمية والسعر وتاريخ الحاجة ووحدة العمل المستفيدة.','أرسل للاعتماد ثم أبلغ الأمر للمورد بالطباعة أو البريد أو الرسائل.']],
['Order 5,000 MT yellow corn at 245 USD/MT from a grain supplier, delivery to the Alexandria plant by 2026-12-20, CIF Alexandria.','أمر شراء 5,000 طن ذرة صفراء بسعر 245 دولارًا للطن من مورد حبوب، التسليم لمصنع الإسكندرية بحلول 2026-12-20، شرط CIF الإسكندرية.'],
[['Supplier site is not assigned to the bill-to business unit: the site record lacks the assignment.','Order stays in incomplete status: a required field such as price or need-by date is missing.','Cannot communicate the order: the supplier contact or messaging setup is missing.'],
['موقع المورد غير مُخصّص لوحدة العمل المستفيدة: سجل الموقع يفتقد التخصيص.','يبقى الأمر غير مكتمل: حقل مطلوب مثل السعر أو تاريخ الحاجة ناقص.','لا يمكن إبلاغ الأمر: بيانات اتصال المورد أو إعداد الرسائل ناقصة.']]);
E('oracle','Payables > Invoices','fin',['Payables Invoices','فواتير الموردين'],
['The Invoices page in Payables is where supplier invoices are entered, matched to purchase orders and receipts, validated and approved for payment.','صفحة الفواتير في الحسابات الدائنة هي مكان إدخال فواتير الموردين ومطابقتها مع أوامر الشراء والاستلامات واعتمادها للدفع.'],
['Use it for every supplier invoice, whether it is matched to a purchase order or entered as a non-purchase-order invoice.','تُستخدم لكل فاتورة مورد، سواء ارتبطت بأمر شراء أو أُدخلت كفاتورة بدون أمر شراء.'],
V_OR,['Purchase Orders (Procurement)','MIRO'],['orpay'],
[['Sign in, click the Payables icon, then the Invoices icon to open the Invoices landing page.','Create an invoice, choose the business unit and supplier, and enter the invoice number, date and amount.','Match the invoice lines to the purchase order and receipt when a match is required.','Validate, then submit for approval so it can be paid.'],
['سجّل الدخول، اضغط أيقونة الحسابات الدائنة ثم أيقونة الفواتير لفتح صفحة الفواتير.','أنشئ فاتورة واختر وحدة العمل والمورد وأدخل رقم الفاتورة وتاريخها ومبلغها.','طابق بنود الفاتورة مع أمر الشراء والاستلام عند اشتراط المطابقة.','تحقق من الفاتورة ثم أرسلها للاعتماد لتُدفع.']],
['Invoice INV-88231 dated 2026-12-21 from a grain supplier for 1,219,800 USD against PO 4500001, matched line by line, due 2027-01-20.','الفاتورة INV-88231 بتاريخ 2026-12-21 من مورد حبوب بمبلغ 1,219,800 دولار مقابل أمر الشراء 4500001، مطابقة بندًا ببند، تستحق 2027-01-20.'],
[['Invoice is on hold: quantity or price variance outside tolerance stops approval.','Supplier site is inactive or missing for the business unit.','Period is closed for the invoice accounting date.'],
['الفاتورة موقوفة: فرق الكمية أو السعر خارج حدود السماح يمنع الاعتماد.','موقع المورد غير نشط أو غير موجود لوحدة العمل.','الفترة مغلقة بالنسبة لتاريخ محاسبة الفاتورة.']]);
E('oracle','Navigator > Supply Chain Execution > Inventory Management','inv',['Inventory Management Work Area','مساحة عمل إدارة المخزون'],
['The Inventory Management work area gathers receiving, put away, picking, cycle counting, on-hand and shipment infolets with the tasks behind each number.','تجمع مساحة عمل إدارة المخزون بطاقات الاستلام والتخزين والالتقاط والجرد والمخزون المتاح والشحنات مع المهام وراء كل رقم.'],
['Use it as the starting point for daily warehouse work: what is waiting to be received, inspected, put away or picked.','تُستخدم كنقطة بداية للعمل اليومي في المستودع: ما ينتظر الاستلام أو الفحص أو التخزين أو الالتقاط.'],
V_OR,['Receive Order','Manage Shipments'],['orinv'],
[['Open Navigator > Supply Chain Execution > Inventory Management.','Read the infolets: receipts awaiting put away, picks, cycle counts, shipments.','Drill into an infolet to the page behind it, for example Receive Expected Shipments or Put Away Receipts.','Complete the task on that page; the infolet figures update.'],
['افتح Navigator > Supply Chain Execution > Inventory Management.','اقرأ البطاقات: استلامات تنتظر التخزين، والتقاطات، وجرد، وشحنات.','تعمّق من البطاقة إلى الصفحة المرتبطة، مثل استلام الشحنات المتوقعة أو تخزين المستلمات.','أكمل المهمة في تلك الصفحة وتتحدث أرقام البطاقة.']],
['The Receipt Lines infolet shows 6 lines awaiting put away and 2 past due by 8 to 14 days; drilling in opens Put Away Receipts for those lines.','بطاقة بنود الاستلام تعرض 6 بنود تنتظر التخزين و2 متأخرة من 8 إلى 14 يومًا؛ والتعمّق يفتح صفحة تخزين المستلمات لهذه البنود.'],
[['Infolet shows zero because the profile option date range is set to 7 days and the receipts are older.','Task is missing from the panel: the job role lacks the privilege for that page.','Organization context is wrong, so another business unit inventory is displayed.'],
['البطاقة تعرض صفرًا لأن خيار الملف الشخصي لنطاق التاريخ 7 أيام والاستلامات أقدم.','المهمة غير ظاهرة في اللوحة: دور الوظيفة يفتقد صلاحية تلك الصفحة.','سياق المؤسسة خاطئ، فتُعرض بيانات مخزون وحدة عمل أخرى.']]);
E('oracle','Manage Shipments','log',['Manage Shipments','إدارة الشحنات'],
['A shipment groups shipment lines with common shipping attributes for a ship-to location and date, and moves from open to confirmed when it is ship confirmed.','تجمّع الشحنة بنودًا لها خصائص شحن مشتركة لموقع وتاريخ تسليم، وتنتقل من مفتوحة إلى مؤكدة عند تأكيد الشحن.'],
['Use it to group order lines into loads, print shipping documents, and confirm shipment when the truck leaves.','تُستخدم لتجميع بنود الأوامر في حمولات وطباعة مستندات الشحن وتأكيد الشحن عند مغادرة الشاحنة.'],
V_OR,['Order Management ‣ Tasks ‣ Create Order','Navigator > Supply Chain Execution > Inventory Management'],['orship'],
[['Open the Shipments page and find the open shipments for the shipping organization.','Check the lines, ship-to location, date and shipping attributes.','Add or remove lines, and reserve and pick the stock behind them.','Ship confirm when the load is complete; the shipment moves to confirmed and the delivery is closed out.'],
['افتح صفحة الشحنات واعثر على الشحنات المفتوحة لمنظمة الشحن.','راجع البنود وموقع التسليم والتاريخ وخصائص الشحن.','أضف أو احذف بنودًا، واحجز والتقط المخزون المرتبط بها.','أكّد الشحن عند اكتمال الحمولة؛ تنتقل الشحنة إلى مؤكدة ويُغلق الإذن.']],
['One shipment for the Alexandria customer carries 100 MT soybean meal and 50 MT wheat bran on 2026-12-10; ship confirm releases the load and posts the issue.','شحنة واحدة لعميل الإسكندرية تحمل 100 طن كسب فول صويا و50 طن نخالة قمح بتاريخ 2026-12-10؛ وتأكيد الشحن يطلق الحمولة ويرحّل الصرف.'],
[['Shipment cannot be confirmed because picking is incomplete.','No shipment lines selected: the grouping criteria did not pick up the order lines.','Shipping document cannot print: the document template or printer setup is missing.'],
['لا يمكن تأكيد الشحنة لأن الالتقاط غير مكتمل.','لم يتم اختيار بنود شحن: معايير التجميع لم تلتقط بنود الأمر.','لا يمكن طباعة مستند الشحن: قالب المستند أو إعداد الطابعة ناقص.']]);
E('oracle','Work Orders (Manufacturing)','prod',['Work Orders','أوامر العمل'],
['The Work Orders page lists the open work orders in the organization backlog with their operations, materials and status for the current shift.','تعرض صفحة أوامر العمل الأوامر المفتوحة في قائمة أعمال المؤسسة مع عملياتها وموادها وحالتها للوردية الحالية.'],
['Use it at shift start to see what production must run, and to release, hold or close work orders.','تُستخدم في بداية الوردية لمعرفة ما يجب إنتاجه، ولإطلاق أوامر العمل أو تعليقها أو إغلاقها.'],
V_OR,['Navigator > Supply Chain Execution > Inventory Management','MD01N'],['orwo'],
[['Open the Work Orders tab and set the context organization.','Filter by work order status, work area or date to find the orders for the shift.','Open an order to check operations, components and material availability.','Release the order, record completion, and close it when the quantity is produced.'],
['افتح تبويب أوامر العمل واضبط منظمة السياق.','صفِّ حسب حالة أمر العمل أو منطقة العمل أو التاريخ للعثور على أوامر الوردية.','افتح الأمر لمراجعة العمليات والمكونات وتوافر المواد.','أطلق الأمر وسجّل الإنجاز وأغلقه عند إنتاج الكمية.']],
['Work order for 5 MT poultry feed mix at Plant 01 for the 2026-12-02 shift shows 4 operations and all components available.','أمر عمل لإنتاج 5 أطنان خلطة علف دواجن في المصنع 01 لوردية 2026-12-02 يعرض 4 عمليات وجميع المكونات متاحة.'],
[['Components show as shortage: the supply or the component issue is missing.','Order cannot be released: the routing or work definition is not defined for the item.','Status stays unreleased because the organization context does not own the order.'],
['المكونات تظهر كنقص: الإمداد أو صرف المكونات غير موجود.','لا يمكن إطلاق الأمر: مسار التصنيع أو تعريف العمل غير معرّف للصنف.','تبقى الحالة غير مُطلقة لأن سياق المؤسسة لا يملك الأمر.']]);
E('oracle','Hire an Employee','hr',['Hire an Employee','تعيين موظف'],
['The Hire an Employee flow creates the person record and the work relationship in Oracle HCM in one guided sequence.','مسار تعيين موظف ينشئ سجل الشخص وعلاقة العمل في Oracle HCM في تسلسل موجّه واحد.'],
['Use it for every new hire, including rehires, so payroll, benefits and access all start from one correct record.','يُستخدم لكل تعيين جديد، بما في ذلك إعادة التعيين، ليبدأ الرواتب والمزايا والصلاحيات من سجل صحيح واحد.'],
V_OR,['PA30'],['orhr'],
[['Open the Hire an Employee quick action from the person management work area.','Enter the person details: name, national identifier, date of birth and contact information.','Set the work relationship: legal employer, business unit, job, position, location and hire date.','Add salary, working hours and any assignment, then submit to create the person and assignment records.'],
['افتح إجراء التعيين السريع من مساحة عمل إدارة الأشخاص.','أدخل بيانات الشخص: الاسم والرقم القومي وتاريخ الميلاد وبيانات الاتصال.','حدّد علاقة العمل: صاحب العمل القانوني ووحدة العمل والوظيفة والموقع وتاريخ التعيين.','أضف الراتب وساعات العمل وأي تكليف ثم أرسل لإنشاء سجلي الشخص والتكليف.']],
['Hiring an employee into the US1 legal entity as a legal analyst in Dallas, working from home, hire date 2027-01-05, annual salary inside the 40,000 to 70,000 band.','تعيين موظف في الكيان القانوني US1 بوظيفة محلل قانوني في دالاس، يعمل من المنزل، تاريخ تعيين 2027-01-05، براتب سنوي داخل نطاق 40,000 إلى 70,000.'],
[['National identifier already exists: a person record with the same identifier is present.','Position is not valid for the legal employer or is already filled.','Hire date falls outside the open payroll period, so the first payroll run skips it.'],
['الرقم القومي موجود بالفعل: يوجد سجل شخص بنفس الرقم.','الوظيفة غير صالحة لصاحب العمل القانوني أو مشغولة بالفعل.','تاريخ التعيين خارج فترة الرواتب المفتوحة، فتُهمله أول دورة رواتب.']]);
E('oracle','Inspect Receipts','qm',['Inspect Receipts','فحص المستلمات'],
['The Inspect Receipts page records quality inspection results for received material at intermediate operations and at receipt, so the lot can be accepted or rejected.','تسجّل صفحة فحص المستلمات نتائج فحص الجودة للمواد المستلمة وعند العمليات الوسيطة، حتى يمكن قبول الدفعة أو رفضها.'],
['Use it when received material must be inspected before it becomes available to production or to customers.','تُستخدم عندما يجب فحص المواد المستلمة قبل إتاحتها للإنتاج أو للعملاء.'],
V_OR,['Navigator > Supply Chain Execution > Inventory Management','QA01'],['orqm','orinv'],
[['Open Inspect Receipts from the Inventory Management work area task panel.','Find the receipt line awaiting inspection and open it.','Enter the results for each characteristic against the inspection plan, or attach the certificate.','Accept, reject or accept with deviation, and the quantity moves to the matching stock status.'],
['افتح صفحة فحص المستلمات من لوحة مهام مساحة عمل إدارة المخزون.','اعثر على بند الاستلام الذي ينتظر الفحص وافتحه.','أدخل نتائج كل خاصية مقابل خطة الفحص، أو أرفق الشهادة.','اقبل أو ارفض أو اقبل مع انحراف، وتنتقل الكمية إلى حالة المخزون المطابقة.']],
['A 300 MT soybean meal receipt: moisture 13.5 percent against a 14.0 maximum and protein 8.4 percent against an 8.0 minimum, both within limits, so the lot is accepted.','استلام 300 طن كسب فول صويا: الرطوبة 13.5% مقابل حد أقصى 14.0% والبروتين 8.4% مقابل حد أدنى 8.0%، وكلاهما داخل الحدود، فتُقبل الدفعة.'],
[['No inspection plan applies, so no characteristics appear on the page.','Result cannot be saved because the inspection is already closed.','Quantity stays in inspection status because the usage decision was not completed.'],
['لا توجد خطة فحص مطبقة، فلا تظهر خصائص في الصفحة.','لا يمكن حفظ النتيجة لأن الفحص مغلق بالفعل.','تبقى الكمية في حالة الفحص لأن قرار الاستخدام لم يُكمل.']]);
E('oracle','Reconcile Bank Statements (Cash Management)','tr',['Reconcile Bank Statements','مطابقة كشوف البنك'],
['Cash Management reconciles statement lines against system transactions, one to one or many to many, and posts the adjustments for bank errors.','تطابق إدارة النقد بنود كشف البنك مع حركات النظام، واحدًا لواحد أو متعددًا لمتعدد، وترحّل تسويات أخطاء البنك.'],
['Use it at each statement cycle to clear payments and receipts and to expose anything still unmatched.','تُستخدم في كل دورة كشف لمطابقة المدفوعات والمقبوضات وإظهار ما لم يُطابق بعد.'],
V_OR,['FEBA_BANK_STATEMENT','FF7AN'],['orcash'],
[['Open the bank statement to reconcile and review the statement lines.','Select statement lines and the matching system transactions.','Reconcile the selection; the difference is calculated as you go.','Handle bank errors with a reversal and adjustment, then complete the reconciliation when the difference is zero.'],
['افتح كشف البنك المطلوب مطابقته وراجع بنود الكشف.','اختر بنود الكشف وحركات النظام المطابقة.','طابق التحديد، ويُحسب الفرق أثناء العمل.','عالج أخطاء البنك بالعكس والتسوية، ثم أكمل المطابقة عندما يصبح الفرق صفرًا.']],
['A check issued for 100.00 appears on the statement as 10.00: reconcile the 10.00 line, then post a 90.00 adjustment for the bank error.','شيك صادر بمبلغ 100.00 يظهر في الكشف بمبلغ 10.00: طابق بند 10.00 ثم رحّل تسوية 90.00 لخطأ البنك.'],
[['Statement line amount differs from the system transaction and cannot be matched directly.','More than 10,000 system transactions in the selection stop processing.','Period is closed, so the adjustment cannot post.'],
['مبلغ بند الكشف يختلف عن حركة النظام ولا يمكن مطابقته مباشرة.','وجود أكثر من 10,000 حركة نظام في التحديد يوقف المعالجة.','الفترة مغلقة، فلا يمكن ترحيل التسوية.']]);
// ---------- Dynamics 365: fills inv, wm, log, hr, qm, tr ----------
E('d365','Inventory management > Inquiries and reports > On-hand list','inv',['On-hand list','قائمة المخزون المتاح'],
['The On-hand list shows current inventory by item, site, warehouse and location, with reserved and available quantities and the ability to drill into transactions.','تعرض قائمة المخزون المتاح المخزون الحالي حسب الصنف والموقع والمستودع والموقع التخزيني، مع الكميات المحجوزة والمتاحة وإمكانية التعمّق في الحركات.'],
['Use it to answer a stock question, check availability before confirming an order, and reconcile a count.','تُستخدم للإجابة عن سؤال مخزون والتحقق من التوافر قبل تأكيد أمر ومطابقة الجرد.'],
V_D,['Receive Order','Work Orders (Manufacturing)'],['dinv'],
[['Go to Inventory management > Inquiries and reports > On-hand list.','Filter by item, site, warehouse or location.','Read on-hand, reserved and available quantities per dimension.','Use the transactions action on a line to see the movements behind the quantity.'],
['انتقل إلى Inventory management > Inquiries and reports > On-hand list.','صفِّ حسب الصنف أو الموقع أو المستودع أو الموقع التخزيني.','اقرأ الكميات المتاحة والمحجوزة والمتوفرة لكل بُعد.','استخدم إجراء الحركات على البند لعرض الحركات المكوّنة للكمية.']],
['Item A0001 at site 1, warehouse 11, location 11-A: 1,250 on hand, 300 reserved, 950 available.','الصنف A0001 في الموقع 1 والمستودع 11 والموقع التخزيني 11-A: 1,250 متاح إجمالًا، 300 محجوز، 950 متوفر.'],
[['Quantity shows zero for a location that holds stock: the location or warehouse filter excludes it.','Available is negative because reservations exceed on-hand for that dimension.','Totals differ from the physical count because unposted inventory journal lines are pending.'],
['تظهر الكمية صفرًا لموقع يحمل مخزونًا: مرشح الموقع أو المستودع يستبعده.','المتاح سالب لأن الحجوزات تتجاوز الكمية الفعلية لهذا البُعد.','الإجماليات تختلف عن الجرد الفعلي لوجود بنود يومية مخزون غير مرحّلة.']]);
E('d365','Warehouse management > Work > All work','wm',['All work (warehouse work)','كل أعمال المستودع'],
['The All work page lists warehouse work headers and lines created by inbound and outbound processes, and is where work is released, blocked, split or cancelled.','تعرض صفحة كل الأعمال رؤوس وبنود أعمال المستودع الناتجة عن عمليات الاستلام والصرف، وفيها يُطلق العمل أو يُحجب أو يُقسّم أو يُلغى.'],
['Use it when a load is stuck, a picker reports a missing line, or a shipment cannot be confirmed because work is incomplete.','تُستخدم عند تعطل حمولة أو الإبلاغ عن بند ناقص أو تعذّر تأكيد شحنة بسبب عمل غير مكتمل.'],
V_D,['Inventory management > Inquiries and reports > On-hand list','Manage Shipments'],['dwork'],
[['Go to Warehouse management > Work > All work.','Filter by warehouse, work order type, work status or load id.','Open the work header to see the lines, the source and target locations and the blocking reason.','Unblock, change the work pool, split, or cancel the work, then release it to a mobile device user.'],
['انتقل إلى Warehouse management > Work > All work.','صفِّ حسب المستودع أو نوع أمر العمل أو حالة العمل أو معرف الحمولة.','افتح رأس العمل لعرض البنود والمواقع المصدر والهدف وسبب الحجب.','أزل الحجب أو غيّر مجمع العمل أو قسّم أو ألغِ العمل، ثم أطلقه لمستخدم جهاز محمول.']],
['A shipment for load LOAD-000123 cannot be confirmed: work 000456 is blocked because the pick location is short; the line is redirected to another location and the work released again.','شحنة الحمولة LOAD-000123 لا يمكن تأكيدها: العمل 000456 محجوب لأن موقع الالتقاط ناقص؛ يُعاد توجيه البند إلى موقع آخر ويُطلق العمل مرة أخرى.'],
[['Work is blocked by a location that is short of stock.','Work cannot be cancelled because it is already partially picked.','No work exists for the load because the release to warehouse step has not run.'],
['العمل محجوب بسبب موقع يعاني نقص المخزون.','لا يمكن إلغاء العمل لأنه التُقط جزئيًا بالفعل.','لا يوجد عمل للحمولة لأن خطوة الإطلاق إلى المستودع لم تُنفّذ.']]);
E('d365','Transportation management > Planning > Outbound load planning workbench','log',['Outbound load planning workbench','منصة تخطيط الحمولات الصادرة'],
['The outbound load planning workbench groups order and transfer lines into loads and shipments, proposes rates and routes, and releases the result to the warehouse.','تجمّع منصة تخطيط الحمولات الصادرة بنود الأوامر والتحويلات في حمولات وشحنات وتقترح الأسعار والمسارات وتطلق النتيجة إلى المستودع.'],
['Use it daily to build economical loads, pick the cheapest carrier, and hand the load to the warehouse for picking.','تُستخدم يوميًا لبناء حمولات اقتصادية واختيار أرخص ناقل وتسليم الحمولة للمستودع للالتقاط.'],
V_D,['Manage Shipments','Warehouse management > Work > All work'],['dload'],
[['Go to Transportation management > Planning > Outbound load planning workbench (or Warehouse management > Loads > Outbound load planning workbench).','Add the sales order or transfer lines that are ready to ship.','Run rate and route search, then choose the carrier and rate.','Create the load, confirm it, and release it to the warehouse.'],
['انتقل إلى Transportation management > Planning > Outbound load planning workbench (أو Warehouse management > Loads > Outbound load planning workbench).','أضف بنود أوامر البيع أو التحويل الجاهزة للشحن.','شغّل البحث عن الأسعار والمسارات ثم اختر الناقل والسعر.','أنشئ الحمولة وأكّدها وأطلقها إلى المستودع.']],
['Six sales order lines for Alexandria totaling 24 MT are added to the workbench, the cheapest rate is chosen for a full truck, and one load is created and released to warehouse 11.','تُضاف ستة بنود أوامر بيع للإسكندرية بإجمالي 24 طنًا إلى المنصة، ويُختار أرخص سعر لشاحنة كاملة، وتُنشأ حمولة واحدة وتُطلق إلى المستودع 11.'],
[['Lines cannot be added because the order is not released to warehouse.','No rates found for the route and date, so no carrier can be chosen.','Load cannot be released because the warehouse does not support load-based work.'],
['لا يمكن إضافة البنود لأن الأمر غير مُطلق إلى المستودع.','لا توجد أسعار للمسار والتاريخ، فلا يمكن اختيار ناقل.','لا يمكن إطلاق الحمولة لأن المستودع لا يدعم الأعمال القائمة على الحمولات.']]);
E('d365','Personnel management workspace','hr',['Personnel management workspace','مساحة عمل إدارة الموظفين'],
['The Personnel management workspace gathers worker records, positions, upcoming reviews, absences and onboarding tasks in one place.','تجمع مساحة عمل إدارة الموظفين سجلات العاملين والوظائف والمراجعات القادمة والغياب ومهام التهيئة في مكان واحد.'],
['Use it to hire a worker, change an assignment, record leave and follow up on expiring documents.','تُستخدم لتعيين عامل أو تعديل تكليف أو تسجيل إجازة أو متابعة مستندات على وشك الانتهاء.'],
V_D,['Hire an Employee'],['dhr'],
[['Open the Personnel management workspace from the Human resources module.','Use the tiles to reach workers, positions, pending actions and absences.','Open a worker record to change the position, compensation or contact details.','Complete the pending action so the change takes effect in payroll and reporting.'],
['افتح مساحة عمل إدارة الموظفين من وحدة الموارد البشرية.','استخدم البطاقات للوصول إلى العاملين والوظائف والإجراءات المعلقة والغياب.','افتح سجل عامل لتغيير الوظيفة أو الأجر أو بيانات الاتصال.','أكمل الإجراء المعلق ليصبح التغيير ساريًا في الرواتب والتقارير.']],
['A new machine operator is hired into position OP-014 at warehouse 11 effective 2027-01-05, and the pending action is completed so payroll picks up the record.','يُعيَّن مشغل ماكينة جديد في الوظيفة OP-014 بالمستودع 11 بدءًا من 2027-01-05، ويُكمل الإجراء المعلق لتلتقط الرواتب السجل.'],
[['Position is already filled or not valid for the department.','Worker record stays pending because a required identification field is empty.','Leave request is rejected because the absence setup has no leave type for that worker.'],
['الوظيفة مشغولة بالفعل أو غير صالحة للقسم.','يبقى سجل العامل معلقًا لأن حقل تعريف مطلوب فارغ.','يُرفض طلب الإجازة لأن إعداد الغياب لا يحتوي نوع إجازة لهذا العامل.']]);
E('d365','Inventory management > Periodic tasks > Quality management > Quality orders','qm',['Quality orders','أوامر الجودة'],
['A quality order defines the tests to run on a receipt, production or sales order line, and records the pass or fail result that decides the inventory status.','يحدد أمر الجودة الاختبارات التي تُنفّذ على بند استلام أو إنتاج أو أمر بيع، ويسجّل نتيجة القبول أو الرفض التي تحدد حالة المخزون.'],
['Use it when incoming material or a produced batch must be tested before it is released.','يُستخدم عندما يجب اختبار مواد واردة أو دفعة منتجة قبل إطلاقها.'],
V_D,['Inventory management > Inquiries and reports > On-hand list','QA01'],['dqual'],
[['Go to Inventory management > Periodic tasks > Quality management > Quality orders.','Create a quality order manually, or let quality associations create it from the receipt.','Record the test results for each test group and line.','Validate and close the order; the quantity moves to the matching inventory status.'],
['انتقل إلى Inventory management > Periodic tasks > Quality management > Quality orders.','أنشئ أمر جودة يدويًا، أو دع ارتباطات الجودة تنشئه من الاستلام.','سجّل نتائج الاختبار لكل مجموعة اختبار وبند.','تحقق من الأمر وأغلقه؛ وتنتقل الكمية إلى حالة المخزون المطابقة.']],
['A 300 MT soybean meal receipt creates a quality order with moisture and protein tests; both pass, so the quantity is accepted to available stock.','استلام 300 طن كسب فول صويا ينشئ أمر جودة باختباري الرطوبة والبروتين؛ ينجح الاثنان فتُقبل الكمية في المخزون المتاح.'],
[['No quality order is created because no quality association matches the item and receipt.','Results cannot be entered because the test group has no tests defined.','Quantity stays in quarantine because the order was not closed.'],
['لا يُنشأ أمر جودة لأنه لا يوجد ارتباط جودة مطابق للصنف والاستلام.','لا يمكن إدخال النتائج لأن مجموعة الاختبار بلا اختبارات معرّفة.','تبقى الكمية في الحجر لأن الأمر لم يُغلق.']]);
E('d365','Cash and bank management > Bank accounts > Bank accounts','tr',['Bank accounts and reconciliation','الحسابات البنكية والمطابقة'],
['The bank accounts page holds each bank account with its statement settings, and from it the statement reconciliation matches bank lines to ledger transactions.','تعرض صفحة الحسابات البنكية كل حساب بإعدادات كشفه، ومنها تطابق حركات كشف البنك مع حركات دفتر الأستاذ.'],
['Use it to import a statement, match it, and post the adjustments so the ledger balance matches the bank.','تُستخدم لاستيراد كشف البنك ومطابقته وترحيل التسويات ليتساوى رصيد الدفتر مع البنك.'],
V_D,['Reconcile Bank Statements (Cash Management)','FEBA_BANK_STATEMENT'],['dbank'],
[['Go to Cash and bank management > Bank accounts > Bank accounts and open the account.','Use the reconcile action to start a reconciliation for the statement date.','Import or enter the statement lines, then match them to the ledger transactions.','Post the unmatched adjustments and close the reconciliation when the difference is zero.'],
['انتقل إلى Cash and bank management > Bank accounts > Bank accounts وافتح الحساب.','استخدم إجراء المطابقة لبدء مطابقة بتاريخ الكشف.','استورد أو أدخل بنود الكشف ثم طابقها مع حركات دفتر الأستاذ.','رحّل التسويات غير المطابقة وأغلق المطابقة عندما يصبح الفرق صفرًا.']],
['Statement shows a 12,000 EGP bank charge not in the ledger: match all other lines, post the charge, and the reconciliation difference reaches zero.','يعرض الكشف مصروف بنكي 12,000 جنيه غير موجود في الدفتر: طابق بقية البنود ورحّل المصروف فيصل فرق المطابقة إلى صفر.'],
[['Statement cannot be imported because the format or the import setup is missing.','Line stays unmatched because the amount or date differs beyond tolerance.','Reconciliation cannot be closed because the difference is not zero.'],
['لا يمكن استيراد الكشف لأن التنسيق أو إعداد الاستيراد ناقص.','يبقى البند غير مطابق لأن المبلغ أو التاريخ يختلف خارج حدود السماح.','لا يمكن إغلاق المطابقة لأن الفرق ليس صفرًا.']]);
// ---------- Odoo: fills log ----------
E('odoo','Inventory ‣ Configuration ‣ Delivery Methods','log',['Delivery Methods','طرق التسليم'],
['Delivery methods define the carriers and shipping costs that Odoo adds to sales orders and the e-commerce checkout.','تحدد طرق التسليم الناقلين وتكاليف الشحن التي تضيفها Odoo إلى أوامر البيع وإتمام الشراء في المتجر.'],
['Use it to add a carrier, set a flat rate or a carrier integration, and make shipping appear on the order.','تُستخدم لإضافة ناقل أو تحديد سعر ثابت أو ربط شركة شحن وإظهار الشحن على الأمر.'],
V_OD,['Sales ‣ Orders ‣ Orders','Inventory ‣ Configuration ‣ Warehouses'],['odship'],
[['Go to Inventory ‣ Configuration ‣ Delivery Methods.','If the menu is missing, enable the Delivery Methods feature in Inventory ‣ Configuration ‣ Settings, Shipping section.','Click New, name the method, choose the provider and set the price rule (flat rate, by weight, or carrier).','Save, then select the method on a sales order or in the e-commerce shipping step.'],
['انتقل إلى Inventory ‣ Configuration ‣ Delivery Methods.','إن لم تظهر القائمة، فعّل ميزة طرق التسليم من Inventory ‣ Configuration ‣ Settings قسم الشحن.','اضغط New، وسمِّ الطريقة، واختر المزود، وحدد قاعدة السعر (سعر ثابت أو حسب الوزن أو شركة شحن).','احفظ ثم اختر الطريقة في أمر بيع أو في خطوة الشحن بالمتجر.']],
['A flat-rate method of 150 EGP for Cairo deliveries: the shipping line appears on every Cairo sales order at 150 EGP.','طريقة تسليم بسعر ثابت 150 جنيهًا لتوصيلات القاهرة: يظهر بند الشحن على كل أمر بيع للقاهرة بمبلغ 150 جنيهًا.'],
[['Delivery Methods menu does not appear: the feature is not enabled in Inventory settings.','Shipping cost is zero on the order because no delivery method was selected.','Carrier rate cannot be computed because the carrier credentials or the destination address is missing.'],
['لا تظهر قائمة طرق التسليم: الميزة غير مفعّلة في إعدادات المخزون.','تكلفة الشحن صفر في الأمر لأنه لم تُختَر طريقة تسليم.','لا يمكن حساب سعر الناقل لأن بيانات اعتماد الناقل أو عنوان الوجهة ناقص.']]);
// ---------- Infor M3: fills fin, inv, wm, sd, log, prod, hr, qm, tr ----------
E('infor','GLS100','fin',['Journal Voucher. Enter (GLS100)','قيد يومية. إدخال (GLS100)'],
['Enters journal vouchers for reservations and corrections that are not created by another M3 process, using a FAM function to fix the voucher layout.','يدخل قيود اليومية للحجوزات والتصحيحات التي لا تنشئها عملية أخرى في M3، باستخدام وظيفة FAM لتحديد شكل القيد.'],
['Use it for month-end adjustments and any entry that has no invoice, order or payment behind it.','يُستخدم لتسويات نهاية الشهر وأي قيد لا تقف خلفه فاتورة أو أمر أو دفعة.'],
V_M3,['FB50','ABS185'],['m3gls'],
[['Start Journal Voucher. Enter (GLS100/B) and select the FAM function detail record for the voucher type.','Enter the voucher date, accounting date and text, and confirm the batch total when the FAM function requires it.','Add the detail lines with account, cost center and debit or credit amount.','Press Enter through the last panel to save, and note the voucher number.'],
['ابدأ قيد يومية. إدخال (GLS100/B) واختر سجل تفصيل وظيفة FAM لنوع القيد.','أدخل تاريخ القيد وتاريخ المحاسبة والنص، وأكد إجمالي الدفعة إذا طلبته وظيفة FAM.','أضف بنود التفصيل بالحساب ومركز التكلفة والمبلغ مدينًا أو دائنًا.','اضغط Enter حتى آخر لوحة للحفظ وسجّل رقم القيد.']],
['Year-end accrual: debit 6100 utilities 12,000 EGP, credit 2100 accrued liabilities 12,000 EGP, accounting date 2026-12-31, FAM function GL01.','استحقاق نهاية العام: مدين 6100 مرافق 12,000 جنيه، دائن 2100 مصروفات مستحقة 12,000 جنيه، تاريخ محاسبة 2026-12-31، وظيفة FAM هي GL01.'],
[['Journal number series is not defined for the year.','Batch total does not match the sum of the detail lines.','Accounting period is closed for the voucher date.'],
['سلسلة أرقام اليومية غير معرّفة للسنة.','إجمالي الدفعة لا يطابق مجموع بنود التفصيل.','فترة المحاسبة مغلقة لتاريخ القيد.']]);
E('infor','MWS070','inv',['Display Stock Transaction History (MWS070)','عرض حركة المخزون (MWS070)'],
['Shows the transaction history behind a stock balance: receipts, issues, moves and adjustments with date, quantity and reference.','يعرض حركة المخزون وراء الرصيد: استلامات وصرف وتحويلات وتسويات بالتاريخ والكمية والمرجع.'],
['Use it when a balance looks wrong and you need the movements that produced it.','يُستخدم عندما يبدو الرصيد خاطئًا وتحتاج الحركات التي أنتجته.'],
V_M3,['MMS005','OIS100'],['m3stock'],
[['Start Display Stock Transaction History (MWS070).','Enter the item, warehouse and the date range you want to inspect.','Choose the transaction types to include, for example receipts and issues.','Review the list and open a line for its reference order or delivery.'],
['ابدأ عرض حركة المخزون (MWS070).','أدخل الصنف والمستودع ونطاق التاريخ المطلوب.','اختر أنواع الحركة المطلوب تضمينها، مثل الاستلام والصرف.','راجع القائمة وافتح بندًا لعرض أمره أو إذن التسليم المرجعي.']],
['Item 100-200 in warehouse A01 during December 2026 shows a 500 MT receipt, a 300 MT issue and a 5 MT adjustment, ending at the balance shown in stock.','الصنف 100-200 في المستودع A01 خلال ديسمبر 2026 يعرض استلام 500 طن وصرف 300 طن وتسوية 5 أطنان، وينتهي إلى الرصيد المعروض.'],
[['No transactions appear because the date range or warehouse is wrong.','A movement is missing because it was posted through an interface that is not yet updated.','Reference order is not shown because the transaction type does not carry one.'],
['لا تظهر حركات لأن نطاق التاريخ أو المستودع خاطئ.','حركة ناقصة لأنها رُحّلت عبر واجهة لم تُحدّث بعد.','الأمر المرجعي غير ظاهر لأن نوع الحركة لا يحمله.']]);
E('infor','MMS005','wm',['Warehouse. Open (MMS005)','فتح مستودع (MMS005)'],
['Defines and maintains the warehouse record in M3: its identity, addresses and the places used as loading and unloading points for deliveries and transportation.','يعرّف ويصون سجل المستودع في M3: هويته وعناوينه والأماكن المستخدمة كنقاط تحميل وتنزيل للتسليمات والنقل.'],
['Use it when opening a warehouse, changing a delivery address, or when a route cannot be saved because the place is missing.','يُستخدم عند فتح مستودع أو تغيير عنوان تسليم أو عندما يتعذر حفظ مسار لنقص المكان.'],
V_M3,['MWS410','MWS070'],['m3trans'],
[['Start Warehouse. Open (MMS005) and select the warehouse.','Check the warehouse name, address and responsible person.','Maintain the places of loading and unloading that transportation management uses for routes.','Save, and confirm the change in the delivery or transportation process that needed it.'],
['ابدأ فتح مستودع (MMS005) واختر المستودع.','راجع اسم المستودع وعنوانه والمسؤول عنه.','صِن أماكن التحميل والتنزيل التي تستخدمها إدارة النقل في المسارات.','احفظ وأكّد التغيير في عملية التسليم أو النقل التي احتاجته.']],
['A new warehouse A02 is created with its loading place, so a route from A02 to the customer can be saved.','يُنشأ مستودع جديد A02 مع مكان التحميل الخاص به، فيمكن حفظ مسار من A02 إلى العميل.'],
[['Route cannot be saved because the loading place does not match the warehouse place.','Warehouse cannot be deleted because stock or open orders still reference it.','Address fields are incomplete, so delivery documents print without an address.'],
['لا يمكن حفظ المسار لأن مكان التحميل لا يطابق مكان المستودع.','لا يمكن حذف المستودع لأن مخزونًا أو أوامر مفتوحة ما زالت تشير إليه.','حقول العنوان ناقصة، فتُطبع مستندات التسليم بدون عنوان.']]);
E('infor','OIS100','sd',['Customer Order. Open (OIS100)','فتح أمر بيع (OIS100)'],
['Creates and maintains the customer order header and lines in M3, from order entry through allocation and release to the warehouse.','ينشئ ويصون رأس وبنود أمر البيع في M3، من الإدخال حتى التخصيص والإطلاق إلى المستودع.'],
['Use it for every customer order, and to check allocation when a line will not be delivered on time.','يُستخدم لكل أمر بيع، ولمراجعة التخصيص عند عدم إمكان تسليم بند في وقته.'],
V_M3,['MWS410','MWS070'],['m3ois'],
[['Start Customer Order. Open (OIS100) and enter the customer number and order type.','Enter the order date, requested delivery date, warehouse and your reference.','Add the lines with item, quantity, unit and price, and check availability and allocation.','Press Enter through the panels to confirm; the order number is assigned on save.'],
['ابدأ فتح أمر بيع (OIS100) وأدخل رقم العميل ونوع الأمر.','أدخل تاريخ الأمر وتاريخ التسليم المطلوب والمستودع ومرجعك.','أضف البنود بالصنف والكمية والوحدة والسعر، وراجع التوافر والتخصيص.','اضغط Enter حتى نهاية اللوحات للتأكيد؛ ويُمنح رقم الأمر عند الحفظ.']],
['Customer 10001 orders 100 MT soybean meal and 50 MT wheat bran for delivery 2026-12-10 from warehouse A01.','العميل 10001 يطلب 100 طن كسب فول صويا و50 طن نخالة قمح للتسليم 2026-12-10 من المستودع A01.'],
[['Order cannot be confirmed because the customer has exceeded its credit limit.','Line is allocated zero because stock is reserved for another order.','Price is missing for the item, customer and unit combination.'],
['لا يمكن تأكيد الأمر لأن العميل تجاوز حد الائتمان.','تخصيص البند صفر لأن المخزون محجوز لأمر آخر.','السعر ناقص لتوليفة الصنف والعميل والوحدة.']]);
E('infor','MWS410','log',['Delivery. Open (MWS410)','فتح إذن التسليم (MWS410)'],
['The delivery record in M3 carries the picked and shipped quantity against an order, and controls picking list creation, closing and the delivery note.','يحمل إذن التسليم في M3 الكمية الملتقطة والمشحونة مقابل أمر، ويتحكم في إنشاء قوائم الالتقاط والإغلاق وإذن التسليم.'],
['Use it to follow an order through picking and shipping, and to close a delivery manually when the automatic close does not happen.','يُستخدم لمتابعة الأمر في الالتقاط والشحن، ولإغلاق الإذن يدويًا عندما لا يحدث الإغلاق التلقائي.'],
V_M3,['OIS100','MMS005'],['m3trans'],
[['Start Delivery. Open (MWS410) and select the delivery or the order behind it.','Check the delivery lines, the picked quantity and the planned ship date.','Create or confirm the picking list with MWS010 to MWS300 when picking is done from the warehouse.','Close the delivery from MWS410 option 37 when the load has left.'],
['ابدأ فتح إذن التسليم (MWS410) واختر الإذن أو الأمر الذي يقف خلفه.','راجع بنود التسليم والكمية الملتقطة وتاريخ الشحن المخطط.','أنشئ أو أكّد قائمة الالتقاط بـ MWS010 إلى MWS300 عند الالتقاط من المستودع.','أغلق التسليم من MWS410 الخيار 37 بعد مغادرة الحمولة.']],
['Order 10001 is picked in full, delivery note printed, and the delivery closed from MWS410 option 37 after the truck leaves on 2026-12-10.','أمر 10001 التُقط بالكامل، وطُبع إذن التسليم، وأُغلق الإذن من MWS410 الخيار 37 بعد مغادرة الشاحنة في 2026-12-10.'],
[['Delivery cannot close because the picked quantity is less than the ordered quantity.','Picking list is not created because the warehouse or the item is not set up for picking.','Delivery note prints without transport details because no shipment was created.'],
['لا يمكن إغلاق الإذن لأن الكمية الملتقطة أقل من المطلوبة.','قائمة الالتقاط غير منشأة لأن المستودع أو الصنف غير مهيأ للالتقاط.','إذن التسليم يُطبع بدون بيانات النقل لأنه لم تُنشأ شحنة.']]);
E('infor','PMS230','prod',['Work Center Schedule Manufacturing Order (PMS230)','جدولة أمر تصنيع على مركز عمل (PMS230)'],
['Schedules manufacturing order operations per work center by sorting on dates, schedule numbers or co-sorting keys, and lets you edit the schedule numbers.','يجدول عمليات أوامر التصنيع على مركز العمل بالترتيب حسب التواريخ أو أرقام الجدولة أو مفاتيح الترتيب، ويتيح تعديل أرقام الجدولة.'],
['Use it when two orders compete for the same machine and you need to fix the sequence.','يُستخدم عندما يتنافس أمران على الماكينة نفسها وتحتاج تثبيت التسلسل.'],
V_M3,['Work Orders (Manufacturing)'],['m3pms'],
[['Start Work Center Schedule Manufacturing Order (PMS230) and select the work center.','Choose the sorting order: start date, schedule number or co-sorting key.','Review the list of operations and change the schedule numbers to set the sequence.','Confirm the new sequence so the orders follow it.'],
['ابدأ جدولة أمر تصنيع على مركز عمل (PMS230) واختر مركز العمل.','اختر ترتيب الفرز: تاريخ البدء أو رقم الجدولة أو مفتاح الترتيب المساعد.','راجع قائمة العمليات وغيّر أرقام الجدولة لتحديد التسلسل.','أكّد التسلسل الجديد لتتبعه الأوامر.']],
['Two orders on work center WC01: the urgent order is moved to schedule number 1 and the second to 2, so the urgent one runs first.','أمران على مركز العمل WC01: يُنقل الأمر العاجل إلى رقم الجدولة 1 والثاني إلى 2، فيُنفّذ العاجل أولًا.'],
[['Operations do not appear because the work center has no released order operations.','New sequence is ignored because the schedule numbers were not confirmed.','Capacity is exceeded, so the schedule shows an overload warning.'],
['لا تظهر العمليات لأن مركز العمل ليس له عمليات أوامر مُطلقة.','التسلسل الجديد يُهمل لأن أرقام الجدولة لم تُؤكّد.','الطاقة متجاوزة، فيُظهر الجدول تحذير حمل زائد.']]);
E('infor','CRS530','hr',['Person. Open (CRS530)','فتح بيانات شخص (CRS530)'],
['Creates the employee record in M3 with the organizational placement and calendar that time and attendance depends on.','ينشئ سجل الموظف في M3 مع الموضع التنظيمي والتقويم الذي يعتمد عليه الحضور والانصراف.'],
['Use it before an employee can clock in or out, and when someone moves department or gets a new schedule.','يُستخدم قبل أن يتمكن الموظف من تسجيل الحضور، وعند انتقاله إلى قسم آخر أو تغيير جدوله.'],
V_M3,['Hire an Employee'],['m3crs'],
[['Start Person. Open (CRS530) and create the person record.','Enter the name, the organizational placement and the employee number.','Set the calendar and schedule that time and attendance uses.','Save, then test that the employee can clock in.'],
['ابدأ فتح بيانات شخص (CRS530) وأنشئ سجل الشخص.','أدخل الاسم والموضع التنظيمي والرقم الوظيفي.','حدّد التقويم والجدول الذي يستخدمه الحضور والانصراف.','احفظ ثم اختبر إمكان تسجيل حضور الموظف.']],
['A new operator is registered in department PROD with the day shift calendar, and can clock in the same day.','يُسجّل مشغل جديد في قسم PROD بتقويم الوردية النهارية، ويستطيع تسجيل حضوره في اليوم نفسه.'],
[['Employee cannot clock in because no person record exists.','Calendar is missing, so attendance entries are rejected.','Organizational placement does not exist, so the record cannot be saved.'],
['لا يستطيع الموظف تسجيل الحضور لعدم وجود سجل شخص.','التقويم ناقص، فتُرفض قيود الحضور.','الموضع التنظيمي غير موجود، فلا يمكن حفظ السجل.']]);
E('infor','QMS301','qm',['QI Request Specification. Open (QMS301)','فتح طلب فحص الجودة (QMS301)'],
['Creates the quality inspection request that carries the tests and limits a batch must meet before it is approved.','ينشئ طلب فحص الجودة الذي يحمل الاختبارات والحدود التي يجب أن تحققها الدفعة قبل اعتمادها.'],
['Use it when a receipt or a produced batch needs defined tests and an approval before release.','يُستخدم عندما يحتاج استلام أو دفعة منتجة إلى اختبارات محددة واعتماد قبل الإطلاق.'],
V_M3,['Inspect Receipts','QA01'],['m3qms'],
[['Start QI Request Specification. Open (QMS301) and create the request for the item and batch.','Select the specification and test sequences that apply, and the sampling requirement.','Record the results against each test and limit.','Approve or reject; the approval basis decides when the request closes automatically.'],
['ابدأ فتح طلب فحص الجودة (QMS301) وأنشئ الطلب للصنف والدفعة.','اختر المواصفة وتسلسلات الاختبار المطبقة ومتطلب أخذ العينات.','سجّل النتائج مقابل كل اختبار وحدوده.','اعتمد أو ارفض؛ ويحدد أساس الاعتماد متى يُغلق الطلب تلقائيًا.']],
['A 300 MT receipt gets a QI request with moisture, protein and aflatoxin tests; all results inside limits, and the approval basis closes the request as approved.','استلام 300 طن يحصل على طلب فحص باختبارات الرطوبة والبروتين والأفلاتوكسين؛ وكل النتائج داخل الحدود، ويغلق أساس الاعتماد الطلب كمعتمد.'],
[['No specification is found for the item and the request cannot be created.','Request stays open because the approval basis is set to manual and nobody approved.','Results are rejected because the measurement unit differs from the specification.'],
['لا توجد مواصفة للصنف فلا يمكن إنشاء الطلب.','يبقى الطلب مفتوحًا لأن أساس الاعتماد يدوي ولم يعتمد أحد.','تُرفض النتائج لأن وحدة القياس تختلف عن المواصفة.']]);
E('infor','ABS185','tr',['Automatic Bank Statement Reconciliation (ABS185)','المطابقة الآلية لكشف البنك (ABS185)'],
['Matches imported bank statement lines to open items and posts the resulting reconciliation in M3 financial management.','يطابق بنود كشف البنك المستوردة مع البنود المفتوحة ويرحّل المطابقة الناتجة في الإدارة المالية في M3.'],
['Use it each statement cycle instead of clearing payments and receipts by hand.','يُستخدم في كل دورة كشف بدلًا من مطابقة المدفوعات والمقبوضات يدويًا.'],
V_M3,['Reconcile Bank Statements (Cash Management)','GLS100'],['m3abs'],
[['Start Automatic Bank Statement Reconciliation (ABS185) and choose the bank account and statement.','Load the statement lines and let the process propose matches to open items.','Review the proposed matches and accept them, correcting any wrong pairing.','Post the reconciliation and check the remaining open items.'],
['ابدأ المطابقة الآلية لكشف البنك (ABS185) واختر الحساب البنكي والكشف.','حمّل بنود الكشف ودع العملية تقترح مطابقات مع البنود المفتوحة.','راجع المطابقات المقترحة واقبلها مع تصحيح أي إقران خاطئ.','رحّل المطابقة وتحقق من البنود المفتوحة المتبقية.']],
['Statement for account 1010 with 42 lines: 40 match automatically, one bank charge is posted as an adjustment, and one customer receipt is matched manually.','كشف الحساب 1010 بعدد 42 بندًا: 40 تُطابق آليًا، ومصروف بنكي واحد يُرحّل كتسوية، وإيصال عميل واحد يُطابق يدويًا.'],
[['Statement lines are not loaded because the import file format does not match the setup.','A line stays unmatched because the amount or the reference differs from the open item.','Reconciliation cannot post because the accounting period is closed.'],
['لا تُحمّل بنود الكشف لأن تنسيق الملف لا يطابق الإعداد.','يبقى بند غير مطابق لأن المبلغ أو المرجع يختلف عن البند المفتوح.','لا يمكن ترحيل المطابقة لأن فترة المحاسبة مغلقة.']]);
// ---------- NetSuite: fills fin, wm, sd, log, prod, hr, qm, tr ----------
E('netsuite','Transactions > Payables > Enter Bills','fin',['Enter Bills (vendor bill)','إدخال فاتورة مورد'],
['Records a vendor bill in NetSuite so the payable, the expense or inventory value, and the payment schedule are created.','يسجّل فاتورة مورد في NetSuite بحيث تُنشأ الحسابات الدائنة وقيمة المصروف أو المخزون وجدول الدفع.'],
['Use it for every supplier invoice, including bills matched to purchase orders and bills that arrive before the goods.','تُستخدم لكل فاتورة مورد، بما في ذلك الفواتير المطابقة لأوامر الشراء والفواتير التي تصل قبل البضاعة.'],
V_NS,['Purchase Orders (Procurement)','Enter Purchase Orders'],['nsbill'],
[['Go to Transactions > Payables > Enter Bills.','Choose the vendor and set the date, due date, account and the bill number from the supplier.','Add the lines, or use the purchase order and item receipt tabs to bill what was received.','Save, then approve if the standard vendor bill approval is enabled.'],
['انتقل إلى Transactions > Payables > Enter Bills.','اختر المورد وحدد التاريخ وتاريخ الاستحقاق والحساب ورقم الفاتورة من المورد.','أضف البنود، أو استخدم تبويبي أمر الشراء واستلام الأصناف لفوترة ما تم استلامه.','احفظ ثم اعتمد إذا كان اعتماد فواتير الموردين مفعّلًا.']],
['Bill INV-88231 from a grain supplier, 1,219,800 USD, dated 2026-12-21, due 2027-01-20, billed against PO 4500001 and its item receipt.','فاتورة INV-88231 من مورد حبوب بمبلغ 1,219,800 دولار بتاريخ 2026-12-21 تستحق 2027-01-20، مفوترة مقابل أمر الشراء 4500001 واستلام أصنافه.'],
[['Bill cannot be saved because the vendor record is inactive.','Purchase order quantities are not available to bill because nothing was received.','Period is closed for the bill date, so the posting is rejected.'],
['لا يمكن حفظ الفاتورة لأن سجل المورد غير نشط.','كميات أمر الشراء غير متاحة للفوترة لأنه لم يُستلم شيء.','الفترة مغلقة لتاريخ الفاتورة فتُرفض المحاسبة.']]);
E('netsuite','Transactions > Inventory > Transfer Inventory','wm',['Transfer Inventory','تحويل المخزون'],
['Records the movement of items between locations, decreasing on-hand in the source location and increasing it in the destination.','يسجّل نقل الأصناف بين المواقع، فيقل المتاح في الموقع المصدر ويزيد في الموقع الهدف.'],
['Use it for internal moves between warehouses or bins when the Multi-Location Inventory feature is enabled.','يُستخدم للنقل الداخلي بين المستودعات أو المواقع عند تفعيل ميزة تعدد مواقع المخزون.'],
V_NS,['Receive Order','Transactions > Inventory > Adjust Inventory'],['nstrf'],
[['Go to Transactions > Inventory > Transfer Inventory.','Set the date and the source location, then the transfer location.','Add the items and the quantity to transfer; use the inventory detail to pick bins or lots when advanced bin management is on.','Save, and check on-hand in both locations.'],
['انتقل إلى Transactions > Inventory > Transfer Inventory.','حدد التاريخ والموقع المصدر ثم الموقع الهدف للنقل.','أضف الأصناف والكمية المنقولة؛ واستخدم تفصيل المخزون لاختيار المواقع أو التشغيلات عند تفعيل إدارة المواقع المتقدمة.','احفظ وتحقق من المتاح في الموقعين.']],
['Transfer 200 bags of item 100-200 from warehouse A to warehouse B on 2026-12-05; warehouse A drops by 200 and warehouse B rises by 200.','تحويل 200 شيكارة من الصنف 100-200 من المستودع A إلى المستودع B في 2026-12-05؛ ينخفض A بمقدار 200 ويرتفع B بمقدار 200.'],
[['Transfer cannot be saved because the Multi-Location Inventory feature is not enabled.','Quantity is rejected because the source location does not have enough on hand.','Bin or lot detail is required but was not entered.'],
['لا يمكن حفظ التحويل لأن ميزة تعدد مواقع المخزون غير مفعّلة.','تُرفض الكمية لأن الموقع المصدر لا يملك رصيدًا كافيًا.','تفصيل الموقع أو التشغيلة مطلوب ولم يُدخل.']]);
E('netsuite','Transactions > Sales > Enter Sales Orders','sd',['Enter Sales Orders','إدخال أمر بيع'],
['Creates the sales order that reserves stock, drives fulfillment and billing, and carries the customer terms.','ينشئ أمر البيع الذي يحجز المخزون ويقود التنفيذ والفوترة ويحمل شروط العميل.'],
['Use it when a customer confirms an order and you need it to flow into fulfillment and invoicing.','يُستخدم عندما يؤكد العميل طلبًا وتحتاج أن ينتقل إلى التنفيذ والفوترة.'],
V_NS,['Fulfill Orders','Transactions > Sales > Bill Sales Orders'],['nsso'],
[['Go to Transactions > Sales > Enter Sales Orders.','Choose the customer, the date and the terms, and set the ship-to address.','Add the item lines with quantity, rate and, when needed, the location or department.','Save; the order appears in the open orders list ready for fulfillment.'],
['انتقل إلى Transactions > Sales > Enter Sales Orders.','اختر العميل والتاريخ والشروط وحدد عنوان الشحن.','أضف بنود الأصناف بالكمية والسعر، وعند الحاجة الموقع أو القسم.','احفظ؛ ويظهر الأمر في قائمة الأوامر المفتوحة جاهزًا للتنفيذ.']],
['Customer order for 100 MT soybean meal and 50 MT wheat bran, terms 14 days net, delivery 2026-12-10 to the customer silo.','أمر عميل لـ 100 طن كسب فول صويا و50 طن نخالة قمح، شروط 14 يومًا صافيًا، تسليم 2026-12-10 إلى صومعة العميل.'],
[['Order cannot be saved because the customer is on credit hold.','Item is not available for the location, so the line has no commitment.','Terms are missing for the customer, so the due date cannot be calculated.'],
['لا يمكن حفظ الأمر لأن العميل موقوف ائتمانيًا.','الصنف غير متاح للموقع فلا يوجد التزام على البند.','الشروط ناقصة للعميل فلا يمكن حساب تاريخ الاستحقاق.']]);
E('netsuite','Shipping > Shipping > Fulfill Orders','log',['Fulfill Orders','تنفيذ أوامر البيع'],
['Creates the item fulfillment that ships the order lines, reduces inventory and feeds the billing step.','ينشئ تنفيذ الأصناف الذي يشحن بنود الأمر ويخفض المخزون ويغذي خطوة الفوترة.'],
['Use it when the goods leave the warehouse, individually or through pick, pack and ship.','يُستخدم عند خروج البضاعة من المستودع، فرديًا أو عبر الالتقاط والتغليف والشحن.'],
V_NS,['Transactions > Sales > Enter Sales Orders','Manage Shipments'],['nsful'],
[['Go to Shipping > Shipping > Fulfill Orders.','Find the order, or use the pick, pack and ship flow when the warehouse is set up for it.','Confirm the quantities being shipped and the shipping method or carrier.','Save; the item fulfillment reduces inventory and the order becomes ready to bill.'],
['انتقل إلى Shipping > Shipping > Fulfill Orders.','اعثر على الأمر، أو استخدم مسار الالتقاط والتغليف والشحن إذا كان المستودع مهيأً له.','أكّد الكميات المشحونة وطريقة الشحن أو الناقل.','احفظ؛ فيخفض تنفيذ الأصناف المخزون ويصبح الأمر جاهزًا للفوترة.']],
['Fulfil 100 MT soybean meal on order SO-100001 with carrier pickup on 2026-12-10; inventory drops and the line is ready for the invoice.','تنفيذ 100 طن كسب فول صويا على الأمر SO-100001 مع استلام الناقل في 2026-12-10؛ ينخفض المخزون ويصبح البند جاهزًا للفاتورة.'],
[['Fulfillment cannot be saved because the order line is not committed.','Quantity exceeds what is available in the location.','Billing fails afterwards because the fulfillment was not marked shipped.'],
['لا يمكن حفظ التنفيذ لأن بند الأمر غير ملتزم.','الكمية تتجاوز المتاح في الموقع.','تفشل الفوترة لاحقًا لأن التنفيذ لم يُعلّم كمشحون.']]);
E('netsuite','Transactions > Manufacturing > Enter Work Orders','prod',['Enter Work Orders','إدخال أوامر تصنيع'],
['Creates the work order that builds an assembly from its bill of materials and tracks completion and component issue.','ينشئ أمر التصنيع الذي يبني منتجًا مجمعًا من قائمة مكوناته ويتابع الإنجاز وصرف المكونات.'],
['Use it when production must build a finished or semi-finished item and consume components.','يُستخدم عندما يجب أن ينتج التصنيع صنفًا نهائيًا أو نصف مصنع ويستهلك مكونات.'],
V_NS,['Work Orders (Manufacturing)','Transactions > Inventory > Transfer Inventory'],['nswork'],
[['Go to Transactions > Manufacturing > Enter Work Orders.','Choose the assembly item, quantity, location and the date the order should be completed.','Check the components that NetSuite pulls from the bill of materials and adjust if needed.','Save and release the order; issue components and record completion as production runs.'],
['انتقل إلى Transactions > Manufacturing > Enter Work Orders.','اختر الصنف المجمع والكمية والموقع وتاريخ الإنجاز المطلوب.','راجع المكونات التي يجلبها NetSuite من قائمة المكونات وعدّلها عند الحاجة.','احفظ وأطلق الأمر؛ واصرف المكونات وسجّل الإنجاز مع تنفيذ الإنتاج.']],
['Work order for 5 MT poultry feed mix at the feed mill, components 3.2 MT corn, 1.4 MT soybean meal, 0.1 MT premix and 0.3 MT limestone.','أمر تصنيع لـ 5 أطنان خلطة علف دواجن في مصنع الأعلاف، مكوناته 3.2 طن ذرة و1.4 طن كسب فول صويا و0.1 طن بريمكس و0.3 طن حجر جيري.'],
[['Work order cannot be saved because the assembly item has no bill of materials.','Components show a shortage because the location lacks stock.','Completion cannot be recorded before the components are issued.'],
['لا يمكن حفظ أمر التصنيع لأن الصنف المجمع ليس له قائمة مكونات.','المكونات تظهر كنقص لأن الموقع يفتقد المخزون.','لا يمكن تسجيل الإنجاز قبل صرف المكونات.']]);
E('netsuite','Lists > Employees > Employees','hr',['Employee records','سجلات الموظفين'],
['Holds the employee record that carries personal data, job and supervisor, pay and the permissions behind time and expense entries.','يحمل سجل الموظف البيانات الشخصية والوظيفة والمدير والأجر والصلاحيات التي تقف خلف قيود الوقت والمصروفات.'],
['Use it when hiring, changing a role or supervisor, or fixing a missing approval path.','يُستخدم عند التعيين أو تغيير الدور أو المدير أو إصلاح مسار اعتماد ناقص.'],
V_NS,['Personnel management workspace','Hire an Employee'],['nsemp'],
[['Go to Lists > Employees > Employees > New.','Enter the name, email, subsidiary, department, location, job title and supervisor.','Set the pay rates, currency and any expense or time approval limits.','Assign the role that gives the right access, then save.'],
['انتقل إلى Lists > Employees > Employees > New.','أدخل الاسم والبريد والشركة التابعة والقسم والموقع والمسمى الوظيفي والمدير.','حدد معدلات الأجر والعملة وأي حدود اعتماد للمصروفات أو الوقت.','أسند الدور الذي يمنح الصلاحية المناسبة ثم احفظ.']],
['A new warehouse supervisor is added under the operations department with approval limits of 5,000 EGP for expenses.','يُضاف مشرف مستودع جديد تحت قسم العمليات بحدود اعتماد 5,000 جنيه للمصروفات.'],
[['Employee cannot be saved because the email already belongs to another record.','Approval routing fails because no supervisor is set.','Role assignment is refused because the employee has no subsidiary access.'],
['لا يمكن حفظ الموظف لأن البريد مسجل لسجل آخر.','يفشل توجيه الاعتماد لأنه لم يُحدد مدير.','يُرفض إسناد الدور لأن الموظف بلا صلاحية على الشركة التابعة.']]);
E('netsuite','Quality > Setup > Inspections > Quality Inspection','qm',['Quality Inspection','فحص الجودة'],
['Creates the quality inspection record for a lot or receipt, with the inspection type, sampling requirement and the results that decide acceptance.','ينشئ سجل فحص الجودة للتشغيلة أو الاستلام، مع نوع الفحص ومتطلب أخذ العينات والنتائج التي تحدد القبول.'],
['Use it when a received lot or a produced batch must be inspected before it can be used or shipped.','يُستخدم عندما يجب فحص تشغيلة مستلمة أو دفعة منتجة قبل استخدامها أو شحنها.'],
V_NS,['Inspect Receipts','QA01'],['nsqi'],
[['Go to Quality > Setup > Inspections > Quality Inspection > New.','Choose the inspection type and the sampling requirement, and set the item and lot.','Enter the results for each characteristic, or collect them from the tablet interface.','Save and complete the inspection so the lot is accepted or rejected.'],
['انتقل إلى Quality > Setup > Inspections > Quality Inspection > New.','اختر نوع الفحص ومتطلب أخذ العينات وحدد الصنف والتشغيلة.','أدخل نتائج كل خاصية، أو اجمعها من واجهة الجهاز اللوحي.','احفظ وأكمل الفحص لتُقبل التشغيلة أو تُرفض.']],
['Inspection of batch B-2026-1220: moisture 13.5 percent and protein 8.4 percent, both inside the limits, so the lot is accepted.','فحص التشغيلة B-2026-1220: الرطوبة 13.5% والبروتين 8.4%، وكلاهما داخل الحدود، فتُقبل التشغيلة.'],
[['Quality Management SuiteApp is not installed, so the menus are missing.','Inspection cannot be completed because a characteristic has no result.','Lot stays in inspection status because the inspection was left open.'],
['حزمة إدارة الجودة غير مثبتة، فلا تظهر القوائم.','لا يمكن إكمال الفحص لأن خاصية بلا نتيجة.','تبقى التشغيلة في حالة الفحص لأن الفحص تُرك مفتوحًا.']]);
E('netsuite','Transactions > Bank > Reconcile Account Statement','tr',['Reconcile Account Statement','مطابقة كشف الحساب البنكي'],
['Clears the transactions that appear on the bank statement against the account, so the book balance matches the bank balance.','يُطابق الحركات الظاهرة في كشف البنك مع الحساب، ليتساوى رصيد الدفاتر مع رصيد البنك.'],
['Use it at each statement date, after importing or entering the statement.','يُستخدم في كل تاريخ كشف، بعد استيراد الكشف أو إدخاله.'],
V_NS,['Reconcile Bank Statements (Cash Management)','FEBA_BANK_STATEMENT'],['nsbank'],
[['Go to Transactions > Bank > Reconcile Account Statement.','Choose the bank account, the statement date and the ending balance from the statement.','Check off the transactions that appear on the statement, and add any bank charge or interest not yet recorded.','Save when the difference is zero, so the reconciliation is closed for that date.'],
['انتقل إلى Transactions > Bank > Reconcile Account Statement.','اختر الحساب البنكي وتاريخ الكشف والرصيد الختامي من الكشف.','علّم الحركات الظاهرة في الكشف، وأضف أي مصروف أو فائدة بنكية لم تُسجل بعد.','احفظ عندما يصبح الفرق صفرًا، فتُغلق المطابقة لذلك التاريخ.']],
['Statement for the main account on 2026-12-31: 38 lines cleared, a 450 EGP bank fee added, and the difference reaches zero.','كشف الحساب الرئيسي في 2026-12-31: مُطابقت 38 حركة، وإضافة مصروف بنكي 450 جنيهًا، ويصل الفرق إلى صفر.'],
[['Difference does not reach zero because a deposit is missing from the books.','Reconciliation cannot be saved because a previous statement date is still open.','Bank fee must be entered as a transaction before it can be cleared.'],
['الفرق لا يصل إلى صفر لأن إيداعًا ناقص في الدفاتر.','لا يمكن حفظ المطابقة لأن تاريخ كشف سابق ما زال مفتوحًا.','يجب إدخال المصروف البنكي كحركة قبل مطابقته.']]);

ERP.TPL_AR={
pr:{h:{docno:'PR-2026-0001',date:'2026-12-01',dept:'الإنتاج',plant:'المصنع 01',needby:'2026-12-15',to:'فريق المشتريات',from:'مدير المصنع'},
 r:[['أكياس تعبئة 50 كجم','2000','قطعة','0.45'],['طبليات خشبية','100','قطعة','8.50'],['قطعة غيار سير ناقل','2','قطعة','120.00']]},
po:{h:{docno:'PO-4500001',date:'2026-12-01',to:'مسؤول المورد',vendor:'شركة مثال لتجارة الحبوب',terms:'30 يومًا صافيًا',delivery:'2026-12-20',incoterm:'CIF الإسكندرية',from:'مدير المشتريات'},
 r:[['ذرة صفراء علفية','5000','طن','245.00'],['كسب فول صويا 46%','1000','طن','410.00']]},
gr:{h:{docno:'GR-5000001',date:'2026-12-20',po:'PO-4500001',vendor:'شركة مثال لتجارة الحبوب',loc:'صومعة 3',to:'فريق المشتريات',from:'أمين المستودع'},
 r:[['ذرة صفراء علفية','5000','4980','طن'],['كسب فول صويا 46%','1000','1000','طن']]},
vinv:{h:{docno:'INV-88231',date:'2026-12-21',po:'PO-4500001',vendor:'شركة مثال لتجارة الحبوب',due:'2027-01-20',to:'الحسابات الدائنة',from:'المشتريات'},
 r:[['ذرة صفراء علفية','4980','طن','245.00'],['كسب فول صويا 46%','1000','طن','410.00']]},
so:{h:{docno:'SO-100001',date:'2026-12-01',to:'مسؤول العميل',customer:'مطحن علف مثال',terms:'14 يومًا صافيًا',delivery:'2026-12-10',place:'صومعة العميل',from:'مدير المبيعات'},
 r:[['كسب فول صويا 46%','100','طن','420.00'],['نخالة قمح','50','طن','190.00']]},
dn:{h:{docno:'DL-80001',date:'2026-12-10',so:'SO-100001',customer:'مطحن علف مثال',truck:'أ ب ج 1234',to:'مسؤول العميل',from:'اللوجستيات'},
 r:[['كسب فول صويا 46%','100','طن'],['نخالة قمح','50','طن']]},
cinv:{h:{docno:'INV-2026-0100',date:'2026-12-10',so:'SO-100001',customer:'مطحن علف مثال',due:'2026-12-24',to:'حسابات العملاء',from:'الحسابات المدينة'},
 r:[['كسب فول صويا 46%','100','طن','420.00'],['نخالة قمح','50','طن','190.00']]},
pay:{h:{docno:'PAY-7001',date:'2026-12-22',party:'شركة مثال لتجارة الحبوب',bank:'الحساب الرئيسي',to:'مسؤول المالية',from:'الخزينة'},
 r:[['INV-88231','1219800.00'],['INV-88240','410000.00']]},
po2:{h:{docno:'PRD-1000123',date:'2026-12-02',prod:'خلطة علف دواجن',qty:'5',plant:'المصنع 01',to:'مشرف الإنتاج',from:'المخطط'},
 r:[['ذرة صفراء','3.2','طن'],['كسب فول صويا 46%','1.4','طن'],['بريمكس','0.1','طن'],['حجر جيري','0.3','طن']]},
qi:{h:{docno:'QL-900001',date:'2026-12-20',material:'ذرة صفراء علفية',batch:'B-2026-1220',to:'فريق المشتريات',from:'مختبر الجودة'},
 r:[['الرطوبة','13.5','% حد أقصى 14.0'],['البروتين','8.4','% حد أدنى 8.0'],['الأفلاتوكسين','4','ppb حد أقصى 20']]}
};
// Wrap the template renderer: in Arabic mode, swap the sample values for Arabic ones
// (document numbers, dates and currency codes stay unchanged on purpose).
const orig=ERP.tplHtml;
ERP.tplHtml=function(e,lang){
 const html=orig(e,lang);
 if(lang!=='ar'||!html)return html;
 const k=ERP.tplKey(e),A=ERP.TPL_AR[k];
 if(!A)return html;
 const box=document.createElement('template');box.innerHTML=html;
 const root=box.content;
 root.querySelectorAll('[data-h]').forEach(function(i){const v=A.h[i.getAttribute('data-h')];if(v!=null)i.setAttribute('value',v);});
 root.querySelectorAll('#tplT tbody tr').forEach(function(tr,idx){
  const rv=A.r[idx];if(!rv)return;
  tr.querySelectorAll('[data-c]').forEach(function(i,ci){if(rv[ci]!=null)i.setAttribute('value',rv[ci]);});
 });
 return box.innerHTML;
};

})();
// ---------- Oracle E-Business Suite (12.2 / 11i docs): separate product from Oracle Fusion Cloud ----------
(function(){
const S=(k,name,url)=>ERP.sources.push({k,name,url,type:'Official docs'});
S('ebspo','Oracle Purchasing User\'s Guide - Navigation Paths','https://docs.oracle.com/cd/E18727_01/doc.121/e13410/T446883T443961.htm');
S('ebsap','Oracle Payables User\'s Guide - Navigation Paths (12.2)','https://docs.oracle.com/cd/E26401_01/doc.122/e48760/T295436T367736.htm');
S('ebsinv','Oracle Inventory User\'s Guide - Navigation Paths','https://docs.oracle.com/cd/E18727-01/doc.121/e13450/T291651T471479.htm');
S('ebswms','Oracle Warehouse Management User\'s Guide - Navigation Paths (12.2)','https://docs.oracle.com/cd/E26401_01/doc.122/e48830/T211976T318285.htm');
S('ebswip','Oracle Work in Process User\'s Guide - menu paths','https://docs.oracle.com/cd/A60725_05/html/comnls/us/menu/work_in.htm');
S('ebsq','Oracle Quality User\'s Guide - Navigation Paths','https://docs.oracle.com/cd/E18727-01/doc.121/e13612/T240092T240537.htm');
S('ebscm','Oracle Cash Management User\'s Guide - Navigation Paths (12.2)','https://docs.oracle.com/cd/E26401_01/doc.122/e48900/T359831T359841.htm');
S('ebsshp','Oracle Shipping Execution User\'s Guide - navigation paths','https://docs.oracle.com/cd/E18727-01/doc.121/e13431/T414830T414845.htm');
S('ebsom','Oracle Order Management User\'s Guide (12.2) - sales order windows and Sales Order HTML page','https://docs.oracle.com/cd/E26401_01/doc.122/e48843/T335476T633093.htm');
S('ebshr','Oracle HRMS Help - Entering a New Employee (Enter Person form)','https://docs.oracle.com/cd/A60725_05/html/comnls/us/per/perwse01.htm');
const V='Oracle E-Business Suite (12.2 / 11i documentation; responsibility menus differ by setup)';
var ebs_sys={k:'ebs',en:'Oracle EBS (E-Business Suite)',ar:'أوراكل إي بي إس',vendor:'Oracle',ready:false};
if(!ERP.systems.some(function(s){return s.k==='ebs'})){var oi=ERP.systems.findIndex(function(s){return s.k==='oracle'});ERP.systems.splice(oi<0?ERP.systems.length:oi+1,0,ebs_sys);}

E('ebs','Purchase Orders > Purchase Orders','proc',['Enter a Purchase Order','إدخال أمر شراء'],
['Enters a purchase order in Oracle Purchasing against a supplier, with price, quantity and delivery terms, and approves it so it can be received and matched.','يُدخل أمر شراء في Oracle Purchasing على مورد بالسعر والكمية وشروط التسليم، ويُعتمد ليصبح قابلًا للاستلام والمطابقة.'],
['Use it for direct buys and for converting an approved requisition into a purchase order.','يُستخدم للشراء المباشر ولتحويل طلب شراء معتمد إلى أمر شراء.'],
V,['Invoices > Entry > Invoices'],['ebspo'],
[['Open the Purchasing responsibility and choose Purchase Orders > Purchase Orders.','Enter supplier, ship-to and bill-to, then the lines with item, quantity and price.','Approve the order; the approval action sends it to the supplier and makes it receivable.'],
['افتح مسؤولية المشتريات واختر Purchase Orders > Purchase Orders.','أدخل المورد وموقع التسليم والفوترة ثم البنود بالصنف والكمية والسعر.','اعتمد الأمر؛ فيُرسل للمورد ويصبح قابلًا للاستلام.']],
['Order 5,000 MT yellow corn from a grain supplier at 245 USD/MT, ship-to the Alexandria warehouse, delivery 2026-12-20.','أمر شراء 5,000 طن ذرة صفراء من مورد حبوب بسعر 245 دولارًا للطن، التسليم إلى مستودع الإسكندرية في 2026-12-20.'],
[['Order cannot be approved because the buyer has no approval limit for the amount.','Supplier site is not valid for the ship-to organization.','Price is missing for the item and supplier combination.'],
['لا يمكن اعتماد الأمر لأن المشتري ليس له حد اعتماد لهذا المبلغ.','موقع المورد غير صالح لمنظمة التسليم.','السعر ناقص لتوليفة الصنف والمورد.']]);
E('ebs','Invoices > Entry > Invoices','fin',['Enter an Invoice (Payables)','إدخال فاتورة (الحسابات الدائنة)'],
['Enters a supplier invoice in Oracle Payables and matches it to the purchase order and receipt, so it can be validated, approved and paid.','يُدخل فاتورة مورد في Oracle Payables ويطابقها مع أمر الشراء والاستلام لتُتحقق وتُعتمد وتُدفع.'],
['Use it for every supplier invoice, matched or unmatched.','يُستخدم لكل فاتورة مورد، مطابقة أو غير مطابقة.'],
V,['Purchase Orders > Purchase Orders'],['ebsap'],
[['Open the Payables responsibility and choose Invoices > Entry > Invoices.','Enter the supplier, invoice number, date, amount and the distribution lines.','Match to the purchase order or receipt when required, then validate the invoice.'],
['افتح مسؤولية الحسابات الدائنة واختر Invoices > Entry > Invoices.','أدخل المورد ورقم الفاتورة والتاريخ والمبلغ وبنود التوزيع.','طابق مع أمر الشراء أو الاستلام عند الطلب ثم تحقق من الفاتورة.']],
['Invoice INV-88231 from a grain supplier, 1,219,800 USD, dated 2026-12-21, matched to PO 4500001.','الفاتورة INV-88231 من مورد حبوب بمبلغ 1,219,800 دولار بتاريخ 2026-12-21 ومطابقة لأمر الشراء 4500001.'],
[['Invoice is on hold: the match variance exceeds the tolerance.','Accounting period is closed for the invoice date.','Supplier site is inactive for the payment terms used.'],
['الفاتورة موقوفة: فرق المطابقة يتجاوز حد السماح.','الفترة المحاسبية مغلقة لتاريخ الفاتورة.','موقع المورد غير نشط لشروط الدفع المستخدمة.']]);
E('ebs','Transactions > Interorganization Transfer','inv',['Interorganization Transfer','تحويل بين المنظمات'],
['Moves inventory between organizations or subinventories in Oracle Inventory and records the shipment and receipt of the transferred quantity.','ينقل المخزون بين المنظمات أو المخازن الفرعية في Oracle Inventory ويسجّل شحن الكمية المنقولة واستلامها.'],
['Use it to balance stock between warehouses without a purchase or a sale.','يُستخدم لموازنة المخزون بين المستودعات بدون شراء أو بيع.'],
V,['Receiving > All'],['ebsinv'],
[['Open the Inventory responsibility and choose Transactions > Interorganization Transfer.','Enter the source and destination organizations, item and quantity, and the transfer date.','Save to ship the quantity; the destination organization receives it.'],
['افتح مسؤولية المخزون واختر Transactions > Interorganization Transfer.','أدخل المنظمة المصدر والهدف والصنف والكمية وتاريخ التحويل.','احفظ لشحن الكمية وتستلمها المنظمة الهدف.']],
['Transfer 200 bags of item 100-200 from the Cairo warehouse to the Alexandria warehouse on 2026-12-05.','تحويل 200 شيكارة من الصنف 100-200 من مستودع القاهرة إلى مستودع الإسكندرية في 2026-12-05.'],
[['Transfer fails because the destination organization has no shipping network with the source.','Quantity exceeds on-hand in the source subinventory.','Item is not assigned to the destination organization.'],
['يفشل التحويل لأن المنظمة الهدف لا تملك شبكة شحن مع المصدر.','الكمية تتجاوز المتاح في المخزن الفرعي المصدر.','الصنف غير مسند للمنظمة الهدف.']]);
E('ebs','Receiving > All','wm',['Receive Goods (WMS)','استلام البضاعة (إدارة المستودعات)'],
['Oracle Warehouse Management receiving records inbound goods against a purchase order or an advance shipment notice and directs them to a put-away location.','يسجّل استلام Oracle Warehouse Management البضاعة الواردة مقابل أمر شراء أو إشعار شحن مسبق ويوجّهها إلى موقع تخزين.'],
['Use it when the truck arrives and goods must be received, checked and put away.','يُستخدم عند وصول الشاحنة والحاجة لاستلام البضاعة وفحصها وتخزينها.'],
V,['Tasks > Acc Next Task','Purchase Orders > Purchase Orders'],['ebswms'],
[['Open the Warehouse Management responsibility and choose Receiving > All.','Find the expected receipt or enter the purchase order and the received quantities.','Confirm the receipt; WMS generates the put-away task for the material handling equipment or the operator.'],
['افتح مسؤولية إدارة المستودعات واختر Receiving > All.','اعثر على الاستلام المتوقع أو أدخل أمر الشراء والكميات المستلمة.','أكّد الاستلام؛ ويولّد النظام مهمة التخزين للمعدة أو للمشغل.']],
['Receive 4,980 MT of yellow corn against PO 4500001; WMS creates put-away tasks to silo 3.','استلام 4,980 طنًا من الذرة الصفراء مقابل أمر الشراء 4500001؛ ويولّد النظام مهام تخزين إلى الصومعة 3.'],
[['Receipt is rejected because the quantity exceeds the ordered tolerance.','No put-away task is created because the item has no put-away rule.','Label cannot be printed: the label format is not assigned to the printer.'],
['يُرفض الاستلام لأن الكمية تتجاوز حد التسامح المطلوب.','لا تُنشأ مهمة تخزين لأن الصنف ليس له قاعدة تخزين.','لا يمكن طباعة الملصق: تنسيق الملصق غير مسند للطابعة.']]);
E('ebs','Discrete > AutoCreate Orders','prod',['AutoCreate Discrete Jobs','إنشاء أوامر عمل تلقائيًا'],
['Creates discrete work orders in Oracle Work in Process from a planned order or a sales order, carrying the assembly, quantity and routing.','ينشئ أوامر عمل منفصلة في Oracle Work in Process من أمر مخطّط أو أمر بيع، مع المجمّع والكمية والمسار.'],
['Use it to turn a production plan or a make-to-order sales line into jobs on the shop floor.','يُستخدم لتحويل خطة إنتاج أو بند بيع للتصنيع إلى أوامر عمل على أرض المصنع.'],
V,['Work Orders (Manufacturing)'],['ebswip'],
[['Open the Work in Process responsibility and choose Discrete > AutoCreate Orders.','Enter the source: planned orders, sales orders or the item and quantity you need.','Review the proposed jobs, adjust dates and quantities, then create them.'],
['افتح مسؤولية الإنتاج واختر Discrete > AutoCreate Orders.','أدخل المصدر: أوامر مخططة أو أوامر بيع أو الصنف والكمية المطلوبة.','راجع أوامر العمل المقترحة وعدّل التواريخ والكميات ثم أنشئها.']],
['Create a job for 5 MT of poultry feed mix from this week\u2019s planned orders, starting 2026-12-02.','إنشاء أمر عمل لإنتاج 5 أطنان خلطة علف دواجن من الأوامر المخططة لهذا الأسبوع بدءًا من 2026-12-02.'],
[['No rows appear because the plan has no unassigned planned orders for the item.','Job cannot be created because the assembly has no routing.','Supply is short: components are not available for the requested start date.'],
['لا تظهر صفوف لأن الخطة ليس بها أوامر مخططة غير مسندة للصنف.','لا يمكن إنشاء أمر العمل لأن المجمّع ليس له مسار تصنيع.','الإمداد ناقص: المكونات غير متاحة لتاريخ البدء المطلوب.']]);
E('ebs','Quality > Results','qm',['Enter Quality Results','إدخال نتائج الجودة'],
['Records inspection results in Oracle Quality against a collection plan, so a lot or a job can be accepted or rejected on measured values.','يسجّل نتائج الفحص في Oracle Quality مقابل خطة تجميع، لتُقبل التشغيلة أو تُرفض بناءً على قيم مقاسة.'],
['Use it when material must be measured and the result recorded against the collection plan.','يُستخدم عند الحاجة لقياس المادة وتسجيل النتيجة مقابل خطة التجميع.'],
V,['Results > Inquiries > Action Log'],['ebsq'],
[['Open the Quality responsibility and choose Quality > Results.','Select the collection plan and the source document (receipt, job or lot).','Enter the measured values for each collection element and save; the action rules decide acceptance.'],
['افتح مسؤولية الجودة واختر Quality > Results.','اختر خطة التجميع والمستند المصدر (استلام أو أمر عمل أو تشغيلة).','أدخل القيم المقاسة لكل عنصر تجميع واحفظ؛ وتحدد قواعد الإجراءات القبول.']],
['Record moisture 13.5 percent and protein 8.4 percent for batch B-2026-1220 against the incoming material plan; both inside limits.','تسجيل الرطوبة 13.5% والبروتين 8.4% للتشغيلة B-2026-1220 مقابل خطة المواد الواردة، وكلاهما داخل الحدود.'],
[['No collection plan is available for the item and source document.','Value is rejected because it is outside the specification limits.','Result cannot be saved because the plan is not enabled for the organization.'],
['لا توجد خطة تجميع متاحة للصنف والمستند المصدر.','تُرفض القيمة لأنها خارج حدود المواصفة.','لا يمكن حفظ النتيجة لأن الخطة غير مفعّلة للمنظمة.']]);
E('ebs','Bank Reconciliation > Manual Clearing > Clear Transactions','tr',['Clear Bank Transactions','مطابقة حركات البنك'],
['Manually clears bank statement lines against payments and receipts in Oracle Cash Management, and creates the adjustments for bank charges and errors.','يطابق يدويًا بنود كشف البنك مع المدفوعات والمقبوضات في Oracle Cash Management، وينشئ تسويات المصاريف والأخطاء البنكية.'],
['Use it when automatic reconciliation leaves items unmatched or a bank error must be corrected.','يُستخدم عندما تترك المطابقة الآلية بنودًا غير مطابقة أو عند تصحيح خطأ بنكي.'],
V,['Invoices > Entry > Invoices'],['ebscm'],
[['Open the Cash Management responsibility and choose Bank Reconciliation > Manual Clearing > Clear Transactions.','Enter the bank account and statement line, and find the matching payment or receipt.','Clear the transaction, create an adjustment for a bank charge, then complete the reconciliation.'],
['افتح مسؤولية إدارة النقد واختر Bank Reconciliation > Manual Clearing > Clear Transactions.','أدخل الحساب البنكي وبند الكشف واعثر على الدفعة أو الإيصال المطابق.','طابق الحركة، وأنشئ تسوية للمصروف البنكي، ثم أكمل المطابقة.']],
['A 450 EGP bank fee on the December statement: clear the line, create the bank charge adjustment, and the statement balances.','مصروف بنكي 450 جنيهًا في كشف ديسمبر: مطابقة البند وإنشاء تسوية المصروف البنكي ليتوازن الكشف.'],
[['Transaction cannot be cleared because the amount or currency differs.','Statement cannot be completed because the difference is not zero.','Accounting period is closed for the adjustment date.'],
['لا يمكن مطابقة الحركة لأن المبلغ أو العملة مختلفة.','لا يمكن إكمال الكشف لأن الفرق ليس صفرًا.','الفترة المحاسبية مغلقة لتاريخ التسوية.']]);
E('ebs','Shipping > Transactions','log',['Ship Confirm a Delivery','تأكيد شحن تسليم'],
['Confirms shipment of a delivery in Oracle Shipping Execution, which records the quantities shipped, closes the delivery lines and creates the inventory issue.','يؤكد شحن التسليم في Oracle Shipping Execution، فيسجل الكميات المشحونة ويغلق بنود التسليم وينشئ صرف المخزون.'],
['Use it when goods leave the warehouse and the shipment must be recorded against the delivery and the order.','يُستخدم عند خروج البضاعة من المستودع وتسجيل الشحنة على التسليم والطلب.'],
V,['Transactions > Query Manager'],['ebsshp'],
[['Open the Order Management or Shipping responsibility and choose Shipping > Transactions.','Query the delivery by order number or delivery name, then open its lines and details.','Choose Ship Confirm, verify quantities and the ship-from and ship-to, then confirm.'],
['افتح مسؤولية إدارة الطلبات أو الشحن واختر Shipping > Transactions.','استعلم عن التسليم برقم الطلب أو اسم التسليم ثم افتح بنوده وتفاصيله.','اختر Ship Confirm وتحقق من الكميات ومن موقع الشحن والوصول ثم أكّد.']],
['Ship 12 MT of packed yellow corn on delivery 100294 to the customer on 2026-12-03 and confirm it to close the lines.','شحن 12 طنًا من الذرة الصفراء المعبأة في التسليم 100294 إلى العميل في 2026-12-03 وتأكيده لإغلاق البنود.'],
[['Delivery line cannot be ship confirmed because it is not staged or picked.','Shipped quantity exceeds the ordered quantity and the tolerance.','Ship-from organization has no on-hand for the item.'],
['لا يمكن تأكيد شحن بند التسليم لأنه غير مجهّز أو غير منتقى.','الكمية المشحونة تتجاوز الكمية المطلوبة والسماحية.','منظمة الشحن ليس بها رصيد للصنف.']]);
E('ebs','Sales Orders (Order Management)','sd',['Create a Sales Order','إنشاء أمر بيع'],
['Creates a customer sales order in Oracle Order Management. The cited Oracle guide documents the sales order windows, the Order Organizer and the Sales Order HTML page used to create a sales order; it does not state the menu path, so none is given here.','يُنشئ أمر بيع لعميل في Oracle Order Management. الدليل المذكور يوثق نوافذ أوامر البيع وOrder Organizer وصفحة Sales Order HTML المستخدمة لإنشاء أمر بيع، لكنه لا يذكر مسار القائمة، ولذلك لم يُكتب مسار هنا.'],
['Use it when a customer order must be entered and then priced, scheduled and shipped. Feature confirmed by the Oracle Order Management guide; navigation path not confirmed by the source.','يُستخدم عند إدخال طلب عميل ثم تسعيره وجدولته وشحنه. الميزة مؤكدة من دليل Oracle Order Management، أما مسار القائمة فغير مؤكد من المصدر.'],
V,['Shipping > Transactions'],['ebsom','ebsshp'],
[['Open Oracle Order Management and use the sales order window or the Sales Order HTML page described in the guide (menu path not stated in the source).','Enter the customer, the order type and the ordered items with quantity and price.','Book the order so it can be scheduled, picked and shipped.'],
['افتح Oracle Order Management واستخدم نافذة أمر البيع أو صفحة Sales Order HTML الموصوفة في الدليل (المسار غير مذكور في المصدر).','أدخل العميل ونوع الطلب والأصناف المطلوبة بالكمية والسعر.','احجز الطلب ليصبح قابلًا للجدولة والانتقاء والشحن.']],
['Sales order for 20 MT of yellow corn to a feed mill customer at 262 USD/MT, requested delivery 2026-12-10, order type standard.','أمر بيع 20 طنًا من الذرة الصفراء لعميل مصنع أعلاف بسعر 262 دولارًا للطن، التسليم المطلوب 2026-12-10، نوع الطلب قياسي.'],
[['Order line is not bookable because the item is not orderable in this organization.','Price cannot be found for the customer and item combination.','Requested date cannot be scheduled because supply is short.'],
['بند الطلب غير قابل للحجز لأن الصنف غير قابل للطلب في هذه المنظمة.','لا يمكن إيجاد سعر لتوليفة العميل والصنف.','لا يمكن جدولة التاريخ المطلوب لأن الإمداد ناقص.']]);
E('ebs','Enter Person (Oracle HRMS)','hr',['Enter a New Employee','إدخال موظف جديد'],
['Enters and maintains an employee record in Oracle HRMS. The cited Oracle HRMS Help page documents the Enter Person form used for basic personal information, addresses and work assignment details; it does not state the menu path, so none is given here.','يُدخل ويحدّث سجل الموظف في Oracle HRMS. صفحة مساعدة Oracle HRMS المذكورة توثق نموذج Enter Person للبيانات الشخصية والعناوين وتفاصيل الواجبات الوظيفية، لكنها لا تذكر مسار القائمة، ولذلك لم يُكتب مسار هنا.'],
['Use it when a new hire must be created with personal data, address and assignment before payroll and time management. Feature confirmed by Oracle HRMS Help; navigation path not confirmed by the source.','يُستخدم عند إنشاء موظف جديد ببياناته وعنوانه وواجباته قبل كشوف الرواتب وإدارة الوقت. الميزة مؤكدة من Oracle HRMS Help، أما مسار القائمة فغير مؤكد من المصدر.'],
V,['Purchase Orders > Purchase Orders'],['ebshr'],
[['Open Oracle HRMS and use the Enter Person form described in the help page (menu path not stated in the source).','Enter name, person type and the effective date, then the required details for employees: gender, employee number and date of birth.','Add the address and the work assignment details, then save the record.'],
['افتح Oracle HRMS واستخدم نموذج Enter Person الموصوف في صفحة المساعدة (المسار غير مذكور في المصدر).','أدخل الاسم ونوع الشخص والتاريخ الفعلي، ثم البيانات المطلوبة للموظف: النوع ورقم الموظف وتاريخ الميلاد.','أضف العنوان وتفاصيل الواجبات الوظيفية ثم احفظ السجل.']],
['New hire: person type Employee, hire date 2026-12-05, employee number 4417, assigned to the Alexandria warehouse organization.','موظف جديد: نوع الشخص Employee، تاريخ التعيين 2026-12-05، رقم الموظف 4417، مسند إلى منظمة مستودع الإسكندرية.'],
[['Person cannot be saved because the employee number already exists.','Hire date is outside the open payroll period.','Assignment cannot be created because the organization has no valid payroll.'],
['لا يمكن حفظ الشخص لأن رقم الموظف موجود بالفعل.','تاريخ التعيين خارج فترة الرواتب المفتوحة.','لا يمكن إنشاء الواجبات لأن المنظمة ليس لها راتب صالح.']]);
})();
