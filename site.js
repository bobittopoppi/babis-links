// Tap-to-play YouTube videos
document.querySelectorAll('.yt-lite').forEach(function(b){b.addEventListener('click',function(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.id+'?autoplay=1&rel=0';f.title=b.dataset.title;f.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';f.allowFullscreen=true;if(b.classList.contains('wide'))f.className='wide';else if(b.classList.contains('short'))f.className='short';f.loading='lazy';b.replaceWith(f);});});

// Fan email signup (same form as the link page)
(function(){
  var form = document.getElementById('fanForm');
  if (!form) return;
  var msg = document.getElementById('fanMsg');
  var btn = document.getElementById('fanBtn');
  var MAIL = 'babis.the.soso@gmail.com';
  function fallback(email){
    var href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Babis fan list signup') +
      '&body=' + encodeURIComponent('Please add me to the Babis fan list: ' + email);
    msg.className = 'msg err';
    msg.innerHTML = 'Could not send automatically. <a href="' + href + '">Tap here to sign up by email</a>.';
  }
  if (/[?&]joined=1/.test(location.search)) { msg.className = 'msg ok'; msg.textContent = "You're on the list. Stay real."; }
  form.addEventListener('submit', function(e){
    if (!window.fetch) return; // no-JS-like fallback: normal POST to FormSubmit
    e.preventDefault();
    var email = document.getElementById('fanEmail').value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.className='msg err'; msg.textContent='Please enter a valid email.'; return; }
    if (form._honey && form._honey.value) return;
    btn.disabled = true; msg.className='msg'; msg.textContent = 'Sending...';
    var data = new FormData(form);
    fetch('https://formsubmit.co/ajax/' + MAIL, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: data
    }).then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){ return {ok:r.ok, j:j}; }); })
      .then(function(res){
        var s = res.j && (res.j.success === true || res.j.success === 'true');
        if (res.ok && s) {
          form.reset(); msg.className='msg ok'; msg.textContent = "You're on the list. Stay real.";
        } else if (res.j && /activat|confirm/i.test(JSON.stringify(res.j))) {
          msg.className='msg ok'; msg.textContent = 'Thanks! Signup received.';
        } else { fallback(email); }
      })
      .catch(function(){ fallback(email); })
      .then(function(){ btn.disabled = false; });
  });
})();

// Homepage teaser: autoplay muted loop, unless the visitor prefers reduced motion (then show the poster only)
(function(){
  var v=document.querySelector('.teaser-video');
  if(!v) return;
  var rm=window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  function apply(){
    if(rm && rm.matches){ v.removeAttribute('autoplay'); v.pause(); try{v.currentTime=0;}catch(e){} }
    else { v.muted=true; v.setAttribute('autoplay',''); var p=v.play(); if(p&&p.catch) p.catch(function(){}); }
  }
  apply();
  if(rm){ if(rm.addEventListener) rm.addEventListener('change',apply); else if(rm.addListener) rm.addListener(apply); }
})();
