/* Fold unique Rewards + Hub prototype screens into Direction C.
   SAMPLE DATA ONLY — figures reused from the Rewards & Earn and Business Hub prototypes. */
(function(){
const sag = () => chip('inferred', L('Sample','عينة'), false);

/* ---- Rewards (unique) ---- */
R({id:'re-plans',role:'customer',nav:'more',title:['Plans','الباقات'],kind:'list',back:'re-home',
 render:()=>`${banner('info','info',`<b>${L('Price to set','السعر يُحدَّد لاحقًا')}</b><br>${L('Small ERP is billed per branch / month, excl. VAT, on your MENAFoods statement. No price is shown here.','يُفوتر ERP الصغير لكل فرع شهريًا قبل الضريبة على كشف منافودز. لا يظهر سعر هنا.')} ${sag()}`)}
 ${sec(L('Free mini ERP','نظام ERP المصغّر المجاني'), `<p class="muted">${L('Purchases, sales, expenses and cash book. 1 branch · 2 users. Free for every customer.','المشتريات والمبيعات والمصروفات ودفتر الصندوق. فرع واحد · مستخدمان. مجاني لكل العملاء.')}</p>`)}
 ${sec(L('Small ERP','ERP الصغير'), `<p class="muted">${L('Zoho Books sync, import/export, all branches, roles and approvals. 14-day trial (30 for Premium). Ultra Premium includes it.','مزامنة Zoho Books واستيراد/تصدير وكل الفروع والأدوار والاعتمادات. تجربة 14 يومًا (30 للمميّز). مشمول مع فائق التميّز.')}</p>`)}
 ${btn(L('Start trial','ابدأ التجربة'),'pri','data-go="re-subscribe"')} ${btn(L('Manage billing','إدارة الفوترة'),'','data-go="re-billing"')}`});

R({id:'re-subscribe',role:'customer',nav:'more',title:['Start Small ERP','ابدأ ERP الصغير'],kind:'form',back:'re-plans',
 render:()=>`${sec(L('Branches','الفروع'), list([
   {t:L('Olaya (main)','العليا (الرئيسي)'),end:chip('ok',L('Selected','محدد'),false)},
   {t:L('Malqa','الملقا'),end:chip('ok',L('Selected','محدد'),false)},
   {t:L('Central kitchen','المطبخ المركزي')}
 ]))}
 ${sec(L('Billing','الفوترة'), list([
   {t:L('Plan','الباقة'),s:L('Small ERP · 2 branches','ERP الصغير · فرعان')},
   {t:L('Price','السعر'),s:L('Price to set','السعر يُحدَّد لاحقًا'),end:sag()},
   {t:L('VAT','الضريبة'),s:'15%'},
   {t:L('Trial','التجربة'),s:L('14 days, no card, no automatic charge','14 يومًا، بلا بطاقة ولا خصم تلقائي')}
 ]))}
 <p class="muted small">${L('Subscription invoices follow the same payment terms and never count toward credit-limit approvals.','فواتير الاشتراك تتبع شروط السداد ولا تُحتسب ضمن اعتمادات حد الائتمان.')}</p>
 ${btn(L('Start free trial','ابدأ التجربة المجانية'),'pri','data-act="toast"')}`});

R({id:'re-billing',role:'customer',nav:'more',title:['Subscription','الاشتراك'],kind:'detail',back:'re-plans',
 render:()=>`${sag()}
 ${list([
   {t:L('Status','الحالة'),s:L('Active','نشط')},
   {t:L('Renews','يتجدد'),s:'1 Dec 2026'},
   {t:L('Price','السعر'),s:L('Price to set','السعر يُحدَّد لاحقًا')},
   {t:L('Zoho Books','Zoho Books'),s:L('Connected · synced 06:00','مرتبط · مزامنة 06:00')}
 ])}
 ${sec(L('On your statement','على كشف حسابك'), list([
   {t:'INV-26-11902',s:L('Nov 2026','نوفمبر 2026'),end:chip('ok',L('Paid','مدفوعة'),false)},
   {t:'INV-26-11411',s:L('Oct 2026','أكتوبر 2026'),end:chip('ok',L('Paid','مدفوعة'),false)}
 ]))}
 <p class="muted small">${L('Invoice numbers are sample statement lines from the Rewards prototype. Amounts are not shown.','أرقام الفواتير بنود كشف تجريبية من نموذج المكافآت. لا تُعرض مبالغ.')}</p>`});

R({id:'re-search',role:'customer',nav:'more',title:['Search','البحث'],kind:'list',back:'re-home',
 render:()=>`${field(L('Search products','ابحث عن الأصناف'),L('labneh','لبنة'),{ltr:true})}
 ${sec(L('Results','النتائج'), list([
   {lead:thumb('box'),t:L('Labneh full fat 6 × 1 kg','لبنة كاملة الدسم 6 × 1 كجم'),s:'MF-LBN-2201 · Sponsored · إعلان',end:sag()},
   {lead:thumb('box'),t:L('Labneh 10 kg tub','لبنة سطل 10 كجم'),s:'MF-LBN-2210'},
   {lead:thumb('box'),t:L('Labneh light 12 × 500 g','لبنة خفيفة 12 × 500 جم'),s:'MF-LBN-2205'},
   {lead:thumb('box'),t:L('Labneh balls in oil 6 × 1 kg','كرات لبنة بالزيت 6 × 1 كجم'),s:'MF-LBN-2230'}
 ]))}
 <p class="muted small">${L('No prices on this search (sample). At most one sponsored result in the top 4, and only if it matches. Usual items stay first in Reorder.','لا أسعار في هذا البحث (عينة). نتيجة ممولة واحدة كحد أقصى ضمن أول 4 وفقط إذا طابقت. الأصناف المعتادة تبقى أولًا في إعادة الطلب.')}</p>`});

R({id:'re-checkout',role:'customer',nav:'more',title:['Checkout with points','الدفع بالنقاط'],kind:'detail',back:'re-home',
 render:()=>{ const sub=4280, pts=2000, rate=0.01, disc=pts*rate, net=sub-disc, vat=net*0.15;
  return `${banner('info','info',`<b>${L('Sample checkout','دفع تجريبي')}</b><br>${L('Figures reused from the Rewards prototype. Earning and redemption stay off.','أرقام مُعادة من نموذج المكافآت. الكسب والاستبدال متوقفان.')} ${sag()}`)}
 ${sec(L('Use points','استخدم النقاط'), list([
   {t:L('Points to use','النقاط المستخدمة'),end:num(pts)},
   {t:L('Sample rate','المعدل التجريبي'),s:L('100 pts = SAR 1.00 · max 20% of the order','100 نقطة = 1.00 ريال · حد أقصى 20% من الطلب')}
 ]))}
 ${sec(L('Totals (sample)','الإجماليات (عينة)'), list([
   {t:L('Goods, excl. VAT','البضائع دون الضريبة'),end:money(sub)},
   {t:L('Points discount','خصم النقاط'),end:money(-disc)},
   {t:L('Net taxable','الخاضع للضريبة'),end:money(net)},
   {t:L('VAT 15%','ضريبة القيمة المضافة 15%'),end:money(vat)},
   {t:L('Total incl. VAT','الإجمالي شامل الضريبة'),end:money(net+vat)}
 ]))}
 <p class="muted small">${L('Priority delivery slot RW-26-00417 can apply to this order (06:00–08:00).','يمكن تطبيق موعد التوصيل ذي الأولوية RW-26-00417 على هذا الطلب (06:00–08:00).')}</p>`; }});

R({id:'rm-reports',role:'admin',nav:'more',title:['Rewards reports','تقارير المكافآت'],kind:'list',back:'m-hub',
 render:()=>`${sag()}
 ${list([
   {lead:thumb('file'),t:L('Points liability & breakage (monthly)','التزام النقاط والنقاط غير المستبدلة (شهري)'),s:L('Finance · Excel / Zoho Books','المالية · Excel / Zoho Books')},
   {lead:thumb('chart'),t:L('Referral funnel by participant & channel','مسار الإحالة حسب المشارك والقناة'),s:L('Growth','النمو')},
   {lead:thumb('star'),t:L('Sponsored campaign delivery per brand','أداء الحملات الممولة لكل علامة'),s:L('Brand statement (PDF)','كشف العلامة (PDF)')},
   {lead:thumb('cash'),t:L('Payouts register with KYC references','سجل المدفوعات مع مراجع الهوية'),s:L('Finance / compliance','المالية / الامتثال')},
   {lead:thumb('alert'),t:L('Fraud cases & outcomes','حالات الاحتيال ونتائجها'),s:L('Risk','المخاطر')},
   {lead:thumb('box'),t:L('Subscriptions: trials, conversions, churn','الاشتراكات: التجارب، التحويل، الإلغاء'),s:L('Product','المنتج')}
 ])}
 <p class="muted small">${L('Exports are simulated. Brand statements are the basis for invoicing brands.','الصادرات محاكاة. كشوف العلامات أساس فوترة العلامات.')}</p>`});

R({id:'rm-audit',role:'admin',nav:'more',title:['Rewards audit log','سجل تدقيق المكافآت'],kind:'list',back:'rm-reports',
 render:()=>`${sag()}
 ${list([
   {t:L('Huda R. rejected reward FR-0412','هدى ر. رفضت مكافأة FR-0412'),s:'13 Nov 15:02'},
   {t:L('Majed K. approved rule v14: max points 20%','ماجد ك. اعتمد القاعدة v14: حد النقاط 20%'),s:'13 Nov 11:40'},
   {t:L('Accountant Faisal released bank file BF-26-044 (6 payouts)','المحاسب فيصل أصدر ملف البنك BF-26-044 (6 مدفوعات)'),s:'12 Nov 17:15'},
   {t:L('System auto-held PO-26-00905 (same IBAN)','النظام أوقف PO-26-00905 تلقائيًا (نفس الآيبان)'),s:'12 Nov 09:03'},
   {t:L('Salma T. changed campaign “Rice 10+1” creative','سلمى ت. غيّرت إعلان حملة «أرز 10+1»'),s:'11 Nov 14:20'}
 ])}
 <p class="muted small">${L('Append-only. Times in Asia/Riyadh. Sample log from the Rewards prototype.','للإضافة فقط. الأوقات بتوقيت الرياض. سجل تجريبي من نموذج المكافآت.')}</p>`});

R({id:'rm-plans',role:'admin',nav:'more',title:['Plans configuration','إعداد الباقات'],kind:'form',back:'m-rules',
 render:()=>`${sec(L('Free mini ERP','ERP المصغّر المجاني'), `<p class="muted">${L('Limits: 1 branch, 2 users, 20 other-supplier invoices/month.','الحدود: فرع، مستخدمان، 20 فاتورة موردين آخرين شهريًا.')}</p>`)}
 ${sec(L('Small ERP','ERP الصغير'), field(L('Price per branch / month','السعر لكل فرع شهريًا'), L('Price to set (P_erp)','السعر يُحدَّد (P_erp)')) + `<p class="muted small">${L('Trial days: Basic 14 · Normal 14 · Premium 30 · Ultra included.','أيام التجربة: أساسي 14 · عادي 14 · مميّز 30 · فائق مشمول.')}</p>`)}
 ${sag()}`});

R({id:'rs-customer',role:'sales',nav:'customers',title:['Customer · rewards','عميل · المكافآت'],kind:'dash',back:'s-customers',
 render:()=>`${banner('info','info',`<b>${L('Staff view · sample','عرض موظف · عينة')}</b><br>${L('Fig Leaf Kitchen (sample). Customer Books data is hidden unless they turned on sharing.','مطعم ورقة التين (تجريبي). بيانات الدفاتر مخفية ما لم يفعّل العميل المشاركة.')} ${sag()}`)}
 <div class="kpis">
  ${kpi(L('Points balance','رصيد النقاط'), num(4820), L('427 pending · 600 expire 31 Dec','427 معلّقة · 600 تنتهي 31 ديسمبر'))}
  ${kpi(L('Points liability (sample rate 100 pts = SAR 1)','التزام النقاط (معدل تجريبي 100 نقطة = 1 ريال)'), money(48.20), sag())}
  ${kpi(L('Referrals made','الإحالات'), num(6), L('1 qualified · 1 clawed back','1 مؤهلة · 1 مستردة'))}
  ${kpi(L('Referred by','أُحيل بواسطة'), L('Salesperson Yousef M.','المندوب يوسف م.'), '2025-03')}
 </div>
 ${sec(L('Redemptions','الاستبدالات'), list([
   {t:L('Priority slot','موعد ذو أولوية'),s:'2 Nov 2026',end:num(1500)+' '+L('pts','نقطة')},
   {t:L('Labneh 6-pack','لبنة 6 عبوات'),s:'10 Nov 2026',end:num(900)+' '+L('pts','نقطة')}
 ]))}`});

/* ---- Hub (unique) ---- */
R({id:'bh-more',role:'customer',nav:'more',title:['More','المزيد'],kind:'list',back:'bh-home',
 render:()=>`${sec(L('Money & cash','المال والنقد'), list([
   {lead:thumb('file'),t:L('Expenses','المصروفات'),go:'bh-expenses'},
   {lead:thumb('cash'),t:L('Cash book','دفتر النقدية'),go:'cb-today'},
   {lead:thumb('bank'),t:L('Finance','المالية'),go:'b-finance'}
 ]))}
 ${sec(L('Plan & insights','التخطيط والرؤى'), list([
   {lead:thumb('spark'),t:L('25-day forecast','توقع 25 يومًا'),go:'bh-forecast'},
   {lead:thumb('cart'),t:L('Reorder & par levels','إعادة الطلب والحدود'),go:'bh-reorder'}
 ]))}
 ${sec(L('Business','المنشأة'), list([
   {lead:thumb('check'),t:L('Approvals','الاعتمادات'),go:'b-approvals'},
   {lead:thumb('users'),t:L('Branches','الفروع'),go:'b-branches'}
 ]))}
 ${sec(L('Pay','السداد'), list([
   {lead:thumb('cash'),t:L('Pay MENAFoods','السداد لميناء فودز'),s:L('Simulated · sample invoices','محاكى · فواتير عينة'),go:'bh-pay'}
 ]))}
 <p class="muted small">${L('This list shows modules that are native in Direction C.','تعرض هذه القائمة الوحدات المتوفرة أصلاً في الاتجاه C.')}</p>`});

R({id:'bh-reorder',role:'customer',nav:'more',title:['Reorder & par levels','إعادة الطلب والحدود'],kind:'list',back:'bh-home',
 render:()=>`${banner('wait','info',`<b>${L('Par suggestions','اقتراحات الحد')}</b><br>${L('Suggested quantity = par − on hand + 3 days of use. Prices are confirmed in the cart (excl. VAT; 15% at checkout).','الكمية المقترحة = الحد − المتوفر + استهلاك 3 أيام. تُؤكَّد الأسعار في السلة (دون الضريبة؛ 15% عند الدفع).')} ${sag()}`)}
 ${list([
   {t:L('Chicken thighs 2 kg × 6 (sample)','أفخاذ دجاج 2 كجم × 6 (عينة)'),s:L('Par 10 · on hand 6 · suggest 7','الحد 10 · المتوفر 6 · اقترح 7')},
   {t:L('Sella basmati 10 kg × 4 (sample)','أرز بسمتي سيلا 10 كجم × 4 (عينة)'),s:L('Par 8 · on hand 5 · suggest 6','الحد 8 · المتوفر 5 · اقترح 6')}
 ])}
 ${sec(L('Par history (sample)','سجل الحد (عينة)'), list([
   {t:L('Yousef M. (salesperson) 8 → 10','يوسف م. (مندوب) 8 → 10'),s:L('10 Nov · weekend demand','10 نوفمبر · طلب نهاية الأسبوع')},
   {t:L('Owner 6 → 8','المالك 6 → 8'),s:'20 Oct'}
 ]))}`});

R({id:'bh-pay',role:'customer',nav:'more',title:['Pay MENAFoods','السداد لميناء فودز'],kind:'form',back:'bh-home',
 render:()=>`${banner('info','info',`<b>${L('Simulated payment','دفع محاكى')}</b><br>${L('No real payment is made. The app never stores card numbers. Invoice amounts are reused from the Business Hub prototype.','لا يتم دفع حقيقي. التطبيق لا يحفظ أرقام البطاقات. مبالغ الفواتير مُعادة من نموذج مركز الأعمال.')} ${sag()}`)}
 ${sec(L('Invoices to pay','الفواتير المراد سدادها'), list([
   {t:'INV-S-24117',s:L('Due 16 Nov 2026','مستحقة 16 نوفمبر 2026'),end:money(3420.50)},
   {t:'INV-S-24152',s:L('Due 21 Nov 2026','مستحقة 21 نوفمبر 2026'),end:money(4118.75)}
 ]))}
 ${list([
   {t:L('Selected total (sample)','مجموع المحدد (عينة)'),end:money(7539.25)},
   {t:L('Method','الطريقة'),s:L('mada · Apple Pay / Google Pay · SADAD · transfer','مدى · Apple Pay / Google Pay · سداد · تحويل')}
 ])}
 ${btn(L('Pay (prototype)','ادفع (نموذج)'),'pri','data-act="toast"')}`});

R({id:'st-portfolio',role:'sales',nav:'customers',title:['Customers · health','العملاء · الصحة'],kind:'list',back:'s-customers',
 render:()=>`${banner('wait','info',`${L('Health uses consented data only. Saying no never changes prices or credit.','الصحة من البيانات الموافق عليها فقط. الرفض لا يغيّر الأسعار أو الائتمان.')} ${sag()}`)}
 ${list([
   {lead:thumb('user'),t:L('Fig Leaf Kitchen','مطعم ورقة التين'),s:L('Active · 2 branches · sharing 3 of 7 types','نشط · فرعان · مشاركة 3 من 7 أنواع'),go:'st-health'},
   {lead:thumb('user'),t:L('Golden Palm Grocery','تموينات النخلة الذهبية'),s:L('Credit hold · consented totals only','إيقاف ائتماني · إجماليات موافق عليها فقط'),go:'st-health'},
   {lead:thumb('user'),t:L('Blue Oasis Hotel','فندق الواحة الزرقاء'),s:L('Active · weekly Thursday usual','نشط · طلب الخميس المعتاد'),go:'st-health'}
 ])}`});

R({id:'st-health',role:'sales',nav:'customers',title:['Customer health','صحة العميل'],kind:'detail',back:'st-portfolio',
 render:()=>`${list([
   {t:L('Customer','العميل'),s:L('Fig Leaf Kitchen (sample)','مطعم ورقة التين (تجريبي)')},
   {t:L('Tier (name only)','الفئة (الاسم فقط)'),s:L('Premium','مميّز')},
   {t:L('Hub','المركز'),s:L('Small ERP trial','تجربة ERP الصغير')},
   {t:L('Sharing','المشاركة'),s:L('3 of 7 types','3 من 7 أنواع')}
 ])}
 ${banner('info','info',`<b>${L('Expenses — not shared','المصروفات — غير مشاركة')}</b><br>${L('You can request access with a purpose. The customer decides. Max 1 request per data type per 30 days.','يمكنك طلب الوصول مع الغرض. القرار للعميل. طلب واحد لكل نوع كل 30 يومًا.')} ${sag()}`)}
 ${btn(L('Open credit request','افتح طلب الائتمان'),'','data-go="st-creditReq"')}`});

R({id:'st-creditReq',role:'sales',nav:'customers',title:['Hub credit request','طلب ائتمان من المركز'],kind:'detail',back:'st-health',
 render:()=>`${banner('info','info',`<b>${L('Owner rule','قاعدة المالك')}</b><br>${L('Sales reviews every application. Accountant is final up to 10,000. Above 10,000 the manager decides.','المندوب يراجع كل طلب. المحاسب نهائي حتى 10,000. فوق 10,000 يقرر المدير.')} ${sag()}`)}
 ${list([
   {t:L('Application','الطلب'),s:'CA-26-0193'},
   {t:L('Customer','العميل'),s:L('Fig Leaf Kitchen','مطعم ورقة التين')},
   {t:L('Requested','المطلوب'),end:money(60000)},
   {t:L('Sales recommends','توصية المبيعات'),end:money(50000)},
   {t:L('Trail','المسار'),s:L('Sales reviewed · accountant recommended · manager decides','راجع المندوب · أوصى المحاسب · يقرر المدير')}
 ])}
 <p class="muted small">${L('Amounts are the sample application already in this prototype.','المبالغ هي طلب العينة الموجود مسبقًا في هذا النموذج.')}</p>`});

R({id:'st-admin',role:'admin',nav:'more',title:['Hub admin','إدارة المركز'],kind:'form',back:'m-settings',
 render:()=>`${sec(L('Plan access','صلاحيات الخطط'), list([
   {t:L('Free mini ERP','المصغّر المجاني'),s:L('On for every customer','مفعّل لكل العملاء')},
   {t:L('Small ERP','ERP الصغير'),s:L('Price to set · trials by tier','السعر يُحدَّد · تجارب حسب الفئة'),end:sag()}
 ]))}
 ${sec(L('Tier trials','تجارب الفئات'), list([
   {t:L('Ultra Premium','فائق التميّز'),end:L('Included','مشمول')},
   {t:L('Premium','مميّز'),end:L('30-day trial','تجربة 30 يومًا')},
   {t:L('Normal / Basic','عادي / أساسي'),end:L('14-day trial','تجربة 14 يومًا')}
 ]))}
 <p class="muted small">${L('Module toggles and audit stay in Settings. This screen is sample admin configuration.','مفاتيح الوحدات وسجل التدقيق في الإعدادات. هذه شاشة إعداد تجريبية.')}</p>`});

/* Link from existing homes without rewriting them. */
const add = (id, html)=>{ const s=SCREENS.find(x=>x.id===id); if(!s) return; const prev=s.render; s.render=function(v){ return prev.call(this,v)+html(); }; };
add('re-home', ()=>sec(L('More in Rewards','المزيد في المكافآت'), list([
  {lead:thumb('star'),t:L('Plans','الباقات'),s:L('Free mini ERP and Small ERP','المصغّر المجاني وERP الصغير'),go:'re-plans'},
  {lead:thumb('search'),t:L('Search & sponsored results','البحث والنتائج الممولة'),go:'re-search'},
  {lead:thumb('cart'),t:L('Checkout with points (sample)','الدفع بالنقاط (عينة)'),go:'re-checkout'}
])));
add('bh-home', ()=>sec(L('More in the Hub','المزيد في المركز'), list([
  {lead:thumb('grid'),t:L('More modules','المزيد من الوحدات'),go:'bh-more'},
  {lead:thumb('cart'),t:L('Reorder & par levels','إعادة الطلب والحدود'),go:'bh-reorder'},
  {lead:thumb('cash'),t:L('Pay MENAFoods','السداد لميناء فودز'),go:'bh-pay'}
])));
add('m-hub', ()=>sec(L('Rewards & Hub admin','إدارة المكافآت والمركز'), list([
  {lead:thumb('file'),t:L('Rewards reports','تقارير المكافآت'),go:'rm-reports'},
  {lead:thumb('history'),t:L('Rewards audit log','سجل تدقيق المكافآت'),go:'rm-audit'},
  {lead:thumb('sliders'),t:L('Plans configuration','إعداد الباقات'),go:'rm-plans'},
  {lead:thumb('settings'),t:L('Hub admin','إدارة المركز'),go:'st-admin'}
])));
add('s-customers', ()=>sec(L('Hub tools','أدوات المركز'), list([
  {lead:thumb('users'),t:L('Customers · health','العملاء · الصحة'),go:'st-portfolio'},
  {lead:thumb('star'),t:L('Customer · rewards','عميل · المكافآت'),go:'rs-customer'}
])));
})();
