(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,B=document.body,R=document.documentElement,gate=document.getElementById('gate');
/* ===== الصوت: ضع الأغنية في نفس المجلد باسم song.mp3 ===== */
var au=document.getElementById('bgm'),mus=document.getElementById('music');
au.volume=.6;au.addEventListener('error',function(){mus.classList.add('off');mus.classList.remove('on')});
mus.addEventListener('click',function(){if(au.paused){au.play().then(function(){mus.classList.add('on')}).catch(function(){})}else{au.pause();mus.classList.remove('on')}});
function fitFam(){[].forEach.call(document.querySelectorAll('.fam p'),function(p){p.style.fontSize='';var fs=parseFloat(getComputedStyle(p).fontSize);while(p.scrollWidth>p.clientWidth+1&&fs>9){fs-=.4;p.style.fontSize=fs+'px'}})}
addEventListener('resize',fitFam);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitFam);fitFam();
/* envelope */
function petals(){if(reduce)return;var p=document.getElementById('petals');for(var i=0;i<14;i++){var e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.setProperty('--x',(Math.random()*180-90)+'px');e.style.animationDuration=(8+Math.random()*9)+'s';e.style.animationDelay=(Math.random()*10)+'s';e.style.transform='scale('+(.6+Math.random()*.9)+')';p.appendChild(e)}}
document.getElementById('open').addEventListener('click',function(){
  gate.classList.add('open');var t=reduce?10:2000;
  au.play().then(function(){mus.classList.add('on')}).catch(function(){});
  setTimeout(function(){gate.classList.add('go');B.classList.remove('locked');B.classList.add('opened');scrollTo(0,0)},t);
  setTimeout(function(){gate.classList.add('gone');petals()},reduce?20:3300);
});
addEventListener('scroll',function(){B.classList.toggle('scrolled',scrollY>60)},{passive:true});
/* slides: reveal + dots */
var S=[].slice.call(document.querySelectorAll('.s')),dots=document.getElementById('dots');
S.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','القسم '+(i+1));b.onclick=function(){s.scrollIntoView({behavior:'smooth'})};dots.appendChild(b)});
var DB=[].slice.call(dots.children);
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vis');DB.forEach(function(d,i){d.classList.toggle('on',S[i]===e.target)})}})},{threshold:.5});S.forEach(function(s){io.observe(s)})}else S.forEach(function(s){s.classList.add('vis')});
/* countdown: 11 Jan 2027, 14:00 Africa/Cairo */
function off(u){try{var p={};new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(new Date(u)).forEach(function(x){p[x.type]=+x.value});return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-u}catch(e){return 72e5}}
var w=Date.UTC(2027,0,11,14),T=w-off(w-72e5);T=w-off(T);
var ids=['d','h','m','s'].map(function(k){return document.getElementById(k)});
function pad(n){return n<10?'0'+n:''+n}
function tick(){var t=Math.max(0,T-Date.now()),x=Math.floor(t/1000),v=[Math.floor(x/86400),Math.floor(x%86400/3600),Math.floor(x%3600/60),x%60];
  v.forEach(function(n,i){var s=pad(n);if(ids[i].textContent!==s){ids[i].textContent=s;ids[i].classList.remove('flip');void ids[i].offsetWidth;ids[i].classList.add('flip')}});
  if(!t){document.getElementById('count').hidden=true;document.getElementById('done').hidden=false;clearInterval(iv)}}
var iv=setInterval(tick,1000);tick();
})();
