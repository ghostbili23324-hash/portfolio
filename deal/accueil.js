(function(){
var K="mb_acc";
try{if(localStorage.getItem(K)||/[?&]a=/.test(location.search))return}catch(e){}
var d=document.createElement("div");
d.setAttribute("style","position:fixed;inset:0;z-index:99999;background:linear-gradient(#f4f0ff,#fff);display:flex;align-items:center;justify-content:center;transition:opacity .4s");
d.innerHTML='<div style="position:relative;height:100%;max-width:100%;aspect-ratio:841/1870;background:url(accueil.jpg) center/100% 100% no-repeat;cursor:pointer"><button aria-label="Commencer" style="position:absolute;left:24%;top:82.4%;width:52%;height:6.4%;border:0;border-radius:99px;background:transparent;cursor:pointer"></button></div>';
document.body.appendChild(d);
function go(){try{localStorage.setItem(K,"1")}catch(e){}d.style.opacity=0;setTimeout(function(){d.remove()},420)}
d.onclick=go;
})();
