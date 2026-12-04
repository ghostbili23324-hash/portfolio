var C="deal-v3",I="deal-img",O="offline.html";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.add(O)}).catch(function(){}))});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim().then(function(){return caches.keys()}).then(function(k){return Promise.all(k.filter(function(n){return n!==C&&n!==I}).map(function(n){return caches.delete(n)}))}))});
function trim(c){c.keys().then(function(k){if(k.length>120)c.delete(k[0])})}
self.addEventListener("fetch",function(e){
  var r=e.request;if(r.method!=="GET")return;
  var u=new URL(r.url);
  if(u.hostname.indexOf("supabase.co")>-1&&u.pathname.indexOf("/storage/v1/object/public/")===0){
    e.respondWith(caches.open(I).then(function(c){return c.match(r.url).then(function(m){
      if(m)return m;
      return fetch(r.url,{mode:"cors"}).then(function(n){if(n.ok){c.put(r.url,n.clone());trim(c)}return n}).catch(function(){return fetch(r)})})}));
    return}
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(r).then(function(n){
    var k=n.clone();caches.open(C).then(function(c){c.put(r,k)});return n;
  }).catch(function(){return caches.match(r).then(function(m){return m||(r.mode==="navigate"?caches.match(O):Response.error())})}));
});
