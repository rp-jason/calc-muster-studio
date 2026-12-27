const $=id=>document.getElementById(id);
const num=id=>{const v=($(id).value||'').replace(/[^\d.]/g,'');return v?parseFloat(v):0};
const won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const pct=n=>(Math.round(n*10)/10).toLocaleString('ko-KR')+'%';
const radio=name=>{const r=document.querySelector(`input[name="${name}"]:checked`);return r?r.value:null};
document.querySelectorAll('input[data-money]').forEach(el=>{el.addEventListener('input',()=>{const p=el.selectionStart,l=el.value.length;const d=el.value.replace(/[^\d]/g,'');el.value=d?parseInt(d,10).toLocaleString('ko-KR'):'';const n=el.value.length;try{el.setSelectionRange(p+n-l,p+n-l)}catch(e){}})});
function bind(fn){document.querySelectorAll('.calc input,.calc select').forEach(e=>{e.addEventListener('input',fn);e.addEventListener('change',fn)});fn()}
