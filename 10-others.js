(function(){
ERP.sources.push(
 {k:'dstep',name:'Microsoft Learn - Create a purchase order (D365 SCM)',url:'https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/tasks/create-purchase-order',type:'Official docs'},
 {k:'dspo',name:'Microsoft Learn - Purchase order overview',url:'https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-order-overview',type:'Official docs'},
 {k:'dsprod',name:'Microsoft Learn - Create a production order',url:'https://learn.microsoft.com/en-us/dynamics365/supply-chain/production-control/tasks/create-production-order',type:'Official docs'},
 {k:'dsso',name:'Microsoft Learn - Create sales orders',url:'https://learn.microsoft.com/en-us/dynamics365/supply-chain/sales-marketing/tasks/create-sales-orders',type:'Official docs'},
 {k:'dfap',name:'Microsoft Learn - Record a vendor invoice in the invoice journal',url:'https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/tasks/record-vendor-invoice-invoice-journal',type:'Official docs'},
 {k:'orso',name:'Oracle Fusion Cloud SCM - Create Sales Orders',url:'https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/fauom/create-sales-orders.html',type:'Official docs'},
 {k:'orrec',name:'Oracle Fusion Cloud SCM - Receipt Creation',url:'https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/famli/receipt-creation.html',type:'Official docs'},
 {k:'nspo',name:'NetSuite Help - Entering a Purchase Order',url:'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N2400504.html',type:'Official docs'},
 {k:'nsrec',name:'NetSuite Help - Receiving Purchase Orders',url:'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N2411320.html',type:'Official docs'},
 {k:'m3po',name:'Infor M3 - Create, Release, and Display Purchase Order (PPS200)',url:'https://docs.infor.com/m3udi/2026.08/en-us/m3beud/prochs/pps600.html',type:'Official docs'},
 {k:'lnpo',name:'Infor LN - Purchase Orders (tdpur4100m000)',url:'https://docs.infor.com/ln/10.3/en-us/lnolh/help/td/pur/tdpur4100m000.html',type:'Official docs'});
function X(sys,ver,code,dept,n,d,u,rel,src,st,ex,er,tpl){E(sys,code,dept,n,d,u,ver,rel,src,st,ex,er);if(tpl)ERP.entries[ERP.entries.length-1].tpl=tpl}
const G=['Always confirm the exact screen names in your own release before use','تأكد دائمًا من أسماء الشاشات الدقيقة في إصدارك قبل الاستخدام'];
const S4='SAP S/4HANA (on-premise)';
X('s4',S4,'BP','proc',['Maintain Business Partner','صيانة الشريك التجاري'],
 ['In S/4HANA BP replaces XD01, XK01, FD01 and FK01 for customers and vendors; the old codes redirect to Business Partner.','في S/4HANA يحل BP محل XD01 وXK01 وFD01 وFK01 للعملاء والموردين والأكواد القديمة تحوّل إليه.'],
 ['Enter BP, create a person or organisation, add the vendor and/or customer role, save.','أدخل BP وأنشئ شخصًا أو منظمة وأضف دور مورد و/أو عميل ثم احفظ.'],
 ['XK01','ME11'],['sapfi','gravam'],
 [['Open BP','Create Organization','Add roles (vendor / customer)','Fill role data and Save'],['افتح BP','أنشئ Organization','أضف الأدوار (مورد/عميل)','املأ بيانات الدور واحفظ']],
 ['Create a new grain supplier as a vendor business partner.','إنشاء مورد حبوب جديد كشريك تجاري بدور مورد.'],
 [['Old code XK01 redirects to BP','Role not added: cannot post to the vendor'],['الكود القديم XK01 يحوّل إلى BP','عدم إضافة الدور: لا يمكن الترحيل على المورد']]);
X('s4',S4,'MD01N','prod',['MRP Live / MRP run','تشغيل MRP (MRP Live)'],
 ['MRP run for a plant; in S/4HANA it is the MRP Live run.','تشغيل MRP للمصنع وفي S/4HANA يُعرف بـ MRP Live.'],
 ['Enter plant and processing key, set parameters, execute.','أدخل المصنع ومفتاح المعالجة وحدد المعاملات ونفّذ.'],
 ['MD04'],['sapfi','netraypp'],
 [['Open MD01N','Plant and processing key','Execute'],['افتح MD01N','المصنع ومفتاح المعالجة','نفّذ']],
 ['Run planning for the whole plant overnight.','تشغيل التخطيط للمصنع كله ليلًا.'],
 [['Behaviour depends on release','Material not MRP-relevant'],['السلوك يعتمد على الإصدار','الصنف غير مرتبط بـ MRP']]);
X('s4',S4,'VA05','sd',['List of Sales Orders','قائمة أوامر البيع'],
 ['In S/4HANA VA05 replaces VA05N and SDO1.','في S/4HANA يحل VA05 محل VA05N وSDO1.'],
 ['Enter selection criteria and execute.','أدخل معايير الاختيار ونفّذ.'],
 ['VA03'],['dan852'],
 [['Open VA05','Selection','Execute'],['افتح VA05','الاختيار','نفّذ']],
 ['List open orders of a customer.','عرض الأوامر المفتوحة لعميل.'],
 [['Using VA05N or SDO1: obsolete','Wide selection is slow'],['استخدام VA05N أو SDO1: قديم','اختيار واسع بطيء']]);
X('s4',S4,'FEBA_BANK_STATEMENT','tr',['Post-process Bank Statement','معالجة بنود كشف البنك'],
 ['The code SAP S/4HANA documentation names for bank statement post-processing (FEBAN still runs on-premise).','الكود الذي تسميه وثائق S/4HANA لمعالجة كشف البنك (وFEBAN ما زال يعمل on-premise).'],
 ['Select the statement, process unmatched items, post.','اختر الكشف وعالج البنود غير المطابقة ثم رحّل.'],
 ['FEBAN','FF_5'],['gravam'],
 [['Open FEBA_BANK_STATEMENT','Select statement','Process items','Post'],['افتح FEBA_BANK_STATEMENT','اختر الكشف','عالج البنود','رحّل']],
 ['Assign customer payments to invoices.','ربط دفعات عملاء بفواتيرها.'],
 [['Posting rules and search strings missing','Items left unposted'],['قواعد الترحيل وسلاسل البحث مفقودة','بنود دون ترحيل']]);
X('s4','SAP S/4HANA','FF7AN','tr',['Cash Position (One Exposure)','المركز النقدي (One Exposure)'],
 ['FF7AN reads One Exposure in S/4HANA; FF7A is the classic ECC report.','FF7AN يقرأ من One Exposure في S/4HANA وFF7A هو التقرير الكلاسيكي في ECC.'],
 ['Select levels and dates, execute.','حدد المستويات والتواريخ ونفّذ.'],
 ['FF7A'],['gravam'],
 [['Open FF7AN','Levels and dates','Execute'],['افتح FF7AN','المستويات والتواريخ','نفّذ']],
 ['Morning cash position.','المركز النقدي الصباحي.'],
 [['Data source not configured','Wrong levels'],['مصدر البيانات غير مضبوط','مستويات خاطئة']]);
X('s4','SAP S/4HANA','Manage Banks (Fiori app)','tr',['Manage Banks','إدارة البنوك'],
 ['House banks are managed in the Fiori app Manage Banks.','تُدار البنوك (House banks) في تطبيق Fiori اسمه Manage Banks.'],
 ['Open the app from the Fiori launchpad and create or change a bank.','افتح التطبيق من Fiori launchpad وأنشئ أو عدّل بنكًا.'],
 [],['sapfi'],
 [['Open Fiori launchpad','Search Manage Banks','Create/Change bank'],['افتح Fiori launchpad','ابحث عن Manage Banks','أنشئ/عدّل بنكًا']],
 ['Add a new house bank.','إضافة بنك جديد.'],
 [['Role/catalog missing on the launchpad','Bank key duplicated'],['الدور/الكتالوج غير موجود','مفتاح بنك مكرر']]);
X('s4','SAP S/4HANA','Manage Financial Transactions (F6157)','tr',['Manage Financial Transactions (app F6157)','إدارة المعاملات المالية (تطبيق F6157)'],
 ['SAP documents the Manage Financial Transactions Fiori app (F6157) alongside FTR_CREATE and FTR_EDIT.','توثق SAP تطبيق Manage Financial Transactions (F6157) بجانب FTR_CREATE وFTR_EDIT.'],
 ['Open the app, create or process a deal.','افتح التطبيق وأنشئ أو عالج صفقة.'],
 ['FTR_CREATE','FTR_EDIT'],['gravam'],
 [['Open the app','Create or open a deal','Save'],['افتح التطبيق','أنشئ أو افتح صفقة','احفظ']],
 ['Book a money market deal.','حجز صفقة سوق نقد.'],
 [['Counterparty missing in BP','Product type not configured'],['الطرف المقابل غير موجود في BP','نوع المنتج غير مضبوط']]);
// Oracle
const OR='Oracle Fusion Cloud SCM (per docs 25d/26d)';
X('oracle',OR,'Order Management ‣ Tasks ‣ Create Order','sd',['Create Sales Order','إنشاء أمر بيع'],
 ['Use the New Sales Order page in the Order Management work area.','استخدم صفحة New Sales Order في منطقة عمل Order Management.'],
 ['Go to Order Management, click Tasks > Create Order, complete the header, add lines, click Submit.','اذهب إلى Order Management ثم Tasks > Create Order واملأ الرأس وأضف البنود واضغط Submit.'],
 [],['orso'],
 [['Open the Order Management work area','Tasks > Create Order','Complete the order header','Add order lines','Submit'],['افتح منطقة Order Management','Tasks > Create Order','أكمل رأس الأمر','أضف البنود','Submit']],
 ['Create an order for a customer with two items.','إنشاء أمر لعميل ببندين.'],
 [['Item details not loaded before moving on','Missing mandatory header attribute'],['عدم انتظار تحميل بيانات الصنف','نقص بيانات إلزامية في الرأس']],'so');
X('oracle',OR,'Receiving: Receipt Creation','wm',['Receipt Creation','إنشاء الاستلام'],
 ['Recording goods that arrived at the distribution center into the warehouse system (receiving shipment lines).','تسجيل البضاعة الواصلة لمركز التوزيع في نظام المستودع (استلام بنود الشحنة).'],
 ['Follow the Receiving documentation for the receiving work area of your release.','اتبع وثائق Receiving لمنطقة الاستلام في إصدارك.'],
 [],['orrec'],
 [['Open the receiving task of your release','Find the shipment/PO line','Enter received quantities','Save'],['افتح مهمة الاستلام في إصدارك','ابحث عن بند الشحنة/الأمر','أدخل الكميات المستلمة','احفظ']],
 ['Receive a delivery at the dock.','استلام شحنة على الرصيف.'],
 [['Quantity differs from the ordered one','Wrong receiving organization'],['الكمية تختلف عن المطلوبة','منظمة استلام خاطئة']],'gr');
// D365
const D='Dynamics 365 Supply Chain Management / Finance (per Microsoft Learn)';
X('d365',D,'Procurement and sourcing > Purchase orders > All purchase orders','proc',['Create a purchase order','إنشاء أمر شراء'],
 ['A purchase order is an agreement with a vendor to buy goods or services; it tracks product receipts and vendor invoices.','أمر الشراء اتفاق مع مورد لشراء سلع أو خدمات ويتتبع الاستلام وفواتير المورد.'],
 ['Go to Procurement and sourcing > Purchase orders > All purchase orders, create a new order and fill vendor and lines.','اذهب إلى Procurement and sourcing > Purchase orders > All purchase orders وأنشئ أمرًا جديدًا واملأ المورد والبنود.'],
 [],['dstep','dspo'],
 [['Open All purchase orders','New','Choose the vendor','Add lines and save'],['افتح All purchase orders','New','اختر المورد','أضف البنود واحفظ']],
 ['Order 20 tons of corn from a vendor.','طلب 20 طن ذرة من مورد.'],
 [['Vendor account missing','Item not released to the legal entity'],['حساب المورد مفقود','الصنف غير مُفرَج للكيان القانوني']],'po');
X('d365',D,'Production control > Production orders > All production orders','prod',['Create a production order','إنشاء أمر إنتاج'],
 ['Select New production order, enter item number, delivery date and quantity, then Create.','اختر New production order وأدخل رقم الصنف وتاريخ التسليم والكمية ثم Create.'],
 ['Follow the path, select New production order, fill the dialog, Create.','اتبع المسار واختر New production order واملأ النافذة ثم Create.'],
 [],['dsprod'],
 [['Open All production orders','New production order','Item number, Delivery, Quantity','Create'],['افتح All production orders','New production order','رقم الصنف والتسليم والكمية','Create']],
 ['Create an order for 20 units of an item.','إنشاء أمر لـ20 وحدة من صنف.'],
 [['Item has no BOM/route','Delivery date missing'],['الصنف بلا BOM/مسار','تاريخ التسليم مفقود']],'po2');
X('d365',D,'Sales and marketing > Sales orders > All sales orders','sd',['Create a sales order','إنشاء أمر بيع'],
 ['Create from All sales orders or directly via Sales orders > Create sales order; select customer account then add lines.','أنشئ من All sales orders أو مباشرة من Sales orders > Create sales order واختر حساب العميل ثم أضف البنود.'],
 ['Open Create sales order, pick the customer account, OK, then add lines in Sales order lines.','افتح Create sales order واختر حساب العميل ثم OK وأضف البنود في Sales order lines.'],
 [],['dsso'],
 [['Open Create sales order','Select customer account, OK','Add item lines','Save'],['افتح Create sales order','اختر حساب العميل ثم OK','أضف بنود الأصناف','احفظ']],
 ['Create an order for a customer.','إنشاء أمر لعميل.'],
 [['Dimensions not set on the line','Customer account missing'],['الأبعاد غير محددة','حساب العميل مفقود']],'so');
X('d365',D,'Accounts payable > Workspaces > Vendor invoice entry','fin',['Record a vendor invoice (invoice journal)','تسجيل فاتورة مورد (دفتر الفواتير)'],
 ['Records vendor invoices not tied to purchase orders, e.g. supplies or services.','تسجيل فواتير موردين غير مرتبطة بأوامر شراء مثل المستلزمات والخدمات.'],
 ['Open the workspace, New invoice journal, then Lines: enter date, vendor account, invoice number.','افتح مساحة العمل ثم New invoice journal ثم Lines وأدخل التاريخ وحساب المورد ورقم الفاتورة.'],
 [],['dfap'],
 [['Go to Vendor invoice entry','New invoice journal','Lines','Enter date, vendor, invoice number','Post'],['اذهب إلى Vendor invoice entry','New invoice journal','Lines','أدخل التاريخ والمورد والرقم','Post']],
 ['Record an electricity bill.','تسجيل فاتورة كهرباء.'],
 [['Journal name missing','Posting date in a closed period'],['اسم الدفتر مفقود','تاريخ ترحيل في فترة مغلقة']],'vinv');
// NetSuite
const N='NetSuite (per NetSuite Applications Suite help)';
X('netsuite',N,'Transactions > Purchases/Vendors > Enter Purchase Orders','proc',['Enter a Purchase Order','إدخال أمر شراء'],
 ['Records a pending purchase so you can track items received and outstanding.','يسجل عملية شراء معلقة لتتبع الأصناف المستلمة والمتبقية.'],
 ['Go to the path, choose the form, enter vendor, items and Receive By date, then Save.','اذهب للمسار واختر النموذج وأدخل المورد والأصناف وتاريخ الاستلام ثم Save.'],
 ['Transactions > Purchases > Receive Order'],['nspo'],
 [['Open Enter Purchase Orders','Custom Form: Standard Purchase Order','Select vendor, add items','Set Receive By','Save'],['افتح Enter Purchase Orders','Custom Form: Standard Purchase Order','اختر المورد وأضف الأصناف','حدد Receive By','Save']],
 ['Order feed ingredients from a vendor.','طلب مكونات علف من مورد.'],
 [['Approval needed (Supervisor Approval)','Vendor not set up'],['يحتاج موافقة (Supervisor Approval)','المورد غير معرّف']],'po');
X('netsuite',N,'Transactions > Purchases > Receive Order','inv',['Receive Purchase Orders','استلام أوامر الشراء'],
 ['Receive the items of a purchase order and optionally create a bill.','استلام أصناف أمر الشراء وإنشاء فاتورة اختياريًا.'],
 ['Select the vendor, tick Bill next to the order, change quantity for partial receipt, then Submit.','اختر المورد وعلّم Bill بجانب الأمر وعدّل الكمية للاستلام الجزئي ثم Submit.'],
 ['Transactions > Purchases/Vendors > Enter Purchase Orders'],['nsrec'],
 [['Open Receive Order','Select the vendor','Check the order','Adjust quantity if partial','Submit'],['افتح Receive Order','اختر المورد','علّم الأمر','عدّل الكمية عند الاستلام الجزئي','Submit']],
 ['Receive a partial delivery.','استلام شحنة جزئية.'],
 [['Order not approved yet','Quantity above ordered'],['الأمر غير معتمد','كمية أعلى من المطلوبة']],'gr');
// Infor
X('infor','Infor M3 (docs 2026.08)','PPS200 Purchase Order. Open','proc',['Purchase Order. Open (PPS200)','أمر الشراء: فتح (PPS200)'],
 ['M3 program PPS200: create, release and display purchase orders; a new order needs a supplier and a requested delivery date on the A panel.','برنامج M3 اسمه PPS200 لإنشاء وإطلاق وعرض أوامر الشراء، ويحتاج الأمر الجديد مورد وتاريخ تسليم مطلوب في لوحة A.'],
 ['Start PPS200, set the panel sequence, open panel A, enter supplier and need date, select Create.','ابدأ PPS200 وحدد تسلسل اللوحات وافتح لوحة A وأدخل المورد وتاريخ الحاجة ثم Create.'],
 [],['m3po'],
 [['Start PPS200','P panel: panel sequence','A panel: supplier and need date','Create'],['ابدأ PPS200','لوحة P: تسلسل اللوحات','لوحة A: المورد وتاريخ الحاجة','Create']],
 ['Create a PO to a supplier.','إنشاء أمر شراء لمورد.'],
 [['PO number series (PPS095) not set','Supplier missing'],['سلسلة الترقيم (PPS095) غير مضبوطة','المورد مفقود']],'po');
X('infor','Infor LN (docs 10.3)','tdpur4100m000 Purchase Orders','proc',['Purchase Orders (tdpur4100m000)','أوامر الشراء (tdpur4100m000)'],
 ['Infor LN session to view, enter and maintain purchase order headers; lines are in tdpur4100m900.','جلسة في Infor LN لعرض وإدخال وصيانة رؤوس أوامر الشراء، والبنود في tdpur4100m900.'],
 ['Open the session, create a header; the order type decides the order procedure.','افتح الجلسة وأنشئ رأسًا ونوع الأمر يحدد إجراءات الأمر.'],
 [],['lnpo'],
 [['Start tdpur4100m000','New','Enter header data and order type','Go to lines (tdpur4100m900)'],['ابدأ tdpur4100m000','New','أدخل الرأس ونوع الأمر','انتقل للبنود (tdpur4100m900)']],
 ['Enter a PO header for a supplier.','إدخال رأس أمر شراء لمورد.'],
 [['Order type not assigned to the supplier or logon code','Tax number parameters not set'],['نوع الأمر غير معيّن للمورد','معاملات الضريبة غير مضبوطة']],'po');
})();
