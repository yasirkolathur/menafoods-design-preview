/* MENAFoods preview · buyer VAT display (owner decision 29 Nov 2026). Sample data only.
   Buyers choose to see catalogue prices excluding (default) or including 15% VAT: in onboarding, in Settings and from the catalogue header.
   Only browsing screens change; cart summary, checkout, orders and invoices always show the VAT breakdown. Shared by the working buyer apps and the seller module's buyer view. */
(function(){
 if(window.__mfVat) return; window.__mfVat=1;
 var KEY='mf-vat-view', RATE=0.15, DONE=new WeakSet();
 var get=function(){ try{ return localStorage.getItem(KEY)==='incl'?'incl':'excl'; }catch(e){ return 'excl'; } };
 var set=function(v){ try{ localStorage.setItem(KEY,v==='incl'?'incl':'excl'); }catch(e){} };
 var AR=function(){ return (document.documentElement.lang||'').indexOf('ar')===0; };
 var T=function(en,ar){ return AR()?ar:en; };
 var screen=function(){ if(window.MK&&MK.C&&document.getElementById('mk')) return 'mk:'+MK.C.id; return 'mf:'+(window.__screen||((location.hash.match(/#\/([^?]+)/)||[])[1]||'')); };
 /* browsing screens where prices follow the buyer's choice */
 var BROWSE={'mf:b.home':1,'mf:b.catalog':1,'mf:b.search':1,'mf:b.product':1,'mf:b.lists':1,'mf:b.reorder':1,'mf:b.cart':1,'mk:b.shop':1,'mk:b.store':1,'mk:b.product':1,'mk:b.cart':1};
 var HEAD={'mf:b.catalog':1,'mf:b.search':1,'mf:b.home':1,'mk:b.shop':1,'mk:b.store':1};
 var PREFS={'mf:set.prefs':1}, ONB={'mf:ob.review':1,'mf:ob.business':1};
 var EXCL=/excl\. VAT|excluding VAT|قبل الضريبة|غير شامل الضريبة/;
 var INCL=/incl\. VAT|including VAT|شامل الضريبة/;
 var css='.mfvat{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 16px}.mfvat>span{font-size:14px;font-weight:600}.mfvat .g{display:inline-flex;border:1px solid currentColor;border-radius:999px;overflow:hidden}.mfvat button{all:unset;cursor:pointer;min-height:44px;min-width:44px;padding:0 14px;display:inline-flex;align-items:center;justify-content:center;font-size:14px;font-weight:600}.mfvat button[aria-pressed=true]{background:CanvasText;color:Canvas}.mfvat button:focus-visible{outline:3px solid var(--focus,#1D4ED8);outline-offset:-3px}.mfvat small{display:block;width:100%;font-size:13px;opacity:.85}.mfvat-card{margin:8px 16px;padding:12px;border:1px solid rgba(127,127,127,.35);border-radius:12px}';
 var addCss=function(){ if(document.getElementById('mfvat-css')) return; var s=document.createElement('style'); s.id='mfvat-css'; s.textContent=css; document.head.appendChild(s); };
 var ctl=function(note){ var v=get(); return '<div class="mfvat" role="group" aria-label="'+T('Show prices','عرض الأسعار')+'"><span aria-hidden="true">'+T('Prices','الأسعار')+'</span><span class="g"><button type="button" data-mfvat="excl" aria-pressed="'+(v==='excl')+'"><b>'+T('excl. VAT','غير شامل الضريبة')+'</b></button><button type="button" data-mfvat="incl" aria-pressed="'+(v==='incl')+'"><b>'+T('incl. VAT','شامل الضريبة')+'</b></button></span>'+(note?'<small>'+note+'</small>':'')+'</div>'; };
 var parseNum=function(s){ return Number(String(s).replace(/[^\d.]/g,'')); };
 var fmt=function(v,d){ return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}); };
 var moneyText=function(m){ var num=m.querySelector('.num'); if(num) return num; var w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT), n, last=null; while(n=w.nextNode()){ if(n.parentElement.closest('.vh')) continue; if(/\d/.test(n.textContent)) last=n; } return last; };
 var near=function(m){ return m.closest('.dt,.tot,.row,li,p,.pc-b,.pr,.ct,td,.card')||m.parentElement; };
 var apply=function(){
  var sc=screen(); var root=document.getElementById('main')||document.querySelector('main'); if(!root) return;
  addCss();
  if(HEAD[sc]&&!root.querySelector('.mfvat')){ root.insertAdjacentHTML('afterbegin',ctl(T('Checkout always shows the VAT breakdown.','تعرض صفحة الدفع تفاصيل الضريبة دائمًا.'))); }
  if(PREFS[sc]&&!root.querySelector('.mfvat')){ root.insertAdjacentHTML('afterbegin','<section class="sec"><div class="sec-h"><h2>'+T('Price display','عرض الأسعار')+'</h2></div><div class="mfvat-card">'+ctl(T('Applies to the catalogue, product pages and cart lines. Checkout and invoices always show the VAT breakdown.','يسري على الكتالوج وصفحات المنتجات وبنود السلة. تعرض صفحة الدفع والفواتير تفاصيل الضريبة دائمًا.'))+'</div></section>'); }
  if(ONB[sc]&&!root.querySelector('.mfvat')){ var tgt=root.querySelector('section:last-of-type')||root; tgt.insertAdjacentHTML('afterend','<section class="sec"><div class="sec-h"><h2>'+T('How should we show prices?','كيف نعرض لك الأسعار؟')+'</h2></div><div class="mfvat-card">'+ctl(T('You can change this any time in Settings or from the catalogue.','يمكنك تغييره في أي وقت من الإعدادات أو من الكتالوج.'))+'</div></section>'); }
  if(!BROWSE[sc]) return;
  if(/b\.cart$/.test(sc)&&get()==='incl'&&!root.querySelector('.mfvat-n')){ var dl=root.querySelector('dl.kv'); var sec=dl&&dl.closest('section'); if(sec) sec.insertAdjacentHTML('beforebegin','<p class="why mfvat-n" style="margin:8px 16px">'+T('Item prices above include 15% VAT. The summary shows the subtotal before VAT and the VAT separately.','أسعار الأصناف أعلاه شاملة ضريبة 15%. يعرض الملخص المجموع قبل الضريبة والضريبة بشكل منفصل.')+'</p>'); }
  var incl=get()==='incl', prod=/b\.product$/.test(sc), SKIP=(prod?'':'dl,.kv,')+'.mfvat,.health,[data-novat]';
  root.querySelectorAll('.money').forEach(function(m){
   if(m.closest(SKIP)||m.dataset.vatv) return;
   var c=near(m); var tx=c?c.textContent:''; if(INCL.test(tx)&&!EXCL.test(tx)) return;
   m.dataset.vatv='1'; if(!incl) return;
   var n=moneyText(m); if(!n) return; var raw=n.textContent; var d=(raw.split('.')[1]||'').replace(/\D/g,'').length; var v=parseNum(raw); if(!isFinite(v)) return;
   n.textContent=raw.replace(/[\d,]+(\.\d+)?/,fmt(Math.round(v*(1+RATE)*100)/100,d)); m.dataset.vatv='2';
  });
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT), n, L=[]; while(n=w.nextNode()){ if(DONE.has(n)||n.parentElement.closest(SKIP+',script,style')) continue; L.push(n); }
  L.forEach(function(n){ DONE.add(n); var v=n.textContent, o=v;
   /* fixed phrases about the whole list */
   if(incl) v=v.replace('prices exclude VAT','prices include 15% VAT').replace('15% VAT added at checkout','includes 15% VAT').replace('تضاف ضريبة 15% عند إتمام الطلب','شامل ضريبة 15%').replace(/الأسعار (قبل|غير شامل) الضريبة/,'الأسعار شامل الضريبة');
   else v=v.replace(/الأسعار قبل الضريبة/,'الأسعار غير شامل الضريبة');
   if(EXCL.test(v)){ var c=n.parentElement.closest('li,.row,.pc,.pt,.card,.prow,article')||n.parentElement.parentElement; var conv=c&&c.querySelector('.money[data-vatv="2"]');
    if(incl&&conv){ v=v.replace(/excl\. VAT/g,'incl. VAT').replace(/excluding VAT/g,'including VAT').replace(/غير شامل الضريبة|قبل الضريبة/g,'شامل الضريبة');
}
    else if(!incl) v=v.replace(/قبل الضريبة/g,'غير شامل الضريبة'); }
   /* per-unit prices written as text, e.g. "4.63 / kg" */
   if(incl) v=v.replace(/(\d[\d,]*\.\d{2})(\s*\/\s*)(?=\S)/g,function(_,x,sl){ return fmt(Math.round(parseNum(x)*(1+RATE)*100)/100,2)+sl; });
   if(v!==o) n.textContent=v; });
 };
 var q=false; var sched=function(){ if(q) return; q=true; requestAnimationFrame(function(){ q=false; try{ apply(); }catch(e){} }); };
 document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-mfvat]'); if(!b) return; e.preventDefault(); e.stopPropagation(); set(b.getAttribute('data-mfvat'));
  if(window.MK&&MK.rr&&document.getElementById('mk')) MK.rr(); else if(window.MF&&MF.render) MF.render(false); else location.reload();
  setTimeout(function(){ var nb=document.querySelector('[data-mfvat="'+get()+'"]'); nb&&nb.focus(); var t=document.querySelector('#mk-toast,.toast'); },60); },true);
 new MutationObserver(sched).observe(document.documentElement,{childList:true,subtree:true});
 window.addEventListener('hashchange',sched); document.addEventListener('DOMContentLoaded',sched); sched();
 window.MFVAT={get:get,set:set,apply:apply};
})();
