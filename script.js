const Q=[
 {q:"Коли ми дізналися про почуття одне одного?",o:["17 вересня","1 грудня","8 березня"],a:1},
 {q:"Коли в мене день народження?",o:["5 серпня 2007","13 квітня 2009","22 грудня 2008"],a:2},
 {q:"Яке прізвище ти візьмеш?",o:["Сампан","Ковальчук","Мазур"],a:0},
 {q:"Ти мене любиш?",o:["Може, трохи","Ні","Так"],a:2},
 {q:"Ти зі мною до кінця життя?",o:["Ще подумаю","Так","Ні"],a:1}
];
const SC=[1,1.15,1.3,1.45,1.6,1.9];
const OOPS=["Ой, не зовсім 🙈 Спробуй ще раз","Хм… подумай ще трошки 💭","Майже! Але ні 😉"];
const YES=["Так, правильно! 💖","Вгадала! 🥰","Саме так! ✨","Моя розумничка 💕","Люблю тебе 💘"];
const $=s=>document.querySelector(s);
const heart=$("#heart"),hbg=$("#hbg"),qbox=$("#qbox"),qh=$("#q"),opts=$("#opts"),msg=$("#msg"),dots=$("#dots");
let i=0,busy=false,wrong=0;

function show(){
  busy=false;msg.textContent="";qh.textContent=Q[i].q;opts.innerHTML="";
  Q[i].o.forEach((t,k)=>{const b=document.createElement("button");b.textContent=t;b.onclick=()=>pick(b,k);opts.appendChild(b)});
  qbox.style.opacity=1;
}
function pick(b,k){
  if(busy)return;
  if(k!==Q[i].a){
    b.classList.add("no");msg.textContent=OOPS[wrong++%OOPS.length];navigator.vibrate&&navigator.vibrate(80);
    setTimeout(()=>b.classList.remove("no"),500);return;
  }
  busy=true;b.classList.add("ok");msg.textContent=YES[i];navigator.vibrate&&navigator.vibrate([30,40,30]);
  dots.children[i].classList.add("on");i++;
  hbg.style.setProperty("--s",SC[i]);burst();
  setTimeout(()=>{if(i<Q.length){qbox.style.opacity=0;setTimeout(show,350)}else finish()},1100);
}
function burst(){
  for(let n=0;n<12;n++){
    const s=document.createElement("span");s.className="fl";s.textContent=["💖","💕","❤️","💗"][n%4];
    const a=Math.random()*6.28,d=80+Math.random()*130;
    s.style.cssText="--x:"+Math.cos(a)*d+"px;--y:"+(Math.sin(a)*d-40)+"px";
    heart.appendChild(s);setTimeout(()=>s.remove(),1300);
  }
}
function finish(){
  $("#hint").style.opacity=0;qbox.style.opacity=0;msg.textContent="";
  hbg.style.setProperty("--s",3.8);
  setTimeout(()=>{$("#quiz").style.opacity=0;$("#gift").classList.add("show")},800);
  setTimeout(()=>{$("#quiz").style.display="none"},2000);
}
show();

function openUp(){
  $("#opentop").beginElement();
  $("#top").style.zIndex=2;
  ["#top","#front","#back","#envelope button","#letter"].forEach(s=>$(s).classList.add("animate"));
}
