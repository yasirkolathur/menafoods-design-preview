/* Fold unique Rewards + Hub prototype screens into the live app (v3 / Fresh Market / Pro Ops).
   SAMPLE DATA ONLY — figures reused from the Rewards & Earn and Business Hub prototypes, labelled Sample / عينة. */
(function(){
const MF=window.MF,{t,H,M,N}=MF; const S=MF.S;
const RC='owner sales bm buyer';
const sag=()=>H.sample();
const wrap=(id,fn)=>{ const s=MF.SCR[id]; if(!s) return; const r=s.render; s.render=function(){ const o=r.apply(this,arguments); if(typeof o==='string') return o+fn(); if(o&&typeof o.b==='string'){ o.b+=fn(); return o; } return o; }; };

/* ---- Rewards (unique) ---- */
S('re.plans',{a:'rewards',r:RC,t:['Plans','الباقات'],back:'re.home',nav:'b.home',
 render:()=>H.alert('info',t('Price to set','السعر يُحدَّد لاحقًا'),t('Small ERP is billed per branch / month, excl. VAT, on your MENAFoods statement. No price is shown here.','يُفوتر ERP الصغير لكل فرع شهريًا قبل الضريبة على كشف منافودز. لا يظهر سعر هنا.')+' '+sag())+H.sec(t('Free mini ERP','نظام ERP المصغّر المجاني'),t('Purchases, sales, expenses and cash book. 1 branch · 2 users. Free for every customer.','المشتريات والمبيعات والمصروفات ودفتر الصندوق. فرع واحد · مستخدمان. مجاني لكل العملاء.'))+H.sec(t('Small ERP','ERP الصغير'),t('Zoho Books sync, import/export, all branches, roles and approvals. 14-day trial (30 for Premium). Ultra Premium includes it.','مزامنة Zoho Books واستيراد/تصدير وكل الفروع والأدوار والاعتمادات. تجربة 14 يومًا (30 للمميّز). مشمول مع فائق التميّز.'))+H.note(t('Not a full ERP: no payroll, inventory valuation or VAT returns. Your Books data is yours.','ليس نظام ERP كاملًا: لا رواتب ولا تقييم مخزون ولا إقرارات ضريبية. بيانات دفاترك ملكك.'))+H.btns(H.btn(t('Start trial','ابدأ التجربة'),{go:'re.subscribe'}),H.btn(t('Manage billing','إدارة الفوترة'),{k:'sec',go:'re.billing'}))});

S('re.subscribe',{a:'rewards',r:RC,t:['Start Small ERP','ابدأ ERP الصغير'],back:'re.plans',nav:'b.home',
 render:()=>H.sec(t('Branches','الفروع'),H.check(t('Olaya (main)','العليا (الرئيسي)'),true)+H.check(t('Malqa','الملقا'),true)+H.check(t('Central kitchen','المطبخ المركزي'),false))+H.sec(t('Billing','الفوترة'),H.kv([[t('Plan','الباقة'),t('Small ERP · 2 branches','ERP الصغير · فرعان')],[t('Price','السعر'),t('Price to set','السعر يُحدَّد لاحقًا')+' '+sag()],[t('VAT','الضريبة'),'15%'],[t('Billed','الفوترة'),t('Monthly on your statement','شهريًا على كشفك')],[t('Trial','التجربة'),t('14 days, no card, no automatic charge','14 يومًا، بلا بطاقة ولا خصم تلقائي')]]))+H.note(t('Subscription invoices follow the same payment terms and never count toward credit-limit approvals.','فواتير الاشتراك تتبع شروط السداد ولا تُحتسب ضمن اعتمادات حد الائتمان.'))+H.btns(H.btn(t('Start free trial','ابدأ التجربة المجانية'),{st:'success'}))});

S('re.billing',{a:'rewards',r:RC,t:['Subscription','الاشتراك'],back:'re.plans',nav:'b.home',
 render:()=>H.sec('',H.kv([[t('Status','الحالة'),t('Active','نشط')+' '+sag()],[t('Renews','يتجدد'),'1 Dec 2026'],[t('Price','السعر'),t('Price to set','السعر يُحدَّد لاحقًا')],[t('Zoho Books','Zoho Books'),t('Connected · synced 06:00','مرتبط · مزامنة 06:00')]]))+H.sec(t('On your statement','على كشف حسابك'),H.rows([{t:'INV-26-11902',s:t('Nov 2026','نوفمبر 2026'),end:H.pill('ok',t('Paid','مدفوعة'))},{t:'INV-26-11411',s:t('Oct 2026','أكتوبر 2026'),end:H.pill('ok',t('Paid','مدفوعة'))}]))+H.note(t('Invoice numbers are sample statement lines from the Rewards prototype. Amounts are not shown.','أرقام الفواتير بنود كشف تجريبية من نموذج المكافآت. لا تُعرض مبالغ.'))+H.btns(H.btn(t('Export my data (sample)','صدّر بياناتي (تجريبي)'),{k:'sec'}))});

S('re.search',{a:'rewards',r:RC,t:['Search','البحث'],back:'re.offers',nav:'b.home',
 render:()=>H.sec('',H.field(t('Search products','ابحث عن الأصناف'),t('labneh','لبنة'),{ltr:true}))+H.sec(t('Results','النتائج'),H.rows([
   {ic:'box',t:t('Labneh full fat 6 × 1 kg','لبنة كاملة الدسم 6 × 1 كجم'),s:'MF-LBN-2201 · '+t('Sponsored · إعلان','Sponsored · إعلان'),end:sag()},
   {ic:'box',t:t('Labneh 10 kg tub','لبنة سطل 10 كجم'),s:'MF-LBN-2210'},
   {ic:'box',t:t('Labneh light 12 × 500 g','لبنة خفيفة 12 × 500 جم'),s:'MF-LBN-2205'},
   {ic:'box',t:t('Labneh balls in oil 6 × 1 kg','كرات لبنة بالزيت 6 × 1 كجم'),s:'MF-LBN-2230'}
 ]))+H.note(t('No prices on this search (sample). At most one sponsored result in the top 4, and only if it matches. Usual items stay first in Reorder.','لا أسعار في هذا البحث (عينة). نتيجة ممولة واحدة كحد أقصى ضمن أول 4 وفقط إذا طابقت. الأصناف المعتادة تبقى أولًا في إعادة الطلب.'))});

S('re.checkout',{a:'rewards',r:RC,t:['Checkout with points','الدفع بالنقاط'],back:'re.home',nav:'b.home',
 render:()=>{ const sub=4280, pts=2000, rate=0.01, disc=pts*rate, net=sub-disc, vat=net*0.15;
  return H.alert('info',t('Sample checkout','دفع تجريبي'),t('Figures reused from the Rewards prototype. Earning and redemption stay off.','أرقام مُعادة من نموذج المكافآت. الكسب والاستبدال متوقفان.')+' '+sag())+H.sec(t('Use points','استخدم النقاط'),H.kv([[t('Points to use','النقاط المستخدمة'),N(pts)],[t('Sample rate','المعدل التجريبي'),t('100 pts = SAR 1.00 · max 20% of the order','100 نقطة = 1.00 ريال · حد أقصى 20% من الطلب')]]))+H.sec(t('Totals (sample)','الإجماليات (عينة)'),H.kv([[t('Goods, excl. VAT','البضائع دون الضريبة'),M(sub)],[t('Points discount','خصم النقاط'),M(-disc)],[t('Net taxable','الخاضع للضريبة'),M(net)],[t('VAT 15%','ضريبة القيمة المضافة 15%'),M(vat)],[t('Total incl. VAT','الإجمالي شامل الضريبة'),M(net+vat)]]))+H.note(t('Priority delivery slot RW-26-00417 can apply to this order (06:00–08:00).','يمكن تطبيق موعد التوصيل ذي الأولوية RW-26-00417 على هذا الطلب (06:00–08:00).')); }});

S('rm.reports',{a:'rewards',r:'admin',t:['Rewards reports','تقارير المكافآت'],back:'rm.overview',nav:'rm.overview',
 render:()=>H.sec('',H.rows([
   {ic:'doc',t:t('Points liability & breakage (monthly)','التزام النقاط والنقاط غير المستبدلة (شهري)'),s:t('Finance · Excel / Zoho Books','المالية · Excel / Zoho Books')},
   {ic:'chart',t:t('Referral funnel by participant & channel','مسار الإحالة حسب المشارك والقناة'),s:t('Growth','النمو')},
   {ic:'tag',t:t('Sponsored campaign delivery per brand','أداء الحملات الممولة لكل علامة'),s:t('Brand statement (PDF)','كشف العلامة (PDF)')},
   {ic:'wallet',t:t('Payouts register with KYC references','سجل المدفوعات مع مراجع الهوية'),s:t('Finance / compliance','المالية / الامتثال')},
   {ic:'alert',t:t('Fraud cases & outcomes','حالات الاحتيال ونتائجها'),s:t('Risk','المخاطر')},
   {ic:'layers',t:t('Subscriptions: trials, conversions, churn','الاشتراكات: التجارب، التحويل، الإلغاء'),s:t('Product','المنتج')}
 ]))+H.note(t('Exports are simulated. Brand statements are the basis for invoicing brands.','الصادرات محاكاة. كشوف العلامات أساس فوترة العلامات.')+' '+sag())});

S('rm.audit',{a:'rewards',r:'admin',t:['Rewards audit log','سجل تدقيق المكافآت'],back:'rm.reports',nav:'rm.overview',
 render:()=>H.sec('',H.rows([
   {t:t('Huda R. rejected reward FR-0412','هدى ر. رفضت مكافأة FR-0412'),s:'13 Nov 15:02'},
   {t:t('Majed K. approved rule v14: max points 20%','ماجد ك. اعتمد القاعدة v14: حد النقاط 20%'),s:'13 Nov 11:40'},
   {t:t('Accountant Faisal released bank file BF-26-044 (6 payouts)','المحاسب فيصل أصدر ملف البنك BF-26-044 (6 مدفوعات)'),s:'12 Nov 17:15'},
   {t:t('System auto-held PO-26-00905 (same IBAN)','النظام أوقف PO-26-00905 تلقائيًا (نفس الآيبان)'),s:'12 Nov 09:03'},
   {t:t('Salma T. changed campaign “Rice 10+1” creative','سلمى ت. غيّرت إعلان حملة «أرز 10+1»'),s:'11 Nov 14:20'}
 ]))+H.note(t('Append-only. Times in Asia/Riyadh. Sample log from the Rewards prototype.','للإضافة فقط. الأوقات بتوقيت الرياض. سجل تجريبي من نموذج المكافآت.')+' '+sag())});

S('rm.plans',{a:'rewards',r:'admin',t:['Plans configuration','إعداد الباقات'],back:'rm.rules',nav:'rm.overview',
 render:()=>H.sec(t('Free mini ERP','ERP المصغّر المجاني'),t('Limits: 1 branch, 2 users, 20 other-supplier invoices/month.','الحدود: فرع، مستخدمان، 20 فاتورة موردين آخرين شهريًا.'))+H.sec(t('Small ERP','ERP الصغير'),H.field(t('Price per branch / month','السعر لكل فرع شهريًا'),t('Price to set (P_erp)','السعر يُحدَّد (P_erp)'),{ro:true})+H.field(t('Trial days by tier','أيام التجربة حسب الفئة'),t('Basic 14 · Normal 14 · Premium 30 · Ultra included','أساسي 14 · عادي 14 · مميّز 30 · فائق مشمول'),{ro:true}))+sag()});

S('rs.customer',{a:'rewards',r:'sales',t:['Customer · rewards','عميل · المكافآت'],nav:'s.today',
 render:()=>H.alert('info',t('Staff view · sample','عرض موظف · عينة'),t('Fig Leaf Kitchen (sample). Customer Books data is hidden unless they turned on sharing.','مطعم ورقة التين (تجريبي). بيانات الدفاتر مخفية ما لم يفعّل العميل المشاركة.')+' '+sag())+H.kpis([[t('Points balance','رصيد النقاط'),N(4820),t('427 pending · 600 expire 31 Dec','427 معلّقة · 600 تنتهي 31 ديسمبر')],[t('Points liability (sample rate 100 pts = SAR 1)','التزام النقاط (معدل تجريبي 100 نقطة = 1 ريال)'),M(48.20)],[t('Referrals made','الإحالات'),N(6),t('1 qualified · 1 clawed back','1 مؤهلة · 1 مستردة')],[t('Referred by','أُحيل بواسطة'),t('Salesperson Yousef M.','المندوب يوسف م.'),t('2025-03','2025-03')]])+H.sec(t('Redemptions','الاستبدالات'),H.rows([{t:t('Priority slot','موعد ذو أولوية'),s:'2 Nov 2026',end:N(1500)+' '+t('pts','نقطة')},{t:t('Labneh 6-pack','لبنة 6 عبوات'),s:'10 Nov 2026',end:N(900)+' '+t('pts','نقطة')}]))});

/* ---- Hub (unique) ---- */
S('bh.more',{a:'hub',r:'owner',t:['More','المزيد'],back:'bh.home',nav:'bh.home',
 render:()=>H.sec(t('Money','المال'),H.rows([{ic:'chart',t:t('Daily sales','المبيعات اليومية'),go:'bh.sales'},{ic:'wallet',t:t('Owed to you','مستحقات لك'),go:'bh.receivables'},{ic:'doc',t:t('Expenses','المصروفات'),go:'bh.expenses'},{ic:'refresh',t:t('Recurring expenses','المصروفات المتكررة'),go:'bh.recurring'}]))+H.sec(t('Plan & insights','التخطيط والرؤى'),H.rows([{ic:'spark',t:t('25-day forecast','توقع 25 يومًا'),go:'bh.forecast'},{ic:'cart',t:t('Reorder & par levels','إعادة الطلب والحدود'),go:'bh.reorder'},{ic:'doc',t:t('Reports','التقارير'),go:'bh.reports'}]))+H.sec(t('Business','المنشأة'),H.rows([{ic:'users',t:t('Team, branches & roles','الفريق والفروع والأدوار'),go:'bh.team'},{ic:'check',t:t('Approvals','الاعتمادات'),go:'bh.approvals'},{ic:'shield',t:t('Data sharing & consent','مشاركة البيانات والموافقة'),go:'bh.consent'},{ic:'link',t:t('Integrations','الربط'),go:'bh.integrations'}]))+H.sec(t('Pay','السداد'),H.rows([{ic:'wallet',t:t('Pay MENAFoods','السداد لميناء فودز'),s:t('Simulated · sample invoices','محاكى · فواتير عينة'),go:'bh.pay'}]))});

S('bh.reorder',{a:'hub',r:'owner',t:['Reorder & par levels','إعادة الطلب والحدود'],back:'bh.home',nav:'bh.home',
 render:()=>H.note(t('Suggested quantity = par − on hand + 3 days of use. Prices are confirmed in the cart (excl. VAT; 15% at checkout).','الكمية المقترحة = الحد − المتوفر + استهلاك 3 أيام. تُؤكَّد الأسعار في السلة (دون الضريبة؛ 15% عند الدفع.)')+' '+sag())+H.sec(t('Suggestions','الاقتراحات'),H.rows([
   {t:t('Chicken thighs 2 kg × 6 (sample)','أفخاذ دجاج 2 كجم × 6 (عينة)'),s:t('Par 10 · on hand 6 · suggest 7','الحد 10 · المتوفر 6 · اقترح 7')},
   {t:t('Sella basmati 10 kg × 4 (sample)','أرز بسمتي سيلا 10 كجم × 4 (عينة)'),s:t('Par 8 · on hand 5 · suggest 6','الحد 8 · المتوفر 5 · اقترح 6')}
 ]))+H.sec(t('Par history (sample)','سجل الحد (عينة)'),H.tl([['done',t('Yousef M. (salesperson) 8 → 10','يوسف م. (مندوب) 8 → 10'),t('10 Nov · weekend demand','10 نوفمبر · طلب نهاية الأسبوع')],['done',t('Owner 6 → 8','المالك 6 → 8'),'20 Oct']]))});

S('bh.pay',{a:'hub',r:'owner',t:['Pay MENAFoods','السداد لميناء فودز'],back:'bh.payments',nav:'bh.home',
 render:()=>H.alert('info',t('Simulated payment','دفع محاكى'),t('No real payment is made. The app never stores card numbers. Invoice amounts are reused from the Business Hub prototype.','لا يتم دفع حقيقي. التطبيق لا يحفظ أرقام البطاقات. مبالغ الفواتير مُعادة من نموذج مركز الأعمال.')+' '+sag())+H.sec(t('Invoices to pay','الفواتير المراد سدادها'),H.rows([
   {t:'INV-S-24117',s:t('Due 16 Nov 2026','مستحقة 16 نوفمبر 2026'),end:M(3420.50)},
   {t:'INV-S-24152',s:t('Due 21 Nov 2026','مستحقة 21 نوفمبر 2026'),end:M(4118.75)}
 ]))+H.sec('',H.kv([[t('Selected total (sample)','مجموع المحدد (عينة)'),M(7539.25)],[t('Method','الطريقة'),t('mada · Apple Pay / Google Pay · SADAD · transfer','مدى · Apple Pay / Google Pay · سداد · تحويل')]]))+H.btns(H.btn(t('Pay (prototype)','ادفع (نموذج)'),{st:'success'}))});

S('st.portfolio',{a:'sales',r:'sales',t:['Customers · health','العملاء · الصحة'],nav:'s.today',
 render:()=>H.note(t('Health uses consented data only. Saying no never changes prices or credit.','الصحة من البيانات الموافق عليها فقط. الرفض لا يغيّر الأسعار أو الائتمان.')+' '+sag())+H.sec('',H.rows([
   {av:'F',t:t('Fig Leaf Kitchen','مطعم ورقة التين'),s:t('Active · 2 branches · sharing 3 of 7 types','نشط · فرعان · مشاركة 3 من 7 أنواع'),go:'st.health'},
   {av:'G',t:t('Golden Palm Grocery','تموينات النخلة الذهبية'),s:t('Credit hold · consented totals only','إيقاف ائتماني · إجماليات موافق عليها فقط'),go:'st.health'},
   {av:'B',t:t('Blue Oasis Hotel','فندق الواحة الزرقاء'),s:t('Active · weekly Thursday usual','نشط · طلب الخميس المعتاد'),go:'st.health'}
 ]))});

S('st.health',{a:'sales',r:'sales',t:['Customer health','صحة العميل'],back:'st.portfolio',nav:'s.today',
 render:()=>H.sec('',H.kv([[t('Customer','العميل'),t('Fig Leaf Kitchen (sample)','مطعم ورقة التين (تجريبي)')],[t('Tier (name only)','الفئة (الاسم فقط)'),t('Premium','مميّز')],[t('Hub','المركز'),t('Small ERP trial','تجربة ERP الصغير')],[t('Sharing','المشاركة'),t('3 of 7 types','3 من 7 أنواع')]]))+H.alert('info',t('Expenses — not shared','المصروفات — غير مشاركة'),t('You can request access with a purpose. The customer decides. Max 1 request per data type per 30 days.','يمكنك طلب الوصول مع الغرض. القرار للعميل. طلب واحد لكل نوع كل 30 يومًا.')+' '+sag())+H.btns(H.btn(t('Open credit request','افتح طلب الائتمان'),{k:'sec',go:'st.creditReq'}))});

S('st.creditReq',{a:'sales',r:'sales',t:['Hub credit request','طلب ائتمان من المركز'],back:'st.health',nav:'s.today',
 render:()=>H.alert('info',t('Owner rule','قاعدة المالك'),t('Sales reviews every application. Accountant is final up to 10,000. Above 10,000 the manager decides.','المندوب يراجع كل طلب. المحاسب نهائي حتى 10,000. فوق 10,000 يقرر المدير.')+' '+sag())+H.sec('',H.kv([[t('Application','الطلب'),'CA-26-0193'],[t('Customer','العميل'),t('Fig Leaf Kitchen','مطعم ورقة التين')],[t('Requested','المطلوب'),M(60000)],[t('Sales recommends','توصية المبيعات'),M(50000)],[t('Trail','المسار'),t('Sales reviewed · accountant recommended · manager decides','راجع المندوب · أوصى المحاسب · يقرر المدير')]]))+H.note(t('Amounts are the sample application already in this prototype.','المبالغ هي طلب العينة الموجود مسبقًا في هذا النموذج.'))});

S('st.admin',{a:'admin',r:'admin',t:['Hub admin','إدارة المركز'],nav:'ad.overview',
 render:()=>H.sec(t('Plan access','صلاحيات الخطط'),H.kv([[t('Free mini ERP','المصغّر المجاني'),t('On for every customer','مفعّل لكل العملاء')],[t('Small ERP','ERP الصغير'),t('Price to set · trials by tier','السعر يُحدَّد · تجارب حسب الفئة')+' '+sag()]]))+H.sec(t('Tier trials','تجارب الفئات'),H.rows([{t:t('Ultra Premium','فائق التميّز'),end:t('Included','مشمول')},{t:t('Premium','مميّز'),end:t('30-day trial','تجربة 30 يومًا')},{t:t('Normal / Basic','عادي / أساسي'),end:t('14-day trial','تجربة 14 يومًا')}]))+H.note(t('Module toggles and audit stay in Settings. This screen is sample admin configuration.','مفاتيح الوحدات وسجل التدقيق في الإعدادات. هذه شاشة إعداد تجريبية.')+' '+sag())});

/* Links from existing homes */
wrap('re.home',()=>H.sec(t('More in Rewards','المزيد في المكافآت'),H.rows([
  {ic:'layers',t:t('Plans','الباقات'),s:t('Free mini ERP and Small ERP','المصغّر المجاني وERP الصغير'),go:'re.plans'},
  {ic:'search',t:t('Search & sponsored results','البحث والنتائج الممولة'),go:'re.search'},
  {ic:'cart',t:t('Checkout with points (sample)','الدفع بالنقاط (عينة)'),go:'re.checkout'}
])));
wrap('rm.overview',()=>H.sec(t('Admin tools','أدوات الإدارة'),H.rows([
  {ic:'doc',t:t('Reports','التقارير'),go:'rm.reports'},
  {ic:'hist',t:t('Audit log','سجل التدقيق'),go:'rm.audit'},
  {ic:'settings',t:t('Plans configuration','إعداد الباقات'),go:'rm.plans'}
])));
wrap('bh.home',()=>H.sec(t('More in the Hub','المزيد في المركز'),H.rows([
  {ic:'grid',t:t('More modules','المزيد من الوحدات'),go:'bh.more'},
  {ic:'cart',t:t('Reorder & par levels','إعادة الطلب والحدود'),go:'bh.reorder'},
  {ic:'wallet',t:t('Pay MENAFoods','السداد لميناء فودز'),go:'bh.pay'}
])));
})();
