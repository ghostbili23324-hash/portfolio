(function(){
var K="mb_liste",f=window.fetch;
if(!f)return;
function lire(){try{return localStorage.getItem(K)}catch(e){return null}}
function ecrire(t){try{localStorage.setItem(K,t)}catch(e){}}
function cache(){var t=lire();return t?new Response(t,{status:200,headers:{"Content-Type":"application/json"}}):null}
window.fetch=function(u,o){
var url=String(u&&u.url||u),m=((o&&o.method)||"GET").toUpperCase();
if(m!=="GET"||url.indexOf("/rest/v1/articles?select=*&publie=eq.true")<0)return f.apply(this,arguments);
var net=f.apply(this,arguments).then(function(r){if(r.ok)r.clone().text().then(ecrire).catch(function(){});return r});
return new Promise(function(ok,ko){
var fini=false,tm=setTimeout(function(){var c=cache();if(c&&!fini){fini=true;ok(c)}},6000);
net.then(function(r){if(!fini){fini=true;clearTimeout(tm);ok(r)}},function(e){clearTimeout(tm);var c=cache();if(!fini){fini=true;c?ok(c):ko(e)}})})};
})();
