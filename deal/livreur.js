(function(){
var SB="https://tpstmxxkjcttrldxecxs.supabase.co",KEY="sb_publishable_E3wy3JgeLqrXf65eRuZYIw_B4ZKfK2z";
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function ses(){try{return JSON.parse(localStorage.getItem("dt_s")||"null")}catch(e){return null}}
function uid(){var s=ses();return s&&s.user&&s.user.id}
function tok(){var s=ses();if(!s)return Promise.reject(1);if(Date.now()<s.exp)return Promise.resolve(s);
return fetch(SB+"/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:s.refresh_token})}).then(function(r){return r.json()}).then(function(j){if(!j.access_token)throw 1;j.exp=Date.now()+j.expires_in*1000-6e4;try{localStorage.setItem("dt_s",JSON.stringify(j))}catch(e){}return j})}
function api(m,p,b,x){return tok().then(function(s){var h={apikey:KEY,Authorization:"Bearer "+s.access_token,"Content-Type":"application/json"};for(var k in x)h[k]=x[k];
return fetch(SB+"/rest/v1/"+p,{method:m,headers:h,body:b?JSON.stringify(b):undefined}).then(function(r){if(!r.ok)throw new Error(r.status);return r.status===204||r.status===201?null:r.json()})})}
var V=["Lomé","Kara","Sokodé","Atakpamé","Kpalimé","Dapaong","Autre ville"],H=["Moto","Vélo","Voiture","À pied"];
function opts(a,f){return(f?'<option value="">'+f+'</option>':"")+a.map(function(x){return'<option>'+x+'</option>'}).join("")}
function ph(t){var d=String(t).replace(/\D/g,"");if(d.length===8)d="228"+d;return d}
var st=document.createElement("style");
st.textContent=".lv{position:fixed;inset:0;z-index:99997;background:#f6f5ff;display:flex;flex-direction:column;font-family:Poppins,sans-serif;color:#262262}.lv .lh{display:flex;align-items:center;gap:10px;padding:12px;background:#fff;border-bottom:1px solid #eceaf7}.lv .lh button{border:0;background:none;font-size:20px;padding:6px 10px;color:#262262}.lv .lh b{flex:1}.lv .lb{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}.lv label{display:block;font-size:12px;font-weight:600;margin-top:8px}.lv input,.lv select{width:100%;box-sizing:border-box;margin-top:4px;padding:12px;border:1.5px solid #e6e4f2;border-radius:12px;font:500 14px Poppins,sans-serif;background:#fff}.lv .lc{background:#fff;border-radius:16px;padding:12px;box-shadow:0 1px 6px #0001}.lv .lc b{display:block;font-size:15px}.lv small{display:block;color:#55546b;font-size:12px;margin-top:2px}.lv .ln{background:#fff3ec;border-radius:12px;padding:10px;font-size:12px;color:#7a3a14}.lv .lr{display:flex;gap:8px;margin-top:10px}.lv .lr a,.lv .lr button{flex:1;text-align:center;text-decoration:none;border:0;border-radius:12px;padding:12px;font:700 14px Poppins,sans-serif;color:#fff;background:#262262}.lv .lr .g{background:#1f9d55}.lv .lr .r{background:#d93025}.lv .lt{margin:auto;text-align:center;color:#55546b;font-size:14px}.lv .lg{display:block;width:100%;margin-top:14px;border:0;border-radius:14px;padding:14px;background:#f16623;color:#fff;font:700 15px Poppins,sans-serif}.lbt{display:flex!important;align-items:center;gap:10px}.lbt svg{flex:none;color:#f16623}.lbt i{font-style:normal;background:#f16623;color:#fff;border-radius:99px;font-size:11px;padding:2px 8px}";
document.head.appendChild(st);
var IC='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17h4l3-6h3l2 6M13 11l-1-4H9"/></svg>';
function ov(t,h){var o=document.createElement("div");o.className="lv";o.innerHTML='<div class="lh"><button>←</button><b>'+t+'</b></div><div class="lb">'+h+'</div>';document.body.appendChild(o);o.querySelector(".lh button").onclick=function(){o.remove()};return o}
function form(){
var me=uid();if(!me){alert("Connecte-toi d'abord.");return}
var o=ov("Devenir livreur",'<div class="lt">Chargement…</div>');var B=o.querySelector(".lb");
api("GET","livreurs?user_id=eq."+me+"&select=*").then(function(r){
var x=r[0]||{},s=x.id?(x.valide?"✅ Profil validé : les acheteurs te voient.":"⏳ En attente de validation par mìabéshop."):"";
B.innerHTML=(s?'<div class="ln">'+s+'</div>':'<div class="ln">Livre des articles aux acheteurs de ta ville. Ton profil est vérifié avant d\'apparaître. Ton numéro n\'est visible que par les membres connectés.</div>')+
