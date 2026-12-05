(function(){
var A=[["Trouve","Cherche par catégorie ou par ville. Regarde bien les photos et la description."],["Discute","Touche « Discuter avec le vendeur » ou « Faire une offre ». Pose tes questions avant de te déplacer."],["Rencontre et vérifie","Retrouve-toi dans un lieu public. Vérifie l'article en main, puis paie seulement si tout est conforme."]];
var V=[["Publie gratuitement","Prends 1 à 5 photos nettes, mets un titre clair et un prix juste. Ton annonce est vérifiée avant d'être publiée."],["Réponds vite","Les acheteurs écrivent dans le chat ou sur WhatsApp. Une réponse rapide fait vendre plus vite."],["Vends et retire","Une fois vendu, retire ton annonce depuis « Mes annonces » pour ne plus être dérangé."]];
var S=[["Pas d'argent avant de voir","Ne paie jamais à l'avance, même un acompte, pour un article que tu n'as pas vu."],["Lieu public","Choisis un endroit fréquenté, de jour si possible, et viens accompagné(e) pour un gros achat."],["Prix trop beau ?","Un prix très bas ou un vendeur pressé, c'est un signal d'alerte. Méfie-toi."],["Codes et mots de passe","Ne donne jamais un code reçu par SMS, un code Mobile Money ou ton mot de passe. Personne de mìabéshop ne te les demandera."],["Un problème ?","Touche « Signaler » sur l'annonce ou écris au support depuis ton profil. On agit vite."]];
var st=document.createElement("style");
st.textContent=".mhh{display:block;width:100%;margin:12px 0;padding:14px;border:1.5px solid #262262;border-radius:16px;background:#fff;color:#262262;font:700 14px Poppins,sans-serif}.mho{position:fixed;inset:0;z-index:80;background:#f6f5ff;overflow-y:auto;animation:fi .25s}.mho>div{max-width:520px;margin:0 auto;padding:0 16px 40px}.mht{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:14px 0;background:#f6f5ff}.mht button{width:40px;height:40px;border:0;border-radius:50%;background:#fff;box-shadow:0 2px 8px #2622621a;font-size:18px;color:#262262}.mht b{font:800 18px Poppins,sans-serif;color:#262262}.mhg{display:flex;background:#fff;border-radius:99px;padding:4px;margin:6px 0 14px;box-shadow:0 2px 10px #2622621a}.mhg button{flex:1;border:0;background:none;border-radius:99px;padding:11px;font:700 14px Poppins,sans-serif;color:#55546b}.mhg button.on{background:#262262;color:#fff}.mhs{display:flex;gap:12px;background:#fff;border-radius:18px;padding:14px;margin-bottom:10px;box-shadow:0 2px 10px #2622620d}.mhs i{flex:none;width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#f16623,#ff9a62);color:#fff;display:grid;place-items:center;font:800 15px Poppins,sans-serif;font-style:normal}.mhs b{display:block;color:#262262;font-size:15px}.mhs p{margin:3px 0 0;font-size:13.5px;line-height:1.5;color:#55546b}.mhh2{margin:22px 0 10px;font:800 17px Poppins,sans-serif;color:#262262}.mhk{background:#eefaf2;border:1px solid #bfe8cf}.mhk i{background:#1e8449}.mhc{width:100%;margin-top:14px;border:0;border-radius:16px;padding:15px;background:linear-gradient(135deg,#f16623,#ff9a62);color:#fff;font:700 15px Poppins,sans-serif}";
document.head.appendChild(st);
function steps(l,c){return l.map(function(x,i){return '<div class="mhs'+(c?" "+c:"")+'"><i>'+(c?"✓":i+1)+'</i><div><b>'+x[0]+'</b><p>'+x[1]+'</p></div></div>'}).join("")}
function open(){
var o=document.createElement("div");o.className="mho";
o.innerHTML='<div><div class="mht"><button aria-label="Fermer">←</button><b>Comment ça marche</b></div><div class="mhg"><button class="on" data-m="a">Acheter</button><button data-m="v">Vendre</button></div><div id="ay">'+steps(A)+'</div><div class="mhh2">Ta sécurité d\'abord</div>'+steps(S,"mhk")+'<button class="mhc">Vendre un article</button></div>';
document.body.appendChild(o);o.scrollTop=0;
function close(){o.remove()}
o.querySelector(".mht button").onclick=close;
o.querySelectorAll("[data-m]").forEach(function(b){b.onclick=function(){o.querySelectorAll("[data-m]").forEach(function(x){x.className=""});b.className="on";o.querySelector("#ay").innerHTML=steps(b.getAttribute("data-m")==="a"?A:V)}});
o.querySelector(".mhc").onclick=function(){close();var s=document.querySelector('.tabs .plus');if(s)s.click()}}
function mount(){
if(document.getElementById("ahb"))return;
var t=document.querySelector(".trust");if(!t)return;
var b=document.createElement("button");b.id="ahb";b.className="mhh";b.textContent="Comment ça marche ? Acheter et vendre en sécurité";b.onclick=open;
t.insertAdjacentElement("afterend",b)}
mount();setTimeout(mount,800);
window.DTAide=open;
})();
