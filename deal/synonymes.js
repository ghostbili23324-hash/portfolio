(function(){
function nz(s){return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}
var G=[
[["Mode","Chaussures"],"habit habits vetement vetements pantalon jean jeans robe chemise tshirt t-shirt polo pull veste manteau jupe short costume boubou pagne wax tenue uniforme casquette chapeau bonnet ceinture cravate echarpe sac lunettes montre bijou bijoux collier bracelet bague chaussette sous-vetement legging maillot chaussure chaussures basket baskets sandale sandales tong tongs claquette claquettes botte bottes mocassin talon talons escarpin sneakers"],
[["Maison"],"cuisine douche salle de bain lit matelas canape fauteuil table chaise armoire commode lampe rideau tapis casserole assiette verre verres marmite vaisselle couvert drap draps couverture oreiller seau balai miroir meuble meubles decoration"],
[["Maison","Electronique"],"frigo refrigerateur congelateur ventilateur climatiseur fer repasser bouilloire mixeur blender cuisiniere gaz"],
[["Telephones"],"telephone telephones iphone samsung tecno infinix itel xiaomi redmi ecouteurs ecouteur chargeur powerbank"],
[["Electronique","Telephones"],"ordinateur pc laptop tablette tv television ecran camera enceinte clavier souris imprimante routeur cable"],
[["Jeux video"],"jeu jeux ps4 ps5 playstation xbox manette console fifa nintendo switch gaming"],
[["Sport","Chaussures"],"sport ballon foot football basket-ball maillot gants musculation haltere halteres velo raquette crampons survetement"],
[["Livres & cours"],"livre livres cours manuel cahier roman bd annales dictionnaire calculatrice fournitures stylo etude"],
[["Anime & goodies"],"anime manga naruto onepiece figurine goodies poster cosplay hoodie otaku"],
[["Beaute"],"parfum creme maquillage rouge levres coiffure perruque meche vernis soin savon gel"],
[["Auto & moto"],"voiture auto moto scooter pneu casque piece pieces batterie jante garage"],
[["Bebe & enfants"],"bebe bebes poussette jouet jouets peluche biberon couche enfant enfants"],
[["Musique"],"musique guitare piano micro instrument dj tambour sono"],
[["Bricolage"],"outil outils perceuse marteau tournevis peinture cable groupe electrogene"],
[["Animaux"],"chien chat poule lapin cage aquarium animal animaux"],
[["Alimentation"],"riz huile farine fruit fruits legume legumes epices jus boisson gari nourriture"]
].map(function(g){return {c:g[0].map(nz),k:nz(g[1]).split(/\s+/).filter(Boolean)}});
function hit(t){return function(kw){return kw===t||(t.length>=4&&kw.length>=4&&(kw.indexOf(t)===0||t.indexOf(kw)===0))}}
window.MBQ=function(a,q){
var cat=nz(a.cat||""),ti=" "+nz((a.titre||"")+" "+(a.description||"")).replace(/[^a-z0-9]+/g," ")+" ",T=q.split(/\s+/).filter(function(t){return t.length>=3});
for(var i=0;i<G.length;i++){
var h=false;
for(var j=0;j<T.length&&!h;j++){if(G[i].k.some(hit(T[j])))h=true}
if(!h&&q.length>5&&(" "+G[i].k.join(" ")+" ").indexOf(" "+q.replace(/\s+/g,"")+" ")>-1)h=true;
if(!h)continue;
if(G[i].c.indexOf(cat)>-1)return true;
if(G[i].k.some(function(k){return k.length>=4&&ti.indexOf(" "+k)>-1}))return true}
return false};
document.addEventListener("input",function(e){var q=e.target;if(!q||q.id!=="q"||!q.value.trim())return;
var on=document.querySelector(".cat.on");if(!on||on.getAttribute("data-c")==="Tout")return;
var t=document.querySelector('.cat[data-c="Tout"]');if(!t)return;t.click();q.dispatchEvent(new Event("input"))});
})();
