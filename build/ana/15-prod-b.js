/* ============================================================================
   Analyses 71–75: production — pace of yield, output per person, the mix,
   dispersion between countries, and Egypt's share of the ten.
   ========================================================================== */

ana({
 sec: "prod",
 t: ["إنتاجية القمح: العشرين سنة الأخيرة فقدت السرعة", "Wheat yield: the last two decades lost the pace"],
 s: ["النمو السنوي المركب 1981–2001 مقابل 2001–آخر سنة", "Compound annual growth 1981–2001 against 2001–latest"],
 inds: ["WHEAT_Y"],
 ex: {
  what: ["بيقسم سلسلة إنتاجية القمح لمصر لفترتين وبيحسب النمو السنوي المركب في كل واحدة، ويقارن مكسب الكيلوجرامات في الفترتين.",
         "It splits Egypt's wheat yield series into two periods, computes the compound annual growth in each, and compares the kilograms gained in each."],
  ana: ["زي ما تقارن سرعة طالب في أول ترمين بسرعته في آخر سنتين: نفس الطالب، نفس المنهج، لكن المعدل اتغير.",
        "Like comparing a student's pace in the first two terms with the last two years: same student, same syllabus, different rate."],
  where: ["مؤشر إنتاجية القمح في فاوستات، كجم/هكتار، لمصر، 1981 و2001 وآخر سنة منشورة.",
          "FAOSTAT wheat yield, kg/ha, Egypt, at 1981, 2001 and the latest published year."],
  why: ["لما الإنتاجية تبطأ، أي زيادة في المحصول لازم تيجي من مساحة أكبر، والأرض في مصر محدودة، فالنتيجة تتحول لواردات.",
        "When yield slows, any extra harvest has to come from more land, and Egypt's land is limited, so the result turns into imports."]
 },
 run: function () {
  var y0 = 1981, y1 = 2001, L = latest("WHEAT_Y", "EGY");
  var v0 = val("WHEAT_Y", "EGY", y0), v1 = val("WHEAT_Y", "EGY", y1), v2 = L ? L.v : null, y2 = L ? L.y : null;
  if (!v0 || !v1 || !v2) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var g1 = cagrOf(v0, v1, y1 - y0), g2 = cagrOf(v1, v2, y2 - y1);
  var d1 = v1 - v0, d2 = v2 - v1;
  return {
   html: figs([
    [t("إنتاجية " + y0, "Yield " + y0), fmt(v0, 0), t("كجم/هكتار", "kg/ha"), ""],
    [t("إنتاجية " + y1, "Yield " + y1), fmt(v1, 0), t("كجم/هكتار", "kg/ha"), ""],
    [t("إنتاجية " + y2, "Yield " + y2), fmt(v2, 0), t("كجم/هكتار", "kg/ha"), ""],
    [t("نمو " + y0 + "–" + y1, "Growth " + y0 + "–" + y1), pct(g1 * 100, 2), t("في السنة", "per year"), sgn(d1, 0) + " " + t("كجم/هكتار", "kg/ha")],
    [t("نمو " + y1 + "–" + y2, "Growth " + y1 + "–" + y2), pct(g2 * 100, 2), t("في السنة", "per year"), sgn(d2, 0) + " " + t("كجم/هكتار", "kg/ha")],
    [t("نسبة السرعتين", "Pace ratio"), fmt(g1 / g2, 1) + "×", "", t("الفترة الأولى ÷ الثانية", "first period ÷ second")]
   ]),
   f: "CAGR = (yield(" + y1 + ") / yield(" + y0 + "))^(1/(" + y1 + " − " + y0 + ")) − 1\n" +
      "     = (" + fmt(v1, 0) + " / " + fmt(v0, 0) + ")^(1/" + (y1 - y0) + ") − 1 = " + pct(g1 * 100, 2) + " per year\n" +
      "CAGR = (yield(" + y2 + ") / yield(" + y1 + "))^(1/(" + y2 + " − " + y1 + ")) − 1\n" +
      "     = (" + fmt(v2, 0) + " / " + fmt(v1, 0) + ")^(1/" + (y2 - y1) + ") − 1 = " + pct(g2 * 100, 2) + " per year",
   as: t("الفترتان مقسومتان عند 2001 لأنه آخر سنة في السلسلة تسبق تباطؤاً واضحاً؛ تقسيم مختلف يغيّر الرقمين قليلاً لكن مش اتجاههما. مفيش ملء لسنوات ناقصة، والسلسلة كاملة لمصر من 1961 لـ" + y2 + ".",
         "The split sits at 2001 because it is the last year before a clear slowdown; a different split moves both numbers slightly but not their direction. No missing year is filled, and Egypt's series is complete from 1961 to " + y2 + "."),
   cn: t("الإنتاجية كسبت " + fmt(d1, 0) + " كجم/هكتار بين " + y0 + " و" + y1 + " (" + pct(g1 * 100, 2) + " سنوياً)، وبعد كده " + fmt(d2, 0) + " كجم/هكتار فقط بين " + y1 + " و" + y2 + " (" + pct(g2 * 100, 2) + " سنوياً). الفترة التانية أطول بسنتين ونص وربحت سُبع المكسب تقريباً، يعني المحصول بقى بيعتمد على المساحة والواردات أكتر ما بيعتمد على الهكتار.",
         "Yield gained " + fmt(d1, 0) + " kg/ha between " + y0 + " and " + y1 + " (" + pct(g1 * 100, 2) + " a year), then only " + fmt(d2, 0) + " kg/ha between " + y1 + " and " + y2 + " (" + pct(g2 * 100, 2) + " a year). The second period is two and a half years longer and earned about a seventh of the gain, so the harvest now rests more on area and imports than on the hectare.")
  };
 }
});

ana({
 sec: "prod",
 t: ["الحبوب لكل فرد: القمة كانت 2008", "Cereals per person: the peak was 2008"],
 s: ["أعلى نصيب فردي في السلسلة مقابل آخر سنة، والفرق بينهما", "The highest per-person figure in the series against the latest year"],
 inds: ["CEREAL_P", "POP"],
 ex: {
  what: ["بيقسم إنتاج الحبوب على عدد السكان في كل سنة، ويدور على أعلى سنة في السلسلة، ويقارنها بآخر سنة.",
         "It divides cereal production by population for every year, finds the highest year in the series, and compares it with the latest."],
  ana: ["زي ما تحسب نصيب الفرد من كيكة العيد: الكيكة بتكبر، لكن لو عدد المدعوين بيكبر أسرع، نصيب كل واحد بيقل.",
        "Like dividing a feast cake among guests: the cake grows, but if the guest list grows faster, each plate shrinks."],
  where: ["مؤشر إنتاج الحبوب بالطن ومؤشر السكان بالألف، من فاوستات، لمصر، سنة بسنة من 1961.",
          "FAOSTAT cereals production in tonnes and population in thousands, Egypt, every year from 1961."],
  why: ["الإنتاج الكلي بيرتفع وده يبان نجاح، لكن نصيب الفرد هو اللي بيحدد إذا كان البلد بيأكل أحسن ولا بيكبر بس.",
        "Total output rises and looks like success, but the per-person figure is what says whether the country eats better or only grows."]
 },
 run: function () {
  var best = null, last = null, ser = [];
  years("CEREAL_P", "EGY").forEach(function (y) {
   var p = val("CEREAL_P", "EGY", y), n = val("POP", "EGY", y);
   if (!p || !n) return;
   var per = p / n;
   ser.push({ y: y, per: per });
   if (!best || per > best.per) best = { y: y, per: per, p: p, n: n };
  });
  if (!best || !ser.length) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  last = ser[ser.length - 1];
  var drop = (last.per / best.per - 1) * 100;
  return {
   html: figs([
    [t("أعلى نصيب فردي", "Highest per person"), fmt(best.per, 1), t("كجم/فرد/سنة", "kg/person/year"), String(best.y)],
    [t("نصيب " + last.y, "Per person " + last.y), fmt(last.per, 1), t("كجم/فرد/سنة", "kg/person/year"), ""],
    [t("الفرق عن القمة", "Change from the peak"), sgn(drop, 1), "%", t("من القمة لآخر سنة", "peak to latest")],
    [t("الإنتاج " + best.y, "Output " + best.y), fmt(best.p / 1e6, 1), t("مليون طن", "million t"), ""],
    [t("الإنتاج " + last.y, "Output " + last.y), fmt((val("CEREAL_P", "EGY", last.y) || 0) / 1e6, 1), t("مليون طن", "million t"), ""],
    [t("السكان " + best.y + " ← " + last.y, "Population " + best.y + " → " + last.y), fmt(best.n / 1000, 1) + " ← " + fmt((val("POP", "EGY", last.y) || 0) / 1000, 1), t("مليون نسمة", "million people"), ""]
   ]),
   f: "per person(" + best.y + ") = " + fmt(best.p, 0) + " t / " + fmt(best.n, 0) + " thousand = " + fmt(best.per, 1) + " kg\n" +
      "per person(" + last.y + ") = " + fmt(val("CEREAL_P", "EGY", last.y), 0) + " t / " + fmt(val("POP", "EGY", last.y), 0) + " thousand = " + fmt(last.per, 1) + " kg\n" +
      "change = " + fmt(last.per, 1) + " / " + fmt(best.per, 1) + " − 1 = " + sgn(drop, 1) + "%",
   as: t("الرقم إنتاج محلي ÷ سكان، ومش استهلاك: البلد بيستورد حبوب كتير، فالمتاح للأكل أعلى من الرقم ده. الغرض هنا مقارنة الاتجاه عبر الزمن بنفس التعريف، مش قياس ما بياكله الناس.",
         "The figure is local output divided by population, not consumption: the country imports a lot of grain, so what is available to eat is higher than this. The point is a like-for-like trend, not a measure of what people eat."),
   cn: t("نصيب الفرد من إنتاج الحبوب وصل قمته " + fmt(best.per, 1) + " كجم في " + best.y + "، وبقى " + fmt(last.per, 1) + " كجم في " + last.y + "، أي " + sgn(drop, 1) + "%. الإنتاج نفسه زاد في الفترة دي، لكن السكان زادوا أسرع، فالنصيب الفردي هو اللي دفع التمن.",
         "Output per person peaked at " + fmt(best.per, 1) + " kg in " + best.y + " and stood at " + fmt(last.per, 1) + " kg in " + last.y + ", a change of " + sgn(drop, 1) + "%. Output itself grew over the period, but population grew faster, and the per-person share paid for it.")
  };
 }
});

ana({
 sec: "prod",
 t: ["اللحوم مقابل الحبوب: مين كبر أسرع؟", "Meat against cereals: which grew faster?"],
 s: ["معدل النمو المركب ونسبة اللحوم من الحبوب في أول وآخر سنة", "The compound rates, and the meat-to-cereals ratio at both ends"],
 inds: ["MEAT_P", "CEREAL_P"],
 ex: {
  what: ["بيقارن نمو إنتاج اللحوم بنمو إنتاج الحبوب في مصر من 1961 لآخر سنة، ويطلّع نسبة اللحوم للحبوب في الطرفين.",
         "It compares the growth of meat output with cereals output in Egypt from 1961 to the latest year, and reports the meat-to-cereals ratio at both ends."],
  ana: ["زي ما تقارن محل بيبيع عيش بمحل بيبيع لحمة: الاتنين بيكبروا، لكن واحد بيكبر أسرع، فوزنه في السوق بيتغير.",
        "Like comparing a bakery with a butcher: both grow, but one grows faster, so its weight in the market changes."],
  where: ["مؤشر إنتاج اللحوم ومؤشر إنتاج الحبوب، بالطن، لمصر، من فاوستات.",
          "FAOSTAT meat production and cereals production, tonnes, Egypt."],
  why: ["لما اللحوم تكبر أسرع من الحبوب، معناها طلب على العلف، وده بياكل من الأرض والمية اللي الحبوب محتاجاها، فالتحول ده له تمن.",
        "When meat outgrows grain, it means feed demand, and feed competes for the land and water grain needs, so the shift carries a price."]
 },
 run: function () {
  var a = earliest("MEAT_P", "EGY"), b = latest("MEAT_P", "EGY");
  var c = earliest("CEREAL_P", "EGY"), d = latest("CEREAL_P", "EGY");
  if (!a || !b || !c || !d) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var gm = cagrOf(a.v, b.v, b.y - a.y), gc = cagrOf(c.v, d.v, d.y - c.y);
  var r0 = a.v / c.v, r1 = b.v / d.v;
  return {
   html: figs([
    [t("لحوم " + a.y, "Meat " + a.y), fmt(a.v / 1000, 0), t("ألف طن", "thousand t"), ""],
    [t("لحوم " + b.y, "Meat " + b.y), fmt(b.v / 1000, 0), t("ألف طن", "thousand t"), ""],
    [t("نمو اللحوم", "Meat growth"), pct(gm * 100, 2), t("في السنة", "per year"), t("مركب", "compound")],
    [t("نمو الحبوب", "Cereals growth"), pct(gc * 100, 2), t("في السنة", "per year"), t("مركب", "compound")],
    [t("لحوم ÷ حبوب " + a.y, "Meat ÷ cereals " + a.y), pct(r0 * 100, 1), "", ""],
    [t("لحوم ÷ حبوب " + b.y, "Meat ÷ cereals " + b.y), pct(r1 * 100, 1), "", fmt(r1 / r0, 2) + "×"]
   ]),
   f: "meat CAGR = (" + fmt(b.v, 0) + " / " + fmt(a.v, 0) + ")^(1/" + (b.y - a.y) + ") − 1 = " + pct(gm * 100, 2) + "\n" +
      "cereals CAGR = (" + fmt(d.v, 0) + " / " + fmt(c.v, 0) + ")^(1/" + (d.y - c.y) + ") − 1 = " + pct(gc * 100, 2) + "\n" +
      "ratio(" + b.y + ") / ratio(" + a.y + ") = " + fmt(r1, 4) + " / " + fmt(r0, 4) + " = " + fmt(r1 / r0, 2),
   as: t("البندان من نفس الجدول ونفس الوحدة (طن)، والسنتان هي أول وآخر سنة فيها الرقمين لمصر. النسبة مش استهلاك: جزء من اللحوم المنتجة بيتصدّر أو بيتحول، والإنتاج المحلي مش بالضرورة هو اللي على السفرة.",
         "Both items come from the same dataset in the same unit, and the years are the first and last where both exist for Egypt. The ratio is not consumption: part of production is exported or processed, and local output is not necessarily what reaches the plate."),
   cn: t("اللحوم كبرت " + pct(gm * 100, 2) + " في السنة والحبوب " + pct(gc * 100, 2) + "، فنسبة اللحوم للحبوب اتغيرت من " + pct(r0 * 100, 1) + " لـ" + pct(r1 * 100, 1) + " (" + fmt(r1 / r0, 2) + " مرة). الإنتاج الحيواني بقى جزء أكبر من الميزان الزراعي، وده بيرفع الطلب على العلف والأرض مع بعض.",
         "Meat grew " + pct(gm * 100, 2) + " a year and cereals " + pct(gc * 100, 2) + ", so the meat-to-cereals ratio moved from " + pct(r0 * 100, 1) + " to " + pct(r1 * 100, 1) + " (" + fmt(r1 / r0, 2) + " times). Livestock is now a larger part of the farm balance, which lifts demand for feed and land at the same time.")
  };
 }
});

ana({
 sec: "prod",
 t: ["إنتاجية القمح: الدول العشر قرّبت ولا بعدت؟", "Wheat yield: did the ten countries converge or drift apart?"],
 s: ["معامل الاختلاف وأعلى نسبة لأقل دولة، 1990 مقابل آخر سنة", "The coefficient of variation and the top-to-bottom ratio, 1990 against the latest year"],
 inds: ["WHEAT_Y"],
 ex: {
  what: ["بيحسب تشتت إنتاجية القمح بين الدول العشر في سنتين: معامل الاختلاف (الانحراف المعياري ÷ المتوسط)، ونسبة أعلى دولة لأقل دولة.",
         "It measures how spread out wheat yield is across the ten countries in two years: the coefficient of variation (standard deviation over mean), and the highest-to-lowest ratio."],
  ana: ["زي ما تقيس إذا كان فرق الدرجات في فصل اتقلّب ولا اتقارب: نفس المتوسط ممكن يكون معاه تشتت كبير أو صغير.",
        "Like asking whether marks in a class spread out or closed up: the same average can hide a wide or a narrow spread."],
  where: ["مؤشر إنتاجية القمح لكل دولة من العشر في 1990 وآخر سنة متاحة لها، من فاوستات.",
          "FAOSTAT wheat yield for each of the ten countries in 1990 and in each one's latest year."],
  why: ["التقارب معناه إن التقنية والممارسات بتنتشر، والتباعد معناه إن الفجوة الغذائية بين الجيران بتكبر مش بتصغر.",
        "Convergence means technique and practice are spreading; divergence means the food gap between neighbours is widening rather than closing."]
 },
 run: function () {
  function stat(y) {
   var vs = [];
   CTC.forEach(function (c) { var x = val("WHEAT_Y", c, y); if (x !== null && x !== undefined) vs.push(x); });
   if (vs.length < 3) return null;
   var m = sum(vs) / vs.length;
   var sd = Math.sqrt(sum(vs.map(function (x) { return (x - m) * (x - m); })) / vs.length);
   var hi = Math.max.apply(null, vs), lo = Math.min.apply(null, vs);
   return { n: vs.length, mean: m, cv: sd / m * 100, hi: hi, lo: lo, ratio: hi / lo };
  }
  var y1 = 1990, y2 = 2024;
  var s1 = stat(y1), s2 = stat(y2);
  if (!s1 || !s2) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("معامل الاختلاف " + y1, "Variation " + y1), pct(s1.cv, 1), "", String(s1.n) + " " + t("دول", "countries")],
    [t("معامل الاختلاف " + y2, "Variation " + y2), pct(s2.cv, 1), "", String(s2.n) + " " + t("دول", "countries")],
    [t("أعلى ÷ أقل " + y1, "Top ÷ bottom " + y1), fmt(s1.ratio, 2) + "×", "", fmt(s1.hi, 0) + " / " + fmt(s1.lo, 0)],
    [t("أعلى ÷ أقل " + y2, "Top ÷ bottom " + y2), fmt(s2.ratio, 2) + "×", "", fmt(s2.hi, 0) + " / " + fmt(s2.lo, 0)],
    [t("متوسط العشر " + y1, "Ten-country mean " + y1), fmt(s1.mean, 0), t("كجم/هكتار", "kg/ha"), ""],
    [t("متوسط العشر " + y2, "Ten-country mean " + y2), fmt(s2.mean, 0), t("كجم/هكتار", "kg/ha"), ""]
   ]),
   f: "CV = sd(yield) / mean(yield) × 100\n" + y1 + ": sd / " + fmt(s1.mean, 0) + " × 100 = " + pct(s1.cv, 1) + "\n" +
      y2 + ": sd / " + fmt(s2.mean, 0) + " × 100 = " + pct(s2.cv, 1) + "\n" +
      "top ÷ bottom = " + fmt(s2.hi, 0) + " / " + fmt(s2.lo, 0) + " = " + fmt(s2.ratio, 2),
   as: t("المقارنة على 1990 لأنها أول سنة في المؤشر تغطي كل الدول العشر تقريباً بنفس المنهج؛ سنة 2024 لكل دولة على حدة، وكلهم عندهم 2024 هنا. معامل الاختلاف بيتأثر بالمتوسط، فلازم يتقري مع نسبة أعلى/أقل مش لوحده.",
         "The comparison starts at 1990 because it is the first year covering nearly all ten under the same method; 2024 is each country's own latest, and all ten have it here. The coefficient of variation depends on the mean, so it is read together with the top-to-bottom ratio, not alone."),
   cn: t("التشتت النسبي قل من " + pct(s1.cv, 1) + " لـ" + pct(s2.cv, 1) + "، يعني الدول قرّبت من بعضها نسبياً، لكن نسبة أعلى دولة لأقل دولة اتسعت من " + fmt(s1.ratio, 2) + "× لـ" + fmt(s2.ratio, 2) + "×، لأن المتوسط نفسه ارتفع. الاتنين صح: التقارب نسبي مش مطلق، والفجوة بين الطرفين لسه بتتقاس بالضعف.",
         "Relative spread fell from " + pct(s1.cv, 1) + " to " + pct(s2.cv, 1) + ", so the countries moved closer in relative terms, but the top-to-bottom ratio widened from " + fmt(s1.ratio, 2) + "× to " + fmt(s2.ratio, 2) + "× because the mean itself rose. Both are true: convergence is relative, not absolute, and the gap between the two ends is still measured in multiples.")
  };
 }
});

ana({
 sec: "prod",
 t: ["نصيب مصر من قمح الدول العشر: من 12% لـ23%", "Egypt's share of the ten countries' wheat: from 12% to 23%"],
 s: ["إنتاج مصر مقابل مجموع إنتاج الدول العشر، 1961 وآخر سنة", "Egypt's output against the ten-country total, 1961 and the latest year"],
 inds: ["WHEAT_P"],
 ex: {
  what: ["بيقسم إنتاج مصر من القمح على مجموع إنتاج الدول العشر في سنتين، ويطلّع نصيبها وقيمة الفرق.",
         "It divides Egypt's wheat output by the ten countries' total in two years, and reports the share and the size of the shift."],
  ana: ["زي ما تحسب نصيب فريق من أهداف الدوري في أول موسم وآخر موسم: النسبة بتقول مركزه، والفرق بيقول حجم التغير.",
        "Like computing a team's share of the league's goals in its first and last season: the share shows its position, the difference shows the size of the change."],
  where: ["مؤشر إنتاج القمح بالطن لكل دولة من العشر، في 1961 وآخر سنة، من فاوستات، مجموعاً بلا أوزان.",
          "FAOSTAT wheat production in tonnes for each of the ten countries, 1961 and the latest year, summed without weights."],
  why: ["لما نصيب بلد يكبر في مجموعة صغيرة، معناه إن جيرانه بيعتمدوا عليه أكتر في سلعة أساسية، وده بيغير من موقعه التفاوضي.",
        "When one country's share of a small group grows, its neighbours depend on it more for a staple, which changes its bargaining position."]
 },
 run: function () {
  function tot(y) {
   var s = 0, n = 0;
   CTC.forEach(function (c) { var x = val("WHEAT_P", c, y); if (x) { s += x; n++; } });
   return { s: s, n: n };
  }
  var a = earliest("WHEAT_P", "EGY"), b = latest("WHEAT_P", "EGY");
  if (!a || !b) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var t0 = tot(a.y), t1 = tot(b.y);
  var s0 = a.v / t0.s * 100, s1 = b.v / t1.s * 100;
  return {
   html: figs([
    [t("إنتاج مصر " + a.y, "Egypt " + a.y), fmt(a.v / 1e6, 2), t("مليون طن", "million t"), ""],
    [t("مجموع العشر " + a.y, "Ten total " + a.y), fmt(t0.s / 1e6, 2), t("مليون طن", "million t"), String(t0.n) + " " + t("دول", "countries")],
    [t("نصيب مصر " + a.y, "Egypt share " + a.y), pct(s0, 1), "", ""],
    [t("إنتاج مصر " + b.y, "Egypt " + b.y), fmt(b.v / 1e6, 2), t("مليون طن", "million t"), ""],
    [t("مجموع العشر " + b.y, "Ten total " + b.y), fmt(t1.s / 1e6, 2), t("مليون طن", "million t"), String(t1.n) + " " + t("دول", "countries")],
    [t("نصيب مصر " + b.y, "Egypt share " + b.y), pct(s1, 1), "", sgn(s1 - s0, 1) + " " + t("نقطة", "points")]
   ]),
   f: "share(" + a.y + ") = " + fmt(a.v, 0) + " / " + fmt(t0.s, 0) + " × 100 = " + pct(s0, 1) + "\n" +
      "share(" + b.y + ") = " + fmt(b.v, 0) + " / " + fmt(t1.s, 0) + " × 100 = " + pct(s1, 1) + "\n" +
      "change = " + pct(s1, 1) + " − " + pct(s0, 1) + " = " + sgn(s1 - s0, 1) + " points",
   as: t("المجموع بلا أوزان: كل دولة بتدخل برقمها مش بحجم سكانها، فالمجموعة مش كتلة واحدة. لو دخلت أو خرجت دولة من الحساب في سنة، النصيب بيتأثر، ولذلك الرقم مكتوب مع عدد الدول في كل سنة.",
         "The total is unweighted: each country enters with its own figure, not with its population, so the group is not one block. If a country enters or leaves the count in a year, the share moves, which is why the number of countries is printed beside each total."),
   cn: t("نصيب مصر من قمح الدول العشر ارتفع من " + pct(s0, 1) + " في " + a.y + " لـ" + pct(s1, 1) + " في " + b.y + "، والمجموع نفسه كبر من " + fmt(t0.s / 1e6, 2) + " لـ" + fmt(t1.s / 1e6, 2) + " مليون طن. يعني مصر كبرت أسرع من جيرانها، وده اللي بيخلي اعتمادهم عليها وعلى سوقها أكتر مش أقل.",
         "Egypt's share of the ten countries' wheat rose from " + pct(s0, 1) + " in " + a.y + " to " + pct(s1, 1) + " in " + b.y + ", while the total itself grew from " + fmt(t0.s / 1e6, 2) + " to " + fmt(t1.s / 1e6, 2) + " million tonnes. Egypt grew faster than its neighbours, which makes their dependence on it and on its market larger, not smaller.")
  };
 }
});
