/* ============================================================================
   Part 4 of 4a: screens — overview, series, compare
   ========================================================================== */
var KPI = ["WHEAT_P", "WHEAT_Y", "CEREAL_P", "KCAL", "UNDERNOUR", "WHEAT_IMP", "CROPLAND", "FOOD_IDX_PC"];

/* indicators where a higher value is worse: used to sort comparisons the right way */
var DOWN = { UNDERNOUR: 1, UNDERNOUR_N: 1, SEV_FI: 1, MODSEV_FI: 1, STUNT: 1, AGRI_GHG: 1, AFS_GHG: 1, PEST: 1, FERT_N: 1 };
function dirOf(code) { return DOWN[code] ? "asc" : "desc"; }

function kpiCard(code) {
  var L = latest(code, "EGY");
  if (!L) return '<div class="card kpi"><div class="n">' + esc(iname(code)) + '</div><div class="v">—</div></div>';
  var i = IND[code];
  return '<div class="card kpi">' +
    '<div class="n">' + esc(iname(code)) + "</div>" +
    '<div class="v">' + fmt(L.v, i.dec) + '<span class="u">' + esc(iunit(code)) + "</span></div>" +
    prov(code, L.y, t("مصر", "Egypt")) +
    indEx(code) +
    "</div>";
}
function overviewFacts() {
  var items = [];
  var w = latest("WHEAT_P", "EGY"), w0 = earliest("WHEAT_P", "EGY");
  var y = latest("WHEAT_Y", "EGY"), y0 = earliest("WHEAT_Y", "EGY");
  if (w && w0 && y && y0) items.push(t(
    "مصر حصدت " + fmt(w.v, 0) + " طن قمح في " + w.y + "، مقابل " + fmt(w0.v, 0) + " طن في " + w0.y + "، بينما ارتفعت الإنتاجية من " +
      fmt(y0.v, 0) + " إلى " + fmt(y.v, 0) + " كجم للهكتار.",
    "Egypt harvested " + fmt(w.v, 0) + " tonnes of wheat in " + w.y + ", against " + fmt(w0.v, 0) + " tonnes in " + w0.y + ", while yield rose from " +
      fmt(y0.v, 0) + " to " + fmt(y.v, 0) + " kg per hectare."));
  var prod = latest("WHEAT_P", "EGY"), sup = latest("WHEAT_SUP", "EGY");
  if (prod && sup && prod.y === sup.y) {
    var ss = ratio(prod.v / 1000, sup.v);
    items.push(t(
      "في " + prod.y + " كان إنتاج مصر من القمح يساوي " + pct(ss) + " من إجمالي القمح المتاح للاستخدام في البلد، والباقي جاء من الواردات والمخزون.",
      "In " + prod.y + " Egypt's wheat harvest equalled " + pct(ss) + " of all wheat available for use in the country; the rest came from imports and stocks."));
  }
  var k = latest("KCAL", "EGY"), kr = rankOf("KCAL", "EGY");
  if (k && kr) items.push(t(
    "الطاقة الغذائية المتاحة في مصر " + fmt(k.v, 0) + " كيلو كالوري للفرد في اليوم (" + k.y + ")، وهي المرتبة " + kr.rank + " من " + CTC.length + " دول في هذا البرنامج.",
    "Food energy available in Egypt is " + fmt(k.v, 0) + " kcal per person per day (" + k.y + "), rank " + kr.rank + " of " + CTC.length + " countries in this app."));
  var u = latest("UNDERNOUR", "EGY"), un = latest("UNDERNOUR_N", "EGY");
  if (u) items.push(t(
    "نقص التغذية يمس " + pct(u.v) + " من السكان في متوسط " + ylabel("UNDERNOUR", u.y) + (un ? "، أي نحو " + fmt(un.v, 1) + " مليون نسمة" : "") + ".",
    "Undernourishment affects " + pct(u.v) + " of the population in the " + ylabel("UNDERNOUR", u.y) + " average" + (un ? ", about " + fmt(un.v, 1) + " million people" : "") + "."));
  var wi = latest("WHEAT_IMP", "EGY");
  if (wi) items.push(t(
    "واردات القمح في " + wi.y + " كانت " + fmt(wi.v, 0) + " ألف طن، أي أكثر من إنتاج مصر في نفس السنة.",
    "Wheat imports in " + wi.y + " were " + fmt(wi.v, 0) + " thousand tonnes, more than Egypt's own harvest in the same year."));
  return items;
}
function viewOverview() {
  var h = "<h2>" + t("مصر والغذاء في أرقام", "Egypt and food in numbers") + "</h2>" +
    '<p class="lede">' + t(
      "آخر رقم نشرته الفاو لكل مؤشر من المؤشرات التسعة والثلاثين، مع اسم المؤشر وسنته تحت كل رقم. اضغط «شرح مبسط» تحت أي رقم لو عايز تعرف هو بيقيس إيه.",
      "The latest number FAO published for each of the thirty-nine indicators, with the indicator name and year under every figure. Open “Plain explanation” under any figure to see what it measures.") + "</p>" +
    ex("screen:overview");
  h += '<div class="grid g4">' + KPI.map(kpiCard).join("") + "</div>";

  var items = overviewFacts();
  if (items.length) {
    h += '<div class="card"><h3>' + t("خمس جمل محسوبة من الأرقام فوق", "Five sentences computed from the numbers above") + "</h3><ul class=\"plain\">" +
      items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      cap(t("كل جملة محسوبة من اللقطة المخزّنة؛ مفيش استنتاج عن الأسباب، ومفيش مقارنة بين مؤشرين مختلفين.",
            "Each sentence is computed from the stored snapshot; none of them infers a cause, and none compares two different indicators.")) + "</div>";
  }

  /* wheat yield: Egypt against three peers */
  var peers = ["EGY", "TUR", "MAR", "SAU"];
  var y0 = 1961, y1 = IND.WHEAT_Y.y1;
  var lines = peers.map(function (c) {
    var pts = [];
    for (var yy = y0; yy <= y1; yy++) pts.push([yy, val("WHEAT_Y", c, yy)]);
    return { label: cname(c), color: ctyColor(c), pts: pts };
  });
  h += '<div class="card"><h3>' + t("إنتاجية القمح: مصر وثلاث دول مقارنة", "Wheat yield: Egypt and three peers") + "</h3>" +
    legend(lines) + svgLine(lines, { y0: y0, y1: y1, dec: 0, aria: t("إنتاجية القمح", "Wheat yield") }) +
    cap(t("مؤشر <code>WHEAT_Y</code>، كجم/هكتار، " + y0 + "–" + y1 + ". النقط هي السنوات المنشورة فقط.",
          "Indicator <code>WHEAT_Y</code>, kg/ha, " + y0 + "–" + y1 + ". Dots are published years only.")) +
    ex("chart:overview-wheat") + "</div>";

  /* food supply per person */
  var k0 = IND.KCAL.y0, k1 = IND.KCAL.y1, kpts = [];
  for (var ky = k0; ky <= k1; ky++) kpts.push([ky, val("KCAL", "EGY", ky)]);
  h += '<div class="card"><h3>' + t("الطاقة الغذائية المتاحة للفرد في مصر", "Food energy available per person in Egypt") + "</h3>" +
    svgLine([{ label: t("مصر", "Egypt"), color: COLORS[0], pts: kpts }], { y0: k0, y1: k1, dec: 0, aria: t("الطاقة الغذائية", "Food supply") }) +
    cap(t("مؤشر <code>KCAL</code>، كيلو كالوري للفرد في اليوم، " + k0 + "–" + k1 + ". جداول الموازين الغذائية الحالية بتبدأ من 2010، فمفيش قبلها في هذه اللقطة.",
          "Indicator <code>KCAL</code>, kcal per person per day, " + k0 + "–" + k1 + ". The current food balance sheets start in 2010, so nothing earlier is in this snapshot.")) +
    ex("chart:overview-kcal") + "</div>";

  /* coverage table */
  var rows = CODES.map(function (code) {
    var c = coverage(code, "EGY");
    return [esc(iname(code)) + '<div class="prov">' + nd(code) + "</div>", c.y0 === null ? "—" : String(c.y0),
      c.y1 === null ? "—" : String(c.y1), String(c.n), c.missing.length ? '<span class="badge missing">' + c.missing.length + "</span>" : '<span class="badge">0</span>',
      c.missing.length ? c.missing.join(", ") : t("لا يوجد", "none")];
  });
  h += '<div class="card"><h3>' + t("تغطية البيانات لمصر", "Data coverage for Egypt") + "</h3>" +
    tbl([t("المؤشر", "Indicator"), t("أول سنة", "First year"), t("آخر سنة", "Last year"), t("سنوات فيها رقم", "Years with a number"),
         t("سنوات ناقصة", "Missing years"), t("السنوات الناقصة", "The missing years")], rows) +
    cap(t("محسوب من اللقطة المخزّنة. «سنوات ناقصة» هي السنوات بين أول وآخر سنة منشورة وليس فيها رقم.",
          "Computed from the stored snapshot. “Missing years” are years between the first and last published year that carry no number.")) +
    ex("table:coverage") +
    '<div class="ctl-notes">' + ex("ctl:export") + '<button type="button" class="dl" data-csv="overview">' +
    t("تنزيل جدول التغطية CSV", "Download coverage CSV") + "</button></div></div>";
  return h;
}

/* ---------------- series ---------------- */
function seriesYears(code) {
  var i = IND[code];
  return { y0: i.y0, y1: i.y1 };
}
function viewSeries() {
  var code = state.ind, i = IND[code], R = seriesYears(code);
  var startOpts = [R.y0].concat([1990, 2000, 2005, 2010, 2015, 2020].filter(function (y) { return y > R.y0 && y < R.y1; }));
  var from = state.from !== undefined && state.from >= R.y0 ? state.from : R.y0;
  var sel = CTC.filter(function (c) { return state.sel[c]; });
  var lines = sel.map(function (c) {
    var pts = [];
    for (var y = from; y <= R.y1; y++) pts.push([y, val(code, c, y)]);
    return { label: cname(c), color: ctyColor(c), pts: pts };
  });
  var h = "<h2>" + t("السلاسل الزمنية", "Time series") + "</h2>" +
    '<p class="lede">' + t("اختر مؤشراً ودولاً، وشوف كل سنة برقمها. الفراغات بتفضل فراغات.",
      "Pick an indicator and countries, and see every year with its number. Gaps stay gaps.") + "</p>" + ex("screen:series");
  h += '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("اختيارات هذا الرسم", "This chart's settings") + "</div>" +
    '<div class="ctl-row"><div class="fld"><label for="indSel">' + t("المؤشر", "Indicator") + '</label><select id="indSel">' +
    CODES.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + " (" + esc(iunit(c)) + ")</option>"; }).join("") +
    "</select></div>" +
    '<div class="fld"><label for="fromSel">' + t("من سنة", "From year") + '</label><select id="fromSel">' +
    startOpts.map(function (y) { return '<option value="' + y + '"' + (y === from ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label>' + t("الدول", "Countries") + '</label><div class="chips" id="ctyChips">' +
    CTC.map(function (c) { return '<button type="button" class="chip" data-cty="' + c + '" aria-pressed="' + (state.sel[c] ? "true" : "false") + '">' + esc(cname(c)) + "</button>"; }).join("") +
    "</div></div></div>" +
    '<div class="ctl-notes">' + ex("ctl:indicator") + ex("ctl:countries") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(i.item_en) + " · " + esc(i.element_en) + " · " + esc(iunit(code)) + "</span></div>" +
    legend(lines) + svgLine(lines, { y0: from, y1: R.y1, dec: i.dec, aria: iname(code) }) +
    cap(t("مؤشر <code>" + code + "</code>، " + from + "–" + R.y1 + "، فاوستات. النقط هي السنوات المنشورة فقط؛ الخط بيقف عند السنة الناقصة ويكمل بعدها.",
          "Indicator <code>" + code + "</code>, " + from + "–" + R.y1 + ", FAOSTAT. Dots are published years only; the line stops at a missing year and resumes after it.")) +
    ex("chart:series") + "</div>";

  /* table */
  var head = [t("السنة", "Year")].concat(sel.map(function (c) { return esc(cname(c)); }));
  var rows = [];
  for (var y = from; y <= R.y1; y++) {
    var r = [ylabel(code, y)];
    sel.forEach(function (c) {
      var v = val(code, c, y);
      r.push(v === null ? { html: "—", cls: "miss" } : { html: fmt(v, i.dec), cls: "num" });
    });
    rows.push(r);
  }
  h += '<div class="card"><h3>' + t("نفس الأرقام في جدول", "The same numbers in a table") + "</h3>" + tbl(head, rows) + ex("table:series");
  var missNotes = sel.map(function (c) {
    var cv = coverage(code, c);
    if (!cv.missing.length) return null;
    return "<li><b>" + esc(cname(c)) + "</b>: " + cv.missing.length + " " + t("سنة ناقصة بين " + cv.y0 + " و" + cv.y1 + " — ", "missing years between " + cv.y0 + " and " + cv.y1 + " — ") + cv.missing.join(", ") + "</li>";
  }).filter(Boolean);
  if (missNotes.length) h += note(t("سنوات بلا رقم منشور (لم تُملأ ولم تُقدَّر هنا):", "Years with no published number (not filled, not estimated here):") + '<ul class="plain">' + missNotes.join("") + "</ul>");
  h += '<div class="ctl-notes"><button type="button" class="dl" data-csv="series">' + t("تنزيل هذه السلسلة CSV", "Download this series CSV") + "</button></div></div>";
  return h;
}

/* ---------------- compare ---------------- */
function viewCompare() {
  var code = state.ind, i = IND[code];
  var rows = rankAt(code, 9999, dirOf(code));
  var top = rows[0], bot = rows[rows.length - 1];
  var h = "<h2>" + t("مقارنة الدول", "Country comparison") + "</h2>" +
    '<p class="lede">' + t("نفس المؤشر في الدول العشر، كل دولة بآخر سنة عندها. سنة كل رقم مكتوبة جنبه.",
      "The same indicator for the ten countries, each at its own latest year. Every number carries its year.") + "</p>" + ex("screen:compare");
  h += '<div class="card"><div class="controls"><div class="ctl-h"><span class="ctl-i">▦</span>' +
    t("اختيار المؤشر", "Indicator choice") + '</div><div class="ctl-row"><div class="fld"><label for="indSelC">' +
    t("المؤشر", "Indicator") + '</label><select id="indSelC">' +
    CODES.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") +
    "</select></div></div><div class=\"ctl-notes\">" + ex("ctl:indicator") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(i.item_en) + " · " + esc(i.element_en) + " · " + esc(iunit(code)) + "</span></div>" +
    svgBars(rows.map(function (r) { return { label: cname(r.cty), v: r.v, year: r.y, color: ctyColor(r.cty) }; }), { dec: i.dec, aria: iname(code) }) +
    cap(t("آخر سنة متاحة لكل دولة على حدة، مؤشر <code>" + code + "</code>. الأعمدة مش كلها من نفس السنة، والمحور بيبدأ من صفر." +
          (DOWN[code] ? t(" المؤشر ده رقمه أعلى معناه أسوأ، فالترتيب من الأقل للأعلى.", " For this indicator a higher number is worse, so the order runs from lowest to highest.") : ""),
          "Each country's own latest available year, indicator <code>" + code + "</code>. The bars are not all from the same year, and the axis starts at zero." +
          (DOWN[code] ? " For this indicator a higher number is worse, so the order runs from lowest to highest." : ""))) +
    ex("chart:compare") + "</div>";

  var trows = rows.map(function (r) {
    return ["<b>" + esc(cname(r.cty)) + "</b>", fmt(r.v, i.dec) + ' <span class="prov">' + esc(iunit(code)) + "</span>", ylabel(code, r.y),
      String(coverage(code, r.cty).n), fmt(r.v - bot.v, i.dec), fmt(top.v - r.v, i.dec)];
  });
  h += '<div class="card"><h3>' + t("الأرقام والفرق", "The numbers and the gaps") + "</h3>" +
    tbl([t("الدولة", "Country"), t("القيمة", "Value"), t("السنة", "Year"), t("سنوات متاحة", "Years available"),
         t("الفرق عن الأقل", "Gap to lowest"), t("الفرق عن الأعلى", "Gap to highest")], trows) +
    cap(t("الفرق محسوب من القيم المعروضة في نفس الجدول، مش من سنة واحدة موحدة. المؤشرات اللي رقمها أعلى أفضل (زي الإنتاجية) واللي رقمها أعلى أسوأ (زي نقص التغذية) الاتنين معروضين بنفس الشكل، والاتجاه مكتوب في شرح المؤشر.",
          "Gaps are computed from the values shown in this table, not from one common year. Indicators where higher is better (yield) and where higher is worse (undernourishment) are shown the same way; the direction is stated in the indicator's explanation.")) +
    ex("table:compare") + '<div class="ctl-notes"><button type="button" class="dl" data-csv="compare">' +
    t("تنزيل المقارنة CSV", "Download comparison CSV") + "</button></div></div>";
  return h;
}
