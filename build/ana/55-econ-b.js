/* ============================================================================
   Analyses 91–95: value, prices and emissions — revenue per hectare, value
   per kilogram of carbon, the price spread across the ten, the off-farm
   share of the food system, and agrifood emissions per person.
   ========================================================================== */

ana({
 sec: "econ",
 t: ["إيراد الهكتار: السعر × الإنتاجية", "Revenue per hectare: price times yield"],
 s: ["سعر المنتج مضروباً في الإنتاجية، 2000 وآخر سنة فيها السعر", "Producer price multiplied by yield, 2000 and the latest year with a price"],
 inds: ["WHEAT_PP", "WHEAT_Y"],
 ex: {
  what: ["بيضرب سعر طن القمح للمزارع في إنتاجية الهكتار، ويطلّع قيمة المحصول من الهكتار بالدولار، ويقارن 2000 بآخر سنة فيها سعر.",
         "It multiplies the farm-gate wheat price per tonne by yield per hectare, giving the crop's value per hectare in dollars, and compares 2000 with the latest year that has a price."],
  ana: ["زي ما تحسب دخل فدان: الطن بكام × كام طن في الفدان. لو السعر زاد والإنتاجية ما زادتش، الدخل بيزيد بسعر السوق مش بشغل المزارع.",
        "Like working out a field's income: price per tonne times tonnes per field. If price rose and yield did not, income grew with the market, not with the farmer's work."],
  where: ["مؤشر سعر المنتج للقمح بالدولار للطن، ومؤشر إنتاجية القمح كجم/هكتار، لمصر، نفس السنة.",
          "FAOSTAT wheat producer price in USD per tonne and wheat yield in kg/ha, Egypt, same year."],
  why: ["الإيراد من الهكتار هو اللي بيقرر إذا كان المزارع هيزرع قمح تاني؛ سعر لوحده أو إنتاجية لوحدها مش صورة كاملة.",
        "Revenue per hectare is what decides whether the farmer sows wheat again; price alone or yield alone is not the full picture."]
 },
 run: function () {
  var y0 = 2000, y1 = null;
  years("WHEAT_PP", "EGY").forEach(function (y) { if (y >= 2000 && val("WHEAT_Y", "EGY", y)) y1 = y; });
  var p0 = val("WHEAT_PP", "EGY", y0), g0 = val("WHEAT_Y", "EGY", y0);
  var p1 = y1 ? val("WHEAT_PP", "EGY", y1) : null, g1 = y1 ? val("WHEAT_Y", "EGY", y1) : null;
  if (!p0 || !g0 || !p1 || !g1) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var r0 = p0 * g0 / 1000, r1 = p1 * g1 / 1000;
  return {
   html: figs([
    [t("سعر " + y0, "Price " + y0), fmt(p0, 0), t("دولار/طن", "USD/t"), ""],
    [t("إنتاجية " + y0, "Yield " + y0), fmt(g0, 0), t("كجم/هكتار", "kg/ha"), ""],
    [t("إيراد الهكتار " + y0, "Revenue " + y0), fmt(r0, 0), t("دولار", "USD"), ""],
    [t("سعر " + y1, "Price " + y1), fmt(p1, 0), t("دولار/طن", "USD/t"), sgn((p1 / p0 - 1) * 100, 1) + "%"],
    [t("إنتاجية " + y1, "Yield " + y1), fmt(g1, 0), t("كجم/هكتار", "kg/ha"), sgn((g1 / g0 - 1) * 100, 1) + "%"],
    [t("إيراد الهكتار " + y1, "Revenue " + y1), fmt(r1, 0), t("دولار", "USD"), sgn((r1 / r0 - 1) * 100, 1) + "%"]
   ]),
   f: "revenue = price(USD/t) × yield(kg/ha) / 1000\n" +
      y0 + ": " + fmt(p0, 0) + " × " + fmt(g0, 0) + " / 1000 = " + fmt(r0, 0) + " USD/ha\n" +
      y1 + ": " + fmt(p1, 0) + " × " + fmt(g1, 0) + " / 1000 = " + fmt(r1, 0) + " USD/ha\n" +
      "change = " + fmt(r1, 0) + " / " + fmt(r0, 0) + " − 1 = " + sgn((r1 / r0 - 1) * 100, 1) + "%",
   as: t("الإيراد مش الربح: التكلفة (سماد، تقاوي، مية، عمالة) مش داخلة، ومفيش تعديل للتضخم لأن السعر بالدولار الجاري. الرقم بيقيس حجم الإيراد النقدي من الهكتار، مش القوة الشرائية للمزارع.",
         "Revenue is not profit: cost (fertiliser, seed, water, labour) is excluded, and there is no inflation adjustment because the price is in current dollars. The figure measures the size of cash revenue per hectare, not the farmer's purchasing power."),
   cn: t("إيراد الهكتار من القمح ارتفع من " + fmt(r0, 0) + " لـ" + fmt(r1, 0) + " دولار بين " + y0 + " و" + y1 + " (" + sgn((r1 / r0 - 1) * 100, 1) + "%)، والسعر لوحده زاد " + sgn((p1 / p0 - 1) * 100, 1) + "% والإنتاجية " + sgn((g1 / g0 - 1) * 100, 1) + "% بس. يعني الزيادة في دخل المزارع جت من السعر تقريباً كلها، والهكتار نفسه كاد يثبت، وده بيفسر ليه التوسع في المساحة بقى أهم من تحسين الأرض.",
         "Wheat revenue per hectare rose from " + fmt(r0, 0) + " to " + fmt(r1, 0) + " dollars between " + y0 + " and " + y1 + " (" + sgn((r1 / r0 - 1) * 100, 1) + "%), while price alone rose " + sgn((p1 / p0 - 1) * 100, 1) + "% and yield only " + sgn((g1 / g0 - 1) * 100, 1) + "%. Almost all of the farmer's extra income came from price, the hectare itself barely moved, which explains why expanding area outweighed improving land.")
  };
 }
});

ana({
 sec: "econ",
 t: ["كام دولار إنتاج لكل كيلوجرام كربون؟", "How many dollars of output per kilogram of carbon?"],
 s: ["قيمة الإنتاج الثابتة مقسومة على انبعاثات الزراعة، 1990 و2024", "Constant production value divided by farm emissions, 1990 and 2024"],
 inds: ["AGRI_GVA", "AGRI_GHG"],
 ex: {
  what: ["بيقسم قيمة الإنتاج الزراعي بالأسعار الثابتة على انبعاثات الزراعة، ويطلّع كام دولار إنتاج مقابل كل كيلوجرام مكافئ CO2، ويقارن 1990 بـ2024.",
         "It divides constant-price agricultural output value by farm emissions, giving dollars of output per kilogram of CO2 equivalent, and compares 1990 with 2024."],
  ana: ["زي ما تقيس كفاءة عربية: كام كيلومتر لكل لتر. هنا: كام دولار محصول لكل كيلو كربون.",
        "Like a car's kilometres per litre. Here: dollars of harvest per kilogram of carbon."],
  where: ["مؤشر قيمة الإنتاج الزراعي بالأسعار الثابتة (ألف دولار دولي 2014–2016) ومؤشر انبعاثات الزراعة (كيلو طن مكافئ CO2)، لمصر، نفس السنة.",
          "FAOSTAT constant-price agricultural production value (thousand 2014–2016 int. dollars) and farm emissions (kt CO2eq), Egypt, same year."],
  why: ["ده الرقم اللي بيقول إذا كان النمو الزراعي بيفصل نفسه عن الكربون ولا بيكبر معاه، وهو المقياس اللي بيتفاوض عليه في أي سياسة مناخ زراعية.",
        "This is the number that says whether farm growth is separating from carbon or growing with it, and it is what any agricultural climate policy negotiates over."]
 },
 run: function () {
  var y0 = 1990, y1 = 2024;
  var g0 = val("AGRI_GVA", "EGY", y0), e0 = val("AGRI_GHG", "EGY", y0);
  var g1 = val("AGRI_GVA", "EGY", y1), e1 = val("AGRI_GHG", "EGY", y1);
  if (!g0 || !e0 || !g1 || !e1) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var r0 = g0 / (e0 * 1000), r1 = g1 / (e1 * 1000);
  return {
   html: figs([
    [t("قيمة " + y0, "Value " + y0), fmt(g0 / 1e6, 1), t("مليار دولار دولي", "billion int. $"), ""],
    [t("انبعاثات " + y0, "Emissions " + y0), fmt(e0 / 1000, 1), t("مليون طن", "million t"), ""],
    [t("دولار/كجم " + y0, "USD per kg " + y0), fmt(r0, 3), "", ""],
    [t("قيمة " + y1, "Value " + y1), fmt(g1 / 1e6, 1), t("مليار دولار دولي", "billion int. $"), sgn((g1 / g0 - 1) * 100, 1) + "%"],
    [t("انبعاثات " + y1, "Emissions " + y1), fmt(e1 / 1000, 1), t("مليون طن", "million t"), sgn((e1 / e0 - 1) * 100, 1) + "%"],
    [t("دولار/كجم " + y1, "USD per kg " + y1), fmt(r1, 3), "", sgn((r1 / r0 - 1) * 100, 1) + "%"]
   ]),
   f: "USD per kg = value(1000 int. $) / (emissions(kt) × 1000)\n" +
      y0 + ": " + fmt(g0, 0) + " / (" + fmt(e0, 0) + " × 1000) = " + fmt(r0, 3) + "\n" +
      y1 + ": " + fmt(g1, 0) + " / (" + fmt(e1, 0) + " × 1000) = " + fmt(r1, 3) + "\n" +
      "change = " + fmt(r1, 3) + " / " + fmt(r0, 3) + " − 1 = " + sgn((r1 / r0 - 1) * 100, 1) + "%",
   as: t("القيمة بالأسعار الثابتة لسنة 2014–2016 عشان التضخم ما يدخلش، لكنها دولار دولي مش دولار سوق. الانبعاثات بمنهجية FAO TIER 1 ومكافئ AR5. الاتنين من مصادر فاوستات نفسها، وده ما بيمنعش إن الانبعاثات نفسها نموذج مش عدّ، وكل قيمها لمصر علامتها «تقدير».",
         "Value is at constant 2014–2016 prices so inflation stays out, though it is international dollars, not market dollars. Emissions use FAO TIER 1 with AR5 equivalents. Both come from FAOSTAT itself, which does not change the fact that the emissions are a model rather than a count, flagged as estimated for every Egyptian value."),
   cn: t("كل كيلوجرام مكافئ CO2 من الزراعة المصرية بقى بيدعم " + fmt(r1, 3) + " دولار إنتاج في " + y1 + " مقابل " + fmt(r0, 3) + " في " + y0 + "، أي " + sgn((r1 / r0 - 1) * 100, 1) + "%. القيمة زادت " + sgn((g1 / g0 - 1) * 100, 1) + "% والانبعاثات " + sgn((e1 / e0 - 1) * 100, 1) + "%، فالنمو الزراعي في الفترة دي انفصل فعلاً عن الكربون، وده الرقم اللي بيخلي التفاوض على خفض الانبعاثات ممكن من غير خسارة إنتاج.",
         "Each kilogram of CO2 equivalent from Egyptian farming now supports " + fmt(r1, 3) + " dollars of output in " + y1 + " against " + fmt(r0, 3) + " in " + y0 + ", a change of " + sgn((r1 / r0 - 1) * 100, 1) + "%. Value rose " + sgn((g1 / g0 - 1) * 100, 1) + "% and emissions " + sgn((e1 / e0 - 1) * 100, 1) + "%, so farm growth did separate from carbon over the period, which is what makes emissions cuts negotiable without losing output.")
  };
 }
});

ana({
 sec: "econ",
 t: ["سعر القمح للمزارع: نفس المحصول بأسعار مختلفة", "The farm-gate wheat price: one crop, very different prices"],
 s: ["أعلى وأقل سعر بين الدول العشر، وآخر سنة لكل دولة، وموقع مصر", "The highest and lowest price across the ten, each at its latest year, and Egypt's place"],
 inds: ["WHEAT_PP"],
 ex: {
  what: ["بيرتّب سعر المنتج للقمح بالدولار في الدول العشر، كل دولة بآخر سنة عندها، ويطلّع نسبة أعلى سعر لأقل سعر وموقع مصر.",
         "It ranks the wheat producer price in dollars across the ten, each at its own latest year, and reports the top-to-bottom ratio and Egypt's position."],
  ana: ["زي ما تلاقي نفس الكيلو طماطم بسعرين مختلفين في سوقين: الفرق مش في الطماطم، في السوق ودعمه ورسومه.",
        "Like finding the same kilo of tomatoes at two prices in two markets: the difference is the market, its support and its fees, not the tomato."],
  where: ["مؤشر سعر المنتج للقمح بالدولار للطن، لكل دولة، آخر سنة منشورة لها، من فاوستات.",
          "FAOSTAT wheat producer price in USD per tonne, per country, latest published year."],
  why: ["السعر بيدفع المزارع يزرع أو يبطل؛ ولما الأسعار تختلف بالضعف بين جيران، فالتجارة والتهريب والدعم بيتحركوا مع الفرق، مش مع الإنتاجية.",
        "Price is what makes a farmer sow or stop; when prices differ two-fold between neighbours, trade, smuggling and subsidy follow the gap, not the yield."]
 },
 run: function () {
  var rows = [];
  CTC.forEach(function (c) {
   var L = latest("WHEAT_PP", c);
   if (L && L.v) rows.push({ c: c, v: L.v, y: L.y });
  });
  if (rows.length < 4) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  rows.sort(function (a, b) { return b.v - a.v; });
  var hi = rows[0], lo = rows[rows.length - 1], eg = null, rank = 0;
  rows.forEach(function (r, i) { if (r.c === "EGY") { eg = r; rank = i + 1; } });
  var med = median(rows.map(function (r) { return r.v; }));
  var trows = rows.map(function (r, i) { return [String(i + 1), esc(cname(r.c)), fmt(r.v, 0), String(r.y)]; });
  return {
   html: figs([
    [t("أعلى سعر", "Highest price"), fmt(hi.v, 0), t("دولار/طن", "USD/t"), cname(hi.c) + " · " + hi.y],
    [t("أقل سعر", "Lowest price"), fmt(lo.v, 0), t("دولار/طن", "USD/t"), cname(lo.c) + " · " + lo.y],
    [t("النسبة بينهم", "Top ÷ bottom"), fmt(hi.v / lo.v, 2) + "×", "", ""],
    [t("وسيط العشر", "Ten-country median"), fmt(med, 0), t("دولار/طن", "USD/t"), ""],
    [t("مصر", "Egypt"), fmt(eg.v, 0), t("دولار/طن", "USD/t"), t("المرتبة ", "rank ") + rank + " / " + rows.length]
   ]) + tbl([t("#", "#"), t("الدولة", "Country"), t("السعر", "Price"), t("السنة", "Year")], trows),
   f: "ratio = " + fmt(hi.v, 0) + " / " + fmt(lo.v, 0) + " = " + fmt(hi.v / lo.v, 2) + "\nEgypt vs median = " + fmt(eg.v, 0) + " / " + fmt(med, 0) + " = " + fmt(eg.v / med, 2),
   as: t("السنوات مختلفة: من 2013 في السودان لـ2024 في أربع دول، فجزء من الفرق سنوي مش هيكلي، والسعر بالدولار الجاري بيتأثر بسعر الصرف والتضخم المحلي. ليبيا مفيهاش سعر منشور، فمش داخلة الترتيب.",
         "The years differ: from 2013 in Sudan to 2024 in four countries, so part of the gap is yearly rather than structural, and a current-dollar price carries the exchange rate and local inflation. Libya has no published price and is out of the ranking."),
   cn: t("نفس محصول القمح بيتدفع فيه من " + fmt(lo.v, 0) + " دولار للطن في " + cname(lo.c) + " لـ" + fmt(hi.v, 0) + " في " + cname(hi.c) + "، أي " + fmt(hi.v / lo.v, 2) + " مرة. مصر عند " + fmt(eg.v, 0) + " دولار (" + fmt(eg.v / med, 2) + " مرة الوسيط) وفي المرتبة " + rank + "، يعني سعرها في النص الأدنى، وده بيخلي حافز المزارع المصري أضعف من جيرانه اللي بيدفعوا أكتر.",
         "The same wheat crop fetches from " + fmt(lo.v, 0) + " dollars a tonne in " + cname(lo.c) + " to " + fmt(hi.v, 0) + " in " + cname(hi.c) + ", " + fmt(hi.v / lo.v, 2) + " times. Egypt sits at " + fmt(eg.v, 0) + " dollars (" + fmt(eg.v / med, 2) + " times the median) and ranks " + rank + ", so its price is in the lower half, which leaves its farmer with a weaker incentive than neighbours paying more.")
  };
 }
});

ana({
 sec: "econ",
 t: ["انبعاثات بعد الباب: الجزء اللي كبر أسرع من الزراعة", "Beyond the farm gate: the part that outgrew farming"],
 s: ["انبعاثات منظومة الأغذية مقابل انبعاثات الزراعة، 1990 و2024", "Agrifood systems emissions against farm emissions, 1990 and 2024"],
 inds: ["AFS_GHG", "AGRI_GHG"],
 ex: {
  what: ["بيقسم انبعاثات منظومة الأغذية كلها على انبعاثات الزراعة، ويطلّع كم مرة الجزء اللي بعد المزرعة أكبر من الجزء اللي جواها، ويقارن 1990 بـ2024.",
         "It divides total agrifood emissions by farm emissions, giving how many times the post-farm part exceeds the on-farm part, and compares 1990 with 2024."],
  ana: ["زي ما تقارن دخان المصنع بدخان العربية والثلاجة: المصنع جزء، والسلسلة كلها حاجة تانية، وكل واحد ليه جهة مسؤولة.",
        "Like comparing a factory's smoke with the truck's and the fridge's: the factory is one part, the whole chain another, and each has a different owner."],
  where: ["مؤشر انبعاثات منظومة الأغذية ومؤشر انبعاثات الزراعة، كيلو طن مكافئ CO2، لمصر، 1990 و2024.",
          "FAOSTAT agrifood systems emissions and farm emissions, kt CO2eq, Egypt, 1990 and 2024."],
  why: ["لما الجزء اللي بعد المزرعة يكبر أسرع، فسياسة المناخ الزراعية لوحدها مش هتقلل الانبعاثات، لأن النقل والتصنيع والتبريد بره إيد وزارة الزراعة.",
        "When the post-farm part grows faster, farm climate policy alone will not cut emissions, because transport, processing and cooling sit outside the agriculture ministry."]
 },
 run: function () {
  var y0 = 1990, y1 = 2024;
  var f0 = val("AGRI_GHG", "EGY", y0), a0 = val("AFS_GHG", "EGY", y0);
  var f1 = val("AGRI_GHG", "EGY", y1), a1 = val("AFS_GHG", "EGY", y1);
  if (!f0 || !a0 || !f1 || !a1) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var r0 = a0 / f0, r1 = a1 / f1;
  var off0 = a0 - f0, off1 = a1 - f1;
  return {
   html: figs([
    [t("زراعة " + y0, "Farm " + y0), fmt(f0 / 1000, 1), t("مليون طن", "million t"), ""],
    [t("منظومة " + y0, "System " + y0), fmt(a0 / 1000, 1), t("مليون طن", "million t"), fmt(r0, 2) + "×"],
    [t("خارج المزرعة " + y0, "Beyond farm " + y0), fmt(off0 / 1000, 1), t("مليون طن", "million t"), ""],
    [t("زراعة " + y1, "Farm " + y1), fmt(f1 / 1000, 1), t("مليون طن", "million t"), sgn((f1 / f0 - 1) * 100, 1) + "%"],
    [t("منظومة " + y1, "System " + y1), fmt(a1 / 1000, 1), t("مليون طن", "million t"), sgn((a1 / a0 - 1) * 100, 1) + "%"],
    [t("خارج المزرعة " + y1, "Beyond farm " + y1), fmt(off1 / 1000, 1), t("مليون طن", "million t"), fmt(r1, 2) + "×"],
    [t("نمو الخارج", "Off-farm growth"), sgn((off1 / off0 - 1) * 100, 1), "%", t("مقابل ", "against ") + sgn((f1 / f0 - 1) * 100, 1) + "% " + t("للزراعة", "for farming")]
   ]),
   f: "ratio = agrifood / farm\n" + y0 + ": " + fmt(a0, 0) + " / " + fmt(f0, 0) + " = " + fmt(r0, 2) + "\n" +
      y1 + ": " + fmt(a1, 0) + " / " + fmt(f1, 0) + " = " + fmt(r1, 2) + "\n" +
      "off-farm(" + y1 + ") = " + fmt(a1, 0) + " − " + fmt(f1, 0) + " = " + fmt(off1, 0) + " kt",
   as: t("منظومة الأغذية في فاوستات بتشمل الزراعة والنقل والتصنيع والتعبئة والتبريد والطبخ والهدر، فالفرق بين الرقمين هو تقدير للجزء اللي بعد الباب مش قياس مباشر لكل مرحلة. الاتنين من نفس الجدول ونفس الوحدة ونفس المنهج.",
         "FAOSTAT's agrifood system covers farming, transport, processing, packaging, cooling, cooking and waste, so the difference between the two figures is an estimate of the post-farm part, not a direct measure of each stage. Both come from the same dataset, unit and method."),
   cn: t("الجزء اللي بعد المزرعة كبر من " + fmt(off0 / 1000, 1) + " لـ" + fmt(off1 / 1000, 1) + " مليون طن (" + sgn((off1 / off0 - 1) * 100, 1) + "%)، بينما الزراعة نفسها كبرت " + sgn((f1 / f0 - 1) * 100, 1) + "% بس، فنسبة المنظومة للزراعة ارتفعت من " + fmt(r0, 2) + "× لـ" + fmt(r1, 2) + "×. يعني مركز الثقل في انبعاثات الغذاء المصري اتحرك بره الحقل، وأي خطة بتتكلم عن الزراعة بس بتحط إيدها على أقل من نص المشكلة.",
         "The post-farm part grew from " + fmt(off0 / 1000, 1) + " to " + fmt(off1 / 1000, 1) + " million tonnes (" + sgn((off1 / off0 - 1) * 100, 1) + "%), while farming itself grew only " + sgn((f1 / f0 - 1) * 100, 1) + "%, so the system-to-farm ratio rose from " + fmt(r0, 2) + "× to " + fmt(r1, 2) + "×. The weight of Egypt's food emissions has moved off the field, and any plan that speaks of farming alone handles less than half the problem.")
  };
 }
});

ana({
 sec: "econ",
 t: ["انبعاثات منظومة الأغذية لكل فرد: مصر في آخر المجموعة", "Agrifood emissions per person: Egypt at the bottom of the group"],
 s: ["انبعاثات المنظومة مقسومة على السكان، آخر سنة، لكل دولة", "System emissions divided by population, latest year, per country"],
 inds: ["AFS_GHG", "POP"],
 ex: {
  what: ["بيقسم انبعاثات منظومة الأغذية على عدد السكان في كل دولة، ويطلّع نصيب الفرد بالطن، ويرتّب الدول العشر.",
         "It divides agrifood emissions by population in each country, giving tonnes per person, and ranks the ten."],
  ana: ["زي ما تحسب فاتورة كهرباء البيت على عدد ساكنينه: بيت كبير بأربعة أفراد ممكن يكون أنضف للفرد من شقة صغيرة بواحد.",
        "Like splitting a household's electricity bill across residents: a large home with four people can be cleaner per person than a small flat with one."],
  where: ["مؤشر انبعاثات منظومة الأغذية (كيلو طن مكافئ CO2) ومؤشر السكان (ألف نسمة)، لكل دولة، آخر سنة، من فاوستات.",
          "FAOSTAT agrifood emissions (kt CO2eq) and population (thousands), per country, latest year."],
  why: ["نصيب الفرد هو اللي بيتقارن في مفاوضات المناخ، والفرق بين دول المجموعة بيقول مين عنده مساحة يقلل من غير ما يمس غذاء الناس.",
        "Per-person figures are what climate negotiations compare, and the spread across the group shows who has room to cut without touching people's food."]
 },
 run: function () {
  var rows = [];
  CTC.forEach(function (c) {
   var e = latest("AFS_GHG", c), p = latest("POP", c);
   if (!e || !p || !e.v || !p.v) return;
   rows.push({ c: c, per: e.v * 1000 / (p.v * 1000), y: e.y, e: e.v, p: p.v });
  });
  if (rows.length < 4) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  rows.sort(function (a, b) { return b.per - a.per; });
  var hi = rows[0], lo = rows[rows.length - 1], eg = null, rank = 0;
  rows.forEach(function (r, i) { if (r.c === "EGY") { eg = r; rank = i + 1; } });
  var trows = rows.map(function (r) { return [esc(cname(r.c)), fmt(r.per, 2), fmt(r.e / 1000, 1), fmt(r.p / 1000, 1)]; });
  return {
   html: figs([
    [t("أعلى نصيب", "Highest per person"), fmt(hi.per, 2), t("طن/فرد", "t per person"), cname(hi.c)],
    [t("أقل نصيب", "Lowest per person"), fmt(lo.per, 2), t("طن/فرد", "t per person"), cname(lo.c)],
    [t("النسبة بينهم", "Top ÷ bottom"), fmt(hi.per / lo.per, 1) + "×", "", ""],
    [t("مصر", "Egypt"), fmt(eg.per, 2), t("طن/فرد", "t per person"), t("المرتبة ", "rank ") + rank + " / " + rows.length],
    [t("متوسط العشر", "Ten-country mean"), fmt(sum(rows.map(function (r) { return r.per; })) / rows.length, 2), t("طن/فرد", "t per person"), ""]
   ]) + tbl([t("الدولة", "Country"), t("طن/فرد", "t per person"), t("مليون طن", "million t"), t("مليون نسمة", "million people")], trows),
   f: "per person = emissions(kt) × 1000 / (population(1000) × 1000)\n" +
      "Egypt = " + fmt(eg.e, 0) + " × 1000 / (" + fmt(eg.p, 0) + " × 1000) = " + fmt(eg.per, 2) + " t",
   as: t("الرقم بيقيس الانبعاثات المرتبطة بمنظومة الغذاء داخل البلد، مش الانبعاثات اللي بتتسبب في أكل البلد: جزء من الغذاء مستورد، وانبعاثاته محسوبة في بلد المنشأ. فمصر بتبان منخفضة للفرد مع إنها بتستورد نسبة كبيرة من قمحها.",
         "The figure counts emissions from the food system inside the country, not the emissions behind the country's food: part of the food is imported and its emissions are counted where it was produced. Egypt therefore looks low per person even while importing a large share of its wheat."),
   cn: t("نصيب الفرد من انبعاثات منظومة الأغذية بيتفاوت " + fmt(hi.per / lo.per, 1) + " مرة بين " + cname(hi.c) + " (" + fmt(hi.per, 2) + " طن) و" + cname(lo.c) + " (" + fmt(lo.per, 2) + " طن). مصر في المرتبة " + rank + " بـ" + fmt(eg.per, 2) + " طن للفرد، يعني أقل من متوسط المجموعة، لكن الرقم مش بيعكس الانبعاثات اللي اتصرفت في بلد تاني عشان تنتج القمح المستورد.",
         "Agrifood emissions per person vary " + fmt(hi.per / lo.per, 1) + "-fold between " + cname(hi.c) + " (" + fmt(hi.per, 2) + " tonnes) and " + cname(lo.c) + " (" + fmt(lo.per, 2) + " tonnes). Egypt ranks " + rank + " at " + fmt(eg.per, 2) + " tonnes per person, below the group average, but the figure does not carry the emissions spent elsewhere to grow the wheat it imports.")
  };
 }
});
