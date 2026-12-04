(function(){
function $(i){return document.getElementById(i)}
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ")}
var st=document.createElement("style");
st.textContent=".of{flex:none;border:1.5px solid #262262;background:#fff;color:#262262;border-radius:14px;padding:12px 14px;font:700 14px Poppins,sans-serif}.ofb{position:fixed;inset:0;z-index:70;background:#0007;display:flex;align-items:flex-end}.ofc{width:100%;background:#fff;border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));box-sizing:border-box}.ofc h3{margin:0 0 4px;font-size:18px;color:#262262}.ofc p{margin:0 0 12px;font-size:13px;color:#55546b}.ofc input{width:100%;box-sizing:border-box;padding:13px;border:1.5px solid #d9d6ee;border-radius:14px;font:700 20px Poppins,sans-serif;color:#262262}.ofr{display:flex;gap:8px;margin:10px 0}.ofr button{flex:1;border:1.5px solid #d9d6ee;background:#f6f5ff;border-radius:12px;padding:9px 0;font:600 13px Poppins,sans-serif;color:#262262}.ofg{width:100%;border:0;border-radius:14px;padding:14px;background:linear-gradient(135deg,#f16623,#ff9a62);color:#fff;font:700 15px Poppins,sans-serif}.ofx{width:100%;margin-top:8px;border:0;background:none;color:#55546b;font:600 14px Poppins,sans-serif;padding:8px}";
document.head.appendChild(st);
function ask(prix,titre,go){
var o=document.createElement("div");o.className="ofb";
o.innerHTML='<div class="ofc"><h3>Faire une offre</h3><p>Prix demandé : '+fmt(prix)+' FCFA. Propose un prix juste, le vendeur répondra dans le chat.</p><input id="of_i" inputmode="numeric" maxlength="9"><div class="ofr"><button data-p="95">-5%</button><button data-p="90">-10%</button><button data-p="80">-20%</button></div><button class="ofg">Envoyer mon offre</button><button class="ofx">Annuler</button></div>';
  document.body.appendChild(o);
var i=o.querySelector("#of_i");i.value=Math.round(prix*.9);
o.querySelectorAll("[data-p]").forEach(function(b){b.onclick=function(){i.value=Math.round(prix*(+b.getAttribute("data-p"))/100)}});
o.querySelector(".ofx").onclick=function(){o.remove()};
o.onclick=function(e){if(e.target===o)o.remove()};
o.querySelector(".ofg").onclick=function(){var v=+i.value.replace(/\D/g,"");if(!v||v<1){i.focus();return}o.remove();go(v)}}
function fill(txt,n){var i=$("ct_i");if(i){i.value=txt;i.focus();return}if(n<30)setTimeout(function(){fill(txt,n+1)},150)}
function scan(){
var p=$("panel"),dm=p&&p.querySelector(".dm"),buy=p&&p.querySelector(".buy");
if(!dm||!buy||buy.querySelector(".of"))return;
var h=p.querySelector(".info h3"),pr=p.querySelector(".info .p");if(!h||!pr)return;
var prix=+pr.textContent.replace(/\D/g,"");if(!prix)return;
var b=document.createElement("button");b.className="of";b.textContent="Faire une offre";
b.onclick=function(){ask(prix,h.textContent,function(v){
dm.click();fill("Bonjour, je te propose "+fmt(v)+" FCFA pour « "+h.textContent+" ». Ça te convient ?",0)})};
var w=buy.querySelector(".wa");buy.insertBefore(b,w||null)}
var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(scan,60)}).observe(document.body,{childList:true,subtree:true});
})();
