/* ============================================================================
   Analyses 38–49: food security and trade
   ========================================================================== */
sec("security", "الأمن الغذائي والتجارة", "Food security and trade");

ana({
 sec: "security",
 t: ["نقص التغذية: النسبة والعدد", "Undernourishment: the share and the count"],
 s: ["آخر متوسط ثلاث سنوات مقابل أول متوسط، والناس بالمليون", "The latest three-year average against the first, and the people in millions"],
 inds: ["UNDERNOUR", "UNDERNOUR_N"],
 ex: {
  what: ["بيقارن نسبة نقص التغذية في مصر في أول متوسط ثلاث سنوات بآخر متوسط، ويطلّع عدد الناس في آخر فترة.",
         "It compares Egypt's undernourishment share in the first three-year average with the latest, and reports the number of people in the latest window."],
  ana: ["زي ما تتبع حي على مدى تلات سنين وتقول كام بيت فيه مش لاقي سعرات كفاية، وكام واحد ده بالعدد.",
        "Like following a neighbourhood over three years and saying how many households cannot get enough calories, and how many people that is."],
  where: ["مؤشرا نسبة نقص التغذية وعدد من يعانون نقص التغذية من مؤشرات الأمن الغذائي بفاوستات، متوسط ثلاث سنوات.",
          "The prevalence and the headcount of undernourishment from FAOSTAT's food security suite, both three-year averages."],
  why: ["النسبة لوحدها ممكن تخفي حجم المشكلة في بلد سكانه بيكبروا، والعدد لوحده مش بيقول قد إيه من السكان.",
        "The share alone can hide the size of the problem where population grows, and the count alone does not say what portion of the population it is."]
 },
 run: function () {
  var a = earliest("UNDERNOUR", "EGY"), b = latest("UNDERNOUR", "EGY");
  var an = val("UNDERNOUR_N", "EGY", a.y), bn = val("UNDERNOUR_N", "EGY", b.y);
  var g = chg("UNDERNOUR", "EGY", 0, 9999);
  return {
   html: figs([
    [t("النسبة " + ylabel("UNDERNOUR", a.y), "Share " + ylabel("UNDERNOUR", a.y)), pct(a.v, 1), "", an === null ? "" : fmt(an, 1) + " " + t("مليون", "million")],
    [t("النسبة " + ylabel("UNDERNOUR", b.y), "Share " + ylabel("UNDERNOUR", b.y)), pct(b.v, 1), "", bn === null ? "" : fmt(bn, 1) + " " + t("مليون", "million")],
    [t("التغير", "Change"), sgn(b.v - a.v, 1), t("نقطة مئوية", "percentage points"), pct(g.pct, 1)],
    [t("تغير العدد", "Change in the count"), an !== null && bn !== null ? sgn(bn - an, 1) : "—", t("مليون نسمة", "million people"), ""]
   ]),
   f: "change = share(latest window) − share(first window)\nheadcount change = people(latest) − people(first)",
   as: t("كل رقم متوسط ثلاث سنوات، فالنافذة اللي تنتهي في " + b.y + " بتغطي " + (b.y - 2) + "–" + b.y + ". الأرقام تقديرات بحدود ثقة، والفرق الصغير بين نافذتين ممكن يكون داخل حدود الثقة.",
         "Each value is a three-year average, so the window ending in " + b.y + " covers " + (b.y - 2) + "–" + b.y + ". The values are estimates with confidence bounds, and a small difference between two windows can sit inside those bounds."),
   cn: t("نسبة نقص التغذية " + pct(a.v, 1) + " في " + ylabel("UNDERNOUR", a.y) + " و" + pct(b.v, 1) + " في " + ylabel("UNDERNOUR", b.y) + "، والعدد " + (an === null || bn === null ? "غير متاح" : fmt(an, 1) + " إلى " + fmt(bn, 1) + " مليون") + ".",
         "Undernourishment was " + pct(a.v, 1) + " in " + ylabel("UNDERNOUR", a.y) + " and " + pct(b.v, 1) + " in " + ylabel("UNDERNOUR", b.y) + ", with the count moving from " + (an === null || bn === null ? "unavailable" : fmt(an, 1) + " to " + fmt(bn, 1) + " million") + ".")
  };
 }
});

ana({
 sec: "security",
 t: ["انعدام الأمن الغذائي الشديد", "Severe food insecurity"],
 s: ["المستوى والتغير منذ أول سنة متاحة، والفرق عن المتوسط", "Level, change since the first available year, and the gap to the moderate measure"],
 inds: ["SEV_FI", "MODSEV_FI"],
 ex: {
  what: ["بيقيس نسبة البالغين اللي مروا بانعدام أمن غذائي شديد، ويقارنها بأول سنة متاحة، ويطلّع الفرق بينها وبين المقياس الأوسع (متوسط أو شديد).",
         "It measures the share of adults who experienced severe food insecurity, compares it with the first available year, and reports the gap to the broader moderate-or-severe measure."],
  ana: ["زي ما تسأل الناس سؤالين: هل نمت جعان؟ وهل أكلت أقل من اللي محتاجه؟ الفرق بين الإجابتين هو الطبقة اللي لسه بتقاوم.",
        "Like asking people two questions: did you sleep hungry, and did you eat less than you needed? The difference between the answers is the layer still coping."],
  where: ["مؤشرا انعدام الأمن الغذائي الشديد والمتوسط أو الشديد من مؤشرات الأمن الغذائي بفاوستات، متوسط ثلاث سنوات، من 2016.",
          "FAOSTAT's severe and moderate-or-severe food insecurity indicators, three-year averages, from 2016."],
  why: ["انعدام الأمن الشديد بيقيس تجربة الجوع نفسها، وبيتحرك أسرع مع الأزمات من مؤشر نقص التغذية المحسوب.",
        "Severe food insecurity measures the experience of hunger itself and moves faster with crises than the calculated undernourishment measure."]
 },
 run: function () {
  var a = earliest("SEV_FI", "EGY"), b = latest("SEV_FI", "EGY");
  var mv = val("MODSEV_FI", "EGY", b.y);
  var g = chg("SEV_FI", "EGY", 0, 9999);
  return {
   html: figs([
    [t("شديد " + ylabel("SEV_FI", a.y), "Severe " + ylabel("SEV_FI", a.y)), pct(a.v, 1), "", ""],
    [t("شديد " + ylabel("SEV_FI", b.y), "Severe " + ylabel("SEV_FI", b.y)), pct(b.v, 1), "", sgn(b.v - a.v, 1)],
    [t("متوسط أو شديد " + ylabel("MODSEV_FI", b.y), "Moderate or severe " + ylabel("MODSEV_FI", b.y)), mv === null ? "—" : pct(mv, 1), "", mv === null ? "" : t("الفرق ", "gap ") + fmt(mv - b.v, 1)],
    [t("التغير من " + a.y, "Change since " + a.y), pct(g.pct, 1), "", ""]
   ]),
   f: "moderate only = moderate or severe − severe",
   as: t("السلسلة بتبدأ من 2016 لأن المسح العالمي اللي بتعتمد عليه بدأ بعد كده، ومفيش أرقام قبلها في هذه اللقطة. كل قيمة متوسط ثلاث سنوات.",
         "The series starts in 2016 because the global survey behind it starts then, so nothing earlier is in this snapshot. Every value is a three-year average."),
   cn: t("انعدام الأمن الغذائي الشديد " + pct(a.v, 1) + " في " + ylabel("SEV_FI", a.y) + " و" + pct(b.v, 1) + " في " + ylabel("SEV_FI", b.y) + (mv === null ? "" : "، والمتوسط أو الشديد " + pct(mv, 1)) + ".",
         "Severe food insecurity was " + pct(a.v, 1) + " in " + ylabel("SEV_FI", a.y) + " and " + pct(b.v, 1) + " in " + ylabel("SEV_FI", b.y) + (mv === null ? "" : ", with moderate or severe at " + pct(mv, 1)) + ".")
  };
 }
});

ana({
 sec: "security",
 t: ["اعتماد مصر على القمح المستورد", "Egypt's dependence on imported wheat"],
 s: ["الواردات كنسبة من القمح المتاح للاستخدام، آخر سنة مقابل 2010", "Imports as a share of wheat available for use, latest year against 2010"],
 inds: ["WHEAT_IMP", "WHEAT_SUP"],
 ex: {
  what: ["بيقسم كمية القمح المستورد على كمية القمح المتاحة للاستخدام في البلد، ويطلّع نسبة الاعتماد على الخارج.",
         "It divides imported wheat by the wheat available for use in the country, giving the share that comes from outside."],
  ana: ["زي ما تحسب نسبة الدقيق اللي جاي من بره من إجمالي الدقيق اللي دخل المطبخ: النسبة بتقول قد إيه البيت معلّق على السوق.",
        "Like computing the share of flour brought from outside out of all flour that entered the kitchen: the share says how far the household depends on the market."],
  where: ["مؤشرا كمية الواردات والكمية المتاحة للاستخدام لبند القمح ومنتجاته، من الموازين الغذائية بفاوستات، بألف طن، لنفس السنة.",
          "The import quantity and domestic supply indicators for wheat and products from FAOSTAT's balance sheets, thousand tonnes, same year."],
  why: ["الرقم ده هو أهم مؤشر أمن غذائي لمصر: بيقول قد إيه من رغيف العيش بيعتمد على شحنات من الخارج.",
        "This is the key food-security number for Egypt: it says how much of the bread depends on shipments from abroad."]
 },
 run: function () {
  var y = Math.min(latest("WHEAT_IMP", "EGY").y, latest("WHEAT_SUP", "EGY").y);
  var imp = val("WHEAT_IMP", "EGY", y), sup = val("WHEAT_SUP", "EGY", y);
  var imp0 = val("WHEAT_IMP", "EGY", 2010), sup0 = val("WHEAT_SUP", "EGY", 2010);
  if (!imp || !sup) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var e = rankOf("WHEAT_IMP", "EGY");
  return {
   html: figs([
    [t("النسبة " + y, "Share " + y), pct(imp / sup * 100, 1), "", ""],
    [t("النسبة 2010", "Share 2010"), imp0 && sup0 ? pct(imp0 / sup0 * 100, 1) : "—", "", ""],
    [t("واردات " + y, "Imports " + y), fmt(imp, 0), t("ألف طن", "1000 t"), ""],
    [t("متاح للاستخدام " + y, "Available " + y), fmt(sup, 0), t("ألف طن", "1000 t"), ""],
    [t("ترتيب مصر في الواردات", "Egypt's import rank"), e.rank + " / " + CTC.length, "", t("بآخر سنة لكل دولة", "each at its latest year")]
   ]),
   f: "import dependence % = wheat imports (1000 t) / wheat domestic supply (1000 t) × 100",
   as: t("المتاح للاستخدام = الإنتاج + الواردات − الصادرات + تغير المخزون، فهو مش استهلاك. والنسبة دي مش «نسبة الاستيراد الرسمية» اللي الفاو بتنشرها لبعض البنود، لكنها محسوبة من رقمين منشورين بنفس الوحدة.",
         "Domestic supply equals production plus imports minus exports plus stock change, so it is not consumption. This is not FAO's published import-dependency ratio for some items, but a ratio computed from two published figures in the same unit."),
   cn: t("في " + y + " كانت الواردات " + pct(imp / sup * 100, 1) + " من القمح المتاح في مصر" + (imp0 && sup0 ? "، مقابل " + pct(imp0 / sup0 * 100, 1) + " في 2010" : "") + ".",
         "In " + y + " imports were " + pct(imp / sup * 100, 1) + " of the wheat available in Egypt" + (imp0 && sup0 ? ", against " + pct(imp0 / sup0 * 100, 1) + " in 2010" : "") + ".")
  };
 }
});

ana({
 sec: "security",
 t: ["اعتماد الحبوب كلها على الاستيراد", "Cereal dependence on imports"],
 s: ["واردات الحبوب كنسبة من الحبوب المتاحة، آخر سنة مقابل 2010", "Cereal imports as a share of cereals available, latest year against 2010"],
 inds: ["CEREAL_IMP", "CEREAL_SUP"],
 ex: {
  what: ["بيقسم واردات الحبوب بكل أنواعها على الحبوب المتاحة للاستخدام في البلد.",
         "It divides imports of all cereals by the cereals available for use in the country."],
  ana: ["زي ما تحسب نسبة الغلال اللي جاية من بره من إجمالي الغلال اللي بتتوزع في البلد.",
        "Like computing the share of grain coming from outside out of all grain distributed in the country."],
  where: ["مؤشرا كمية واردات الحبوب والكمية المتاحة للاستخدام، من الموازين الغذائية بفاوستات، بألف طن.",
          "The cereal import quantity and domestic supply indicators from FAOSTAT's balance sheets, thousand tonnes."],
  why: ["الحبوب أوسع من القمح: بتشمل الأرز والذرة، فالنسبة دي بتقول الاعتماد الكلي على الخارج مش على محصول واحد.",
        "Cereals are wider than wheat: they include rice and maize, so this share measures total exposure rather than one crop."]
 },
 run: function () {
  var y = Math.min(latest("CEREAL_IMP", "EGY").y, latest("CEREAL_SUP", "EGY").y);
  var imp = val("CEREAL_IMP", "EGY", y), sup = val("CEREAL_SUP", "EGY", y);
  var imp0 = val("CEREAL_IMP", "EGY", 2010), sup0 = val("CEREAL_SUP", "EGY", 2010);
  if (!imp || !sup) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("النسبة " + y, "Share " + y), pct(imp / sup * 100, 1), "", ""],
    [t("النسبة 2010", "Share 2010"), imp0 && sup0 ? pct(imp0 / sup0 * 100, 1) : "—", "", ""],
    [t("واردات الحبوب " + y, "Cereal imports " + y), fmt(imp, 0), t("ألف طن", "1000 t"), ""],
    [t("الحبوب المتاحة " + y, "Cereals available " + y), fmt(sup, 0), t("ألف طن", "1000 t"), ""]
   ]),
   f: "share % = cereal imports / cereal domestic supply × 100",
   as: t("البند «الحبوب» في الموازين الغذائية إجمالي، فمايتجمعش مع القمح والذرة والأرز تاني. الرقم بيقيس الحجم مش القيمة ولا السعر.",
         "The “cereals” item in the balance sheets is an aggregate, so it is not added to wheat, maize and rice again. The figure measures volume, not value or price."),
   cn: t("واردات الحبوب " + pct(imp / sup * 100, 1) + " من المتاح في " + y + (imp0 && sup0 ? "، مقابل " + pct(imp0 / sup0 * 100, 1) + " في 2010" : "") + ".",
         "Cereal imports were " + pct(imp / sup * 100, 1) + " of availability in " + y + (imp0 && sup0 ? ", against " + pct(imp0 / sup0 * 100, 1) + " in 2010" : "") + ".")
  };
 }
});

ana({
 sec: "security",
 t: ["القمح المستورد لكل فرد", "Imported wheat per person"],
 s: ["الواردات مقسومة على السكان، 2010 مقابل آخر سنة", "Imports divided by population, 2010 against the latest year"],
 inds: ["WHEAT_IMP", "POP"],
 ex: {
  what: ["بيحوّل كمية القمح المستورد إلى كيلوجرام لكل فرد في السنة.",
         "It turns imported wheat into kilograms per person per year."],
  ana: ["زي ما تقسم شكاير الدقيق اللي جت من بره على عدد أفراد البيت، وتشوف نصيب كل واحد.",
        "Like dividing the flour sacks that came from outside among household members to see each one's share."],
  where: ["مؤشر كمية واردات القمح بألف طن ومؤشر السكان بالآلاف، من فاوستات، لنفس السنة.",
          "The wheat import quantity indicator in thousand tonnes and population in thousands, from FAOSTAT, same year."],
  why: ["بيحول رقم الاستيراد الكبير لحاجة ملموسة: كام كيلو في السنة لكل واحد في البلد جاي من بره.",
        "It turns a large import figure into something tangible: how many kilos a year per person comes from abroad."]
 },
 run: function () {
  function per(y) { var i = val("WHEAT_IMP", "EGY", y), p = val("POP", "EGY", y); return i && p ? i / p : null; }
  var a = 2010, b = Math.min(latest("WHEAT_IMP", "EGY").y, latest("POP", "EGY").y);
  var pa = per(a), pb = per(b);
  if (pa === null || pb === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("كجم/فرد " + a, "kg/person " + a), fmt(pa, 0), "", ""],
    [t("كجم/فرد " + b, "kg/person " + b), fmt(pb, 0), "", sgn(pb - pa, 0)],
    [t("التغير", "Change"), pct((pb - pa) / pa * 100, 1), "", ""],
    [t("الواردات " + b, "Imports " + b), fmt(val("WHEAT_IMP", "EGY", b), 0), t("ألف طن", "1000 t"), ""]
   ]),
   f: "imported wheat per person (kg/year) = imports (1000 t) / population (1000 people)",
   as: t("الواردات كمية خام، منها ما بيروح للعلف والبذار والهدر، فالنصيب مش نصيب أكل. وسلسلة الواردات كلها علامتها عند الفاو «مُقدَّرة من جهة مستلمة»، فراجعها قبل ما تبني عليها قراراً.",
         "Imports are a raw quantity that includes feed, seed and waste, so the share is not what people eat. The whole import series carries FAO's “imputed by a receiving agency” flag, so check it before building a decision on it."),
   cn: t("القمح المستورد لكل فرد " + fmt(pa, 0) + " كجم في " + a + " و" + fmt(pb, 0) + " كجم في " + b + " (" + pct((pb - pa) / pa * 100, 1) + ").",
         "Imported wheat per person was " + fmt(pa, 0) + " kg in " + a + " and " + fmt(pb, 0) + " kg in " + b + " (" + pct((pb - pa) / pa * 100, 1) + ").")
  };
 }
});

ana({
 sec: "security",
 t: ["الاكتفاء الذاتي من القمح", "Wheat self-sufficiency"],
 s: ["الإنتاج مقسوماً على المتاح للاستخدام، آخر سنة مقابل 2010", "Production over domestic supply, latest year against 2010"],
 inds: ["WHEAT_P", "WHEAT_SUP"],
 ex: {
  what: ["بيقسم محصول القمح المحلي على كمية القمح المتاحة للاستخدام في البلد، ويطلّع نسبة الاكتفاء الذاتي.",
         "It divides the domestic wheat harvest by the wheat available for use in the country, giving the self-sufficiency ratio."],
  ana: ["زي ما تحسب نسبة الخضار اللي جاية من جنينة البيت من إجمالي الخضار اللي بتدخل المطبخ.",
        "Like computing the share of vegetables from the household's own garden out of all vegetables entering the kitchen."],
  where: ["مؤشر إنتاج القمح بالطن ومؤشر الكمية المتاحة للاستخدام بألف طن، من فاوستات، لنفس السنة.",
          "The wheat production indicator in tonnes and domestic supply in thousand tonnes, from FAOSTAT, same year."],
  why: ["نسبة الاكتفاء بتقول قد إيه البلد بيغطي استهلاكه من أرضه، وهي الرقم اللي بيتناقش في أي سياسة قمح.",
        "The self-sufficiency ratio says how much of its use a country covers from its own land, and it is the number wheat policy argues about."]
 },
 run: function () {
  var y = Math.min(latest("WHEAT_P", "EGY").y, latest("WHEAT_SUP", "EGY").y);
  var p = val("WHEAT_P", "EGY", y) / 1000, s = val("WHEAT_SUP", "EGY", y);
  var p0 = val("WHEAT_P", "EGY", 2010) / 1000, s0 = val("WHEAT_SUP", "EGY", 2010);
  if (!s) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("الاكتفاء " + y, "Self-sufficiency " + y), pct(p / s * 100, 1), "", ""],
    [t("الاكتفاء 2010", "Self-sufficiency 2010"), s0 ? pct(p0 / s0 * 100, 1) : "—", "", ""],
    [t("الإنتاج " + y, "Production " + y), fmt(p, 0), t("ألف طن", "1000 t"), ""],
    [t("المتاح " + y, "Available " + y), fmt(s, 0), t("ألف طن", "1000 t"), ""]
   ]),
   f: "self-sufficiency % = wheat production (t) / 1000 / wheat domestic supply (1000 t) × 100",
   as: t("الإنتاج بالطن والمتاح بالألف طن، فاتحول الإنتاج لنفس الوحدة قبل القسمة. المتاح بيشمل تغير المخزون، فالنسبة بتتأثر بالمخزون مش بالإنتاج والاستيراد بس.",
         "Production is in tonnes and supply in thousand tonnes, so production is converted before dividing. Supply includes stock change, so the ratio is affected by stocks, not only by harvest and imports."),
   cn: t("نسبة الاكتفاء الذاتي من القمح " + pct(p / s * 100, 1) + " في " + y + (s0 ? "، مقابل " + pct(p0 / s0 * 100, 1) + " في 2010" : "") + ".",
         "Wheat self-sufficiency was " + pct(p / s * 100, 1) + " in " + y + (s0 ? ", against " + pct(p0 / s0 * 100, 1) + " in 2010" : "") + ".")
  };
 }
});

ana({
 sec: "security",
 t: ["الفجوة بين اللي بيتزرع واللي بيتستخدم", "The gap between what is grown and what is used"],
 s: ["المتاح للاستخدام ناقص الإنتاج، بألف طن، آخر سنة", "Domestic supply minus production, thousand tonnes, latest year"],
 inds: ["WHEAT_SUP", "WHEAT_P"],
 ex: {
  what: ["بيطرح محصول القمح المحلي من كمية القمح المتاحة للاستخدام، ويطلّع الفجوة بالكمية.",
         "It subtracts the domestic wheat harvest from the wheat available for use and reports the gap in volume."],
  ana: ["زي ما تطرح اللي طلع من الجنينة من اللي دخل المطبخ: الفرق هو اللي اتشرى من بره، مع تعديل المخزون.",
        "Like subtracting what the garden produced from what entered the kitchen: the difference is what was bought outside, adjusted for stocks."],
  where: ["مؤشرا الكمية المتاحة للاستخدام والإنتاج، من فاوستات، لنفس السنة.",
          "The domestic supply and production indicators from FAOSTAT, same year."],
  why: ["الرقم بيقول حجم الاعتماد بالكمية مش بالنسبة، وده اللي بيتحول لشحنات وعقود واستهلاك مخزون.",
        "The figure says the size of the dependence in volume rather than share, which is what turns into shipments, contracts and stock drawdown."]
 },
 run: function () {
  var y = Math.min(latest("WHEAT_SUP", "EGY").y, latest("WHEAT_P", "EGY").y);
  var s = val("WHEAT_SUP", "EGY", y), p = val("WHEAT_P", "EGY", y) / 1000;
  var s0 = val("WHEAT_SUP", "EGY", 2010), p0 = val("WHEAT_P", "EGY", 2010) / 1000;
  if (!s) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("الفجوة " + y, "Gap " + y), fmt(s - p, 0), t("ألف طن", "1000 t"), ""],
    [t("الفجوة 2010", "Gap 2010"), fmt(s0 - p0, 0), t("ألف طن", "1000 t"), sgn((s - p) - (s0 - p0), 0)],
    [t("المتاح " + y, "Available " + y), fmt(s, 0), t("ألف طن", "1000 t"), ""],
    [t("الإنتاج " + y, "Production " + y), fmt(p, 0), t("ألف طن", "1000 t"), ""]
   ]),
   f: "gap = domestic supply (1000 t) − production (t) / 1000",
   as: t("الفجوة مش صافي واردات بالضبط: المتاح = الإنتاج + الواردات − الصادرات + تغير المخزون، فالفجوة = صافي الواردات ناقص تغير المخزون. الرقم بيوصف الحجم، ومابيفصلش بين المصدرين.",
         "The gap is not net imports exactly: supply equals production plus imports minus exports plus stock change, so the gap equals net imports minus stock change. The figure describes the size and does not separate the two sources."),
   cn: t("في " + y + " كان المتاح من القمح يزيد على المحصول المحلي بـ" + fmt(s - p, 0) + " ألف طن، مقابل " + fmt(s0 - p0, 0) + " ألف طن في 2010.",
         "In " + y + " wheat available exceeded the domestic harvest by " + fmt(s - p, 0) + " thousand tonnes, against " + fmt(s0 - p0, 0) + " thousand tonnes in 2010.")
  };
 }
});

ana({
 sec: "security",
 t: ["الاعتماد على الاستيراد في الدول العشر", "Import dependence across the ten countries"],
 s: ["واردات القمح كنسبة من المتاح، آخر سنة لكل دولة", "Wheat imports as a share of availability, latest year per country"],
 inds: ["WHEAT_IMP", "WHEAT_SUP"],
 ex: {
  what: ["بيحسب نسبة اعتماد كل دولة من الدول العشر على القمح المستورد، ويحط مصر في الترتيب.",
         "It computes each of the ten countries' wheat import dependence and ranks Egypt among them."],
  ana: ["زي ما تقارن عشر بيوت في نسبة الدقيق الجاي من بره: كل بيت بآخر سنة عنده.",
        "Like comparing ten households on the share of flour bought outside, each at its latest year."],
  where: ["مؤشرا الواردات والكمية المتاحة للاستخدام لبند القمح، من فاوستات، لكل دولة بآخر سنة متاحة.",
          "The wheat import and domestic supply indicators from FAOSTAT, each country at its latest available year."],
  why: ["المقارنة بتقول هل الاعتماد المصري شاذ إقليمياً ولا هو نمط المنطقة كلها، وده بيفرق في تفسير الرقم.",
        "The comparison says whether Egypt's dependence is unusual regionally or the regional pattern, which changes how the number reads."]
 },
 run: function () {
  var rows = [];
  CTC.forEach(function (c) {
   var i = latest("WHEAT_IMP", c), s = latest("WHEAT_SUP", c);
   if (i && s && s.v > 0) rows.push({ c: c, y: Math.min(i.y, s.y), v: i.v / s.v * 100 });
  });
  rows.sort(function (a, b) { return b.v - a.v; });
  var e = null; rows.forEach(function (r) { if (r.c === "EGY") e = r; });
  if (!e) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var rank = rows.indexOf(e) + 1;
  return {
   html: figs([
    [t("مصر", "Egypt"), pct(e.v, 1), "", String(e.y)],
    [t("الترتيب", "Rank"), rank + " / " + rows.length, "", t("الأعلى أولاً", "highest first")],
    [t("أعلى دولة", "Highest"), pct(rows[0].v, 1), "", cname(rows[0].c)],
    [t("أقل دولة", "Lowest"), pct(rows[rows.length - 1].v, 1), "", cname(rows[rows.length - 1].c)]
   ]) + tbl([t("الدولة", "Country"), t("السنة", "Year"), t("الاعتماد", "Dependence")],
    rows.map(function (r) { return [esc(cname(r.c)), String(r.y), pct(r.v, 1)]; })),
   f: "dependence % = wheat imports / wheat domestic supply × 100",
   as: t("النسبة على المتاح، وممكن تتجاوز 100% لو البلد أعاد تصدير أو بنى مخزوناً في نفس السنة. كل دولة بسنتها، فالترتيب تقريبي.",
         "The ratio is over domestic supply and can exceed 100% if a country re-exports or builds stocks in the same year. Each country is at its own year, so the ranking is approximate."),
   cn: t("اعتماد مصر على القمح المستورد " + pct(e.v, 1) + " في " + e.y + "، وهي المرتبة " + rank + " من " + rows.length + "، وأعلى دولة " + cname(rows[0].c) + " بـ" + pct(rows[0].v, 1) + ".",
         "Egypt's wheat import dependence is " + pct(e.v, 1) + " in " + e.y + ", rank " + rank + " of " + rows.length + ", with the highest in " + cname(rows[0].c) + " at " + pct(rows[0].v, 1) + ".")
  };
 }
});

ana({
 sec: "security",
 t: ["أكبر قفزة في واردات القمح", "The biggest jump in wheat imports"],
 s: ["أكبر تغير سنة عن سنة، مع تنبيه على القيم المتطابقة", "The largest year-on-year change, with a flag on identical values"],
 inds: ["WHEAT_IMP"],
 ex: {
  what: ["بيدور على أكبر تغير سنة عن سنة في سلسلة واردات القمح المصرية، ويطلّع السنتين والكمية، وبيشاور على أي سنتين لهم نفس الرقم بالظبط.",
         "It finds the largest year-on-year change in Egypt's wheat imports, reports the two years and the volume, and flags any two consecutive years with exactly the same value."],
  ana: ["زي ما تشوف في كشف حساب حركة كبيرة غير معتادة، وتلاحظ إن شهرين ورا بعض فيهم نفس الرقم بالظبط — ده يستاهل مراجعة.",
        "Like spotting an unusually large movement in a bank statement and noticing two consecutive months carry exactly the same figure, which is worth checking."],
  where: ["مؤشر كمية واردات القمح ومنتجاته من الموازين الغذائية بفاوستات، بألف طن، لمصر. كل قيم السلسلة علامتها «مُقدَّرة من جهة مستلمة».",
          "The wheat import quantity indicator from FAOSTAT's balance sheets, thousand tonnes, Egypt. Every value in the series is flagged as imputed by a receiving agency."],
  why: ["القفزة الكبيرة في واردات محصول استراتيجي بتتحول لضغط على العملة والأسعار، فلازم تتأكد إنها حقيقية مش خطأ إدخال.",
        "A big jump in a strategic crop's imports turns into currency and price pressure, so it must be checked rather than assumed."]
 },
 run: function () {
  var ys = years("WHEAT_IMP", "EGY"), best = null, same = [];
  for (var i = 1; i < ys.length; i++) {
   if (ys[i] - ys[i - 1] !== 1) continue;
   var a = val("WHEAT_IMP", "EGY", ys[i - 1]), b = val("WHEAT_IMP", "EGY", ys[i]);
   if (a === b) same.push([ys[i - 1], ys[i], a]);
   if (!best || Math.abs(b - a) > Math.abs(best.d)) best = { y0: ys[i - 1], y1: ys[i], a: a, b: b, d: b - a };
  }
  if (!best) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("قبل", "Before"), fmt(best.a, 0), t("ألف طن", "1000 t"), String(best.y0)],
    [t("بعد", "After"), fmt(best.b, 0), t("ألف طن", "1000 t"), String(best.y1)],
    [t("التغير", "Change"), sgn(best.d, 0), t("ألف طن", "1000 t"), pct(best.d / best.a * 100, 1)],
    [t("سنوات برقم متطابق", "Years with identical values"), String(same.length), "", same.length ? same.map(function (x) { return x[0] + "/" + x[1]; }).join(", ") : t("لا يوجد", "none")]
   ]) + (same.length ? note(t("تنبيه بيانات: السنتان " + same[0][0] + " و" + same[0][1] + " لهما نفس الرقم بالظبط (" + fmt(same[0][2], 0) + " ألف طن)، وعلامة السلسلة كلها «مُقدَّرة من جهة مستلمة». التطابق التام بين سنتين في سلسلة متغيرة عادةً مؤشر على ترحيل رقم سنة لسنة، فلازم مراجعة المصدر قبل الاعتماد على الرقم في قرار. البرنامج بيعرضه كما هو ولا يعدّله.",
     "Data note: " + same[0][0] + " and " + same[0][1] + " carry exactly the same value (" + fmt(same[0][2], 0) + " thousand tonnes) and the whole series is flagged as imputed by a receiving agency. An exact match across two years in a volatile series usually means a value was carried forward, so the source should be checked before relying on it. The app shows the value as published and does not change it."), "proj") : ""),
   f: "Δ = value(y) − value(y−1), scanned over consecutive years only",
   as: t("الحساب بيقارن السنوات المتتالية فقط، والسنوات اللي بينها فراغ مااتقارنتش. الرقم المنشور معروض كما هو، والتنبيه بيوصف شكلاً في البيانات مش تصحيحاً.",
         "Only consecutive years are compared, and years separated by a gap are not. The published figure is shown as it is; the note describes a pattern in the data, not a correction."),
   cn: t("أكبر قفزة في واردات القمح بين " + best.y0 + " و" + best.y1 + ": من " + fmt(best.a, 0) + " إلى " + fmt(best.b, 0) + " ألف طن (" + sgn(best.d / best.a * 100, 1) + "%)، مع " + same.length + " زوج سنوات برقم متطابق.",
         "The largest jump in wheat imports was between " + best.y0 + " and " + best.y1 + ": from " + fmt(best.a, 0) + " to " + fmt(best.b, 0) + " thousand tonnes (" + sgn(best.d / best.a * 100, 1) + "%), with " + same.length + " pair(s) of years carrying identical values.")
  };
 }
});

ana({
 sec: "security",
 t: ["الاعتماد على الاستيراد ونقص التغذية", "Import dependence and undernourishment"],
 s: ["ارتباط بين نسبة استيراد القمح ونقص التغذية في الدول العشر", "Correlation between wheat import dependence and undernourishment across the ten countries"],
 inds: ["WHEAT_IMP", "WHEAT_SUP", "UNDERNOUR"],
 ex: {
  what: ["بيحسب معامل ارتباط بين نسبة اعتماد الدولة على القمح المستورد ونسبة نقص التغذية فيها.",
         "It computes the correlation between a country's wheat import dependence and its undernourishment rate."],
  ana: ["زي ما تلاحظ إن البيوت اللي بتشتري دقيق أكتر من بره مش بالضرورة الأقل جوعاً: الشراء بيعتمد على الفلوس مش على الحاجة بس.",
        "Like noticing that households buying more flour outside are not automatically the least hungry: buying depends on money, not only on need."],
  where: ["مؤشرا واردات القمح والمتاح للاستخدام، ومؤشر نقص التغذية، من فاوستات، لكل دولة بآخر سنة.",
          "FAOSTAT's wheat imports, domestic supply and undernourishment indicators, each country at its latest year."],
  why: ["العلاقة دي بتفرق بين بلد بيستورد لأنه غني وبلد بيستورد لأنه مش قادر يزرع، والاتنين بيطلعوا نفس الرقم في نسبة الاستيراد.",
        "This relationship separates a country that imports because it is rich from one that imports because it cannot grow enough, though both show the same import share."]
 },
 run: function () {
  var pairs = [], rows = [];
  CTC.forEach(function (c) {
   var i = latest("WHEAT_IMP", c), s = latest("WHEAT_SUP", c), u = latest("UNDERNOUR", c);
   if (i && s && u && s.v > 0) { var d = i.v / s.v * 100; pairs.push([d, u.v]); rows.push([cname(c), d, u.v]); }
  });
  var r = pearson(pairs);
  if (r === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("عدد الدول", "Countries"), String(pairs.length), "", ""],
    [t("معامل الارتباط", "Correlation coefficient"), fmt(r, 3), "", ""],
    [t("الاتجاه", "Direction"), r < 0 ? t("عكسي", "negative") : t("طردي", "positive"), "", ""],
    [t("قوة العلاقة", "Strength"), Math.abs(r) > 0.7 ? t("قوية", "strong") : Math.abs(r) > 0.4 ? t("متوسطة", "moderate") : t("ضعيفة", "weak"), "", ""]
   ]) + tbl([t("الدولة", "Country"), t("الاعتماد", "Dependence"), t("نقص التغذية", "Undernourishment")],
    rows.map(function (x) { return [esc(x[0]), pct(x[1], 1), pct(x[2], 1)]; })),
   f: "r = Σ(xᵢ−x̄)(yᵢ−ȳ) / √(Σ(xᵢ−x̄)² · Σ(yᵢ−ȳ)²)",
   as: t("عشر نقاط فقط، وسنوات غير موحدة. معامل الارتباط هنا بيوصف اقتراناً في سنة معينة، ومابيقولش إن الاستيراد بيسبّب الجوع أو العكس.",
         "Only ten points and unmatched years. The coefficient describes an association at a point in time and does not say imports cause hunger or the reverse."),
   cn: t("الارتباط بين اعتماد القمح ونقص التغذية " + fmt(r, 3) + " على " + pairs.length + " دولة، أي علاقة " + (Math.abs(r) > 0.4 ? t("متوسطة", "moderate") : t("ضعيفة", "weak")) + " " + (r < 0 ? t("عكسية", "negative") : t("طردية", "positive")) + ".",
         "The correlation between wheat dependence and undernourishment is " + fmt(r, 3) + " over " + pairs.length + " countries, a " + (Math.abs(r) > 0.4 ? "moderate" : "weak") + " " + (r < 0 ? "negative" : "positive") + " relationship.")
  };
 }
});

ana({
 sec: "security",
 t: ["نقص التغذية في مصر مقابل النظراء", "Undernourishment in Egypt against its peers"],
 s: ["الترتيب والفرق عن الأقل والأعلى، آخر متوسط ثلاث سنوات", "Rank and gap to lowest and highest, latest three-year average"],
 inds: ["UNDERNOUR"],
 ex: {
  what: ["بيرتب الدول العشر بنسبة نقص التغذية من الأقل للأعلى، ويطلّع موقع مصر والفرق عن الأفضل والأسوأ.",
         "It ranks the ten countries by undernourishment from lowest to highest and reports Egypt's position and the gap to the best and worst."],
  ana: ["زي ما ترتب فصل حسب عدد الطلبة اللي محتاجين دعم، من الأقل للأكتر، وتشوف الفصل بتاعك فين.",
        "Like ranking classes by how many pupils need support, from fewest to most, and seeing where your class sits."],
  where: ["مؤشر نسبة نقص التغذية من مؤشرات الأمن الغذائي بفاوستات، متوسط ثلاث سنوات، لكل دولة بآخر فترة متاحة.",
          "The undernourishment indicator from FAOSTAT's food security suite, three-year average, each country at its latest available window."],
  why: ["الترتيب بيحط الرقم في سياقه، لكنه مايقولش حجم المشكلة: بلد صغير بنسبة عالية مش زي بلد كبير بنفس النسبة.",
        "The ranking puts the number in context but does not give the size of the problem: a small country with a high share is not the same as a large one with the same share."]
 },
 run: function () {
  var rows = rankAt("UNDERNOUR", 9999, "asc");
  var e = rankOf("UNDERNOUR", "EGY", 9999, "asc");
  if (!e) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("مصر", "Egypt"), pct(e.v, 1), "", ylabel("UNDERNOUR", e.y)],
    [t("الترتيب", "Rank"), e.rank + " / " + rows.length, "", t("الأقل أولاً", "lowest first")],
    [t("الأقل", "Lowest"), pct(rows[0].v, 1), "", cname(rows[0].cty)],
    [t("الأعلى", "Highest"), pct(rows[rows.length - 1].v, 1), "", cname(rows[rows.length - 1].cty)]
   ]) + tbl([t("الدولة", "Country"), t("الفترة", "Window"), t("النسبة", "Share")],
    rows.map(function (r) { return [esc(cname(r.cty)), ylabel("UNDERNOUR", r.y), pct(r.v, 1)]; })),
   f: "rank from lowest undernourishment share to highest",
   as: t("الترتيب على النسب مش على الأعداد، وكل دولة بنافذتها الثلاثية. النسب تقديرية بحدود ثقة، فالفروق الصغيرة بين الدول مش موثوقة.",
         "The ranking uses shares, not counts, and each country at its own three-year window. The shares are estimates with confidence bounds, so small differences between countries are not reliable."),
   cn: t("نسبة نقص التغذية في مصر " + pct(e.v, 1) + " في " + ylabel("UNDERNOUR", e.y) + "، وهي المرتبة " + e.rank + " من " + rows.length + " بين الأقل والأعلى.",
         "Egypt's undernourishment is " + pct(e.v, 1) + " in " + ylabel("UNDERNOUR", e.y) + ", rank " + e.rank + " of " + rows.length + " from lowest to highest.")
  };
 }
});

ana({
 sec: "security",
 t: ["واردات القمح سنة بسنة: 2010–آخر سنة", "Wheat imports year by year: 2010 to the latest"],
 s: ["الجدول الكامل بالكمية والتغير السنوي", "The full table with volume and yearly change"],
 inds: ["WHEAT_IMP"],
 ex: {
  what: ["بيعرض كمية واردات القمح كل سنة، مع التغير عن السنة اللي قبلها، عشان تشوف المسار مش الرقم الأخير بس.",
         "It lists wheat imports for every year with the change from the year before, so the path is visible, not only the last number."],
  ana: ["زي ما تقرا كشف حساب كامل بدل ما تبص على الرصيد النهائي: الحركة سنة بسنة هي اللي بتفسر الرصيد.",
        "Like reading a whole bank statement instead of the closing balance: the year-by-year movement explains the balance."],
  where: ["مؤشر كمية واردات القمح ومنتجاته من الموازين الغذائية بفاوستات، بألف طن، لمصر.",
          "The wheat import quantity indicator from FAOSTAT's balance sheets, thousand tonnes, Egypt."],
  why: ["الواردات بتتحرك مع المخزون والأسعار العالمية وسعر الصرف، فالمسار بيقول حاجة عن سنوات الضغط.",
        "Imports move with stocks, world prices and the exchange rate, so the path says something about years of pressure."]
 },
 run: function () {
  var ys = years("WHEAT_IMP", "EGY").filter(function (y) { return y >= 2010; });
  if (ys.length < 3) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var rows = ys.map(function (y) {
   var v = val("WHEAT_IMP", "EGY", y), p = val("WHEAT_IMP", "EGY", y - 1);
   return [String(y), fmt(v, 0), p === null ? { html: "—", cls: "miss" } : sgn(v - p, 0)];
  });
  var L = latest("WHEAT_IMP", "EGY");
  return {
   html: tbl([t("السنة", "Year"), t("ألف طن", "1000 t"), t("التغير", "Change")], rows),
   f: "change(y) = value(y) − value(y−1)",
   as: t("التغير محسوب فقط لما تكون السنة اللي قبلها موجودة؛ أول سنة في الجدول بتظهر بشرطة. القيم كلها بعلامة «مُقدَّرة من جهة مستلمة» عند الفاو.",
         "The change is computed only when the previous year exists, so the first row shows a dash. Every value carries FAO's “imputed by a receiving agency” flag."),
   cn: t("آخر رقم منشور " + fmt(L.v, 0) + " ألف طن في " + L.y + "، وأعلى سنة في الجدول " + fmt(Math.max.apply(null, ys.map(function (y) { return val("WHEAT_IMP", "EGY", y); })), 0) + " ألف طن.",
         "The latest published figure is " + fmt(L.v, 0) + " thousand tonnes in " + L.y + ", and the highest year in the table is " + fmt(Math.max.apply(null, ys.map(function (y) { return val("WHEAT_IMP", "EGY", y); })), 0) + " thousand tonnes.")
  };
 }
});
