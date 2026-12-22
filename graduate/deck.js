// 受講生向け案内スライド共通エンジン（1つのスライドに、他のプランの情報は一切出さない）
// 返事の期限（アフターフォロー面談から何週間以内か）。アフターフォロー面談から1週間以内（全プラン共通）。変えるときはここの数字だけ変える。
const DEADLINE_DAYS = '1';
(function(){
  const deck=document.getElementById('deck'), slides=[...document.querySelectorAll('.slide')];
  const notes=document.getElementById('notes'), prog=document.getElementById('progress');
  const total=slides.length; let cur=0;
  // .opt のスライド（mini）は、受講生から「金額」が理由と出たときだけ M キーで開く。開くまでは ←→ で飛ばす
  let optOpen=false;
  const shown=i=>optOpen||!slides[i].classList.contains('opt');
  document.querySelectorAll('.dl').forEach(e=>{e.textContent=DEADLINE_DAYS});
  function number(){
    const vis=slides.filter((_,i)=>shown(i));
    slides.forEach(s=>{const f=s.querySelector('.foot'); if(!f)return; const n=vis.indexOf(s);
      f.innerHTML=n<0?'':`<span>LINKUP</span><span><b>${String(n+1).padStart(2,'0')}</b> / ${String(vis.length).padStart(2,'0')}</span>`});
  }
  number();
  function step(d){let n=cur+d; while(n>=0&&n<total&&!shown(n))n+=d; if(n>=0&&n<total)go(n)}
  function fit(){const s=Math.min(innerWidth/1920,innerHeight/1080);deck.style.transform=`translate(-50%,-50%) scale(${s})`}
  function go(n){
    n=Math.max(0,Math.min(total-1,n));
    slides.forEach((s,i)=>s.classList.toggle('active',i===n));
    cur=n; notes.textContent=slides[n].dataset.notes||'';
    prog.style.width=((n+1)/total*100)+'%';
    try{history.replaceState(null,'','#'+(n+1))}catch(e){}
  }
  addEventListener('resize',fit); fit();
  addEventListener('keydown',e=>{
    const k=e.key;
    if(['ArrowRight','ArrowDown','PageDown',' ','Enter'].includes(k)){e.preventDefault();step(1)}
    else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(k)){e.preventDefault();step(-1)}
    else if(k==='m'||k==='M'){optOpen=!optOpen; number(); const f=slides.findIndex(s=>s.classList.contains('opt')); if(optOpen&&f>=0)go(f); else if(!shown(cur))step(-1)}
    else if(k==='Home')go(0); else if(k==='End')go(total-1);
    else if(k==='f'||k==='F'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()}
    else if(k==='s'||k==='S')document.body.classList.toggle('show-notes');
    else if(k==='Escape')location.href='pause.html';
  });
  document.addEventListener('click',e=>{step(e.clientX<innerWidth*0.25?-1:1)});
  let tx=null; addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
  addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)step(dx<0?1:-1);tx=null});
  {const h=Math.max(0,(parseInt(location.hash.slice(1))||1)-1); if(slides[h]&&!shown(h))optOpen=true,number(); go(h)}
})();
