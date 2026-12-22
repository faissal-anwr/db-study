/* الرسومات: كل رسمة دالة ترجع SVG أو HTML. الألوان من متغيرات CSS حتى تعمل في الوضع الليلي */
(function () {
'use strict';
const F = window.FIG = {};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const tw = (s, px) => String(s).length * (px || 7.1); // عرض تقريبي للنص
const svg = (w, h, body, maxw) => `<svg class="fg" direction="ltr" viewBox="0 0 ${w} ${h}" width="${maxw || w}" style="max-width:100%;direction:ltr">
<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="hd"/></marker></defs>${body}</svg>`;
const txt = (x, y, s, cls, anchor) => `<text x="${x}" y="${y}" text-anchor="${anchor || 'middle'}" ${cls ? `class="${cls}"` : ''}>${esc(s)}</text>`;
const box = (x, y, w, h, lines, cls) => {
  let t = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="${cls || 'bx'}"/>`;
  const L = [].concat(lines), cy = y + h / 2 - (L.length - 1) * 8.5 + 4.5;
  L.forEach((l, i) => t += txt(x + w / 2, cy + i * 17, l));
  return t;
};
const arrow = (x1, y1, x2, y2, both) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ln" marker-end="url(#ah)" ${both ? 'marker-start="url(#ah)"' : ''}/>`;
const cyl = (cx, y, rx, h, lines) => {
  let t = `<path d="M${cx - rx},${y} L${cx - rx},${y + h} A${rx},13 0 0 0 ${cx + rx},${y + h} L${cx + rx},${y} Z" class="bx"/><ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="13" class="bx"/>`;
  [].concat(lines).forEach((l, i) => t += txt(cx, y + 30 + i * 16, l, i === 2 ? 'ac tb' : ''));
  return t;
};

/* ===== الشكل 1.1: بيئة نظام قاعدة البيانات ===== */
F.fig11 = () => svg(560, 500, `
${txt(280, 18, 'Users/Programmers', 'tb')}
${arrow(280, 26, 280, 58)}
<rect x="40" y="60" width="480" height="430" class="bx2" rx="4"/>
${txt(54, 84, 'Database', 'tb', 'start')}${txt(54, 101, 'System', 'tb', 'start')}
${box(170, 96, 220, 38, 'Application Programs/Queries')}
${arrow(280, 134, 280, 166)}
<rect x="96" y="168" width="368" height="190" class="bx" rx="4"/>
${txt(108, 190, 'DBMS', 'tb', 'start')}${txt(108, 207, 'Software', 'tb', 'start')}
${box(196, 184, 168, 50, ['Software to Process', 'Queries/Programs'])}
${arrow(280, 234, 280, 270)}
${box(196, 272, 168, 50, ['Software to Access', 'Stored Data'])}
${arrow(236, 324, 172, 380, 1)}${arrow(324, 324, 388, 380, 1)}
${cyl(170, 392, 80, 72, ['Stored Database', 'Definition', '(Meta-Data)'])}
${cyl(390, 392, 80, 72, ['Stored Database'])}
`, 520) + `<div class="tip">احفظها هكذا: <b>Users/Programmers</b> ← <b>Application Programs/Queries</b> ← داخل <b>DBMS Software</b>: صندوق <b>Process</b> ثم صندوق <b>Access</b> ← أسطوانتان: <b>Meta-Data</b> و<b>Stored Database</b>. السهمان إلى الأسطوانتين باتجاهين، والباقي باتجاه واحد، والمستطيل الكبير اسمه Database System.</div>`;

/* ===== مخطط قاعدة الجامعة (الشكل 1.2 بدون بيانات) ===== */
const rel = (name, cols) => `<div class="rel"><div class="nm">${name}</div><div class="row">${cols.map(c => c[0] === '*' ? `<span class="k">${c.slice(1)}</span>` : c[0] === '~' ? `<span class="pk">${c.slice(1)}</span>` : `<span>${c}</span>`).join('')}</div></div>`;
F.rel = rel;
F.schema1 = () => `<div class="schema">
${rel('STUDENT', ['Name', 'Student_number', 'Class', 'Major'])}
${rel('COURSE', ['Course_name', 'Course_number', 'Credit_hours', 'Department'])}
${rel('PREREQUISITE', ['Course_number', 'Prerequisite_number'])}
${rel('SECTION', ['Section_identifier', 'Course_number', 'Semester', 'Year', 'Instructor'])}
${rel('GRADE_REPORT', ['Student_number', 'Section_identifier', 'Grade'])}
</div><div class="figcap">مثال صف من البيانات: STUDENT (Smith, 17, 1, CS). المخطط = الأسماء والأعمدة فقط.</div>`;

/* ===== معمارية المخططات الثلاثة ===== */
F.three = () => svg(620, 470, `
${txt(310, 18, 'End Users', 'tb')}
${arrow(200, 26, 200, 58)}${arrow(420, 26, 420, 58)}
${txt(22, 84, 'External Level', 'tb', 'start')}
${box(150, 62, 110, 40, 'External View')}${txt(310, 87, '. . .')}${box(360, 62, 110, 40, 'External View')}
${arrow(205, 104, 290, 160, 1)}${arrow(415, 104, 330, 160, 1)}
${txt(22, 140, 'external/conceptual', '', 'start')}${txt(22, 156, 'mapping', '', 'start')}
${txt(22, 186, 'Conceptual Level', 'tb', 'start')}
${box(225, 162, 170, 40, 'Conceptual Schema')}
${arrow(310, 204, 310, 252, 1)}
${txt(22, 226, 'conceptual/internal', '', 'start')}${txt(22, 242, 'mapping', '', 'start')}
${txt(22, 278, 'Internal Level', 'tb', 'start')}
${box(225, 254, 170, 40, 'Internal Schema')}
<line x1="310" y1="296" x2="310" y2="318" class="ln"/><line x1="245" y1="318" x2="375" y2="318" class="ln"/>
<line x1="245" y1="318" x2="245" y2="338" class="ln"/><line x1="310" y1="318" x2="310" y2="338" class="ln"/><line x1="375" y1="318" x2="375" y2="338" class="ln"/>
${cyl(245, 350, 26, 50, [])}${cyl(310, 350, 26, 50, [])}${cyl(375, 350, 26, 50, [])}
${txt(310, 440, 'Stored Database', 'tb')}
`, 560) + `<div class="tip">ثلاث طبقات من فوق لتحت: <b>External</b> (عروض المستخدمين) ← <b>Conceptual</b> (وصف القاعدة كاملة) ← <b>Internal</b> (التخزين الفعلي)، وتحتها <b>Stored Database</b>. بين كل طبقتين سهم باتجاهين اسمه <b>mapping</b>. اكتب أسماء المستويات على اليسار.</div>`;

/* ===== المراحل الرئيسية لتصميم قاعدة البيانات (مبسّطة) ===== */
F.phases = () => {
  const L = 90, R = 430, W = 250, h = 40;
  return svg(700, 610, `
${box(L + 50, 10, 330, 36, 'Miniworld')}
${arrow(L + 215, 46, L + 215, 70)}
${box(L + 50, 72, 330, h, 'REQUIREMENTS COLLECTION AND ANALYSIS', 'bx2')}
${arrow(L + 125, 112, L + 125, 150)}${arrow(L + 300, 112, R + 110, 150)}
${txt(L + 135, 136, 'Data requirements', 'ac', 'start')}${txt(R + 122, 128, 'Functional requirements', 'ac', 'start')}
${box(L, 152, W, h, 'CONCEPTUAL DESIGN', 'bx2')}${box(R, 152, W, h, 'FUNCTIONAL ANALYSIS', 'bx2')}
${arrow(L + 125, 192, L + 125, 226)}${arrow(R + 125, 192, R + 125, 226)}
${txt(L + 125, 242, 'Conceptual Schema', 'ac')}${txt(L + 125, 258, '(in a high-level data model)')}
${txt(R + 125, 242, 'High-level Transaction', 'ac')}${txt(R + 125, 258, 'Specification')}
<line x1="10" y1="280" x2="690" y2="280" class="dl"/>
${txt(14, 272, 'DBMS-independent', '', 'start')}${txt(14, 298, 'DBMS-specific', '', 'start')}
${arrow(L + 125, 264, L + 125, 314)}${arrow(R + 125, 264, R + 125, 314)}
${box(L, 316, W, h, ['LOGICAL DESIGN', '(DATA MODEL MAPPING)'], 'bx2')}${box(R, 316, W, h, 'APPLICATION PROGRAM DESIGN', 'bx2')}
${arrow(L + 125, 356, L + 125, 390)}${arrow(R + 125, 356, R + 125, 430)}
${txt(L + 125, 406, 'Logical (Conceptual) Schema', 'ac')}${txt(L + 125, 422, '(in the data model of a specific DBMS)')}
${arrow(L + 125, 428, L + 125, 462)}
${box(L, 464, W, h, 'PHYSICAL DESIGN', 'bx2')}${box(R, 432, W, h, 'TRANSACTION IMPLEMENTATION', 'bx2')}
${arrow(L + 125, 504, L + 125, 538)}${arrow(R + 125, 472, R + 125, 538)}
${txt(L + 125, 556, 'Internal Schema', 'ac')}${txt(R + 125, 556, 'Application Programs', 'ac')}
`, 640) + `<div class="tip">العمود الأيسر = <b>البيانات</b> (هذا هو المهم، وهو الخطوات الأربع في السلايد التالي)، والأيمن = <b>العمليات</b>. الخط المتقطع: فوقه لا يعتمد على نوع الـ DBMS، وتحته يعتمد عليه.</div>`;
};

/* ===== رموز مخطط ER ===== */
F.ernot = () => {
  const rows = [
    ['rect', 'Entity type', 'كيان'], ['rect2', 'Weak entity type', 'كيان ضعيف'],
    ['dia', 'Relationship type', 'علاقة'], ['dia2', 'Identifying relationship type', 'علاقة تعريفية'],
    ['ell', 'Attribute', 'صفة'], ['key', 'Key attribute', 'صفة مفتاحية (خط تحت الاسم)'],
    ['ell2', 'Multivalued attribute', 'صفة متعددة القيم'], ['comp', 'Composite attribute', 'صفة مركّبة'],
    ['dash', 'Derived attribute', 'صفة مشتقة (متقطعة)'], ['tot', 'Total participation of E2 in R', 'مشاركة كلية (خط مزدوج)'],
    ['card', 'Cardinality ratio 1:N for E1:E2 in R', 'نسبة واحد إلى متعدد'], ['mm', 'Structural constraint (min,max)', 'قيد (أدنى، أقصى)']
  ];
  let b = '', y = 14;
  rows.forEach(([k, en, ar]) => {
    const cx = 120, cy = y + 20;
    if (k === 'rect') b += `<rect x="${cx - 45}" y="${cy - 15}" width="90" height="30" class="bx"/>`;
    if (k === 'rect2') b += `<rect x="${cx - 45}" y="${cy - 15}" width="90" height="30" class="bx"/><rect x="${cx - 40}" y="${cy - 10}" width="80" height="20" class="bx"/>`;
    if (k === 'dia') b += `<path d="M${cx - 34},${cy} L${cx},${cy - 18} L${cx + 34},${cy} L${cx},${cy + 18} Z" class="bx2"/>`;
    if (k === 'dia2') b += `<path d="M${cx - 34},${cy} L${cx},${cy - 18} L${cx + 34},${cy} L${cx},${cy + 18} Z" class="bx2"/><path d="M${cx - 25},${cy} L${cx},${cy - 12} L${cx + 25},${cy} L${cx},${cy + 12} Z" class="bx2"/>`;
    if (k === 'ell') b += `<ellipse cx="${cx}" cy="${cy}" rx="40" ry="14" class="bx"/>`;
    if (k === 'key') b += `<ellipse cx="${cx}" cy="${cy}" rx="40" ry="14" class="bx"/>${txt(cx, cy + 4, 'Ssn')}<line x1="${cx - 13}" y1="${cy + 7}" x2="${cx + 13}" y2="${cy + 7}" class="ln" style="stroke-width:1.2"/>`;
    if (k === 'ell2') b += `<ellipse cx="${cx}" cy="${cy}" rx="44" ry="17" class="bx"/><ellipse cx="${cx}" cy="${cy}" rx="38" ry="12" class="bx"/>`;
    if (k === 'comp') b += `<line x1="${cx}" y1="${cy}" x2="${cx - 40}" y2="${cy - 2}" class="ln"/><line x1="${cx}" y1="${cy}" x2="${cx + 40}" y2="${cy - 2}" class="ln"/><ellipse cx="${cx - 52}" cy="${cy - 2}" rx="18" ry="9" class="bx"/><ellipse cx="${cx + 52}" cy="${cy - 2}" rx="18" ry="9" class="bx"/><ellipse cx="${cx}" cy="${cy + 6}" rx="26" ry="11" class="bx"/>`;
    if (k === 'dash') b += `<ellipse cx="${cx}" cy="${cy}" rx="40" ry="14" class="bx" style="stroke-dasharray:5 4"/>`;
    if (k === 'tot' || k === 'card' || k === 'mm') {
      if (k !== 'mm') b += `<rect x="20" y="${cy - 11}" width="34" height="22" class="bx"/>${txt(37, cy + 4, 'E1')}`;
      b += `<line x1="${k === 'mm' ? 40 : 54}" y1="${cy}" x2="102" y2="${cy}" class="ln"/>`;
      b += `<path d="M102,${cy} L120,${cy - 13} L138,${cy} L120,${cy + 13} Z" class="bx2"/>${txt(120, cy + 4, 'R')}`;
      if (k === 'tot') b += `<line x1="138" y1="${cy - 2.5}" x2="186" y2="${cy - 2.5}" class="ln"/><line x1="138" y1="${cy + 2.5}" x2="186" y2="${cy + 2.5}" class="ln"/>`;
      else b += `<line x1="138" y1="${cy}" x2="186" y2="${cy}" class="ln"/>`;
      if (k === 'card') b += txt(84, cy - 5, '1', 'ac tb') + txt(158, cy - 5, 'N', 'ac tb');
      if (k === 'mm') b += txt(166, cy - 16, '(min,max)', 'ac');
      b += `<rect x="186" y="${cy - 11}" width="34" height="22" class="bx"/>${txt(203, cy + 4, k === 'mm' ? 'E' : 'E2')}`;
    }
    b += txt(250, cy - 1, en, 'tb', 'start') + `<text x="250" y="${cy + 15}" text-anchor="start" style="font-size:12px;opacity:.75">${esc(ar)}</text>`;
    y += 50;
  });
  return svg(560, y + 6, b, 520);
};

/* ===== شجرة تصنيف عمليات الجبر العلائقي ===== */
F.taxo = () => svg(640, 300, `
${box(225, 10, 190, 46, ['Relational Algebra', 'Operations'], 'bx2')}
<line x1="320" y1="56" x2="320" y2="80" class="ln"/><line x1="150" y1="80" x2="490" y2="80" class="ln"/>
${arrow(150, 80, 150, 102)}${arrow(490, 80, 490, 102)}
${box(40, 104, 220, 38, 'Relational Database operations')}${box(400, 104, 180, 38, 'Set operations')}
${txt(150, 162, '(Extended Set Operations)')}${txt(490, 162, '(Traditional Set Operations)')}
${box(40, 178, 130, 44, ['SELECT,', 'PROJECT'])}${txt(215, 205, 'Unary', 'ac tb')}
${box(40, 240, 90, 34, 'JOIN')}${txt(205, 262, 'Binary', 'ac tb')}
${box(360, 178, 260, 96, ['UNION,', 'INTERSECTION,', 'SET DIFFERENCE, and', 'CARTESIAN PRODUCT'])}
${txt(490, 292, 'Binary', 'ac tb')}
`, 600) + `<div class="tip">فرعان: <b>Relational Database operations</b> (منها SELECT و PROJECT = أحادية Unary، و JOIN = ثنائية Binary) و<b>Set operations</b> (UNION, INTERSECTION, SET DIFFERENCE, CARTESIAN PRODUCT، وكلها ثنائية).</div>`;

/* ===== جداول عمليات المجموعات (الشابتر 5) ===== */
const tbl = (cap, head, rows) => `<table class="db"><caption>${cap}</caption><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
F.tbl = tbl;
const STU = [['Susan', 'Yao'], ['Ramesh', 'Shah'], ['Johnny', 'Kohler'], ['Barbara', 'Jones'], ['Amy', 'Ford'], ['Jimmy', 'Wang'], ['Ernest', 'Gilbert']];
const INS = [['John', 'Smith'], ['Ricardo', 'Browne'], ['Susan', 'Yao'], ['Francis', 'Johnson'], ['Ramesh', 'Shah']];
F.setsIn = () => `<div class="figrow">${tbl('STUDENT', ['Fn', 'Ln'], STU)}${tbl('INSTRUCTOR', ['Fname', 'Lname'], INS)}</div>`;
F.union = () => `<div class="figrow">${tbl('STUDENT ∪ INSTRUCTOR', ['Fn', 'Ln'], STU.concat([['John', 'Smith'], ['Ricardo', 'Browne'], ['Francis', 'Johnson']]))}</div><div class="figcap">10 صفوف: كل طلاب STUDENT السبعة + الثلاثة من INSTRUCTOR الذين ليسوا طلابًا. Susan و Ramesh مرة واحدة فقط.</div>`;
F.inter = () => `<div class="figrow">${tbl('STUDENT ∩ INSTRUCTOR', ['Fn', 'Ln'], [['Susan', 'Yao'], ['Ramesh', 'Shah']])}</div>`;
F.minus = () => `<div class="figrow">${tbl('STUDENT − INSTRUCTOR', ['Fn', 'Ln'], [['Johnny', 'Kohler'], ['Barbara', 'Jones'], ['Amy', 'Ford'], ['Jimmy', 'Wang'], ['Ernest', 'Gilbert']])}${tbl('INSTRUCTOR − STUDENT', ['Fname', 'Lname'], [['John', 'Smith'], ['Ricardo', 'Browne'], ['Francis', 'Johnson']])}</div>`;
F.allsets = () => F.setsIn() + '<div style="height:8px"></div>' + `<div class="figrow">${tbl('a. STUDENT ∪ INSTRUCTOR', ['Fn', 'Ln'], STU.concat([['John', 'Smith'], ['Ricardo', 'Browne'], ['Francis', 'Johnson']]))}${tbl('b. STUDENT ∩ INSTRUCTOR', ['Fn', 'Ln'], [['Susan', 'Yao'], ['Ramesh', 'Shah']])}${tbl('c. STUDENT − INSTRUCTOR', ['Fn', 'Ln'], [['Johnny', 'Kohler'], ['Barbara', 'Jones'], ['Amy', 'Ford'], ['Jimmy', 'Wang'], ['Ernest', 'Gilbert']])}${tbl('d. INSTRUCTOR − STUDENT', ['Fname', 'Lname'], [['John', 'Smith'], ['Ricardo', 'Browne'], ['Francis', 'Johnson']])}</div>`;
F.cross = () => `<div class="figrow">${tbl('STUDENT', ['SID', 'SNAME', 'GPA'], [['10', 'ALI', '3.5'], ['11', 'ZOYA', '3.7'], ['12', 'ALEX', '4.1']])}${tbl('MAJOR', ['SID', 'MAJOR'], [['10', 'CS'], ['11', 'IS'], ['12', 'CNET']])}</div>
<div class="figrow">${tbl('STUDENT × MAJOR (3 × 3 = 9 rows)', ['SID', 'SNAME', 'GPA', 'SID', 'MAJOR'], [['10', 'ALI', '3.5', '10', 'CS'], ['10', 'ALI', '3.5', '11', 'IS'], ['10', 'ALI', '3.5', '12', 'CNET'], ['11', 'ZOYA', '3.7', '10', 'CS'], ['11', 'ZOYA', '3.7', '11', 'IS'], ['11', 'ZOYA', '3.7', '12', 'CNET'], ['12', 'ALEX', '4.1', '10', 'CS'], ['12', 'ALEX', '4.1', '11', 'IS'], ['12', 'ALEX', '4.1', '12', 'CNET']])}</div>`;

/* ===== رسّام مخطط ER ===== */
// e: كيانات {id,name,x,y,weak,attrs:[...],lay}  r: علاقات {name,x,y,id(ent),ends:[{e,c,tot}],attrs}
// صفة: {n,k(key),pk(partial key),m(multivalued),d(derived),parts:[...],x,y}
function ER(spec) {
  const { w, h } = spec; let L = '', S = '';
  const ents = {}; spec.e.forEach(e => ents[e.id] = e);
  const ell = (a) => {
    const rx = Math.max(30, tw(a.n, 6.9) / 2 + 13), ry = 15;
    let t = '';
    if (a.m) t += `<ellipse cx="${a.x}" cy="${a.y}" rx="${rx + 5}" ry="${ry + 5}" class="bx"/>`;
    t += `<ellipse cx="${a.x}" cy="${a.y}" rx="${rx}" ry="${ry}" class="bx" ${a.d ? 'style="stroke-dasharray:5 4"' : ''}/>`;
    t += `<text x="${a.x}" y="${a.y + 4.5}" text-anchor="middle" style="font-size:12.5px">${esc(a.n)}</text>`;
    if (a.k || a.pk) { const hw = tw(a.n, 6.9) / 2; t += `<line x1="${a.x - hw}" y1="${a.y + 7}" x2="${a.x + hw}" y2="${a.y + 7}" class="ln" style="stroke-width:1.2${a.pk ? ';stroke-dasharray:4 3' : ''}"/>`; }
    return t;
  };
  const place = (cx, cy, attrs, lay) => {
    // lay: {row:[y,x0,dx]} أو {col:[x,y0,dy]} أو {arc:[a0,a1,r]}
    attrs.forEach((a, i) => {
      if (a.x != null) return;
      if (lay.row) { a.x = lay.row[1] + i * lay.row[2]; a.y = lay.row[0] + (lay.zig && i % 2 ? lay.zig : 0); }
      else if (lay.col) { a.x = lay.col[0] + (lay.zig && i % 2 ? lay.zig : 0); a.y = lay.col[1] + i * lay.col[2]; }
      else { const [a0, a1, r] = lay.arc, n = attrs.length, ang = (n === 1 ? (a0 + a1) / 2 : a0 + (a1 - a0) * i / (n - 1)) * Math.PI / 180, rr = r + (lay.zig && i % 2 ? lay.zig : 0); a.x = cx + rr * Math.cos(ang); a.y = cy + rr * Math.sin(ang); }
    });
  };
  const drawAttrs = (cx, cy, attrs) => attrs.forEach(a => {
    L += `<line x1="${cx}" y1="${cy}" x2="${a.x}" y2="${a.y}" class="ln" style="stroke-width:1.2"/>`;
    if (a.parts) {
      const base = Math.atan2(a.y - cy, a.x - cx), m = a.parts.length;
      a.parts.forEach((p, j) => {
        const pa = typeof p === 'string' ? { n: p } : p;
        if (pa.x == null) { const ang = base + (j - (m - 1) / 2) * (a.spread || 0.62); pa.x = a.x + (a.pr || 78) * Math.cos(ang); pa.y = a.y + (a.pr || 78) * Math.sin(ang); }
        L += `<line x1="${a.x}" y1="${a.y}" x2="${pa.x}" y2="${pa.y}" class="ln" style="stroke-width:1.2"/>`;
        S += ell(pa);
      });
    }
    S += ell(a);
  });
  spec.e.forEach(e => { place(e.x, e.y, e.attrs || [], e.lay || { arc: [200, 340, 110] }); drawAttrs(e.x, e.y, e.attrs || []); });
  spec.r.forEach(r => {
    r.ends.forEach(end => {
      const e = ents[end.e], dx = e.x - r.x, dy = e.y - r.y, len = Math.hypot(dx, dy) || 1, ox = -dy / len, oy = dx / len;
      const ex = end.via ? end.via[0] : e.x, ey = end.via ? end.via[1] : e.y;
      if (end.via) { L += `<polyline points="${r.x},${r.y} ${ex},${ey} ${e.x},${e.y}" class="ln" ${end.tot ? 'style="stroke-width:6"' : ''}/>` + (end.tot ? `<polyline points="${r.x},${r.y} ${ex},${ey} ${e.x},${e.y}" style="stroke:var(--sv-bg);stroke-width:2.4;fill:none"/>` : ''); }
      else if (end.tot) L += `<line x1="${r.x + ox * 2.6}" y1="${r.y + oy * 2.6}" x2="${e.x + ox * 2.6}" y2="${e.y + oy * 2.6}" class="ln"/><line x1="${r.x - ox * 2.6}" y1="${r.y - oy * 2.6}" x2="${e.x - ox * 2.6}" y2="${e.y - oy * 2.6}" class="ln"/>`;
      else L += `<line x1="${r.x}" y1="${r.y}" x2="${e.x}" y2="${e.y}" class="ln"/>`;
      if (end.c) {
        const tx = end.via ? end.via[0] : e.x, ty = end.via ? end.via[1] : e.y, t = end.at || 0.42;
        const lx = r.x + (tx - r.x) * t + ox * (end.off || 13), ly = r.y + (ty - r.y) * t + oy * (end.off || 13) + 4;
        S += `<text x="${lx}" y="${ly}" text-anchor="middle" class="ac tb" style="font-size:14px">${esc(end.c)}</text>`;
      }
    });
    if (r.attrs) { place(r.x, r.y, r.attrs, r.lay || { arc: [60, 120, 70] }); drawAttrs(r.x, r.y, r.attrs); }
    const hw = Math.max(50, tw(r.name, 7) / 2 + (r.id ? 38 : 26)), hh = r.id ? 28 : 25;
    S += `<path d="M${r.x - hw},${r.y} L${r.x},${r.y - hh} L${r.x + hw},${r.y} L${r.x},${r.y + hh} Z" class="bx2"/>`;
    if (r.id) S += `<path d="M${r.x - hw + 9},${r.y} L${r.x},${r.y - hh + 5} L${r.x + hw - 9},${r.y} L${r.x},${r.y + hh - 5} Z" class="bx2"/>`;
    S += `<text x="${r.x}" y="${r.y + 4.5}" text-anchor="middle" class="tb" style="font-size:12px">${esc(r.name)}</text>`;
  });
  spec.e.forEach(e => {
    const ww = Math.max(96, tw(e.name, 8.4) + 30), hh = 36;
    S += `<rect x="${e.x - ww / 2}" y="${e.y - hh / 2}" width="${ww}" height="${hh}" class="bx"/>`;
    if (e.weak) S += `<rect x="${e.x - ww / 2 + 4}" y="${e.y - hh / 2 + 4}" width="${ww - 8}" height="${hh - 8}" class="bx"/>`;
    S += `<text x="${e.x}" y="${e.y + 5}" text-anchor="middle" class="tb" style="font-size:13.5px">${esc(e.name)}</text>`;
  });
  return svg(w, h, L + S, spec.mw || w);
}
F.ER = ER;

/* جامعة — سؤال مراجعة 14 */
F.erUni = () => ER({ w: 1140, h: 590, mw: 1000,
  e: [
    { id: 'S', name: 'STUDENT', x: 225, y: 230, attrs: [{ n: 'Student_ID', k: 1, x: 235, y: 70 }, { n: 'SSN', k: 1, x: 125, y: 92 }, { n: 'Name', x: 62, y: 148 }, { n: 'Address', x: 52, y: 215 }, { n: 'Phone', x: 58, y: 282 }, { n: 'Birthdate', x: 85, y: 348 }, { n: 'Gender', x: 150, y: 402 }, { n: 'Level', x: 248, y: 412 }] },
    { id: 'D', name: 'DEPARTMENT', x: 600, y: 230, attrs: [{ n: 'Dname', k: 1, x: 505, y: 120 }, { n: 'Dcode', k: 1, x: 600, y: 92 }, { n: 'Dphone', x: 698, y: 120 }, { n: 'Office', x: 600, y: 345 }] },
    { id: 'C', name: 'COURSE', x: 960, y: 230, attrs: [{ n: 'Cname', x: 855, y: 128 }, { n: 'Description', x: 935, y: 72 }, { n: 'Course_code', k: 1, x: 1050, y: 108 }, { n: 'Credit_hours', x: 1062, y: 168 }, { n: 'Level', x: 1085, y: 232 }] },
    { id: 'X', name: 'SECTION', x: 960, y: 490, weak: 1, attrs: [{ n: 'Sec_number', pk: 1, x: 800, y: 440 }, { n: 'Semester', pk: 1, x: 790, y: 505 }, { n: 'Year', pk: 1, x: 860, y: 558 }, { n: 'Instructor', x: 1075, y: 558 }] }
  ],
  r: [
    { name: 'MAJORS_IN', x: 412, y: 230, ends: [{ e: 'S', c: 'N', tot: 1 }, { e: 'D', c: '1' }] },
    { name: 'OFFERS', x: 785, y: 230, ends: [{ e: 'D', c: '1' }, { e: 'C', c: 'N', tot: 1 }] },
    { name: 'HAS_SECTION', x: 960, y: 362, id: 1, ends: [{ e: 'C', c: '1', off: 14 }, { e: 'X', c: 'N', tot: 1, off: 14 }] }
  ] });

/* شركة — سؤال مراجعة 15 */
F.erCompany = () => ER({ w: 1110, h: 440, mw: 980,
  e: [
    { id: 'E', name: 'EMPLOYEE', x: 230, y: 230, lay: { arc: [110, 250, 140], zig: 0 }, attrs: [{ n: 'Salary' }, { n: 'Address' }, { n: 'Sex' }, { n: 'Name', parts: ['Fname', 'Minit', 'Lname'], spread: .7 }, { n: 'Ssn', k: 1 }] },
    { id: 'D', name: 'DEPARTMENT', x: 640, y: 230, lay: { arc: [230, 310, 125], zig: 0 }, attrs: [{ n: 'Dname', k: 1 }, { n: 'Dnumber', k: 1 }, { n: 'Locations', m: 1 }] },
    { id: 'P', name: 'PROJECT', x: 945, y: 230, lay: { arc: [240, 330, 120], zig: 0 }, attrs: [{ n: 'Pname', k: 1 }, { n: 'Pnumber', k: 1 }, { n: 'Plocation' }] }
  ],
  r: [
    { name: 'WORKS_FOR', x: 435, y: 145, ends: [{ e: 'E', c: 'N', tot: 1 }, { e: 'D', c: '1', tot: 1 }] },
    { name: 'MANAGES', x: 435, y: 330, ends: [{ e: 'E', c: '1' }, { e: 'D', c: '1', tot: 1 }], attrs: [{ n: 'Start_date' }], lay: { arc: [90, 90, 64] } },
    { name: 'CONTROLS', x: 795, y: 230, ends: [{ e: 'D', c: '1' }, { e: 'P', c: 'N', tot: 1 }] }
  ] });

/* تسجيل المقررات أونلاين — سؤال مراجعة 16 */
F.erOnline = () => ER({ w: 1110, h: 380, mw: 980,
  e: [
    { id: 'U', name: 'USER', x: 255, y: 210, lay: { arc: [130, 250, 130], zig: 0 }, attrs: [{ n: 'Email' }, { n: 'Name', parts: ['Fname', 'Midname', 'Lname'], spread: .68 }, { n: 'User_ID', k: 1 }] },
    { id: 'C', name: 'COURSE', x: 590, y: 210, attrs: [{ n: 'Code', k: 1, x: 500, y: 105 }, { n: 'Term', k: 1, x: 590, y: 80 }, { n: 'Description', x: 690, y: 105 }, { n: 'Category', x: 590, y: 320 }] },
    { id: 'L', name: 'LECTURE', x: 950, y: 210, lay: { arc: [235, 335, 120], zig: 0 }, attrs: [{ n: 'Title_ID', k: 1 }, { n: 'Duration' }, { n: 'Date' }] }
  ],
  r: [
    { name: 'REGISTERS', x: 425, y: 210, ends: [{ e: 'U', c: 'M' }, { e: 'C', c: 'N' }], attrs: [{ n: 'Reg_date' }], lay: { arc: [90, 90, 72] } },
    { name: 'HAS', x: 775, y: 210, ends: [{ e: 'C', c: '1' }, { e: 'L', c: 'N', tot: 1 }] }
  ] });

/* تأجير الفيديو — سؤال مراجعة 17 (الكيانات والعلاقات مع المفاتيح فقط) */
F.erVideo = () => ER({ w: 1110, h: 600, mw: 980,
  e: [
    { id: 'S', name: 'STAFF', x: 140, y: 160, attrs: [{ n: 'Staff_no', k: 1, x: 140, y: 62 }] },
    { id: 'B', name: 'BRANCH', x: 560, y: 160, attrs: [{ n: 'Branch_no', k: 1, x: 560, y: 62 }] },
    { id: 'C', name: 'VIDEO_COPY', x: 950, y: 160, attrs: [{ n: 'Video_no', k: 1, x: 950, y: 62 }, { n: 'Status', x: 1060, y: 230 }] },
    { id: 'V', name: 'VIDEO', x: 950, y: 430, attrs: [{ n: 'Catalog_no', k: 1, x: 950, y: 530 }] },
    { id: 'M', name: 'MEMBER', x: 330, y: 470, attrs: [{ n: 'Member_no', k: 1, x: 330, y: 565 }] },
    { id: 'R', name: 'RENTAL', x: 690, y: 470, attrs: [{ n: 'Rental_no', k: 1, x: 690, y: 565 }] }
  ],
  r: [
    { name: 'WORKS_AT', x: 350, y: 105, ends: [{ e: 'S', c: 'N', tot: 1 }, { e: 'B', c: '1' }] },
    { name: 'MANAGES', x: 350, y: 235, ends: [{ e: 'S', c: '1' }, { e: 'B', c: '1', tot: 1 }] },
    { name: 'STOCKS', x: 760, y: 160, ends: [{ e: 'B', c: '1' }, { e: 'C', c: 'N', tot: 1 }] },
    { name: 'IS_COPY_OF', x: 950, y: 295, ends: [{ e: 'C', c: 'N', tot: 1, off: 16 }, { e: 'V', c: '1', off: 16 }] },
    { name: 'REGISTERS_AT', x: 450, y: 330, ends: [{ e: 'M', c: 'N', tot: 1 }, { e: 'B', c: '1' }], attrs: [{ n: 'Date_registered', x: 600, y: 330 }] },
    { name: 'MAKES', x: 510, y: 470, ends: [{ e: 'M', c: '1' }, { e: 'R', c: 'N', tot: 1 }] },
    { name: 'FOR', x: 815, y: 330, ends: [{ e: 'R', c: 'N', tot: 1 }, { e: 'C', c: '1' }] }
  ] });

/* تصميم مبدئي لكيانات سؤال مراجعة 8 */
F.prelim = () => `<div class="schema">
${rel('DEPARTMENT', ['*Dnumber', 'Dname', 'Location', 'Phone', 'Manager'])}
${rel('EMPLOYEE', ['*Ssn', 'Name (Fname, Lname)', 'Address', 'Sex', 'Salary', 'Birth_date'])}
${rel('PRODUCT', ['*Product_id', 'Name', 'Category', 'Price', 'Quantity'])}
${rel('CAR', ['*Registration_no', 'Make', 'Model', 'Year', '{Colors}'])}
${rel('STUDENT', ['*Student_id', 'Name (Fname, Lname)', 'Birth_date', 'Age (derived)', 'Gender', 'Major', '{Phones}'])}
${rel('TEACHER', ['*Teacher_id', 'Name', 'Office', 'Phone', '{Degrees}', 'Salary'])}
${rel('MOBILE', ['*IMEI', 'Brand', 'Model', 'Price', '{Colors}'])}
${rel('CLASS', ['*Class_no', 'Building', 'Room', 'Capacity'])}
${rel('BOOK', ['*ISBN', 'Title', '{Authors}', 'Publisher', 'Year', 'Price'])}
</div><div class="figcap">الخط تحت الاسم = المفتاح. ( ) = صفة مركّبة، { } = متعددة القيم، (derived) = مشتقة. هذه اقتراحات منطقية؛ أي صفات معقولة مقبولة.</div>`;

/* ===== رسم الاعتمادات الوظيفية FD كنص مرتب ===== */
F.fd = (name, cols, fds) => `${rel(name, cols)}<div class="fd">${fds.map(f => esc(f)).join('<br>')}</div>`;

/* ===== مخطط علاقة مع أسهم FD تحتها، بنفس طريقة رسم الكتاب =====
   cols: أسماء الأعمدة، و* قبل الاسم = مفتاح (خط تحته)
   fds: [[أعمدة المصدر], [أعمدة الهدف]] بأرقام الأعمدة من 0
   n0: رقم أول FD في التسمية */
const FDD = (name, cols, fds, n0) => {
  const cw = cols.map(c => Math.max(50, tw(c.replace(/^\*/, ''), 7.6) + 20));
  const x0 = 44, xs = []; let x = x0;
  cw.forEach(w => { xs.push(x); x += w; });
  const W = x + 12, by = 22, bh = 28, cx = i => xs[i] + cw[i] / 2;
  let s = txt(x0, 15, name, 'tb', 'start');
  cols.forEach((c, i) => {
    const k = c[0] === '*';
    s += `<rect x="${xs[i]}" y="${by}" width="${cw[i]}" height="${bh}" class="bx"/>` + txt(cx(i), by + 18.5, k ? c.slice(1) : c, k ? 'ul' : '');
  });
  fds.forEach((f, j) => {
    const ly = by + bh + 14 + j * 15, all = f[0].concat(f[1]).map(cx);
    s += txt(x0 - 6, ly + 4, 'FD' + ((n0 || 1) + j), 'fdl', 'end');
    s += `<line x1="${Math.min(...all)}" y1="${ly}" x2="${Math.max(...all)}" y2="${ly}" class="ln"/>`;
    f[0].forEach(i => s += `<line x1="${cx(i)}" y1="${by + bh}" x2="${cx(i)}" y2="${ly}" class="ln"/>`);
    f[1].forEach(i => s += arrow(cx(i), ly, cx(i), by + bh + 1));
  });
  const H = by + bh + 14 + Math.max(0, fds.length - 1) * 15 + (fds.length ? 8 : -6);
  return svg(W, H, s, W);
};
F.FDD = FDD;
const step = t => `<div class="nfarrow">⇩ ${t}</div>`;

/* الشابتر 7: EMP_PROJ ← 2NF */
F.nfEmpProj = () => `<div class="nf">${FDD('EMP_PROJ', ['*Ssn', '*Pnumber', 'Hours', 'Ename', 'Pname', 'Plocation'], [[[0, 1], [2]], [[0], [3]], [[1], [4, 5]]])}
${step('2NF Normalization')}
<div class="figrow">${FDD('EP1', ['*Ssn', '*Pnumber', 'Hours'], [[[0, 1], [2]]])}${FDD('EP2', ['*Ssn', 'Ename'], [[[0], [1]]], 2)}${FDD('EP3', ['*Pnumber', 'Pname', 'Plocation'], [[[0], [1, 2]]], 3)}</div></div>
<div class="tip">FD2 و FD3 جزئيان (Ename يعتمد على Ssn وحده، و Pname و Plocation على Pnumber وحده). فكل FD صار جدولًا، والمفتاح هو طرفه الأيسر.</div>`;

/* الشابتر 7: تمرين PRODUCT ← 2NF */
F.nfProduct = () => `<div class="nf">${FDD('PRODUCT', ['*P_ID', 'Pname', 'Description', '*Order_ID', 'Unit', 'Total_Price'], [[[0], [1, 2]], [[0, 3], [5]], [[3], [4]]])}
${step('2NF Normalization')}
<div class="figrow">${FDD('PROD1', ['*P_ID', 'Pname', 'Description'], [[[0], [1, 2]]])}${FDD('PROD2', ['*P_ID', '*Order_ID', 'Total_Price'], [[[0, 1], [2]]], 2)}${FDD('PROD3', ['*Order_ID', 'Unit'], [[[0], [1]]], 3)}</div></div>`;

/* الشابتر 7: EMP_DEPT ← 3NF */
F.nfEmpDept = () => `<div class="nf">${FDD('EMP_DEPT', ['Ename', '*Ssn', 'Bdate', 'Address', 'Dnumber', 'Dname', 'Dmgr_ssn'], [[[1], [0, 2, 3, 4]], [[4], [5, 6]]])}
${step('3NF Normalization')}
<div class="figrow">${FDD('ED1', ['Ename', '*Ssn', 'Bdate', 'Address', 'Dnumber'], [[[1], [0, 2, 3, 4]]])}${FDD('ED2', ['*Dnumber', 'Dname', 'Dmgr_ssn'], [[[0], [1, 2]]], 2)}</div></div>
<div class="tip">Ssn → Dnumber و Dnumber → Dname, Dmgr_ssn، إذن Ssn → Dmgr_ssn اعتماد متعدٍّ (Transitive). الحل: نُخرج Dnumber مع ما يحدده إلى جدول ED2، ونُبقي Dnumber في ED1 كمفتاح أجنبي.</div>`;

/* الشابتر 7: LOTS ← 2NF ← 3NF */
F.nfLots = () => `<div class="nf">${FDD('LOTS', ['*Property_id#', 'County_name', 'Lot#', 'Area', 'Price', 'Tax_rate'], [[[0], [1, 2, 3, 4, 5]], [[1, 2], [0, 3, 4, 5]], [[1], [5]], [[3], [4]]])}
${step('2NF: Tax_rate depends on County_name only (part of the candidate key {County_name, Lot#})')}
<div class="figrow">${FDD('LOTS1', ['*Property_id#', 'County_name', 'Lot#', 'Area', 'Price'], [[[0], [1, 2, 3, 4]], [[1, 2], [0, 3, 4]], [[3], [4]]])}${FDD('LOTS2', ['*County_name', 'Tax_rate'], [[[0], [1]]], 3)}</div>
${step('3NF: Area → Price (a non-key determines a non-key)')}
<div class="figrow">${FDD('LOTS1A', ['*Property_id#', 'County_name', 'Lot#', 'Area'], [[[0], [1, 2, 3]], [[1, 2], [0, 3]]])}${FDD('LOTS1B', ['*Area', 'Price'], [[[0], [1]]], 4)}${FDD('LOTS2', ['*County_name', 'Tax_rate'], [[[0], [1]]], 3)}</div></div>`;
})();
