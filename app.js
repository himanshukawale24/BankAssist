import {copy,services,faqs,matchServices} from './data.js';
const $=id=>document.getElementById(id);
let lang='en',selected=null,route=null,screen='home',checked=new Set(),counter=0,token=null,results=null,query='',notice='',speaking=false;
const t=(v)=>typeof v==='string'?(copy[v]?.[lang]??v):v[lang];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(text,action,cls='button')=>'<button class="'+cls+'" data-action="'+action+'">'+esc(text)+'</button>';
const serviceCard=s=>'<button class="service" data-action="service:'+s.id+'"><span class="symbol" aria-hidden="true">'+s.icon+'</span><span>'+esc(t(s.name))+'</span><span class="chevron" aria-hidden="true">›</span></button>';
const panel=(body)=>'<section class="panel">'+body+'</section>';
const progress=(stage)=>'<ol class="progress">'+['choose','docs','token'].map((x,i)=>'<li '+(i===stage?'aria-current="step"':'')+' class="'+(i<=stage?'active':'')+'"><span>'+(i+1)+'</span>'+esc(t(x))+'</li>').join('')+'</ol>';
const heading=(title,sub='')=>'<div class="heading"><h1 tabindex="-1">'+esc(title)+'</h1>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div>';
const nav=()=>'<div class="nav">'+btn('← '+t('back'),'home','link')+btn(t('read'),'voice','secondary')+'</div>';
function home(){return '<section class="hero"><div class="hero-copy">'+heading(t('welcome'),t('intro'))+'<form id="searchForm"><label for="query">'+esc(t('search'))+'</label><div class="search"><input id="query" maxlength="160" autocomplete="off" placeholder="'+esc(t('placeholder'))+'" value="'+esc(query)+'"><button class="button" type="submit">'+esc(t('send'))+' <span aria-hidden="true">→</span></button></div></form>'+btn(t('help'),'help','hero-help')+'</div><div class="hero-visual" aria-hidden="true"><div class="bank-art"><div class="roof"></div><div class="pillars"><i></i><i></i><i></i><i></i></div><div class="base"></div></div><div class="floating-check">✓</div></div></section>'+
(results?panel('<h2>'+esc(t(results.length?'matches':'noMatch'))+'</h2><div class="grid">'+results.map(serviceCard).join('')+'</div>'):'')+
'<section class="section"><h2>'+esc(t('quick'))+'</h2><div class="grid quick">'+['withdraw','deposit','account','block','passbook','loan'].map(id=>serviceCard(services.find(s=>s.id===id))).join('')+'</div></section>'+
'<section class="section"><h2>'+esc(t('all'))+'</h2><div class="grid">'+services.map(serviceCard).join('')+'</div></section>'+
'<section class="section faq"><h2>'+esc(t('faq'))+'</h2>'+faqs.map(([q,a])=>'<details><summary>'+esc(t(q))+'</summary><p>'+esc(t(a))+'</p></details>').join('')+'</section>'}
function service(){
const title=t(selected.name);
return nav()+heading(title)+progress(0)+
(selected.id==='block'?'<div class="urgent" role="alert">'+esc(t('urgent'))+'</div>':'')+
panel('<h2>'+esc(t('choose'))+'</h2><div class="routes"><button class="route" data-action="branch"><span class="symbol" aria-hidden="true">▥</span><strong>'+esc(t('branch'))+'</strong><span>'+esc(t('branchDesc'))+'</span><span class="chevron">→</span></button>'+(selected.digital?'<button class="route" data-action="digital"><span class="symbol" aria-hidden="true">◎</span><strong>'+esc(t('digital'))+'</strong><span>'+esc(t('digitalDesc'))+'</span><span class="chevron">→</span></button>':'')+'</div>')}
function guidance(){
return nav()+heading(t(selected.name),t(route==='branch'?'branch':'digital'))+progress(1)+(selected.id==='block'?'<div class="urgent">'+esc(t('urgent'))+'</div>':'')+
(route==='digital'?panel('<h2>'+esc(t('steps'))+'</h2><p>'+esc(t('digitalGuide'))+'</p>'):'<div class="guide-grid">'+panel('<h2>'+esc(t('docs'))+'</h2><p class="muted">'+esc(t('verify'))+'</p><div class="checklist">'+selected.docs.map((doc,i)=>'<label><input type="checkbox" data-doc="'+i+'" '+(checked.has(i)?'checked':'')+'><span>'+esc(t(doc))+'</span></label>').join('')+'</div>')+
panel('<h2>'+esc(t('steps'))+'</h2><ol class="steps">'+selected.steps.map(s=>'<li>'+esc(t(s))+'</li>').join('')+'</ol>')+'</div>')+
'<div class="actions">'+btn('← '+t('routeBack'),'choose','secondary')+btn(t(route==='branch'?'ready':'finish'),route==='branch'?'counter':'finish')+'</div>'}
function counterScreen(){
return nav()+heading(t(selected.name))+progress(2)+panel('<p class="muted">'+esc(t('sample'))+'</p><div class="station"><div><p>'+esc(t('counter'))+'</p><strong>'+selected.counter+'</strong></div><div><p>'+esc(t('wait'))+'</p><strong>'+selected.wait+' '+esc(t('mins'))+'</strong></div></div>'+(token?'<div class="ticket"><small>'+esc(t('token'))+'</small><strong>'+token+'</strong><p>'+esc(t('issued'))+'</p></div>':btn(t('issue'),'issue')))+
'<div class="actions">'+btn('← '+t('docs'),'guide','secondary')+btn(t('finish'),'finish')+'</div>'}
function render(focus=false){
document.documentElement.lang=lang;
document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
$('screen').innerHTML=screen==='home'?home():screen==='service'?service():screen==='guidance'?guidance():counterScreen();
$('notice').textContent=notice?t(notice):'';
if(focus){window.scrollTo({top:0,behavior:'instant'});$('screen').querySelector('h1')?.focus();}
}
function cancelSpeech(){if('speechSynthesis' in window)window.speechSynthesis.cancel();speaking=false;}
function goHome(message=''){cancelSpeech();selected=null;route=null;screen='home';checked.clear();token=null;results=null;query='';notice=message;render(true)}
function chooseService(id){cancelSpeech();selected=services.find(s=>s.id===id);route=null;checked.clear();token=null;notice='';screen='service';render(true)}
$('screen').addEventListener('click',e=>{
const b=e.target.closest('button[data-action]');if(!b)return;
const a=b.dataset.action;
if(a.startsWith('service:'))return chooseService(a.split(':')[1]);
if(a==='home')return goHome();
if(a==='help'){notice='helpBody';$('notice').textContent=t(notice);$('notice').scrollIntoView({block:'nearest'});return}
if(a==='voice'){
if(speaking){cancelSpeech();b.textContent=t('read');return}
if(!('speechSynthesis' in window)){notice='voiceFail';$('notice').textContent=t(notice);return}
let locale={en:'en-IN',hi:'hi-IN',mr:'mr-IN'}[lang];let voices=speechSynthesis.getVoices();let v=voices.find(v=>v.lang.toLowerCase().startsWith(lang));
if(!v){notice='voiceFail';$('notice').textContent=t(notice);return}
let u=new SpeechSynthesisUtterance($('screen').innerText);u.lang=locale;u.voice=v;u.rate=.88;u.onend=()=>{speaking=false;b.textContent=t('read')};u.onerror=()=>{speaking=false;b.textContent=t('read');$('notice').textContent=t('voiceFail')};speaking=true;b.textContent=t('stop');speechSynthesis.speak(u);return}
cancelSpeech();notice='';
if(a==='branch'||a==='digital'){route=a;checked.clear();token=null;screen='guidance'}
else if(a==='choose'){screen='service';route=null;token=null;checked.clear()}
else if(a==='counter'){screen='counter'}
else if(a==='guide'){screen='guidance'}
else if(a==='issue'){if(!token)token='D-'+String(++counter).padStart(3,'0')}
else if(a==='finish')return goHome('done');
render(a!=='issue');
});
$('screen').addEventListener('change',e=>{if(e.target.matches('[data-doc]')){let i=Number(e.target.dataset.doc);e.target.checked?checked.add(i):checked.delete(i)}});
$('screen').addEventListener('input',e=>{if(e.target.id==='query')query=e.target.value});
$('screen').addEventListener('submit',e=>{
if(e.target.id!=='searchForm')return;e.preventDefault();notice='';
if(!query.trim()){notice='empty';render();$('query').focus();return}
if(/\d{4,}|\b(?:otp|cvv)\s*[:=]?\s*\d/i.test(query)){query='';results=null;notice='privacy';render();return}
results=matchServices(query);query='';
if(results.length===1)return chooseService(results[0].id);
render();$('screen').querySelector('.panel h2')?.scrollIntoView({block:'center'});
});
$('language').addEventListener('change',e=>{cancelSpeech();lang=e.target.value;render()});
$('senior').addEventListener('change',e=>document.documentElement.classList.toggle('large',e.target.checked));
$('dark').addEventListener('change',e=>document.documentElement.classList.toggle('dark',e.target.checked));
$('reset').addEventListener('click',()=>{lang='en';$('language').value=lang;$('senior').checked=$('dark').checked=false;document.documentElement.classList.remove('large','dark');goHome('resetDone')});
document.querySelector('.brand').addEventListener('click',e=>{e.preventDefault();goHome()});
render();
