(function(){
var SB="https://tpstmxxkjcttrldxecxs.supabase.co",KEY="sb_publishable_E3wy3JgeLqrXf65eRuZYIw_B4ZKfK2z";
function ses(){try{return JSON.parse(localStorage.getItem("dt_s")||"null")}catch(e){return null}}
function tok(){var s=ses();if(!s)return Promise.reject(1);if(Date.now()<s.exp)return Promise.resolve(s);
return fetch(SB+"/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:s.refresh_token})}).then(function(r){return r.json()}).then(function(j){if(!j.access_token)throw 1;j.exp=Date.now()+j.expires_in*1000-60000;j.user=j.user||s.user;try{localStorage.setItem("dt_s",JSON.stringify(j))}catch(e){}return j})}
function api(m,p,b,x){return tok().then(function(s){var h={apikey:KEY,Authorization:"Bearer "+s.access_token,"Content-Type":"application/json"};for(var k in x)h[k]=x[k];
return fetch(SB+"/rest/v1/"+p,{method:m,headers:h,body:b?JSON.stringify(b):undefined}).then(function(r){if(!r.ok)throw new Error(r.status);return r.status===204?null:r.json()})})}
var st=document.createElement("style");
st.textContent=".gx{border:0;border-radius:999px;padding:7px 12px;font:700 12px Poppins,sans-serif;background:#e8f7ee;color:#1e8449;margin-left:6px}.gx.gv{background:#fff1e8;color:#c2410c}.my.gs b{text-decoration:line-through;opacity:.6}.my{flex-wrap:wrap}";
document.head.appendChild(st);
var map=null,tm=0;
function load(){if(map)return Promise.resolve(map);var s=ses();if(!s||!s.user)return Promise.reject(1);
return api("GET","articles?user_id=eq."+s.user.id+"&select=id,vendu_le").then(function(r){map={};r.forEach(function(a){map[String(a.id)]=a.vendu_le||null});return map})}
function paint(row,b,sold){row.classList.toggle("gs",!!sold);b.className="gx"+(sold?" gv":"");b.textContent=sold?"↩ Remettre en vente":"✓ Marquer vendu"}
function scan(){
var bs=document.querySelectorAll(".my [data-del]");if(!bs.length)return;
var need=[].filter.call(bs,function(b){return !b.parentNode.querySelector(".gx")});if(!need.length)return;
load().then(function(m){need.forEach(function(d){var row=d.closest(".my");if(row.querySelector(".gx"))return;
var id=d.getAttribute("data-del"),b=document.createElement("button");paint(row,b,m[id]);
b.onclick=function(){var sold=!m[id],v=sold?new Date().toISOString():null;b.disabled=true;
api("PATCH","articles?id=eq."+encodeURIComponent(id),{vendu_le:v},{Prefer:"return=representation"}).then(function(r){b.disabled=false;
if(!r||!r.length){alert("Modification refusée. Réessaie plus tard.");return}
m[id]=v;paint(row,b,sold);if(window.DT){var a=DT.all();for(var i=0;i<a.length;i++)if(String(a[i].id)===id)a[i].vendu_le=v;clean()}
}).catch(function(){b.disabled=false;alert("Impossible de modifier pour le moment.")})};
d.parentNode.insertBefore(b,d)})}).catch(function(){})}
function clean(){if(!window.DT)return;var a=DT.all(),n=0,lim=Date.now()-30*864e5;
for(var i=a.length-1;i>=0;i--){var x=a[i];if(x.vendu_le||(x.created_at&&new Date(x.created_at).getTime()<lim)){a.splice(i,1);n++}}
if(n)DT.render()}
new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(function(){scan();clean()},60)}).observe(document.body,{childList:true,subtree:true});
setTimeout(clean,800);
})();
