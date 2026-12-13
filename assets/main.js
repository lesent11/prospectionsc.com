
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
    var btn=form.querySelector('button[type="submit"]');
    var status=document.getElementById('form-status');
    var label=btn?btn.textContent:'';
    function setStatus(msg){if(status){status.textContent=msg;status.hidden=!msg;}}
    function done(ok){
      if(btn){btn.disabled=false;btn.style.opacity='';btn.textContent=label;}
      if(ok){setStatus(form.getAttribute('data-success')||'');form.reset();}
      else{setStatus(form.getAttribute('data-error')||'contact@prospectionsc.com');}
    }
    if(btn){btn.disabled=true;btn.style.opacity='.65';btn.textContent=form.getAttribute('data-sending')||label;}
    setStatus('');
    var d=new FormData(form);
    var payload={
      access_key:(d.get('access_key')||'').toString(),
      subject:form.getAttribute('data-subject')||'Prospection SC',
      from_name:'Prospection SC',
      botcheck:d.get('botcheck')?true:false
    };
    ['name','company','email','phone','message'].forEach(function(k){payload[k]=(d.get(k)||'').toString().trim();});
    fetch('https://api.web3forms.com/submit',{
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify(payload)
    }).then(function(r){return r.json();}).then(function(data){
      done(!!(data&&data.success));
    }).catch(function(){done(false);});
  });}
})();
