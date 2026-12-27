/* ============================================================================
   Part 4 of 4b: simulation, analyses frame, sources, wiring
   ========================================================================== */
var SIM_INDS = ["WHEAT_P", "WHEAT_A", "WHEAT_Y", "CEREAL_P", "CEREAL_A", "CEREAL_Y", "MAIZE_P", "RICE_P",
                "VEG_P", "MILK_P", "MEAT_P", "AGRI_LAND", "CROPLAND", "IRRIG", "FOREST", "FERT_N",
                "FERT_N_T", "FERT_P_T", "FERT_K_T", "PEST", "KCAL", "PROTEIN", "WHEAT_KCAL", "WHEAT_IMP",
                "WHEAT_SUP", "CEREAL_IMP", "CEREAL_SUP", "UNDERNOUR", "UNDERNOUR_N", "SEV_FI", "MODSEV_FI",
                "STUNT", "AGRI_GHG", "AFS_GHG", "FOOD_IDX", "FOOD_IDX_PC", "AGRI_GVA", "POP", "WHEAT_PP"];
function histRate(code, cty) {
  var c = chg(code, cty, 1990, 9999);
  if (!c.ok || !c.cagr) return null;
  return { r: c.cagr, c: c };
}
function project(code, cty, horizon, rate) {
  var L = latest(code, cty);
  if (!L) return null;
  var base = L.v, t0 = L.y, out = [];
  for (var y = t0; y <= horizon; y++) {
    var v = base * Math.pow(1 + rate, y - t0);
    if (v < 0) v = 0;
    out.push([y, Math.round(v * 1000) / 1000]);
  }
  return { base: base, t0: t0, pts: out };
}
function viewSimulate() {
  var code = state.sim.ind, cty = state.sim.cty, horizon = state.sim.horizon;
  var i = IND[code], L = latest(code, cty);
  var hr = histRate(code, cty);
  if (hr && state.sim.rate === null) state.sim.rate = hr.r;
  var rate = state.sim.rate === null || state.sim.rate === undefined ? (hr ? hr.r : 0) : state.sim.rate;
  var h = "<h2>" + t("محاكاة", "Simulation") + "</h2>" +
    '<p class="lede">' + t("مش تنبؤ. ده حساب: آخر رقم مقاس، ومعدل تغيير تختاره أنت، والنتيجة معادلة ظاهرة — مش رقم منشور من الفاو.",
      "Not a forecast. It is arithmetic: the latest measured value, a rate of change you choose, and the result is a visible formula — not a number FAO published.") + "</p>" + ex("screen:simulate");
  if (!L) return h + note(t("لا توجد بيانات لهذا المؤشر في هذه الدولة.", "No data for this indicator in this country."));

  h += '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("إعدادات المحاكاة", "Simulation settings") + "</div>" +
    '<div class="ctl-row">' +
    '<div class="fld"><label for="simInd">' + t("المؤشر", "Indicator") + '</label><select id="simInd">' +
    SIM_INDS.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label for="simCty">' + t("الدولة", "Country") + '</label><select id="simCty">' +
    CTC.map(function (c) { return '<option value="' + c + '"' + (c === cty ? " selected" : "") + ">" + esc(cname(c)) + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label for="simRate">' + t("المعدل السنوي", "Annual rate") + " (% " + t("في السنة", "per year") + ')</label><input id="simRate" type="number" step="0.1" value="' + (rate * 100).toFixed(2) + '" style="width:120px"></div>' +
    '<div class="fld"><label for="simHz">' + t("لسنة", "Until") + '</label><select id="simHz">' +
    [2030, 2035, 2040, 2045, 2050].filter(function (y) { return y > L.y; }).map(function (y) { return '<option value="' + y + '"' + (y === horizon ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>" +
    (hr ? '<div class="fld"><label>&nbsp;</label><button type="button" class="chip" id="simHist">' + t("استخدم المعدل التاريخي (" + (hr.r * 100).toFixed(2) + "%)", "Use the historical rate (" + (hr.r * 100).toFixed(2) + "%)") + "</button></div>" : "") +
    "</div>" +
    '<div class="ctl-notes">' + ex("ctl:indicator") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(i.item_en) + " · " + esc(i.element_en) + " · " + esc(iunit(code)) + " · " +
    esc(t("أساس الإسقاط: ", "projection base: ")) + nd(ylabel(code, L.y)) + "</span></div>";

  var hist = [];
  for (var y = IND[code].y0; y <= L.y; y++) hist.push([y, val(code, cty, y)]);
  var proj = project(code, cty, horizon, rate).pts.filter(function (p) { return p[0] >= L.y; });
  var lines = [
    { label: t("مقاس", "Measured") + " · " + cname(cty), color: COLORS[0], pts: hist },
    { label: t("إسقاط", "Projection") + " · " + cname(cty), color: COLORS[2], pts: proj, dash: true }
  ];
  h += legend(lines) + svgLine(lines, { y0: IND[code].y0, y1: horizon, dec: i.dec, aria: t("إسقاط", "Projection") }) +
    cap(t("الخط المتصل بيانات منشورة؛ المتقطع حساب من المعدل اللي في الخانة. سنة الأساس " + ylabel(code, L.y) + " هي آخر رقم مقاس.",
          "The solid line is published data; the dashed line is arithmetic from the rate in the box. The base year " + ylabel(code, L.y) + " is the last measured value.")) +
    ex("chart:sim") + "</div>";

  var pr = project(code, cty, horizon, rate);
  var end = pr.pts[pr.pts.length - 1];
  var formulaTxt = "value(t) = value(" + L.y + ") × (1 + r)^(t − " + L.y + ")\nvalue(" + L.y + ") = " + fmt(L.v, i.dec) + "   r = " + (rate * 100).toFixed(2) + "% per year\nvalue(" + horizon + ") = " + fmt(end[1], i.dec);
  h += '<div class="card"><h3>' + t("المعادلة والافتراضات", "The formula and the assumptions") + "</h3>" +
    formula(formulaTxt) +
    '<ul class="assump">' +
    '<li><span class="k">' + t("نقطة البداية", "Starting point") + '</span><span class="val">' + fmt(L.v, i.dec) + " " + esc(iunit(code)) + " · " + esc(t("مؤشر ", "indicator ") + code) + " · " + ylabel(code, L.y) + "</span></li>" +
    '<li><span class="k">' + t("المعدل المستخدم", "Rate used") + '</span><span class="val">' + (rate * 100).toFixed(2) + " % " + t("في السنة", "per year") + "</span></li>" +
    '<li><span class="k">' + t("الأفق", "Horizon") + '</span><span class="val">' + horizon + " (" + (horizon - L.y) + " " + t("سنة", "years") + ")</span></li>" +
    '<li><span class="k">' + t("القيمة عند الأفق", "Value at the horizon") + '</span><span class="val">' + fmt(end[1], i.dec) + " " + esc(iunit(code)) + "</span></li>" +
    '<li><span class="k">' + t("الفرق عن الأساس", "Change from the base") + '</span><span class="val">' + sgn(end[1] - L.v, i.dec) + "</span></li>" +
    "</ul>" +
    note(t("<b>افتراضات صريحة:</b> المعدل ثابت طول المدة، ومفيش أوبئة أو حروب أو أزمات مائية أو اقتصادية، ومفيش تغيير في تعريف المؤشر أو طريقة تقديره. أي واحد من دول يتغير، الرقم يتغير. ده مش إسقاط من الفاو ومش تنبؤ إحصائي.",
           "<b>Explicit assumptions:</b> the rate stays constant for the whole period; there are no epidemics, wars, water crises or economic shocks; and the indicator's definition and estimation method do not change. If any of those change, the number changes. This is not an FAO projection and not a statistical forecast."), "proj") +
    ex("method:formula") + "</div>";

  var trows = pr.pts.filter(function (p) { return (p[0] - L.y) % 5 === 0 || p[0] === L.y; }).map(function (p) {
    var measured = val(code, cty, p[0]);
    return [String(p[0]), measured === null ? { html: "—", cls: "miss" } : { html: fmt(measured, i.dec), cls: "num" },
      p[0] === L.y ? { html: "—", cls: "miss" } : { html: fmt(p[1], i.dec), cls: "num" },
      p[0] === L.y ? "—" : sgn(p[1] - L.v, i.dec)];
  });
  h += '<div class="card"><h3>' + t("القيم سنة بخمس سنين", "Values every five years") + "</h3>" +
    tbl([t("السنة", "Year"), t("مقاس", "Measured"), t("إسقاط", "Projection"), t("الفرق عن الأساس", "Change from base")], trows) +
    cap(t("عمود «مقاس» فيه رقم منشور فقط. عمود «إسقاط» حساب البرنامج، ومكتوب «—» عند سنة الأساس لأنها مش إسقاط.",
          "The “measured” column holds published numbers only. The “projection” column is the app's arithmetic, and shows a dash at the base year because that year is not a projection.")) +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sim">' + t("تنزيل الإسقاط CSV", "Download projection CSV") + "</button></div></div>";

  var target = state.sim.target;
  if (target === null || target === undefined) target = Math.round(L.v * 1.1 * 100) / 100;
  var need = L.v > 0 && target > 0 ? Math.pow(target / L.v, 1 / (horizon - L.y)) - 1 : null;
  h += '<div class="card"><h3>' + t("بالعكس: إيه المعدل المطلوب للوصول لهدف؟", "In reverse: what rate reaches a target?") + "</h3>" +
    '<div class="controls"><div class="ctl-row"><div class="fld"><label for="simTarget">' +
    t("الهدف سنة " + horizon, "Target in " + horizon) + " (" + esc(iunit(code)) + ')</label><input id="simTarget" type="number" step="0.1" value="' + target + '" style="width:130px"></div></div></div>' +
    (need === null ? note(t("الهدف لازم يكون أكبر من صفر لهذا المؤشر.", "The target must be above zero for this indicator.")) :
      figs([[t("الهدف", "Target"), fmt(target, i.dec), iunit(code), horizon + ""],
            [t("المعدل المطلوب", "Required rate"), (need * 100).toFixed(2), "% " + t("في السنة", "per year"), t("محسوب", "computed")],
            [t("المعدل الحالي في الخانة", "Rate in the box"), (rate * 100).toFixed(2), "% " + t("في السنة", "per year"), t("اختيارك", "your choice")]]) +
      concl(t("لو الهدف " + fmt(target, i.dec) + " " + iunit(code) + " سنة " + horizon + "، فالمعدل المطلوب " + (need * 100).toFixed(2) +
        "% في السنة، مقابل " + (rate * 100).toFixed(2) + "% في الخانة. الرقم محسوب من نفس المعادلة بالعكس، ومش معناه إن المعدل ده ممكن أو مستدام — ده حساب رياضي فقط.",
        "If the target is " + fmt(target, i.dec) + " " + iunit(code) + " in " + horizon + ", the required rate is " + (need * 100).toFixed(2) +
        "% per year, against " + (rate * 100).toFixed(2) + "% in the box. The number comes from the same formula run backwards; it does not mean that rate is achievable or sustainable — it is arithmetic only.")));
  return h;
}

/* ---------------- numbered analyses ---------------- */
var SECS = [], ANA = [];
function sec(id, ar, en) { SECS.push({ id: id, ar: ar, en: en }); }
function ana(o) { o.n = ANA.length + 1; ANA.push(o); return o; }
function secName(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return t(SECS[i].ar, SECS[i].en); return ""; }

/*__ANALYSES__*/

function anaBody(a) {
  var r = a.run();
  var h = r.html || "";
  if (r.f) h += formula(r.f);
  if (r.as) h += cap("<b>" + t("الافتراض", "Assumption") + ":</b> " + r.as);
  if (r.cn) h += concl(r.cn);
  return h;
}
function provInline(inds) {
  if (!inds || !inds.length) return "";
  return inds.map(function (c) {
    var L = latest(c, "EGY");
    return nd(c) + " (" + esc(iname(c)) + (L ? ", " + t("آخر سنة ", "latest ") + ylabel(c, L.y) : "") + ")";
  }).join(" · ") + " · " + esc(t(META.publisher_ar, META.publisher_en));
}
function anaExplain(a) {
  var e = a.ex;
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" +
      (e.where ? t(e.where[0], e.where[1]) : provInline(a.inds)) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function anaCard(a) {
  var lbl = t("نسخ رابط التحليل ", "Copy link to analysis ");
  return '<section class="ana" id="a' + a.n + '" data-n="' + a.n + '" data-sec="' + a.sec + '">' +
    '<div class="ana-h"><span class="ana-n" aria-hidden="true">' + a.n + "</span>" +
    '<div><h4 class="ana-t">' + esc(t(a.t[0], a.t[1])) + "</h4>" +
    '<div class="ana-s">' + esc(t(a.s[0], a.s[1])) + "</div></div>" +
    '<button type="button" class="ana-link" data-copy="' + a.n + '" title="' + esc(lbl + a.n) + '" aria-label="' + esc(lbl + a.n) + '">' +
    t("رابط", "Link") + "</button></div>" +
    '<div class="ana-b">' + anaBody(a) + "</div>" + anaExplain(a) + "</section>";
}
function normQ(s) {
  return String(s || "").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/\s+/g, " ").trim();
}
function viewAnalyses() {
  var h = "<h2>" + t("التحليلات المرقّمة", "Numbered analyses") + "</h2>" +
    '<p class="lede">' + t("كل تحليل بيحسب أرقامه من اللقطة المخزّنة، وبيعرض المعادلة والافتراض والخلاصة. مفيش استنتاج عن الأسباب.",
      "Each analysis computes its figures from the stored snapshot and shows the formula, the assumption and the conclusion. None of them infers causes.") + "</p>" + ex("screen:analyses");
  h += '<div class="card"><div class="controls"><div class="ctl-row"><div class="fld" style="flex:1 1 320px">' +
    '<label for="anaQ">' + t("ابحث في التحليلات", "Search the analyses") + '</label>' +
    '<input id="anaQ" type="search" value="' + esc(state.anaQ) + '" placeholder="' +
    esc(t("مثال: قمح، أرض، واردات، 12", "e.g. wheat, land, imports, 12")) + '" style="width:100%"></div></div>' +
    '<div class="ctl-notes">' + ex("ctl:export") + "</div></div>";
  h += '<div class="toc">';
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="toc-s"><div class="toc-h">' + esc(t(s.ar, s.en)) + " · " + list.length + "</div><div class=\"toc-l\">" +
      list.map(function (a) { return '<a href="#a' + a.n + '" data-goto="' + a.n + '"><span class="toc-n">' + a.n + "</span>" + esc(t(a.t[0], a.t[1])) + "</a>"; }).join("") +
      "</div></div>";
  });
  h += "</div></div>";
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="sec-h"><h3>' + esc(t(s.ar, s.en)) + "</h3><span><bdi>" + list[0].n + "–" + list[list.length - 1].n + "</bdi></span></div>";
    list.forEach(function (a) {
      a._q = normQ([a.n, a.t[0], a.t[1], a.s[0], a.s[1], (a.inds || []).join(" ")].join(" "));
      h += anaCard(a);
    });
  });
  return h;
}
function applyAnaFilter() {
  var q = normQ(state.anaQ);
  ANA.forEach(function (a) {
    var card = el("a" + a.n); if (!card) return;
    var show = !q || (a._q && a._q.indexOf(q) >= 0);
    card.style.display = show ? "" : "none";
  });
  document.querySelectorAll(".sec-h").forEach(function (sh) {
    var nx = sh.nextElementSibling, any = false;
    while (nx && nx.classList && nx.classList.contains("ana")) {
      if (nx.style.display !== "none") any = true;
      nx = nx.nextElementSibling;
    }
    sh.style.display = any ? "" : "none";
  });
}

/* ---------------- sources & method ---------------- */
function viewSources() {
  var vals = 0, inds = CODES.length;
  CODES.forEach(function (c) { CTC.forEach(function (k) { vals += years(c, k).length; }); });
  var h = "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>" +
    '<p class="lede">' + t("مين نشر البيانات، إزاي اتسحبت، وإيه اللي هي مش بتقوله.", "Who published the data, how it was downloaded, and what it does not say.") + "</p>" +
    ex("screen:sources");
  h += '<div class="card"><h3>' + t("المصدر", "The source") + "</h3>" +
    '<ul class="assump">' +
    '<li><span class="k">' + t("الناشر", "Publisher") + '</span><span class="val">' + esc(t(META.publisher_ar, META.publisher_en)) + "</span></li>" +
    '<li><span class="k">' + t("البوابة", "Portal") + '</span><span class="val"><a href="' + esc(META.portal) + '" target="_blank" rel="noopener">' + esc(META.portal) + "</a></span></li>" +
    '<li><span class="k">' + t("مسار التنزيل المستخدم", "Download path used") + '</span><span class="val">' + esc("https://bulks-faostat.fao.org/production/") + " — " + t("الملفات الرسمية الكاملة (Bulk downloads)", "the official bulk download files") + "</span></li>" +
    '<li><span class="k">' + t("الواجهة البرمجية (API)", "API") + '</span><span class="val">' + esc(META.api) + " — " + t("كانت راجعة خطأ 521 يوم السحب، فمستخدمتش", "it answered HTTP 521 on the download day, so it was not used") + "</span></li>" +
    '<li><span class="k">' + t("الترخيص كما تعلنه الفاو", "Licence as FAO states it") + '</span><span class="val">' + esc(META.licence) + " — " + esc(t("مع شروط الاستخدام الإضافية لقواعد البيانات الإحصائية", "with FAO's additional Statistical Database Terms of Use")) + "</span></li>" +
    '<li><span class="k">' + t("تاريخ سحب اللقطة", "Snapshot downloaded") + '</span><span class="val">' + esc(META.retrieved_utc) + "</span></li>" +
    '<li><span class="k">' + t("حجم اللقطة", "Snapshot size") + '</span><span class="val">' + inds + " " + t("مؤشراً · ", "indicators · ") + CTC.length + " " + t("دولة · ", "countries · ") + vals + " " + t("قيمة", "values") + "</span></li>" +
    "</ul>" + ex("method:source") + "</div>";

  /* licence block */
  h += '<div class="card"><h3>' + t("الترخيص والاستخدام التجاري", "Licence and commercial use") + "</h3>" +
    "<p>" + t("الفاو بتصدر قواعد بياناتها الإحصائية تحت رخصة <b>CC BY 4.0</b>، ومعاها شروط إضافية مكتوبة في صفحة «شروط استخدام قواعد البيانات الإحصائية». الملخص اللي يهمك:",
      "FAO publishes its statistical databases under <b>CC BY 4.0</b>, with additional terms in its Statistical Database Terms of Use. The summary that matters:") + "</p>" +
    '<ul class="plain">' +
    "<li>" + t("<b>مسموح:</b> الاستخدام والتنزيل والنسخ والتعديل وإعادة النشر، مع نسبة العمل للفاو.",
               "<b>Allowed:</b> use, download, copying, adaptation and re-dissemination, with attribution to FAO.") + "</li>" +
    "<li>" + t("<b>ممنوع:</b> استخدام البيانات في الترويج لمنتج أو شركة، أو أي استخدام يوحي بأن الفاو بتعتمد شركة أو منتج أو خدمة. وممنوع تحريف البيانات أو تمثيلها غلط.",
               "<b>Not allowed:</b> using the data to promote a commercial enterprise or its products, or in any way that suggests FAO endorses a company, product or service. Falsifying or misrepresenting the data is also prohibited.") + "</li>" +
    "<li>" + t("<b>الاقتباس المطلوب:</b> «FAO. [سنة آخر تحديث]. [اسم القاعدة: اسم الجدول]. [تاريخ الوصول]. [الرابط]. Licence: CC-BY-4.0.»",
               "<b>Required citation:</b> “FAO. [YYYY (year of last update)]. [Name of database: Name of dataset]. [Accessed on DD Month YYYY]. [URL]. Licence: CC-BY-4.0.”") + "</li>" +
    "<li>" + t("<b>نسبة العمل هنا:</b> ", "<b>Attribution used here:</b> ") + "FAO. 2026. FAOSTAT: " +
      esc(META.datasets.map(function (d) { return d.name; }).join("; ")) + ". " +
      t("تم الوصول في ", "Accessed on ") + esc(META.retrieved_utc.slice(0, 10)) + ". https://www.fao.org/faostat/en/. Licence: CC-BY-4.0." + "</li>" +
    "</ul>" +
    note(t("الخلاصة العملية: الأرقام تنفع للاستخدام التجاري، لكن ماينفعش تبقى جزءاً من إعلان أو ترويج، وماينفعش تقول إن الفاو بتوافق على منتجك.",
           "In practice: the numbers may be used commercially, but they may not be part of advertising or promotion, and you may not state that FAO endorses your product.")) +
    ex("method:licence") + "</div>";

  /* datasets */
  h += '<div class="card"><h3>' + t("الجداول المسحوبة من فاوستات", "The FAOSTAT datasets downloaded") + "</h3>" +
    tbl([t("الكود", "Code"), t("الجدول", "Dataset"), t("آخر تحديث عند الفاو", "FAO last update"), t("صفوف الملف الكامل", "Rows in the full file")],
      META.datasets.map(function (d) { return [nd(d.code), esc(d.name), String(d.updated), fmt(d.rows, 0)]; })) +
    cap(t("تاريخ آخر تحديث كل جدول منقول من فهرس التنزيل الرسمي لفاوستات يوم السحب. لو الفاو حدّثت جدولاً بعد كده، اللقطة دي مش هتعرف.",
          "Each dataset's last-update date is taken from FAOSTAT's own download index on the day of the download. If FAO updated a dataset after that, this snapshot does not know.")) + "</div>";

  /* indicators */
  var list = CODES.map(function (c) {
    var i = IND[c], cv = coverage(c, "EGY");
    return '<div class="ind-row"><div><b>' + esc(i.en) + '</b><div class="prov">' + nd(c) + " · " + esc(i.unit_en) +
      '</div><div class="prov">' + esc(i.ar) + "</div></div>" +
      '<div class="prov">' + t("السنوات", "Years") + ": " + i.y0 + "–" + i.y1 + "<br>" +
      t("قيم لمصر", "Egypt values") + ": " + cv.n + "<br>" +
      t("سنوات ناقصة", "Missing years") + ": " + (cv.missing.length ? cv.missing.join(", ") : t("لا يوجد", "none")) + "</div>" +
      '<div class="prov">' + t("الجدول والبند والعنصر", "Dataset, item, element") + ": " + esc(i.dataset) + " · " + esc(i.item_en) + " · " + esc(i.element_en) +
      (i.yaverage === 3 ? "<br>" + esc(t("متوسط ثلاث سنوات ينتهي بالسنة المعروضة", "three-year average ending in the year shown")) : "") + "</div></div>";
  }).join("");
  h += '<div class="card"><h3>' + t("المؤشرات المستخدمة كما تسميها الفاو", "The indicators, as FAO names them") + "</h3>" +
    '<div class="ind-list">' + list + "</div>" +
    cap(t("الأسماء الرسمية منقولة كما هي من فاوستات، والأسماء العربية ترجمة هذا البرنامج. العمود الأخير بيقول الجدول والبند والعنصر بالحرف: هو ده اللي بيحدد أي سلسلة اتخدت، ومفيش سلسلة تانية اتجمّعت معاها.",
          "Official names are copied from FAOSTAT as they are; the Arabic names are this app's translation. The last column names the dataset, item and element literally: that is what fixes which series was taken, and no other series was added to it.")) + "</div>";

  /* download */
  h += '<div class="card"><h3>' + t("إزاي اتسحبت البيانات", "How the data were downloaded") + "</h3>" +
    "<p>" + t("واجهة فاوستات البرمجية (fenixservices.fao.org/faostat/api/v1) كانت راجعة خطأ 521 يوم 26 ديسمبر 2026، فاتسحبت الملفات الرسمية الكاملة من سيرفر التنزيل، واتقرأ منها صفوف الدول العشر فقط. مفيش أي طلب شبكة وقت التشغيل.",
      "FAOSTAT's API (fenixservices.fao.org/faostat/api/v1) answered HTTP 521 on 26 December 2026, so the official bulk files were downloaded from the download server and only the ten countries' rows were read from them. There is no network request at run time.") + "</p>" +
    formula("GET https://bulks-faostat.fao.org/production/Production_Crops_Livestock_E_All_Data_(Normalized).zip\n" +
            "GET https://bulks-faostat.fao.org/production/FoodBalanceSheets_E_All_Data_(Normalized).zip\n" +
            "GET https://bulks-faostat.fao.org/production/Food_Security_Data_E_All_Data_(Normalized).zip\n" +
            "… and the same pattern for: Inputs_LandUse, Inputs_FertilizersNutrient, Inputs_Pesticides_Use,\n" +
            "  Emissions_Totals, Production_Indices, Value_of_Production, Population, Prices") +
    cap(t("كل ملف فيه صف لكل دولة ولكل بند ولكل عنصر ولكل سنة. البرنامج بيقرأ الصفوف اللي فيها كود الدولة (M49) للدول العشر بس، وبعدين يختار البند والعنصر المذكورين فوق.",
          "Each file has one row per country, item, element and year. The app reads only the rows whose M49 area code is one of the ten countries, then selects the item and element named above.")) + "</div>";

  /* limits */
  h += '<div class="card"><h3>' + t("حدود لازم تعرفها", "Limits you should know") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("<b>تقديرات مش إحصاء:</b> كثير من أرقام فاوستات محسوبة بنماذج لتعويض نقص التسجيل، وكل قيمة في الملف الأصلي معاها علامة (A رسمي، E تقدير، I مُقدَّر من جهة مستلمة، X من جهة خارجية). البرنامج بيعرض العلامات دي في تحليل منفصل.",
               "<b>Estimates, not counts:</b> many FAOSTAT values are model-based to make up for incomplete records, and every value in the original file carries a flag (A official, E estimated, I imputed by a receiving agency, X from an external organization). The app shows those flags in a separate analysis.") + "</li>" +
    "<li>" + t("<b>تغيير منهجية 2010:</b> جداول الموازين الغذائية الحالية بتبدأ من 2010، وفيه جداول قديمة بمنهجية مختلفة. البرنامج بيستخدم الجداول الحالية فقط، فسلسلة الطاقة الغذائية بتبدأ من 2010.",
               "<b>2010 methodology change:</b> the current food balance sheets start in 2010, and older tables use a different methodology. The app uses the current tables only, so the food supply series starts in 2010.") + "</li>" +
    "<li>" + t("<b>سنوات مختلفة:</b> آخر سنة متاحة مش واحدة لكل مؤشر (2024 للإنتاج، 2019 لبعض المؤشرات، 2025 لمؤشرات الأمن الغذائي بمتوسط ثلاث سنوات). أي مقارنة بتذكر سنة كل رقم.",
               "<b>Different years:</b> the latest available year differs by indicator (2024 for production, 2025 for the three-year food-security averages). Every comparison names each number's year.") + "</li>" +
    "<li>" + t("<b>مفيش سبب:</b> البرنامج بيوصف وبيحسب، ومابيقولش إن حاجة سببت حاجة. ارتباط رقمين مش دليل إن واحد سبب التاني.",
               "<b>No causes:</b> the app describes and computes; it does not say one thing caused another. Two numbers moving together is not evidence of cause.") + "</li>" +
    "<li>" + t("<b>مفيش تفصيل داخلي:</b> كل الأرقام على مستوى الدولة، مفيش محافظة ولا محصول بمحافظة، ومفيش أسعار تجزئة ولا تفاصيل تغذية فردية.",
               "<b>No sub-national detail:</b> every number is national; there is no governorate breakdown, no retail prices and no individual nutrition data.") + "</li>" +
    "</ul>" + ex("method:limits") + "</div>";

  h += '<div class="card"><h3>' + t("تحقق بنفسك", "Check it yourself") + "</h3>" +
    "<p>" + t("أي رقم في البرنامج تقدر تتأكد منه في دقيقة: نزّل ملف فاوستات للجدول المذكور، دوّر على الدولة والسنة والبند والعنصر، وقارن. جدول التغطية في صفحة النظرة العامة بيقول أي سنين موجودة.",
      "Any number in the app can be checked in a minute: download the FAOSTAT file for the dataset named, find the country, year, item and element, and compare. The coverage table on the overview screen says which years exist.") + "</p>" +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sources">' + t("تنزيل كل البيانات CSV", "Download all data as CSV") + "</button></div></div>";
  return h;
}

/* ---------------- CSV builders ---------------- */
function csvRows(which) {
  var rows = [];
  if (which === "sources") {
    rows.push(["indicator_code", "indicator_ar", "indicator_en", "unit_ar", "unit_en", "dataset", "item", "element", "country", "year", "year_label", "value"]);
    CODES.forEach(function (c) {
      CTC.forEach(function (k) {
        years(c, k).forEach(function (y) {
          rows.push([c, IND[c].ar, IND[c].en, IND[c].unit_ar, IND[c].unit_en, IND[c].dataset, IND[c].item_en, IND[c].element_en, k, y, ylabel(c, y), val(c, k, y)]);
        });
      });
    });
    return rows;
  }
  if (which === "overview") {
    rows.push(["indicator_code", "indicator_ar", "indicator_en", "unit", "latest_year", "latest_year_label", "latest_value", "first_year", "years_with_value", "missing_years"]);
    CODES.forEach(function (c) {
      var L = latest(c, "EGY"), cv = coverage(c, "EGY");
      rows.push([c, IND[c].ar, IND[c].en, IND[c].unit_en, L ? L.y : "", L ? ylabel(c, L.y) : "", L ? L.v : "", cv.y0 === null ? "" : cv.y0, cv.n, cv.missing.length]);
    });
    return rows;
  }
  if (which === "series") {
    var from = state.from || IND[state.ind].y0;
    rows.push(["indicator_code", "indicator_en", "country", "year", "year_label", "value"]);
    CTC.filter(function (c) { return state.sel[c]; }).forEach(function (k) {
      years(state.ind, k).forEach(function (y) { if (y >= from) rows.push([state.ind, IND[state.ind].en, k, y, ylabel(state.ind, y), val(state.ind, k, y)]); });
    });
    return rows;
  }
  if (which === "compare") {
    rows.push(["indicator_code", "indicator_en", "country", "latest_year", "latest_value", "years_available"]);
    rankAt(state.ind, 9999, dirOf(state.ind)).forEach(function (r) { rows.push([state.ind, IND[state.ind].en, r.cty, r.y, r.v, coverage(state.ind, r.cty).n]); });
    return rows;
  }
  if (which === "sim") {
    var code = state.sim.ind, cty = state.sim.cty, L = latest(code, cty);
    var hr2 = histRate(code, cty);
    var rate = state.sim.rate === null || state.sim.rate === undefined ? (hr2 ? hr2.r : 0) : state.sim.rate;
    var pr = project(code, cty, state.sim.horizon, rate);
    rows.push(["indicator_code", "indicator_en", "country", "year", "measured", "projection", "rate_per_year_percent"]);
    pr.pts.forEach(function (p) {
      rows.push([code, IND[code].en, cty, p[0], val(code, cty, p[0]) === null ? "" : val(code, cty, p[0]), p[0] === L.y ? "" : p[1], (rate * 100).toFixed(4)]);
    });
    return rows;
  }
  return rows;
}
function view() {
  switch (state.screen) {
    case "series": return viewSeries();
    case "compare": return viewCompare();
    case "simulate": return viewSimulate();
    case "analyses": return viewAnalyses();
    case "sources": return viewSources();
    default: return viewOverview();
  }
}

/* ---------------- shell: tabs, header, language, routing ---------------- */
var TABS = [
 { id: "overview", ar: "نظرة عامة", en: "Overview" },
 { id: "series", ar: "السلاسل الزمنية", en: "Series" },
 { id: "compare", ar: "مقارنة الدول", en: "Country comparison" },
 { id: "simulate", ar: "محاكاة", en: "Simulation" },
 { id: "analyses", ar: "التحليلات", en: "Analyses" },
 { id: "sources", ar: "المصادر والمنهج", en: "Sources & method" }
];
var state = {
 screen: "overview",
 ind: "WHEAT_Y",
 sel: { EGY: true, SAU: true, MAR: true, JOR: true, TUR: true, ZAF: true },
 sim: { ind: "WHEAT_Y", cty: "EGY", horizon: 2040, rate: null, target: null },
 anaQ: ""
};
function setHash() {
  var h = "#" + state.screen;
  if (state.screen === "series" || state.screen === "compare") h += "/" + state.ind;
  try { history.replaceState(null, "", h); } catch (e) {}
}
function readHash() {
  var h = (location.hash || "").replace(/^#/, "");
  if (!h) return;
  var parts = h.split("/");
  var s = parts[0];
  if (s === "a" && parts[1]) { state.screen = "analyses"; state.jump = Number(parts[1]); return; }
  for (var i = 0; i < TABS.length; i++) if (TABS[i].id === s) state.screen = s;
  if (parts[1] && IND[parts[1]]) state.ind = parts[1];
}
function renderTabs() {
  var box = el("tabs"); if (!box) return;
  box.innerHTML = TABS.map(function (x) {
    return '<button type="button" role="tab" id="tab-' + x.id + '" data-tab="' + x.id + '" aria-selected="' +
      (state.screen === x.id ? "true" : "false") + '">' + esc(t(x.ar, x.en)) + "</button>";
  }).join("");
}
function renderHead() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  document.title = t("فاوستات — مصر والغذاء والزراعة", "FAOSTAT — Egypt, food and farming");
  var ti = el("appTitle"); if (ti) ti.textContent = t("فاوستات — مصر والغذاء", "FAOSTAT — Egypt and food");
  var sub = el("appSub");
  if (sub) sub.textContent = t("منظمة الأغذية والزراعة · فاوستات · لقطة " + META.retrieved_utc.slice(0, 10),
                              "Food and Agriculture Organization · FAOSTAT · snapshot " + META.retrieved_utc.slice(0, 10));
  var lbl = el("lblDefault"); if (lbl) lbl.textContent = t("اللغة الافتراضية", "Default language");
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang") === LANG ? "true" : "false");
  });
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
}
function setLang(l) {
  LANG = l === "en" ? "en" : "ar";
  lsSet("fao.lang", LANG);
  render();
}
function setDefLang(l) {
  DEFLANG = l === "en" ? "en" : "ar";
  lsSet("fao.deflang", DEFLANG);
  setLang(DEFLANG);
}
function renderFoot() {
  var f = el("foot"); if (!f) return;
  f.innerHTML = '<div class="foot-in">' + t(
    "المصدر: منظمة الأغذية والزراعة للأمم المتحدة (الفاو) — فاوستات، ترخيص CC BY 4.0 مع شروط الاستخدام الإضافية. اللقطة: " + META.retrieved_utc.slice(0, 10) +
    ". البرنامج يعمل بالكامل بدون إنترنت من بيانات مخزّنة داخله، وكل رقم فيه يحمل اسم مؤشره وسنته.",
    "Source: Food and Agriculture Organization of the United Nations (FAO) — FAOSTAT, licence CC BY 4.0 with the additional terms of use. Snapshot: " + META.retrieved_utc.slice(0, 10) +
    ". The app runs fully offline from data stored inside it, and every figure names its indicator and year.") + "</div>";
}

var ERRORS = [];
window.addEventListener("error", function (e) { ERRORS.push(String(e.message || e.error || "error")); });

function render() {
  renderHead();
  renderTabs();
  var v = el("view");
  v.innerHTML = view();
  renderFoot();
  if (state.screen === "analyses") {
    applyAnaFilter();
    var q = el("anaQ");
    if (q) q.addEventListener("input", function () { state.anaQ = q.value; applyAnaFilter(); });
    if (state.jump) {
      var card = el("a" + state.jump);
      if (card) setTimeout(function () { card.scrollIntoView({ block: "start" }); }, 30);
      state.jump = null;
    }
  }
  setHash();
}

/* ---------------- events ---------------- */
document.addEventListener("click", function (ev) {
  var b = ev.target.closest ? ev.target.closest("[data-tab],[data-lang],[data-cty],[data-csv],[data-goto],[data-copy]") : null;
  if (!b) return;
  if (b.hasAttribute("data-tab")) { state.screen = b.getAttribute("data-tab"); render(); window.scrollTo(0, 0); return; }
  if (b.hasAttribute("data-lang")) { setLang(b.getAttribute("data-lang")); return; }
  if (b.hasAttribute("data-cty")) {
    var c = b.getAttribute("data-cty");
    if (c === "EGY") { state.sel.EGY = true; }
    else state.sel[c] = !state.sel[c];
    var any = CTC.some(function (k) { return k !== "EGY" && state.sel[k]; });
    if (!any) state.sel.EGY = true;
    render(); return;
  }
  if (b.hasAttribute("data-csv")) {
    var w = b.getAttribute("data-csv");
    var nm = "faostat-" + w + "-" + new Date().toISOString().slice(0, 10) + ".csv";
    csvDownload(nm, csvRows(w));
    return;
  }
  if (b.hasAttribute("data-goto")) {
    var n = b.getAttribute("data-goto");
    var card2 = el("a" + n);
    if (card2) card2.scrollIntoView({ block: "start" });
    return;
  }
  if (b.hasAttribute("data-copy")) {
    var nn = b.getAttribute("data-copy");
    var url = location.href.split("#")[0] + "#a" + nn;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { toast(t("تم نسخ الرابط", "Link copied")); }, function () { toast(url); });
    else toast(url);
    return;
  }
});
document.addEventListener("change", function (ev) {
  var x = ev.target;
  if (x.id === "indSel") { state.ind = x.value; state.from = undefined; render(); return; }
  if (x.id === "indSelC") { state.ind = x.value; render(); return; }
  if (x.id === "fromSel") { state.from = Number(x.value); render(); return; }
  if (x.id === "simInd") { state.sim.ind = x.value; state.sim.rate = null; state.sim.target = null; render(); return; }
  if (x.id === "simCty") { state.sim.cty = x.value; state.sim.rate = null; render(); return; }
  if (x.id === "simHz") { state.sim.horizon = Number(x.value); state.sim.target = null; render(); return; }
  if (x.id === "simRate") { state.sim.rate = Number(x.value) / 100; render(); return; }
  if (x.id === "simTarget") { state.sim.target = Number(x.value); render(); return; }
  if (x.hasAttribute("data-deflang")) { setDefLang(x.value); return; }
});

/* ---------------- boot ---------------- */
function boot() {
  var m = /[?&]lang=(ar|en)/.exec(location.search);
  if (m) { LANG = m[1]; lsSet("fao.lang", LANG); }
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });
  if (dl) dl.addEventListener("change", function () { setDefLang(dl.value); });
  readHash();
  render();
  if (/[?&]selftest=1/.test(location.search)) selfTest();
}
function selfTest() {
  var rep = { errors: [], steps: 0, langs: {} };
  var tabIds = TABS.map(function (x) { return x.id; });
  ["ar", "en"].forEach(function (lg) {
    LANG = lg; render();
    var r = { screens: {}, analyses: 0, details: 0, charts: 0, tables: 0, anaWithoutFigures: 0 };
    tabIds.forEach(function (id) {
      state.screen = id; render();
      var v = el("view");
      var txt = v.textContent || "";
      r.screens[id] = { chars: txt.length, charts: v.querySelectorAll("svg.chart").length, tables: v.querySelectorAll("table").length, expl: v.querySelectorAll("details.explain").length };
      r.charts += v.querySelectorAll("svg.chart").length;
      r.tables += v.querySelectorAll("table").length;
      rep.steps++;
    });
    state.screen = "analyses"; render();
    ANA.forEach(function (a) {
      var card = el("a" + a.n);
      if (card && (card.textContent || "").length > 120) r.analyses++;
      if (card && !card.querySelector(".figs")) r.anaWithoutFigures++;
      var d = card ? card.querySelectorAll("details.explain").length : 0;
      r.details += d;
    });
    document.querySelectorAll("details.explain").forEach(function (x) { x.open = true; rep.steps++; });
    if (state.screen === "analyses") {
      var q = el("anaQ"); if (q) { q.value = lg === "ar" ? "قمح" : "wheat"; q.dispatchEvent(new Event("input", { bubbles: true })); rep.steps++; }
    }
    state.screen = "series"; state.ind = "WHEAT_P"; render();
    var s = el("indSel"); if (s) { s.value = "WHEAT_P"; s.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var fs = el("fromSel"); if (fs) { fs.value = fs.options[Math.min(1, fs.options.length - 1)].value; fs.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var chip = document.querySelector('[data-cty="TUR"]'); if (chip) { chip.click(); rep.steps++; }
    state.screen = "compare"; state.ind = "KCAL"; render();
    var sc = el("indSelC"); if (sc) { sc.value = "KCAL"; sc.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    state.screen = "simulate"; render();
    ["simCty", "simHz", "simInd"].forEach(function (id) {
      var x = el(id);
      if (x) { x.value = x.options[x.options.length - 1].value; x.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    });
    var rr = el("simRate");
    if (rr) { rr.value = "1.5"; rr.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var hb = el("simHist"); if (hb) { hb.click(); rep.steps++; }
    var tg = el("simTarget");
    if (tg) { tg.value = "120"; tg.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    rep.langs[lg] = r;
  });
  rep.errors = ERRORS.slice();
  rep.counts = { analyses: ANA.length, sections: SECS.length, indicators: CODES.length, countries: CTC.length };
  var pre = document.createElement("pre");
  pre.id = "selftest";
  pre.textContent = "SELFTEST " + JSON.stringify(rep);
  document.body.appendChild(pre);
  window.__SELFTEST__ = rep;
}
boot();
})();
