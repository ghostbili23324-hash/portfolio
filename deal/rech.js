(function(){
var Q=window.MBQ;if(!Q)return;
var R=[["Mode","Mode"],["Mode","Beauté"],["Maison","Maison"],["Maison","Bricolage"],["High-tech","Téléphones"],["High-tech","Électronique"],["High-tech","Jeux vidéo"],["Loisirs","Sport"],["Loisirs","Musique"],["Loisirs","Livres & cours"],["Loisirs","Anime & goodies"],["Bébé & enfants","Bébé & enfants"],["Auto & moto","Auto & moto"],["Alimentation","Alimentation"],["Animaux","Animaux"]];
function nz(s){return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}
function gr(q){var o=[];R.forEach(function(r){if(o.indexOf(r[0])<0&&Q({cat:r[1],titre:"",description:""},q))o.push(r[0])});return o}
window.MBQ=function(a,q){
if(Q(a,q))return true;
if(nz(a.cat||"")!=="autre")return false;
var G=gr(q);if(!G.length)return false;
var T=nz(a.titre||"").split(/\s+/).filter(function(t){return t.length>2});
return T.some(function(t){return gr(t).some(function(g){return G.indexOf(g)>-1})})};
var st=document.createElement("style");
st.textContent=".cat.sr span{background:#262262!important;box-shadow:0 6px 14px #26226244}.cat.sr{font-weight:800;color:#f16623}";
document.head.appendChild(st);
var tm=0;
function run(){
var i=document.getElementById("q"),q=nz(i.value.trim()),C=document.getElementById("chips"),T=document.getElementById("stitle"),g=document.getElementById("grid");
if(!C||!T)return;
Array.prototype.forEach.call(C.children,function(b){b.classList.remove("sr")});
var all=C.querySelector('[data-c="Tout"]');
if(!q){return}
var on=C.querySelector(".cat.on"),G=on&&on.getAttribute("data-c")==="Tout"?gr(q):[];
var e0=g&&g.querySelector(".empty");if(!G.length){if(e0)e0.innerHTML="Aucun article « "+i.value.trim().replace(/</g,"")+" » pour le moment.<br>Sois le premier à en vendre ＋";return}
var b=C.querySelector('[data-c="'+G[0]+'"]');
if(b){b.classList.add("sr");if(all)all.classList.remove("on");try{b.scrollIntoView({inline:"center",block:"nearest"})}catch(e){}}
T.textContent=G[0]+" · « "+i.value.trim()+" »";
var e=g&&g.querySelector(".empty");
if(e)e.innerHTML="Aucun article « "+i.value.trim().replace(/</g,"")+" » pour le moment.<br>Sois le premier à en vendre ＋"}
document.addEventListener("input",function(e){if(e.target&&e.target.id==="q"){var all=document.querySelector('#chips [data-c="Tout"]');if(all&&!document.querySelector("#chips .cat.on"))all.classList.add("on");clearTimeout(tm);tm=setTimeout(run,140)}});
})();
