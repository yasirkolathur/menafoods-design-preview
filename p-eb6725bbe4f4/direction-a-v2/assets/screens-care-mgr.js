/* Direction A v2 — native manager + customer care. A v2 layout, Direction C tokens on these screens.
   SAMPLE DATA ONLY — figures reused from data.js / existing A v2 credit applications. Labelled Sample / عينة. */
(function(){
const MF=window.MF, S=MF.S, L=MF.L, ic=MF.ic, D=MF.D, $=MF.money, nm=MF.nm;
const kpi=MF.kpi, tb=MF.tb;
const sag=()=>`<span class="tag n">${L('Sample','عينة')}</span>`;
const Pmax=()=>((MF.D&&MF.D.policy&&MF.D.policy.acctMax)||10000);
const stLab=s=>({active:L('Active','نشط'),hold:L('On hold','موقوف'),prospect:L('Prospect','محتمل')}[s]||s);

/* Applications already in A v2 (screens-v2a.js). Manager sees those above the accountant limit. */
const APPS=()=>[
  {id:'CA-26-0193', name:nm(D.biz), req:60000, ctx:L('New · sales recommends 50,000','جديد · توصية المبيعات 50,000'), rec:'2026-11-11', cust:'c1'},
  {id:'CA-26-0187', name:L('Blue Oasis Hotel','فندق الواحة الزرقاء'), req:180000, ctx:L('Hajj season uplift (temporary)','زيادة موسم الحج (مؤقتة)'), rec:'2026-11-09', cust:'c3'}
];
const cust=id=>D.customers.find(c=>c.id===id)||D.customers[0];

MF.role('mgr',{studio:'8b · Manager (approver)',label:()=>L('Manager · credit committee','مدير · لجنة الائتمان'),nav:[
  {id:'m.inbox',go:'m.inbox',icon:'shield',label:()=>L('Approvals','الاعتمادات'),badge:2},
  {id:'m.portfolio',go:'m.portfolio',icon:'users',label:()=>L('Portfolio','المحفظة')},
  {id:'m.reports',go:'m.reports',icon:'chart',label:()=>L('Reports','التقارير')}
]});

MF.screen({id:'m.inbox',role:'mgr',studio:'Manager inbox — approvals above the accountant limit',kind:'list',nav:'m.inbox',desk:true,insertAfter:'m.audit',
 title:()=>L('Approvals','الاعتمادات'), sub:()=>L('Above the accountant limit of ','فوق حد المحاسب ')+$(Pmax())+' '+sag(),
 render:()=>`<div class="banner n">${ic('shield')}<div class="grow small"><b>${L('Credit committee','لجنة الائتمان')}</b> ${sag()}<div>${L('You decide when the requested limit is above the accountant’s authority of 10,000. Sales and the accountant have already reviewed.','تقرر عندما يتجاوز الحد المطلوب صلاحية المحاسب 10,000. المبيعات والمحاسب راجعا الطلب.')}</div></div></div>
  <div class="list" style="margin-top:10px">${APPS().map(a=>{const c=cust(a.cust); return `<div class="li" data-go="m.case"><div class="avatar">${a.name[0]}</div><div class="grow"><div class="t">${a.name} · ${MF.ltr(a.id)}</div><div class="s">${a.ctx} · ${L('Current facility','التسهيل الحالي')} ${$(c.limit)} · ${L('used','المستخدم')} ${$(c.used)}</div></div><div class="end"><b class="num">${$(a.req)}</b><div class="muted small">${L('Requested','المطلوب')}</div></div>${ic('chev')}</div>`;}).join('')}</div>`,
 notes:['Queue lists only applications above the owner-set accountant limit of 10,000. Amounts are existing sample figures from this prototype.','Rows open the case. Nothing is a live approval.']});

MF.screen({id:'m.case',role:'mgr',studio:'Manager case — credit decision',kind:'detail',nav:'m.inbox',back:'m.inbox',desk:true,
 title:()=>L('Case · ','طلب · ')+MF.ltr('CA-26-0193'), sub:()=>nm(D.biz)+' · '+sag(),
 render:()=>{ const a=APPS()[0], c=cust(a.cust), avail=c.limit-c.used;
  return `<div class="banner n">${ic('info')}<div class="grow small">${L('Sample application already on file in this prototype. Not a live case.','طلب تجريبي موجود مسبقاً في هذا النموذج. ليس حالة حية.')} ${sag()}</div></div>
  <div class="grid g2" style="margin-top:10px">${kpi(L('Requested','المطلوب'),$(a.req),L('Sales recommends 50,000','توصية المبيعات 50,000'))}${kpi(L('Current facility','التسهيل الحالي'),$(c.limit),L('Used','المستخدم')+' '+$(c.used))}${kpi(L('Available','المتاح'),$(avail),L('From current facility','من التسهيل الحالي'))}${kpi(L('Your rule','قاعدتك'),$(Pmax()),L('Accountant is final at or below this','المحاسب نهائي عند هذا الحد أو دونه'))}</div>
  <div class="card" style="margin-top:10px"><div class="eyebrow">${L('Trail','المسار')}</div><div class="tl"><div class="ev done"><b>${L('Salesperson reviewed','راجع المندوب')}</b><div class="small muted">${a.ctx}</div></div><div class="ev done"><b>${L('Accountant recommended','أوصى المحاسب')}</b><div class="small muted">${L('Above the 10,000 authority — sent to you','فوق صلاحية 10,000 — أُرسل إليك')}</div></div><div class="ev cur"><b>${L('Manager decision','قرار المدير')}</b><div class="small muted">${L('Approve, send back, or decline. Nafith note follows an approval.','اعتمد أو أعد أو ارفض. يلي الاعتماد إشعار نفاذ.')}</div></div></div></div>
  <div class="row" style="margin-top:12px"><button class="btn pri grow" data-act="toast:${L('Approval recorded in this prototype only','سُجّل الاعتماد في هذا النموذج فقط')}">${L('Approve','اعتماد')}</button><button class="btn grow" data-go="m.inbox">${L('Back to inbox','العودة للوارد')}</button></div>`; },
 notes:['All amounts come from existing A v2 sample customers and applications (Fig Leaf facility 60,000 / used 41,250; requested 60,000).']});

MF.screen({id:'m.portfolio',role:'mgr',studio:'Manager portfolio — existing sample customers',kind:'table',nav:'m.portfolio',desk:true,
 title:()=>L('Portfolio','المحفظة'), sub:()=>L('Limits and usage already on file','حدود واستخدام قائم')+' · '+sag(),
 render:()=>`<div class="dk-only">${tb([[L('Customer','العميل')],[L('City','المدينة')],[L('Status','الحالة')],[L('Facility','التسهيل'),'n'],[L('Used','المستخدم'),'n']], D.customers.map(c=>`<tr><td><b>${nm(c)}</b></td><td>${nm(c.city)}</td><td>${stLab(c.status)}</td><td class="n">${c.limit?$(c.limit):'—'}</td><td class="n">${c.limit?$(c.used):'—'}</td></tr>`))}</div>
  <div class="list mb-only">${D.customers.map(c=>`<div class="li"><div class="avatar">${nm(c)[0]}</div><div class="grow"><div class="t">${nm(c)}</div><div class="s">${nm(c.city)} · ${stLab(c.status)}</div></div><div class="end small">${c.limit?`<b class="num">${$(c.used)}</b><div class="muted">${L('of','من')} ${$(c.limit)}</div>`:'—'}</div></div>`).join('')}</div>`,
 notes:['Read-only view of D.customers. No new prices or limits.']});

MF.screen({id:'m.reports',role:'mgr',studio:'Manager reports — counts from sample customers',kind:'dash',nav:'m.reports',desk:true,
 title:()=>L('Reports','التقارير'), sub:()=>L('Counts only, from this prototype’s sample book','عدادات فقط من دفتر العينة')+' · '+sag(),
 render:()=>{ const n=D.customers.length, holds=D.customers.filter(c=>c.status==='hold').length, prosp=D.customers.filter(c=>c.status==='prospect').length, active=D.customers.filter(c=>c.status==='active').length;
  return `<div class="grid g2">${kpi(L('Customers','العملاء'),String(n),L('In this sample book','في دفتر العينة هذا'))}${kpi(L('Active','نشط'),String(active),'')}${kpi(L('On hold','موقوف'),String(holds),'')}${kpi(L('Prospects','محتملون'),String(prosp),'')}</div>
  <p class="small muted" style="margin-top:12px">${L('No turnover or invented totals. These are head-counts of the sample customers already listed in Direction A v2.','لا أرقام مبيعات ولا مجاميع مخترعة. هذه عدّادات لعملاء العينة الموجودين مسبقاً في الاتجاه A الإصدار 2.')} ${sag()}</p>`; },
 notes:['Head-counts only from existing sample customers (6 records: active / hold / prospect).']});

/* ---------- Customer care (buyer) ---------- */
MF.screen({id:'cc.home',role:'buyer',studio:'Help & support — home',kind:'list',nav:'b.profile',back:'b.profile',desk:true,insertAfter:'b.profile',
 title:()=>L('Help & support','المساعدة والدعم'), sub:()=>sag(),
 render:()=>`<label class="field"><span>${L('Search help','ابحث في المساعدة')}</span><input class="inp" placeholder="${L('e.g. damaged item, VAT invoice','مثل: صنف تالف، فاتورة ضريبية')}"></label>
  <h2 class="h" style="margin-top:4px">${L('Your requests','طلباتك')}</h2>
  <div class="list"><div class="li" data-go="cc.ticket"><div class="thumb">${ic('note')}</div><div class="grow"><div class="t">${L('Ticket from order ','تذكرة من الطلب ')}${MF.ltr('SO-26-04790')}</div><div class="s">${L('Open · sample','مفتوحة · عينة')}</div></div>${ic('chev')}</div></div>
  <div class="row" style="margin-top:10px"><button class="btn pri block grow" data-act="toast:${L('Chat is view-only in this prototype','المحادثة للعرض فقط في هذا النموذج')}">${L('Start a chat','ابدأ محادثة')}</button></div>
  <h2 class="h">${L('Topics','المواضيع')}</h2>
  <div class="list">${[
    ['box',L('Damaged or short delivery','تلف أو نقص في التوصيل'),'damage'],
    ['file',L('VAT invoice','فاتورة ضريبة القيمة المضافة'),'vat'],
    ['lock',L('Credit hold','إيقاف ائتماني'),'hold']
  ].map(([i,t,k])=>`<div class="li" data-go="cc.article">${ic(i)}<span class="grow">${t}</span>${ic('chev')}</div>`).join('')}</div>`,
 notes:['Reorder-first: open ticket and start-chat sit above the topic list. Ticket uses an order number already on the account screen (SO-26-04790).']});

MF.screen({id:'cc.article',role:'buyer',studio:'Help article',kind:'detail',nav:'b.profile',back:'cc.home',
 title:()=>L('VAT invoice','فاتورة ضريبة القيمة المضافة'), sub:()=>sag(),
 render:()=>`<div class="card"><p>${L('Each tax invoice is issued after the order is confirmed. You can download it from Statement & invoices. This article is sample help text.','تُصدر كل فاتورة ضريبية بعد تأكيد الطلب. يمكنك تنزيلها من كشف الحساب والفواتير. هذه المقالة نص مساعدة تجريبي.')} ${sag()}</p>
  <button class="btn" style="margin-top:8px" data-go="b.finance">${L('Open statements','افتح الكشوف')}</button></div>
  <div class="list" style="margin-top:10px"><div class="li" data-go="cc.ticket"><span class="grow">${L('Still need help? Open the sample ticket','ما زلت تحتاج مساعدة؟ افتح تذكرة العينة')}</span>${ic('chev')}</div></div>`,
 notes:['Links to the existing statement screen. No new invoice amounts.']});

MF.screen({id:'cc.ticket',role:'buyer',studio:'Support ticket',kind:'detail',nav:'b.profile',back:'cc.home',
 title:()=>L('Ticket','تذكرة')+' · '+MF.ltr('SO-26-04790'), sub:()=>L('Open · sample','مفتوحة · عينة'),
 render:()=>`<div class="banner n">${ic('note')}<div class="grow small">${L('This ticket is tied to order SO-26-04790, already shown in Account notifications. View-only in this prototype.','هذه التذكرة مرتبطة بالطلب SO-26-04790 الظاهر في إشعارات الحساب. للعرض فقط في هذا النموذج.')} ${sag()}</div></div>
  <div class="card" style="margin-top:10px"><div class="eyebrow">${L('Latest reply','آخر رد')}</div><p class="small">${L('We have the order on file. A teammate will follow up. This is sample copy.','الطلب لدينا في الملف. سيتابع زميل. هذا نص تجريبي.')}</p></div>
  <button class="btn pri block" style="margin-top:12px" data-go="b.orders">${L('View orders','عرض الطلبات')}</button>`,
 notes:['Uses an order id already present on b.notifications. No invented claim amounts.']});

/* Reorder-first: Help & support at the top of the Account list. */
(function(){
  const sc=MF.screens['b.profile']; if(!sc||sc.__careLinked) return;
  const prev=sc.render;
  sc.render=()=>prev().replace(
    '<div class="list" style="margin-top:10px">',
    `<div class="list" style="margin-top:10px"><div class="li" data-go="cc.home">${ic('info')}<span class="grow">${L('Help & support','المساعدة والدعم')}</span>${ic('chev')}</div>`
  );
  sc.__careLinked=true;
})();
})();
