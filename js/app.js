
(function(){
 var toggle=document.querySelector('[data-theme-toggle]');
 if(toggle)toggle.addEventListener('click',function(){var cur=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',cur);try{localStorage.setItem('theme',cur);}catch(e){}});
 var navToggle=document.querySelector('[data-nav-toggle]'),navLinks=document.querySelector('[data-nav-links]');
 if(navToggle&&navLinks){navToggle.addEventListener('click',function(){var open=navLinks.classList.toggle('open');navToggle.setAttribute('aria-expanded',open);});
  navLinks.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(){navLinks.classList.remove('open');});});}
 var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}});},{threshold:.12}):null;
 document.querySelectorAll('.reveal').forEach(function(el){if(io)io.observe(el);else el.classList.add('visible');});
 var links=document.querySelectorAll('[data-nav-link]'),sections=[].map.call(links,function(a){return document.querySelector(a.getAttribute('href'));});
 function onScroll(){
   var y=window.scrollY+140,current=0;
   sections.forEach(function(s,i){if(s&&s.offsetTop<=y)current=i;});
   links.forEach(function(a,i){a.classList.toggle('active',i===current);});
   var bt=document.querySelector('[data-back-top]');if(bt)bt.classList.toggle('show',window.scrollY>500);
 }
 window.addEventListener('scroll',onScroll,{passive:true});onScroll();
 var bt=document.querySelector('[data-back-top]');if(bt)bt.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
})();
