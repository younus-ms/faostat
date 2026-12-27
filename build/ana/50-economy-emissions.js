/* ============================================================================
   Analyses 50–60: value, prices, emissions
   ========================================================================== */
sec("econ", "القيمة والأسعار والانبعاثات", "Value, prices and emissions");

ana({
 sec: "econ",
 t: ["قيمة الإنتاج الزراعي بأسعار ثابتة", "Agricultural production value at constant prices"],
 s: ["النمو من 1961 لآخر سنة، والنمو السنوي المركب", "Growth from 1961 to the latest year, with the compound annual rate"],
 inds: ["AGRI_GVA"],
 ex: {
  what: ["بيقيس قيمة الإنتاج الزراعي بأسعار 2014–2016 الثابتة بالدولار الدولي، ويقارن أول سنة بآخر سنة.",
         "It measures the value of agricultural production at constant 2014–2016 prices in international dollars, and compares the first year with the latest."],
  ana: ["زي ما تحسب محصول كل سنة بأسعار سنة واحدة ثابتة: الرقم بيزيد لما الكمية تزيد، مش لما الأسعار تزيد.",
        "Like valuing every year's harvest at one fixed year's prices: the number rises when quantity rises, not when prices do."],
  where: ["مؤشر قيمة الإنتاج الزراعي في فاوستات، القيمة الثابتة 2014–2016 بالدولار الدولي، لمصر، من 1961.",
          "FAOSTAT's value of agricultural production indicator, constant 2014–2016 international dollars, Egypt, from 1961."],
  why: ["بيحوّل الإنتاج لرقم اقتصادي قابل للمقارنة عبر الزمن، من غير تشويه التضخم وتغير سعر الصرف.",
        "It turns output into an economic number comparable across time, without inflation and exchange-rate distortion."]
 },
 run: function () {
  var a = earliest("AGRI_GVA", "EGY"), b = latest("AGRI_GVA", "EGY");
  var g = chg("AGRI_GVA", "EGY", 0, 9999);
  return {
   html: figs([
    [t("القيمة " + a.y, "Value " + a.y), fmt(a.v / 1e6, 1), t("مليار دولار دولي", "billion int. $"), ""],
    [t("القيمة " + b.y, "Value " + b.y), fmt(b.v / 1e6, 1), t("مليار دولار دولي", "billion int. $"), sgn(g.pct, 0) + "%"],
    [t("النمو السنوي المركب", "Compound annual growth"), pct(g.cagr * 100, 2), "", ""],
    [t("عدد السنوات", "Years"), String(b.y - a.y), "", ""]
   ]),
   f: "CAGR = (value(" + b.y + ") / value(" + a.y + "))^(1 / (" + b.y + " − " + a.y + ")) − 1",
   as: t("الأسعار الثابتة بتشيل أثر التضخم، لكن التحويل للدولار الدولي بيعتمد على معاملات تعادل القوة الشرائية اللي الفاو بتحدثها، فالرقم مناسب للاتجاه ومش للمقارنة الدقيقة بين دول.",
         "Constant prices remove inflation, but conversion to international dollars uses purchasing-power parities that FAO updates, so the figure is suitable for direction and not for precise cross-country comparison."),
   cn: t("قيمة الإنتاج الزراعي زادت من " + fmt(a.v / 1e6, 1) + " مليار دولار دولي في " + a.y + " إلى " + fmt(b.v / 1e6, 1) + " في " + b.y + " (" + sgn(g.pct, 0) + "%)، بمعدل سنوي مركب " + pct(g.cagr * 100, 2) + ".",
         "The value of agricultural production rose from " + fmt(a.v / 1e6, 1) + " billion international dollars in " + a.y + " to " + fmt(b.v / 1e6, 1) + " in " + b.y + " (" + sgn(g.pct, 0) + "%), a compound annual rate of " + pct(g.cagr * 100, 2) + ".")
  };
 }
});

ana({
 sec: "econ",
 t: ["قيمة الإنتاج لكل هكتار زراعي", "Production value per hectare of farm land"],
 s: ["القيمة الثابتة مقسومة على الأرض الزراعية، 2000 مقابل آخر سنة", "Constant value over agricultural land, 2000 against the latest year"],
 inds: ["AGRI_GVA", "AGRI_LAND"],
 ex: {
  what: ["بيقسم قيمة الإنتاج الزراعي على مساحة الأرض الزراعية، ويقارن 2000 بآخر سنة.",
         "It divides agricultural production value by agricultural land area and compares 2000 with the latest year."],
  ana: ["زي ما تحسب دخل الفدان: نفس الأرض، لكن الرقم بيقول قيمتها الاقتصادية مش كميتها.",
        "Like computing income per feddan: same land, but the number measures economic value rather than volume."],
  where: ["مؤشر قيمة الإنتاج الزراعي بالدولار الدولي الثابت، ومؤشر الأرض الزراعية بألف هكتار، من فاوستات.",
          "FAOSTAT's constant-value production indicator and agricultural land indicator."],
  why: ["الكثافة الاقتصادية بتقول هل الأرض بتستخدم في محاصيل أعلى قيمة، وده مسار مختلف عن زيادة الكمية.",
        "Economic intensity says whether the land is moving to higher-value crops, which is a different path from more volume."]
 },
 run: function () {
  function vh(y) { var v = val("AGRI_GVA", "EGY", y), l = val("AGRI_LAND", "EGY", y); return v && l ? v / (l * 1000) : null; }
  var a = 2000, b = Math.min(latest("AGRI_GVA", "EGY").y, latest("AGRI_LAND", "EGY").y);
  var va = vh(a), vb = vh(b);
  if (va === null || vb === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("دولار دولي/هكتار " + a, "int. $/ha " + a), fmt(va, 0), "", ""],
    [t("دولار دولي/هكتار " + b, "int. $/ha " + b), fmt(vb, 0), "", sgn((vb - va) / va * 100, 1) + "%"],
    [t("القيمة " + b, "Value " + b), fmt(val("AGRI_GVA", "EGY", b) / 1e9, 2), t("مليار دولار دولي", "billion int. $"), ""],
    [t("الأرض " + b, "Land " + b), fmt(val("AGRI_LAND", "EGY", b), 0), t("ألف هكتار", "1000 ha"), ""]
   ]),
   f: "value per hectare = production value (int. $) / (agricultural land (1000 ha) × 1000)",
   as: t("الأرض الزراعية في مصر بتساوي الأرض المحصولية تقريباً (مفيش مراعٍ دائمة)، فالرقم قريب من القيمة لكل هكتار محصولي.",
         "Egypt's agricultural land is almost the same as its cropland (there is no permanent pasture), so this is close to value per cropland hectare."),
   cn: t("القيمة لكل هكتار زراعي " + fmt(va, 0) + " دولار دولي في " + a + " و" + fmt(vb, 0) + " في " + b + " (" + sgn((vb - va) / va * 100, 1) + ").",
         "Value per hectare of farm land was " + fmt(va, 0) + " international dollars in " + a + " and " + fmt(vb, 0) + " in " + b + " (" + sgn((vb - va) / va * 100, 1) + ").")
  };
 }
});

ana({
 sec: "econ",
 t: ["سعر المنتج للقمح: من 1991 لآخر سنة", "The wheat producer price: 1991 to the latest year"],
 s: ["المستوى والتغير وسنة الذروة بالدولار", "Level, change and peak year in dollars"],
 inds: ["WHEAT_PP"],
 ex: {
  what: ["بيقيس السعر اللي بيقبضه المزارع عن طن القمح بالدولار، ويقارن أول سنة بآخر سنة، ويطلّع سنة أعلى سعر.",
         "It measures the price a farmer receives per tonne of wheat in dollars, compares the first year with the latest, and finds the peak year."],
  ana: ["زي ما تفرق بين سعر القمح عند الفلاح وسعر الرغيف عند الفرن: الرقم ده بتاع أول حلقة في السلسلة.",
        "Like separating what the farmer gets for the grain from the price of the loaf: this number belongs to the first link in the chain."],
  where: ["مؤشر سعر المنتج للقمح بالدولار للطن، القيمة السنوية، من فاوستات، لمصر، من 1991.",
          "FAOSTAT's wheat producer price in dollars per tonne, annual value, Egypt, from 1991."],
  why: ["سعر المنتج بيقول هل المزارع عنده حافز يزرع أكتر، وده بيأثر في المساحة المزروعة بعد موسم أو موسمين.",
        "The producer price says whether the farmer has a reason to grow more, which affects sown area a season or two later."]
 },
 run: function () {
  var a = earliest("WHEAT_PP", "EGY"), b = latest("WHEAT_PP", "EGY");
  var ys = years("WHEAT_PP", "EGY"), hi = null;
  ys.forEach(function (y) { var v = val("WHEAT_PP", "EGY", y); if (hi === null || v > hi.v) hi = { y: y, v: v }; });
  var g = chg("WHEAT_PP", "EGY", 0, 9999);
  return {
   html: figs([
    [t("دولار/طن " + a.y, "USD/t " + a.y), fmt(a.v, 0), "", ""],
    [t("دولار/طن " + b.y, "USD/t " + b.y), fmt(b.v, 0), "", sgn(b.v - a.v, 0)],
    [t("التغير", "Change"), pct(g.pct, 1), "", ""],
    [t("أعلى سعر", "Peak price"), fmt(hi.v, 0), t("دولار/طن", "USD/t"), String(hi.y)]
   ]),
   f: "change % = (value(" + b.y + ") − value(" + a.y + ")) / value(" + a.y + ") × 100",
   as: t("السعر بالدولار بيتأثر بسعر الصرف كمان، فجزء من التغير ممكن يكون عملة مش سوق. والرقم سنوي، مش شهري.",
         "The dollar price also moves with the exchange rate, so part of the change can be currency rather than market. The value is annual, not monthly."),
   cn: t("سعر المنتج للقمح " + fmt(a.v, 0) + " دولار للطن في " + a.y + " و" + fmt(b.v, 0) + " في " + b.y + " (" + pct(g.pct, 1) + ")، وأعلى قيمة " + fmt(hi.v, 0) + " في " + hi.y + ".",
         "The wheat producer price was " + fmt(a.v, 0) + " dollars per tonne in " + a.y + " and " + fmt(b.v, 0) + " in " + b.y + " (" + pct(g.pct, 1) + "), peaking at " + fmt(hi.v, 0) + " in " + hi.y + ".")
  };
 }
});

ana({
 sec: "econ",
 t: ["تقلب سعر القمح للمزارع", "How much the farmer's wheat price swings"],
 s: ["معامل الاختلاف للتغير السنوي في آخر 15 سنة", "Coefficient of variation of yearly changes over the last fifteen years"],
 inds: ["WHEAT_PP"],
 ex: {
  what: ["بيحسب متوسط التغير السنوي في سعر المنتج للقمح وانحرافه المعياري، ويطلّع معامل الاختلاف.",
         "It computes the average yearly change in the wheat producer price, its standard deviation, and the coefficient of variation."],
  ana: ["زي ما تقيس ثبات سعر عند تاجر: مش المهم إنه عالي، المهم إنه بيتقفز ولا بيتحرك بهدوء.",
        "Like checking how steady a trader's price is: not whether it is high, but whether it jumps or moves quietly."],
  where: ["مؤشر سعر المنتج للقمح بالدولار، القيمة السنوية، من فاوستات، آخر 15 سنة لمصر.",
          "FAOSTAT's wheat producer price in dollars, annual value, last fifteen years for Egypt."],
  why: ["التقلب العالي بيصعّب على المزارع التخطيط، وبيخلي قرار الزراعة مقامرة مش حساب.",
        "High variability makes planning harder for the farmer and turns the cropping decision into a gamble rather than a calculation."]
 },
 run: function () {
  var L = latest("WHEAT_PP", "EGY");
  var cv = cvYoY("WHEAT_PP", "EGY", L.y - 15, L.y);
  if (!cv) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("عدد التغيرات", "Number of changes"), String(cv.n), "", ""],
    [t("متوسط التغير", "Mean change"), sgn(cv.mean, 1), "%", ""],
    [t("الانحراف المعياري", "Standard deviation"), fmt(cv.sd, 1), "%", ""],
    [t("معامل الاختلاف", "Coefficient of variation"), fmt(Math.abs(cv.cv), 2), "", t("أقل = أثبت", "lower = steadier")]
   ]),
   f: "CV = sd(year-on-year % change) / |mean(year-on-year % change)|",
   as: t("التغيرات على السنوات المتتالية فقط، وأي فراغ بيقطع الحساب. السعر بالدولار بيتأثر بسعر الصرف، فجزء من التقلب عملة.",
         "Changes use consecutive years only, and any gap breaks the calculation. The dollar price also moves with the exchange rate, so part of the swing is currency."),
   cn: t("متوسط التغير السنوي في سعر القمح " + sgn(cv.mean, 1) + "% بانحراف معياري " + fmt(cv.sd, 1) + " نقطة، ومعامل اختلاف " + fmt(Math.abs(cv.cv), 2) + " على " + cv.n + " تغير.",
         "The average yearly change in the wheat price is " + sgn(cv.mean, 1) + "% with a standard deviation of " + fmt(cv.sd, 1) + " points and a coefficient of variation of " + fmt(Math.abs(cv.cv), 2) + " over " + cv.n + " changes.")
  };
 }
});

ana({
 sec: "econ",
 t: ["انبعاثات الزراعة في مصر", "Egypt's agricultural emissions"],
 s: ["من 1961 لآخر سنة، والانبعاثات لكل هكتار زراعي", "From 1961 to the latest year, and emissions per hectare of farm land"],
 inds: ["AGRI_GHG", "AGRI_LAND"],
 ex: {
  what: ["بيقيس انبعاثات الزراعة نفسها بمكافئ ثاني أكسيد الكربون، ويقارن أول سنة بآخر سنة، ويحسب الانبعاثات لكل هكتار.",
         "It measures emissions from farming itself in CO2 equivalent, compares the first year with the latest, and computes emissions per hectare."],
  ana: ["زي عداد دخان لمزرعة: بيقيس اللي بيطلع من الحقل والحيوان، مش اللي بيطلع من نقل الأكل ولا تصنيعه.",
        "Like a smoke meter for a farm: it measures what leaves the field and the animal, not what comes from transporting or processing the food."],
  where: ["مؤشر انبعاثات الزراعة (IPCC) بمكافئ CO2، ومؤشر الأرض الزراعية، من فاوستات. منهجية الفاو من المستوى الأول، وكل القيم علامتها «تقدير».",
          "FAOSTAT's agriculture (IPCC) emissions in CO2eq and agricultural land. FAO's Tier 1 method, and every value carries the “estimated” flag."],
  why: ["الزراعة مصدر الميثان وأكسيد النيتروز، والاتنين أقوى من CO2 على المدى القصير، فحسابها مهم لأي هدف مناخي.",
        "Farming is the source of methane and nitrous oxide, both stronger than CO2 in the short run, so counting it matters for any climate target."]
 },
 run: function () {
  var a = earliest("AGRI_GHG", "EGY"), b = latest("AGRI_GHG", "EGY");
  var g = chg("AGRI_GHG", "EGY", 0, 9999);
  var land = val("AGRI_LAND", "EGY", b.y);
  var per = land ? b.v / (land * 1000) : null;
  return {
   html: figs([
    [t("انبعاثات " + a.y, "Emissions " + a.y), fmt(a.v / 1000, 1), t("مليون طن مكافئ", "million t CO2eq"), ""],
    [t("انبعاثات " + b.y, "Emissions " + b.y), fmt(b.v / 1000, 1), t("مليون طن مكافئ", "million t CO2eq"), sgn(g.pct, 1) + "%"],
    [t("لكل هكتار", "Per hectare"), per === null ? "—" : fmt(per, 2), t("طن مكافئ/هكتار", "t CO2eq/ha"), String(b.y)],
    [t("التغير السنوي المركب", "Compound annual change"), pct(g.cagr * 100, 2), "", ""]
   ]),
   f: "change % = (value(" + b.y + ") − value(" + a.y + ")) / value(" + a.y + ") × 100\nper hectare = emissions (kt) / (agricultural land (1000 ha) × 1000)",
   as: t("الأرقام بمنهجية المستوى الأول، يعني معاملات عامة مش قياسات لكل مزرعة، والفرق بينها وبين حصر وطني دقيق ممكن يكون كبيراً.",
         "The values use the Tier 1 method, meaning general coefficients rather than farm-level measurement, and the gap to a detailed national inventory can be large."),
   cn: t("انبعاثات الزراعة " + fmt(a.v / 1000, 1) + " مليون طن مكافئ في " + a.y + " و" + fmt(b.v / 1000, 1) + " في " + b.y + " (" + sgn(g.pct, 1) + "%)، أي " + (per === null ? "—" : fmt(per, 2) + " طن لكل هكتار") + ".",
         "Agricultural emissions were " + fmt(a.v / 1000, 1) + " million tonnes CO2eq in " + a.y + " and " + fmt(b.v / 1000, 1) + " in " + b.y + " (" + sgn(g.pct, 1) + "%), or " + (per === null ? "—" : fmt(per, 2) + " tonnes per hectare") + ".")
  };
 }
});

ana({
 sec: "econ",
 t: ["انبعاثات كل طن حبوب", "Emissions per tonne of grain"],
 s: ["الانبعاثات الزراعية مقسومة على إنتاج الحبوب، 2000 مقابل آخر سنة", "Agricultural emissions over cereal output, 2000 against the latest year"],
 inds: ["AGRI_GHG", "CEREAL_P"],
 ex: {
  what: ["بيقسم انبعاثات الزراعة على إنتاج الحبوب، ويطلّع كمية الانبعاثات لكل طن محصول.",
         "It divides agricultural emissions by cereal output, giving emissions per tonne of grain."],
  ana: ["زي ما تحسب استهلاك بنزين العربية لكل كيلومتر: نفس المسافة، لكن الرقم بيقول الكفاءة.",
        "Like computing a car's fuel per kilometre: the same distance, but the number measures efficiency."],
  where: ["مؤشر انبعاثات الزراعة بمكافئ CO2 ومؤشر إنتاج الحبوب بالطن، من فاوستات، لنفس السنة.",
          "FAOSTAT's agricultural emissions in CO2eq and cereal production in tonnes, same year."],
  why: ["لو الرقم بينزل، معناها إن الإنتاج بيكبر أسرع من الانبعاثات، وده مسار أفضل من مجرد خفض الإنتاج.",
        "If the number falls, output is growing faster than emissions, which is a better path than simply producing less."]
 },
 run: function () {
  function int(y) { var e = val("AGRI_GHG", "EGY", y), p = val("CEREAL_P", "EGY", y); return e && p ? e / (p / 1000) : null; }
  var a = 2000, b = Math.min(latest("AGRI_GHG", "EGY").y, latest("CEREAL_P", "EGY").y);
  var ia = int(a), ib = int(b);
  if (ia === null || ib === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("طن مكافئ/طن حبوب " + a, "t CO2eq per t " + a), fmt(ia, 3), "", ""],
    [t("طن مكافئ/طن حبوب " + b, "t CO2eq per t " + b), fmt(ib, 3), "", sgn((ib - ia) / ia * 100, 1) + "%"],
    [t("الانبعاثات " + b, "Emissions " + b), fmt(val("AGRI_GHG", "EGY", b) / 1000, 1), t("مليون طن", "million t"), ""],
    [t("الحبوب " + b, "Cereals " + b), fmt(val("CEREAL_P", "EGY", b) / 1e6, 2), t("مليون طن", "million t"), ""]
   ]),
   f: "intensity = agricultural emissions (kt CO2eq) / (cereal production (t) / 1000)",
   as: t("الانبعاثات هنا بتشمل كل الزراعة مش الحبوب بس، فالنسبة تقريبية: بتقيس انبعاثات القطاع مقابل محصول واحد من مخرجاته. بتصلح للاتجاه عبر الزمن مش للمقارنة بين دول.",
         "Emissions here cover all farming, not only cereals, so the ratio is approximate: it measures the sector's emissions against one of its outputs. It is useful for direction over time, not for comparing countries."),
   cn: t("انبعاثات كل طن حبوب " + fmt(ia, 3) + " طن مكافئ في " + a + " و" + fmt(ib, 3) + " في " + b + " (" + sgn((ib - ia) / ia * 100, 1) + ").",
         "Emissions per tonne of grain were " + fmt(ia, 3) + " tonnes CO2eq in " + a + " and " + fmt(ib, 3) + " in " + b + " (" + sgn((ib - ia) / ia * 100, 1) + ").")
  };
 }
});

ana({
 sec: "econ",
 t: ["نصيب الزراعة من انبعاثات منظومة الأغذية", "Agriculture's share of agrifood emissions"],
 s: ["انبعاثات الزراعة مقابل انبعاثات المنظومة كلها، آخر سنة", "Farm emissions against the whole system, latest year"],
 inds: ["AGRI_GHG", "AFS_GHG"],
 ex: {
  what: ["بيقسم انبعاثات الزراعة على انبعاثات منظومة الأغذية كلها، ويطلّع نصيب الحقل من إجمالي السلسلة.",
         "It divides farm emissions by total agrifood emissions, giving the field's share of the whole chain."],
  ana: ["زي ما تحسب نسبة دخان المصنع من دخان السلسلة كلها: من الحقل للمصنع للعربية للثلاجة.",
        "Like computing a factory's share of the whole chain's smoke: field, factory, truck, fridge."],
  where: ["مؤشرا انبعاثات الزراعة وانبعاثات منظومة الأغذية، بمكافئ CO2، من فاوستات، لنفس السنة.",
          "FAOSTAT's agriculture and agrifood systems emissions indicators in CO2eq, same year."],
  why: ["الفرق بين الرقمين هو الجزء اللي بيحصل بعد الباب بتاع المزرعة، وده اللي سياسة الزراعة لوحدها مش بتوصله.",
        "The gap between the two is the part that happens after the farm gate, which farm policy alone does not reach."]
 },
 run: function () {
  var y = Math.min(latest("AGRI_GHG", "EGY").y, latest("AFS_GHG", "EGY").y);
  var a = val("AGRI_GHG", "EGY", y), t2 = val("AFS_GHG", "EGY", y);
  if (!a || !t2) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("انبعاثات الزراعة", "Farm emissions"), fmt(a / 1000, 1), t("مليون طن", "million t"), String(y)],
    [t("انبعاثات المنظومة", "System emissions"), fmt(t2 / 1000, 1), t("مليون طن", "million t"), String(y)],
    [t("نصيب الزراعة", "Farm share"), pct(a / t2 * 100, 1), "", ""],
    [t("خارج المزرعة", "Beyond the farm"), pct((t2 - a) / t2 * 100, 1), "", fmt((t2 - a) / 1000, 1) + " " + t("مليون طن", "million t")]
   ]),
   f: "farm share % = agriculture emissions / agrifood systems emissions × 100",
   as: t("البندان من نفس الجدول ونفس الوحدة، فالقسمة صحيحة. منظومة الأغذية بتشمل الزراعة والنقل والتصنيع والتعبئة والتبريد والهدر.",
         "Both items come from the same dataset in the same unit, so the division is valid. The agrifood system includes farming, transport, processing, packaging, refrigeration and waste."),
   cn: t("الزراعة " + pct(a / t2 * 100, 1) + " من انبعاثات منظومة الأغذية في " + y + "، والباقي " + pct((t2 - a) / t2 * 100, 1) + " بيحصل بعد المزرعة.",
         "Farming accounts for " + pct(a / t2 * 100, 1) + " of agrifood emissions in " + y + ", with " + pct((t2 - a) / t2 * 100, 1) + " happening beyond the farm.")
  };
 }
});

ana({
 sec: "econ",
 t: ["القيمة والانبعاثات: بيتحركوا مع بعض؟", "Value and emissions: do they move together?"],
 s: ["نمو قيمة الإنتاج مقابل نمو الانبعاثات من 2000", "Growth in production value against emissions since 2000"],
 inds: ["AGRI_GVA", "AFS_GHG"],
 ex: {
  what: ["بيقارن نسبة نمو قيمة الإنتاج الزراعي بنسبة نمو انبعاثات منظومة الأغذية من 2000 لآخر سنة.",
         "It compares the growth of agricultural production value with the growth of agrifood emissions from 2000 to the latest year."],
  ana: ["زي ما تقارن نمو دخل محل بنمو فاتورة الكهرباء: لو الدخل زاد أكتر، المحل بقى أكفأ، ولو العكس، التكلفة بتاكل المكسب.",
        "Like comparing a shop's income growth with its electricity bill: if income grew more, the shop got more efficient; if not, costs are eating the gain."],
  where: ["مؤشر قيمة الإنتاج الزراعي بالأسعار الثابتة ومؤشر انبعاثات منظومة الأغذية، من فاوستات.",
          "FAOSTAT's constant-value production indicator and agrifood systems emissions."],
  why: ["الفرق بين النموين هو أول اختبار لفصل النمو الاقتصادي عن الأثر البيئي، ومش دليل كافٍ لوحده.",
        "The gap between the two growth rates is a first test of decoupling economic growth from environmental impact, and not sufficient evidence on its own."]
 },
 run: function () {
  var gv = chg("AGRI_GVA", "EGY", 2000, 9999), ge = chg("AFS_GHG", "EGY", 2000, 9999);
  if (!gv.ok || !ge.ok) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("نمو القيمة", "Value growth"), pct(gv.pct, 1), "", gv.y0 + "→" + gv.y1],
    [t("نمو الانبعاثات", "Emissions growth"), pct(ge.pct, 1), "", ge.y0 + "→" + ge.y1],
    [t("الفارق", "Difference"), sgn(gv.pct - ge.pct, 1), t("نقطة مئوية", "percentage points"), ""],
    [t("نسبة النموين", "Growth ratio"), fmt(gv.pct / ge.pct, 2), "", t("أكبر من 1 = القيمة أسرع", "above 1 = value faster")]
   ]),
   f: "growth % = (value(latest) − value(2000)) / value(2000) × 100\ngap = value growth − emissions growth",
   as: t("القيمة بأسعار ثابتة والانبعاثات بمنهجية المستوى الأول، والاتنين تقديريين بدرجات مختلفة. سنة الأساس 2000 لوجود الرقمين معاً.",
         "Value is at constant prices and emissions use the Tier 1 method; both are estimates to different degrees. The base year is 2000 because both series exist there."),
   cn: t("من " + gv.y0 + " إلى " + gv.y1 + " زادت قيمة الإنتاج " + pct(gv.pct, 1) + " والانبعاثات " + pct(ge.pct, 1) + "، فالفارق " + sgn(gv.pct - ge.pct, 1) + " نقطة.",
         "From " + gv.y0 + " to " + gv.y1 + " production value grew " + pct(gv.pct, 1) + " and emissions " + pct(ge.pct, 1) + ", a gap of " + sgn(gv.pct - ge.pct, 1) + " points.")
  };
 }
});

ana({
 sec: "econ",
 t: ["انبعاثات مصر الزراعية مقابل الدول العشر", "Egypt's farm emissions against the ten countries"],
 s: ["النصيب والترتيب، آخر سنة لكل دولة", "Share and rank, latest year per country"],
 inds: ["AGRI_GHG"],
 ex: {
  what: ["بيقارن انبعاثات الزراعة في مصر بمجموع الدول العشر، ويطلّع نصيبها وترتيبها.",
         "It compares Egypt's farm emissions with the ten-country total and reports its share and rank."],
  ana: ["زي ما تحسب نصيب بيت من فاتورة الكهرباء في العمارة: الرقم بيقول حجم الاستهلاك مش كفاءته.",
        "Like computing one flat's share of the building's electricity bill: the number says the size of use, not the efficiency."],
  where: ["مؤشر انبعاثات الزراعة بمكافئ CO2 من فاوستات، لكل دولة بآخر سنة، والمجموع حساب البرنامج.",
          "FAOSTAT's agricultural emissions in CO2eq for each country at its latest year; the total is this app's arithmetic."],
  why: ["النصيب بيقول حجم المسؤولية الإقليمية، لكنه مايقولش عدالة التوزيع ولا الكفاءة لكل طن.",
        "The share says the size of regional responsibility but nothing about fairness of allocation or efficiency per tonne."]
 },
 run: function () {
  var rows = rankAt("AGRI_GHG", 9999, "desc");
  var tot = sum(rows.map(function (r) { return r.v; }));
  var e = null; rows.forEach(function (r) { if (r.cty === "EGY") e = r; });
  if (!e) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("انبعاثات مصر", "Egypt's emissions"), fmt(e.v / 1000, 1), t("مليون طن", "million t"), String(e.y)],
    [t("مجموع العشر", "Ten-country total"), fmt(tot / 1000, 1), t("مليون طن", "million t"), t("محسوب", "computed")],
    [t("النصيب", "Share"), pct(e.v / tot * 100, 1), "", ""],
    [t("الترتيب", "Rank"), e.rank + " / " + rows.length, "", ""]
   ]) + tbl([t("الدولة", "Country"), t("السنة", "Year"), t("مليون طن مكافئ", "million t CO2eq")],
    rows.map(function (r) { return [esc(cname(r.cty)), String(r.y), fmt(r.v / 1000, 1)]; })),
   f: "share = emissions(EGY) / Σ emissions(ten countries) × 100",
   as: t("جمع دول مختلفات مسموح لأنه جمع دول مش جمع بنود. كل دولة بآخر سنة عندها، فالمجموع تقريبي.",
         "Adding countries is legitimate because it adds countries rather than items. Each is at its latest year, so the total is approximate."),
   cn: t("انبعاثات الزراعة في مصر " + pct(e.v / tot * 100, 1) + " من مجموع الدول العشر في " + e.y + "، والترتيب " + e.rank + " من " + rows.length + ".",
         "Egypt's farm emissions are " + pct(e.v / tot * 100, 1) + " of the ten-country total in " + e.y + ", ranking " + e.rank + " of " + rows.length + ".")
  };
 }
});

ana({
 sec: "econ",
 t: ["الانبعاثات لكل هكتار: مصر مقابل النظراء", "Emissions per hectare: Egypt against its peers"],
 s: ["انبعاثات الزراعة مقسومة على الأرض الزراعية، آخر سنة", "Farm emissions over farm land, latest year"],
 inds: ["AGRI_GHG", "AGRI_LAND"],
 ex: {
  what: ["بيحسب انبعاثات الزراعة لكل هكتار في كل دولة من الدول العشر، ويقارن مصر بالأعلى والأقل.",
         "It computes farm emissions per hectare in each of the ten countries and compares Egypt with the highest and lowest."],
  ana: ["زي ما تقارن استهلاك بنزين عربتين لكل كيلومتر بدل الاستهلاك الكلي: الكلي بيكبر مع المسافة، والكثافة بتقارن الكفاءة.",
        "Like comparing two cars' fuel per kilometre instead of total fuel: the total grows with distance, while intensity compares efficiency."],
  where: ["مؤشر انبعاثات الزراعة بمكافئ CO2 ومؤشر الأرض الزراعية، من فاوستات، لكل دولة بآخر سنة.",
          "FAOSTAT's agricultural emissions in CO2eq and agricultural land, each country at its latest year."],
  why: ["الكثافة بتعزل أثر حجم البلد: بلد كبير بانبعاثات كبيرة مش بالضرورة أقل كفاءة لكل هكتار.",
        "Intensity removes the effect of country size: a large country with large emissions is not necessarily less efficient per hectare."]
 },
 run: function () {
  var rows = [];
  CTC.forEach(function (c) {
   var e = latest("AGRI_GHG", c), l = latest("AGRI_LAND", c);
   if (e && l && l.v > 0) rows.push({ c: c, y: e.y, v: e.v / (l.v * 1000) });
  });
  rows.sort(function (a, b) { return b.v - a.v; });
  var e = null; rows.forEach(function (r) { if (r.c === "EGY") e = r; });
  if (!e) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("مصر", "Egypt"), fmt(e.v, 2), t("طن مكافئ/هكتار", "t CO2eq/ha"), String(e.y)],
    [t("الترتيب", "Rank"), (rows.indexOf(e) + 1) + " / " + rows.length, "", t("الأعلى أولاً", "highest first")],
    [t("الأعلى", "Highest"), fmt(rows[0].v, 2), t("طن مكافئ/هكتار", "t CO2eq/ha"), cname(rows[0].c)],
    [t("الأقل", "Lowest"), fmt(rows[rows.length - 1].v, 2), t("طن مكافئ/هكتار", "t CO2eq/ha"), cname(rows[rows.length - 1].c)]
   ]) + tbl([t("الدولة", "Country"), t("السنة", "Year"), t("طن مكافئ/هكتار", "t CO2eq/ha")],
    rows.map(function (r) { return [esc(cname(r.c)), String(r.y), fmt(r.v, 2)]; })),
   f: "intensity = agricultural emissions (kt CO2eq) / (agricultural land (1000 ha) × 1000)",
   as: t("الأرض الزراعية في بعض الدول بتشمل مراعي واسعة، وده بيخفض الكثافة من غير ما يبقى النظام أكفأ. المقارنة لازم تتقرا مع تركيب الأرض.",
         "In some countries agricultural land includes extensive pasture, which lowers intensity without making the system more efficient. The comparison must be read with the land mix in mind."),
   cn: t("انبعاثات مصر " + fmt(e.v, 2) + " طن مكافئ لكل هكتار في " + e.y + "، والترتيب " + (rows.indexOf(e) + 1) + " من " + rows.length + ".",
         "Egypt's emissions are " + fmt(e.v, 2) + " tonnes CO2eq per hectare in " + e.y + ", rank " + (rows.indexOf(e) + 1) + " of " + rows.length + ".")
  };
 }
});

ana({
 sec: "econ",
 t: ["القيمة لكل فرد من الزراعة", "Agricultural value per person"],
 s: ["القيمة الثابتة مقسومة على السكان، 2000 مقابل آخر سنة", "Constant value over population, 2000 against the latest year"],
 inds: ["AGRI_GVA", "POP"],
 ex: {
  what: ["بيقسم قيمة الإنتاج الزراعي على عدد السكان، ويقارن 2000 بآخر سنة.",
         "It divides agricultural production value by population and compares 2000 with the latest year."],
  ana: ["زي ما تقسم دخل الأرض على عدد أفراد البيت، وتشوف نصيب كل واحد كبر ولا صغر.",
        "Like dividing the land's income among household members and seeing whether each one's share grew or shrank."],
  where: ["مؤشر قيمة الإنتاج الزراعي بالأسعار الثابتة ومؤشر السكان، من فاوستات.",
          "FAOSTAT's constant-value production indicator and population."],
  why: ["بيقول هل الزراعة كقطاع بتكبر أسرع من عدد الناس اللي بتعتمد عليه، وده بيأثر في الريف مباشرة.",
        "It says whether farming as a sector is growing faster than the people who depend on it, which hits rural areas directly."]
 },
 run: function () {
  function per(y) { var v = val("AGRI_GVA", "EGY", y), p = val("POP", "EGY", y); return v && p ? v / p : null; }
  var a = 2000, b = Math.min(latest("AGRI_GVA", "EGY").y, latest("POP", "EGY").y);
  var pa = per(a), pb = per(b);
  if (pa === null || pb === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("دولار دولي/فرد " + a, "int. $/person " + a), fmt(pa, 0), "", ""],
    [t("دولار دولي/فرد " + b, "int. $/person " + b), fmt(pb, 0), "", sgn((pb - pa) / pa * 100, 1) + "%"],
    [t("القيمة " + b, "Value " + b), fmt(val("AGRI_GVA", "EGY", b) / 1e9, 2), t("مليار دولار دولي", "billion int. $"), ""],
    [t("السكان " + b, "Population " + b), fmt(val("POP", "EGY", b) / 1000, 1), t("مليون نسمة", "million people"), ""]
   ]),
   f: "value per person = production value (int. $) / population (thousand)",
   as: t("القسمة على كل السكان، مش على العاملين في الزراعة، فالرقم مؤشر للاتجاه العام مش إنتاجية عامل.",
         "The division is by the whole population, not by farm workers, so the figure is a general trend indicator, not labour productivity."),
   cn: t("القيمة الزراعية لكل فرد " + fmt(pa, 0) + " دولار دولي في " + a + " و" + fmt(pb, 0) + " في " + b + " (" + sgn((pb - pa) / pa * 100, 1) + ").",
         "Agricultural value per person was " + fmt(pa, 0) + " international dollars in " + a + " and " + fmt(pb, 0) + " in " + b + " (" + sgn((pb - pa) / pa * 100, 1) + ").")
  };
 }
});
