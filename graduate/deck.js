// 受講生向け案内スライド共通エンジン（1つのスライドに、他のプランの情報は一切出さない）
// 返事の期限（アフターフォロー面談から何週間以内か）。アフターフォロー面談から1週間以内（全プラン共通）。変えるときはここの数字だけ変える。
const DEADLINE_DAYS = '1';
(function(){
  const deck=document.getElementById('deck'), slides=[...document.querySelectorAll('.slide')];
  const notes=document.getElementById('notes'), prog=document.getElementById('progress');
  const total=slides.length; let cur=0;
  document.querySelectorAll('.dl').forEach(e=>{e.textContent=DEADLINE_DAYS});
  slides.forEach((s,i)=>{const f=s.querySelector('.foot'); if(f) f.innerHTML=`<span>LINKUP</span><span><b>${String(i+1).padStart(2,'0')}</b> / ${String(total).padStart(2,'0')}</span>`});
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
    if(['ArrowRight','ArrowDown','PageDown',' ','Enter'].includes(k)){e.preventDefault();go(cur+1)}
    else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(k)){e.preventDefault();go(cur-1)}
    else if(k==='Home')go(0); else if(k==='End')go(total-1);
    else if(k==='f'||k==='F'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()}
    else if(k==='s'||k==='S')document.body.classList.toggle('show-notes');
    else if(k==='Escape')location.href='pause.html';
  });
  document.addEventListener('click',e=>{go(cur+(e.clientX<innerWidth*0.25?-1:1))});
  let tx=null; addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
  addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)go(cur+(dx<0?1:-1));tx=null});
  go(Math.max(0,(parseInt(location.hash.slice(1))||1)-1));
})();
