(function(){
var BAD=/(^tel:)|wa\.me|whatsapp\.com|google\.com\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|instagram\.com|facebook\.com|fb\.com/i;
function fix(root){
  var as=(root||document).querySelectorAll('a[href]');
  for(var i=0;i<as.length;i++){
    var a=as[i],h=a.getAttribute('href')||'';
    if(BAD.test(h)){
      a.setAttribute('data-off',h);
      a.removeAttribute('href');
      a.removeAttribute('target');
      a.setAttribute('aria-disabled','true');
      a.style.cursor='default';
      a.style.opacity='.55';
    }
  }
}
function bar(){
  if(document.getElementById('demo-strip'))return;
  var s=document.createElement('div');
  s.id='demo-strip';
  s.setAttribute('dir','rtl');
  s.style.cssText='position:relative;z-index:50;background:#b3261e;color:#fff;text-align:center;font:600 13px/1.5 system-ui,Arial,sans-serif;padding:6px 10px';
  s.textContent='نسخة تجريبية (مثال فقط) \u2014 مش الموقع الرسمي لكافيه غرام وأزرار التواصل متوقفة';
  var r=document.getElementById('root');
  document.body.insertBefore(s,r||document.body.firstChild);
  var p=document.createElement('div');
  p.id='demo-pill';
  p.setAttribute('dir','rtl');
  p.style.cssText='position:fixed;left:10px;bottom:10px;z-index:2147483000;background:#b3261e;color:#fff;font:700 12px/1 system-ui,Arial,sans-serif;padding:8px 12px;border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,.3);pointer-events:none';
  p.textContent='نسخة تجريبية';
  document.body.appendChild(p);
}
function run(){bar();fix();}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a');
  if(a&&(a.hasAttribute('data-off')||BAD.test(a.getAttribute('href')||''))){e.preventDefault();e.stopPropagation();}
},true);
var wo=window.open;window.open=function(u){if(u&&BAD.test(String(u)))return null;return wo.apply(window,arguments);};
new MutationObserver(function(){run();}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);
})();
