(function(){
var cur=null,st=document.createElement("style");
st.textContent=".shr{display:block;width:100%;margin:10px 0 4px;border:0;border-radius:999px;padding:13px;font:700 14px Poppins,sans-serif;background:#e8f7ee;color:#1e8449}";
document.head.appendChild(st);
function base(){return location.origin+location.pathname}
document.addEventListener("click",function(e){var c=e.target.closest&&e.target.closest(".card");
if(c&&window.DT&&!document.getElementById("sheet").contains(c)){var a=DT.view()[+c.getAttribute("data-i")];if(a)cur=a}},true);
function share(){if(!cur)return;
var u=base()+"?a="+encodeURIComponent(cur.id),t=cur.titre+" · "+cur.prix+" FCFA — miabeshop";
if(navigator.share){navigator.share({title:t,text:t,url:u}).catch(function(){});return}
window.open("https://wa.me/?text="+encodeURIComponent(t+"\n"+u),"_blank")}
function add(){var p=document.getElementById("panel"),f=p&&p.querySelector(".safe");
if(!f||p.querySelector(".shr")||!cur)return;
var b=document.createElement("button");b.className="shr";b.textContent="🔗 Partager cette annonce";b.onclick=share;
var r=p.querySelector(".rp");(r||f).insertAdjacentElement("beforebegin",b)}
var p=document.getElementById("panel");
if(p)new MutationObserver(add).observe(p,{childList:true,subtree:true});
var m=location.search.match(/[?&]a=([^&]+)/);
if(m){var id=decodeURIComponent(m[1]),n=0,iv=setInterval(function(){n++;if(n>60||!window.DT){clearInterval(iv);return}
var v=DT.view(),i=-1;for(var k=0;k<v.length;k++)if(String(v[k].id)===id){i=k;break}
if(i<0)return;var c=document.querySelector('#grid .card[data-i="'+i+'"]');
if(c){clearInterval(iv);try{history.replaceState(null,"",base())}catch(e){}c.click()}},300)}
})();
