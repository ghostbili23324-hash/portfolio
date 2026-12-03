(function(){
 var M={"Livres & cours":"livres","Sport":"sport","Anime & goodies":"anime","Mode":"mode","Chaussures":"mode","Téléphones":"tel","Électronique":"tel","Maison":"maison","Jeux vidéo":"jeux"};
var s=document.createElement("style");
s.textContent=".bnr{position:relative;height:150px;margin:0 0 14px;border-radius:22px;overflow:hidden;background:#eceaf6 center/cover no-repeat;box-shadow:0 8px 20px #2622621f}.bnr:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,#0000 35%,#000a)}.bnr b{position:absolute;left:16px;bottom:12px;z-index:1;color:#fff;font:700 18px Poppins,sans-serif;text-shadow:0 2px 8px #0008}";
document.head.appendChild(s);
var t=document.getElementById("cpt");if(!t)return;
var cp=t.closest(".cp")||t.parentNode,tm=0;
function upd(){var n=t.textContent.trim(),k=M[n],g=document.getElementById("cpg"),o=cp.querySelector(".bnr");
if(!k||!g){if(o)o.remove();return}
if(o&&o.getAttribute("data-k")===k){o.querySelector("b").textContent=n;return}
if(o)o.remove();
var u="bn-"+k+".jpg",im=new Image();
im.onload=function(){if(M[t.textContent.trim()]!==k||cp.querySelector(".bnr"))return;
var d=document.createElement("div");d.className="bnr";d.setAttribute("data-k",k);d.style.backgroundImage="url("+u+")";d.innerHTML="<b></b>";d.querySelector("b").textContent=t.textContent.trim();
g.parentNode.insertBefore(d,g)};
im.src=u}
new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(upd,30)}).observe(t,{childList:true,characterData:true,subtree:true});
upd();
})();
