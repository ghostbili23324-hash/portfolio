(function(){
if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var s=document.createElement("style");
s.textContent="@keyframes inA{from{transform:translateX(-140%) rotate(-40deg);opacity:0}to{transform:rotate(var(--r));opacity:1}}@keyframes inB{from{transform:translateX(140%) rotate(40deg);opacity:0}to{transform:rotate(var(--r));opacity:1}}@keyframes inC{from{transform:translateY(120%) rotate(20deg);opacity:0}to{transform:rotate(var(--r));opacity:1}}"+
".sl2.on .pc.a{animation:inA .9s cubic-bezier(.2,.9,.3,1) both,fl2 5s ease-in-out .9s infinite alternate}.sl2.on .pc.b{animation:inB .9s cubic-bezier(.2,.9,.3,1) .12s both,fl2 5s ease-in-out 1.1s infinite alternate}.sl2.on .pc.c{animation:inC .9s cubic-bezier(.2,.9,.3,1) .24s both,fl2 5s ease-in-out 1.3s infinite alternate}";
document.head.appendChild(s);
})();
