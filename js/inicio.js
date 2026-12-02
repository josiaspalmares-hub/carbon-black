document.body.classList.add('loading');
/* Escena 3D lista */
window.__gl3d=new Promise(ok=>{window.__gl3dOk=ok});

/* Fuentes sin bloquear el primer pintado (no se usa onload en línea porque la CSP lo prohíbe) */
document.querySelectorAll('link[rel="preload"][as="style"]').forEach((hoja)=>{
  hoja.media='print';hoja.rel='stylesheet';
  hoja.addEventListener('load',()=>{hoja.media='all'},{once:true});
});
