/* Aplikasi Olah Nilai Rapor: memakai penyimpanan & sinkron Planner Devy */
(function(){
  var f=document.getElementById("jFrame"),l=document.getElementById("jLoad");
  if(l)l.hidden=false;
  f.addEventListener("load",function(){f.classList.add("on");document.body.classList.add("jon");if(l)l.hidden=true});
  f.src="rapor-app.html?v="+(window.PDV_V||1)+(location.hash||"");
})();
