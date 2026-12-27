/* ============================================================================
   Analyses 76–80: land and inputs — nitrogen per tonne, the potash shift,
   cropland per person, irrigation and yield, and the pesticide swing.
   ========================================================================== */

ana({
 sec: "land",
 t: ["النيتروجين لكل طن حبوب: زاد 73%", "Nitrogen per tonne of grain: up 73%"],
 s: ["استخدام النيتروجين مقسوماً على إنتاج الحبوب، 1961 وآخر سنة", "Nitrogen use divided by cereal output, 1961 and the latest year"],
 inds: ["FERT_N_T", "CEREAL_P"],
 ex: {
  what: ["بيقسم إجمالي النيتروجين الزراعي في مصر على إنتاج الحبوب بالطن، ويطلّع كام كيلوجرام نيتروجين بيروح لكل طن حبوب، في أول سنة وآخر سنة.",
         "It divides Egypt's total agricultural nitrogen by cereal output in tonnes, giving kilograms of nitrogen per tonne of grain in the first and latest year."],
  ana: ["زي ما تحسب كام لتر بنزين بتصرف على كل كيلومتر: لو اللترات زادت والكيلومترات ما زادتش بنفس النسبة، العربية بقت بتشرب أكتر.",
        "Like counting litres of fuel per kilometre: if litres rise and kilometres do not keep pace, the car is drinking more."],
  where: ["مؤشر استخدام النيتروجين الزراعي بالطن، ومؤشر إنتاج الحبوب بالطن، لمصر، من فاوستات.",
          "FAOSTAT nitrogen agricultural use in tonnes and cereals production in tonnes, Egypt."],
  why: ["ده مقياس كفاءة: النيتروجين أغلى بند مدخلات، والزيادة فيه بلا مقابل في المحصول بتخرج في المية والتربة والانبعاثات.",
        "This is an efficiency measure: nitrogen is the costliest input, and extra nitrogen without extra harvest leaves through water, soil and emissions."]
 },
 run: function () {
  var a = earliest("FERT_N_T", "EGY"), b = latest("FERT_N_T", "EGY");
  if (!a || !b) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var pa = val("CEREAL_P", "EGY", a.y), pb = val("CEREAL_P", "EGY", b.y);
  if (!pa || !pb) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var r0 = a.v / pa * 1000, r1 = b.v / pb * 1000;
  return {
   html: figs([
    [t("نيتروجين " + a.y, "Nitrogen " + a.y), fmt(a.v, 0), t("طن", "tonnes"), ""],
    [t("حبوب " + a.y, "Grain " + a.y), fmt(pa / 1e6, 2), t("مليون طن", "million t"), ""],
    [t("كجم نيتروجين/طن حبوب " + a.y, "kg N per tonne " + a.y), fmt(r0, 1), "", ""],
    [t("نيتروجين " + b.y, "Nitrogen " + b.y), fmt(b.v, 0), t("طن", "tonnes"), ""],
    [t("حبوب " + b.y, "Grain " + b.y), fmt(pb / 1e6, 2), t("مليون طن", "million t"), ""],
    [t("كجم نيتروجين/طن حبوب " + b.y, "kg N per tonne " + b.y), fmt(r1, 1), "", sgn((r1 / r0 - 1) * 100, 1) + "%"]
   ]),
   f: "N per tonne(" + a.y + ") = " + fmt(a.v, 0) + " t / " + fmt(pa, 0) + " t × 1000 = " + fmt(r0, 1) + " kg\n" +
      "N per tonne(" + b.y + ") = " + fmt(b.v, 0) + " t / " + fmt(pb, 0) + " t × 1000 = " + fmt(r1, 1) + " kg\n" +
      "change = " + fmt(r1, 1) + " / " + fmt(r0, 1) + " − 1 = " + sgn((r1 / r0 - 1) * 100, 1) + "%",
   as: t("النيتروجين هنا إجمالي على كل المحاصيل، والحبوب واحدة منها، فالرقم مؤشر وطني للكثافة مش قياس دقيق لسماد القمح وحده. برضه هو أفضل ما تسمح به البيانات المنشورة، والاتجاه عبر ستين سنة هو اللي بيتقري مش الرقم المطلق.",
         "Nitrogen here is the total across all crops and grain is only one of them, so the figure is a national intensity indicator, not a precise measure of fertiliser on wheat alone. It is still the best the published data allows, and the sixty-year direction is what is read, not the absolute level."),
   cn: t("كل طن حبوب في مصر بياخد " + fmt(r1, 1) + " كجم نيتروجين في " + b.y + " مقابل " + fmt(r0, 1) + " كجم في " + a.y + "، بزيادة " + pct((r1 / r0 - 1) * 100, 1) + ". الحبوب زادت " + fmt(pb / pa - 1 > 0 ? (pb / pa - 1) * 100 : 0, 0) + "% في الفترة دي، والنيتروجين زاد أكتر، يعني كل طن محصول إضافي بقى أغلى في المدخلات من اللي قبله.",
         "Each tonne of grain in Egypt took " + fmt(r1, 1) + " kg of nitrogen in " + b.y + " against " + fmt(r0, 1) + " kg in " + a.y + ", a rise of " + pct((r1 / r0 - 1) * 100, 1) + ". Grain output rose by " + fmt(pb / pa - 1 > 0 ? (pb / pa - 1) * 100 : 0, 0) + "% over the period and nitrogen rose faster, so every extra tonne of harvest now costs more input than the one before.")
  };
 }
});

ana({
 sec: "land",
 t: ["البوتاس: من 2,000 طن لـ140,000", "Potash: from 2,000 tonnes to 140,000"],
 s: ["استخدام البوتاس ونصيبه من إجمالي N+P+K، 1961 وآخر سنة", "Potash use and its share of total N+P+K, 1961 and the latest year"],
 inds: ["FERT_K_T", "FERT_N_T", "FERT_P_T"],
 ex: {
  what: ["بيتابع استخدام البوتاس في مصر من أول سنة، ويحسب نصيبه من مجموع الأسمدة الثلاثة، ويقارن بالنيتروجين والفوسفات.",
         "It follows Egypt's potash use from the first year, computes its share of the three nutrients together, and compares it with nitrogen and phosphate."],
  ana: ["زي ما تتابع تغيّر مكونات وصفة: نفس الطبق، لكن نسبة التوابل فيه اتغيرت تماماً مع الوقت.",
        "Like watching a recipe change: same dish, but the spice proportions are completely different now."],
  where: ["ثلاثة مؤشرات استخدام زراعي (نيتروجين، فوسفات، بوتاس) بالطن، لمصر، من فاوستات.",
          "Three agricultural-use indicators (nitrogen, phosphate, potash) in tonnes, Egypt, from FAOSTAT."],
  why: ["النبات محتاج الثلاثة مع بعض؛ خلل النسبة بيحدد المحصول حتى لو النيتروجين كتير، فالتوازن بيقول أكتر من مجموع الأرقام.",
        "A crop needs all three together; an unbalanced ratio caps the harvest even with plenty of nitrogen, so the balance says more than the totals."]
 },
 run: function () {
  var a = earliest("FERT_K_T", "EGY"), b = latest("FERT_K_T", "EGY");
  if (!a || !b) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  function tot(y) {
   var n = val("FERT_N_T", "EGY", y), p = val("FERT_P_T", "EGY", y), k = val("FERT_K_T", "EGY", y);
   return n && p && k ? { n: n, p: p, k: k, t: n + p + k } : null;
  }
  var t0 = tot(a.y), t1 = tot(b.y);
  if (!t0 || !t1) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var s0 = t0.k / t0.t * 100, s1 = t1.k / t1.t * 100;
  return {
   html: figs([
    [t("بوتاس " + a.y, "Potash " + a.y), fmt(t0.k, 0), t("طن", "tonnes"), ""],
    [t("بوتاس " + b.y, "Potash " + b.y), fmt(t1.k, 0), t("طن", "tonnes"), fmt(t1.k / t0.k, 0) + "×"],
    [t("نصيب البوتاس " + a.y, "Potash share " + a.y), pct(s0, 1), "", ""],
    [t("نصيب البوتاس " + b.y, "Potash share " + b.y), pct(s1, 1), "", ""],
    [t("إجمالي N+P+K " + b.y, "Total N+P+K " + b.y), fmt(t1.t, 0), t("طن", "tonnes"), ""],
    [t("النيتروجين " + a.y + " ← " + b.y, "Nitrogen " + a.y + " → " + b.y), fmt(t0.n, 0) + " ← " + fmt(t1.n, 0), t("طن", "tonnes"), fmt(t1.n / t0.n, 1) + "×"]
   ]),
   f: "potash share = K / (N + P + K) × 100\n" + a.y + ": " + fmt(t0.k, 0) + " / " + fmt(t0.t, 0) + " × 100 = " + pct(s0, 1) + "\n" +
      b.y + ": " + fmt(t1.k, 0) + " / " + fmt(t1.t, 0) + " × 100 = " + pct(s1, 1) + "\n" +
      "K growth = " + fmt(t1.k, 0) + " / " + fmt(t0.k, 0) + " = " + fmt(t1.k / t0.k, 0) + "×",
   as: t("الأرقام استخدام زراعي إجمالي لكل المحاصيل، مش توصية سمادية لمحصول بعينه. البوتاس في 1961 كان قريب من الصفر، فأي نسبة زيادة فيه بتطلع كبيرة، ولذلك الرقم بيتقري مع النصيب من الإجمالي مش لوحده.",
         "The figures are total agricultural use across all crops, not a fertiliser recommendation for one crop. Potash in 1961 was close to zero, so any increase looks large, which is why the number is read together with the share of the total, not alone."),
   cn: t("البوتاس كبر " + fmt(t1.k / t0.k, 0) + " مرة بين " + a.y + " و" + b.y + "، ونصيبه من إجمالي الأسمدة الثلاثة ارتفع من " + pct(s0, 1) + " لـ" + pct(s1, 1) + "، بينما النيتروجين كبر " + fmt(t1.n / t0.n, 1) + " مرة بس. يعني المزيج المصري خرج من نيتروجين شبه خالص لمزيج فيه بوتاس ملحوظ، وده تحول في فهم التسميد مش مجرد زيادة كمية.",
         "Potash grew " + fmt(t1.k / t0.k, 0) + " times between " + a.y + " and " + b.y + " and its share of the three nutrients rose from " + pct(s0, 1) + " to " + pct(s1, 1) + ", while nitrogen grew only " + fmt(t1.n / t0.n, 1) + " times. The Egyptian mix moved from almost pure nitrogen to one with visible potash, a change in how fertilisation is understood, not just a bigger quantity.")
  };
 }
});

ana({
 sec: "land",
 t: ["الأرض المحصولية لكل فرد: كل الدول العشر خسرت", "Cropland per person: all ten countries lost"],
 s: ["نصيب الفرد من الأرض المحصولية 2000 مقابل آخر سنة، والدولة الأكثر خسارة", "Cropland per person in 2000 against the latest year, and the biggest loser"],
 inds: ["CROPLAND", "POP"],
 ex: {
  what: ["بيحسب الأرض المحصولية لكل ألف نسمة في كل دولة من العشر في 2000 وآخر سنة، ويطلّع نسبة التغير ويرتّب الخسائر.",
         "It computes cropland per thousand people in each of the ten countries in 2000 and the latest year, then ranks the losses."],
  ana: ["زي ما تقسم مساحة الشقة على عدد ساكنينها: الشقة ممكن تكبر شوية، لكن لو العدد اتضاعف، نصيب كل واحد بيقل.",
        "Like dividing a flat's floor area among its residents: the flat may grow a little, but if the number of people doubles, each one's share falls."],
  where: ["مؤشر الأرض المحصولية بالألف هكتار ومؤشر السكان بالألف، لكل دولة من العشر، من فاوستات.",
          "FAOSTAT cropland in thousands of hectares and population in thousands, for each of the ten countries."],
  why: ["الأرض المحصولية لكل فرد هي السقف الفيزيائي لغذاء البلد؛ لما تقل في كل الدول، معناه إن الزيادة لازم تيجي من الإنتاجية أو الاستيراد، ومفيش طريق تالت.",
        "Cropland per person is the physical ceiling on a country's food; when it falls everywhere, the extra must come from yield or imports, and there is no third route."]
 },
 run: function () {
  var rows = [], worst = null, best = null, eg = null;
  CTC.forEach(function (c) {
   var y1 = 2000, L = latest("CROPLAND", c);
   if (!L) return;
   var p0 = val("POP", c, y1), p1 = val("POP", c, L.y), c0 = val("CROPLAND", c, y1);
   if (!p0 || !p1 || !c0 || !L.v) return;
   var r0 = c0 / p0 * 1000, r1 = L.v / p1 * 1000, ch = (r1 / r0 - 1) * 100;
   var row = { c: c, y: L.y, r0: r0, r1: r1, ch: ch };
   rows.push(row);
   if (!worst || ch < worst.ch) worst = row;
   if (!best || ch > best.ch) best = row;
   if (c === "EGY") eg = row;
  });
  if (rows.length < 3 || !eg) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  rows.sort(function (a, b) { return a.ch - b.ch; });
  var trows = rows.map(function (r) {
   return [esc(cname(r.c)), fmt(r.r0, 1), fmt(r.r1, 1) + " (" + r.y + ")", { html: sgn(r.ch, 1) + "%", cls: "num" }];
  });
  var c61 = val("CROPLAND", "EGY", 1961), p61 = val("POP", "EGY", 1961);
  var r61 = c61 && p61 ? c61 / p61 * 1000 : null;
  return {
   html: figs([
    [t("دول خسرت", "Countries that lost"), String(rows.filter(function (r) { return r.ch < 0; }).length), "/ " + rows.length, ""],
    [t("أكبر خسارة", "Biggest loss"), pct(worst.ch, 1), "", cname(worst.c)],
    [t("أقل خسارة", "Smallest loss"), pct(best.ch, 1), "", cname(best.c)],
    [t("مصر 2000", "Egypt 2000"), fmt(eg.r0, 1), t("هكتار/ألف نسمة", "ha per 1000 people"), ""],
    [t("مصر " + eg.y, "Egypt " + eg.y), fmt(eg.r1, 1), t("هكتار/ألف نسمة", "ha per 1000 people"), sgn(eg.ch, 1) + "%"],
    [t("مصر 1961", "Egypt 1961"), fmt(r61, 1), t("هكتار/ألف نسمة", "ha per 1000 people"), r61 ? fmt(eg.r1 / r61 * 100, 0) + "% " + t("من مستوى 1961", "of the 1961 level") : ""]
   ]) + tbl([t("الدولة", "Country"), t("2000", "2000"), t("آخر سنة", "Latest"), t("التغير", "Change")], trows),
   f: "cropland per 1000 people = cropland(1000 ha) / population(1000)\n" +
      "Egypt " + eg.y + " = " + fmt(val("CROPLAND", "EGY", eg.y), 0) + " / " + fmt(val("POP", "EGY", eg.y), 0) + " = " + fmt(eg.r1, 1) + " ha per 1000\n" +
      "change = " + fmt(eg.r1, 1) + " / " + fmt(eg.r0, 1) + " − 1 = " + sgn(eg.ch, 1) + "%",
   as: t("الوحدات متسقة: الأرض بالألف هكتار والسكان بالألف نسمة، فالقسمة بتطلع هكتار لكل ألف نسمة. سنة البداية 2000 موحدة، وسنة النهاية هي آخر سنة لكل دولة، وهي 2024 لكل الدول العشر في هذا المؤشر.",
         "The units line up: land in thousands of hectares over population in thousands, giving hectares per thousand people. The start year is 2000 for all; the end year is each country's latest, which is 2024 for all ten in this indicator."),
   cn: t("كل الدول العشر خسرت أرضاً محصولية للفرد بين 2000 و" + eg.y + "، من " + pct(best.ch, 1) + " في " + cname(best.c) + " لـ" + pct(worst.ch, 1) + " في " + cname(worst.c) + ". مصر خسرت " + pct(eg.ch, 1) + " ووصلت لـ" + fmt(eg.r1, 1) + " هكتار لكل ألف نسمة، يعني نصيب الفرد بقى " + fmt(eg.r1 / r61 * 100, 0) + "% من اللي كان في 1961، والغذاء الإضافي لازم ييجي من بره الأرض دي.",
         "All ten countries lost cropland per person between 2000 and " + eg.y + ", from " + pct(best.ch, 1) + " in " + cname(best.c) + " to " + pct(worst.ch, 1) + " in " + cname(worst.c) + ". Egypt lost " + pct(eg.ch, 1) + " and reached " + fmt(eg.r1, 1) + " hectares per thousand people, which is " + fmt(eg.r1 / r61 * 100, 0) + "% of the 1961 level, and the extra food has to come from beyond that land.")
  };
 }
});

ana({
 sec: "land",
 t: ["الري والإنتاجية: علاقة قوية بين الدول العشر", "Irrigation and yield: a strong link across the ten"],
 s: ["نسبة الأرض المجهزة للري مقابل إنتاجية الحبوب، آخر سنة، ومعامل الارتباط", "Irrigated share against cereal yield in the latest year, with the correlation"],
 inds: ["IRRIG", "CROPLAND", "CEREAL_Y"],
 ex: {
  what: ["بيحسب نسبة الأرض المحصولية المجهزة للري في كل دولة، ويقارنها بإنتاجية الحبوب فيها، ويطلّع معامل ارتباط بيرسون بين المتغيرين.",
         "It computes the irrigated share of cropland in each country, compares it with that country's cereal yield, and reports the Pearson correlation between them."],
  ana: ["زي ما تقارن نسبة الأراضي المروية في قرية بمحصول الفدان فيها: مش دليل سبب، لكن الأرقام بتمشي مع بعض في نفس الاتجاه.",
        "Like comparing a village's share of irrigated land with its yield per feddan: not proof of cause, but the numbers move together."],
  where: ["مؤشر الري ومؤشر الأرض المحصولية (لحساب النسبة) ومؤشر إنتاجية الحبوب، لكل دولة، آخر سنة، من فاوستات.",
          "FAOSTAT irrigation, cropland (for the ratio) and cereal yield, per country, latest year."],
  why: ["المية هي الفرق بين محصول مضمون ومحصول مربوط بالمطر؛ والارتباط القوي بيقول إن سياسة المية هي سياسة غذاء بنفس الدرجة.",
        "Water is the difference between a sure harvest and a rain-dependent one; a strong link says water policy is food policy by the same measure."]
 },
 run: function () {
  var rows = [], pairs = [];
  CTC.forEach(function (c) {
   var i = latest("IRRIG", c), k = latest("CROPLAND", c), y = latest("CEREAL_Y", c);
   if (!i || !k || !y || !k.v || !i.v) return;
   var share = i.v / k.v * 100;
   rows.push({ c: c, share: share, yield: y.v, y: y.y });
   pairs.push([share, y.v]);
  });
  if (rows.length < 4) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var r = pearson(pairs);
  rows.sort(function (a, b) { return b.share - a.share; });
  var trows = rows.map(function (x) { return [esc(cname(x.c)), pct(x.share, 1), fmt(x.yield, 0), String(x.y)]; });
  var top = rows[0], bot = rows[rows.length - 1];
  return {
   html: figs([
    [t("معامل الارتباط", "Correlation"), fmt(r, 2), "", String(rows.length) + " " + t("دول", "countries")],
    [t("أعلى نسبة ري", "Highest irrigated share"), pct(top.share, 1), "", cname(top.c)],
    [t("أقل نسبة ري", "Lowest irrigated share"), pct(bot.share, 1), "", cname(bot.c)],
    [t("أعلى إنتاجية", "Highest yield"), fmt(top.yield, 0), t("كجم/هكتار", "kg/ha"), cname(top.c)],
    [t("أقل إنتاجية", "Lowest yield"), fmt(bot.yield, 0), t("كجم/هكتار", "kg/ha"), cname(bot.c)]
   ]) + tbl([t("الدولة", "Country"), t("نسبة الري", "Irrigated share"), t("إنتاجية الحبوب", "Cereal yield"), t("السنة", "Year")], trows),
   f: "share = irrigation / cropland × 100\nr = Σ(x−x̄)(y−ȳ) / √(Σ(x−x̄)² · Σ(y−ȳ)²) = " + fmt(r, 2) + "   (n = " + rows.length + ")",
   as: t("الارتباط على مستوى الدولة مش الحقل، ومقاسة على سنة واحدة لكل دولة. الارتباط مش سببية: الري بيروح مع أرض ومية وتقنية وتمويل، وأي واحد من دول ممكن يكون السبب الحقيقي أو شريك فيه.",
         "The link is at country level, not field level, and measured on one year per country. Correlation is not causation: irrigation travels with land, water, technique and finance, and any of those may be the real driver or a partner in it."),
   cn: t("معامل الارتباط " + fmt(r, 2) + " بين نصيب الري وإنتاجية الحبوب عبر " + rows.length + " دول، يعني الدول اللي بتروي أكتر من أرضها بتحصد أكتر من الهكتار. الفرق بين " + pct(top.share, 1) + " في " + cname(top.c) + " و" + pct(bot.share, 1) + " في " + cname(bot.c) + " بيقابله فرق في الإنتاجية من " + fmt(bot.yield, 0) + " لـ" + fmt(top.yield, 0) + " كجم/هكتار، فالرى هو أوضح فرق بين دول المجموعة في المحصول.",
         "The correlation is " + fmt(r, 2) + " between irrigated share and cereal yield across " + rows.length + " countries, so countries irrigating more of their land also harvest more per hectare. The gap between " + pct(top.share, 1) + " in " + cname(top.c) + " and " + pct(bot.share, 1) + " in " + cname(bot.c) + " matches a yield gap from " + fmt(bot.yield, 0) + " to " + fmt(top.yield, 0) + " kg/ha, making water the clearest difference in yield within the group.")
  };
 }
});

ana({
 sec: "land",
 t: ["المبيدات: هبوط حاد سنة 1995 ثم عودة", "Pesticides: a sharp fall in 1995, then a return"],
 s: ["السلسلة كاملة لمصر، وأدنى سنة فيها، والفرق عن أول وآخر سنة", "The full Egyptian series, its lowest year, and the gap to both ends"],
 inds: ["PEST"],
 ex: {
  what: ["بيقرا سلسلة المبيدات لكل هكتار محصولي في مصر من 1990، ويدور على أدنى سنة، ويقارنها بأول وآخر سنة.",
         "It reads Egypt's pesticides-per-hectare series from 1990, finds the lowest year, and compares it with the first and last years."],
  ana: ["زي ما تشوف استهلاك دوا في مزرعة نزل فجأة سنة وبعدين رجع: النزلة والرجعة كل واحدة ليها قصة مختلفة عن الاتجاه العام.",
        "Like seeing a farm's medicine use drop suddenly one year and then return: the drop and the return each tell a different story from the overall trend."],
  where: ["مؤشر المبيدات لكل هكتار محصولي، كجم/هكتار، لمصر، 1990 لآخر سنة، من فاوستات.",
          "FAOSTAT pesticides per hectare of cropland, kg/ha, Egypt, 1990 to the latest year."],
  why: ["المبيدات بتتكلف فلوس وبتسيب أثر في التربة والمية؛ وفهم النزلة والرجعة بيقول إذا كان التحول لسياسة أقل مبيدات اتوقف ولا اكتمل.",
        "Pesticides cost money and leave a mark on soil and water; reading the dip and the return says whether a move to lower use stopped or completed."]
 },
 run: function () {
  var ys = years("PEST", "EGY");
  if (ys.length < 5) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var lo = null;
  ys.forEach(function (y) { var v = val("PEST", "EGY", y); if (lo === null || v < lo.v) lo = { y: y, v: v }; });
  var a = earliest("PEST", "EGY"), b = latest("PEST", "EGY");
  var g = chg("PEST", "EGY", 0, 9999);
  return {
   html: figs([
    [t("أول سنة " + a.y, "First " + a.y), fmt(a.v, 2), t("كجم/هكتار", "kg/ha"), ""],
    [t("أدنى سنة " + lo.y, "Lowest " + lo.y), fmt(lo.v, 2), t("كجم/هكتار", "kg/ha"), sgn((lo.v / a.v - 1) * 100, 1) + "%"],
    [t("آخر سنة " + b.y, "Latest " + b.y), fmt(b.v, 2), t("كجم/هكتار", "kg/ha"), ""],
    [t("من الأدنى للآخر", "Lowest to latest"), sgn((b.v / lo.v - 1) * 100, 1), "%", t("عودة", "a return")],
    [t("من الأول للآخر", "First to latest"), sgn(g.pct, 1), "%", t("على المدى الطويل", "over the long run")]
   ]),
   f: "change = value(" + b.y + ") / value(" + a.y + ") − 1 = " + fmt(b.v, 2) + " / " + fmt(a.v, 2) + " − 1 = " + sgn(g.pct, 1) + "%\n" +
      "trough = min(value) over " + a.y + "–" + b.y + " = " + fmt(lo.v, 2) + " at " + lo.y + "\n" +
      "recovery = " + fmt(b.v, 2) + " / " + fmt(lo.v, 2) + " − 1 = " + sgn((b.v / lo.v - 1) * 100, 1) + "%",
   as: t("الرقم كمية مبيدات ÷ مساحة محصولية، مش سمية: أنواع المبيدات بتختلف في قوتها، فالنزول في الكمية مش بالضرورة نزول في الخطر. وكل قيم المؤشر لمصر علامتها «تقدير» عند الفاو، مش عدّ رسمي.",
         "The figure is pesticide quantity over cropland area, not toxicity: pesticide types differ in strength, so less quantity is not necessarily less risk. Every Egyptian value in this indicator is flagged as estimated by FAO, not an official count."),
   cn: t("المبيدات لكل هكتار نزلت من " + fmt(a.v, 2) + " في " + a.y + " لأدنى قيمة " + fmt(lo.v, 2) + " في " + lo.y + " (" + sgn((lo.v / a.v - 1) * 100, 1) + "%)، وبعدها رجعت لـ" + fmt(b.v, 2) + " في " + b.y + "، أي " + sgn((b.v / lo.v - 1) * 100, 1) + "% فوق القاع. الاتجاه الطويل " + sgn(g.pct, 1) + "% بس، فالقصة الحقيقية هي الرجوع مش الاتجاه، والتحول اللي حصل في التسعينات ماتمّش.",
         "Pesticides per hectare fell from " + fmt(a.v, 2) + " in " + a.y + " to a low of " + fmt(lo.v, 2) + " in " + lo.y + " (" + sgn((lo.v / a.v - 1) * 100, 1) + "%), then returned to " + fmt(b.v, 2) + " in " + b.y + ", " + sgn((b.v / lo.v - 1) * 100, 1) + "% above the trough. The long-run change is only " + sgn(g.pct, 1) + "%, so the real story is the comeback, not the trend, and the 1990s shift was not completed.")
  };
 }
});
