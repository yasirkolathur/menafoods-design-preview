/* Direction C — native Rewards, Business Hub, cash book, customer care and manager.
   Sample figures only, reused from the v3 / Direction C prototypes. Not real prices or stock. */
const sag = () => chip('inferred', L('Sample','عينة'), false);
const viewOnly = () => banner('wait','alert', `<b>${L('View only · earning and redemption are off','للعرض فقط · الكسب والاستبدال متوقفان')}</b><br>${L('Sample figures, labelled as such.','أرقام تجريبية، مُعلَّمة كذلك.')} ${sag()}`);

/* ===== Rewards & Earn (customer) ===== */
R({id:'re-home',role:'customer',nav:'more',title:['Rewards','المكافآت'],kind:'dash',back:'b-profile',
 empty:['Start earning with your first paid order','ابدأ الكسب مع أول طلب مدفوع','Points are added once the invoice is paid.','تُضاف النقاط بعد سداد الفاتورة.'],
 render:()=>`${hello(L('Rewards & Earn','المكافآت والربح'), sag())}
 ${viewOnly()}
 ${card(`<div class="row"><div class="grow"><div class="muted small">${L('Points','النقاط')}</div><div class="v" style="font-size:28px;font-weight:800">${num(1240)}</div><div class="muted small">${num(120)} ${L('pending · 300 expire 31 Dec','معلقة · 300 تنتهي 31 ديسمبر')}</div></div><div class="muted small">${L('80% to Silver','80% للفئة الفضية')}</div></div>`)}
 ${list([
   {lead:thumb('star'),t:L('Points & history','النقاط والسجل'),go:'re-points'},
   {lead:thumb('chart'),t:L('Tier: Normal','الفئة: عادي'),s:L('260 to Silver','260 للفضي'),go:'re-tier'},
   {lead:thumb('box'),t:L('Rewards catalogue','كتالوج المكافآت'),go:'re-catalogue'},
   {lead:thumb('spark'),t:L('Offers','العروض'),s:L('Sponsored · إعلان','Sponsored · إعلان'),go:'re-offers'}
 ])}`});
R({id:'re-points',role:'customer',nav:'more',title:['Points','النقاط'],kind:'list',back:'re-home',
 render:()=>`${sag()}
 ${sec(L('How it works','كيف تعمل'), list([
   {lead:thumb('cart'),t:L('Earn on paid orders','اكسب على الطلبات المدفوعة'),s:L('1 pt per SAR 10 excl. VAT × tier multiplier','نقطة لكل 10 ريال قبل الضريبة × مضاعف الفئة')},
   {lead:thumb('clock'),t:L('Pending until the invoice is paid','معلقة حتى سداد الفاتورة')},
   {lead:thumb('cal'),t:L('Expire after 12 months','تنتهي بعد 12 شهرًا'),s:L('Warning 30 days before','تنبيه قبل 30 يومًا')}
 ]))}
 ${sec(L('November','نوفمبر'), list([
   {lead:thumb('plus'),t:L('Order #58213 paid','دفع الطلب ‎#58213'),s:dt(0,{noHijri:true}),end:`<b dir="ltr">+340</b>`},
   {lead:thumb('clock'),t:L('Order #58240','الطلب ‎#58240'),s:L('Pending until paid','معلقة حتى السداد'),end:`<b dir="ltr">+60</b>`},
   {lead:thumb('return'),t:L('Redeemed · free delivery','استبدال · توصيل مجاني'),s:dt(-8,{noHijri:true}),end:`<b dir="ltr">−500</b>`}
 ]))}`});
R({id:'re-tier',role:'customer',nav:'more',title:['Your tier','فئتك'],kind:'detail',back:'re-home',
 render:()=>`${card(`<div class="muted small">${L('Current tier','الفئة الحالية')} ${sag()}</div><h2 style="margin:4px 0">${L('Normal','عادي')}</h2><p class="muted">${L('Spend 13,750 more in 90 days for Silver','أنفق 13,750 إضافية خلال 90 يومًا للفضي')}</p>`)}
 ${sec(L('Benefits','المزايا'), kv([
   [L('Points multiplier','مضاعف النقاط'), '× 1.25'],
   [L('Free delivery from','توصيل مجاني من'), money(500)],
   [L('Business Hub','مركز الأعمال'), L('14-day trial','تجربة 14 يومًا')]
 ]))}`});
R({id:'re-catalogue',role:'customer',nav:'more',title:['Rewards catalogue','كتالوج المكافآت'],kind:'list',back:'re-home',
 empty:['No rewards yet','لا مكافآت بعد','New rewards will appear here.','ستظهر المكافآت الجديدة هنا.'],
 render:()=>`${viewOnly()}
 ${list([
   {lead:thumb('truck'),t:L('Free delivery','توصيل مجاني'),s:L('500 points','500 نقطة'),go:'re-reward',end:sag()},
   {lead:thumb('star'),t:L('SAR 50 credit','ائتمان 50 ريال'),s:L('800 points','800 نقطة'),end:sag()}
 ])}`});
R({id:'re-reward',role:'customer',nav:'more',title:['Free delivery','توصيل مجاني'],kind:'detail',back:'re-catalogue',
 render:()=>`${card(`<h2 style="margin:0 0 6px">${L('Free delivery','توصيل مجاني')}</h2><p class="muted">${L('500 points · you have 1,240 (sample)','500 نقطة · لديك 1,240 (عينة)')} ${sag()}</p>`)}
 ${banner('wait','alert', L('Redemption is off in this preview.','الاستبدال متوقف في هذه المعاينة.'))}
 ${btn(L('Redeem (off)','استبدل (متوقف)'),'block','data-act="save" disabled')}`});
R({id:'re-offers',role:'customer',nav:'more',title:['Offers','العروض'],kind:'list',back:'re-home',
 render:()=>`${banner('wait','spark', `<b>${L('Sponsored · إعلان','Sponsored · إعلان')}</b><br>${L('Sample placement only.','موضع تجريبي فقط.')} ${sag()}`)}
 ${list([{lead:thumb('spark'),t:L('Brand deal (sample)','عرض علامة (عينة)'),s:L('Shown to opted-in buyers only','يظهر للمشترين الموافقين فقط')}])}`});

/* ===== Business Hub (customer / owner) ===== */
R({id:'bh-home',role:'customer',nav:'more',title:['Business Hub','مركز الأعمال'],kind:'dash',back:'b-profile',
 empty:['Set up your Hub in 2 minutes','جهّز مركزك خلال دقيقتين','Your MENAFoods purchases are already here. Add sales and expenses to see profit.','مشترياتك من مينا فودز موجودة بالفعل. أضف المبيعات والمصروفات لترى الربح.','Start','ابدأ'],
 render:()=>`${hello(L('Business Hub','مركز الأعمال'), `${L('Al-Nada Grocery · owner','تموينات الندى · المالك')} · ${sag()}`)}
 <div class="kpis">
  ${kpi(L('Sales this week','مبيعات الأسبوع'), money(41280), sag())}
  ${kpi(L('Food cost','تكلفة الطعام'), '30.6%', sag(), 'ok')}
  ${kpi(L('Cash position','الوضع النقدي'), money(12940), sag())}
 </div>
 ${sec(L('Plan','الخطة'), list([
   {lead:thumb('spark'),t:L('25-day forecast ready','توقع 25 يومًا جاهز'),s:L('Weekend +18% · Ramadan prep in 3 months','العطلة +18% · تجهيز رمضان بعد 3 أشهر'),go:'bh-forecast'},
   {lead:thumb('alert'),t:L('You owe MENAFoods','مستحق لـ مينا فودز'),s:L('1 overdue · hold on 18 Nov','1 متأخرة · الإيقاف 18 نوفمبر'),end:money(2140),go:'b-finance'}
 ]))}
 ${sec(L('Modules','الوحدات'), list([
   {lead:thumb('file'),t:L('Purchases','المشتريات'),go:'b-orders'},
   {lead:thumb('cash'),t:L('Cash book','دفتر النقدية'),go:'cb-today'},
   {lead:thumb('note'),t:L('Expenses','المصروفات'),go:'bh-expenses'},
   {lead:thumb('chart'),t:L('Reports','التقارير'),go:'bh-forecast'},
   {lead:thumb('users'),t:L('Team','الفريق'),go:'b-branches'}
 ]))}`});
R({id:'bh-forecast',role:'customer',nav:'more',title:['Forecast','التوقع'],kind:'detail',back:'bh-home',
 render:()=>`${card(`<div class="muted small">${L('25-day forecast','توقع 25 يومًا')} ${sag()}</div><p>${L('Weekend +18%. Ramadan prep in 3 months. Built from your MENAFoods orders and sales you add.','العطلة +18%. تجهيز رمضان بعد 3 أشهر. مبني على طلباتك من مينا فودز والمبيعات التي تضيفها.')}</p>`)}`});
R({id:'bh-expenses',role:'customer',nav:'more',title:['Expenses','المصروفات'],kind:'list',back:'bh-home',
 empty:['No expenses yet','لا مصروفات بعد','Add rent, wages, gas and more.','أضف الإيجار والرواتب والغاز وغيرها.'],
 fab:['plus','Add expense','أضف مصروفًا','bh-expense'],
 render:()=>`${sag()}
 ${sec(L('November','نوفمبر'), list([
   {t:L('Rent','الإيجار'),end:money(9000)},
   {t:L('Wages','الرواتب'),end:money(14500)},
   {t:L('Utilities','الخدمات'),end:money(1820)},
   {t:L('Gas','الغاز'),end:money(1150)}
 ]))}
 ${btn(L('Add expense','أضف مصروفًا'),'block','data-go="bh-expense"')}`});
R({id:'bh-expense',role:'customer',nav:'more',title:['Add expense','إضافة مصروف'],kind:'form',back:'bh-expenses',
 render:()=>`${sag()}
 ${field(L('Amount','المبلغ'), '1,150.00', {ltr:true, im:'decimal', lead:''})}
 ${field(L('Category','الفئة'), L('Gas','الغاز'))}
 ${btn(L('Save','احفظ'),'block','data-act="save"')}
 <p class="tiny muted">${L('Over 1,000 — sent to the owner for approval (suggested default).','فوق 1,000 — يُرسل للمالك للموافقة (قيمة مقترحة).')}</p>`});

/* ===== Cash book (cashier) ===== */
R({id:'cb-today',role:'cashier',nav:'today',title:['Today','اليوم'],kind:'dash',
 empty:['Open the day to start','افتح اليوم للبدء','Count the opening cash in the drawer.','عدّ النقد الافتتاحي في الدرج.','Open the day','افتح اليوم'],
 render:()=>`${hello(L('Cash in drawer','النقد في الدرج'), `${L('Sat 14 Nov · Al Nakheel Shawarma','السبت 14 نوفمبر · شاورما النخيل')} · ${sag()}`)}
 ${card(`<div class="v" style="font-size:28px;font-weight:800">${money(897.5)}</div>`)}
 <div class="kpis">
  ${kpi(L('Sales','المبيعات'), money(5879.5), sag())}
  ${kpi(L('Expenses','المصروفات'), money(182), sag())}
  ${kpi(L('Food cost (7 d)','تكلفة الطعام (7 أيام)'), '30.6%', sag())}
 </div>
 ${sec(L('Actions','إجراءات'), list([
   {lead:thumb('plus'),t:L('Sale','بيع'),go:'cb-sale'},
   {lead:thumb('note'),t:L('Expense','مصروف'),go:'cb-expense'},
   {lead:thumb('repeat'),t:L('Handover','تسليم الوردية'),go:'cb-handover'},
   {lead:thumb('lock'),t:L('Close day','إغلاق اليوم'),go:'cb-close'}
 ]))}
 ${sec(L('Latest','الأحدث'), list([
   {lead:thumb('plus'),t:L('Sale · mada','بيع · مدى'),s:ltr('21:14'),end:money(64)},
   {lead:thumb('note'),t:L('Bread delivery','توصيل الخبز'),s:ltr('18:02'),end:money(-48)}
 ]))}`});
R({id:'cb-sale',role:'cashier',nav:'sale',title:['Quick sale','بيع سريع'],kind:'form',back:'cb-today',
 render:()=>`${sag()}
 ${field(L('Amount','المبلغ'), '64.00', {ltr:true, im:'decimal'})}
 ${seg([[L('Cash','نقدًا')],[L('mada','مدى')],[L('Delivery app','تطبيق توصيل')],[L('Tab','آجل')]], 1)}
 ${btn(L('Add sale','أضف البيع'),'block','data-act="save"')}
 <p class="tiny muted">${L('Cash in drawer becomes 961.50 after this sample sale.','يصبح النقد في الدرج 961.50 بعد هذا البيع التجريبي.')}</p>`});
R({id:'cb-expense',role:'cashier',nav:'expense',title:['Expense','مصروف'],kind:'form',back:'cb-today',
 render:()=>`${sag()}
 ${field(L('Amount','المبلغ'), '48.00', {ltr:true, im:'decimal'})}
 ${field(L('Category','الفئة'), L('Bread delivery','توصيل الخبز'))}
 ${btn(L('Save','احفظ'),'block','data-act="save"')}`});
R({id:'cb-handover',role:'cashier',nav:'today',title:['Shift handover','تسليم الوردية'],kind:'form',back:'cb-today',
 render:()=>`${banner('wait','users', L('Count the drawer, then both cashiers enter their PIN (sample).','عدّ الدرج، ثم يدخل أمينا الصندوق رمزيهما (عينة).')+' '+sag())}
 ${field(L('Counted cash','النقد المعدود'), '897.50', {ltr:true, im:'decimal'})}
 ${field(L('Outgoing PIN','رمز المغادر'), '', {ltr:true, im:'numeric', ph:'••••'})}
 ${field(L('Incoming PIN','رمز المستلم'), '', {ltr:true, im:'numeric', ph:'••••'})}
 ${btn(L('Hand over','سلّم'),'block','data-act="confirm"')}`});
R({id:'cb-close',role:'cashier',nav:'today',title:['Close the day','إغلاق اليوم'],kind:'form',back:'cb-today',
 render:()=>`${sag()}
 ${kv([[L('Sales','المبيعات'), money(5879.5)],[L('Expenses','المصروفات'), money(182)],[L('Drawer','الدرج'), money(897.5)]])}
 ${field(L('Variance reason','سبب الفرق'), '')}
 ${btn(L('Close day','أغلق اليوم'),'block','data-act="confirm"')}`});

/* ===== Customer care ===== */
R({id:'cc-home',role:'customer',nav:'more',title:['Help & support','المساعدة والدعم'],kind:'list',back:'b-profile',
 render:()=>`${hello(L('Help & support','المساعدة والدعم'), sag())}
 ${field(L('Search help','ابحث في المساعدة'), '', {ph:L('e.g. damaged item, VAT invoice','مثال: صنف تالف، فاتورة ضريبية')})}
 ${sec(L('Topics','المواضيع'), list([
   {lead:thumb('box'),t:L('Damaged or short delivery','تسليم تالف أو ناقص'),go:'cc-article'},
   {lead:thumb('file'),t:L('VAT invoice','الفاتورة الضريبية'),go:'cc-article'},
   {lead:thumb('shield'),t:L('Credit hold','إيقاف الائتمان'),go:'cc-article'}
 ]))}
 ${sec(L('Your requests','طلباتك'), list([
   {lead:thumb('chat'),t:L('Ticket from order #58213','تذكرة من الطلب ‎#58213'),s:L('Open · sample','مفتوحة · عينة'),go:'cc-ticket'}
 ]))}
 ${btn(L('Start a chat','ابدأ محادثة'),'block','data-act="send"')}`});
R({id:'cc-article',role:'customer',nav:'more',title:['Help article','مقالة مساعدة'],kind:'detail',back:'cc-home',
 render:()=>`${card(`<h2 style="margin:0 0 8px">${L('Damaged or short delivery','تسليم تالف أو ناقص')}</h2><p>${L('Report it from the order within 24 hours. Attach a photo of the goods. A credit or replacement is issued after review (sample process).','أبلغ من الطلب خلال 24 ساعة. أرفق صورة للبضاعة. يُصدر رصيد أو استبدال بعد المراجعة (إجراء تجريبي).')}</p>${sag()}`)}
 ${btn(L('Report a problem','أبلغ عن مشكلة'),'block','data-go="cc-ticket"')}`});
R({id:'cc-ticket',role:'customer',nav:'more',title:['Request','الطلب'],kind:'detail',back:'cc-home',
 render:()=>`${card(`<div class="muted small">${L('Order #58213','الطلب ‎#58213')} · ${sag()}</div><h2 style="margin:4px 0">${L('Short delivery','تسليم ناقص')}</h2>${chip('wait', L('Open','مفتوحة'))}`)}
 ${tl([
   {t:L('You reported a short line','أبلغت عن صنف ناقص'),s:dt(0,{time:true,noHijri:true}),icon:'chat'},
   {t:L('Customer care is reviewing','خدمة العملاء تراجع'),s:L('Usually under 4 hours','عادة أقل من 4 ساعات'),tone:'prog',icon:'clock'}
 ])}`});

/* ===== Manager (credit committee) ===== */
R({id:'mgr-inbox',role:'manager',nav:'inbox',title:['Approvals','الاعتمادات'],kind:'list',
 empty:['No approvals waiting','لا اعتمادات بالانتظار','New credit cases above the accountant limit will land here.','حالات الائتمان فوق حد المحاسب ستظهر هنا.'],
 render:()=>`${hello(L('Credit committee','لجنة الائتمان'), sag())}
 ${list([
   {lead:av('ن'),t:L('Al-Nada Grocery · raise limit','تموينات الندى · رفع الحد'),s:L('Above the accountant limit of 10,000 · current facility 40,000 (sample)','فوق حد المحاسب 10,000 · التسهيل الحالي 40,000 (عينة)'),go:'mgr-case'},
   {lead:av('و'),t:L('Al Wadi Restaurant · credit review','مطعم الوادي · مراجعة ائتمان'),s:L('Salesperson then accountant already signed (sample)','المندوب ثم المحاسب وقّعا (عينة)'),go:'mgr-case'}
 ])}`});
R({id:'mgr-case',role:'manager',nav:'inbox',title:['Credit case','حالة ائتمان'],kind:'detail',back:'mgr-inbox',
 render:()=>`${card(`<div class="muted small">${L('Al-Nada Grocery','تموينات الندى')} · ${sag()}</div><h2 style="margin:4px 0">${money(15000)}</h2><p class="muted">${L('Request to raise the limit. Accountant can approve up to 10,000. This one needs the manager.','طلب رفع الحد. المحاسب يعتمد حتى 10,000. هذا يحتاج المدير.')}</p>`)}
 ${approvalTrack(2,true)}
 <div class="grid2">${btn(L('Approve','اعتماد'),'','data-act="approve"')}${btn(L('Return for info','أعد لطلب معلومات'),'sec','data-act="return"')}</div>`});
R({id:'mgr-portfolio',role:'manager',nav:'portfolio',title:['Portfolio','المحفظة'],kind:'dash',back:'mgr-inbox',
 render:()=>`${sag()}
 <div class="kpis">
  ${kpi(L('Facility (this account)','التسهيل (هذا الحساب)'), money(40000), sag())}
  ${kpi(L('Available','المتاح'), money(2600), sag())}
  ${kpi(L('Due this week','مستحق هذا الأسبوع'), money(6200), sag(), 'wait')}
 </div>
 ${sec(L('Watch','للمتابعة'), list([
   {t:L('INV-S-20418 overdue 6 days','INV-S-20418 متأخرة 6 أيام'),end:money(6200),go:'b-finance'}
 ]))}`});
R({id:'mgr-reports',role:'manager',nav:'reports',title:['Reports','التقارير'],kind:'list',back:'mgr-inbox',
 render:()=>`${sag()}
 ${list([
   {lead:thumb('chart'),t:L('Credit ageing','أعمار الائتمان'),s:L('Sample snapshot','لقطة تجريبية')},
   {lead:thumb('file'),t:L('Approvals this month','الاعتمادات هذا الشهر'),s:L('Sample snapshot','لقطة تجريبية')}
 ])}`});

/* Link the new modules from Today and Account, without rewriting those screens. */
(function(){
  const add = (id, html)=>{ const s=SCREENS.find(x=>x.id===id); if(!s) return; const prev=s.render; s.render=function(v){ return prev.call(this,v)+html(); }; };
  add('b-hub', ()=>sec(L('Business tools','أدوات العمل'), list([
    {lead:thumb('star'),t:L('Rewards & Earn','المكافآت والربح'),s:L('1,240 points · Normal','1,240 نقطة · عادي'),go:'re-home',end:sag()},
    {lead:thumb('chart'),t:L('Business Hub','مركز الأعمال'),s:L('Sales, expenses, cash book','المبيعات والمصروفات ودفتر الصندوق'),go:'bh-home'},
    {lead:thumb('cash'),t:L('Cash book','دفتر النقدية'),go:'cb-today'},
    {lead:thumb('chat'),t:L('Help & support','المساعدة والدعم'),go:'cc-home'}
  ])));
  add('b-profile', ()=>sec(L('Business tools','أدوات العمل'), list([
    {lead:thumb('star'),t:L('Rewards & Earn','المكافآت والربح'),go:'re-home'},
    {lead:thumb('chart'),t:L('Business Hub','مركز الأعمال'),go:'bh-home'},
    {lead:thumb('cash'),t:L('Cashier · cash book','أمين الصندوق · دفتر النقدية'),go:'cb-today'},
    {lead:thumb('chat'),t:L('Help & support','المساعدة والدعم'),go:'cc-home'}
  ])));
})();
