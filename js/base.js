document.documentElement.classList.add('js');
addEventListener('DOMContentLoaded',()=>{
  const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const rolou=()=>document.body.classList.toggle('rolou',scrollY>400);
  addEventListener('scroll',rolou,{passive:true});rolou();

  const alvos=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('on');o.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
    alvos.forEach(e=>o.observe(e));
  }else alvos.forEach(e=>e.classList.add('on'));

  /* quadro da marca: a diagonal atravessa e troca o ambiente */
  document.querySelectorAll('.quadro').forEach(q=>{
    const fotos=[...q.querySelectorAll('img')],n1=q.querySelector('.n1'),n2=q.querySelector('.n2'),linha=q.querySelector('.linha');
    let a=0,b=1,s=1,parado=false,volta;
    const p=n=>(n*100).toFixed(2)+'%';
    const pinta=()=>{
      fotos.forEach((f,i)=>{f.style.visibility=i===a||i===b?'visible':'hidden';f.style.zIndex=i===a?1:0;f.style.clipPath='none'});
      fotos[a].style.clipPath=s<=1?`polygon(0 0,${p(s)} 0,0 ${p(s)})`:`polygon(0 0,100% 0,100% ${p(s-1)},${p(s-1)} 100%,0 100%)`;
      linha.style.zIndex=2;linha.style.transform=`translate(${p((s-1)/2)},${p((s-1)/2)})`;
      n1.style.zIndex=n2.style.zIndex=3;
      n1.textContent=fotos[a].dataset.nome;n2.textContent=fotos[b].dataset.nome;
      n1.style.opacity=s>.45?1:0;n2.style.opacity=s<1.55?1:0;
    };
    const anda=(ate,ms)=>new Promise(ok=>{
      const de=s,t0=performance.now();
      const f=t=>{if(parado)return ok(false);const k=Math.min(1,Math.max(0,(t-t0)/ms)),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;s=de+(ate-de)*e;pinta();k<1?requestAnimationFrame(f):ok(true)};
      requestAnimationFrame(f);
    });
    const espera=ms=>new Promise(r=>setTimeout(r,ms));
    let vez=0;
    const passeio=async()=>{
      const minha=++vez;
      while(!parado&&minha===vez){
        await espera(2600);if(parado||minha!==vez)return;
        if(!await anda(0,1500))return;          /* o de baixo toma o quadro */
        a=(b+1)%fotos.length;                   /* entra o próximo por cima */
        [a,b]=[b,a];s=2;pinta();
        await espera(1500);if(parado||minha!==vez)return;
        if(!await anda(1,1500))return;
      }
    };
    pinta();
    const pega=e=>{const r=q.getBoundingClientRect();parado=true;clearTimeout(volta);s=Math.min(1.97,Math.max(.03,(e.clientX-r.left)/r.width+(e.clientY-r.top)/r.height));pinta();volta=setTimeout(()=>{parado=false;if(!calmo)anda(1,900).then(k=>k&&passeio())},2600)};
    q.addEventListener('pointerdown',pega);
    q.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)pega(e)});
    if(!calmo)Promise.all(fotos.map(f=>f.decode?f.decode().catch(()=>{}):0)).then(()=>passeio());
  });

  /* vídeos: tocam sempre que aparecem; se o aparelho bloquear, o primeiro toque libera */
  const vs=[...document.querySelectorAll('video')];
  const toca=v=>{v.muted=true;const p=v.play();p&&p.catch(()=>{})};
  const visivel=v=>{const r=v.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
  if('IntersectionObserver' in window){const o=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting?toca(e.target):e.target.pause()),{threshold:.05});vs.forEach(v=>o.observe(v))}
  vs.forEach(v=>v.addEventListener('canplay',()=>v.paused&&visivel(v)&&toca(v)));
  ['touchstart','click'].forEach(t=>addEventListener(t,()=>vs.forEach(v=>v.paused&&visivel(v)&&toca(v)),{passive:true}));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)vs.forEach(v=>visivel(v)&&toca(v))});
});
