/* Fold unique Rewards + Hub prototype screens into Direction A v2.
   SAMPLE DATA ONLY — figures reused from the Rewards & Earn and Business Hub prototypes. */
(function(){
const MF=window.MF, L=MF.L, ic=MF.ic;
const $ = MF.money;
const sag = () => `<span class="tag n">${L('Sample','عينة')}</span>`;
const kpi = (l,v,s='') => `<div class="kpi"><div class="d">${l}</div><div class="v">${v}</div>${s?`<div class="d">${s}</div>`:''}</div>`;
const li = (go, icon, t, s, end='') => `<a class="li" href="#/${go}" data-go="${go}">${ic(icon)}<span class="grow"><span class="t">${t}</span>${s?`<span class="s">${s}</span>`:''}</span>${end||''}${ic('chev')}</a>`;
const note = (t) => `<p class="small muted" style="margin-top:12px">${t} ${sag()}</p>`;

/* ---- Rewards (unique) ---- */
MF.screen({id:'re.plans',role:'hub',studio:'Plans — Free mini ERP and Small ERP',kind:'list',nav:'h.rewards',back:'h.rewards',desk:true,insertAfter:'h.catalogue',
 title:()=>L('Plans','الباقات'), sub:()=>L('Price to set','السعر يُحدَّد لاحقًا')+' · '+sag(),
 render:()=>`<div class="banner n">${ic('info')}<div class="grow small"><b>${L('Price to set','السعر يُحدَّد لاحقًا')}</b>${L('Small ERP is billed per branch / month, excl. VAT, on your MENAFoods statement. No price is shown here.','يُفوتر ERP الصغير لكل فرع شهريًا قبل الضريبة على كشف منافودز. لا يظهر سعر هنا.')}</div></div>
  <h2 class="h">${L('Free mini ERP','نظام ERP المصغّر المجاني')}</h2>
  <div class="card"><p class="small">${L('Purchases, sales, expenses and cash book. 1 branch · 2 users. Free for every customer.','المشتريات والمبيعات والمصروفات ودفتر الصندوق. فرع واحد · مستخدمان. مجاني لكل العملاء.')}</p></div>
  <h2 class="h">${L('Small ERP','ERP الصغير')}</h2>
  <div class="card"><p class="small">${L('Zoho Books sync, import/export, all branches, roles and approvals. 14-day trial (30 for Premium). Ultra Premium includes it.','مزامنة Zoho Books واستيراد/تصدير وكل الفروع والأدوار والاعتمادات. تجربة 14 يومًا (30 للمميّز). مشمول مع فائق التميّز.')}</p></div>
  <p class="small muted">${L('Not a full ERP: no payroll, inventory valuation or VAT returns. Your Books data is yours.','ليس نظام ERP كاملًا: لا رواتب ولا تقييم مخزون ولا إقرارات ضريبية. بيانات دفاترك ملكك.')}</p>
  <div class="row wrap" style="margin-top:10px"><button class="btn pri" data-go="re.subscribe">${L('Start trial','ابدأ التجربة')}</button><button class="btn" data-go="re.billing">${L('Manage billing','إدارة الفوترة')}</button></div>`});

MF.screen({id:'re.subscribe',role:'hub',studio:'Start Small ERP trial',kind:'form',nav:'h.rewards',back:'re.plans',desk:true,
 title:()=>L('Start Small ERP','ابدأ ERP الصغير'), sub:()=>sag(),
 render:()=>`<h2 class="h">${L('Branches','الفروع')}</h2>
  <div class="list"><label class="li"><input type="checkbox" checked><span class="grow">${L('Olaya (main)','العليا (الرئيسي)')}</span></label><label class="li"><input type="checkbox" checked><span class="grow">${L('Malqa','الملقا')}</span></label><label class="li"><input type="checkbox"><span class="grow">${L('Central kitchen','المطبخ المركزي')}</span></label></div>
  <h2 class="h">${L('Billing','الفوترة')}</h2>
  <div class="list"><div class="li"><span class="grow">${L('Plan','الباقة')}</span><span class="end small">${L('Small ERP · 2 branches','ERP الصغير · فرعان')}</span></div><div class="li"><span class="grow">${L('Price','السعر')}</span><span class="end small">${L('Price to set','السعر يُحدَّد لاحقًا')} ${sag()}</span></div><div class="li"><span class="grow">${L('VAT','الضريبة')}</span><span class="end small">15%</span></div><div class="li"><span class="grow">${L('Trial','التجربة')}</span><span class="end small">${L('14 days, no card, no automatic charge','14 يومًا، بلا بطاقة ولا خصم تلقائي')}</span></div></div>
  ${note(L('Subscription invoices follow the same payment terms and never count toward credit-limit approvals.','فواتير الاشتراك تتبع شروط السداد ولا تُحتسب ضمن اعتمادات حد الائتمان.'))}
  <button class="btn pri block" data-act="toast:${L('Trial started (prototype)','بدأت التجربة (نموذج)')}">${L('Start free trial','ابدأ التجربة المجانية')}</button>`});

MF.screen({id:'re.billing',role:'hub',studio:'Subscription billing',kind:'detail',nav:'h.rewards',back:'re.plans',desk:true,
 title:()=>L('Subscription','الاشتراك'), sub:()=>sag(),
 render:()=>`<div class="list"><div class="li"><span class="grow">${L('Status','الحالة')}</span><span class="end">${L('Active','نشط')}</span></div><div class="li"><span class="grow">${L('Renews','يتجدد')}</span><span class="end" dir="ltr">1 Dec 2026</span></div><div class="li"><span class="grow">${L('Price','السعر')}</span><span class="end">${L('Price to set','السعر يُحدَّد لاحقًا')}</span></div><div class="li"><span class="grow">Zoho Books</span><span class="end small">${L('Connected · synced 06:00','مرتبط · مزامنة 06:00')}</span></div></div>
  <h2 class="h">${L('On your statement','على كشف حسابك')}</h2>
  <div class="list"><div class="li"><span class="grow"><span class="t" dir="ltr">INV-26-11902</span><span class="s">${L('Nov 2026','نوفمبر 2026')}</span></span><span class="tag ok">${L('Paid','مدفوعة')}</span></div><div class="li"><span class="grow"><span class="t" dir="ltr">INV-26-11411</span><span class="s">${L('Oct 2026','أكتوبر 2026')}</span></span><span class="tag ok">${L('Paid','مدفوعة')}</span></div></div>
  ${note(L('Invoice numbers are sample statement lines from the Rewards prototype. Amounts are not shown.','أرقام الفواتير بنود كشف تجريبية من نموذج المكافآت. لا تُعرض مبالغ.'))}`});

MF.screen({id:'re.search',role:'hub',studio:'Product search with one sponsored result',kind:'list',nav:'h.rewards',back:'h.rewards',desk:true,
 title:()=>L('Search','البحث'), sub:()=>sag(),
 render:()=>`<label class="field"><span>${L('Search products','ابحث عن الأصناف')}</span><input class="inp" dir="ltr" value="${L('labneh','لبنة')}"></label>
  <h2 class="h">${L('Results','النتائج')}</h2>
  <div class="list">${[
    [L('Labneh full fat 6 × 1 kg','لبنة كاملة الدسم 6 × 1 كجم'),'MF-LBN-2201 · Sponsored · إعلان',true],
    [L('Labneh 10 kg tub','لبنة سطل 10 كجم'),'MF-LBN-2210',false],
    [L('Labneh light 12 × 500 g','لبنة خفيفة 12 × 500 جم'),'MF-LBN-2205',false],
    [L('Labneh balls in oil 6 × 1 kg','كرات لبنة بالزيت 6 × 1 كجم'),'MF-LBN-2230',false]
  ].map(([t,s,sp])=>`<div class="li">${ic('box')}<span class="grow"><span class="t">${t}</span><span class="s">${s}</span></span>${sp?sag():''}</div>`).join('')}</div>
  ${note(L('No prices on this search (sample). At most one sponsored result in the top 4, and only if it matches. Usual items stay first in Reorder.','لا أسعار في هذا البحث (عينة). نتيجة ممولة واحدة كحد أقصى ضمن أول 4 وفقط إذا طابقت. الأصناف المعتادة تبقى أولًا في إعادة الطلب.'))}`});

MF.screen({id:'re.checkout',role:'hub',studio:'Checkout with points (sample totals)',kind:'detail',nav:'h.rewards',back:'h.rewards',desk:true,
 title:()=>L('Checkout with points','الدفع بالنقاط'), sub:()=>sag(),
 render:()=>{ const sub=4280, pts=2000, rate=0.01, disc=pts*rate, net=sub-disc, vat=net*0.15;
  return `<div class="banner n">${ic('info')}<div class="grow small"><b>${L('Sample checkout','دفع تجريبي')}</b>${L('Figures reused from the Rewards prototype. Earning and redemption stay off.','أرقام مُعادة من نموذج المكافآت. الكسب والاستبدال متوقفان.')}</div></div>
  <h2 class="h">${L('Use points','استخدم النقاط')}</h2>
  <div class="list"><div class="li"><span class="grow">${L('Points to use','النقاط المستخدمة')}</span><span class="end">${MF.num(pts)}</span></div><div class="li"><span class="grow"><span class="t">${L('Sample rate','المعدل التجريبي')}</span><span class="s">${L('100 pts = SAR 1.00 · max 20% of the order','100 نقطة = 1.00 ريال · حد أقصى 20% من الطلب')}</span></span></div></div>
  <h2 class="h">${L('Totals (sample)','الإجماليات (عينة)')}</h2>
  <div class="list">${[
    [L('Goods, excl. VAT','البضائع دون الضريبة'),$(sub)],
    [L('Points discount','خصم النقاط'),$(-disc)],
    [L('Net taxable','الخاضع للضريبة'),$(net)],
    [L('VAT 15%','ضريبة القيمة المضافة 15%'),$(vat)],
    [L('Total incl. VAT','الإجمالي شامل الضريبة'),$(net+vat)]
  ].map(([t,e])=>`<div class="li"><span class="grow">${t}</span><span class="end">${e}</span></div>`).join('')}</div>
  ${note(L('Priority delivery slot RW-26-00417 can apply to this order (06:00–08:00).','يمكن تطبيق موعد التوصيل ذي الأولوية RW-26-00417 على هذا الطلب (06:00–08:00).'))}`; }});

MF.screen({id:'rm.reports',role:'admin',studio:'Rewards reports — admin exports',kind:'list',nav:'m.loyalty',back:'m.loyalty',desk:true,insertAfter:'m.loyalty',
 title:()=>L('Rewards reports','تقارير المكافآت'), sub:()=>sag(),
 render:()=>`<div class="list">${[
   [L('Points liability & breakage (monthly)','التزام النقاط والنقاط غير المستبدلة (شهري)'),L('Finance · Excel / Zoho Books','المالية · Excel / Zoho Books')],
   [L('Referral funnel by participant & channel','مسار الإحالة حسب المشارك والقناة'),L('Growth','النمو')],
   [L('Sponsored campaign delivery per brand','أداء الحملات الممولة لكل علامة'),L('Brand statement (PDF)','كشف العلامة (PDF)')],
   [L('Payouts register with KYC references','سجل المدفوعات مع مراجع الهوية'),L('Finance / compliance','المالية / الامتثال')],
   [L('Fraud cases & outcomes','حالات الاحتيال ونتائجها'),L('Risk','المخاطر')],
   [L('Subscriptions: trials, conversions, churn','الاشتراكات: التجارب، التحويل، الإلغاء'),L('Product','المنتج')]
 ].map(([t,s])=>`<div class="li">${ic('file')}<span class="grow"><span class="t">${t}</span><span class="s">${s}</span></span></div>`).join('')}</div>
  ${note(L('Exports are simulated. Brand statements are the basis for invoicing brands.','الصادرات محاكاة. كشوف العلامات أساس فوترة العلامات.'))}`});

MF.screen({id:'rm.audit',role:'admin',studio:'Rewards audit log',kind:'list',nav:'m.loyalty',back:'rm.reports',desk:true,
 title:()=>L('Rewards audit log','سجل تدقيق المكافآت'), sub:()=>sag(),
 render:()=>`<div class="list">${[
   [L('Huda R. rejected reward FR-0412','هدى ر. رفضت مكافأة FR-0412'),'13 Nov 15:02'],
   [L('Majed K. approved rule v14: max points 20%','ماجد ك. اعتمد القاعدة v14: حد النقاط 20%'),'13 Nov 11:40'],
   [L('Accountant Faisal released bank file BF-26-044 (6 payouts)','المحاسب فيصل أصدر ملف البنك BF-26-044 (6 مدفوعات)'),'12 Nov 17:15'],
   [L('System auto-held PO-26-00905 (same IBAN)','النظام أوقف PO-26-00905 تلقائيًا (نفس الآيبان)'),'12 Nov 09:03'],
   [L('Salma T. changed campaign “Rice 10+1” creative','سلمى ت. غيّرت إعلان حملة «أرز 10+1»'),'11 Nov 14:20']
 ].map(([t,s])=>`<div class="li"><span class="grow"><span class="t">${t}</span><span class="s">${s}</span></span></div>`).join('')}</div>
  ${note(L('Append-only. Times in Asia/Riyadh. Sample log from the Rewards prototype.','للإضافة فقط. الأوقات بتوقيت الرياض. سجل تجريبي من نموذج المكافآت.'))}`});

MF.screen({id:'rm.plans',role:'admin',studio:'Plans configuration (P_erp)',kind:'form',nav:'m.loyalty',back:'m.loyalty',desk:true,
 title:()=>L('Plans configuration','إعداد الباقات'), sub:()=>sag(),
 render:()=>`<h2 class="h">${L('Free mini ERP','ERP المصغّر المجاني')}</h2>
  <div class="card"><p class="small">${L('Limits: 1 branch, 2 users, 20 other-supplier invoices/month.','الحدود: فرع، مستخدمان، 20 فاتورة موردين آخرين شهريًا.')}</p></div>
  <h2 class="h">${L('Small ERP','ERP الصغير')}</h2>
  <label class="field"><span>${L('Price per branch / month','السعر لكل فرع شهريًا')}</span><input class="inp" value="${L('Price to set (P_erp)','السعر يُحدَّد (P_erp)')}" readonly></label>
  <p class="small muted">${L('Trial days: Basic 14 · Normal 14 · Premium 30 · Ultra included.','أيام التجربة: أساسي 14 · عادي 14 · مميّز 30 · فائق مشمول.')}</p>`});

MF.screen({id:'rs.customer',role:'sales',studio:'Customer · rewards (staff 360)',kind:'dash',nav:'s.customers',back:'s.customers',desk:true,insertAfter:'s.customers',
 title:()=>L('Customer · rewards','عميل · المكافآت'), sub:()=>L('Fig Leaf Kitchen (sample)','مطعم ورقة التين (تجريبي)')+' · '+sag(),
 render:()=>`<div class="banner n">${ic('info')}<div class="grow small"><b>${L('Staff view · sample','عرض موظف · عينة')}</b>${L('Customer Books data is hidden unless they turned on sharing.','بيانات الدفاتر مخفية ما لم يفعّل العميل المشاركة.')}</div></div>
  <div class="grid g2">${kpi(L('Points balance','رصيد النقاط'),MF.num(4820),L('427 pending · 600 expire 31 Dec','427 معلّقة · 600 تنتهي 31 ديسمبر'))}${kpi(L('Points liability (sample rate 100 pts = SAR 1)','التزام النقاط (معدل تجريبي 100 نقطة = 1 ريال)'),$(48.20),'')}${kpi(L('Referrals made','الإحالات'),MF.num(6),L('1 qualified · 1 clawed back','1 مؤهلة · 1 مستردة'))}${kpi(L('Referred by','أُحيل بواسطة'),L('Salesperson Yousef M.','المندوب يوسف م.'),'2025-03')}</div>
  <h2 class="h">${L('Redemptions','الاستبدالات')}</h2>
  <div class="list"><div class="li"><span class="grow"><span class="t">${L('Priority slot','موعد ذو أولوية')}</span><span class="s">2 Nov 2026</span></span><span class="end">${MF.num(1500)} ${L('pts','نقطة')}</span></div><div class="li"><span class="grow"><span class="t">${L('Labneh 6-pack','لبنة 6 عبوات')}</span><span class="s">10 Nov 2026</span></span><span class="end">${MF.num(900)} ${L('pts','نقطة')}</span></div></div>`});

/* ---- Hub (unique) ---- */
MF.screen({id:'bh.more',role:'hub',studio:'More — all Hub modules in this mode',kind:'list',nav:'h.hub',back:'h.hub',desk:true,insertAfter:'h.hub',
 title:()=>L('More','المزيد'), sub:()=>sag(),
 render:()=>`<h2 class="h">${L('Money & cash','المال والنقد')}</h2>
  <div class="list">${li('h.books','cash',L('Books','الدفاتر'),L('Cash and expenses','النقد والمصروفات'))}${li('h.expenses','file',L('Expenses','المصروفات'),'')}${li('cb.today','cash',L('Cash book','دفتر النقدية'),'')}${li('h.spend','chart',L('Spend & prices paid','الإنفاق والأسعار المدفوعة'),'')}</div>
  <h2 class="h">${L('Plan & insights','التخطيط والرؤى')}</h2>
  <div class="list">${li('h.forecast','sparkle',L('25-day forecast','توقع 25 يومًا'),'')}${li('bh.reorder','cart',L('Reorder & par levels','إعادة الطلب والحدود'),'')}${li('h.daily','chart',L('Daily view','العرض اليومي'),'')}</div>
  <h2 class="h">${L('Business','المنشأة')}</h2>
  <div class="list">${li('b.branches','users',L('Branches','الفروع'),'')}${li('b.approverInbox','check',L('Approvals','الاعتمادات'),'')}${li('h.plans','star',L('Hub plans','خطط المركز'),'')}</div>
  <h2 class="h">${L('Pay','السداد')}</h2>
  <div class="list">${li('bh.pay','cash',L('Pay MENAFoods','السداد لميناء فودز'),L('Simulated · sample invoices','محاكى · فواتير عينة'))}</div>`});

MF.screen({id:'bh.reorder',role:'hub',studio:'Reorder & par levels',kind:'list',nav:'h.hub',back:'h.hub',desk:true,
 title:()=>L('Reorder & par levels','إعادة الطلب والحدود'), sub:()=>sag(),
 render:()=>`<div class="banner n">${ic('info')}<div class="grow small"><b>${L('Par suggestions','اقتراحات الحد')}</b>${L('Suggested quantity = par − on hand + 3 days of use. Prices are confirmed in the cart (excl. VAT; 15% at checkout).','الكمية المقترحة = الحد − المتوفر + استهلاك 3 أيام. تُؤكَّد الأسعار في السلة (دون الضريبة؛ 15% عند الدفع).')}</div></div>
  <div class="list"><div class="li"><span class="grow"><span class="t">${L('Chicken thighs 2 kg × 6 (sample)','أفخاذ دجاج 2 كجم × 6 (عينة)')}</span><span class="s">${L('Par 10 · on hand 6 · suggest 7','الحد 10 · المتوفر 6 · اقترح 7')}</span></span></div><div class="li"><span class="grow"><span class="t">${L('Sella basmati 10 kg × 4 (sample)','أرز بسمتي سيلا 10 كجم × 4 (عينة)')}</span><span class="s">${L('Par 8 · on hand 5 · suggest 6','الحد 8 · المتوفر 5 · اقترح 6')}</span></span></div></div>
  <h2 class="h">${L('Par history (sample)','سجل الحد (عينة)')}</h2>
  <div class="list"><div class="li"><span class="grow"><span class="t">${L('Yousef M. (salesperson) 8 → 10','يوسف م. (مندوب) 8 → 10')}</span><span class="s">${L('10 Nov · weekend demand','10 نوفمبر · طلب نهاية الأسبوع')}</span></span></div><div class="li"><span class="grow"><span class="t">${L('Owner 6 → 8','المالك 6 → 8')}</span><span class="s">20 Oct</span></span></div></div>`});

MF.screen({id:'bh.pay',role:'hub',studio:'Pay MENAFoods (simulated)',kind:'form',nav:'h.hub',back:'h.hub',desk:true,
 title:()=>L('Pay MENAFoods','السداد لميناء فودز'), sub:()=>sag(),
 render:()=>`<div class="banner n">${ic('info')}<div class="grow small"><b>${L('Simulated payment','دفع محاكى')}</b>${L('No real payment is made. The app never stores card numbers. Invoice amounts are reused from the Business Hub prototype.','لا يتم دفع حقيقي. التطبيق لا يحفظ أرقام البطاقات. مبالغ الفواتير مُعادة من نموذج مركز الأعمال.')}</div></div>
  <h2 class="h">${L('Invoices to pay','الفواتير المراد سدادها')}</h2>
  <div class="list"><div class="li"><span class="grow"><span class="t" dir="ltr">INV-S-24117</span><span class="s">${L('Due 16 Nov 2026','مستحقة 16 نوفمبر 2026')}</span></span><span class="end">${$(3420.50)}</span></div><div class="li"><span class="grow"><span class="t" dir="ltr">INV-S-24152</span><span class="s">${L('Due 21 Nov 2026','مستحقة 21 نوفمبر 2026')}</span></span><span class="end">${$(4118.75)}</span></div></div>
  <div class="list" style="margin-top:10px"><div class="li"><span class="grow">${L('Selected total (sample)','مجموع المحدد (عينة)')}</span><span class="end">${$(7539.25)}</span></div><div class="li"><span class="grow"><span class="t">${L('Method','الطريقة')}</span><span class="s">${L('mada · Apple Pay / Google Pay · SADAD · transfer','مدى · Apple Pay / Google Pay · سداد · تحويل')}</span></span></div></div>
  <button class="btn pri block" style="margin-top:12px" data-act="toast:${L('Payment simulated — nothing was charged','تم محاكاة الدفع — لم يُخصم شيء')}">${L('Pay (prototype)','ادفع (نموذج)')}</button>`});

MF.screen({id:'st.portfolio',role:'sales',studio:'Customers · health (consented data only)',kind:'list',nav:'s.customers',back:'s.customers',desk:true,
 title:()=>L('Customers · health','العملاء · الصحة'), sub:()=>sag(),
 render:()=>`<p class="small muted">${L('Health uses consented data only. Saying no never changes prices or credit.','الصحة من البيانات الموافق عليها فقط. الرفض لا يغيّر الأسعار أو الائتمان.')} ${sag()}</p>
  <div class="list">${li('st.health','user',L('Fig Leaf Kitchen','مطعم ورقة التين'),L('Active · 2 branches · sharing 3 of 7 types','نشط · فرعان · مشاركة 3 من 7 أنواع'))}${li('st.health','user',L('Golden Palm Grocery','تموينات النخلة الذهبية'),L('Credit hold · consented totals only','إيقاف ائتماني · إجماليات موافق عليها فقط'))}${li('st.health','user',L('Blue Oasis Hotel','فندق الواحة الزرقاء'),L('Active · weekly Thursday usual','نشط · طلب الخميس المعتاد'))}</div>`});

MF.screen({id:'st.health',role:'sales',studio:'Customer health — Fig Leaf (sample)',kind:'detail',nav:'s.customers',back:'st.portfolio',desk:true,
 title:()=>L('Customer health','صحة العميل'), sub:()=>sag(),
 render:()=>`<div class="list"><div class="li"><span class="grow">${L('Customer','العميل')}</span><span class="end">${L('Fig Leaf Kitchen (sample)','مطعم ورقة التين (تجريبي)')}</span></div><div class="li"><span class="grow">${L('Tier (name only)','الفئة (الاسم فقط)')}</span><span class="end">${L('Premium','مميّز')}</span></div><div class="li"><span class="grow">${L('Hub','المركز')}</span><span class="end">${L('Small ERP trial','تجربة ERP الصغير')}</span></div><div class="li"><span class="grow">${L('Sharing','المشاركة')}</span><span class="end">${L('3 of 7 types','3 من 7 أنواع')}</span></div></div>
  <div class="banner n" style="margin-top:10px">${ic('info')}<div class="grow small"><b>${L('Expenses — not shared','المصروفات — غير مشاركة')}</b>${L('You can request access with a purpose. The customer decides. Max 1 request per data type per 30 days.','يمكنك طلب الوصول مع الغرض. القرار للعميل. طلب واحد لكل نوع كل 30 يومًا.')}</div></div>
  <button class="btn" style="margin-top:10px" data-go="st.creditReq">${L('Open credit request','افتح طلب الائتمان')}</button>`});

MF.screen({id:'st.creditReq',role:'sales',studio:'Hub credit request CA-26-0193',kind:'detail',nav:'s.customers',back:'st.health',desk:true,
 title:()=>L('Hub credit request','طلب ائتمان من المركز'), sub:()=>sag(),
 render:()=>`<div class="banner n">${ic('info')}<div class="grow small"><b>${L('Owner rule','قاعدة المالك')}</b>${L('Sales reviews every application. Accountant is final up to 10,000. Above 10,000 the manager decides.','المندوب يراجع كل طلب. المحاسب نهائي حتى 10,000. فوق 10,000 يقرر المدير.')}</div></div>
  <div class="list"><div class="li"><span class="grow">${L('Application','الطلب')}</span><span class="end" dir="ltr">CA-26-0193</span></div><div class="li"><span class="grow">${L('Customer','العميل')}</span><span class="end">${L('Fig Leaf Kitchen','مطعم ورقة التين')}</span></div><div class="li"><span class="grow">${L('Requested','المطلوب')}</span><span class="end">${$(60000)}</span></div><div class="li"><span class="grow">${L('Sales recommends','توصية المبيعات')}</span><span class="end">${$(50000)}</span></div><div class="li"><span class="grow"><span class="t">${L('Trail','المسار')}</span><span class="s">${L('Sales reviewed · accountant recommended · manager decides','راجع المندوب · أوصى المحاسب · يقرر المدير')}</span></span></div></div>
  ${note(L('Amounts are the sample application already in this prototype.','المبالغ هي طلب العينة الموجود مسبقًا في هذا النموذج.'))}`});

MF.screen({id:'st.admin',role:'admin',studio:'Hub admin — plan access',kind:'form',nav:'m.settings',back:'m.settings',desk:true,insertAfter:'m.settings',
 title:()=>L('Hub admin','إدارة المركز'), sub:()=>sag(),
 render:()=>`<h2 class="h">${L('Plan access','صلاحيات الخطط')}</h2>
  <div class="list"><div class="li"><span class="grow">${L('Free mini ERP','المصغّر المجاني')}</span><span class="end small">${L('On for every customer','مفعّل لكل العملاء')}</span></div><div class="li"><span class="grow">${L('Small ERP','ERP الصغير')}</span><span class="end small">${L('Price to set · trials by tier','السعر يُحدَّد · تجارب حسب الفئة')} ${sag()}</span></div></div>
  <h2 class="h">${L('Tier trials','تجارب الفئات')}</h2>
  <div class="list"><div class="li"><span class="grow">${L('Ultra Premium','فائق التميّز')}</span><span class="end">${L('Included','مشمول')}</span></div><div class="li"><span class="grow">${L('Premium','مميّز')}</span><span class="end">${L('30-day trial','تجربة 30 يومًا')}</span></div><div class="li"><span class="grow">${L('Normal / Basic','عادي / أساسي')}</span><span class="end">${L('14-day trial','تجربة 14 يومًا')}</span></div></div>
  ${note(L('Module toggles and audit stay in Settings. This screen is sample admin configuration.','مفاتيح الوحدات وسجل التدقيق في الإعدادات. هذه شاشة إعداد تجريبية.'))}`});

/* Link from existing homes without rewriting them. */
const wrap=(id,html)=>{ const s=MF.screens[id]; if(!s||!s.render) return; const prev=s.render; s.render=function(){ return prev.apply(this,arguments)+html(); }; };
wrap('h.rewards',()=>`<h2 class="h">${L('More in Rewards','المزيد في المكافآت')}</h2><div class="list">${li('re.plans','star',L('Plans','الباقات'),L('Free mini ERP and Small ERP','المصغّر المجاني وERP الصغير'))}${li('re.search','search',L('Search & sponsored results','البحث والنتائج الممولة'),'')}${li('re.checkout','cart',L('Checkout with points (sample)','الدفع بالنقاط (عينة)'),'')}</div>`);
wrap('h.hub',()=>`<h2 class="h">${L('More in the Hub','المزيد في المركز')}</h2><div class="list">${li('bh.more','grid',L('More modules','المزيد من الوحدات'),'')}${li('bh.reorder','cart',L('Reorder & par levels','إعادة الطلب والحدود'),'')}${li('bh.pay','cash',L('Pay MENAFoods','السداد لميناء فودز'),'')}</div>`);
wrap('s.customers',()=>`<h2 class="h">${L('Hub tools','أدوات المركز')}</h2><div class="list">${li('st.portfolio','users',L('Customers · health','العملاء · الصحة'),'')}${li('rs.customer','star',L('Customer · rewards','عميل · المكافآت'),'')}</div>`);
wrap('m.loyalty',()=>`<h2 class="h">${L('Admin tools','أدوات الإدارة')}</h2><div class="list">${li('rm.reports','file',L('Rewards reports','التقارير'),'')}${li('rm.audit','clock',L('Audit log','سجل التدقيق'),'')}${li('rm.plans','settings',L('Plans configuration','إعداد الباقات'),'')}${li('st.admin','settings',L('Hub admin','إدارة المركز'),'')}</div>`);
})();
