
(function(){
  var burger=document.querySelector('.burger'),nav=document.querySelector('nav.main');
  if(burger&&nav){burger.addEventListener('click',function(){var open=nav.classList.toggle('open');burger.setAttribute('aria-expanded',open?'true':'false');});}
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
    els.forEach(function(el){io.observe(el);});
  }else{els.forEach(function(el){el.classList.add('in');});}
  var form=document.getElementById('contact-form');
  if(form){form.addEventListener('submit',function(ev){
    ev.preventDefault();
    var d=new FormData(form);
    var subject=encodeURIComponent(form.getAttribute('data-subject')||'Prospection SC');
    var lines=[];
    ['name','company','email','phone','message'].forEach(function(k){var v=(d.get(k)||'').toString().trim();if(v){lines.push(k+': '+v);}});
    window.location.href='mailto:contact@prospectionsc.com?subject='+subject+'&body='+encodeURIComponent(lines.join('\n\n'));
  });}
})();
