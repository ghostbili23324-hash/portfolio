(function(){
var s=document.createElement("style");
s.textContent=".logo.mbl{display:flex;flex-direction:column;align-items:center;gap:1px;line-height:1;font-size:15px!important;letter-spacing:-.3px;font-weight:800;text-transform:none!important}.logo.mbl b{text-transform:none!important}.logo.mbl::first-letter,.logo.mbl b::first-letter{text-transform:none!important;font-size:inherit!important}.logo.mbl img{width:48px;height:58px;display:block}.logo.mbl b{font-weight:800}.logo.mbl b span{color:#f16623}";
document.head.appendChild(s);
var l=document.querySelector("header .logo");if(!l||l.classList.contains("mbl"))return;
function go(){l.classList.add("mbl");l.innerHTML='<img src="logo.svg" alt="" width="48" height="58"><b>mìabé<span>shop</span></b>'}
go();
new MutationObserver(function(){if(!l.querySelector("img")){go()}}).observe(l,{childList:true});
})();
