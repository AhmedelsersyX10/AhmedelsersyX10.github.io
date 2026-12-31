const root = document.documentElement;
const $ = (selector) => document.querySelector(selector);
const bilingual = [...document.querySelectorAll('[data-en]')];
bilingual.forEach(el => el.dataset.ar = el.textContent);
let products = [{"id": "ghaith", "ar": "غيث المسلم", "en": "Ghaith Muslim", "status": "play", "url": "https://play.google.com/store/apps/details?id=com.ghaith.muslim.app", "description": ["القرآن والأذكار ومواقيت الصلاة في مكان واحد.", "Prayer times, Quran reading and daily remembrance."], "icon": "/assets/icons/ghaith.webp", "images": {"ar": "/assets/screenshots/ghaith/ar/01.webp", "en": "/assets/screenshots/ghaith/en/01.webp"}}, {"id": "snapsave", "ar": "SnapSave", "en": "SnapSave", "status": "github", "url": "https://ahmedelsersyx10.github.io/snapsave-releases/", "description": ["احفظ ملفات الصوت والفيديو وشغّلها على جهازك.", "Save video and audio for offline playback."], "icon": "/assets/icons/snapsave.webp", "images": {"ar": "/assets/screenshots/snapsave/ar/01.webp", "en": "/assets/screenshots/snapsave/en/01.webp"}}, {"id": "spendly", "ar": "Spendly", "en": "Spendly", "status": "testing", "description": ["تتبّع مصروفاتك وحدّد ميزانية لكل فئة.", "Track expenses and set a budget for each category."], "icon": "/assets/icons/spendly.webp", "images": {"ar": "/assets/screenshots/spendly/ar/01.webp", "en": "/assets/screenshots/spendly/en/01.webp"}}, {"id": "itqan", "ar": "إتقان", "en": "Itqan", "status": "testing", "description": ["سمّع الآيات بصوتك وراجع أخطاء الحفظ دون إنترنت.", "Recite aloud and review memorization mistakes offline."], "icon": "/assets/icons/itqan.webp", "images": {"ar": "/assets/screenshots/itqan/ar/01.webp", "en": "/assets/screenshots/itqan/en/01.webp"}}, {"id": "ayaat", "ar": "آيات", "en": "Ayaat", "status": "testing", "description": ["اقرأ المصحف وتصفّح التفاسير وتابع ختمتك.", "Read the Quran with commentary and track your progress."], "icon": "/assets/icons/ayaat.webp", "images": {"ar": "/assets/screenshots/ayaat/ar/01.webp", "en": "/assets/screenshots/ayaat/en/01.webp"}}, {"id": "atheer", "ar": "أثير", "en": "Atheer", "status": "testing", "description": ["استمع إلى تلاوات قرّائك المفضّلين دون اتصال.", "Listen to your favorite Quran reciters offline."], "icon": "/assets/icons/atheer.webp", "images": {"ar": "/assets/screenshots/atheer/ar/01.webp", "en": "/assets/screenshots/atheer/en/01.webp"}}, {"id": "focusloop", "ar": "FocusLoop", "en": "FocusLoop", "status": "testing", "description": ["نظّم جلسات التركيز وتابع عاداتك اليومية.", "Plan focus sessions and build daily habits."], "icon": "/assets/icons/focusloop-v2.webp", "images": {"ar": "/assets/screenshots/focusloop/ar/01.webp", "en": "/assets/screenshots/focusloop/en/01.webp"}}, {"id": "billcraft", "ar": "BillCraft", "en": "BillCraft", "status": "testing", "description": ["أنشئ فواتير وعروض أسعار بصيغة PDF.", "Create PDF invoices, estimates and receipts."], "icon": "/assets/icons/billcraft.webp", "images": {"ar": "/assets/screenshots/billcraft/ar/01.webp", "en": "/assets/screenshots/billcraft/en/01.webp"}}, {"id": "vidzip", "ar": "VidZip", "en": "VidZip", "status": "testing", "description": ["اضغط الفيديو بالحجم المطلوب واستخرج الصوت.", "Compress videos to a target size or extract audio."], "icon": "/assets/icons/vidzip.webp", "images": {"ar": "/assets/screenshots/vidzip/ar/01.webp", "en": "/assets/screenshots/vidzip/en/01.webp"}}, {"id": "snappdf", "ar": "SnapPDF", "en": "SnapPDF", "status": "testing", "description": ["امسح المستندات وادمج ملفات PDF واضغطها.", "Scan documents, merge files and compress PDFs."], "icon": "/assets/icons/snappdf.webp", "images": {"ar": "/assets/screenshots/snappdf/ar/01.webp", "en": "/assets/screenshots/snappdf/en/01.webp"}}, {"id": "playbox", "ar": "PlayBox", "en": "PlayBox", "status": "testing", "description": ["مجموعة ألعاب وألغاز قصيرة تعمل دون إنترنت.", "A collection of quick games and puzzles to play offline."], "icon": "/assets/icons/playbox.webp", "images": {"ar": "/assets/screenshots/playbox/ar/01.webp", "en": "/assets/screenshots/playbox/en/01.webp"}}, {"id": "qrshield", "ar": "QRShield", "en": "QRShield", "status": "testing", "description": ["امسح رموز QR والباركود بأمان مع فحص الروابط واستوديو بطاقات الواي فاي.", "Safe QR & barcode scanner with link shield, batch CSV and Wi-Fi cards."], "icon": "/assets/icons/qrshield.webp", "banners": {"ar": "/assets/media/qrshield-feature-ar.webp", "en": "/assets/media/qrshield-feature-en.webp"}}, {"id": "chromacraft", "ar": "ChromaCraft", "en": "ChromaCraft", "status": "testing", "description": ["محرر صور دون إنترنت: كتابة عربية بالتشكيل، وصفات ودفعات، كولاج، وعزل خلفية محلي.", "Offline photo editor with Arabic typography, recipes, batch edits, collage and on-device cutout."], "icon": "/assets/icons/chromacraft.webp", "banners": {"ar": "/assets/media/chromacraft-feature-ar.webp", "en": "/assets/media/chromacraft-feature-en.webp"}}, {"id": "indexpharma", "ar": "إندكس فارما", "en": "Index Pharma", "status": "client", "description": ["منصة صيدلية تتيح للعميل اختيار الفرع، والبحث في المخزون، ورفع الوصفة، ثم متابعة الطلب من هاتفه.", "A pharmacy ordering app where customers choose a branch, check stock, upload prescriptions and track orders."], "icon": "/assets/icons/indexpharma.webp", "images": {"ar": "/assets/screenshots/indexpharma/ar/01.webp", "en": "/assets/screenshots/indexpharma/en/01.webp"}, "banners": {"ar": "/assets/media/indexpharma-feature-ar.webp", "en": "/assets/media/indexpharma-feature-en.webp"}}];
let filter = 'all';
const pref = (key) => { try {return localStorage.getItem('elsersylabs_'+key)} catch {return null} };
function save(key,value) {try {localStorage.setItem('elsersylabs_'+key,value)} catch { /* private mode */ }}
const pick = (ar,en) => root.lang === 'ar' ? ar : en;
function render() {
  const cards = [], legal = [];
  for (const app of products) {
    const description = pick(...app.description);
    const name = app[root.lang];
    const detail = './'+app.id+'/';
    const privacy = ['billcraft','spendly'].includes(app.id) ? 'privacy-policy.html' : 'privacy.html';
    legal.push('<div class="row"><strong>'+name+'</strong><a href="/' + app.id + '/' +privacy+'">'+pick('الخصوصية','Privacy')+'</a><a href="/' + app.id + '/terms.html">'+pick('الشروط','Terms')+'</a></div>');
    if (app.status === 'client') {
      $('#caseCopy').textContent = description;
      continue;
    }
    const stage = app.status === 'testing' ? 'testing' : 'live';
    if (filter !== 'all' && stage !== filter) continue;
    const label = stage === 'live' ? pick('متاح الآن','Available now') : pick('قيد الاختبار','In testing');
    cards.push('<a class="card arrow" href="'+detail+'"><img width="60" height="60" src="' + app.icon + '" alt=""><div><h3>'+name+'</h3><span class="status '+stage+'">'+label+'</span></div><p>'+description+'</p></a>');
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

  for (const id of ['focusloop','spendly']) {
    const item=products.find(a=>a.id===id);
    document.querySelector('.device img[alt="'+item.en+'"]').src=item.images[root.lang];
  }
  $('#pharma').src=products.find(a=>a.id==='indexpharma').banners[root.lang];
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

let seed=415;
const rand=()=> (seed=seed*16807%2147483647)/2147483647;
let art='';
for(let i=0;i<530;i++){
 const a=rand()*Math.PI*2,r=190+rand()*235;
 art+='<circle cx="'+(400+r*Math.cos(a))+'" cy="'+(340+r*Math.sin(a)*.8)+'" r="'+(.23+rand()*1.14)+'" fill="#ffcf84" opacity="'+rand()*.85+'"/>';
}
for(let i=0;i<53;i++){
 art+='<ellipse cx="400" cy="340" rx="'+(326+i*1.28)+'" ry="'+(140+i*1.15)+'" transform="rotate('+(-32+i*.39)+' 400 340)" stroke="url(#metal)" stroke-width="'+(i%13===0?1.5:.7)+'" opacity="'+(.15+.75*Math.pow(Math.cos(i*.12),6))+'"/>';
}
for(const [x,y] of [[95,469],[657,157],[741,316],[153,246]]){
 art+='<circle cx="'+x+'" cy="'+y+'" r="23" fill="url(#spark)"/><circle cx="'+x+'" cy="'+y+'" r="3" fill="#fff4ce"/>';
}
$('#threads').innerHTML=art;
theme(pref('theme')||'dark');
language(new URLSearchParams(location.search).get('lang')||pref('lang'));
if(location.hash==='#directory')$('#directory').open=true;

