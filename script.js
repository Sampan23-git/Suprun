const $=s=>document.querySelector(s);

function openUp(){
  $("#opentop").beginElement();
  $("#top").style.zIndex=2;
  ["#top","#front","#back","#envelope button","#letter"].forEach(s=>$(s).classList.add("animate"));
}
