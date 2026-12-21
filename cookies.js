(function(){
  var KEY='mc_cookies';
  function leer(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function guardar(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function aplicar(v){
    if(typeof gtag==='function')gtag('consent','update',{analytics_storage:v==='si'?'granted':'denied'});
    if(v!=='si'){document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(/^_ga/.test(n)){document.cookie=n+'=;Max-Age=0;path=/';document.cookie=n+'=;Max-Age=0;path=/;domain='+location.hostname;document.cookie=n+'=;Max-Age=0;path=/;domain=.'+location.hostname}})}
  }
  var aviso;
  function cerrar(){if(aviso){aviso.remove();aviso=null}document.body.classList.remove('con-aviso')}
  function mostrar(){
    if(aviso)return;
    aviso=document.createElement('div');
    aviso.className='cookies';aviso.setAttribute('role','dialog');aviso.setAttribute('aria-label','Aviso de cookies');
    aviso.innerHTML='<p>Usamos cookies analíticas de Google Analytics para saber cómo se usa el sitio y mejorarlo. Solo las activamos si las aceptas. <a href="politica-de-datos.html#cookies">Más información</a></p>'+
      '<div class="cookies__btns"><button type="button" class="cookies__no">Rechazar</button><button type="button" class="cookies__si">Aceptar</button></div>';
    aviso.querySelector('.cookies__si').onclick=function(){guardar('si');aplicar('si');cerrar()};
    aviso.querySelector('.cookies__no').onclick=function(){guardar('no');aplicar('no');cerrar()};
    document.body.appendChild(aviso);document.body.classList.add('con-aviso');
  }
  document.addEventListener('click',function(e){if(e.target.closest('[data-cookies-config]')){e.preventDefault();mostrar()}});
  var y=document.getElementById('y');if(y)y.textContent=new Date().getFullYear();
  if(!leer())mostrar();
})();
