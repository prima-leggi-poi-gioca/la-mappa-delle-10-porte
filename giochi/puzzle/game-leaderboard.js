// Record personale: resta solo su questo dispositivo, senza nomi e senza internet.
window.FamilyGameLeaderboard={create(id,o={}){const k='mappa_record_'+id;let r=0;try{r=Number(localStorage.getItem(k))||0}catch(e){}
const p=document.createElement('p');p.style.cssText='width:fit-content;margin:14px auto;padding:8px 16px;border-radius:99px;background:#fff;color:#1e3a5f;font-weight:bold';
const m=()=>p.textContent='🏆 Il tuo record: '+(o.unit==='€'?'€ '+r:r+' '+(o.unit||''));m();(document.querySelector('main')||document.body).append(p);
const record=v=>{v=Math.max(0,Math.floor(Number(v)||0));if(v<=r)return;r=v;try{localStorage.setItem(k,r)}catch(e){}m()};record(o.initialScore);return{record}}};
