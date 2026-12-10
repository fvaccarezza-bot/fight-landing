/* loader: every load starts covered by the glitching fist (at least a beat), then it punches out once the page has loaded */try{let via=0;try{via=sessionStorage.getItem('pt');sessionStorage.removeItem('pt')}catch(_){}if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const h=document.documentElement,t0=Date.now(),MIN=via?350:750;h.classList.add('pt-in');let done=0;const ready=()=>{if(done)return;done=1;setTimeout(()=>h.classList.add('pt-ready'),Math.max(0,MIN-(Date.now()-t0)))};addEventListener('load',ready);setTimeout(ready,4000)}}catch(e){}

/* page transition: fade to black with the glitching fist, then go (skipped for new-tab clicks and reduced motion) */
(function(){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,h=document.documentElement;
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[data-pt]');if(!a||reduce||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;
    e.preventDefault();try{sessionStorage.setItem('pt','1')}catch(_){}
    h.classList.remove('pt-in','pt-ready');h.classList.add('pt-out');setTimeout(()=>{location.href=a.href},430);
  });
  /* coming back via the back button restores this page from cache still covered: uncover it */
  addEventListener('pageshow',e=>{if(e.persisted)h.classList.remove('pt-out','pt-in','pt-ready')});
})();
