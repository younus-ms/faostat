/* ============================================================================
   Analyses 101–105: simulations that each print their formula, keep measured
   and projected in separate columns, and run the formula backwards where a
   target makes sense. Nothing here is an FAO projection or a forecast.
   ========================================================================== */
sec("sim", "محاكاة بحساب عكسي", "Simulations with a reverse calculation");

function simHist(code, cty, y0) {
 var c = chg(code, cty, y0, 9999);
 return c.ok && c.cagr ? c.cagr : null;
}
function simPath(code, cty, rate, horizon) {
 var L = latest(code, cty);
 if (!L) return null;
 var pts = [];
 for (var y = L.y; y <= horizon; y++) pts.push([y, L.v * Math.pow(1 + rate, y - L.y)]);
 return { L: L, pts: pts };
}
function simRows(code, cty, pts, dec, step) {
 var base = pts[0][0];
 return pts.filter(function (p) { return p[0] === base || (p[0] - base) % step === 0; }).map(function (p) {
  var m = val(code, cty, p[0]);
  return [String(p[0]),
   m === null || m === undefined ? { html: "—", cls: "miss" } : { html: fmt(m, dec), cls: "num" },
   p[0] === base ? { html: "—", cls: "miss" } : { html: fmt(p[1], dec), cls: "num" }];
 });
}

ana({
 sec: "sim",
 t: ["محاكاة: إيه إنتاجية القمح اللي توصل للاكتفاء الذاتي 2035؟", "Simulation: what wheat yield reaches self-sufficiency by 2035?"],
 s: ["من آخر نسبة اكتفاء مقاسة إلى 100%، والمعدل المطلوب مقابل التاريخي", "From the last measured self-sufficiency ratio to 100%, required rate against the historical one"],
 inds: ["WHEAT_P", "WHEAT_SUP", "WHEAT_Y"],
 ex: {
  what: ["بياخد نسبة الاكتفاء الذاتي من القمح في آخر سنة، ويحسب معدل النمو المطلوب في الإنتاج عشان توصل 100% سنة 2035، ويقارنه بمعدل النمو التاريخي، ويفترض مساحة ثابتة فيحوّل المطلوب لإنتاجية.",
         "It takes the last measured wheat self-sufficiency ratio, computes the production growth needed to reach 100% in 2035, compares it with the historical rate, and with area held constant converts it into the yield needed."],
  ana: ["زي ما تحسب لازم تبيع كام كوباية في اليوم عشان تغطي إيجار المحل آخر الشهر: الرقم المطلوب مش اختيار، هو نتيجة قسمة.",
        "Like working out how many cups a day cover the month's rent: the required number is not a choice, it is a division."],
  where: ["إنتاج القمح بالطن، والمتاح من القمح بالألف طن، وإنتاجية القمح كجم/هكتار، لمصر، آخر سنة، من فاوستات.",
          "FAOSTAT wheat production in tonnes, wheat domestic supply in thousands of tonnes, and wheat yield in kg/ha, Egypt, latest year."],
  why: ["الرقم بيقول حجم القفزة المطلوبة بأرقامها، فبيحوّل نقاش «نحتاج نزيد الإنتاج» إلى مقدار محدد في السنة، وده اللي يتقارن بيه أي خطة.",
        "The number puts a size on the required jump, turning “we need more output” into a specific annual figure that any plan can be measured against."]
 },
 run: function () {
  var p = latest("WHEAT_P", "EGY"), s = latest("WHEAT_SUP", "EGY"), y = latest("WHEAT_Y", "EGY");
  if (!p || !s || !y) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var horizon = 2035, n = horizon - p.y;
  var prodMt = p.v / 1000;
  var ss = prodMt / s.v * 100;
  var needProd = s.v;
  var need = Math.pow(needProd / prodMt, 1 / n) - 1;
  var hist = simHist("WHEAT_P", "EGY", 2000);
  var histY = simHist("WHEAT_Y", "EGY", 2000);
  var path = simPath("WHEAT_P", "EGY", hist || 0, horizon);
  var rows = simRows("WHEAT_P", "EGY", path.pts, 0, 3);
  var yNeed = y.v * Math.pow(1 + need, n);
  return {
   html: figs([
    [t("اكتفاء " + p.y, "Self-sufficiency " + p.y), pct(ss, 1), "", t("مقاس", "measured")],
    [t("إنتاج " + p.y, "Production " + p.y), fmt(prodMt, 2), t("مليون طن", "million t"), ""],
    [t("متاح " + s.y, "Supply " + s.y), fmt(s.v / 1000, 2), t("مليون طن", "million t"), ""],
    [t("معدل مطلوب", "Required rate"), pct(need * 100, 2), t("في السنة", "per year"), t("محسوب", "computed")],
    [t("معدل تاريخي", "Historical rate"), pct(hist * 100, 2), t("في السنة", "per year"), "2000–" + p.y],
    [t("إنتاجية مطلوبة " + horizon, "Yield needed " + horizon), fmt(yNeed, 0), t("كجم/هكتار", "kg/ha"), t("بمساحة ثابتة", "area held constant")]
   ]) + tbl([t("السنة", "Year"), t("إنتاج مقاس", "Measured output"), t("إسقاط بالمعدل التاريخي", "Projection at the historical rate")], rows) +
    cap(t("عمود «مقاس» فيه رقم منشور فقط، و«—» عند سنة الأساس لأنها مش إسقاط. عمود الإسقاط حساب البرنامج من المعدل التاريخي، ومش إسقاط من الفاو.",
          "The “measured” column holds published numbers only, with a dash at the base year because it is not a projection. The projection column is the app's arithmetic at the historical rate, not an FAO projection.")),
   f: "self-sufficiency = production / supply = " + fmt(prodMt, 2) + " / " + fmt(s.v / 1000, 2) + " = " + pct(ss, 1) + "\n" +
      "required production(" + horizon + ") = supply(" + p.y + ") = " + fmt(needProd, 0) + " thousand t\n" +
      "required rate = (" + fmt(needProd, 0) + " / " + fmt(prodMt, 0) + ")^(1/" + n + ") − 1 = " + pct(need * 100, 2) + " per year\n" +
      "required yield = " + fmt(y.v, 0) + " × (1 + " + (need * 100).toFixed(2) + "%)^" + n + " = " + fmt(yNeed, 0) + " kg/ha",
   as: t("المتاح للاستخدام مثبّت عند رقم " + s.y + "، وده افتراض قوي: لو السكان زادوا أو الاستهلاك زاد، المطلوب أعلى من كده. المساحة ثابتة كذلك، وده مش مضمون. الرقم حساب رياضي على معدل ثابت، ومش معناه إن المعدل ده ممكن أو مستدام.",
         "Supply is frozen at its " + s.y + " level, a strong assumption: more people or more consumption would raise the requirement. Area is held constant too, which is not guaranteed. The number is arithmetic at a constant rate and does not mean that rate is achievable or sustainable."),
   cn: t("مصر كانت بتغطي " + pct(ss, 1) + " من قمحها من إنتاجها في " + p.y + "، وللوصول لـ100% سنة " + horizon + " محتاجة إنتاج ينمو " + pct(need * 100, 2) + " في السنة، مقابل " + pct(hist * 100, 2) + " تاريخياً من 2000. ولو المساحة ما اتغيرتش، الإنتاجية لازم توصل " + fmt(yNeed, 0) + " كجم/هكتار بدل " + fmt(y.v, 0) + "، يعني زيادة " + pct((yNeed / y.v - 1) * 100, 0) + " في " + n + " سنة. الفجوة بين الرقمين هي حجم المشكلة، مش رأي.",
         "Egypt covered " + pct(ss, 1) + " of its wheat from its own output in " + p.y + ", and reaching 100% by " + horizon + " needs output growing " + pct(need * 100, 2) + " a year against the " + pct(hist * 100, 2) + " historical pace since 2000. With area unchanged, yield would have to reach " + fmt(yNeed, 0) + " kg/ha from " + fmt(y.v, 0) + ", a rise of " + pct((yNeed / y.v - 1) * 100, 0) + "% in " + n + " years. The gap between the two numbers is the size of the problem, not an opinion.")
  };
 }
});

ana({
 sec: "sim",
 t: ["محاكاة: إنتاج الحبوب المطلوب لتثبيت نصيب الفرد 2035", "Simulation: the grain output needed to hold output per person by 2035"],
 s: ["نصيب 2024 مثبّتاً مع سكان متوقعين، والمعدل المطلوب مقابل التاريخي", "The 2024 per-person level held against projected population, required rate against the historical one"],
 inds: ["CEREAL_P", "POP"],
 ex: {
  what: ["بيثبّت نصيب الفرد من إنتاج الحبوب عند رقم 2024، ويحسب السكان سنة 2035 بمعدل نموهم التاريخي، ويطلّع الإنتاج المطلوب والمعدل السنوي اللي يوصله.",
         "It holds cereals output per person at its 2024 level, projects population to 2035 at its historical rate, and derives the output needed and the annual rate that reaches it."],
  ana: ["زي ما تحسب كام رغيف تحتاج بعد عشر سنين لو عدد البيت بيكبر بنفس السرعة: الرقم بيطلع من عدد الأفراد مش من العادة.",
        "Like working out how many loaves you need in ten years if the household keeps growing at the same pace: the number comes from the headcount, not from habit."],
  where: ["إنتاج الحبوب بالطن والسكان بالألف، لمصر، 2024، ومعدلات النمو من 2000.",
          "FAOSTAT cereals production in tonnes and population in thousands, Egypt, 2024, with growth rates from 2000."],
  why: ["تثبيت نصيب الفرد هو الحد الأدنى المطلوب لأي خطة أمن غذائي؛ لو الإنتاج ما وصلش للرقم ده، النصيب هينزل تلقائياً.",
        "Holding the per-person level is the minimum any food-security plan has to meet; below that output, the share falls by itself."]
 },
 run: function () {
  var p = latest("CEREAL_P", "EGY"), n0 = latest("POP", "EGY");
  if (!p || !n0) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var horizon = 2035, n = horizon - p.y;
  var per = p.v / n0.v;
  var popR = simHist("POP", "EGY", 2000), prodR = simHist("CEREAL_P", "EGY", 2000);
  if (popR === null || prodR === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var popH = n0.v * Math.pow(1 + popR, n);
  var needOut = per * popH;
  var needR = Math.pow(needOut / p.v, 1 / n) - 1;
  var path = simPath("CEREAL_P", "EGY", prodR, horizon);
  var rows = simRows("CEREAL_P", "EGY", path.pts, 0, 3);
  return {
   html: figs([
    [t("نصيب الفرد " + p.y, "Per person " + p.y), fmt(per, 1), t("كجم", "kg"), t("مقاس", "measured")],
    [t("سكان " + p.y, "Population " + p.y), fmt(n0.v / 1000, 1), t("مليون", "million"), ""],
    [t("سكان " + horizon, "Population " + horizon), fmt(popH / 1000, 1), t("مليون", "million"), t("بمعدل ", "at ") + pct(popR * 100, 2)],
    [t("إنتاج مطلوب " + horizon, "Output needed " + horizon), fmt(needOut / 1e6, 2), t("مليون طن", "million t"), ""],
    [t("معدل مطلوب", "Required rate"), pct(needR * 100, 2), t("في السنة", "per year"), t("محسوب", "computed")],
    [t("معدل تاريخي", "Historical rate"), pct(prodR * 100, 2), t("في السنة", "per year"), "2000–" + p.y]
   ]) + tbl([t("السنة", "Year"), t("إنتاج مقاس", "Measured output"), t("إسقاط بالمعدل التاريخي", "Projection at the historical rate")], rows) +
    cap(t("الإسقاط السكاني حساب على معدل 2000–" + p.y + " وليس إسقاطاً من جهة رسمية؛ لو الهجرة أو الخصوبة تغيّرت، الرقم المطلوب يتغير معاهم.",
          "The population projection is arithmetic at the 2000–" + p.y + " rate, not an official projection; if migration or fertility change, the required output changes with them.")),
   f: "per person = " + fmt(p.v, 0) + " / " + fmt(n0.v, 0) + " = " + fmt(per, 1) + " kg\n" +
      "population(" + horizon + ") = " + fmt(n0.v, 0) + " × (1 + " + (popR * 100).toFixed(2) + "%)^" + n + " = " + fmt(popH, 0) + " thousand\n" +
      "required output = " + fmt(per, 1) + " × " + fmt(popH, 0) + " = " + fmt(needOut, 0) + " t\n" +
      "required rate = (" + fmt(needOut, 0) + " / " + fmt(p.v, 0) + ")^(1/" + n + ") − 1 = " + pct(needR * 100, 2),
   as: t("نصيب 2024 مثبّت، وده أقل من قمة 2008، فالرقم بيثبّت مستوى أقل من أفضل مستوى وصله البلد. الاستيراد مش داخل في الحساب: لو الاستيراد غطّى الفرق، الإنتاج المحلي مش لازم يوصل للرقم ده.",
         "The 2024 per-person level is held, which is below the 2008 peak, so the target locks in a level below the country's best. Imports are outside the arithmetic: if imports cover the gap, domestic output need not reach this figure."),
   cn: t("تثبيت نصيب الفرد عند " + fmt(per, 1) + " كجم سنة " + horizon + " محتاج إنتاج " + fmt(needOut / 1e6, 2) + " مليون طن، أي نمو " + pct(needR * 100, 2) + " في السنة مقابل " + pct(prodR * 100, 2) + " تاريخياً. الفرق بين المعدلين هو الفجوة اللي بتتغطى بالواردات أو بتنزل على نصيب الفرد، ومفيش طريق تالت.",
         "Holding " + fmt(per, 1) + " kg per person in " + horizon + " needs " + fmt(needOut / 1e6, 2) + " million tonnes, a growth of " + pct(needR * 100, 2) + " a year against " + pct(prodR * 100, 2) + " historically. The gap between the two rates is what imports cover or the per-person share absorbs, and there is no third route.")
  };
 }
});

ana({
 sec: "sim",
 t: ["محاكاة: واردات القمح 2035 ومعدل تجميدها", "Simulation: wheat imports in 2035 and the rate that freezes them"],
 s: ["إسقاط بمعدل 2010–2024، والمعدل المطلوب لتثبيت واردات 2024", "A projection at the 2010–2024 rate, and the rate that holds 2024 imports"],
 inds: ["WHEAT_IMP"],
 ex: {
  what: ["بيسقط واردات القمح بمعدل نموها التاريخي لسنة 2035، ويحسب المعدل اللي يخليها ثابتة عند رقم 2024.",
         "It projects wheat imports at their historical growth rate to 2035, and computes the rate that keeps them at their 2024 level."],
  ana: ["زي ما تشوف فاتورة بتزيد 2% كل سنة وتقول: لو عايزها تثبت، لازم أعمل إيه بالظبط؟ الإجابة رقم واحد مش نصيحة.",
        "Like seeing a bill rise 2% a year and asking what exactly would hold it flat: the answer is one number, not advice."],
  where: ["مؤشر واردات القمح بالألف طن، لمصر، من 2010، من فاوستات.",
          "FAOSTAT wheat imports in thousands of tonnes, Egypt, from 2010."],
  why: ["الواردات هي بند العملة الصعبة في الأمن الغذائي؛ ومعرفة المسار والمعدل المطلوب لتجميده بتحوّل النقاش لحجم إجراء محدد.",
        "Imports are the hard-currency line in food security; knowing the path and the rate that freezes it turns the debate into a sized measure."]
 },
 run: function () {
  var L = latest("WHEAT_IMP", "EGY");
  var r = simHist("WHEAT_IMP", "EGY", 2010);
  if (!L || r === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var horizon = 2035, n = horizon - L.y;
  var path = simPath("WHEAT_IMP", "EGY", r, horizon);
  var rows = simRows("WHEAT_IMP", "EGY", path.pts, 0, 3);
  var end = path.pts[path.pts.length - 1];
  var flat = Math.pow(L.v / L.v, 1 / n) - 1;
  var half = Math.pow(0.75, 1 / n) - 1;
  return {
   html: figs([
    [t("واردات " + L.y, "Imports " + L.y), fmt(L.v, 0), t("ألف طن", "thousand t"), t("مقاس", "measured")],
    [t("إسقاط " + horizon, "Projection " + horizon), fmt(end[1], 0), t("ألف طن", "thousand t"), t("بمعدل ", "at ") + pct(r * 100, 2)],
    [t("الفرق عن " + L.y, "Change from " + L.y), sgn(end[1] - L.v, 0), t("ألف طن", "thousand t"), ""],
    [t("معدل التجميد", "Freeze rate"), pct(flat, 1), "", t("تثبيت عند " + L.y, "hold at " + L.y)],
    [t("معدل خفض 25%", "Rate for −25%"), pct(half * 100, 2), t("في السنة", "per year"), t("محسوب", "computed")],
    [t("معدل تاريخي", "Historical rate"), pct(r * 100, 2), t("في السنة", "per year"), "2010–" + L.y]
   ]) + tbl([t("السنة", "Year"), t("واردات مقاسة", "Measured imports"), t("إسقاط بالمعدل التاريخي", "Projection at the historical rate")], rows) +
    note(t("سلسلة الواردات لمصر فيها قيمتان متطابقتان في سنتين متتاليتين، وعلامتها «I» عند الفاو، فالمعدل التاريخي نفسه مبني على رقم مشكوك في سنة واحدة على الأقل. الإسقاط هنا حساب على المعدل، مش تنبؤ.",
      "Egypt's import series carries two identical values in consecutive years and an “I” flag at FAO, so the historical rate itself rests on at least one doubtful year. The projection is arithmetic on the rate, not a forecast."), "proj"),
   f: "imports(" + horizon + ") = " + fmt(L.v, 0) + " × (1 + " + (r * 100).toFixed(2) + "%)^" + n + " = " + fmt(end[1], 0) + " thousand t\n" +
      "freeze rate = (" + fmt(L.v, 0) + " / " + fmt(L.v, 0) + ")^(1/" + n + ") − 1 = 0.00% per year\n" +
      "rate for −25% = (0.75)^(1/" + n + ") − 1 = " + pct(half * 100, 2),
   as: t("المعدل مأخوذ من 2010–" + L.y + "، وفترة قصيرة نسبياً بتخلي الرقم حساس لأي سنة شاذة. الافتراض إن السعر العالمي وسعر الصرف وسياسة الاستيراد ما بيتغيروش، وده مستحيل عملياً؛ الرقم بيقيس المسار لو الاتجاه استمر، مش تنبؤ.",
         "The rate comes from 2010–" + L.y + ", a fairly short window that makes it sensitive to any unusual year. The assumption is that world prices, the exchange rate and import policy do not change, which is impossible in practice; the figure measures the path if the trend holds, not a forecast."),
   cn: t("بمعدل " + pct(r * 100, 2) + " في السنة، واردات القمح توصل " + fmt(end[1], 0) + " ألف طن سنة " + horizon + " بدل " + fmt(L.v, 0) + " في " + L.y + "، أي " + sgn(end[1] - L.v, 0) + " ألف طن زيادة. تثبيتها عند مستوى " + L.y + " محتاج معدل صفر، وخفضها 25% محتاج " + pct(half * 100, 2) + " في السنة، وده الفرق بين إدارة الاتجاه وتغييره.",
         "At " + pct(r * 100, 2) + " a year, wheat imports reach " + fmt(end[1], 0) + " thousand tonnes in " + horizon + " instead of " + fmt(L.v, 0) + " in " + L.y + ", a rise of " + sgn(end[1] - L.v, 0) + ". Holding them at the " + L.y + " level needs a zero rate, and cutting them 25% needs " + pct(half * 100, 2) + " a year, which is the difference between managing a trend and reversing it.")
  };
 }
});

ana({
 sec: "sim",
 t: ["محاكاة: انبعاثات الزراعة وخفض 30% بحلول 2040", "Simulation: farm emissions and a 30% cut by 2040"],
 s: ["إسقاط بمعدل 1990–2024، والمعدل المطلوب للهدف", "A projection at the 1990–2024 rate, and the rate the target requires"],
 inds: ["AGRI_GHG"],
 ex: {
  what: ["بيسقط انبعاثات الزراعة بمعدلها التاريخي لسنة 2040، ويحسب المعدل اللي يحقق خفض 30% عن مستوى 2024 في نفس السنة.",
         "It projects farm emissions at their historical rate to 2040 and computes the rate that delivers a 30% cut from the 2024 level in the same year."],
  ana: ["زي ما تحسب سرعة العربية اللي توصلك قبل المعاد بوقت كافي: الهدف ثابت، والسرعة هي المتغير.",
        "Like working out the speed that gets you to the appointment on time: the destination is fixed, the speed is the variable."],
  where: ["مؤشر انبعاثات الزراعة (كيلو طن مكافئ CO2، منهجية FAO TIER 1)، لمصر، 1990–2024، من فاوستات.",
          "FAOSTAT farm emissions (kt CO2eq, FAO TIER 1), Egypt, 1990–2024."],
  why: ["الفرق بين المعدل التاريخي والمطلوب بيقول إذا كان الهدف يحتاج تغيير اتجاه ولا مجرد تسريع، وده اللي بيتقرر عليه السياسة.",
        "The gap between the historical and required rates says whether the target needs a reversal or just an acceleration, which is what policy turns on."]
 },
 run: function () {
  var L = latest("AGRI_GHG", "EGY");
  var r = simHist("AGRI_GHG", "EGY", 1990);
  if (!L || r === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var horizon = 2040, n = horizon - L.y;
  var path = simPath("AGRI_GHG", "EGY", r, horizon);
  var rows = simRows("AGRI_GHG", "EGY", path.pts, 0, 3);
  var end = path.pts[path.pts.length - 1];
  var target = L.v * 0.7;
  var need = Math.pow(target / L.v, 1 / n) - 1;
  return {
   html: figs([
    [t("انبعاثات " + L.y, "Emissions " + L.y), fmt(L.v / 1000, 2), t("مليون طن", "million t"), t("مقاس", "measured")],
    [t("إسقاط " + horizon, "Projection " + horizon), fmt(end[1] / 1000, 2), t("مليون طن", "million t"), t("بمعدل ", "at ") + pct(r * 100, 2)],
    [t("هدف خفض 30%", "Target −30%"), fmt(target / 1000, 2), t("مليون طن", "million t"), String(horizon)],
    [t("معدل مطلوب", "Required rate"), pct(need * 100, 2), t("في السنة", "per year"), t("محسوب", "computed")],
    [t("معدل تاريخي", "Historical rate"), pct(r * 100, 2), t("في السنة", "per year"), "1990–" + L.y],
    [t("الفرق بين المعدلين", "Gap between rates"), sgn((need - r) * 100, 2), t("نقطة", "points"), t("في السنة", "per year")]
   ]) + tbl([t("السنة", "Year"), t("انبعاثات مقاسة", "Measured emissions"), t("إسقاط بالمعدل التاريخي", "Projection at the historical rate")], rows),
   f: "emissions(" + horizon + ") = " + fmt(L.v, 0) + " × (1 + " + (r * 100).toFixed(2) + "%)^" + n + " = " + fmt(end[1], 0) + " kt\n" +
      "target = " + fmt(L.v, 0) + " × 0.70 = " + fmt(target, 0) + " kt\n" +
      "required rate = (0.70)^(1/" + n + ") − 1 = " + pct(need * 100, 2) + " per year",
   as: t("الانبعاثات نموذج FAO TIER 1 مش عدّ، وكل قيم مصر فيه علامتها «تقدير»، فالرقم الأساسي نفسه تقدير. الهدف 30% مفترض للتوضيح، ومش التزام منشور من مصر في هذه اللقطة.",
         "The emissions are FAO TIER 1 model output, not a count, and every Egyptian value is flagged as estimated, so the base number is itself an estimate. The 30% target is assumed to illustrate the arithmetic and is not a published Egyptian commitment in this snapshot."),
   cn: t("بالمعدل التاريخي " + pct(r * 100, 2) + "، انبعاثات الزراعة توصل " + fmt(end[1] / 1000, 2) + " مليون طن سنة " + horizon + "، أي أعلى من " + fmt(L.v / 1000, 2) + " في " + L.y + ". خفض 30% محتاج " + pct(need * 100, 2) + " في السنة، يعني تحول من زيادة " + pct(r * 100, 2) + " لخفض " + pct(Math.abs(need) * 100, 2) + "، مسافة " + sgn((need - r) * 100, 2) + " نقطة في السنة، وده مش تسريع اتجاه، ده عكس اتجاه.",
         "At the historical " + pct(r * 100, 2) + ", farm emissions reach " + fmt(end[1] / 1000, 2) + " million tonnes in " + horizon + ", above " + fmt(L.v / 1000, 2) + " in " + L.y + ". A 30% cut needs " + pct(need * 100, 2) + " a year, a switch from a rise of " + pct(r * 100, 2) + " to a fall of " + pct(Math.abs(need) * 100, 2) + ", a distance of " + sgn((need - r) * 100, 2) + " points a year, which is not an acceleration but a reversal.")
  };
 }
});

ana({
 sec: "sim",
 t: ["محاكاة: النيتروجين لكل هكتار والعودة لمستوى 1990", "Simulation: nitrogen per hectare and a return to the 1990 level"],
 s: ["إسقاط بمعدل 1990–2024، والمعدل المطلوب للنزول لمستوى 1990 بحلول 2035", "A projection at the 1990–2024 rate, and the rate that returns to the 1990 level by 2035"],
 inds: ["FERT_N"],
 ex: {
  what: ["بيسقط النيتروجين لكل هكتار محصولي بمعدله التاريخي لسنة 2035، ويحسب المعدل اللي يرجّعه لمستوى 1990 في نفس السنة.",
         "It projects nitrogen per hectare of cropland at its historical rate to 2035 and computes the rate that returns it to the 1990 level by then."],
  ana: ["زي ما تحسب إيه اللي لازم يحصل في استهلاك البنزين لو عايز ترجع لمعدل 1990 بعد ما زاد: الرقم بيقول حجم التغيير مش إنه سهل.",
        "Like working out what must happen to fuel use to return to the 1990 rate after it rose: the number says the size of the change, not that it is easy."],
  where: ["مؤشر النيتروجين لكل هكتار محصولي، كجم/هكتار، لمصر، 1990–2024، من فاوستات.",
          "FAOSTAT nitrogen per hectare of cropland, kg/ha, Egypt, 1990–2024."],
  why: ["النيتروجين الزائد بيكلف فلوس ويخرج في المية والانبعاثات، والرجوع لمستوى 1990 مش هدف في حد ذاته لكنه مقياس لمسافة التصحيح المطلوبة.",
        "Excess nitrogen costs money and leaves through water and emissions; returning to the 1990 level is not a goal in itself but a measure of the correction needed."]
 },
 run: function () {
  var L = latest("FERT_N", "EGY");
  var r = simHist("FERT_N", "EGY", 1990);
  var b = val("FERT_N", "EGY", 1990);
  if (!L || r === null || !b) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var horizon = 2035, n = horizon - L.y;
  var path = simPath("FERT_N", "EGY", r, horizon);
  var rows = simRows("FERT_N", "EGY", path.pts, 1, 3);
  var end = path.pts[path.pts.length - 1];
  var need = Math.pow(b / L.v, 1 / n) - 1;
  return {
   html: figs([
    [t("1990", "1990"), fmt(b, 1), t("كجم/هكتار", "kg/ha"), t("مقاس", "measured")],
    [t(L.y + "", L.y + ""), fmt(L.v, 1), t("كجم/هكتار", "kg/ha"), t("مقاس", "measured")],
    [t("إسقاط " + horizon, "Projection " + horizon), fmt(end[1], 1), t("كجم/هكتار", "kg/ha"), t("بمعدل ", "at ") + pct(r * 100, 2)],
    [t("معدل مطلوب", "Required rate"), pct(need * 100, 2), t("في السنة", "per year"), t("محسوب", "computed")],
    [t("معدل تاريخي", "Historical rate"), pct(r * 100, 2), t("في السنة", "per year"), "1990–" + L.y],
    [t("الفرق عن 1990", "Gap to 1990"), sgn(L.v - b, 1), t("كجم/هكتار", "kg/ha"), t("دلوقتي", "now")]
   ]) + tbl([t("السنة", "Year"), t("مقاس", "Measured"), t("إسقاط بالمعدل التاريخي", "Projection at the historical rate")], rows),
   f: "N/ha(" + horizon + ") = " + fmt(L.v, 1) + " × (1 + " + (r * 100).toFixed(2) + "%)^" + n + " = " + fmt(end[1], 1) + " kg/ha\n" +
      "required rate = (" + fmt(b, 1) + " / " + fmt(L.v, 1) + ")^(1/" + n + ") − 1 = " + pct(need * 100, 2) + " per year",
   as: t("المؤشر لكل هكتار محصولي وليس لكل محصول، فلو المساحة أو تركيب المحاصيل اتغير، الرقم بيتحرك من غير تغيير في الممارسة. والرجوع لمستوى 1990 افتراض توضيحي، مش توصية سمادية.",
         "The indicator is per hectare of cropland, not per crop, so a change in area or crop mix moves it without any change in practice. Returning to the 1990 level is an illustrative assumption, not a fertiliser recommendation."),
   cn: t("النيتروجين لكل هكتار في " + L.y + " أعلى من 1990 بـ" + sgn(L.v - b, 1) + " كجم. بالمعدل التاريخي " + pct(r * 100, 2) + " هيوصل " + fmt(end[1], 1) + " سنة " + horizon + "، والرجوع لمستوى 1990 محتاج " + pct(need * 100, 2) + " في السنة، أي " + fmt(Math.abs(need / r), 1) + " مرة عكس الاتجاه الحالي. ده بيقول إن التصحيح مش تحسين تدريجي، ده انعكاس كامل في مسار الاستخدام.",
         "Nitrogen per hectare in " + L.y + " is " + sgn(L.v - b, 1) + " kg above 1990. At the historical " + pct(r * 100, 2) + " it reaches " + fmt(end[1], 1) + " in " + horizon + ", and returning to the 1990 level needs " + pct(need * 100, 2) + " a year, " + fmt(Math.abs(need / r), 1) + " times the current direction in reverse. That makes the correction a full reversal of the use path, not a gradual improvement.")
  };
 }
});
