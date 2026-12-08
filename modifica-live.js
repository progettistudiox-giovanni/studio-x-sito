/* Modifica sul posto. Si attiva aprendo il sito con ?modifica nell'indirizzo (es. /?modifica#p-veio).
   I testi bilingui diventano scrivibili direttamente sulla pagina, con l'impaginazione vera; le didascalie compaiono
   sotto le immagini (sul sito pubblico si vedono solo nel visore). "Salva e pubblica" riscrive contenuti.js su GitHub
   con una chiave personale che resta in questo browser (la stessa di modifica.html). */
(function(){
const REPO='progettistudiox-giovanni/studio-x-sito',FILE='contenuti.js',RAMO='main';
const API='https://api.github.com/repos/'+REPO+'/contents/'+FILE;
const S=window.SITO,esc=U.esc;
let token='';try{token=localStorage.getItem('ghToken')||''}catch(e){}
let testa='',originale='';
const reg=[];

/* ── stile ── */
const st=document.createElement('style');st.textContent=`
.ed{outline:1px dashed #c9c9c9;outline-offset:2px;border-radius:2px;cursor:text;white-space:pre-wrap}
.ed:hover{outline-color:#888}.ed:focus{outline:1px solid #111;background:#fffbe6}
.ed:empty::before{content:'(vuoto)';color:#aaa}
.persona .bio{display:block!important;-webkit-line-clamp:unset!important;line-clamp:none!important;background:linear-gradient(to bottom,transparent 5lh,#fff1a8 5lh)}
.ed-bar .leg{background:#fff1a8;color:#111;border-radius:3px;padding:0 4px}
.ed-did{display:grid;gap:2px;margin-top:6px;font-size:13px;color:var(--grigio)}
.ed-did .ed{display:block}
.ed-did small{font-size:11px;color:#aaa}
.ed-bar{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:50;display:flex;flex-wrap:wrap;gap:8px;align-items:center;
  background:#111;color:#fff;border-radius:10px;padding:8px 10px;font:13px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.25);max-width:calc(100vw - 20px)}
.ed-bar button,.ed-bar a{font:inherit;color:#fff;background:transparent;border:1px solid #555;border-radius:6px;padding:4px 9px;cursor:pointer;text-decoration:none}
.ed-bar button:hover,.ed-bar a:hover{border-color:#fff}
.ed-bar .pri{background:#fff;color:#111;border-color:#fff}.ed-bar .pri:disabled{opacity:.4;cursor:default}
.ed-bar #ed-stato{color:#bbb;min-width:9em}.ed-bar #ed-stato.mod{color:#ffe45c}.ed-bar #ed-stato.ok{color:#7ee2a0}.ed-bar #ed-stato.err{color:#ff9b8f}
.ed-dlg{border:1px solid #ddd;border-radius:10px;max-width:560px;padding:20px;font:14px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
.ed-dlg::backdrop{background:rgba(0,0,0,.3)}.ed-dlg input{width:100%;border:1px solid #ddd;border-radius:6px;padding:8px;margin:8px 0;box-sizing:border-box}
.ed-dlg ol{padding-left:20px}.ed-dlg li{margin:4px 0}.ed-dlg .r{display:flex;gap:8px;justify-content:flex-end}
.ed-dlg button{border:1px solid #ddd;border-radius:6px;padding:6px 10px;background:#fff;cursor:pointer}.ed-dlg button.pri{background:#111;color:#fff;border-color:#111}
@media(max-width:700px){.ed-bar{bottom:8px;font-size:12px}}`;
document.head.appendChild(st);

/* ── testi scrivibili: comune.js chiama U.ed(oggetto {it,en}) quando la modifica è attiva ── */
U.ed=x=>{
  const l=U.lingua(),v=x[l]==null?'':String(x[l]);
  const id=reg.push([x,l])-1;
  return '<span class="ed" contenteditable="plaintext-only" spellcheck="true" data-ed="'+id+'" title="'+(l==='it'?'Italiano':'English')+'">'+esc(v)+'</span>';
};
document.addEventListener('input',e=>{const el=e.target.closest&&e.target.closest('.ed');if(!el)return;
  if(el.dataset.ed==null)return;const [o,l]=reg[+el.dataset.ed];o[l]=el.innerText.replace(/\n+$/,'');aggiorna()});
// I tasti e i clic dentro un testo servono a scrivere: non devono aprire immagini, cambiare pagina o scorrere.
const dentro=e=>e.target&&e.target.closest&&e.target.closest('.ed,.ed-dlg');
['keydown','keyup','keypress'].forEach(t=>window.addEventListener(t,e=>{if(!dentro(e))return;e.stopPropagation();
  if(t==='keydown'&&e.key==='Enter'&&e.target.closest('.ed')){e.preventDefault();e.target.closest('.ed').blur()}
  if(t==='keydown'&&e.key==='Escape')e.target.closest('.ed')&&e.target.closest('.ed').blur()},true));
['click','mouseup','pointerup'].forEach(t=>window.addEventListener(t,e=>{const el=e.target.closest&&e.target.closest('.ed');if(!el)return;e.stopPropagation();if(t==='click'&&el.closest('a'))e.preventDefault()},true));
// Incolla solo testo semplice.
document.addEventListener('paste',e=>{const el=e.target.closest&&e.target.closest('.ed');if(!el)return;e.preventDefault();
  document.execCommand('insertText',false,(e.clipboardData.getData('text/plain')||'').replace(/\s*\n\s*/g,' '))});

/* ── didascalie sotto le immagini della scheda ── */
function didascalie(){
  document.querySelectorAll('.scheda').forEach(a=>{
    const p=S.progetti.find(x=>x.id===a.dataset.p);if(!p)return;
    a.querySelectorAll('.col:not(.info) figure.it').forEach(f=>{
      if(f.nextElementSibling&&f.nextElementSibling.classList.contains('ed-did'))return;
      const i=p.immagini[+f.dataset.i];if(!i)return;const l=U.lingua(),k=l==='it'?3:4;
      const d=document.createElement('div');d.className='ed-did';
      d.innerHTML='<span class="ed" contenteditable="plaintext-only"></span><small>Didascalia '+(l==='it'?'IT':'EN')+' · '+esc(i[0])+' · sul sito si vede nel visore</small>';
      const ed=d.querySelector('.ed');ed.textContent=i[k]||'';
      // il riferimento all'immagine resta in memoria: niente indici da ricalcolare
      ed.addEventListener('input',ev=>{ev.stopPropagation();i[k]=ed.innerText.replace(/\n+$/,'');aggiorna()});
      f.after(d);
    });
  });
}
new MutationObserver(()=>didascalie()).observe(document.getElementById('app'),{childList:true,subtree:false});

/* ── barra ── */
const bar=document.createElement('div');bar.className='ed-bar';
bar.innerHTML='<b>Modifica</b><span class="leg" title="Nella home la biografia si legge fino a 5 righe; la parte in giallo si vede solo aprendo la freccia">giallo = oltre 5 righe</span><span id="ed-stato">Nessuna modifica</span><button type="button" id="ed-ph">Segnaposto: '+(S.mostraSegnaposto?'visibili':'nascosti')+'</button><button type="button" id="ed-ann">Annulla</button><button type="button" class="pri" id="ed-salva" disabled>Salva e pubblica</button><a id="ed-esci" href="#">Esci</a>';
document.body.appendChild(bar);
const $=id=>document.getElementById(id);
$('ed-esci').href=location.pathname+location.hash;
$('ed-esci').addEventListener('click',e=>{if(cambiato()&&!confirm('Ci sono modifiche non salvate. Uscire lo stesso?'))e.preventDefault();else window.onbeforeunload=null});
window.addEventListener('hashchange',()=>{$('ed-esci').href=location.pathname+location.hash});
$('ed-ph').onclick=()=>{S.mostraSegnaposto=!S.mostraSegnaposto;$('ed-ph').textContent='Segnaposto: '+(S.mostraSegnaposto?'visibili':'nascosti');U.ridisegna();aggiorna()};

/* ── salvataggio ── */
const b64dec=b=>new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\s/g,'')),c=>c.charCodeAt(0)));
const b64enc=t=>{const by=new TextEncoder().encode(t);let s='';for(let i=0;i<by.length;i+=0x8000)s+=String.fromCharCode.apply(null,by.subarray(i,i+0x8000));return btoa(s)};
const scrivi=()=>testa+'window.SITO = '+JSON.stringify(S,null,2)+';\n';
const cambiato=()=>!!testa&&scrivi()!==originale;
function stato(m,c){const s=$('ed-stato');s.textContent=m;s.className=c||''}
function aggiorna(){const c=cambiato();$('ed-salva').disabled=!c;if(c)stato('Modifiche non salvate','mod');else if($('ed-stato').className!=='ok')stato('Nessuna modifica')}
window.onbeforeunload=e=>{if(cambiato()){e.preventDefault();e.returnValue=''}};
async function daGitHub(){const r=await fetch(API+'?ref='+RAMO+'&t='+Date.now(),{headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json'},cache:'no-store'});
  if(!r.ok)throw Object.assign(new Error('GitHub '+r.status),{status:r.status});const j=await r.json();return {testo:b64dec(j.content),sha:j.sha}}
async function pubblica(){
  if(!token){dlg.showModal();return}
  $('ed-salva').disabled=true;stato('Salvataggio…');
  try{
    const g=await daGitHub();
    if(g.testo!==originale&&!confirm('contenuti.js è cambiato da quando hai aperto la pagina (forse una modifica fatta altrove). Salvando lo sostituisci con questa versione. Continuare?')){aggiorna();stato('Salvataggio annullato');return}
    const nuovo=scrivi();
    const r=await fetch(API,{method:'PUT',headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','Content-Type':'application/json'},
      body:JSON.stringify({message:'Modifiche ai testi dal sito (modifica sul posto)',content:b64enc(nuovo),sha:g.sha,branch:RAMO})});
    if(!r.ok){const j=await r.json().catch(()=>({}));throw Object.assign(new Error(j.message||('GitHub '+r.status)),{status:r.status})}
    originale=nuovo;stato('Salvato. Online tra circa un minuto.','ok');aggiorna();
  }catch(e){
    if(e.status===401||e.status===403||e.status===404){try{localStorage.removeItem('ghToken')}catch(_){}token='';stato('Chiave GitHub non valida: ricollegala','err')}
    else stato('Errore: '+e.message,'err');
    $('ed-salva').disabled=false;
  }
}
$('ed-salva').onclick=pubblica;
$('ed-ann').onclick=()=>{if(!cambiato()||confirm('Annullare tutte le modifiche non salvate?')){window.onbeforeunload=null;location.reload()}};

const dlg=document.createElement('dialog');dlg.className='ed-dlg';
dlg.innerHTML='<h3 style="margin-top:0">Collegare GitHub (una volta sola)</h3><p>Per pubblicare serve una chiave di GitHub, che resta solo in questo browser.</p><ol>'+
 '<li>Entra su GitHub con l\'account dello studio <b>progettistudiox-giovanni</b>.</li>'+
 '<li>Apri <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">Fine-grained token → Generate new token</a>.</li>'+
 '<li><i>Repository access</i>: <b>Only select repositories</b> → <code>studio-x-sito</code>.</li>'+
 '<li><i>Repository permissions</i> → <b>Contents: Read and write</b>.</li><li>Genera, copia la chiave e incollala qui.</li></ol>'+
 '<input type="password" id="ed-tok" placeholder="github_pat_…" autocomplete="off"><div class="r"><button type="button" id="ed-tno">Annulla</button><button type="button" class="pri" id="ed-tok-ok">Salva chiave e pubblica</button></div>';
document.body.appendChild(dlg);
$('ed-tno').onclick=()=>dlg.close();
$('ed-tok-ok').onclick=()=>{const v=$('ed-tok').value.trim();if(!v)return;token=v;try{localStorage.setItem('ghToken',v)}catch(e){}dlg.close();pubblica()};

/* ── avvio: legge l'intestazione di contenuti.js e ridisegna con i testi scrivibili ── */
fetch(FILE+'?t='+Date.now(),{cache:'no-store'}).then(r=>r.text()).then(t=>{
  const k=t.indexOf('window.SITO = ');if(k<0)throw new Error('formato non riconosciuto');
  testa=t.slice(0,k);originale=t;
  if(scrivi()!==t)originale=scrivi(); // file scritto a mano: il confronto parte dalla versione riformattata
  U.ridisegna();didascalie();aggiorna();
}).catch(e=>stato('Impossibile leggere contenuti.js: '+e.message,'err'));
})();
