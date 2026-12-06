(function(){
var s=document.createElement("style");
s.textContent=".tabs .plus{display:flex!important;align-items:center!important;justify-content:center!important}.tabs .plus i{display:flex!important;align-items:center;justify-content:center;margin:0!important;line-height:0!important;width:28px!important;height:28px!important}.tabs .plus .ic{display:block;margin:0!important}.pics img{transition:opacity .55s}";
document.head.appendChild(s);
var P=document.querySelector(".pics");if(!P)return;
var im=P.querySelectorAll("img");if(im.length<2)return;
var ix=0;
function list(){var D=window.DT;if(!D||!D.all)return[];
return D.all().filter(function(a){return a.photos&&a.photos[0]}).slice(0,12).map(function(a){return a.photos[0]})}
function swap(img,src){if(img.getAttribute("src")===src)return;
var n=new Image();n.onload=function(){img.style.opacity=0;setTimeout(function(){img.src=src;img.style.opacity=1},560)};n.src=src}
function tick(){if(document.hidden)return;var L=list();if(L.length<2)return;
swap(im[ix%2],L[ix%L.length]);ix++}
setTimeout(tick,1800);setInterval(tick,3800);
})();
