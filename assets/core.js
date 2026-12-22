// مخزن بيانات الشباترات: كل ملف في data يستدعي DB.ch({...})
window.DB = { chs: [], ch: function (c) { this.chs.push(c); } };

// يلفّ الكلمات الإنجليزية داخل النص العربي في عزل اتجاه، حتى لا ينقلب ترتيبها
(function () {
  var RUN = /&(?:lt|gt|amp|quot|nbsp);|(?:[0-9]+[:.\-]?)?[A-Za-zσπ∪∩](?:[A-Za-z0-9_.,'’()*%=:\/+\-#σπ∪∩×→≠≤≥{}\[\]|! ]|&(?:lt|gt|amp);)*[A-Za-z0-9_'’*%}\]σπ∪∩]|(?:[0-9]+[:.\-]?)?[A-Za-zσπ∪∩]/g;
  window.ARW = function (h) {
    var inC = 0;
    return String(h).split(/(<[^>]+>)/).map(function (seg) {
      if (seg.charAt(0) === '<') {
        if (/^<(code|pre|bdi|svg|table)\b/i.test(seg)) inC++;
        else if (/^<\/(code|pre|bdi|svg|table)>/i.test(seg)) inC--;
        return seg;
      }
      return inC > 0 ? seg : seg.replace(RUN, function (m) { return /^&\w+;$/.test(m) ? m : '<bdi class="t">' + m + '</bdi>'; });
    }).join('');
  };
})();
