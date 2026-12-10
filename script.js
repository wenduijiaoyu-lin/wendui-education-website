(function(){
  var top=document.getElementById('top'),menu=document.getElementById('menu'),nav=document.getElementById('nav');
  addEventListener('scroll',function(){top.classList.toggle('scrolled',scrollY>8)},{passive:true});
  menu&&menu.addEventListener('click',function(){var o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)});

  // 案例筛选
  var tabs=document.querySelectorAll('.tabs button');
  tabs.forEach(function(b){b.addEventListener('click',function(){
    tabs.forEach(function(x){x.classList.remove('on')});b.classList.add('on');
    var f=b.dataset.f;document.querySelectorAll('#cards .card').forEach(function(c){c.classList.toggle('hide',f!=='all'&&c.dataset.cat!==f)});
  })});

  // 灯箱
  var lb=document.getElementById('lb');
  if(lb&&lb.showModal){
    var im=lb.querySelector('img'),cap=lb.querySelector('p');
    document.addEventListener('click',function(ev){
      var a=ev.target.closest('[data-lb]');if(!a)return;ev.preventDefault();
      im.src=a.getAttribute('href');im.alt=a.dataset.lb;cap.textContent=a.dataset.lb;lb.showModal();
    });
    lb.addEventListener('click',function(ev){if(ev.target===lb||ev.target.classList.contains('x'))lb.close()});
  }

  // 渐显
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.head,.figs,.three,.feature,.cards,.gal,.tl li,.sys article,.team article,.why,.split').forEach(function(el){el.classList.add('rv');io.observe(el)});
  }
})();
