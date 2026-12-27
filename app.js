const $=i=>document.getElementById(i),say=t=>$('msg').textContent=t;
const LIB='https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.6';
let dir='id-en',lib;const loaded={};
const sw='serviceWorker'in navigator?navigator.serviceWorker.register('sw.js').then(()=>new Promise(r=>{
if(navigator.serviceWorker.controller)r();else navigator.serviceWorker.addEventListener('controllerchange',()=>r(),{once:true})})):Promise.reject(Error('no sw'));
sw.catch(()=>say('Mode offline butuh aplikasi dibuka lewat alamat https, bukan langsung dari file.'));
async function model(d){await sw;lib??=await import(LIB);
loaded[d]??=lib.pipeline('translation','Xenova/opus-mt-'+d,{dtype:'q8',session_options:{extra:{session:{disable_quant_qdq:'1'}}},
progress_callback:p=>{if(p.status==='progress')say(`Mengunduh ${d}: ${p.file} ${Math.round(p.progress)}%`)}});
try{return await loaded[d]}catch(e){delete loaded[d];throw e}}
async function run(button,task){$('go').disabled=$('prep').disabled=$('dir').disabled=true;
try{await task()}catch(e){console.error(e);say('Gagal. Untuk unduhan pertama pastikan internet aktif. ('+e.message+')')}
$('go').disabled=$('prep').disabled=$('dir').disabled=false}
$('dir').onclick=()=>{dir=dir==='id-en'?'en-id':'id-en';$('dir').textContent=dir==='id-en'?'Indonesia → Inggris ⇄':'Inggris → Indonesia ⇄';
if($('out').value){$('src').value=$('out').value;$('out').value=''}};
$('prep').onclick=()=>run('prep',async()=>{await navigator.storage?.persist?.();await model('id-en');await model('en-id');say('Siap dipakai offline. Coba matikan internet lalu terjemahkan.')});
$('go').onclick=()=>run('go',async()=>{const text=$('src').value.trim();if(!text)return say('Teksnya masih kosong.');
say('Menyiapkan model…');const t=await model(dir);say('Menerjemahkan…');const lines=[];
for(const line of text.split('\n')){const parts=line.match(/[^.!?]+[.!?]*/g)||[],res=[];
for(const s of parts)if(s.trim()){const [o]=await t(s.trim());res.push(o.translation_text)}lines.push(res.join(' '))}
$('out').value=lines.join('\n');say('Selesai.')});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('out').value);say('Disalin.')}catch{$('out').select();say('Salin manual teks yang dipilih.')}};
