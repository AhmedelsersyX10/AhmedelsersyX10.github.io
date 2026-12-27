const root = document.documentElement;
const $ = (selector) => document.querySelector(selector);
const bilingual = [...document.querySelectorAll('[data-en]')];
bilingual.forEach(el => el.dataset.ar = el.textContent);
let products = [];
let filter = 'all';
const pref = (key) => { try {return localStorage.getItem('alathar_'+key)} catch {return null} };
function save(key,value) {try {localStorage.setItem('alathar_'+key,value)} catch { /* private mode */ }}
const pick = (ar,en) => root.lang === 'ar' ? ar : en;
function render() {
  const cards = [], legal = [];
  for (const app of products) {
    const description = pick(...app.description);
    const name = app[root.lang];
    const detail = './'+app.id+'/';
    const privacy = ['billcraft','spendly'].includes(app.id) ? 'privacy-policy.html' : 'privacy.html';
    legal.push('<div class="row"><strong>'+name+'</strong><a href="'+detail+privacy+'">'+pick('الخصوصية','Privacy')+'</a><a href="'+detail+'terms.html">'+pick('الشروط','Terms')+'</a></div>');
    if (app.status === 'client') {
      $('#caseCopy').textContent = description;
      continue;
    }
    const stage = app.status === 'testing' ? 'testing' : 'live';
    if (filter !== 'all' && stage !== filter) continue;
    const label = stage === 'live' ? pick('متاح الآن','Available now') : pick('قيد الاختبار','In testing');
    cards.push('<a class="card arrow" href="'+detail+'"><img width="60" height="60" src="assets/icons/'+app.id+'.webp" alt=""><div><h3>'+name+'</h3><span class="status '+stage+'">'+label+'</span></div><p>'+description+'</p></a>');
  }
  $('#catalog').innerHTML = cards.join('');
  $('#legal').innerHTML = legal.join('');
}
function theme(value) {
  const dark = value === 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  $('#theme').setAttribute('aria-label', dark ? pick('الوضع الفاتح','Light mode') : pick('الوضع الداكن','Dark mode'));
  $('#theme svg').innerHTML = dark ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>' : '<path d="M21 13A9 9 0 0 1 11 3a9.1 9.1 0 1 0 10 10Z"/>';
}
const arabicTitle = document.title;
function language(value) {
  root.lang = value === 'en' ? 'en' : 'ar';
  root.dir = pick('rtl','ltr');
  document.title = pick(arabicTitle,'Elsersy Labs | Mobile apps and digital products');
  bilingual.forEach(el => el.textContent = el.dataset[root.lang]);
  $('#lang').setAttribute('aria-label',pick('English','العربية'));
  $('#menu').setAttribute('aria-label',pick('القائمة','Menu'));
  $('#portfolio').href = 'https://ahmedelsersyx10.github.io/my_portfolio/?lang='+root.lang;
  $('#chat').href = 'https://wa.me/201023324677?text='+encodeURIComponent(pick('مرحبًا أحمد، أود مناقشة مشروع مع Elsersy Labs.','Hello Ahmed, I’d like to discuss a project with Elsersy Labs.'));
  for(const el of document.querySelectorAll('.device img,#pharma')){
    const src = el.getAttribute('src');
    if(!src.startsWith('data:')) el.src = src.replace(/([/-])(ar|en)([/.])/,'$1'+root.lang+'$3');
  }
  theme(root.dataset.theme);
  render();
}
function menu(open=false){
  $('#nav').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',String(open));
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('#nav').classList.contains('open')){menu();$('#menu').focus()}});
$('#theme').onclick=()=>{theme(root.dataset.theme==='dark'?'light':'dark'); save('theme',root.dataset.theme)};
$('#lang').onclick=()=>{
  language(pick('en','ar')); save('lang',root.lang);
  if (location.search.includes('lang=')) {
    const url=new URL(location.href);url.searchParams.set('lang',root.lang); history.replaceState(null,'',url);
  }
};
document.querySelectorAll('[data-filter]').forEach(btn=>btn.onclick=()=>{
  filter=btn.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
  render();
});
for(let i=0;i<94;i++){
  const t=i/93;
  const line=document.createElementNS('http://www.w3.org/2000/svg','path');
  line.setAttribute('d','M0 '+(288+235*t)+' C 280 '+(710-630*t)+' 455 '+(-320+800*t)+' 676 '+(202+250*t)+' S 943 '+(450-305*t)+' 1040 '+(220+165*t));
  line.setAttribute('opacity',.18+.69*Math.sin(Math.PI*t));
  line.setAttribute('stroke-width',1.4);
  $('#threads').append(line);
}
theme(pref('theme'));
language(new URLSearchParams(location.search).get('lang')||pref('lang'));
if(location.hash==='#directory')$('#directory').open=true;
fetch('assets/catalog.json').then(r=>r.json()).then(data=>{products=data;render()}).catch(()=>{
  $('#catalog').innerHTML='<a href="./ghaith/">غيث المسلم</a><a href="./snapsave/">SnapSave</a>';
});
