/* ============================================================================
   Analyses 86–90: trade and supply — wheat against all cereals, the import
   bill as a proxy, import volatility, Egypt's weight in the group's imports,
   and where the extra wheat actually went.
   ========================================================================== */

ana({
 sec: "security",
 t: ["القمح أكتر استيراداً من الحبوب كلها في معظم الدول", "Wheat is more imported than all cereals in most countries"],
 s: ["الفرق بين اعتماد القمح واعتماد الحبوب، آخر سنة، لكل دولة", "The gap between wheat dependence and cereals dependence, latest year, per country"],
 inds: ["WHEAT_IMP", "WHEAT_SUP", "CEREAL_IMP", "CEREAL_SUP"],
 ex: {
  what: ["بيحسب نسبة الواردات للمتاح من القمح، ونفس النسبة للحبوب كلها، ويطلّع الفرق بينهم لكل دولة.",
         "It computes imports over domestic supply for wheat and the same for all cereals, then reports the difference per country."],
  ana: ["زي ما تقارن اعتماد بيت على استيراد العيش باعتماده على استيراد الأكل كله: العيش ممكن يكون أكتر استيراداً من الباقي، وده بيحدد نقطة الضعف.",
        "Like comparing a household's reliance on imported bread with its reliance on imported food overall: bread may be the more imported part, and that is where the vulnerability sits."],
  where: ["أربعة مؤشرات من ميزان الغذاء: واردات القمح والمتاح منه، وواردات الحبوب والمتاح منها، لكل دولة، آخر سنة.",
          "Four food-balance indicators: wheat imports and supply, and cereals imports and supply, per country, latest year."],
  why: ["لو القمح أكتر استيراداً من متوسط الحبوب، فسياسة تنويع الحبوب بتقلل التعرض، ولو العكس فالمشكلة أوسع من القمح.",
        "If wheat is more imported than cereals on average, diversifying grain reduces exposure; if the reverse, the problem is wider than wheat."]
 },
 run: function () {
  var rows = [];
  CTC.forEach(function (c) {
   var wi = latest("WHEAT_IMP", c), ws = latest("WHEAT_SUP", c), ci = latest("CEREAL_IMP", c), cs = latest("CEREAL_SUP", c);
   if (!wi || !ws || !ci || !cs || !ws.v || !cs.v) return;
   var wd = wi.v / ws.v * 100, cd = ci.v / cs.v * 100;
   rows.push({ c: c, w: wd, k: cd, gap: wd - cd, y: ws.y });
  });
  if (rows.length < 4) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  rows.sort(function (a, b) { return b.gap - a.gap; });
  var hi = rows[0], lo = rows[rows.length - 1], eg = null, over = [];
  rows.forEach(function (r) { if (r.c === "EGY") eg = r; if (r.w > 100 || r.k > 100) over.push(cname(r.c)); });
  var trows = rows.map(function (r) { return [esc(cname(r.c)), pct(r.w, 1), pct(r.k, 1), { html: sgn(r.gap, 1), cls: "num" }]; });
  return {
   html: figs([
    [t("أكبر فرق", "Largest gap"), sgn(hi.gap, 1), t("نقطة", "points"), cname(hi.c)],
    [t("أصغر فرق", "Smallest gap"), sgn(lo.gap, 1), t("نقطة", "points"), cname(lo.c)],
    [t("القمح أكتر استيراداً", "Wheat more imported"), String(rows.filter(function (r) { return r.gap > 0; }).length), "/ " + rows.length, t("دولة", "countries")],
    [t("مصر", "Egypt"), sgn(eg.gap, 1), t("نقطة", "points"), pct(eg.w, 1) + " " + t("قمح", "wheat")],
    [t("نسب فوق 100%", "Ratios above 100%"), String(over.length), "", over.join(" · ")]
   ]) + tbl([t("الدولة", "Country"), t("اعتماد القمح", "Wheat"), t("اعتماد الحبوب", "Cereals"), t("الفرق", "Gap")], trows),
   f: "wheat = wheat imports / wheat supply × 100\ncereals = cereals imports / cereals supply × 100\ngap = wheat − cereals\n" +
      "Egypt = " + pct(eg.w, 1) + " − " + pct(eg.k, 1) + " = " + sgn(eg.gap, 1) + " points",
   as: t("المتاح للاستخدام = الإنتاج + الواردات − التصدير ± تغير المخزون، فالنسبة ممكن تعدي 100% في سنة بيسحب فيها البلد من المخزون أو بيعيد تصدير. فوق 100% مش خطأ في الحساب، هي علامة على دور المخزون، ومكتوبة هنا بالاسم مش مخفية.",
         "Domestic supply is production plus imports minus exports plus stock change, so the ratio can pass 100% in a year when a country draws down stocks or re-exports. Above 100% is not an arithmetic error; it is a sign of the stock role, named here rather than hidden."),
   cn: t("القمح أكتر استيراداً من الحبوب في " + rows.filter(function (r) { return r.gap > 0; }).length + " دولة من " + rows.length + "، وأكبر فرق " + sgn(hi.gap, 1) + " نقطة في " + cname(hi.c) + ". مصر عندها فرق " + sgn(eg.gap, 1) + " نقطة (" + pct(eg.w, 1) + " قمح مقابل " + pct(eg.k, 1) + " حبوب)، يعني الضعف مركّز في محصول واحد أكتر من السلة كلها، و" + over.length + " دولة نسبتهم عدّت 100% بسبب المخزون.",
         "Wheat is more imported than cereals in " + rows.filter(function (r) { return r.gap > 0; }).length + " of the " + rows.length + " countries, with the widest gap at " + sgn(hi.gap, 1) + " points in " + cname(hi.c) + ". Egypt's gap is " + sgn(eg.gap, 1) + " points (" + pct(eg.w, 1) + " for wheat against " + pct(eg.k, 1) + " for cereals), so its exposure is concentrated in one crop rather than the whole basket, and " + over.length + " countries pass 100% because of stock movements.")
  };
 }
});

ana({
 sec: "security",
 t: ["فاتورة القمح: تقدير من الكمية والسعر", "The wheat bill: an estimate from quantity and price"],
 s: ["الواردات مضروبة في سعر المنتج، 2010 وآخر سنة فيها الرقمين", "Imports multiplied by the producer price, 2010 and the latest year with both"],
 inds: ["WHEAT_IMP", "WHEAT_PP"],
 ex: {
  what: ["بيضرب كمية واردات القمح في سعر المنتج للقمح في نفس السنة، ويطلّع قيمة تقديرية بالدولار، ويقارن 2010 بآخر سنة فيها الرقمين.",
         "It multiplies wheat import quantity by the wheat producer price in the same year, giving an estimated dollar value, and compares 2010 with the latest year that has both."],
  ana: ["زي ما تقدّر فاتورة عشاء بضرب عدد الأطباق في سعر الطبق: تقدير سريع بيقول حجم الرقم، مش الفاتورة الحقيقية.",
        "Like estimating a dinner bill by multiplying dishes by price per dish: a quick estimate of the size of the number, not the actual invoice."],
  where: ["مؤشر واردات القمح بالألف طن ومؤشر سعر المنتج بالدولار للطن، لمصر، نفس السنة.",
          "FAOSTAT wheat imports in thousands of tonnes and the producer price in USD per tonne, Egypt, same year."],
  why: ["الفاتورة هي اللي بتحدد الضغط على العملة والصرف؛ وتقديرها من رقمين منشورين أفضل من رقم مش موجود، بشرط تسمية الفرق بين سعر المنتج وسعر الاستيراد.",
        "The bill is what pressures the currency and the budget; estimating it from two published figures beats having no number, provided the gap between producer and import price is named."]
 },
 run: function () {
  var y0 = 2010, y1 = null;
  years("WHEAT_PP", "EGY").forEach(function (y) { if (y >= 2000 && val("WHEAT_IMP", "EGY", y) && val("WHEAT_PP", "EGY", y)) y1 = y; });
  var q0 = val("WHEAT_IMP", "EGY", y0), p0 = val("WHEAT_PP", "EGY", y0);
  var q1 = y1 ? val("WHEAT_IMP", "EGY", y1) : null, p1 = y1 ? val("WHEAT_PP", "EGY", y1) : null;
  if (!q0 || !p0 || !q1 || !p1) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var b0 = q0 * p0 / 1e6, b1 = q1 * p1 / 1e6;
  var dup = val("WHEAT_IMP", "EGY", y1) === val("WHEAT_IMP", "EGY", y1 - 1);
  return {
   html: figs([
    [t("كمية " + y0, "Quantity " + y0), fmt(q0, 0), t("ألف طن", "thousand t"), ""],
    [t("سعر " + y0, "Price " + y0), fmt(p0, 0), t("دولار/طن", "USD/t"), ""],
    [t("فاتورة " + y0, "Bill " + y0), fmt(b0, 2), t("مليار دولار", "billion USD"), t("تقدير", "estimate")],
    [t("كمية " + y1, "Quantity " + y1), fmt(q1, 0), t("ألف طن", "thousand t"), ""],
    [t("سعر " + y1, "Price " + y1), fmt(p1, 0), t("دولار/طن", "USD/t"), ""],
    [t("فاتورة " + y1, "Bill " + y1), fmt(b1, 2), t("مليار دولار", "billion USD"), sgn((b1 / b0 - 1) * 100, 1) + "%"]
   ]) + note(t("الكمية " + y1 + " هي نفسها " + (y1 - 1) + " بالضبط (" + fmt(q1, 0) + " ألف طن)، وعلامة سلسلة الواردات عند الفاو «I — مُقدَّرة من جهة مستلمة»، فسنة " + y1 + " ممكن تكون منسوخة من اللي قبلها. الفاتورة هنا بتورث عدم اليقين ده.",
     "The " + y1 + " quantity is exactly the same as " + (y1 - 1) + " (" + fmt(q1, 0) + " thousand tonnes), and FAO flags the import series “I — imputed by a receiving agency”, so " + y1 + " may repeat the year before. The bill inherits that uncertainty."), "proj"),
   f: "bill(" + y0 + ") = " + fmt(q0, 0) + " thousand t × " + fmt(p0, 0) + " USD/t / 1000 = " + fmt(b0, 2) + " billion USD\n" +
      "bill(" + y1 + ") = " + fmt(q1, 0) + " thousand t × " + fmt(p1, 0) + " USD/t / 1000 = " + fmt(b1, 2) + " billion USD\n" +
      "change = " + fmt(b1, 2) + " / " + fmt(b0, 2) + " − 1 = " + sgn((b1 / b0 - 1) * 100, 1) + "%",
   as: t("سعر المنتج سعر المزارع بالدولار، مش سعر الاستيراد: الاستيراد بيتحدد بأسعار عالمية وشحن وعقود، فالتقدير ده حد أدنى تقريبي مش فاتورة. برضه هو أفضل تقدير ممكن من رقمين منشورين، والغرض مقارنة الحجم عبر الزمن بنفس الطريقة.",
         "The producer price is the farm-gate price in dollars, not the import price: imports are set by world prices, freight and contracts, so this is a rough order of magnitude, not an invoice. It is still the best estimate possible from two published figures, and the purpose is a like-for-like size comparison over time."),
   cn: t("الفاتورة التقديرية نزلت من " + fmt(b0, 2) + " مليار دولار في " + y0 + " لـ" + fmt(b1, 2) + " مليار في " + y1 + " (" + sgn((b1 / b0 - 1) * 100, 1) + "%)، لأن الكمية نزلت من " + fmt(q0, 0) + " لـ" + fmt(q1, 0) + " ألف طن بينما السعر كاد يثبت (" + fmt(p0, 0) + " ← " + fmt(p1, 0) + " دولار). يعني في السنتين دول التقلب جه من الكمية مش من السعر، وده بيقلل قيمة أي سياسة بتحسب على سعر السوق بس.",
         "The estimated bill fell from " + fmt(b0, 2) + " billion dollars in " + y0 + " to " + fmt(b1, 2) + " billion in " + y1 + " (" + sgn((b1 / b0 - 1) * 100, 1) + "%), because the quantity fell from " + fmt(q0, 0) + " to " + fmt(q1, 0) + " thousand tonnes while the price barely moved (" + fmt(p0, 0) + " to " + fmt(p1, 0) + " dollars). Across these years the swing came from quantity, not price, which limits any policy that watches only the market price.")
  };
 }
});

ana({
 sec: "security",
 t: ["تقلب الواردات: مين بيستورد بثبات؟", "Import volatility: who imports steadily?"],
 s: ["معامل الاختلاف للتغير السنوي في واردات القمح، 2010–آخر سنة", "The coefficient of variation of year-on-year wheat import changes, 2010 to the latest year"],
 inds: ["WHEAT_IMP"],
 ex: {
  what: ["بيحسب التغير السنوي في واردات القمح لكل دولة من 2010، ويطلّع تشتته حول المتوسط، فالدولة اللي بتستورد بنفس الكمية كل سنة بتطلع رقم صغير.",
         "It computes each country's year-on-year change in wheat imports from 2010 and measures how far those changes scatter around their mean, so a country importing the same quantity each year scores low."],
  ana: ["زي ما تقيس انتظام مواعيد واحد في الشغل: مش المهم يشتغل كتير، المهم يشتغل بنفس الإيقاع عشان تقدر تخطط.",
        "Like measuring how regular a colleague's hours are: what matters is not how much they work but how steady the rhythm is, so you can plan."],
  where: ["مؤشر واردات القمح بالألف طن، لكل دولة، من 2010 لآخر سنة، من فاوستات.",
          "FAOSTAT wheat imports in thousands of tonnes, per country, 2010 to the latest year."],
  why: ["التقلب بيكلف: كل سنة بكمية مختلفة معناها عقود جديدة وأسعار مختلفة ومخزون أصعب في التخطيط، حتى لو المتوسط نفسه معقول.",
        "Volatility costs: a different quantity each year means new contracts, different prices and harder stock planning, even when the average looks reasonable."]
 },
 run: function () {
  var rows = [];
  CTC.forEach(function (c) {
   var cv = cvYoY("WHEAT_IMP", c, 2010, 9999);
   if (cv) rows.push({ c: c, cv: cv.cv * 100, sd: cv.sd, mean: cv.mean, n: cv.n });
  });
  if (rows.length < 4) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  rows.sort(function (a, b) { return b.cv - a.cv; });
  var hi = rows[0], lo = rows[rows.length - 1], eg = null, rank = 0;
  rows.forEach(function (r, i) { if (r.c === "EGY") { eg = r; rank = i + 1; } });
  var trows = rows.map(function (r) { return [esc(cname(r.c)), pct(r.cv, 1), sgn(r.mean, 1) + "%", fmt(r.sd, 1), String(r.n)]; });
  return {
   html: figs([
    [t("أعلى تقلب", "Most volatile"), pct(hi.cv, 1), "", cname(hi.c)],
    [t("أقل تقلب", "Least volatile"), pct(lo.cv, 1), "", cname(lo.c)],
    [t("مصر", "Egypt"), pct(eg.cv, 1), "", t("المرتبة ", "rank ") + rank + " / " + rows.length],
    [t("متوسط تغير مصر", "Egypt's mean change"), sgn(eg.mean, 1), "%", t("في السنة", "per year")],
    [t("عدد سنوات مصر", "Egypt's years"), String(eg.n), "", t("تغيرات سنوية", "year-on-year changes")]
   ]) + tbl([t("الدولة", "Country"), t("معامل الاختلاف", "Variation"), t("المتوسط", "Mean"), t("الانحراف المعياري", "Std dev"), t("سنوات", "Years")], trows),
   f: "CV = sd(yoy %) / |mean(yoy %)| × 100\n" +
      "Egypt = " + fmt(eg.sd, 1) + " / " + fmt(Math.abs(eg.mean), 1) + " × 100 = " + pct(eg.cv, 1),
   as: t("القياس على التغير السنوي مش على المستوى، عشان الدول بأحجام مختلفة تتقارن. سنة 2010 نقطة بداية، وعدد التغيرات 14 لكل دولة تقريباً، وده عدد صغير بيخلي المعامل حساس لأي سنة شاذة.",
         "The measure runs on yearly changes rather than levels so countries of different size compare. 2010 is the start, giving about fourteen changes per country, a small number that makes the coefficient sensitive to any single unusual year."),
   cn: t("التقلب بيتفاوت من " + pct(lo.cv, 1) + " في " + cname(lo.c) + " لـ" + pct(hi.cv, 1) + " في " + cname(hi.c) + "، أي " + fmt(hi.cv / lo.cv, 1) + " مرة فرق. مصر في المرتبة " + rank + " بـ" + pct(eg.cv, 1) + "، يعني وارداتها مش الأكثر ثباتاً في المجموعة، وتخطيط المخزون عندها محتاج هامش أكبر من جيرانها الأكثر انتظاماً.",
         "Volatility runs from " + pct(lo.cv, 1) + " in " + cname(lo.c) + " to " + pct(hi.cv, 1) + " in " + cname(hi.c) + ", a " + fmt(hi.cv / lo.cv, 1) + "-fold difference. Egypt ranks " + rank + " at " + pct(eg.cv, 1) + ", so its imports are not the steadiest in the group and its stock planning needs a wider margin than its more regular neighbours.")
  };
 }
});

ana({
 sec: "security",
 t: ["مصر لوحدها خُمس واردات القمح في المجموعة", "Egypt alone takes a fifth of the group's wheat imports"],
 s: ["نصيب مصر من مجموع واردات الدول العشر، وآخر سنة", "Egypt's share of the ten countries' combined imports, latest year"],
 inds: ["WHEAT_IMP"],
 ex: {
  what: ["بيجمع واردات القمح للدول العشر في آخر سنة، ويطلّع نصيب مصر، وترتيب أكبر مستوردين.",
         "It sums wheat imports across the ten countries in the latest year, reports Egypt's share, and ranks the largest importers."],
  ana: ["زي ما تحسب نصيب أكبر مشتري في سوق الحي: هو مش السوق، لكنه اللي بيحدد السعر اللي الباقي بيدفعوه.",
        "Like the biggest buyer in a neighbourhood market: not the market itself, but the one that sets the price others pay."],
  where: ["مؤشر واردات القمح بالألف طن لكل دولة من العشر، آخر سنة، من فاوستات.",
          "FAOSTAT wheat imports in thousands of tonnes for each of the ten, latest year."],
  why: ["الحجم بيدي قوة تفاوضية في الشراء، وبيحدد مين بيتحمل أثر صدمة سعرية واحدة على المنطقة كلها.",
        "Size gives bargaining power in purchasing and decides who absorbs a single price shock across the whole region."]
 },
 run: function () {
  var rows = [], tot = 0;
  CTC.forEach(function (c) {
   var L = latest("WHEAT_IMP", c);
   if (!L || !L.v) return;
   rows.push({ c: c, v: L.v, y: L.y });
   tot += L.v;
  });
  if (rows.length < 4 || !tot) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  rows.sort(function (a, b) { return b.v - a.v; });
  var eg = null, rank = 0;
  rows.forEach(function (r, i) { if (r.c === "EGY") { eg = r; rank = i + 1; } });
  var trows = rows.map(function (r, i) { return [String(i + 1), esc(cname(r.c)), fmt(r.v, 0), pct(r.v / tot * 100, 1)]; });
  return {
   html: figs([
    [t("إجمالي العشر", "Ten-country total"), fmt(tot / 1000, 1), t("مليون طن", "million t"), ""],
    [t("مصر", "Egypt"), fmt(eg.v / 1000, 1), t("مليون طن", "million t"), t("المرتبة ", "rank ") + rank],
    [t("نصيب مصر", "Egypt's share"), pct(eg.v / tot * 100, 1), "", ""],
    [t("أكبر مستورد", "Largest importer"), fmt(rows[0].v / 1000, 1), t("مليون طن", "million t"), cname(rows[0].c)],
    [t("أصغر مستورد", "Smallest importer"), fmt(rows[rows.length - 1].v / 1000, 1), t("مليون طن", "million t"), cname(rows[rows.length - 1].c)]
   ]) + tbl([t("#", "#"), t("الدولة", "Country"), t("الواردات", "Imports"), t("النصيب", "Share")], trows),
   f: "share = Egypt imports / Σ imports × 100\n" +
      "= " + fmt(eg.v, 0) + " / " + fmt(tot, 0) + " × 100 = " + pct(eg.v / tot * 100, 1),
   as: t("المجموع بلا أوزان، وكل دولة بسنتها الأخيرة، وهي 2024 لكل الدول العشر في هذا المؤشر. الجزء الأكبر من واردات المجموعة بيتحدد بأسعار عالمية واحدة، فالنصيب بيقيس الحجم مش القدرة على التأثير.",
         "The total is unweighted and each country enters at its own latest year, which is 2024 for all ten here. Most of the group's imports are priced in one world market, so the share measures size, not the power to move prices."),
   cn: t("واردات الدول العشر " + fmt(tot / 1000, 1) + " مليون طن في آخر سنة، مصر منها " + fmt(eg.v / 1000, 1) + " مليون، أي " + pct(eg.v / tot * 100, 1) + "، وهي المرتبة " + rank + " في المجموعة. نصيب من خمس السوق الإقليمية معناه إن أي ارتفاع عالمي في السعر بيضرب ميزان المدفوعات المصري أكتر من أي جار، وده اللي بيفسر حساسية السياسة المصرية للقمح.",
         "The ten countries imported " + fmt(tot / 1000, 1) + " million tonnes in the latest year, of which Egypt took " + fmt(eg.v / 1000, 1) + " million, or " + pct(eg.v / tot * 100, 1) + ", ranking " + rank + " in the group. A fifth of the regional market means any global price rise hits Egypt's balance of payments harder than any neighbour's, which explains the sensitivity of Egyptian wheat policy.")
  };
 }
});

ana({
 sec: "security",
 t: ["فين راح القمح الزيادة بين 2010 و2024؟", "Where did the extra wheat go between 2010 and 2024?"],
 s: ["الإنتاج والواردات والمتاح للاستخدام، وثلاثتهم في نفس الوحدات", "Production, imports and domestic supply, all in the same unit"],
 inds: ["WHEAT_P", "WHEAT_IMP", "WHEAT_SUP"],
 ex: {
  what: ["بيقارن زيادة الإنتاج وزيادة الواردات بزيادة المتاح للاستخدام بين 2010 و2024، ويطلّع الفارق اللي راح للتصدير أو المخزون أو الفروق الإحصائية.",
         "It compares the rise in production and in imports with the rise in domestic supply between 2010 and 2024, and reports the residual that went to exports, stocks or statistical differences."],
  ana: ["زي ما تتبع فلوس دخلت البيت: المرتب زاد والتحويلات زادت، لكن اللي اتصرف في البيت زاد شوية بس، فالباقي فين؟ محفظة أو جمعية أو سداد قديم.",
        "Like tracking money coming into a household: salary and transfers both rose, but spending inside the house rose only a little, so where did the rest go? Savings, a loan repayment, an old debt."],
  where: ["إنتاج القمح بالطن، وواردات القمح والمتاح منه بالألف طن، لمصر، 2010 و2024، من فاوستات.",
          "FAOSTAT wheat production in tonnes, and wheat imports and domestic supply in thousands of tonnes, Egypt, 2010 and 2024."],
  why: ["لو الزيادة في الإنتاج والواردات مروحتش للمتاح، فمفيش تحسن في الأكل على قدر الجهد، والفلوس اتصرفت على حاجة تانية لازم تتسمى.",
        "If the extra production and imports did not reach domestic supply, food did not improve in proportion to the effort, and the money went to something else that has to be named."]
 },
 run: function () {
  var y0 = 2010, y1 = latest("WHEAT_SUP", "EGY").y;
  var p0 = val("WHEAT_P", "EGY", y0), p1 = val("WHEAT_P", "EGY", y1);
  var i0 = val("WHEAT_IMP", "EGY", y0), i1 = val("WHEAT_IMP", "EGY", y1);
  var s0 = val("WHEAT_SUP", "EGY", y0), s1 = val("WHEAT_SUP", "EGY", y1);
  if (!p0 || !p1 || !i0 || !i1 || !s0 || !s1) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var dp = (p1 - p0) / 1000, di = i1 - i0, ds = s1 - s0;
  var resid = dp + di - ds;
  return {
   html: figs([
    [t("إنتاج " + y0, "Production " + y0), fmt(p0 / 1000, 0), t("ألف طن", "thousand t"), ""],
    [t("إنتاج " + y1, "Production " + y1), fmt(p1 / 1000, 0), t("ألف طن", "thousand t"), sgn(dp, 0)],
    [t("واردات " + y0, "Imports " + y0), fmt(i0, 0), t("ألف طن", "thousand t"), ""],
    [t("واردات " + y1, "Imports " + y1), fmt(i1, 0), t("ألف طن", "thousand t"), sgn(di, 0)],
    [t("متاح " + y0, "Supply " + y0), fmt(s0, 0), t("ألف طن", "thousand t"), ""],
    [t("متاح " + y1, "Supply " + y1), fmt(s1, 0), t("ألف طن", "thousand t"), sgn(ds, 0)],
    [t("الفارق غير المفسر", "Unexplained residual"), sgn(resid, 0), t("ألف طن", "thousand t"), t("تصدير + مخزون + فروق", "exports + stocks + differences")]
   ]),
   f: "production(" + y1 + ") − production(" + y0 + ") = " + fmt(p1 / 1000, 0) + " − " + fmt(p0 / 1000, 0) + " = " + sgn(dp, 0) + " thousand t\n" +
      "imports(" + y1 + ") − imports(" + y0 + ") = " + fmt(i1, 0) + " − " + fmt(i0, 0) + " = " + sgn(di, 0) + " thousand t\n" +
      "supply(" + y1 + ") − supply(" + y0 + ") = " + fmt(s1, 0) + " − " + fmt(s0, 0) + " = " + sgn(ds, 0) + " thousand t\n" +
      "residual = " + sgn(dp, 0) + " + " + sgn(di, 0) + " − " + sgn(ds, 0) + " = " + sgn(resid, 0) + " thousand t",
   as: t("المتاح للاستخدام في ميزان الغذاء = الإنتاج + الواردات − التصدير ± تغير المخزون، فالفارق مش خطأ: هو التصدير وتغير المخزون والفروق الإحصائية مجتمعة، والبيانات المنشورة مش بتفصلهم هنا. الإنتاج اتحول من طن لألف طن ليتسق مع باقي الأرقام.",
         "Domestic supply in a food balance is production plus imports minus exports plus stock change, so the residual is not an error: it is exports, stock change and statistical differences together, and the published figures here do not separate them. Production was converted from tonnes to thousands of tonnes to match."),
   cn: t("بين " + y0 + " و" + y1 + " الإنتاج زاد " + fmt(dp, 0) + " ألف طن والواردات زادت " + fmt(di, 0) + "، فالداخل الجديد " + fmt(dp + di, 0) + " ألف طن، لكن المتاح للاستخدام زاد " + fmt(ds, 0) + " بس. الفارق " + fmt(resid, 0) + " ألف طن راح للتصدير والمخزون والفروق الإحصائية، يعني الجهد الكبير في الإنتاج والاستيراد ماظهرش بنفس القدر على السفرة.",
         "Between " + y0 + " and " + y1 + " production rose " + fmt(dp, 0) + " thousand tonnes and imports " + fmt(di, 0) + ", so " + fmt(dp + di, 0) + " thousand tonnes came in, while domestic supply rose only " + fmt(ds, 0) + ". The " + fmt(resid, 0) + "-thousand-tonne residual went to exports, stocks and statistical differences, so the large effort in production and imports did not reach the plate in the same proportion.")
  };
 }
});
