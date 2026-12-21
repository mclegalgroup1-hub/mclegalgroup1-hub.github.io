/* Medición del recorrido de los visitantes (Google Analytics 4).
   Solo se envía si el visitante aceptó las cookies de medición (Consent Mode). */
(function(){
  if(typeof gtag!=='function')return;
  var enviado={};
  function una(n,p){var k=n+JSON.stringify(p||{});if(enviado[k])return;enviado[k]=1;gtag('event',n,p||{})}
  // 1. Qué secciones ve cada visitante
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){una('seccion_vista',{seccion:x.target.id});io.unobserve(x.target)}})},{threshold:.35});
    document.querySelectorAll('main section[id], section[id]').forEach(function(s){io.observe(s)});
  }
  // 2. Hasta dónde baja en la página
  var marcas=[25,50,75,100];
  addEventListener('scroll',function(){
    var h=document.documentElement,p=(h.scrollTop+innerHeight)/h.scrollHeight*100;
    marcas.forEach(function(m){if(p>=m-1)una('profundidad',{porcentaje:m})});
  },{passive:true});
  // 3. Clics en el menú, en otras redes y en los botones de llamada a la acción
  document.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
    var zona=(a.closest('header,footer,section')||{}).id||(a.closest('footer')?'pie':a.closest('header')?'cabecera':'');
    if(h.charAt(0)==='#')gtag('event','clic_menu',{destino:h.slice(1)||'inicio',zona:zona});
    else{var r=/tiktok/.test(h)?'tiktok':/youtube/.test(h)?'youtube':/facebook/.test(h)?'facebook':/linkedin/.test(h)?'linkedin':'';
      if(r)gtag('event','ver_red',{red:r,zona:zona});}
    if(a.classList.contains('btn')&&/wa\.me/.test(h))gtag('event','clic_boton_asesoria',{texto:a.textContent.trim().slice(0,40),zona:zona});
  });
  // 4. Embudo del formulario: empezó a llenarlo
  var f=document.getElementById('form');
  if(f)f.addEventListener('focusin',function(){una('formulario_inicio')},{once:true});
})();
