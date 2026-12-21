
(function(){
  var t=document.querySelector('[data-nav-toggle]');
  var n=document.getElementById('site-nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});}
  // Home search filter
  var q=document.getElementById('dir-search');
  if(q){
    var items=document.querySelectorAll('[data-search]');
    var count=document.getElementById('search-count');
    var nores=document.getElementById('no-results');
    q.addEventListener('input',function(){
      var v=q.value.trim().toLowerCase(),shown=0;
      items.forEach(function(el){
        var hay=(el.getAttribute('data-search')||'').toLowerCase();
        var ok=!v||hay.indexOf(v)!==-1;
        el.classList.toggle('hidden',!ok); if(ok)shown++;
      });
      if(count)count.textContent=shown+' of '+items.length+' shown';
      if(nores)nores.classList.toggle('hidden',shown>0);
    });
  }
  // Quote / claim forms -> compose a mailto with the details
  document.querySelectorAll('form[data-mailto]').forEach(function(f){
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      if(!f.reportValidity())return;
      var to=f.getAttribute('data-mailto');
      var subj=f.getAttribute('data-subject')||'Directory inquiry';
      var lines=[];
      new FormData(f).forEach(function(val,key){ if(String(val).trim()!=='') lines.push(key+': '+val); });
      lines.push(''); lines.push('Sent from ReeferMap ('+location.href+')');
      var href='mailto:'+to+'?subject='+encodeURIComponent(subj+' — '+ (new FormData(f).get('company')||new FormData(f).get('name')||''))+'&body='+encodeURIComponent(lines.join('\n'));
      var st=f.querySelector('[data-status]');
      if(st){st.textContent='Opening your email app with these details. If nothing opens, email '+to+' directly.'; }
      window.location.href=href;
    });
  });
})();
