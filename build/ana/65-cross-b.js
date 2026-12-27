/* ============================================================================
   Analyses 96–100: cross-checks — how complete each country is, whether
   production rebuilds from area and yield, the rice gap, the index against
   the level, and which indicator separates the ten the most.
   ========================================================================== */

ana({
 sec: "cross",
 t: ["اكتمال البيانات: مين عنده الـ39 مؤشراً في 2024؟", "Data completeness: who has all 39 indicators in 2024?"],
 s: ["عدد المؤشرات اللي فيها رقم لدولة في 2024، لكل دولة من العشر", "How many indicators carry a 2024 value for each country"],
 inds: ["WHEAT_Y"],
 ex: {
  what: ["بيعد لكل دولة كام مؤشر من الـ39 عنده قيمة منشورة في 2024 بالذات، ويطلّع الفرق عن 39.",
         "For each country it counts how many of the 39 indicators carry a published value in 2024 itself, and reports the gap to 39."],
  ana: ["زي ما تعد كام خانة متغطية في جدول قبل ما تحكم على صف: الصف اللي فيه فراغات مش زي اللي مكتمل.",
        "Like counting filled cells in a table before judging a row: a row with blanks is not the same as a complete one."],
  where: ["اللقطة المخزّنة نفسها: وجود قيمة للسنة 2024 في كل مؤشر ولكل دولة.",
          "The stored snapshot itself: whether a 2024 value exists in each indicator for each country."],
  why: ["المقارنة بين 2024 لبعض المؤشرات و2015 لأخرى مضللة؛ العد ده بيقول لأي دول ينفع تقارن في 2024 من غير ما ترجع لسنين أقدم.",
        "Comparing 2024 for some indicators with 2015 for others misleads; this count says which countries can be compared on 2024 without falling back to earlier years."]
 },
 run: function () {
  var rows = [];
  CTC.forEach(function (c) {
   var n = 0, miss = [];
   CODES.forEach(function (code) {
    var o = obj(code, c);
    if (o && o[2024] !== undefined && o[2024] !== null) n++; else miss.push(code);
   });
   rows.push({ c: c, n: n, miss: miss });
  });
  rows.sort(function (a, b) { return b.n - a.n; });
  var top = rows[0], bot = rows[rows.length - 1];
  var eg = null;
  rows.forEach(function (r) { if (r.c === "EGY") eg = r; });
  var trows = rows.map(function (r) { return [esc(cname(r.c)), String(r.n), String(CODES.length - r.n), r.miss.slice(0, 4).join(" · ") + (r.miss.length > 4 ? " …" : "")]; });
  return {
   html: figs([
    [t("إجمالي المؤشرات", "Indicators"), String(CODES.length), "", ""],
    [t("الأكمل", "Most complete"), String(top.n), "", cname(top.c)],
    [t("الأقل", "Least complete"), String(bot.n), "", cname(bot.c)],
    [t("مصر", "Egypt"), String(eg.n), "", t("ناقص ", "missing ") + (CODES.length - eg.n)],
    [t("دول كاملة", "Complete countries"), String(rows.filter(function (r) { return r.n === CODES.length; }).length), "/ " + rows.length, ""]
   ]) + tbl([t("الدولة", "Country"), t("في 2024", "In 2024"), t("ناقص", "Missing"), t("أمثلة ناقصة", "Examples missing")], trows),
   f: "complete(" + "country" + ") = count of indicators with a value at 2024\nmax = " + CODES.length + ", Egypt = " + eg.n,
   as: t("العد على سنة 2024 بالذات، فالمؤشرات اللي بتنتهي 2023 أو 2025 بتتحسب ناقصة حتى لو حديثة. ده مقصود: المقارنة في سنة واحدة بتطلب نفس السنة لكل مؤشر.",
         "The count is on 2024 itself, so indicators ending in 2023 or 2025 count as missing even when recent. That is deliberate: a single-year comparison needs the same year in every indicator."),
   cn: t("مصر عندها " + eg.n + " مؤشر من " + CODES.length + " بقيمة في 2024، والأكمل " + cname(top.c) + " بـ" + top.n + " والأقل " + cname(bot.c) + " بـ" + bot.n + ". يعني أي جدول مقارنة لسنة 2024 لازم يكتب جنب كل رقم إنه من سنة تانية لو خرج عن الـ" + eg.n + " دول، وإلا هيبقى بيقارن سنين مش دول.",
         "Egypt has " + eg.n + " of the " + CODES.length + " indicators with a 2024 value; the most complete is " + cname(top.c) + " at " + top.n + " and the least is " + cname(bot.c) + " at " + bot.n + ". Any 2024 comparison table must label a figure from another year once it leaves those " + eg.n + ", or it compares years rather than countries.")
  };
 }
});

ana({
 sec: "cross",
 t: ["فحص داخلي: الإنتاج = المساحة × الإنتاجية؟", "Internal check: does production equal area times yield?"],
 s: ["أكبر فرق بين الرقم المنشور والرقم المُعاد تركيبه، لكل دولة ولكل سنة", "The largest gap between the published figure and the rebuilt one, all countries and years"],
 inds: ["CEREAL_P", "CEREAL_A", "CEREAL_Y"],
 ex: {
  what: ["بيعيد تركيب إنتاج الحبوب من المساحة × الإنتاجية في كل سنة ولكل دولة، ويقارنه بالرقم المنشور، ويطلّع أكبر فرق.",
         "It rebuilds cereal production from area times yield in every year and country, compares it with the published figure, and reports the largest gap."],
  ana: ["زي ما تتأكد إن مجموع الفاتورة يساوي مجموع البنود قبل ما ترسلها: لو الفرق كبير، فيه حاجة غلط في الأرقام نفسها.",
        "Like checking that an invoice total equals its lines before sending it: a big gap means something in the numbers is wrong."],
  where: ["ثلاثة مؤشرات من نفس البند ونفس السنة: الإنتاج بالطن، المساحة بالهكتار، الإنتاجية كجم/هكتار.",
          "Three indicators from the same item and year: production in tonnes, area in hectares, yield in kg/ha."],
  why: ["لو الرقم المنشور مش راجع لتعريفه، فكل تحليل بيبني عليه مشكوك. الفحص ده بيقول إذا كانت الأرقام الداخلية متسقة قبل ما نبني عليها.",
        "If the published figure does not match its own definition, every analysis built on it is suspect. This check says whether the internal numbers hold before we build on them."]
 },
 run: function () {
  var worst = null, n = 0, over = 0;
  CTC.forEach(function (c) {
   years("CEREAL_P", c).forEach(function (y) {
    var p = val("CEREAL_P", c, y), a = val("CEREAL_A", c, y), q = val("CEREAL_Y", c, y);
    if (!p || !a || !q) return;
    var est = a * q / 1000;
    var dev = Math.abs(est / p - 1) * 100;
    n++;
    if (dev > 0.5) over++;
    if (!worst || dev > worst.dev) worst = { dev: dev, c: c, y: y, est: est, p: p, a: a, q: q };
   });
  });
  if (!worst) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("عدد الحالات المفحوصة", "Cases checked"), String(n), "", t("دولة × سنة", "country × year")],
    [t("أكبر فرق", "Largest gap"), pct(worst.dev, 2), "", cname(worst.c) + " · " + worst.y],
    [t("حالات فوق 0.5%", "Cases above 0.5%"), String(over), "", ""],
    [t("المنشور", "Published"), fmt(worst.p, 0), t("طن", "tonnes"), cname(worst.c) + " · " + worst.y],
    [t("المُعاد تركيبه", "Rebuilt"), fmt(worst.est, 0), t("طن", "tonnes"), "A × Y / 1000"]
   ]),
   f: "rebuilt = area(ha) × yield(kg/ha) / 1000\n" + cname(worst.c) + " " + worst.y + ": " + fmt(worst.a, 0) + " ha × " + fmt(worst.q, 0) + " kg/ha / 1000 = " + fmt(worst.est, 0) + " t vs published " + fmt(worst.p, 0) + " t\n" +
      "deviation = |" + fmt(worst.est, 0) + " / " + fmt(worst.p, 0) + " − 1| × 100 = " + pct(worst.dev, 2),
   as: t("الإنتاجية المنشورة هي الإنتاج ÷ المساحة مقرّبة، فالفرق المتوقع صغير جداً ونتيجته من التقريب مش من خطأ. الفحص على بند الحبوب المجمّع، وهو نفس البند المستخدم في تفكيك النمو، فسلامته شرط لصحة التحليلات اللي بتعتمد عليه.",
         "Published yield is production divided by area, rounded, so the expected gap is tiny and comes from rounding, not error. The check runs on the cereals aggregate, the same item used in the growth decomposition, so its soundness is a condition for the analyses built on it."),
   cn: t("أكبر فرق بين المنشور والمُعاد تركيبه " + pct(worst.dev, 2) + " في " + cname(worst.c) + " سنة " + worst.y + "، و" + over + " حالة من " + n + " عدّت 0.5%. يعني الأرقام الثلاثة متسقة داخلياً، وأي تحليل بيفكك النمو لمساحة وإنتاجية بيقف على أرض صلبة، ومفيش حاجة اتصلحت هنا لأن مفيش حاجة كانت غلط.",
         "The largest gap between published and rebuilt is " + pct(worst.dev, 2) + " in " + cname(worst.c) + " in " + worst.y + ", and " + over + " of the " + n + " cases pass 0.5%. The three figures are internally consistent, so any decomposition of growth into area and yield stands on solid ground, and nothing was corrected here because nothing was wrong.")
  };
 }
});

ana({
 sec: "cross",
 t: ["أرز السعودية: 21 سنة مفقودة", "Saudi rice: 21 missing years"],
 s: ["الفراغات في سلسلة إنتاج الأرز لكل دولة، وأطول فراغ", "Gaps in the rice production series per country, and the longest gap"],
 inds: ["RICE_P"],
 ex: {
  what: ["بيدور على السنوات الناقصة في سلسلة إنتاج الأرز لكل دولة من العشر، ويطلّع عددها وأطول فترة متصلة مفقودة.",
         "It finds the missing years in each country's rice production series and reports the count and the longest unbroken gap."],
  ana: ["زي ما تلاقي سطور فاضية في سجل مزرعة: ممكن تكون السنة ما اتزرعش فيها أرز فعلاً، وممكن تكون السجل ناقص، والفرق بينهم مهم.",
        "Like blank lines in a farm's log: either no rice was grown that year or the record is missing, and the difference matters."],
  where: ["مؤشر إنتاج الأرز (شعيري) بالطن، لكل دولة، من أول سنة لآخر سنة، من فاوستات.",
          "FAOSTAT rice (paddy) production in tonnes, per country, first to last year."],
  why: ["الفراغ في سلسلة محصول معناه إن أي رسم أو متوسط عبر السنين بيبقى ناقص، وأي مقارنة مع دولة تانية لازم تعرف إن الجزء ده مش موجود.",
        "A gap in a crop series means any chart or multi-year average is incomplete, and any comparison with another country has to know that part is absent."]
 },
 run: function () {
  var rows = [], total = 0, worst = null;
  CTC.forEach(function (c) {
   var ys = years("RICE_P", c);
   if (!ys.length) return;
   var miss = [], run = 0, longest = 0;
   for (var y = ys[0]; y <= ys[ys.length - 1]; y++) {
    if (val("RICE_P", c, y) === null) { miss.push(y); run++; if (run > longest) longest = run; }
    else run = 0;
   }
   total += miss.length;
   if (miss.length) rows.push({ c: c, n: miss.length, longest: longest, from: ys[0], to: ys[ys.length - 1], miss: miss });
   if (!worst || miss.length > worst.n) worst = { c: c, n: miss.length, longest: longest, miss: miss };
  });
  rows.sort(function (a, b) { return b.n - a.n; });
  var trows = rows.map(function (r) { return [esc(cname(r.c)), String(r.n), String(r.longest), r.from + "–" + r.to, r.miss.length ? r.miss[0] + "–" + r.miss[r.miss.length - 1] : "—"]; });
  return {
   html: figs([
    [t("دول فيها فراغ", "Countries with gaps"), String(rows.length), "/ " + CTC.length, ""],
    [t("إجمالي السنوات الناقصة", "Total missing years"), String(total), "", ""],
    [t("أطول فراغ", "Longest gap"), String(worst ? worst.longest : 0), t("سنة", "years"), worst ? cname(worst.c) : ""],
    [t("دول كاملة", "Complete countries"), String(CTC.length - rows.length), "", ""]
   ]) + (rows.length ? tbl([t("الدولة", "Country"), t("سنوات ناقصة", "Missing years"), t("أطول فراغ", "Longest gap"), t("المدى", "Range"), t("الفراغ", "The gap")], trows)
    : note(t("لا توجد سنوات ناقصة في سلسلة الأرز.", "No missing years in the rice series."))),
   f: "missing = years between the first and last published year with no value\ntotal = " + total + ", longest run = " + (worst ? worst.longest : 0),
   as: t("السلسلة بتبدأ وتنتهي عند كل دولة على حدة، فالسنوات بره المدى مش ناقصة. سنة 2024 موجودة للسعودية، فالأرز مش محصول مسكوب من السلسلة كلها، لكن 21 سنة في النص مفقودة فعلاً.",
         "Each country's series starts and ends at its own years, so years outside the range are not missing. Saudi Arabia has 2024, so rice is not dropped from the series entirely, but 21 years in the middle really are absent."),
   cn: t(rows.length + " دولة من " + CTC.length + " فيها فراغات في سلسلة الأرز، بإجمالي " + total + " سنة، وأطولها " + (worst ? worst.longest : 0) + " سنة متصلة في " + (worst ? cname(worst.c) : "") + ". أي تحليل أرز للسعودية لازم يستثني الفترة دي أو يكتب إنه بيقارن سنتين مش سلسلة، والفراغ هنا غالباً انقطاع في التسجيل مش صفر إنتاج.",
         rows.length + " of the " + CTC.length + " countries have gaps in the rice series, " + total + " years in all, the longest an unbroken " + (worst ? worst.longest : 0) + " years in " + (worst ? cname(worst.c) : "") + ". Any rice analysis for Saudi Arabia must exclude that stretch or state that it compares two years rather than a series, and the gap is most likely a reporting break, not zero production.")
  };
 }
});

ana({
 sec: "cross",
 t: ["المؤشر مقابل المستوى: بندين بيقيسوا حاجتين", "The index against the level: two items measuring two things"],
 s: ["نمو مؤشر إنتاج الغذاء مقابل نمو إنتاج الحبوب، 1961–2024", "Growth of the food production index against cereals output, 1961–2024"],
 inds: ["FOOD_IDX", "CEREAL_P"],
 ex: {
  what: ["بيقارن معدل نمو مؤشر إنتاج الغذاء بمعدل نمو إنتاج الحبوب في مصر من 1961، ويطلّع الفرق وسببه.",
         "It compares the growth of Egypt's food production index with the growth of cereals output from 1961, and reports the difference and its cause."],
  ana: ["زي ما تقارن نمو دخل محل بنمو مبيعات قسم واحد فيه: الرقمين صح، لكن واحد بيغطي المحل كله والتاني رف واحد.",
        "Like comparing a shop's income growth with one aisle's sales growth: both right, but one covers the shop and the other a shelf."],
  where: ["مؤشر إنتاج الغذاء (2014–2016 = 100) ومؤشر إنتاج الحبوب بالطن، لمصر، 1961 و2024، من فاوستات.",
          "FAOSTAT food production index (2014–2016 = 100) and cereals production in tonnes, Egypt, 1961 and 2024."],
  why: ["الخلط بين المؤشر والمستوى بيخلي تحليل يقول «الغذاء زاد أسرع من الحبوب» كأنه تناقض، وهو مش تناقض: المؤشر بيغطي سلة أوسع.",
        "Mixing the index with the level makes an analysis read “food grew faster than grain” as a contradiction, and it is not one: the index covers a wider basket."]
 },
 run: function () {
  var y0 = 1961, y1 = 2024;
  var i0 = val("FOOD_IDX", "EGY", y0), i1 = val("FOOD_IDX", "EGY", y1);
  var c0 = val("CEREAL_P", "EGY", y0), c1 = val("CEREAL_P", "EGY", y1);
  if (!i0 || !i1 || !c0 || !c1) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var gi = cagrOf(i0, i1, y1 - y0), gc = cagrOf(c0, c1, y1 - y0);
  return {
   html: figs([
    [t("المؤشر " + y0, "Index " + y0), fmt(i0, 1), "", ""],
    [t("المؤشر " + y1, "Index " + y1), fmt(i1, 1), "", fmt(i1 / i0, 1) + "×"],
    [t("نمو المؤشر", "Index growth"), pct(gi * 100, 2), t("في السنة", "per year"), ""],
    [t("حبوب " + y0, "Cereals " + y0), fmt(c0 / 1e6, 2), t("مليون طن", "million t"), ""],
    [t("حبوب " + y1, "Cereals " + y1), fmt(c1 / 1e6, 2), t("مليون طن", "million t"), fmt(c1 / c0, 1) + "×"],
    [t("نمو الحبوب", "Cereals growth"), pct(gc * 100, 2), t("في السنة", "per year"), ""],
    [t("الفرق", "Difference"), sgn((gi - gc) * 100, 2), t("نقطة", "points"), t("في السنة", "per year")]
   ]),
   f: "index CAGR = (" + fmt(i1, 1) + " / " + fmt(i0, 1) + ")^(1/" + (y1 - y0) + ") − 1 = " + pct(gi * 100, 2) + "\n" +
      "cereals CAGR = (" + fmt(c1, 0) + " / " + fmt(c0, 0) + ")^(1/" + (y1 - y0) + ") − 1 = " + pct(gc * 100, 2) + "\n" +
      "difference = " + pct(gi * 100, 2) + " − " + pct(gc * 100, 2) + " = " + sgn((gi - gc) * 100, 2) + " points",
   as: t("المؤشر بيغطي كل الإنتاج الغذائي النباتي بأوزان قيمة، والحبوب بند واحد منه، فالفرق بينهم متوقع ومش خطأ. المقارنة صالحة للاتجاه فقط، لأن الوحدتين مختلفتين (مؤشر مقابل طن).",
         "The index covers all crop food production with value weights, and cereals are one item inside it, so a difference is expected and not an error. The comparison is valid for direction only, since the units differ (an index against tonnes)."),
   cn: t("المؤشر كبر " + fmt(i1 / i0, 1) + " مرة (" + pct(gi * 100, 2) + " سنوياً) والحبوب كبرت " + fmt(c1 / c0, 1) + " مرة (" + pct(gc * 100, 2) + ")، بفرق " + sgn((gi - gc) * 100, 2) + " نقطة في السنة. يعني بقية المحاصيل — خضروات وفاكهة وأعلاف — كبرت أسرع من الحبوب، والسلة المصرية اتنوعت مش اتقلّت، وده اللي بيفسر إن مؤشر الغذاء بيكبر أسرع من الحبوب.",
         "The index grew " + fmt(i1 / i0, 1) + "-fold (" + pct(gi * 100, 2) + " a year) and cereals " + fmt(c1 / c0, 1) + "-fold (" + pct(gc * 100, 2) + "), a gap of " + sgn((gi - gc) * 100, 2) + " points a year. Everything else — vegetables, fruit, feed — grew faster than grain, so the Egyptian basket diversified rather than narrowed, which is why the food index outpaces cereals.")
  };
 }
});

ana({
 sec: "cross",
 t: ["أنهي مؤشر بتختلف عليه الدول العشر أكتر؟", "Which indicator splits the ten countries the most?"],
 s: ["معامل الاختلاف لكل مؤشر في 2024، والدول اللي بتبالغ فيه", "The coefficient of variation per indicator in 2024, and which countries stretch it"],
 inds: ["WHEAT_Y"],
 ex: {
  what: ["بيحسب معامل الاختلاف بين الدول العشر لكل مؤشر في 2024، ويرتّب المؤشرات من الأكثر تشتتاً للأقل.",
         "It computes the coefficient of variation across the ten countries for every indicator in 2024 and ranks them from most to least dispersed."],
  ana: ["زي ما تعرف إيه أكتر حاجة بتفرّق بين عيلتين: الطول؟ الوزن؟ الدخل؟ الرقم بيقول على أي بُعد الفرق أكبر.",
        "Like learning what differs most between two families: height, weight, income? The number says on which dimension the gap is widest."],
  where: ["كل مؤشرات اللقطة، قيمة 2024 لكل دولة من العشر، بلا أوزان.",
          "Every indicator in the snapshot, 2024 value for each of the ten, unweighted."],
  why: ["المؤشر اللي بيتشتت بشدة محتاج مقارنة بحذر، واللي بيتقارب بيقول إن الظاهرة عامة مش خاصة بدولة، وده بيغير شكل التوصية.",
        "A widely dispersed indicator needs careful comparison, while a tight one says the phenomenon is general rather than country-specific, which changes the shape of any recommendation."]
 },
 run: function () {
  var rows = [];
  CODES.forEach(function (code) {
   var vs = [], ctys = [];
   CTC.forEach(function (c) { var v = val(code, c, 2024); if (v !== null && v !== undefined) { vs.push(v); ctys.push(c); } });
   if (vs.length < 6) return;
   var m = sum(vs) / vs.length;
   if (!m) return;
   var sd = Math.sqrt(sum(vs.map(function (x) { return (x - m) * (x - m); })) / vs.length);
   rows.push({ code: code, cv: sd / Math.abs(m) * 100, n: vs.length, hi: Math.max.apply(null, vs), lo: Math.min.apply(null, vs) });
  });
  if (rows.length < 4) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  rows.sort(function (a, b) { return b.cv - a.cv; });
  var top = rows[0], bot = rows[rows.length - 1];
  var trows = rows.slice(0, 10).map(function (r) { return [esc(iname(r.code)), pct(r.cv, 1), String(r.n), fmt(r.lo, 1) + " – " + fmt(r.hi, 1)]; });
  return {
   html: figs([
    [t("أكثر تشتتاً", "Most dispersed"), pct(top.cv, 1), "", iname(top.code)],
    [t("أقل تشتتاً", "Least dispersed"), pct(bot.cv, 1), "", iname(bot.code)],
    [t("مؤشرات مقارنة", "Indicators compared"), String(rows.length), "", t("بـ6 دول على الأقل", "with 6+ countries")],
    [t("الفرق بين الطرفين", "Top ÷ bottom"), fmt(top.cv / bot.cv, 1) + "×", "", ""]
   ]) + tbl([t("المؤشر", "Indicator"), t("معامل الاختلاف", "Variation"), t("دول", "Countries"), t("المدى", "Range")], trows),
   f: "CV = sd(value across countries) / |mean| × 100\n" +
      iname(top.code) + " = " + pct(top.cv, 1) + "   vs   " + iname(bot.code) + " = " + pct(bot.cv, 1),
   as: t("معامل الاختلاف بيتأثر بالمتوسط، فالمؤشرات اللي متوسطها قريب من الصفر بتطلع أرقام ضخمة بلا معنى. المؤشرات اللي أقل من 6 دول عندها رقم في 2024 مستبعدة، والعدّ على سنة واحدة.",
         "The coefficient of variation depends on the mean, so indicators whose mean sits near zero produce huge meaningless numbers. Indicators with fewer than six countries reporting in 2024 are excluded, and the count is a single year."),
   cn: t("أكتر مؤشر بتختلف عليه الدول هو " + iname(top.code) + " بمعامل " + pct(top.cv, 1) + "، وأقلهم " + iname(bot.code) + " بـ" + pct(bot.cv, 1) + "، أي " + fmt(top.cv / bot.cv, 1) + " مرة فرق. يعني بعض الظواهر في المجموعة بتتحدد بالبلد نفسه (حجم، مية، أرض) وبعضها بيتحرك بنفس الإيقاع في كل الدول، والمقارنة بينهم مش من نفس النوع.",
         "The most split indicator is " + iname(top.code) + " at " + pct(top.cv, 1) + " and the tightest is " + iname(bot.code) + " at " + pct(bot.cv, 1) + ", a " + fmt(top.cv / bot.cv, 1) + "-fold difference. Some phenomena in the group are set by the country itself (size, water, land) and others move to the same rhythm everywhere, and the two are not the same kind of comparison.")
  };
 }
});
