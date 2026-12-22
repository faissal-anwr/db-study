/* موقع مذاكرة قواعد البيانات — منطق العرض كله في هذا الملف */
(function () {
'use strict';

const CHS = DB.chs.slice().sort((a, b) => a.no - b.no);
const byId = {}; CHS.forEach(c => byId[c.id] = c);
const FIGS = window.FIG || {};

const KIND = { def: 'عرّف', list: 'عدّد', diff: 'الفرق بين', draw: 'ارسم', explain: 'اشرح', er: 'ارسم مخطط ER', ra: 'جبر علائقي', sql: 'اكتب SQL', nf: 'التطبيع', tf: 'صح وخطأ' };
const KORDER = ['def', 'list', 'diff', 'draw', 'er', 'explain', 'ra', 'sql', 'nf', 'tf'];
const PL = { 3: 'متوقع بقوة', 2: 'محتمل', 1: 'احتمال ضعيف' };
const IL = { 3: 'مهم جدًا', 2: 'مهم', 1: 'للفهم فقط', 0: 'تجاوز' };
const BL = { 1: 'نص الكتاب كما هو', 2: 'كلمات الكتاب نفسها، مختصرة' };

/* ---------- الحالة المحفوظة ---------- */
let S = { theme: 'light', lang: 'en', imp: false, fs: null, done: {}, last: null, lastIn: {} };
try { Object.assign(S, JSON.parse(localStorage.getItem('dbstudy') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('dbstudy', JSON.stringify(S)); } catch (e) {} };

/* ---------- أدوات النص ---------- */
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const bold = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const sub = s => s.replace(/_\{([^}]*)\}/g, '<sub>$1</sub>'); // σ_{Dno=5} ← الشرط تحت الرمز كما يُكتب في الجبر العلائقي
const arw = window.ARW; // من core.js
const E = s => sub(bold(esc(s)));     // نص إنجليزي
const T = s => arw(bold(esc(s)));     // نص عربي عادي
const H = s => arw(bold(String(s || ''))); // نص عربي فيه وسوم
const pad = n => String(n).padStart(2, '0');
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

/* ---------- عناصر ثابتة ---------- */
const main = $('#main'), side = $('#side'), wrap = $('.wrap');

function applyPrefs() {
  document.documentElement.classList.toggle('dark', S.theme === 'dark');
  if (S.fs) document.documentElement.style.setProperty('--fs', S.fs);
  $$('#langSeg button').forEach(b => b.classList.toggle('on', b.dataset.l === S.lang));
  $('#bImp').classList.toggle('on', !!S.imp);
}

function tabs(cur) {
  $('#tabs').innerHTML = CHS.map(c => `<a href="#/${c.id}" class="${c.id === cur ? 'on' : ''}" title="${esc(c.t)}">${c.tab}<span class="sub">${esc(c.short || '')}</span></a>`).join('');
}

/* ---------- الصفحة الرئيسية ---------- */
function home() {
  tabs(null); wrap.classList.add('home'); side.innerHTML = '';
  const last = S.last && S.last.split('/');
  const lc = last && byId[last[0]];
  const ls = lc && lc.slides.find(s => s.n == last[1]);
  main.innerHTML = `
  <section class="hero">
    <h1>ذاكر السلايدات نفسها… وافهم كل سطر</h1>
    <p>كل شابتر هنا بنفس ترتيب سلايدات الدكتور. تحت كل سلايد: الترجمة الحرفية، شرح واضح بالعربي، وماذا تكتب لو جاء منه سؤال في الاختبار.</p>
    <div class="how">
      <div><b>اضغط أي سطر</b>يتحول للعربي، واضغط مرة ثانية يرجع. أو اختر «عربي» من فوق للصفحة كلها.</div>
      <div><b>النقطة الملونة</b>بجانب كل سلايد: <span style="color:var(--i3)">●</span> مهم جدًا، <span style="color:var(--i2)">●</span> مهم، <span style="color:var(--i1)">●</span> للفهم فقط.</div>
      <div><b>«في الاختبار»</b>نوع السؤال، احتمال مجيئه ولماذا، والجواب بإنجليزي سهل تكتبه.</div>
      <div><b>مراجعة الاختبار</b>صفحة لكل شابتر تجمع كل التعاريف والقوائم والفروق والرسومات في مكان واحد.</div>
    </div>
    ${ls ? `<a class="resume" href="#/${lc.id}/${ls.n}">كمّل من حيث وقفت: ${lc.tab} · سلايد ${ls.n}</a>` : ''}
  </section>
  <div class="grid">${CHS.map(c => {
    const tot = c.slides.length, imp = c.slides.filter(s => s.i >= 2).length;
    const qn = c.slides.reduce((a, s) => a + (s.q ? s.q.length : 0), 0);
    const dn = c.slides.filter(s => S.done[c.id + ':' + s.n]).length;
    return `<a class="cc" href="#/${c.id}">
      <div class="tg"><span>${c.tab}</span><small>${tot} سلايد</small></div>
      <h3>${esc(c.t)}</h3><div class="ar">${T(c.ta)}</div>
      <p>${H(c.intro || '')}</p>
      <div class="prog"><i style="width:${Math.round(dn / tot * 100)}%"></i></div>
      <div class="st"><span>المهم: <b>${imp}</b></span><span>أسئلة متوقعة: <b>${qn}</b></span><span>ذاكرت: <b>${dn}/${tot}</b></span></div>
    </a>`;
  }).join('')}</div>`;
  scrollTo(0, 0);
}

/* ---------- القائمة الجانبية ---------- */
function sideBar(ch, cur) {
  const tot = ch.slides.length, dn = ch.slides.filter(s => S.done[ch.id + ':' + s.n]).length;
  side.innerHTML = `
  <div class="sch"><div class="k">${ch.tab} · ${tot} سلايد</div><h3>${esc(ch.t)}</h3><div class="ar">${T(ch.ta)}</div>
    <div class="prog"><i style="width:${Math.round(dn / tot * 100)}%"></i></div><div class="pl">ذاكرت ${dn} من ${tot}</div>
    <a class="rvbtn ${cur === 'review' ? 'on' : ''}" href="#/${ch.id}/review">مراجعة الاختبار لهذا الشابتر</a></div>
  <ul class="sl">${ch.slides.filter(s => !S.imp || s.i >= 2 || s.n === cur).map(s => `
    <li><a href="#/${ch.id}/${s.n}" class="i${s.i} ${s.n === cur ? 'on' : ''} ${S.done[ch.id + ':' + s.n] ? 'done' : ''}">
      <span class="n">${s.n}</span><span class="tt"><span>${esc(s.t)}</span><small>${T(s.ta)}</small></span><span class="d i${s.i}"></span></a></li>`).join('')}
  </ul>
  <div class="legend"><span><i class="d i3"></i>مهم جدًا</span><span><i class="d i2"></i>مهم</span><span><i class="d i1"></i>للفهم</span><span><i class="d i0"></i>تجاوز</span></div>`;
  const on = $('.sl a.on', side); if (on) on.scrollIntoView({ block: 'nearest' });
}

/* ---------- السؤال وجوابه ---------- */
function answerHTML(q) {
  let h = '';
  if (q.b) h += `<span class="lbl">${BL[q.b]}</span>`;
  if (q.tb) h += `<table class="cmp"><tr>${q.tb[0].map(c => `<th>${E(c)}</th>`).join('')}</tr>${q.tb.slice(1).map(r => `<tr>${r.map(c => `<td>${E(c)}</td>`).join('')}</tr>`).join('')}</table>`;
  if (q.a) h += q.a.split('\n').map(l => l.startsWith('- ') ? `<div class="ln li">${E(l.slice(2))}</div>` : `<div class="ln">${E(l)}</div>`).join('');
  if (q.code) h += `<pre class="cd">${sub(esc(q.code))}</pre>`;
  return h ? `<div class="ans">${h}</div>` : '';
}
function qHTML(q, link) {
  return `<div class="qi">
    <div class="qh"><span class="chip k">${KIND[q.k] || q.k}</span>${q.p ? `<span class="chip p${q.p}">${PL[q.p]}</span>` : ''}${q.w ? `<span class="why">${T(q.w)}</span>` : ''}${link || ''}</div>
    <div class="qq">${E(q.q)}${q.qa ? `<span class="qa">${T(q.qa)}</span>` : ''}</div>
    ${answerHTML(q)}
    ${q.aa ? `<div class="aa">${T(q.aa)}</div>` : ''}
    ${q.fig && FIGS[q.fig] ? `<div class="qfig">${FIGS[q.fig]()}</div>` : ''}
    ${q.tip ? `<div class="tip">${H(q.tip)}</div>` : ''}
  </div>`;
}

/* ---------- السطر الواحد في السلايد ---------- */
function ptHTML(p, i) {
  let en = typeof p === 'string' ? p : p[0], ar = typeof p === 'string' ? '' : (p[1] || '');
  if (en[0] === '$') return `<li class="pt code" data-i="${i}"><pre class="cd">${sub(esc(en.slice(1).replace(/^\n/, '')))}</pre>${ar ? `<div class="cx">${T(ar)}</div><span class="fl"></span>` : ''}</li>`;
  let cls = 'pt';
  if (en.startsWith('- ')) { cls += ' sub'; en = en.slice(2); ar = ar.replace(/^- /, ''); }
  else if (en.startsWith('# ')) { cls += ' cap'; en = en.slice(2); ar = ar.replace(/^# /, ''); }
  return `<li class="${cls}" data-i="${i}"><div class="en">${E(en)}</div>${ar ? `<div class="ar">${T(ar)}</div><span class="fl"></span>` : ''}</li>`;
}
let over = {}; // تبديل كل سطر على حدة
function eff(i) { return over[i] || S.lang; }
function paintPts() {
  $$('.pt').forEach(li => {
    const m = eff(li.dataset.i);
    li.classList.toggle('ar-on', m === 'ar');
    li.classList.toggle('both', m === 'both');
    const fl = $('.fl', li); if (fl) fl.textContent = m === 'ar' ? 'EN' : (m === 'both' ? 'عربي فقط' : 'عربي');
  });
  const b = $('#bSlideAr'); if (b) b.classList.toggle('on', $$('.pt').length > 0 && $$('.pt').every(li => eff(li.dataset.i) === 'ar'));
}

/* ---------- صفحة السلايد ---------- */
function slidePage(ch, n) {
  const idx = ch.slides.findIndex(s => s.n === n);
  if (idx < 0) { location.replace('#/' + ch.id); return; }
  const s = ch.slides[idx];
  over = {};
  S.last = ch.id + '/' + n; S.lastIn[ch.id] = n; save();
  tabs(ch.id); wrap.classList.remove('home'); sideBar(ch, n);
  const vis = ch.slides.filter(x => !S.imp || x.i >= 2 || x.n === n);
  const vi = vis.indexOf(s), prev = vis[vi - 1], next = vis[vi + 1];
  const ci = CHS.indexOf(ch), nch = CHS[ci + 1], pch = CHS[ci - 1];
  const key = ch.id + ':' + n, done = !!S.done[key];
  const img = `slides/${ch.id}/${pad(n)}.jpg`;
  const figUsed = s.q && s.q.some(q => q.fig === s.fig);

  let h = `<div class="crumb"><button class="menu" id="bMenu">☰ السلايدات</button><span>${ch.tab} · سلايد ${n} من ${ch.slides.length}</span><span class="sp"></span></div>
  <article class="slide">
    <div class="sh"><span class="num">${n}</span><div class="tt"><h1>${esc(s.t)}</h1><h2>${T(s.ta)}</h2></div><span class="imp i${s.i}">${IL[s.i]}</span></div>`;
  if (s.p && s.p.length) h += `<ul class="pts">${s.p.map(ptHTML).join('')}</ul>`;
  if (s.skip) h += `<div class="skipbox">${H(s.skip)}</div>`;
  const hasAr = s.p && s.p.some(p => typeof p !== 'string' && p[1]);
  h += `<div class="slbar">
      <button class="btn ${s.img ? 'on' : ''}" id="bOrig">🖼 الشريحة الأصلية</button>
      ${hasAr ? `<button class="btn" id="bSlideAr">ترجم هذه الشريحة كلها</button><span class="hint">أو اضغط أي سطر لوحده</span>` : ''}
    </div>
    <figure class="origimg" id="orig" ${s.img ? '' : 'hidden'}><img loading="lazy" src="${img}" alt="الشريحة ${n}"></figure>
  </article>`;
  if (s.x) h += `<section class="card ex"><h3><span class="ic">💡</span>الشرح</h3><div class="x">${H(s.x)}</div></section>`;
  if (s.fig && !figUsed && FIGS[s.fig]) h += `<section class="card fig">${FIGS[s.fig]()}</section>`;
  if (s.q && s.q.length) h += `<section class="card exam"><h3><span class="ic">✍</span>في الاختبار</h3>${s.q.map(q => qHTML(q)).join('')}</section>`;
  if (s.tr && s.tr.length) h += `<section class="card trap"><h3><span class="ic">⚠</span>انتبه في الصح والخطأ والاختيارات</h3><ul>${s.tr.map(t => `<li>${H(t)}</li>`).join('')}</ul></section>`;
  if (s.rq) h += `<section class="card"><h3>أسئلة الدكتور، وأين جوابها</h3><ul class="rq">${s.rq.map(r => `<li><div class="e">${E(r.q)}</div><div class="a">${T(r.a)}</div>${r.go ? `<div class="go">${r.go.map(g => `<a href="#/${ch.id}/${g}">سلايد ${g}</a>`).join('')}${r.note ? `<span class="why">${T(r.note)}</span>` : ''}</div>` : ''}</li>`).join('')}</ul></section>`;

  const nav = (x, c, lbl) => x ? `<a href="#/${c.id}/${x.n}"><span>${lbl}</span><small>${esc(x.t)}</small></a>` : '';
  h += `<nav class="pn">
    ${prev ? `<a href="#/${ch.id}/${prev.n}">→ <span><span>السابق</span><small>${esc(prev.t)}</small></span></a>` : (pch ? `<a href="#/${pch.id}/review">→ <span><span>مراجعة ${pch.tab}</span><small>${esc(pch.t)}</small></span></a>` : '<span class="dis"></span>')}
    <button class="${done ? 'done' : ''}" id="bDone">${done ? '✓ ذاكرتها' : 'فهمتها ✓'}</button>
    ${next ? `<a class="nx" href="#/${ch.id}/${next.n}"><span><span>التالي</span><small>${esc(next.t)}</small></span> ←</a>` : `<a class="nx" href="#/${ch.id}/review"><span><span>مراجعة الاختبار</span><small>${esc(ch.t)}</small></span> ←</a>`}
  </nav>`;
  main.innerHTML = h;
  paintPts();
  scrollTo(0, 0);

  $$('.pt', main).forEach(li => li.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    if (!$('.ar,.cx', li)) return;
    const i = li.dataset.i, m = eff(i);
    over[i] = m === 'ar' ? (S.lang === 'ar' ? 'en' : S.lang) : 'ar';
    paintPts();
  }));
  const bs = $('#bSlideAr');
  if (bs) bs.onclick = () => {
    const all = $$('.pt').every(li => eff(li.dataset.i) === 'ar');
    $$('.pt').forEach(li => over[li.dataset.i] = all ? (S.lang === 'ar' ? 'en' : S.lang) : 'ar');
    paintPts();
  };
  $('#bOrig').onclick = () => { const f = $('#orig'); f.hidden = !f.hidden; $('#bOrig').classList.toggle('on', !f.hidden); };
  $('#bDone').onclick = () => {
    if (S.done[key]) delete S.done[key]; else S.done[key] = 1; save();
    if (S.done[key] && next) location.hash = '#/' + ch.id + '/' + next.n; else slidePage(ch, n);
  };
  hookCommon();
}

/* ---------- صفحة مراجعة الاختبار ---------- */
let rvK = 'all', rvP = 0;
function reviewPage(ch) {
  tabs(ch.id); wrap.classList.remove('home'); sideBar(ch, 'review');
  const items = [];
  ch.slides.forEach(s => (s.q || []).forEach(q => items.push({ q, s })));
  const traps = [];
  ch.slides.forEach(s => (s.tr || []).forEach(t => traps.push({ t, s })));
  const kinds = KORDER.filter(k => items.some(it => it.q.k === k));
  if (rvK !== 'all' && rvK !== 'tr' && !kinds.includes(rvK)) rvK = 'all';
  const show = it => (rvK === 'all' || it.q.k === rvK) && (!rvP || it.q.p >= rvP);
  let h = `<div class="crumb"><button class="menu" id="bMenu">☰ السلايدات</button><span>${ch.tab} · مراجعة الاختبار</span></div>
  <h1 class="rvh">مراجعة الاختبار: ${T(ch.ta)}</h1>
  <p class="rvsub">كل ما يُتوقع أن يأتي من هذا الشابتر، مجمّع حسب نوع السؤال. الأقوى احتمالًا أولًا، وبجانب كل واحد رابط لسلايده.</p>
  <div class="flt" id="flt">
    <button data-k="all" class="${rvK === 'all' ? 'on' : ''}">الكل (${items.length})</button>
    ${kinds.map(k => `<button data-k="${k}" class="${rvK === k ? 'on' : ''}">${KIND[k]} (${items.filter(it => it.q.k === k).length})</button>`).join('')}
    ${traps.length ? `<button data-k="tr" class="${rvK === 'tr' ? 'on' : ''}">فخاخ الصح والخطأ (${traps.length})</button>` : ''}
    <span class="sep"></span>
    <button data-p="3" class="${rvP === 3 ? 'on' : ''}">المتوقع بقوة فقط</button>
  </div>`;
  if (rvK !== 'tr') kinds.filter(k => rvK === 'all' || rvK === k).forEach(k => {
    const its = items.filter(it => it.q.k === k && show(it)).sort((a, b) => (b.q.p || 0) - (a.q.p || 0));
    if (!its.length) return;
    h += `<section class="grp"><h2>${KIND[k]} <small>${its.length}</small></h2><div class="card exam rv">${its.map(it => qHTML(it.q, `<a class="chip src" href="#/${ch.id}/${it.s.n}">سلايد ${it.s.n}</a>`)).join('')}</div></section>`;
  });
  if ((rvK === 'all' || rvK === 'tr') && traps.length && !rvP) h += `<section class="grp"><h2>فخاخ الصح والخطأ والاختيارات <small>${traps.length}</small></h2><div class="card trap"><ul>${traps.map(x => `<li>${H(x.t)} <a class="chip" href="#/${ch.id}/${x.s.n}">سلايد ${x.s.n}</a></li>`).join('')}</ul></div></section>`;
  main.innerHTML = h;
  scrollTo(0, 0);
  $$('#flt button').forEach(b => b.onclick = () => {
    if (b.dataset.p) rvP = rvP ? 0 : 3; else rvK = b.dataset.k;
    reviewPage(ch);
  });
  hookCommon();
}

function hookCommon() {
  $$('.tip,.figcap', main).forEach(el => el.innerHTML = arw(el.innerHTML));
  const bm = $('#bMenu'); if (bm) bm.onclick = () => side.classList.toggle('open');
  $$('.origimg img, .zoom', main).forEach(im => im.onclick = () => { $('#lb img').src = im.src; $('#lb').classList.add('on'); });
}

/* ---------- البحث ---------- */
const norm = s => String(s || '').toLowerCase().replace(/<[^>]+>/g, ' ').replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\*\*/g, '');
const plain = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\*\*/g, '').replace(/\s+/g, ' ');
let IDX = null;
function buildIdx() {
  IDX = [];
  CHS.forEach(c => c.slides.forEach(s => {
    const parts = [s.t, s.ta];
    (s.p || []).forEach(p => typeof p === 'string' ? parts.push(p) : parts.push(p[0], p[1] || ''));
    parts.push(s.x || '', s.skip || '');
    (s.q || []).forEach(q => { parts.push(q.q, q.a || '', q.aa || '', q.code || ''); (q.tb || []).forEach(r => parts.push(r.join(' '))); });
    (s.tr || []).forEach(t => parts.push(t));
    (s.rq || []).forEach(r => parts.push(r.q, r.a));
    const txt = plain(parts.join(' • '));
    IDX.push({ c, s, txt, n: norm(txt), nt: norm(s.t + ' ' + s.ta) });
  }));
}
function search(q) {
  if (!IDX) buildIdx();
  const terms = norm(q).split(/\s+/).filter(Boolean);
  const box = $('#srres');
  if (!terms.length) { box.innerHTML = '<div class="none">اكتب كلمة… النتائج تظهر من كل الشباترات.</div>'; return; }
  const res = IDX.filter(r => terms.every(t => r.n.includes(t))).map(r => ({ r, sc: terms.reduce((a, t) => a + (r.nt.includes(t) ? 5 : 0) + 1, 0) + r.s.i * .3 }))
    .sort((a, b) => b.sc - a.sc).slice(0, 50);
  if (!res.length) { box.innerHTML = '<div class="none">لا توجد نتيجة. جرّب كلمة أقصر أو بالإنجليزي.</div>'; return; }
  box.innerHTML = res.map(({ r }, k) => {
    const pos = r.n.indexOf(terms[0]);
    const a = Math.max(0, pos - 50), snip = r.txt.slice(a, pos + 90);
    let sn = esc(snip); terms.forEach(t => { if (!/[a-z؀-ۿ]/.test(t)) return; });
    sn = (a > 0 ? '…' : '') + sn;
    const re = new RegExp('(' + terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
    sn = sn.replace(re, '<mark>$1</mark>');
    return `<a href="#/${r.c.id}/${r.s.n}" class="${k === 0 ? 'on' : ''}"><div class="h"><b>${r.c.tab}</b>سلايد ${r.s.n}<span class="d i${r.s.i}" style="width:8px;height:8px;border-radius:50%;display:inline-block"></span></div><div class="t1">${esc(r.s.t)}</div><div class="s">${sn}</div></a>`;
  }).join('');
}
function openSearch() { $('#sr').classList.add('on'); const i = $('#srq'); i.value = ''; search(''); setTimeout(() => i.focus(), 20); }
function closeSearch() { $('#sr').classList.remove('on'); }

/* ---------- الموجّه ---------- */
function route() {
  side.classList.remove('open');
  const h = location.hash.replace(/^#\/?/, '');
  const [cid, sn] = h.split('/');
  const ch = byId[cid];
  if (!ch) return home();
  if (sn === 'review') return reviewPage(ch);
  const n = parseInt(sn, 10);
  if (!n) { location.replace('#/' + ch.id + '/' + (S.lastIn[ch.id] || ch.slides[0].n)); return; }
  slidePage(ch, n);
}

/* ---------- الأزرار العامة ---------- */
$$('#langSeg button').forEach(b => b.onclick = () => { S.lang = b.dataset.l; over = {}; save(); applyPrefs(); paintPts(); });
$('#bImp').onclick = () => { S.imp = !S.imp; save(); applyPrefs(); route(); };
$('#bTheme').onclick = () => { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); applyPrefs(); };
const SIZES = ['16px', '17px', '18px', '19.5px'];
$('#bFont').onclick = () => { const i = SIZES.indexOf(S.fs || '17px'); S.fs = SIZES[(i + 1) % SIZES.length]; save(); applyPrefs(); };
$('#bSearch').onclick = openSearch;
$('#srq').addEventListener('input', e => search(e.target.value));
$('#srq').addEventListener('keydown', e => {
  const L = $$('#srres a'); let k = L.findIndex(a => a.classList.contains('on'));
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (L[k]) L[k].classList.remove('on'); k = (k + (e.key === 'ArrowDown' ? 1 : -1) + L.length) % L.length; if (L[k]) { L[k].classList.add('on'); L[k].scrollIntoView({ block: 'nearest' }); } }
  if (e.key === 'Enter' && L[k]) { location.hash = L[k].getAttribute('href'); closeSearch(); }
});
$('#sr').addEventListener('click', e => { if (e.target.id === 'sr' || e.target.closest('#srres a')) closeSearch(); });
$('#lb').onclick = () => $('#lb').classList.remove('on');
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') { if (e.key === 'Escape') closeSearch(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Escape') { closeSearch(); $('#lb').classList.remove('on'); side.classList.remove('open'); }
  else if (e.key === '/') { e.preventDefault(); openSearch(); }
  else if (e.key === 'ArrowLeft') { const a = $('.pn .nx'); if (a) location.hash = a.getAttribute('href'); }
  else if (e.key === 'ArrowRight') { const a = $('.pn a:not(.nx)'); if (a) location.hash = a.getAttribute('href'); }
  else if (e.key === 't' || e.key === 'T' || e.key === 'ف') { const L = ['en', 'ar', 'both']; S.lang = L[(L.indexOf(S.lang) + 1) % 3]; over = {}; save(); applyPrefs(); paintPts(); }
  else if (e.key === 'i' || e.key === 'I' || e.key === 'ه') { const b = $('#bOrig'); if (b) b.click(); }
});

window.addEventListener('hashchange', route);
applyPrefs();
route();
})();
