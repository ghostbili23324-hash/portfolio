(function(){
var I={"💬":'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
"🛟":'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M5.6 5.6l3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9"/></svg>'};
var s=document.createElement("style");
s.textContent=".my .gx{font:700 12px Poppins,sans-serif!important;padding:7px 12px!important;line-height:1.2!important;margin-left:6px!important}.my .gx svg{width:14px!important;height:14px!important;vertical-align:-2px}.mg.pr{display:flex!important;align-items:center;gap:10px}.mg.pr svg{flex:none;color:#f16623}";
document.head.appendChild(s);
var tm=0;
function run(){
document.querySelectorAll(".mg:not(.pr)").forEach(function(b){var t=b.textContent.trim(),e=t.slice(0,2);
if(I[e]){b.classList.add("pr");b.innerHTML=I[e]+"<span>"+t.slice(2).trim()+"</span>"}});
document.querySelectorAll(".my").forEach(function(r){var g=r.querySelector(".gx");if(!g)return;
var w=/en attente|refus/i.test(r.textContent.replace(g.textContent,""));g.style.display=w?"none":""})}
new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(run,60)}).observe(document.body,{childList:true,subtree:true});
setTimeout(run,500);
})();
