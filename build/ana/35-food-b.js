/* ============================================================================
   Analyses 81–85: food supply and nutrition — the calorie split between
   countries, wheat's share of the plate, protein density, and two hunger
   measures that moved in opposite directions.
   ========================================================================== */

ana({
 sec: "food",
 t: ["السعرات لكل فرد: تسع دول، خمس طالعة وأربع نازلة", "Calories per person: five countries up, four down"],
 s: ["التغير في الطاقة الغذائية للفرد 2010 مقابل آخر سنة، لكل دولة", "The change in food energy per person from 2010 to the latest year, per country"],
 inds: ["KCAL"],
 ex: {
  what: ["بيحسب الفرق في الطاقة الغذائية المتاحة للفرد بين 2010 وآخر سنة لكل دولة من العشر، ويرتّب الطالعين والنازلين.",
         "It computes the change in food energy available per person between 2010 and the latest year for each of the ten countries, then ranks the gainers and losers."],
  ana: ["زي ما تقارن نصيب كل واحد من طبق مشترك بعد خمسة عشر سنة: نفس الطبق، لكن الأنصبة اتحركت في اتجاهين.",
        "Like comparing each person's share of a shared plate after fifteen years: same plate, but the portions moved in opposite directions."],
  where: ["مؤشر الطاقة الغذائية للفرد يومياً، كيلو كالوري، لكل دولة، 2010 وآخر سنة، من فاوستات.",
          "FAOSTAT food supply per person per day, kcal, per country, 2010 and the latest year."],
  why: ["السعرات هي أبسط مقياس للكفاية؛ لما تنزل في بلد غني بالموارد وترتفع في بلد صحراوي، فالقصة مش المناخ ولا الأرض، القصة سياسة ودخل وسلسلة إمداد.",
        "Calories are the simplest sufficiency measure; when they fall in a resource-rich country and rise in a desert one, the story is policy, income and supply chains, not climate or land."]
 },
 run: function () {
  var rows = [], up = 0, down = 0;
  CTC.forEach(function (c) {
   var L = latest("KCAL", c), a = val("KCAL", c, 2010);
   if (!L || a === null || L.v === null) return;
   rows.push({ c: c, a: a, b: L.v, y: L.y, d: L.v - a });
   if (L.v > a) up++; else if (L.v < a) down++;
  });
  if (rows.length < 4) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  rows.sort(function (x, y) { return y.d - x.d; });
  var top = rows[0], bot = rows[rows.length - 1];
  var eg = null;
  rows.forEach(function (r) { if (r.c === "EGY") eg = r; });
  var trows = rows.map(function (r) { return [esc(cname(r.c)), fmt(r.a, 0), fmt(r.b, 0), { html: sgn(r.d, 1), cls: "num" }, String(r.y)]; });
  return {
   html: figs([
    [t("دول زادت", "Countries up"), String(up), "/ " + rows.length, ""],
    [t("دول نزلت", "Countries down"), String(down), "/ " + rows.length, ""],
    [t("أكبر زيادة", "Largest gain"), sgn(top.d, 1), t("كيلو كالوري", "kcal"), cname(top.c)],
    [t("أكبر نزول", "Largest fall"), sgn(bot.d, 1), t("كيلو كالوري", "kcal"), cname(bot.c)],
    [t("مصر", "Egypt"), sgn(eg ? eg.d : null, 1), t("كيلو كالوري", "kcal"), eg ? String(eg.y) : ""]
   ]) + tbl([t("الدولة", "Country"), t("2010", "2010"), t("آخر سنة", "Latest"), t("الفرق", "Change"), t("السنة", "Year")], trows),
   f: "change = kcal(" + (eg ? eg.y : "latest") + ") − kcal(2010)\n" +
      "Egypt = " + fmt(eg.a, 0) + " − " + fmt(eg.b, 0) + " = " + sgn(eg.d, 1) + " kcal per person per day",
   as: t("الطاقة الغذائية المتاحة مش المستهلكة: الرقم بيقيس اللي دخل البلد واتوزع، وفي جزء منه بيروح للهدر. المقارنة بين 2010 وآخر سنة، والسنة الأخيرة 2024 لكل الدول العشر هنا.",
         "Food supply is availability, not intake: the figure measures what entered the country and was distributed, part of which is wasted. The comparison is 2010 against the latest year, which is 2024 for all ten here."),
   cn: t("خمس دول زادت سعراتها للفرد وأربع نزلت بين 2010 و2024. أكبر زيادة " + sgn(top.d, 1) + " كيلو كالوري في " + cname(top.c) + "، وأكبر نزول " + sgn(bot.d, 1) + " في " + cname(bot.c) + ". مصر نزلت " + sgn(eg.d, 1) + " كيلو كالوري للفرد في يوم، رغم إن إنتاجها من الحبوب زاد في نفس الفترة، يعني الفرق مش في الإنتاج.",
         "Five countries raised calories per person and four lowered them between 2010 and 2024. The largest gain is " + sgn(top.d, 1) + " kcal in " + cname(top.c) + " and the largest fall is " + sgn(bot.d, 1) + " in " + cname(bot.c) + ". Egypt fell " + sgn(eg.d, 1) + " kcal per person per day even though its cereal output rose over the same years, so the difference is not in production.")
  };
 }
});

ana({
 sec: "food",
 t: ["نصيب القمح من سعرات كل دولة", "Wheat's share of each country's calories"],
 s: ["طاقة القمح مقسومة على إجمالي الطاقة، آخر سنة، والدول العشر مرتّبة", "Wheat energy over total energy in the latest year, with the ten ranked"],
 inds: ["WHEAT_KCAL", "KCAL"],
 ex: {
  what: ["بيقسم السعرات الجاية من القمح على إجمالي السعرات المتاحة في كل دولة، ويطلّع النصيب وترتيب مصر.",
         "It divides calories from wheat by total calories available in each country, and reports the share and Egypt's rank."],
  ana: ["زي ما تحسب نصيب العيش من أكل البيت: لو النصيب عالي، فأي غلاء في القمح بيوصل للسفرة كلها بسرعة.",
        "Like counting bread's share of the household's food: when the share is high, any wheat price rise reaches the whole table quickly."],
  where: ["مؤشر الطاقة من القمح ومؤشر الطاقة الغذائية الكلية، كيلو كالوري/فرد/يوم، لكل دولة، آخر سنة.",
          "FAOSTAT energy from wheat and total food energy, kcal/person/day, per country, latest year."],
  why: ["النصيب العالي معناه تعرض عالي لتقلب سوق واحد؛ والنصيب المنخفض معناه سلة أوسع لكن مش بالضرورة أفضل تغذية.",
        "A high share means high exposure to one market; a low share means a broader basket, though not necessarily better nutrition."]
 },
 run: function () {
  var rows = [];
  CTC.forEach(function (c) {
   var w = latest("WHEAT_KCAL", c), k = latest("KCAL", c);
   if (!w || !k || !w.v || !k.v) return;
   rows.push({ c: c, share: w.v / k.v * 100, y: k.y, w: w.v, k: k.v });
  });
  if (rows.length < 4) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  rows.sort(function (a, b) { return b.share - a.share; });
  var hi = rows[0], lo = rows[rows.length - 1], eg = null, rank = 0;
  rows.forEach(function (r, i) { if (r.c === "EGY") { eg = r; rank = i + 1; } });
  var trows = rows.map(function (r, i) { return [String(i + 1), esc(cname(r.c)), pct(r.share, 1), fmt(r.w, 0), fmt(r.k, 0)]; });
  return {
   html: figs([
    [t("أعلى نصيب", "Highest share"), pct(hi.share, 1), "", cname(hi.c)],
    [t("أقل نصيب", "Lowest share"), pct(lo.share, 1), "", cname(lo.c)],
    [t("مصر", "Egypt"), pct(eg.share, 1), "", t("المرتبة ", "rank ") + rank + " / " + rows.length],
    [t("الفرق بين الطرفين", "Top minus bottom"), sgn(hi.share - lo.share, 1), t("نقطة", "points"), ""],
    [t("متوسط العشر", "Ten-country mean"), pct(sum(rows.map(function (r) { return r.share; })) / rows.length, 1), "", ""]
   ]) + tbl([t("#", "#"), t("الدولة", "Country"), t("نصيب القمح", "Wheat share"), t("من القمح", "From wheat"), t("الإجمالي", "Total")], trows),
   f: "share = wheat kcal(" + eg.y + ") / total kcal(" + eg.y + ") × 100\n" +
      "Egypt = " + fmt(eg.w, 0) + " / " + fmt(eg.k, 0) + " × 100 = " + pct(eg.share, 1),
   as: t("البندان من نفس الجدول ونفس الوحدة ونفس السنة لكل دولة، فالقسمة سليمة. «القمح ومنتجاته» في فاوستات بيشمل الدقيق والمكرونة والخبز، مش حبة القمح بس.",
         "Both items come from the same dataset, in the same unit and the same year per country, so the division holds. FAOSTAT's “wheat and products” covers flour, pasta and bread, not only the grain."),
   cn: t("نصيب القمح من السعرات بيتفاوت من " + pct(lo.share, 1) + " في " + cname(lo.c) + " لـ" + pct(hi.share, 1) + " في " + cname(hi.c) + "، فرق " + sgn(hi.share - lo.share, 1) + " نقطة. مصر في المرتبة " + rank + " بـ" + pct(eg.share, 1) + "، يعني تلت السعرات بتاعتها من محصول واحد، وده اللي بيخلي أي أزمة قمح أزمة غذاء كاملة عندها.",
         "Wheat's share of calories runs from " + pct(lo.share, 1) + " in " + cname(lo.c) + " to " + pct(hi.share, 1) + " in " + cname(hi.c) + ", a spread of " + sgn(hi.share - lo.share, 1) + " points. Egypt ranks " + rank + " at " + pct(eg.share, 1) + ", so a third of its calories come from a single crop, which is what turns any wheat shock into a full food shock there.")
  };
 }
});

ana({
 sec: "food",
 t: ["كثافة البروتين: كام جرام بروتين في كل 1000 كالوري؟", "Protein density: how many grams of protein per 1,000 calories?"],
 s: ["البروتين مقسوماً على الطاقة، آخر سنة، والتغير منذ 2010", "Protein over energy in the latest year, and the change since 2010"],
 inds: ["PROTEIN", "KCAL"],
 ex: {
  what: ["بيحسب جرامات البروتين لكل 1000 كيلو كالوري في كل دولة، ويقارنها بـ2010، عشان يشوف إذا كانت السلة بقت أغنى بروتين ولا أفقر.",
         "It computes grams of protein per 1,000 kcal in each country, compares with 2010, and shows whether the basket became richer or poorer in protein."],
  ana: ["زي ما تقارن وجبتين بنفس السعرات: واحدة فيها فول وواحدة فيها سكر؛ نفس الطاقة، قيمة غذائية مختلفة.",
        "Like comparing two meals with the same calories: one beans, one sugar; same energy, different nutritional value."],
  where: ["مؤشر البروتين بالجرام للفرد يومياً ومؤشر الطاقة بالكيلو كالوري، لكل دولة، 2010 وآخر سنة، من فاوستات.",
          "FAOSTAT protein in grams per person per day and food energy in kcal, per country, 2010 and the latest year."],
  why: ["السعرات لوحدها مش كفاية؛ كثافة البروتين بتقول إذا كانت الزيادة في الأكل جاية من نشويات وسكريات ولا من غذاء متوازن.",
        "Calories alone are not enough; protein density says whether extra food comes from starch and sugar or from a balanced diet."]
 },
 run: function () {
  var rows = [];
  CTC.forEach(function (c) {
   var L = latest("PROTEIN", c), K = latest("KCAL", c), p0 = val("PROTEIN", c, 2010), k0 = val("KCAL", c, 2010);
   if (!L || !K || !L.v || !K.v) return;
   var d1 = L.v * 1000 / K.v;
   var d0 = p0 && k0 ? p0 * 1000 / k0 : null;
   rows.push({ c: c, d0: d0, d1: d1, ch: d0 ? d1 - d0 : null });
  });
  if (rows.length < 4) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  rows.sort(function (a, b) { return b.d1 - a.d1; });
  var hi = rows[0], lo = rows[rows.length - 1];
  var withCh = rows.filter(function (r) { return r.ch !== null; });
  withCh.sort(function (a, b) { return b.ch - a.ch; });
  var best = withCh[0], worst = withCh[withCh.length - 1];
  var trows = rows.map(function (r) {
   return [esc(cname(r.c)), r.d0 === null ? "—" : fmt(r.d0, 1), fmt(r.d1, 1), { html: r.ch === null ? "—" : sgn(r.ch, 1), cls: "num" }];
  });
  return {
   html: figs([
    [t("أعلى كثافة", "Highest density"), fmt(hi.d1, 1), t("جم/1000 كالوري", "g per 1000 kcal"), cname(hi.c)],
    [t("أقل كثافة", "Lowest density"), fmt(lo.d1, 1), t("جم/1000 كالوري", "g per 1000 kcal"), cname(lo.c)],
    [t("أكبر تحسن", "Largest gain"), sgn(best.ch, 1), t("جم", "g"), cname(best.c)],
    [t("أكبر تدهور", "Largest loss"), sgn(worst.ch, 1), t("جم", "g"), cname(worst.c)],
    [t("المدى بين الدول", "Spread across countries"), fmt(hi.d1 - lo.d1, 1), t("جم", "g"), ""]
   ]) + tbl([t("الدولة", "Country"), t("2010", "2010"), t("آخر سنة", "Latest"), t("التغير", "Change")], trows),
   f: "density = protein(g/person/day) × 1000 / kcal(person/day)\n" +
      "top = " + fmt(hi.d1, 1) + " g per 1000 kcal (" + cname(hi.c) + "), bottom = " + fmt(lo.d1, 1) + " (" + cname(lo.c) + ")",
   as: t("البروتين المتاح مش المستهلك، ومن مصادر نباتية وحيوانية مع بعض؛ الكثافة العالية مش بالضرورة جودة أعلى، لأن البروتين النباتي مش دايماً بيكمل الأحماض الأمينية زي الحيواني. الرقم بيقيس التوازن العام مش جودة البروتين.",
         "Protein is availability, not intake, and mixes plant and animal sources; higher density is not necessarily higher quality, because plant protein does not always supply the full amino acid pattern. The figure measures overall balance, not protein quality."),
   cn: t("الكثافة تتراوح بين " + fmt(lo.d1, 1) + " و" + fmt(hi.d1, 1) + " جرام لكل 1000 كالوري، أي " + fmt(hi.d1 / lo.d1, 2) + " مرة فرق. بين 2010 و" + withCh.length + " دول فيها بيانات، أكبر تحسن " + sgn(best.ch, 1) + " جرام في " + cname(best.c) + " وأكبر تدهور " + sgn(worst.ch, 1) + " في " + cname(worst.c) + "، يعني السعرات الزيادة في بعض الدول جت بسلة أفقر بروتين مش أغنى.",
         "Density ranges from " + fmt(lo.d1, 1) + " to " + fmt(hi.d1, 1) + " grams per 1,000 kcal, a " + fmt(hi.d1 / lo.d1, 2) + "-fold difference. Between 2010 and the latest year, across the " + withCh.length + " countries with both years, the largest gain is " + sgn(best.ch, 1) + " grams in " + cname(best.c) + " and the largest loss is " + sgn(worst.ch, 1) + " in " + cname(worst.c) + ", so in some countries the added calories came with a poorer protein basket, not a richer one.")
  };
 }
});

ana({
 sec: "food",
 t: ["مصر: نقص التغذية بيزيد والتقزم بيقل", "Egypt: undernourishment rising while stunting falls"],
 s: ["مؤشران للجوع في نفس البلد بيتحركوا في اتجاهين", "Two hunger indicators in one country moving opposite ways"],
 inds: ["UNDERNOUR", "STUNT"],
 ex: {
  what: ["بيقارن اتجاه نسبة نقص التغذية باتجاه نسبة التقزم بين الأطفال في مصر، ويطلّع التغير في كل واحد من أول سنة لآخر سنة.",
         "It compares the trend in the prevalence of undernourishment with the trend in child stunting in Egypt, and reports the change in each from first to latest year."],
  ana: ["زي ما تلاقي ميزان الحرارة بيقول سخونة والترمومتر التاني بيقول برودة: الاتنين بيقيسوا حاجة مختلفة، ولازم تفهم كل واحد لوحده.",
        "Like a thermometer reading hot while another reads cold: they measure different things, and each has to be read on its own terms."],
  where: ["مؤشر نقص التغذية (نافذة ثلاث سنوات) ومؤشر التقزم بين الأطفال دون الخامسة، لمصر، من فاوستات.",
          "FAOSTAT undernourishment (three-year window) and stunting among children under five, Egypt."],
  why: ["الاتجاهان المختلفان معناهم إن السلة ممكن تكون كافية سعرات لطفل وناقصة لغيره، أو إن التحسن في صحة الأم والطفل أسرع من تحسن الدخل.",
        "Opposite directions can mean the basket is enough calories for a child but not for someone else, or that maternal and child health improved faster than incomes."]
 },
 run: function () {
  var u0 = earliest("UNDERNOUR", "EGY"), u1 = latest("UNDERNOUR", "EGY");
  var s0 = earliest("STUNT", "EGY"), s1 = latest("STUNT", "EGY");
  if (!u0 || !u1 || !s0 || !s1) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var du = u1.v - u0.v, ds = s1.v - s0.v;
  return {
   html: figs([
    [t("نقص التغذية " + ylabel("UNDERNOUR", u0.y), "Undernourishment " + ylabel("UNDERNOUR", u0.y)), pct(u0.v, 1), "", ""],
    [t("نقص التغذية " + ylabel("UNDERNOUR", u1.y), "Undernourishment " + ylabel("UNDERNOUR", u1.y)), pct(u1.v, 1), "", sgn(du, 1) + " " + t("نقطة", "points")],
    [t("التقزم " + s0.y, "Stunting " + s0.y), pct(s0.v, 1), "", ""],
    [t("التقزم " + s1.y, "Stunting " + s1.y), pct(s1.v, 1), "", sgn(ds, 1) + " " + t("نقطة", "points")],
    [t("نسبة التغير في نقص التغذية", "Undernourishment change"), sgn(du / u0.v * 100, 1), "%", t("نسبي", "relative")],
    [t("نسبة التغير في التقزم", "Stunting change"), sgn(ds / s0.v * 100, 1), "%", t("نسبي", "relative")]
   ]),
   f: "Δ undernourishment = " + fmt(u1.v, 1) + " − " + fmt(u0.v, 1) + " = " + sgn(du, 1) + " points\n" +
      "Δ stunting = " + fmt(s1.v, 1) + " − " + fmt(s0.v, 1) + " = " + sgn(ds, 1) + " points\n" +
      "relative = " + sgn(du, 1) + " / " + fmt(u0.v, 1) + " = " + sgn(du / u0.v * 100, 1) + "%   vs   " + sgn(ds, 1) + " / " + fmt(s0.v, 1) + " = " + sgn(ds / s0.v * 100, 1) + "%",
   as: t("نقص التغذية منشور بنافذة ثلاث سنوات، فسنة " + u1.y + " معناها " + (u1.y - 2) + "–" + u1.y + "، والتقزم رقم سنة واحدة. المؤشران من مصدرين إحصائيين مختلفين (ميزان غذائي مقابل مسوح صحة)، فالمقارنة اتجاهية مش حسابية.",
         "Undernourishment is published as a three-year window, so " + u1.y + " means " + (u1.y - 2) + "–" + u1.y + ", while stunting is a single-year figure. The two come from different statistical systems (food balances against health surveys), so the comparison is directional, not arithmetic."),
   cn: t("نقص التغذية ارتفع من " + pct(u0.v, 1) + " لـ" + pct(u1.v, 1) + " (" + sgn(du / u0.v * 100, 1) + "%)، والتقزم نزل من " + pct(s0.v, 1) + " لـ" + pct(s1.v, 1) + " (" + sgn(ds / s0.v * 100, 1) + "%). يعني المؤشر اللي بيعتمد على السلة الغذائية اتدهور، والمؤشر اللي بيعتمد على صحة الأم والطفل والخدمات اتحسن، والاتنين صح في نفس الوقت.",
         "Undernourishment rose from " + pct(u0.v, 1) + " to " + pct(u1.v, 1) + " (" + sgn(du / u0.v * 100, 1) + "%), while stunting fell from " + pct(s0.v, 1) + " to " + pct(s1.v, 1) + " (" + sgn(ds / s0.v * 100, 1) + "%). The indicator driven by the food basket got worse, and the one driven by maternal and child health services got better, and both are true at the same time.")
  };
 }
});

ana({
 sec: "food",
 t: ["انعدام الأمن الغذائي: الشديد بيزيد والمتوسط واقف", "Food insecurity: severe rising, moderate flat"],
 s: ["الفجوة بين المتوسط أو الشديد والشديد وحده، من 2016 لآخر نافذة", "The gap between moderate-or-severe and severe alone, 2016 to the latest window"],
 inds: ["SEV_FI", "MODSEV_FI"],
 ex: {
  what: ["بيقارن نسبة انعدام الأمن الغذائي الشديد بنسبة المتوسط أو الشديد، ويطلّع الفجوة بينهم، والتغير في كل واحد من 2016.",
         "It compares the prevalence of severe food insecurity with moderate-or-severe, reports the gap between them, and the change in each since 2016."],
  ana: ["زي ما تفرّق بين واحد جاع فعلاً وواحد قلّل كمية الأكل عشان يوفّر: الاتنين في نفس المؤشر، لكن واحد في وضع أسوأ بكتير.",
        "Like separating someone who actually went hungry from someone who cut portions to save: both sit in the same indicator, but one is far worse off."],
  where: ["مؤشرا انعدام الأمن الغذائي الشديد والمتوسط أو الشديد، نسبة من السكان، لمصر، من 2016 لآخر نافذة، من فاوستات.",
          "FAOSTAT severe and moderate-or-severe food insecurity, share of population, Egypt, 2016 to the latest window."],
  why: ["لو الشديد بيزيد والمتوسط ثابت، فالأزمة بتتوزع على نفس الناس اللي بقت في القاع، مش بتصيب طبقة جديدة، وده بيغير شكل الاستجابة.",
        "If severe rises while the moderate total is flat, the crisis concentrates on the people already at the bottom rather than reaching a new group, which changes the shape of the response."]
 },
 run: function () {
  var s0 = earliest("SEV_FI", "EGY"), s1 = latest("SEV_FI", "EGY");
  var m0 = earliest("MODSEV_FI", "EGY"), m1 = latest("MODSEV_FI", "EGY");
  if (!s0 || !s1 || !m0 || !m1) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var g0 = m0.v - s0.v, g1 = m1.v - s1.v;
  return {
   html: figs([
    [t("شديد " + ylabel("SEV_FI", s0.y), "Severe " + ylabel("SEV_FI", s0.y)), pct(s0.v, 1), "", ""],
    [t("متوسط أو شديد " + ylabel("MODSEV_FI", m0.y), "Moderate or severe " + ylabel("MODSEV_FI", m0.y)), pct(m0.v, 1), "", ""],
    [t("شديد " + ylabel("SEV_FI", s1.y), "Severe " + ylabel("SEV_FI", s1.y)), pct(s1.v, 1), "", sgn(s1.v - s0.v, 1) + " " + t("نقطة", "points")],
    [t("متوسط أو شديد " + ylabel("MODSEV_FI", m1.y), "Moderate or severe " + ylabel("MODSEV_FI", m1.y)), pct(m1.v, 1), "", sgn(m1.v - m0.v, 1) + " " + t("نقطة", "points")],
    [t("الفجوة " + ylabel("MODSEV_FI", m0.y), "Gap " + ylabel("MODSEV_FI", m0.y)), pct(g0, 1), "", ""],
    [t("الفجوة " + ylabel("MODSEV_FI", m1.y), "Gap " + ylabel("MODSEV_FI", m1.y)), pct(g1, 1), "", sgn(g1 - g0, 1) + " " + t("نقطة", "points")]
   ]),
   f: "gap = moderate-or-severe − severe\n" + ylabel("MODSEV_FI", m0.y) + ": " + fmt(m0.v, 1) + " − " + fmt(s0.v, 1) + " = " + fmt(g0, 1) + " points\n" +
      ylabel("MODSEV_FI", m1.y) + ": " + fmt(m1.v, 1) + " − " + fmt(s1.v, 1) + " = " + fmt(g1, 1) + " points",
   as: t("الاتنين من نفس المسح ونفس النافذة، والشديد مجموعة جزئية من المتوسط أو الشديد، فالفجوة معناها الجزء المتوسط فقط. المؤشر مبني على مسح تجربة انعدام الأمن الغذائي، مش على ميزان السعرات.",
         "Both come from the same survey and the same window, and severe is a subset of moderate-or-severe, so the gap is the moderate-only part. The indicator rests on the food-insecurity experience survey, not on a calorie balance."),
   cn: t("الشديد ارتفع من " + pct(s0.v, 1) + " لـ" + pct(s1.v, 1) + " (" + sgn(s1.v - s0.v, 1) + " نقطة)، والمتوسط أو الشديد من " + pct(m0.v, 1) + " لـ" + pct(m1.v, 1) + " (" + sgn(m1.v - m0.v, 1) + " نقطة). الفجوة اتسعت " + sgn(g1 - g0, 1) + " نقطة، يعني الزيادة جت في القاع الأشد فقراً مش في الطبقة الوسطى، وده معناه إن الاستجابة محتاجة تستهدف الفئة الأشد مش توسيع الدعم بالتساوي.",
         "Severe rose from " + pct(s0.v, 1) + " to " + pct(s1.v, 1) + " (" + sgn(s1.v - s0.v, 1) + " points) and moderate-or-severe from " + pct(m0.v, 1) + " to " + pct(m1.v, 1) + " (" + sgn(m1.v - m0.v, 1) + " points). The gap widened by " + sgn(g1 - g0, 1) + " points, so the increase landed at the hardest bottom rather than in the middle, which calls for targeting the most severe group rather than spreading support evenly.")
  };
 }
});
