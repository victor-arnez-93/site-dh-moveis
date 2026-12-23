(()=>{
  const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* lupa quadrada */
  const f=document.getElementById('lupaf'),l=document.getElementById('lupa'),d=JSON.parse(document.getElementById('zoomd').textContent),
        fotos=[...f.querySelectorAll('img')],abas=[...document.querySelectorAll('.abas button')],pts=document.getElementById('pts');
  const Z=2.5;let foto=0,x=d[0][1][0][0],y=d[0][1][0][1],ax=x,ay=y,ponto=0,mexeu=false,roda=0;
  const desenha=()=>{
    const W=f.clientWidth,H=f.clientHeight,b=l.clientWidth,t=l.offsetWidth,px=x*W,py=y*H;
    l.style.transform=`translate(${Math.min(W-t*.72,Math.max(-t*.28,px-t/2))}px,${Math.min(H-t*.86,Math.max(-t*.14,py-t/2))}px)`;
    l.style.backgroundSize=`${W*Z}px ${H*Z}px`;l.style.backgroundPosition=`${b/2-px*Z}px ${b/2-py*Z}px`;
  };
  const anima=()=>{x+=(ax-x)*.11;y+=(ay-y)*.11;desenha();if(Math.abs(ax-x)+Math.abs(ay-y)>.0006)roda=requestAnimationFrame(anima);else roda=0};
  const vai=(nx,ny)=>{ax=nx;ay=ny;if(calmo){x=ax;y=ay;desenha()}else if(!roda)roda=requestAnimationFrame(anima)};
  const marca=i=>{ponto=i;[...pts.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
  const abre=i=>{foto=i;fotos.forEach((m,k)=>m.classList.toggle('fora',k!==i));abas.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
    l.style.backgroundImage=`url("${d[i][0]}")`;
    pts.replaceChildren(...d[i][1].map((p,k)=>{const b=document.createElement('button');b.type='button';const s=document.createElement('strong'),t=document.createElement('span');s.textContent=p[2];t.textContent=p[3];b.append(s,t);b.onclick=()=>{mexeu=true;marca(k);vai(p[0],p[1])};return b}));
    marca(0);vai(d[i][1][0][0],d[i][1][0][1])};
  abas.forEach((b,i)=>b.onclick=()=>{mexeu=true;abre(i)});
  const pega=e=>{mexeu=true;const r=f.getBoundingClientRect(),nx=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),ny=Math.min(1,Math.max(0,(e.clientY-r.top)/r.height));vai(nx,ny);
    let m=-1,md=.17;d[foto][1].forEach((p,k)=>{const q=Math.hypot(p[0]-nx,p[1]-ny);if(q<md){md=q;m=k}});marca(m)};
  f.addEventListener('pointerdown',pega);f.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)pega(e)});
  abre(0);desenha();addEventListener('resize',desenha);addEventListener('load',desenha);
  /* passeia sozinha até a pessoa mexer */
  if(!calmo)setInterval(()=>{const r=f.getBoundingClientRect();if(mexeu||r.bottom<100||r.top>innerHeight-100)return;if(ponto<2){marca(ponto+1);vai(d[foto][1][ponto][0],d[foto][1][ponto][1])}else abre((foto+1)%3)},3200);

  /* índice dos ambientes */
  const ind=[...document.querySelectorAll('.indice a')],amb=[...document.querySelectorAll('.amb')],faixa=document.querySelector('.indice');let at=-1;
  const segue=()=>{let i=0;amb.forEach((a,k)=>{if(a.getBoundingClientRect().top<innerHeight*.4)i=k});if(i===at)return;at=i;ind.forEach((a,k)=>a.classList.toggle('sim',k===i));faixa.scrollTo({left:ind[i].offsetLeft-24,behavior:'smooth'})};
  addEventListener('scroll',segue,{passive:true});segue();

  /* foto ampliada */
  const dl=document.getElementById('luz'),di=dl.querySelector('img'),dp=dl.querySelector('p'),g=[...document.querySelectorAll('button.ft img')];let k=0;
  const mostra=i=>{k=(i+g.length)%g.length;di.src=g[k].src;di.alt=g[k].alt;dp.textContent=g[k].alt};
  document.querySelectorAll('button.ft').forEach((b,i)=>b.onclick=()=>{mostra(i);dl.showModal()});
  dl.querySelector('.fx').onclick=()=>dl.close();dl.querySelector('.an').onclick=()=>mostra(k-1);dl.querySelector('.pr').onclick=()=>mostra(k+1);
  dl.addEventListener('click',e=>{if(e.target===dl)dl.close()});
  dl.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')mostra(k-1);if(e.key==='ArrowRight')mostra(k+1)});
  let tx=0;dl.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});dl.addEventListener('touchend',e=>{const m=e.changedTouches[0].clientX-tx;if(Math.abs(m)>50)mostra(k+(m<0?1:-1))});

  /* orçamento */
  const o=document.getElementById('orcf');
  o.addEventListener('submit',e=>{e.preventDefault();const v=n=>o.elements[n].value.trim();
    const t=`Olá! Vim pelo site. Quero planejar ${v('amb')} para ${v('tipo')} em ${v('cid')||'Uberlândia'} e pretendo começar ${v('qd')}.`;
    const u='https://wa.me/5534997974617?text='+encodeURIComponent(t);const w=window.open(u,'_blank');if(w)w.opener=null;else location.href=u});
})();
