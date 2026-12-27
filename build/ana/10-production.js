/* ============================================================================
   Analyses 1–14: production and productivity
   ========================================================================== */
sec("prod", "الإنتاج والإنتاجية", "Production and productivity");

ana({
 sec: "prod",
 t: ["إنتاج القمح من 1961 لآخر سنة: كام طن زيادة؟", "Wheat production from 1961 to the latest year: how much more?"],
 s: ["أول سنة منشورة مقابل آخر سنة، والنمو السنوي المركب", "First published year against the latest, with the compound annual growth"],
 inds: ["WHEAT_P"],
 ex: {
  what: ["بيقارن محصول القمح في أول سنة نشرتها الفاو لمصر بآخر سنة، ويحسب النمو السنوي المركب اللي يوصل من الأول للتاني.",
         "It compares Egypt's wheat harvest in the first year FAO published with the latest year, and computes the compound annual growth that connects the two."],
  ana: ["زي ما تقارن محصول سنة 1961 بمحصول السنة دي وتقول: لو النمو كان ثابت كل سنة، كان لازم يزيد كام في المية كل سنة عشان نوصل من هناك لهنا؟",
        "Like comparing the 1961 harvest with this year's and asking: if growth had been steady, what yearly percentage would take us from there to here?"],
  where: ["مؤشر إنتاج القمح في فاوستات، بالطن، لمصر، أول وآخر سنة منشورة فقط.",
          "FAOSTAT wheat production, in tonnes, Egypt, first and last published year only."],
  why: ["بيحط الحجم في سياقه الزمني: رقم 9 مليون طن لوحده مالوش معنى، لكنه بالمقارنة بسنة 1961 بيقول حاجة عن ستين سنة من العمل.",
        "It puts the size in time: nine million tonnes alone means little, but against 1961 it says something about sixty years of work."]
 },
 run: function () {
  var a = earliest("WHEAT_P", "EGY"), b = latest("WHEAT_P", "EGY");
  if (!a || !b) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  var g = chg("WHEAT_P", "EGY", 0, 9999);
  return {
   html: figs([
    [t("أول سنة", "First year"), fmt(a.v, 0), t("طن", "tonnes"), String(a.y)],
    [t("آخر سنة", "Latest year"), fmt(b.v, 0), t("طن", "tonnes"), String(b.y)],
    [t("الفرق", "Change"), sgn(b.v - a.v, 0), t("طن", "tonnes"), (b.y - a.y) + " " + t("سنة", "years")],
    [t("النمو السنوي المركب", "Compound annual growth"), pct(g.cagr * 100, 2), "", t("محسوب", "computed")]
   ]),
   f: "growth = value(" + b.y + ") − value(" + a.y + ")\nCAGR = (value(" + b.y + ") / value(" + a.y + "))^(1 / (" + b.y + " − " + a.y + ")) − 1",
   as: t("السنتان منشورتان من الفاو، ومفيش أي ملء للسنوات اللي بينهم. النمو المركب رقم حسابي بيوصف المسافة بين النقطتين، ومش معناه إن المحصول كان بيزيد بنفس النسبة كل سنة.",
         "Both years are published by FAO and nothing between them is filled. The compound rate is arithmetic describing the distance between the two points; it does not mean the harvest rose by that share every year."),
   cn: t("محصول القمح في مصر زاد من " + fmt(a.v, 0) + " طن في " + a.y + " إلى " + fmt(b.v, 0) + " طن في " + b.y + "، أي " + pct(g.pct, 0) + " زيادة، بمعدل نمو سنوي مركب " + pct(g.cagr * 100, 2) + ".",
         "Egypt's wheat harvest rose from " + fmt(a.v, 0) + " tonnes in " + a.y + " to " + fmt(b.v, 0) + " tonnes in " + b.y + ", a " + pct(g.pct, 0) + " increase, at a compound annual rate of " + pct(g.cagr * 100, 2) + ".")
  };
 }
});

ana({
 sec: "prod",
 t: ["من أين جاءت الزيادة: أرض أكتر ولا إنتاجية أعلى؟", "Where the increase came from: more land or higher yield?"],
 s: ["تفكيك نمو محصول القمح إلى أثر المساحة وأثر الإنتاجية والتفاعل بينهما", "Splitting wheat growth into an area effect, a yield effect and their interaction"],
 inds: ["WHEAT_P", "WHEAT_A", "WHEAT_Y"],
 ex: {
  what: ["المحصول = المساحة × الإنتاجية. التحليل ده بيفصل الزيادة الكلية لمحصول القمح لمقدار جاي من زيادة الأرض، ومقدار جاي من زيادة الإنتاجية، وجزء صغير من التفاعل بينهم.",
         "Harvest equals area times yield. This analysis splits the total change in the wheat harvest into the part from more land, the part from higher yield, and a small interaction part."],
  ana: ["زي ما تزود دخل محل: إما تفتح فرع تاني، أو تبيع أكتر في الفرع الحالي. التحليل ده بيقول كل جنيه زيادة جه من فين.",
        "Like growing a shop's income: either open another branch or sell more in the current one. This analysis says where each pound of extra income came from."],
  where: ["ثلاثة مؤشرات فاوستات لنفس البند ونفس السنتين: الإنتاج بالطن، المساحة المحصودة بالهكتار، والإنتاجية. الإنتاجية اللي بتستخدمها الفاو هي الإنتاج ÷ المساحة، فالتحليل بيعيد تركيب نفس الرقم.",
          "Three FAOSTAT indicators for the same item and years: production in tonnes, harvested area in hectares, and yield. FAO's yield is production divided by area, so the analysis rebuilds the same number."],
  why: ["الفرق مهم للسياسة: لو النمو جاي من الأرض، ده له سقف قريب في بلد محدود الأرض. لو جاي من الإنتاجية، فيه مجال يكمل.",
        "The difference matters for policy: growth from land hits a ceiling fast in a land-scarce country; growth from yield can continue."]
 },
 run: function () {
  var a0 = earliest("WHEAT_A", "EGY"), a1 = latest("WHEAT_A", "EGY");
  var y0 = earliest("WHEAT_Y", "EGY"), y1 = latest("WHEAT_Y", "EGY");
  if (!a0 || !a1 || !y0 || !y1) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var P0 = a0.v * y0.v / 1000, P1 = a1.v * y1.v / 1000;
  var areaEff = (a1.v - a0.v) * y0.v / 1000;
  var yieldEff = (y1.v - y0.v) * a0.v / 1000;
  var inter = (a1.v - a0.v) * (y1.v - y0.v) / 1000;
  var tot = P1 - P0;
  return {
   html: figs([
    [t("المحصول " + a0.y, "Harvest " + a0.y), fmt(P0, 0), t("طن", "tonnes"), ""],
    [t("المحصول " + a1.y, "Harvest " + a1.y), fmt(P1, 0), t("طن", "tonnes"), ""],
    [t("أثر المساحة", "Area effect"), sgn(areaEff, 0), t("طن", "tonnes"), pct(areaEff / tot * 100, 0) + " " + t("من الزيادة", "of the change")],
    [t("أثر الإنتاجية", "Yield effect"), sgn(yieldEff, 0), t("طن", "tonnes"), pct(yieldEff / tot * 100, 0) + " " + t("من الزيادة", "of the change")],
    [t("التفاعل", "Interaction"), sgn(inter, 0), t("طن", "tonnes"), t("صغير عادةً", "usually small")]
   ]),
   f: "P = A × Y / 1000\nΔP = (A₁−A₀)·Y₀/1000  +  (Y₁−Y₀)·A₀/1000  +  (A₁−A₀)·(Y₁−Y₀)/1000\n     area effect        yield effect        interaction",
   as: t("السنتان " + a0.y + " و" + a1.y + " هما أول وآخر سنة فيها الأرقام الثلاثة معاً لمصر. الحساب بيفترض إن الإنتاجية والمساحة المنشورتين متسقتين، وفعلاً قسمة الإنتاج على المساحة بترجع نفس الإنتاجية المنشورة.",
         "The years " + a0.y + " and " + a1.y + " are the first and last with all three figures for Egypt. The calculation assumes the published yield and area are consistent, and in fact production divided by area returns the published yield."),
   cn: t("من " + fmt(tot, 0) + " طن زيادة بين " + a0.y + " و" + a1.y + "، جاء " + fmt(areaEff, 0) + " طن من زيادة المساحة (" + pct(areaEff / tot * 100, 0) + ") و" + fmt(yieldEff, 0) + " طن من زيادة الإنتاجية (" + pct(yieldEff / tot * 100, 0) + ").",
         "Of the " + fmt(tot, 0) + "-tonne increase between " + a0.y + " and " + a1.y + ", " + fmt(areaEff, 0) + " tonnes came from more area (" + pct(areaEff / tot * 100, 0) + ") and " + fmt(yieldEff, 0) + " tonnes from higher yield (" + pct(yieldEff / tot * 100, 0) + ").")
  };
 }
});

ana({
 sec: "prod",
 t: ["مساحة القمح: بتتوسع ولا واقفة؟", "Wheat area: expanding or standing still?"],
 s: ["أول سنة مقابل آخر سنة، وأكبر وأصغر سنة في السلسلة", "First against latest year, with the highest and lowest year in the series"],
 inds: ["WHEAT_A"],
 ex: {
  what: ["بيقيس المساحة المحصودة بالقمح في مصر ويقارن أول سنة بآخر سنة، ويطلّع أكبر وأصغر مساحة في السلسلة كلها.",
         "It measures Egypt's harvested wheat area, compares the first year with the latest, and finds the largest and smallest area in the whole series."],
  ana: ["زي ما تقارن مساحة الأرض اللي زرعت قمح في البلد سنة 1961 بالنهاردة: هل الأرض نفسها ولا اتغيرت؟",
        "Like comparing the land sown to wheat in 1961 with today: is it the same land or has it changed?"],
  where: ["مؤشر مساحة القمح المحصودة في فاوستات، بالهكتار، لمصر، السنة بسنة.",
          "FAOSTAT harvested wheat area, hectares, Egypt, year by year."],
  why: ["المساحة هي السقف اللي الإنتاجية بتشتغل تحته. لو المساحة ثابتة تقريباً، أي زيادة في المحصول لازم تيجي من الهكتار نفسه.",
        "Area is the ceiling that yield works under. If area is roughly flat, any increase in the harvest has to come from the hectare itself."]
 },
 run: function () {
  var a = earliest("WHEAT_A", "EGY"), b = latest("WHEAT_A", "EGY");
  var ys = years("WHEAT_A", "EGY"), hi = null, lo = null;
  ys.forEach(function (y) { var v = val("WHEAT_A", "EGY", y); if (hi === null || v > hi.v) hi = { y: y, v: v }; if (lo === null || v < lo.v) lo = { y: y, v: v }; });
  var g = chg("WHEAT_A", "EGY", 0, 9999);
  return {
   html: figs([
    [t("مساحة " + a.y, "Area " + a.y), fmt(a.v, 0), t("هكتار", "ha"), ""],
    [t("مساحة " + b.y, "Area " + b.y), fmt(b.v, 0), t("هكتار", "ha"), ""],
    [t("الفرق", "Change"), sgn(g.pct, 1), "%", sgn(b.v - a.v, 0) + " " + t("هكتار", "ha")],
    [t("أكبر مساحة", "Largest area"), fmt(hi.v, 0), t("هكتار", "ha"), String(hi.y)],
    [t("أصغر مساحة", "Smallest area"), fmt(lo.v, 0), t("هكتار", "ha"), String(lo.y)]
   ]),
   f: "change % = (A(" + b.y + ") − A(" + a.y + ")) / A(" + a.y + ") × 100",
   as: t("المساحة المحصودة، مش المزروعة: لو محصول اتزرع وضاع قبل الحصاد ما بيتحسبش. الفاو بتنشر الرقم ده لكل سنة لمصر.",
         "Harvested area, not sown area: a crop that failed before harvest is not counted. FAO publishes this figure for every year for Egypt."),
   cn: t("مساحة القمح اتغيرت من " + fmt(a.v, 0) + " هكتار في " + a.y + " إلى " + fmt(b.v, 0) + " هكتار في " + b.y + "، أي " + sgn(g.pct, 1) + "%، ووصلت أعلى قيمة " + fmt(hi.v, 0) + " هكتار في " + hi.y + ".",
         "Wheat area moved from " + fmt(a.v, 0) + " ha in " + a.y + " to " + fmt(b.v, 0) + " ha in " + b.y + ", a change of " + sgn(g.pct, 1) + "%, peaking at " + fmt(hi.v, 0) + " ha in " + hi.y + ".")
  };
 }
});

ana({
 sec: "prod",
 t: ["إنتاجية القمح في مصر مقابل النظراء", "Wheat yield: Egypt against its peers"],
 s: ["ترتيب الدول العشر بآخر سنة متاحة لكل دولة", "Ranking the ten countries at each one's latest available year"],
 inds: ["WHEAT_Y"],
 ex: {
  what: ["بيقارن إنتاجية القمح بالكيلوجرام للهكتار بين الدول العشر، كل دولة بآخر سنة عندها، ويطلّع ترتيب مصر والفرق عن الأعلى والأقل.",
         "It compares wheat yield in kilograms per hectare across the ten countries, each at its own latest year, and reports Egypt's rank and the gap to the highest and lowest."],
  ana: ["زي ما تقارن محصول الفدان عند عشرة مزارع، كل واحد في سنة مختلفة، وتكتب جنب كل رقم تاريخه عشان المقارنة تبقى مفهومة.",
        "Like comparing the harvest per feddan across ten farms, each in a different year, writing each date next to its number so the comparison stays honest."],
  where: ["مؤشر إنتاجية القمح في فاوستات، لكل دولة بآخر سنة منشورة لها، بدون توحيد السنة.",
          "FAOSTAT wheat yield, each country at its own latest published year, with no common year imposed."],
  why: ["الإنتاجية هي اللي بتفرّق بين بلد بيزرع 6 طن للهكتار وبلد بيزرع 1.5 طن، رغم إن الاتنين عندهم نفس المحصول ونفس الاسم.",
        "Yield is what separates a country getting six tonnes per hectare from one getting 1.5, even though both grow the same crop."]
 },
 run: function () {
  var rows = rankAt("WHEAT_Y", 9999, "desc");
  var e = rankOf("WHEAT_Y", "EGY", 9999, "desc");
  if (!rows.length || !e) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var top = rows[0], bot = rows[rows.length - 1];
  return {
   html: figs([
    [t("إنتاجية مصر", "Egypt's yield"), fmt(e.v, 0), t("كجم/هكتار", "kg/ha"), String(e.y)],
    [t("الترتيب", "Rank"), e.rank + " / " + rows.length, "", ""],
    [t("الأعلى", "Highest"), fmt(top.v, 0), t("كجم/هكتار", "kg/ha"), cname(top.cty) + " · " + top.y],
    [t("الأقل", "Lowest"), fmt(bot.v, 0), t("كجم/هكتار", "kg/ha"), cname(bot.cty) + " · " + bot.y],
    [t("الفرق عن الأعلى", "Gap to highest"), sgn(e.v - top.v, 0), t("كجم/هكتار", "kg/ha"), pct((e.v - top.v) / top.v * 100, 1)]
   ]) + tbl([t("الدولة", "Country"), t("السنة", "Year"), t("الإنتاجية", "Yield"), t("المساحة المحصودة", "Harvested area")],
    rows.map(function (r) { return [esc(cname(r.cty)), String(r.y), fmt(r.v, 0), fmt(val("WHEAT_A", r.cty, r.y), 0) + " " + t("هكتار", "ha")]; })),
   f: "rank = position of yield in the ten countries, each at its latest year\ngap % = (yield(EGY) − yield(top)) / yield(top) × 100",
   as: t("كل دولة بآخر سنة عندها، والسنوات مش موحدة. المقارنة بتقول المستوى في آخر سنة منشورة، ومش بتقول إن كل الدول في نفس السنة.",
         "Each country is at its own latest year and the years are not the same. The comparison describes the level at each latest published year, not all countries in one year."),
   cn: t("إنتاجية القمح في مصر " + fmt(e.v, 0) + " كجم/هكتار في " + e.y + "، وهي المرتبة " + e.rank + " من " + rows.length + "، بفرق " + sgn(e.v - top.v, 0) + " كجم عن " + cname(top.cty) + ".",
         "Egypt's wheat yield is " + fmt(e.v, 0) + " kg/ha in " + e.y + ", rank " + e.rank + " of " + rows.length + ", " + sgn(e.v - top.v, 0) + " kg from " + cname(top.cty) + ".")
  };
 }
});

ana({
 sec: "prod",
 t: ["تركيبة الحبوب المصرية: القمح والذرة والأرز", "Egypt's cereal mix: wheat, maize and rice"],
 s: ["نصيب كل محصول من إجمالي الحبوب في آخر سنة", "Each crop's share of total cereals in the latest year"],
 inds: ["CEREAL_P", "WHEAT_P", "MAIZE_P", "RICE_P"],
 ex: {
  what: ["بيقسم إجمالي إنتاج الحبوب في مصر على ثلاثة محاصيل رئيسية ويحسب نصيب كل واحد في آخر سنة.",
         "It divides Egypt's total cereal production into three main crops and computes each one's share in the latest year."],
  ana: ["زي ما تشوف مكونات كيس غلال: كام قمح وكام ذرة وكام أرز، والنسبة بتقول أي محصول هو العمود الفقري.",
        "Like looking inside a sack of grain: how much wheat, maize and rice, with the share showing which crop carries the system."],
  where: ["مؤشرات الإنتاج في فاوستات: بند الحبوب الأساسية (إجمالي) وبنود القمح والذرة والأرز، كلها بالطن، لنفس السنة.",
          "FAOSTAT production indicators: the cereals aggregate and the wheat, maize and rice items, all in tonnes, for the same year."],
  why: ["التركيبة بتقول إيه اللي بيتأثر الأول لو الموسم اتعب: القمح للعيش، والذرة للعلف، والأرز للمية.",
        "The mix says what is hit first when a season goes wrong: wheat for bread, maize for feed, rice for water."]
 },
 run: function () {
  var y = latest("CEREAL_P", "EGY").y;
  var w = val("WHEAT_P", "EGY", y), m = val("MAIZE_P", "EGY", y), r = val("RICE_P", "EGY", y), tot = val("CEREAL_P", "EGY", y);
  if (!tot || w === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var rest = tot - w - (m || 0) - (r || 0);
  return {
   html: figs([
    [t("إجمالي الحبوب", "Total cereals"), fmt(tot, 0), t("طن", "tonnes"), String(y)],
    [t("القمح", "Wheat"), pct(w / tot * 100, 1), "", fmt(w, 0) + " " + t("طن", "t")],
    [t("الذرة", "Maize"), pct((m || 0) / tot * 100, 1), "", fmt(m, 0) + " " + t("طن", "t")],
    [t("الأرز", "Rice"), pct((r || 0) / tot * 100, 1), "", fmt(r, 0) + " " + t("طن", "t")],
    [t("حبوب أخرى", "Other cereals"), pct(rest / tot * 100, 1), "", fmt(rest, 0) + " " + t("طن", "t")]
   ]),
   f: "share(crop) = production(crop) / production(cereals total) × 100",
   as: t("الحساب على سنة واحدة (" + y + ")، والبند الإجمالي هو بند مستقل عند الفاو مش مجموع تحسبه إحنا، عشان مايتحسبش مرتين. «حبوب أخرى» هي الفرق بين الإجمالي والمحاصيل الثلاثة (شعير وذرة رفيعة وغيرها).",
         "The calculation is for one year (" + y + "), and the total is FAO's own aggregate rather than a sum computed here, so nothing is double counted. “Other cereals” is the remainder after the three crops (barley, sorghum and others)."),
   cn: t("في " + y + "، القمح " + pct(w / tot * 100, 1) + " من الحبوب، والذرة " + pct((m || 0) / tot * 100, 1) + "، والأرز " + pct((r || 0) / tot * 100, 1) + "، والباقي حبوب أخرى.",
         "In " + y + ", wheat is " + pct(w / tot * 100, 1) + " of cereals, maize " + pct((m || 0) / tot * 100, 1) + " and rice " + pct((r || 0) / tot * 100, 1) + ", with other grains the rest.")
  };
 }
});

ana({
 sec: "prod",
 t: ["أكبر قفزة في محصول الأرز: إمتى وبكام؟", "The biggest jump in the rice harvest: when and by how much?"],
 s: ["أكبر تغير سنة عن سنة في سلسلة الأرز المصرية", "The largest year-on-year change in Egypt's rice series"],
 inds: ["RICE_P"],
 ex: {
  what: ["بيدور في سلسلة إنتاج الأرز على أكبر فرق بين سنة والسنة اللي قبلها، ويطلّع السنتين والقيمة.",
         "It searches the rice series for the biggest difference between a year and the year before, and reports the two years and the size of the change."],
  ana: ["زي ما تدور في كشف حساب على أكبر حركة واحدة: مش المهم المتوسط، المهم الحركة اللي غيرت الرقم كله.",
        "Like finding the single largest entry in a bank statement: the average is not the story, the one movement that changed everything is."],
  where: ["مؤشر إنتاج الأرز (شعيري) في فاوستات، بالطن، لمصر، سنة بسنة.",
          "FAOSTAT rice (paddy) production, tonnes, Egypt, year by year."],
  why: ["القفزات الكبيرة في محصول زي الأرز بتيجي عادة من قرار زراعي أو مية، ومراجعتها بتقول حاجة عن إدارة الموسم.",
        "Big jumps in a water-intensive crop usually come from a cropping decision or water, and looking at them says something about season management."]
 },
 run: function () {
  var ys = years("RICE_P", "EGY"), best = null, prev = null;
  for (var i = 1; i < ys.length; i++) {
   if (ys[i] - ys[i - 1] !== 1) continue;
   var a = val("RICE_P", "EGY", ys[i - 1]), b = val("RICE_P", "EGY", ys[i]);
   var d = b - a;
   if (!best || Math.abs(d) > Math.abs(best.d)) best = { y0: ys[i - 1], y1: ys[i], a: a, b: b, d: d };
   prev = ys[i];
  }
  if (!best) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var last = latest("RICE_P", "EGY");
  return {
   html: figs([
    [t("قبل", "Before"), fmt(best.a, 0), t("طن", "tonnes"), String(best.y0)],
    [t("بعد", "After"), fmt(best.b, 0), t("طن", "tonnes"), String(best.y1)],
    [t("التغير", "Change"), sgn(best.d, 0), t("طن", "tonnes"), pct(best.d / best.a * 100, 1)],
    [t("آخر سنة", "Latest year"), fmt(last.v, 0), t("طن", "tonnes"), String(last.y)]
   ]),
   f: "Δ = value(y) − value(y−1), scanned over every consecutive pair in the series",
   as: t("بس الأزواج المتتالية فعلًا (سنة بعد سنة) اتفحصت، والسنوات اللي بينها فراغ مااتقارنتش. الرقم بيوصف التغير، ومابيقولش سببه.",
         "Only genuinely consecutive pairs were scanned; years separated by a gap were not compared. The figure describes the change and does not explain it."),
   cn: t("أكبر تغير سنة عن سنة في محصول الأرز كان بين " + best.y0 + " و" + best.y1 + ": من " + fmt(best.a, 0) + " إلى " + fmt(best.b, 0) + " طن (" + sgn(best.d / best.a * 100, 1) + "%).",
         "The largest year-on-year change in the rice harvest was between " + best.y0 + " and " + best.y1 + ": from " + fmt(best.a, 0) + " to " + fmt(best.b, 0) + " tonnes (" + sgn(best.d / best.a * 100, 1) + "%).")
  };
 }
});

ana({
 sec: "prod",
 t: ["فجوة الإنتاجية بين القمح والحبوب كلها", "The yield gap between wheat and all cereals"],
 s: ["إنتاجية القمح مقابل إنتاجية الحبوب في آخر سنة", "Wheat yield against cereal yield in the latest year"],
 inds: ["WHEAT_Y", "CEREAL_Y"],
 ex: {
  what: ["بيقارن إنتاجية القمح بإنتاجية الحبوب كلها في نفس السنة. الفرق بيقول هل القمح محصول قوي ولا بيشد المتوسط لتحت.",
         "It compares wheat yield with the yield of all cereals in the same year. The gap says whether wheat is a strong crop or pulls the average down."],
  ana: ["زي ما تقارن درجة طالب في مادة بدرجته في المجموع: الفرق بيقول المادة دي أقوى ولا أضعف من مستواه العام.",
        "Like comparing a student's mark in one subject with their overall average: the gap says whether that subject is stronger or weaker than their general level."],
  where: ["مؤشرا الإنتاجية في فاوستات لنفس السنة: القمح، والحبوب الأساسية كإجمالي.",
          "Two FAOSTAT yield indicators for the same year: wheat, and cereals as a whole."],
  why: ["لو القمح أعلى من المتوسط، فالتوسع في القمح بيرفع إنتاجية الأرض كلها. لو أقل، التوسع بيكلف أرض أكتر لكل طن.",
        "If wheat is above the average, expanding it raises the whole farm's productivity; if below, expansion costs more land per tonne."]
 },
 run: function () {
  var w = latest("WHEAT_Y", "EGY"), c = latest("CEREAL_Y", "EGY");
  var y = Math.min(w.y, c.y);
  var wv = val("WHEAT_Y", "EGY", y), cv = val("CEREAL_Y", "EGY", y);
  if (wv === null || cv === null) return { html: note(t("لا توجد سنة مشتركة.", "No common year.")) };
  return {
   html: figs([
    [t("إنتاجية القمح", "Wheat yield"), fmt(wv, 0), t("كجم/هكتار", "kg/ha"), String(y)],
    [t("إنتاجية الحبوب", "Cereal yield"), fmt(cv, 0), t("كجم/هكتار", "kg/ha"), String(y)],
    [t("الفرق", "Gap"), sgn(wv - cv, 0), t("كجم/هكتار", "kg/ha"), pct((wv - cv) / cv * 100, 1)]
   ]),
   f: "gap = yield(wheat) − yield(cereals total)   in the same year",
   as: t("اتاخدت آخر سنة فيها الرقمين معاً (" + y + "). إنتاجية الحبوب متوسط مرجّح بمساحة كل محصول، فمش متوسط بسيط.",
         "The latest year with both figures is used (" + y + "). Cereal yield is weighted by each crop's area, not a simple average."),
   cn: t("في " + y + " إنتاجية القمح " + fmt(wv, 0) + " كجم/هكتار مقابل " + fmt(cv, 0) + " للحبوب كلها، أي " + sgn((wv - cv) / cv * 100, 1) + "%.",
         "In " + y + " wheat yielded " + fmt(wv, 0) + " kg/ha against " + fmt(cv, 0) + " for all cereals, a difference of " + sgn((wv - cv) / cv * 100, 1) + "%.")
  };
 }
});

ana({
 sec: "prod",
 t: ["الخضروات مقابل الحبوب: تنويع ولا ثبات؟", "Vegetables against cereals: diversifying or standing still?"],
 s: ["نمو إنتاج الخضروات ونمو إنتاج الحبوب من 2000 لآخر سنة", "Growth in vegetable output against cereal output, 2000 to the latest year"],
 inds: ["VEG_P", "CEREAL_P"],
 ex: {
  what: ["بيقارن نسبة نمو إنتاج الخضروات بنسبة نمو إنتاج الحبوب من سنة 2000 لآخر سنة منشورة.",
         "It compares the percentage growth of vegetable output with that of cereal output from 2000 to the latest published year."],
  ana: ["زي ما تشوف هل المزرعة بتوسع في المحصول الغالي ولا لسه بتعمل نفس الشيء بس أكتر.",
        "Like seeing whether a farm is moving into the higher-value crop or just doing more of the same."],
  where: ["مؤشرا الإنتاج في فاوستات: الخضروات الأساسية والحبوب الأساسية، بالطن، لمصر، 2000 وآخر سنة.",
          "Two FAOSTAT production indicators: vegetables primary and cereals primary, tonnes, Egypt, 2000 and the latest year."],
  why: ["الخضروات بتولد دخل أعلى للفدان وبتستهلك عمالة أكتر، فنموها بيقول حاجة عن تحول الزراعة مش بس عن كمية الأكل.",
        "Vegetables generate more income per hectare and use more labour, so their growth says something about agricultural change, not just food volume."]
 },
 run: function () {
  var gv = chg("VEG_P", "EGY", 2000, 9999), gc = chg("CEREAL_P", "EGY", 2000, 9999);
  if (!gv.ok || !gc.ok) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("الخضروات " + gv.y0, "Vegetables " + gv.y0), fmt(gv.a, 0), t("طن", "tonnes"), ""],
    [t("الخضروات " + gv.y1, "Vegetables " + gv.y1), fmt(gv.b, 0), t("طن", "tonnes"), pct(gv.pct, 1)],
    [t("الحبوب " + gc.y0, "Cereals " + gc.y0), fmt(gc.a, 0), t("طن", "tonnes"), ""],
    [t("الحبوب " + gc.y1, "Cereals " + gc.y1), fmt(gc.b, 0), t("طن", "tonnes"), pct(gc.pct, 1)],
    [t("فرق النمو", "Growth difference"), sgn(gv.pct - gc.pct, 1), t("نقطة مئوية", "percentage points"), ""]
   ]),
   f: "growth % = (value(t₁) − value(t₀)) / value(t₀) × 100",
   as: t("السنتان 2000 و" + gv.y1 + " لمصر. المقارنة بين نسبتين، مش بين كميتين: كيلو خضار مش زي كيلو قمح.",
         "The years 2000 and " + gv.y1 + " for Egypt. The comparison is between two percentages, not two quantities: a kilo of vegetables is not a kilo of wheat."),
   cn: t("من 2000 إلى " + gv.y1 + " زادت الخضروات " + pct(gv.pct, 1) + " والحبوب " + pct(gc.pct, 1) + "، أي فرق " + sgn(gv.pct - gc.pct, 1) + " نقطة مئوية.",
         "From 2000 to " + gv.y1 + " vegetables grew " + pct(gv.pct, 1) + " and cereals " + pct(gc.pct, 1) + ", a gap of " + sgn(gv.pct - gc.pct, 1) + " percentage points.")
  };
 }
});

ana({
 sec: "prod",
 t: ["اللبن لكل فرد في السنة", "Milk per person per year"],
 s: ["إنتاج اللبن مقسوماً على عدد السكان، 2000 مقابل آخر سنة", "Milk output divided by population, 2000 against the latest year"],
 inds: ["MILK_P", "POP"],
 ex: {
  what: ["بيحوّل إنتاج اللبن بالطن إلى كيلوجرام لكل فرد في السنة، بقسمته على عدد السكان.",
         "It turns milk output in tonnes into kilograms per person per year by dividing by population."],
  ana: ["زي ما تحسب كام لتر لبن نصيب كل فرد في البيت: نفس إنتاج اللبن، لكن الرقم بيبقى معنى لما تقسمه على عدد الناس.",
        "Like working out how much milk each person in a household gets: same output, but it means something once divided by the number of people."],
  where: ["مؤشر إنتاج اللبن الكلي بالطن، ومؤشر السكان بالآلاف، الاتنين من فاوستات، لنفس السنة.",
          "The total milk production indicator in tonnes and the population indicator in thousands, both from FAOSTAT, same year."],
  why: ["إنتاج اللبن ممكن يزيد وسكان البلد يزيدوا أسرع، فنصيب الفرد يقل. الرقم ده هو اللي بيحس بيه البيت.",
        "Milk output can rise while population rises faster, so the share per person falls. That is the number a household actually feels."]
 },
 run: function () {
  function per(y) { var m = val("MILK_P", "EGY", y), p = val("POP", "EGY", y); return m && p ? m / (p * 1000) * 1000 : null; }
  var a = 2000, b = Math.min(latest("MILK_P", "EGY").y, latest("POP", "EGY").y);
  var pa = per(a), pb = per(b);
  if (pa === null || pb === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("نصيب الفرد " + a, "Per person " + a), fmt(pa, 1), t("كجم/سنة", "kg/year"), ""],
    [t("نصيب الفرد " + b, "Per person " + b), fmt(pb, 1), t("كجم/سنة", "kg/year"), sgn(pb - pa, 1)],
    [t("إنتاج اللبن " + b, "Milk output " + b), fmt(val("MILK_P", "EGY", b), 0), t("طن", "tonnes"), ""],
    [t("السكان " + b, "Population " + b), fmt(val("POP", "EGY", b), 0), t("ألف نسمة", "thousand"), ""]
   ]),
   f: "milk per person (kg/year) = milk production (t) / (population (thousand) × 1000) × 1000",
   as: t("اللبن بالطن والسكان بالآلاف، فالقسمة بترجع كجم للفرد في السنة. الأرقام المنشورة للبن تقديرية في جزء كبير منها، فالنصيب ده تقريبي بنفس الدرجة.",
         "Milk is in tonnes and population in thousands, so the division returns kg per person per year. The published milk figures are largely estimates, so this share is approximate to the same degree."),
   cn: t("نصيب الفرد من اللبن " + fmt(pa, 1) + " كجم في " + a + " و" + fmt(pb, 1) + " كجم في " + b + "، أي " + sgn(pb - pa, 1) + " كجم.",
         "Milk per person was " + fmt(pa, 1) + " kg in " + a + " and " + fmt(pb, 1) + " kg in " + b + ", a change of " + sgn(pb - pa, 1) + " kg.")
  };
 }
});

ana({
 sec: "prod",
 t: ["اللحوم لكل فرد في السنة", "Meat per person per year"],
 s: ["إنتاج اللحوم مقسوماً على عدد السكان، 2000 مقابل آخر سنة", "Meat output divided by population, 2000 against the latest year"],
 inds: ["MEAT_P", "POP"],
 ex: {
  what: ["بيحوّل إنتاج اللحوم بالطن إلى كيلوجرام لكل فرد في السنة.",
         "It turns meat output in tonnes into kilograms per person per year."],
  ana: ["زي ما تحسب نصيب كل فرد في البيت من اللحمة في السنة، بدل ما تقول البيت اشترى كام كيلو.",
        "Like working out each person's share of the household's meat in a year instead of the total kilos bought."],
  where: ["مؤشر إنتاج اللحوم الكلي بالطن ومؤشر السكان بالآلاف من فاوستات، لنفس السنة.",
          "The total meat production indicator in tonnes and the population indicator in thousands from FAOSTAT, same year."],
  why: ["اللحوم أغلى جزء في السلة، فنصيب الفرد منها بيقول حاجة عن القدرة الشرائية والذوق الغذائي مع بعض.",
        "Meat is the most expensive part of the basket, so the per-person share says something about purchasing power and diet together."]
 },
 run: function () {
  function per(y) { var m = val("MEAT_P", "EGY", y), p = val("POP", "EGY", y); return m && p ? m / (p * 1000) * 1000 : null; }
  var a = 2000, b = Math.min(latest("MEAT_P", "EGY").y, latest("POP", "EGY").y);
  var pa = per(a), pb = per(b);
  if (pa === null || pb === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("نصيب الفرد " + a, "Per person " + a), fmt(pa, 1), t("كجم/سنة", "kg/year"), ""],
    [t("نصيب الفرد " + b, "Per person " + b), fmt(pb, 1), t("كجم/سنة", "kg/year"), sgn(pb - pa, 1)],
    [t("نسبة التغير", "Change"), pct((pb - pa) / pa * 100, 1), "", ""]
   ]),
   f: "meat per person (kg/year) = meat production (t) / (population (thousand) × 1000) × 1000",
   as: t("الرقم إجمالي اللحوم الحمراء والدواجن معاً، مش تفصيل لنوع. ونصيب الفرد مش استهلاك: فيه تصدير وهدر وتغير مخزون.",
         "The figure is red meat and poultry together, not split by type. It is also not consumption: exports, waste and stock changes sit between the two."),
   cn: t("نصيب الفرد من اللحوم " + fmt(pa, 1) + " كجم في " + a + " و" + fmt(pb, 1) + " كجم في " + b + "، أي " + pct((pb - pa) / pa * 100, 1) + ".",
         "Meat per person was " + fmt(pa, 1) + " kg in " + a + " and " + fmt(pb, 1) + " kg in " + b + ", a change of " + pct((pb - pa) / pa * 100, 1) + ".")
  };
 }
});

ana({
 sec: "prod",
 t: ["مؤشر إنتاج الغذاء مقابل مؤشر نصيب الفرد", "The food production index against the per-person index"],
 s: ["الفرق بين المؤشرين هو أثر النمو السكاني", "The gap between the two indices is the effect of population growth"],
 inds: ["FOOD_IDX", "FOOD_IDX_PC"],
 ex: {
  what: ["بيقارن مؤشر إنتاج الغذاء (2014–2016 = 100) بمؤشر الإنتاج للفرد، ويطلّع الفرق بينهم كنسبة.",
         "It compares the food production index (2014–2016 = 100) with the per-person production index and reports the gap as a percentage."],
  ana: ["زي كيكة كبرت 20% لكن عدد الناس على السفرة كبر 15%: كل واحد خد حتة أكبر بشوية بس، مش 20%.",
        "Like a cake that grew 20% while the number at the table grew 15%: each person got a slightly bigger slice, not 20% bigger."],
  where: ["مؤشرا الإنتاج في فاوستات: الغذاء الإجمالي، والغذاء للفرد، كلاهما 2014–2016 = 100، لنفس السنة.",
          "Two FAOSTAT production indices: total food and food per person, both 2014–2016 = 100, for the same year."],
  why: ["الفرق بين المؤشرين هو بالظبط أثر النمو السكاني على الغذاء، وده أهم رقم في بلد سكانه بيكبر بسرعة.",
        "The gap between the two indices is exactly the effect of population growth on food, the key number where population is growing fast."]
 },
 run: function () {
  var L1 = latest("FOOD_IDX", "EGY"), L2 = latest("FOOD_IDX_PC", "EGY");
  var y = Math.min(L1.y, L2.y);
  var a = val("FOOD_IDX", "EGY", y), b = val("FOOD_IDX_PC", "EGY", y);
  if (a === null || b === null) return { html: note(t("لا توجد سنة مشتركة.", "No common year.")) };
  return {
   html: figs([
    [t("مؤشر الإنتاج", "Production index"), fmt(a, 1), "2014–2016 = 100", String(y)],
    [t("مؤشر الإنتاج للفرد", "Per-person index"), fmt(b, 1), "2014–2016 = 100", String(y)],
    [t("الفرق", "Gap"), fmt(a - b, 1), t("نقطة مؤشر", "index points"), pct((a - b) / a * 100, 1) + " " + t("من الإنتاج", "of production")],
    [t("الزيادة في الإنتاج منذ 2014–2016", "Production gain since 2014–2016"), pct(a - 100, 1), "", ""],
    [t("الزيادة للفرد", "Gain per person"), pct(b - 100, 1), "", ""]
   ]),
   f: "population effect = index(total food) − index(food per person)",
   as: t("المؤشران منشوران من الفاو على نفس الأساس (2014–2016 = 100)، فالفرق بينهم أثر سكاني بحت. الفرق مش تقدير لعدد السكان، لكنه مقياس لنصيبهم من النمو.",
         "Both indices are published by FAO on the same base (2014–2016 = 100), so the gap between them is purely a population effect. The gap is not a population count but a measure of how growth was shared."),
   cn: t("في " + y + " مؤشر إنتاج الغذاء " + fmt(a, 1) + " ومؤشر نصيب الفرد " + fmt(b, 1) + "، فالنمو السكاني ابتلع " + fmt(a - b, 1) + " نقطة من أصل " + fmt(a - 100, 1) + " نقطة زيادة.",
         "In " + y + " the food production index is " + fmt(a, 1) + " and the per-person index " + fmt(b, 1) + ", so population growth absorbed " + fmt(a - b, 1) + " of the " + fmt(a - 100, 1) + " points gained.")
  };
 }
});

ana({
 sec: "prod",
 t: ["نصيب مصر من حبوب الدول العشر", "Egypt's share of the ten countries' cereals"],
 s: ["إنتاج مصر مقسوماً على مجموع إنتاج الدول العشر في آخر سنة", "Egypt's output over the ten countries' combined output in the latest year"],
 inds: ["CEREAL_P"],
 ex: {
  what: ["بيجمع إنتاج الحبوب في الدول العشر اللي في البرنامج، ويحسب نصيب مصر منه في آخر سنة.",
         "It adds up cereal production across the ten countries in this app and computes Egypt's share in the latest year."],
  ana: ["زي ما تحسب نصيب بلد واحد من محصول المنطقة كلها، عشان تعرف وزنه الحقيقي مش رقمه لوحده.",
        "Like computing one country's share of a region's harvest, to see its real weight rather than its number alone."],
  where: ["مؤشر إنتاج الحبوب الأساسية في فاوستات، لكل دولة من العشر، آخر سنة متاحة لكل دولة. المجموع حساب البرنامج ومش رقم منشور.",
          "FAOSTAT cereals production for each of the ten countries at its latest available year. The sum is this app's arithmetic, not a published figure."],
  why: ["بيحط مصر في حجمها الإقليمي: رقم كبير في بلد واحد ممكن يبقى صغير وسط مجموعة، والعكس.",
        "It places Egypt in regional scale: a big national number can be small within a group, and the reverse."]
 },
 run: function () {
  var rows = rankAt("CEREAL_P", 9999, "desc");
  var tot = sum(rows.map(function (r) { return r.v; }));
  var e = null; rows.forEach(function (r) { if (r.cty === "EGY") e = r; });
  if (!e) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("إنتاج مصر", "Egypt's output"), fmt(e.v, 0), t("طن", "tonnes"), String(e.y)],
    [t("مجموع الدول العشر", "Ten-country total"), fmt(tot, 0), t("طن", "tonnes"), t("محسوب", "computed")],
    [t("نصيب مصر", "Egypt's share"), pct(e.v / tot * 100, 1), "", ""],
    [t("الترتيب", "Rank"), e.rank + " / " + rows.length, "", ""]
   ]),
   f: "share = production(EGY) / Σ production(all ten countries) × 100",
   as: t("المجموع بيجمع دولاً مختلفة، وده مسموح لأنه جمع دول مش جمع بنود جوّه دولة. كل دولة بآخر سنة عندها، فالسنوات مش موحدة، والمجموع تقريبي لهذا السبب.",
         "The total adds different countries, which is legitimate because it adds countries rather than items within a country. Each country is at its latest year, so the years differ and the total is approximate for that reason."),
   cn: t("مصر أنتجت " + pct(e.v / tot * 100, 1) + " من حبوب الدول العشر في " + e.y + "، وهي المرتبة " + e.rank + " بينهم.",
         "Egypt produced " + pct(e.v / tot * 100, 1) + " of the ten countries' cereals in " + e.y + ", ranking " + e.rank + " among them.")
  };
 }
});

ana({
 sec: "prod",
 t: ["القمح لكل فرد: كام كيلو في السنة؟", "Wheat per person: how many kilos a year?"],
 s: ["المحصول مقسوماً على السكان، 1961 مقابل آخر سنة", "Harvest divided by population, 1961 against the latest year"],
 inds: ["WHEAT_P", "POP"],
 ex: {
  what: ["بيقسم محصول القمح بالكيلوجرام على عدد السكان، ويقارن أول سنة بآخر سنة.",
         "It divides the wheat harvest in kilograms by population and compares the first year with the latest."],
  ana: ["زي ما تحسب كام كيلو قمح لكل فرد في البيت في السنة، وتشوف الرقم ده كبر ولا صغر مع زيادة الأفراد.",
        "Like working out kilos of wheat per household member per year and seeing whether that number grew or shrank as the household grew."],
  where: ["إنتاج القمح بالطن والسكان بالآلاف، من فاوستات، لنفس السنتين.",
          "Wheat production in tonnes and population in thousands, from FAOSTAT, for the same two years."],
  why: ["المحصول ممكن يتضاعف والسكان يتضاعفوا أسرع، فنصيب الفرد يقل. الرقم ده أقرب لمعنى الاكتفاء من رقم الإنتاج الكلي.",
        "The harvest can double while population doubles faster, so the per-person share falls. That number is closer to self-sufficiency than total output is."]
 },
 run: function () {
  function per(y) { var w = val("WHEAT_P", "EGY", y), p = val("POP", "EGY", y); return w && p ? w / (p * 1000) * 1000 : null; }
  var a = 1961, b = Math.min(latest("WHEAT_P", "EGY").y, latest("POP", "EGY").y);
  var pa = per(a), pb = per(b);
  if (pa === null || pb === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("نصيب الفرد " + a, "Per person " + a), fmt(pa, 0), t("كجم/سنة", "kg/year"), ""],
    [t("نصيب الفرد " + b, "Per person " + b), fmt(pb, 0), t("كجم/سنة", "kg/year"), sgn(pb - pa, 0)],
    [t("تغير المحصول", "Harvest change"), pct((val("WHEAT_P", "EGY", b) / val("WHEAT_P", "EGY", a) - 1) * 100, 0), "", ""],
    [t("تغير السكان", "Population change"), pct((val("POP", "EGY", b) / val("POP", "EGY", a) - 1) * 100, 0), "", ""]
   ]),
   f: "wheat per person (kg/year) = wheat production (t) / population (thousand)",
   as: t("القسمة بتفترض إن كل القمح بيتوزع على السكان، وده مش صحيح: جزء بيروح للعلف والبذار والهدر. الرقم مؤشر نسبي للمقارنة عبر الزمن، مش نصيب فعلي.",
         "The division assumes all wheat is shared among people, which is not true: some goes to feed, seed and waste. The figure is a relative indicator for comparison over time, not an actual ration."),
   cn: t("نصيب الفرد من محصول القمح " + fmt(pa, 0) + " كجم في " + a + " و" + fmt(pb, 0) + " كجم في " + b + "، بينما زاد المحصول " + pct((val("WHEAT_P", "EGY", b) / val("WHEAT_P", "EGY", a) - 1) * 100, 0) + " والسكان " + pct((val("POP", "EGY", b) / val("POP", "EGY", a) - 1) * 100, 0) + ".",
         "Wheat per person was " + fmt(pa, 0) + " kg in " + a + " and " + fmt(pb, 0) + " kg in " + b + ", while the harvest grew " + pct((val("WHEAT_P", "EGY", b) / val("WHEAT_P", "EGY", a) - 1) * 100, 0) + " and population " + pct((val("POP", "EGY", b) / val("POP", "EGY", a) - 1) * 100, 0) + ".")
  };
 }
});

ana({
 sec: "prod",
 t: ["تقلب إنتاجية القمح: كام سنة بتفرق؟", "How much does wheat yield swing year to year?"],
 s: ["معامل الاختلاف للتغير السنوي في آخر عشرين سنة", "The coefficient of variation of yearly changes over the last twenty years"],
 inds: ["WHEAT_Y"],
 ex: {
  what: ["بيحسب متوسط التغير السنوي في إنتاجية القمح، وانحرافه المعياري، ونسبته للمتوسط — رقم واحد بيقول قد إيه الإنتاجية بتتقلب.",
         "It computes the average yearly change in wheat yield, its standard deviation, and the ratio between them: one number for how much yield swings."],
  ana: ["زي ما تقيس ثبات ساعة: مش المهم إنها بتقدم، المهم إنها بتقدم بنفس المعدل ولا بتقفز. معامل الاختلاف بيقيس القفز.",
        "Like checking a clock's steadiness: not whether it advances, but whether it advances evenly or jumps. The coefficient measures the jumping."],
  where: ["مؤشر إنتاجية القمح في فاوستات، لمصر، آخر 20 سنة منشورة، والتغيرات سنة عن سنة فقط.",
          "FAOSTAT wheat yield for Egypt over the last twenty published years, using year-on-year changes only."],
  why: ["التقلب العالي معناه إن المزارع بياخد مخاطرة أكبر كل موسم، وإن التخطيط على متوسط سنة مش كافي.",
        "High variability means the farmer carries more risk each season, and planning on an average year is not enough."]
 },
 run: function () {
  var L = latest("WHEAT_Y", "EGY");
  var cv = cvYoY("WHEAT_Y", "EGY", L.y - 20, L.y);
  if (!cv) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("عدد التغيرات", "Number of changes"), String(cv.n), "", t("سنة عن سنة", "year on year")],
    [t("متوسط التغير", "Mean change"), sgn(cv.mean, 2), "%", ""],
    [t("الانحراف المعياري", "Standard deviation"), fmt(cv.sd, 2), "%", ""],
    [t("معامل الاختلاف", "Coefficient of variation"), fmt(Math.abs(cv.cv), 2), "", t("أقل = أثبت", "lower = steadier")]
   ]),
   f: "mean = Σ Δᵢ / n\nsd = √( Σ (Δᵢ − mean)² / n )\nCV = sd / |mean|",
   as: t("التغيرات محسوبة على السنوات المتتالية فقط داخل آخر 20 سنة؛ أي فراغ في السلسلة بيقطع الحساب. معامل الاختلاف حساس لما يكون المتوسط قريب من الصفر، وده مش الحال هنا.",
         "Changes are computed only on consecutive years within the last twenty; any gap breaks the calculation. The coefficient is unstable when the mean is near zero, which is not the case here."),
   cn: t("متوسط التغير السنوي في إنتاجية القمح " + sgn(cv.mean, 2) + "% بانحراف معياري " + fmt(cv.sd, 2) + " نقطة، أي معامل اختلاف " + fmt(Math.abs(cv.cv), 2) + " على " + cv.n + " تغير.",
         "The average yearly change in wheat yield is " + sgn(cv.mean, 2) + "% with a standard deviation of " + fmt(cv.sd, 2) + " points, a coefficient of variation of " + fmt(Math.abs(cv.cv), 2) + " over " + cv.n + " changes.")
  };
 }
});

ana({
 sec: "prod",
 t: ["الذرة في مصر: محصول علف مش عيش", "Maize in Egypt: a feed crop, not bread"],
 s: ["إنتاج الذرة مقابل القمح في آخر سنة، ونمو كل منهما من 2000", "Maize against wheat in the latest year, and each one's growth since 2000"],
 inds: ["MAIZE_P", "WHEAT_P"],
 ex: {
  what: ["بيقارن حجم محصول الذرة بحجم محصول القمح، ويقارن نمو الاتنين من 2000 لآخر سنة.",
         "It compares the size of the maize harvest with the wheat harvest, and compares both crops' growth since 2000."],
  ana: ["زي ما تقارن محصولين في نفس الأرض: واحد للأكل المباشر وواحد للعلف. النسبة بينهم بتقول حاجة عن نوع الطلب.",
        "Like comparing two crops on the same land: one for direct food, one for feed. The ratio says something about the kind of demand."],
  where: ["مؤشرا إنتاج الذرة والقمح في فاوستات، بالطن، لمصر.",
          "FAOSTAT maize and wheat production indicators, tonnes, Egypt."],
  why: ["الذرة بترتبط باللحوم واللبن، والقمح بالعيش. لما الذرة تنمو أسرع، الطلب على البروتين الحيواني بيتحرك أسرع من الطلب على الخبز.",
        "Maize tracks meat and milk, wheat tracks bread. When maize grows faster, demand for animal protein is moving faster than demand for bread."]
 },
 run: function () {
  var L = latest("MAIZE_P", "EGY"), y = L.y;
  var m = val("MAIZE_P", "EGY", y), w = val("WHEAT_P", "EGY", y);
  var gm = chg("MAIZE_P", "EGY", 2000, 9999), gw = chg("WHEAT_P", "EGY", 2000, 9999);
  if (!m || !w) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("الذرة " + y, "Maize " + y), fmt(m, 0), t("طن", "tonnes"), ""],
    [t("القمح " + y, "Wheat " + y), fmt(w, 0), t("طن", "tonnes"), ""],
    [t("الذرة كنسبة من القمح", "Maize as a share of wheat"), pct(m / w * 100, 1), "", ""],
    [t("نمو الذرة من 2000", "Maize growth since 2000"), pct(gm.pct, 1), "", ""],
    [t("نمو القمح من 2000", "Wheat growth since 2000"), pct(gw.pct, 1), "", ""]
   ]),
   f: "ratio = maize production / wheat production × 100\ngrowth % = (value(t₁) − value(2000)) / value(2000) × 100",
   as: t("مقارنة الأطنان بين محصولين مختلفين مش مقارنة قيمة ولا سعرات: كيلو ذرة وكيلو قمح مختلفين في الاستخدام والقيمة.",
         "Comparing tonnes of two different crops is not comparing value or calories: a kilo of maize and a kilo of wheat differ in use and in price."),
   cn: t("في " + y + " إنتاج الذرة " + pct(m / w * 100, 1) + " من إنتاج القمح؛ ومن 2000 نمت الذرة " + pct(gm.pct, 1) + " والقمح " + pct(gw.pct, 1) + ".",
         "In " + y + " maize output was " + pct(m / w * 100, 1) + " of wheat output; since 2000 maize grew " + pct(gm.pct, 1) + " and wheat " + pct(gw.pct, 1) + ".")
  };
 }
});
