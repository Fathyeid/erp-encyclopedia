window.ERP = { systems: [], entries: [], sources: [] };
window.ERP.depts = [
 {k:'proc',en:'Procurement & Purchasing',ar:'المشتريات والتوريد',ic:'🛒'},
 {k:'fin',en:'Accounting & Finance',ar:'المحاسبة والمالية',ic:'💰'},
 {k:'inv',en:'Inventory Management',ar:'إدارة المخزون',ic:'📦'},
 {k:'wm',en:'Warehouse Management',ar:'إدارة المستودعات',ic:'🏭'},
 {k:'sd',en:'Sales & Distribution',ar:'المبيعات والتوزيع',ic:'🧾'},
 {k:'log',en:'Logistics',ar:'اللوجستيات والشحن',ic:'🚚'},
 {k:'prod',en:'Production',ar:'الإنتاج',ic:'⚙️'},
 {k:'hr',en:'Human Resources',ar:'الموارد البشرية',ic:'👥'},
 {k:'qm',en:'Quality Management',ar:'إدارة الجودة',ic:'✅'},
 {k:'tr',en:'Treasury & Banking',ar:'الخزينة والبنوك',ic:'🏦'}
];
window.ERP.systems = [
 {k:'sap-erp',en:'SAP ERP (ECC 6.0)',ar:'SAP ERP (ECC 6.0)',vendor:'SAP',ready:true},
 {k:'s4',en:'SAP S/4HANA',ar:'SAP S/4HANA',vendor:'SAP',ready:false},
 {k:'oracle',en:'Oracle Fusion Cloud',ar:'أوراكل فيوجن كلاود',vendor:'Oracle',ready:false},
 {k:'d365',en:'Microsoft Dynamics 365',ar:'Microsoft Dynamics 365',vendor:'Microsoft',ready:false},
 {k:'odoo',en:'Odoo',ar:'Odoo',vendor:'Odoo S.A.',ready:false},
 {k:'infor',en:'Infor',ar:'Infor',vendor:'Infor',ready:false},
 {k:'netsuite',en:'NetSuite',ar:'NetSuite',vendor:'Oracle',ready:false}
];
// E(system, code, dept, [nameEN,nameAR], [descEN,descAR], [useEN,useAR], version, related[], srcKeys[], [stepsEN[],stepsAR[]], [exEN,exAR], [errEN[],errAR[]])
window.E = function(sys,code,dept,n,d,u,v,rel,src,st,ex,er){
  ERP.entries.push({id:sys+':'+code,sys,code,dept,en:n[0],ar:n[1],dEn:d[0],dAr:d[1],uEn:u[0],uAr:u[1],ver:v,rel,src,stEn:st[0],stAr:st[1],exEn:ex[0],exAr:ex[1],erEn:er[0],erAr:er[1]});
};
ERP.sources = [
 {k:'sapfi',name:'sapfi.eu - SAP Transaction Codes List by Module (2026)',url:'https://sapfi.eu/en/sap-transaction-codes/',type:'Reference site'},
 {k:'pathlock',name:'Pathlock - SAP T-Code List (QM/HR code list)',url:'https://pathlock.com/blog/sap-t-code-list/',type:'Reference site'},
 {k:'netraywm',name:'Netray - SAP WM and EWM Transaction Codes',url:'https://netray.co/tools/sap-wm-ewm-transaction-codes-reference',type:'Reference site'},
 {k:'netraypp',name:'Netray - SAP PP Transaction Codes',url:'https://netray.co/tools/sap-pp-transaction-codes-reference',type:'Reference site'},
 {k:'dan852',name:'dan852.com - SAP SD list of transactions',url:'https://www.dan852.com/sap-sd-list-transactions/',type:'Reference site'},
 {k:'s4pedia',name:'S4Pedia - SAP SD transaction codes',url:'https://www.s4pedia.com/post/sap-sd-sales-and-distribution-transaction-codes',type:'Reference site'},
 {k:'gravam',name:'Gravam - SAP Treasury transaction codes (checked against SAP Help)',url:'https://gravam.com/blog/sap-treasury-transaction-codes',type:'Reference site'},
 {k:'sapcomtr',name:'SAP Community - Common T-code list of Cash and Treasury',url:'https://community.sap.com/t5/enterprise-resource-planning-q-a/common-t-code-list-of-cash-and-treasury/qaq-p/6314043',type:'SAP Community'},
 {k:'sapcommm',name:'SAP Community - MM Trans. Codes',url:'https://community.sap.com/t5/enterprise-resource-planning-q-a/mm-trans-codes/qaq-p/1509819',type:'SAP Community'},
 {k:'sapdocs',name:'SAP Documentation - Transaction Codes',url:'https://help.sap.com/doc/saphelp_em92/9.2/en-US/4d/6b8ed80f241783e10000000a42189b/content.htm?no_cache=true',type:'SAP Help'},
 {k:'hrtut',name:'SAP Online Tutorials - SAP HR transaction codes',url:'https://www.saponlinetutorials.com/sap-transaction-codes/hr/',type:'Reference site'}
];
