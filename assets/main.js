document.documentElement.classList.add('js');
(function(){
  // menu mobile
  var burger=document.querySelector('.burger'), menu=document.getElementById('menu');
  if(burger){burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});}

  // onglets
  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  function select(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});t.focus()}
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){select(t)});
    t.addEventListener('keydown',function(e){if(e.key==='ArrowRight')select(tabs[(i+1)%tabs.length]);if(e.key==='ArrowLeft')select(tabs[(i-1+tabs.length)%tabs.length])});
  });

  // cookies
  var bar=document.getElementById('cookies'), choice=null;
  try{choice=localStorage.getItem('hm-cookies')}catch(e){}
  if(bar){
    if(!choice)bar.hidden=false;
    bar.querySelectorAll('[data-cookie]').forEach(function(b){b.addEventListener('click',function(){try{localStorage.setItem('hm-cookies',b.dataset.cookie)}catch(e){}bar.hidden=true})});
    var re=document.getElementById('cookie-reopen'); if(re)re.addEventListener('click',function(){bar.hidden=false});
  }

  // formulaire : prépare un e-mail dans la messagerie du visiteur (aucun serveur)
  var form=document.getElementById('contact-form');
  if(form){
    var status=document.getElementById('form-status');
    var params=new URLSearchParams(location.search), obj=params.get('objet');
    if(obj){var sel=form.querySelector('#f-objet');[].forEach.call(sel.options,function(o){if(o.text===obj)sel.value=o.value||o.text})}
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var missing=[].slice.call(form.querySelectorAll('[required]')).filter(function(f){return f.type==='checkbox'?!f.checked:!f.value.trim()});
      var mail=form.querySelector('#f-email');
      if(missing.length){status.className='form-status err';status.textContent='Merci de compléter les champs obligatoires : nom, e-mail, objet, message et accord sur les données.';missing[0].focus();return}
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail.value)){status.className='form-status err';status.textContent="L'adresse e-mail n'est pas valide. Vérifiez qu'elle contient un @ et un nom de domaine.";mail.focus();return}
      var v=function(id){return form.querySelector(id).value.trim()};
      var body='Nom : '+v('#f-nom')+'\nSociété : '+(v('#f-societe')||'-')+'\nE-mail : '+v('#f-email')+'\nTéléphone : '+(v('#f-tel')||'-')+'\n\n'+v('#f-msg');
      location.href='mailto:contact@mansouri-avocate.fr?subject='+encodeURIComponent(v('#f-objet')+' - '+v('#f-nom'))+'&body='+encodeURIComponent(body);
      status.className='form-status ok';status.textContent="Votre messagerie s'ouvre avec le message prêt à envoyer. Si rien ne s'ouvre, écrivez directement à contact@mansouri-avocate.fr.";
    });
  }

  // progression de lecture et en-tête
  var prog=document.querySelector('.progress'), head=document.querySelector('header.nav');
  function onScroll(){
    var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
    prog.style.transform='scaleX('+(max>0?h.scrollTop/max:0)+')';
    head.classList.toggle('scrolled',h.scrollTop>10);
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  // parcours : la ligne se trace au défilement
  var tl=document.querySelector('.timeline');
  if(tl&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var items=[].slice.call(tl.children);items.forEach(function(li){li.classList.add('pending')});
    tl.style.setProperty('--line',0);
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){
      items.forEach(function(li,i){setTimeout(function(){li.classList.remove('pending')},150*i)});
      var t0=null;function step(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/900);tl.style.setProperty('--line',k);if(k<1)requestAnimationFrame(step)}requestAnimationFrame(step);
      io.disconnect()}})},{threshold:.25});
    io.observe(tl);
  }

  var y=document.getElementById('year'); if(y)y.textContent=new Date().getFullYear();
})();
