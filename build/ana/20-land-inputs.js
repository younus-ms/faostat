/* ============================================================================
   Analyses 15–26: land, water, inputs
   ========================================================================== */
sec("land", "الأرض والمياه والمدخلات", "Land, water and inputs");

ana({
 sec: "land",
 t: ["الأرض الزراعية في مصر: اتغيرت قد إيه؟", "Egypt's agricultural land: how much has it changed?"],
 s: ["أول سنة مقابل آخر سنة، وأكبر سنة في السلسلة", "First against latest year, with the peak year"],
 inds: ["AGRI_LAND"],
 ex: {
  what: ["بيقيس مساحة الأرض الزراعية في مصر بألف هكتار، ويقارن أول سنة بآخر سنة، ويطلّع أكبر مساحة وصلت لها.",
         "It measures Egypt's agricultural land in thousand hectares, compares the first year with the latest, and finds the largest area reached."],
  ana: ["زي ما تقيس مساحة الحوش اللي بتزرع فيه وتربي فيه سنة 1961 والنهاردة: هل زاد ولا فضل زي ما هو؟",
        "Like measuring the yard you farm and graze in 1961 and today: did it grow or stay the same?"],
  where: ["مؤشر الأرض الزراعية في فاوستات، بألف هكتار، لمصر، سنة بسنة من 1961.",
          "FAOSTAT agricultural land, thousand hectares, Egypt, year by year from 1961."],
  why: ["الأرض الزراعية هي أرض البلد كلها في المعادلة: أي زيادة في الإنتاج لازم تيجي من نفس المساحة أو من إنتاجية أعلى.",
        "Agricultural land is the country's whole farm: any output growth has to come from the same area or from higher yield."]
 },
 run: function () {
  var a = earliest("AGRI_LAND", "EGY"), b = latest("AGRI_LAND", "EGY");
  var ys = years("AGRI_LAND", "EGY"), hi = null;
  ys.forEach(function (y) { var v = val("AGRI_LAND", "EGY", y); if (hi === null || v > hi.v) hi = { y: y, v: v }; });
  var g = chg("AGRI_LAND", "EGY", 0, 9999);
  return {
   html: figs([
    [t("مساحة " + a.y, "Area " + a.y), fmt(a.v, 0), t("ألف هكتار", "1000 ha"), ""],
    [t("مساحة " + b.y, "Area " + b.y), fmt(b.v, 0), t("ألف هكتار", "1000 ha"), sgn(b.v - a.v, 0)],
    [t("نسبة التغير", "Change"), sgn(g.pct, 1), "%", ""],
    [t("أكبر مساحة", "Largest area"), fmt(hi.v, 0), t("ألف هكتار", "1000 ha"), String(hi.y)]
   ]),
   f: "change = value(latest) − value(first)\nchange % = change / value(first) × 100",
   as: t("الأرقام منشورة لمصر سنة بسنة، ومفيش أي ملء. «الأرض الزراعية» هي المحاصيل والمراعي الدائمة مع بعض، ومش بتشمل الغابات ولا الأرض المبنية.",
         "The figures are published for Egypt year by year with no filling. “Agricultural land” is crops plus permanent pastures, excluding forest and built-up land."),
   cn: t("الأرض الزراعية في مصر " + fmt(b.v, 0) + " ألف هكتار في " + b.y + " مقابل " + fmt(a.v, 0) + " في " + a.y + "، أي " + sgn(g.pct, 1) + "%، وأعلى مساحة كانت " + fmt(hi.v, 0) + " في " + hi.y + ".",
         "Egypt's agricultural land is " + fmt(b.v, 0) + " thousand hectares in " + b.y + " against " + fmt(a.v, 0) + " in " + a.y + ", a change of " + sgn(g.pct, 1) + "%, with the peak at " + fmt(hi.v, 0) + " in " + hi.y + ".")
  };
 }
});

ana({
 sec: "land",
 t: ["الأرض المحصولية لكل فرد", "Cropland per person"],
 s: ["الأرض المحصولية مقسومة على السكان، 1961 مقابل آخر سنة", "Cropland divided by population, 1961 against the latest year"],
 inds: ["CROPLAND", "POP"],
 ex: {
  what: ["بيحوّل مساحة الأرض المحصولية إلى نصيب كل فرد: هكتار لكل ألف نسمة، ويقارن أول سنة بآخر سنة.",
         "It turns cropland into a per-person share, hectares per thousand people, and compares the first year with the latest."],
  ana: ["زي ما تقسم أرض البيت على عدد أفراده: نفس الأرض، لكن نصيب كل واحد بيصغر كل ما العدد يكبر.",
        "Like dividing a household's land among its members: same land, but each one's share shrinks as the number grows."],
  where: ["مؤشر الأرض المحصولية بألف هكتار ومؤشر السكان بالآلاف، من فاوستات، لنفس السنة.",
          "FAOSTAT cropland in thousand hectares and population in thousands, same year."],
  why: ["الزراعة ممكن تكبر شوية والأرض ثابتة، فنصيب الفرد يقل. الرقم ده بيقول الضغط الحقيقي على الأرض.",
        "Farming can grow a little while land stays fixed, so the per-person share falls. This number shows the real pressure on land."]
 },
 run: function () {
  function per(y) { var c = val("CROPLAND", "EGY", y), p = val("POP", "EGY", y); return c && p ? c / p * 1000 : null; }
  var a = 1961, b = Math.min(latest("CROPLAND", "EGY").y, latest("POP", "EGY").y);
  var pa = per(a), pb = per(b);
  if (pa === null || pb === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("هكتار لكل ألف نسمة " + a, "Hectares per 1000 people " + a), fmt(pa, 0), t("هكتار", "ha"), ""],
    [t("هكتار لكل ألف نسمة " + b, "Hectares per 1000 people " + b), fmt(pb, 0), t("هكتار", "ha"), sgn(pb - pa, 0)],
    [t("نسبة التغير", "Change"), pct((pb - pa) / pa * 100, 1), "", ""],
    [t("الأرض المحصولية " + b, "Cropland " + b), fmt(val("CROPLAND", "EGY", b), 0), t("ألف هكتار", "1000 ha"), ""]
   ]),
   f: "cropland per 1000 people = cropland (1000 ha) / population (1000 people) × 1000",
   as: t("القسمة بتفترض إن كل الأرض المحصولية بتخدم السكان المحليين، وده تقريب: المحاصيل النقدية والتصدير بتحسب معاهم برضه.",
         "The division assumes all cropland serves the local population, which is an approximation: cash and export crops are counted in it too."),
   cn: t("نصيب كل ألف نسمة من الأرض المحصولية " + fmt(pa, 0) + " هكتار في " + a + " و" + fmt(pb, 0) + " هكتار في " + b + "، أي " + pct((pb - pa) / pa * 100, 1) + ".",
         "Cropland per thousand people was " + fmt(pa, 0) + " hectares in " + a + " and " + fmt(pb, 0) + " in " + b + ", a change of " + pct((pb - pa) / pa * 100, 1) + ".")
  };
 }
});

ana({
 sec: "land",
 t: ["نسبة الأرض المحصولية المجهزة للري", "The share of cropland equipped for irrigation"],
 s: ["الأرض المجهزة للري مقسومة على الأرض المحصولية، 1990 مقابل آخر سنة", "Irrigated-equipped land over cropland, 1990 against the latest year"],
 inds: ["IRRIG", "CROPLAND"],
 ex: {
  what: ["بيحسب نسبة الأرض المحصولية اللي فيها تجهيزات ري، ويقارن سنة 1990 بآخر سنة.",
         "It computes the share of cropland with irrigation infrastructure and compares 1990 with the latest year."],
  ana: ["زي ما تحسب نسبة الفدادين اللي فيها مواسير مية من إجمالي الفدادين: الرقم بيقول قد إيه الزراعة محمية من المطر.",
        "Like computing the share of fields with water pipes out of all fields: the number says how much of the farming is protected from rainfall."],
  where: ["مؤشرا الأرض المجهزة للري والأرض المحصولية في فاوستات، الاتنين بألف هكتار، لنفس السنة.",
          "FAOSTAT's land equipped for irrigation and cropland, both in thousand hectares, same year."],
  why: ["في مصر النسبة دي شبه الكمال، ومعناها إن الزراعة كلها تقريباً معلّقة على المية المدارة، مش على المطر.",
        "In Egypt this share is close to complete, which means almost all farming hangs on managed water, not rainfall."]
 },
 run: function () {
  function sh(y) { var i = val("IRRIG", "EGY", y), c = val("CROPLAND", "EGY", y); return i && c ? i / c * 100 : null; }
  var a = 1990, b = Math.min(latest("IRRIG", "EGY").y, latest("CROPLAND", "EGY").y);
  var sa = sh(a), sb = sh(b);
  if (sa === null || sb === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("النسبة " + a, "Share " + a), pct(sa, 1), "", ""],
    [t("النسبة " + b, "Share " + b), pct(sb, 1), "", sgn(sb - sa, 1)],
    [t("مجهز للري " + b, "Equipped " + b), fmt(val("IRRIG", "EGY", b), 0), t("ألف هكتار", "1000 ha"), ""],
    [t("محصولية " + b, "Cropland " + b), fmt(val("CROPLAND", "EGY", b), 0), t("ألف هكتار", "1000 ha"), ""]
   ]),
   f: "share % = land equipped for irrigation / cropland × 100",
   as: t("المجهز للري مش المروي فعلاً: أرض فيها شبكة وممكن تتري، حتى لو ما اتريتش في سنة معينة. الرقم بيقيس القدرة مش الاستخدام.",
         "Equipped is not the same as actually irrigated: land with infrastructure that can be watered, even if it was not in a given year. The figure measures capacity, not use."),
   cn: t("نسبة الأرض المحصولية المجهزة للري " + pct(sa, 1) + " في " + a + " و" + pct(sb, 1) + " في " + b + "، أي " + sgn(sb - sa, 1) + " نقطة.",
         "The share of cropland equipped for irrigation was " + pct(sa, 1) + " in " + a + " and " + pct(sb, 1) + " in " + b + ", a change of " + sgn(sb - sa, 1) + " points.")
  };
 }
});

ana({
 sec: "land",
 t: ["الري زاد ولا الأرض زادت؟", "Did irrigation grow or did the land?"],
 s: ["نمو الأرض المجهزة للري مقابل نمو الأرض المحصولية من 1990", "Growth in irrigated-equipped land against cropland since 1990"],
 inds: ["IRRIG", "CROPLAND"],
 ex: {
  what: ["بيقارن نسبة نمو الأرض المجهزة للري بنسبة نمو الأرض المحصولية من 1990 لآخر سنة.",
         "It compares the growth of land equipped for irrigation with the growth of cropland from 1990 to the latest year."],
  ana: ["زي ما تشوف هل التوسع في المزرعة كان بمد مواسير للأرض الموجودة، ولا بأرض جديدة من الأساس.",
        "Like seeing whether a farm expanded by piping water to existing land or by taking new land."],
  where: ["مؤشرا الري والأرض المحصولية في فاوستات، بألف هكتار، لمصر، 1990 وآخر سنة.",
          "FAOSTAT irrigation and cropland indicators, thousand hectares, Egypt, 1990 and the latest year."],
  why: ["الفرق بين الرقمين بيقول إن التوسع كان في التجهيز ولا في المساحة، وده بيفرق في تكلفة كل هكتار جديد.",
        "The difference says whether expansion went into infrastructure or into area, which changes the cost of each new hectare."]
 },
 run: function () {
  var gi = chg("IRRIG", "EGY", 1990, 9999), gc = chg("CROPLAND", "EGY", 1990, 9999);
  if (!gi.ok || !gc.ok) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("الري " + gi.y0, "Irrigation " + gi.y0), fmt(gi.a, 0), t("ألف هكتار", "1000 ha"), ""],
    [t("الري " + gi.y1, "Irrigation " + gi.y1), fmt(gi.b, 0), t("ألف هكتار", "1000 ha"), pct(gi.pct, 1)],
    [t("المحصولية " + gc.y0, "Cropland " + gc.y0), fmt(gc.a, 0), t("ألف هكتار", "1000 ha"), ""],
    [t("المحصولية " + gc.y1, "Cropland " + gc.y1), fmt(gc.b, 0), t("ألف هكتار", "1000 ha"), pct(gc.pct, 1)],
    [t("فرق النمو", "Growth difference"), sgn(gi.pct - gc.pct, 1), t("نقطة مئوية", "percentage points"), ""]
   ]),
   f: "growth % = (value(latest) − value(1990)) / value(1990) × 100",
   as: t("السنة الأساس 1990 لأن سلسلة الغابات وبيانات الري الأكثر تفصيلاً بتبدأ من قريب منها؛ الرقم بيتغير لو اخترت سنة أساس تانية.",
         "1990 is the base because the forest series and the most detailed irrigation data start near it; the figure would change with another base year."),
   cn: t("من " + gi.y0 + " إلى " + gi.y1 + " زاد الري " + pct(gi.pct, 1) + " والأرض المحصولية " + pct(gc.pct, 1) + ".",
         "From " + gi.y0 + " to " + gi.y1 + " irrigation grew " + pct(gi.pct, 1) + " and cropland " + pct(gc.pct, 1) + ".")
  };
 }
});

ana({
 sec: "land",
 t: ["الغابات في مصر والنظراء", "Forest land in Egypt and its peers"],
 s: ["المساحة والنسبة من مساحة الدولة، آخر سنة", "Area and share of country area, latest year"],
 inds: ["FOREST"],
 ex: {
  what: ["بيقارن مساحة الغابات في الدول العشر بآخر سنة، وبيطلّع نصيب مصر منها.",
         "It compares forest area across the ten countries at their latest year and reports Egypt's share."],
  ana: ["زي ما تقارن مساحة الجناين في عشر بيوت: الرقم بيقول مين عنده مساحة شجر حقيقية ومين عنده شجر متفرق.",
        "Like comparing the garden area of ten houses: the number says who has real tree cover and who has scattered trees."],
  where: ["مؤشر أرض الغابات في فاوستات، بألف هكتار، لكل دولة، من 1990.",
          "FAOSTAT forest land, thousand hectares, each country, from 1990."],
  why: ["الغابة مش محصول، لكنها منافس على الأرض والمية. وجودها في المقارنة بيكمل صورة استخدام الأرض.",
        "Forest is not a crop, but it competes for land and water. Including it completes the land-use picture."]
 },
 run: function () {
  var rows = rankAt("FOREST", 9999, "desc");
  var e = rankOf("FOREST", "EGY", 9999, "desc");
  if (!rows.length || !e) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("غابات مصر", "Egypt's forest"), fmt(e.v, 2), t("ألف هكتار", "1000 ha"), String(e.y)],
    [t("الترتيب", "Rank"), e.rank + " / " + rows.length, "", ""],
    [t("أكبر دولة", "Largest"), fmt(rows[0].v, 0), t("ألف هكتار", "1000 ha"), cname(rows[0].cty) + " · " + rows[0].y],
    [t("أقل دولة", "Smallest"), fmt(rows[rows.length - 1].v, 2), t("ألف هكتار", "1000 ha"), cname(rows[rows.length - 1].cty) + " · " + rows[rows.length - 1].y]
   ]) + tbl([t("الدولة", "Country"), t("السنة", "Year"), t("ألف هكتار", "1000 ha")],
    rows.map(function (r) { return [esc(cname(r.cty)), String(r.y), fmt(r.v, 2)]; })),
   f: "rank by forest area, each country at its latest published year",
   as: t("تعريف الفاو للغابة: أرض فيها أشجار بغطاء تاجي أكتر من 10%، فمساحات الشجر المتفرق مش داخلة.",
         "FAO defines forest as land with tree crown cover above 10%, so scattered trees are not counted."),
   cn: t("غابات مصر " + fmt(e.v, 2) + " ألف هكتار في " + e.y + "، وهي المرتبة " + e.rank + " من " + rows.length + "، مقابل " + fmt(rows[0].v, 0) + " ألف هكتار في " + cname(rows[0].cty) + ".",
         "Egypt's forest is " + fmt(e.v, 2) + " thousand hectares in " + e.y + ", rank " + e.rank + " of " + rows.length + ", against " + fmt(rows[0].v, 0) + " thousand hectares in " + cname(rows[0].cty) + ".")
  };
 }
});

ana({
 sec: "land",
 t: ["السماد النيتروجيني لكل هكتار: من كام لكام؟", "Nitrogen fertilizer per hectare: from where to where?"],
 s: ["أول سنة مقابل آخر سنة، وسنة الذروة", "First against latest year, and the peak year"],
 inds: ["FERT_N"],
 ex: {
  what: ["بيقيس كيلوجرام النيتروجين السمادي لكل هكتار محصولي في مصر، ويقارن أول سنة بآخر سنة، ويطلّع سنة الذروة.",
         "It measures kilograms of nitrogen fertilizer per hectare of cropland in Egypt, compares the first year with the latest, and finds the peak year."],
  ana: ["زي ما تحسب كام كيس سماد لكل فدان في سنة 1961 والنهاردة: الرقم بيقول كثافة التسميد، ومش بيقول كفاءة استخدامه.",
        "Like counting fertilizer bags per feddan in 1961 and today: the number says how heavily the land is fertilized, not how efficiently."],
  where: ["مؤشر استخدام النيتروجين لكل هكتار محصولي في فاوستات، كجم/هكتار، لمصر، من 1961.",
          "FAOSTAT nitrogen use per hectare of cropland, kg/ha, Egypt, from 1961."],
  why: ["التسميد العالي بيرفع المحصول وبيرفع الانبعاثات وتلوث المية. الرقم بيقول حجم الاعتماد على السماد.",
        "Heavy fertilizing raises yield and also emissions and water pollution. The number says how much the system relies on fertilizer."]
 },
 run: function () {
  var a = earliest("FERT_N", "EGY"), b = latest("FERT_N", "EGY");
  var ys = years("FERT_N", "EGY"), hi = null;
  ys.forEach(function (y) { var v = val("FERT_N", "EGY", y); if (hi === null || v > hi.v) hi = { y: y, v: v }; });
  var g = chg("FERT_N", "EGY", 0, 9999);
  return {
   html: figs([
    [t("كجم/هكتار " + a.y, "kg/ha " + a.y), fmt(a.v, 1), "", ""],
    [t("كجم/هكتار " + b.y, "kg/ha " + b.y), fmt(b.v, 1), "", sgn(b.v - a.v, 1)],
    [t("سنة الذروة", "Peak year"), fmt(hi.v, 1), t("كجم/هكتار", "kg/ha"), String(hi.y)],
    [t("المضاعف منذ " + a.y, "Multiple since " + a.y), fmt(b.v / a.v, 1) + "×", "", ""]
   ]),
   f: "intensity = nitrogen agricultural use (t) / cropland area (ha)  [as FAO computes it]\nchange % = (value(latest) − value(first)) / value(first) × 100",
   as: t("السلسلة كلها علامتها «تقدير» عند الفاو، فهي تقدير مش إحصاء جمركي. الكثافة محسوبة على الأرض المحصولية كلها، مش على المساحة المسمدة فعلاً.",
         "Every value in this series carries FAO's “estimated” flag, so it is an estimate rather than a customs count. Intensity is computed over all cropland, not only the fertilized part."),
   cn: t("النيتروجين لكل هكتار زاد من " + fmt(a.v, 1) + " كجم في " + a.y + " إلى " + fmt(b.v, 1) + " في " + b.y + "، أي " + fmt(b.v / a.v, 1) + " أضعاف، وأعلى قيمة " + fmt(hi.v, 1) + " كانت في " + hi.y + ".",
         "Nitrogen per hectare rose from " + fmt(a.v, 1) + " kg in " + a.y + " to " + fmt(b.v, 1) + " in " + b.y + ", " + fmt(b.v / a.v, 1) + " times as much, peaking at " + fmt(hi.v, 1) + " in " + hi.y + ".")
  };
 }
});

ana({
 sec: "land",
 t: ["مزيج الأسمدة: نيتروجين وفوسفات وبوتاس", "The fertilizer mix: nitrogen, phosphate and potash"],
 s: ["إجمالي كل عنصر بالطن ونصيبه من المجموع، آخر سنة", "Each nutrient's total in tonnes and share of the sum, latest year"],
 inds: ["FERT_N_T", "FERT_P_T", "FERT_K_T"],
 ex: {
  what: ["بيجمع استخدام العناصر الثلاثة بالطن في آخر سنة، ويحسب نصيب كل عنصر من المجموع.",
         "It adds the three nutrients' use in tonnes in the latest year and computes each one's share of the total."],
  ana: ["زي ما تشوف مكونات خلطة سماد: كام جزء نيتروجين وكام فوسفات وكام بوتاس، والنسب بتقول نوع الخلطة.",
        "Like looking at a fertilizer blend: how much nitrogen, phosphate and potash, with the shares describing the blend."],
  where: ["ثلاثة مؤشرات في جدول الأسمدة حسب العنصر في فاوستات، عنصر الاستخدام الزراعي، بالطن، لنفس السنة.",
          "Three indicators in FAOSTAT's fertilizers by nutrient dataset, agricultural use element, in tonnes, same year."],
  why: ["المزيج بيقول حاجة عن نوع الزراعة: نيتروجين عالي معناه تركيز على الحبوب، وتوازن أكتر معناه محاصيل متنوعة.",
        "The mix says something about the farming: heavy nitrogen points to cereals, a more balanced mix to diverse crops."]
 },
 run: function () {
  var ys = ["FERT_N_T", "FERT_P_T", "FERT_K_T"];
  var y = Math.min.apply(null, ys.map(function (c) { return latest(c, "EGY").y; }));
  var n = val("FERT_N_T", "EGY", y), p = val("FERT_P_T", "EGY", y), k = val("FERT_K_T", "EGY", y);
  if (n === null || p === null || k === null) return { html: note(t("لا توجد سنة مشتركة.", "No common year.")) };
  var tot = n + p + k;
  return {
   html: figs([
    [t("المجموع", "Total"), fmt(tot, 0), t("طن", "tonnes"), String(y)],
    [t("نيتروجين", "Nitrogen"), pct(n / tot * 100, 1), "", fmt(n, 0) + " " + t("طن", "t")],
    [t("فوسفات", "Phosphate"), pct(p / tot * 100, 1), "", fmt(p, 0) + " " + t("طن", "t")],
    [t("بوتاس", "Potash"), pct(k / tot * 100, 1), "", fmt(k, 0) + " " + t("طن", "t")]
   ]),
   f: "share(nutrient) = use(nutrient) / (use(N) + use(P) + use(K)) × 100",
   as: t("الجمع بين العناصر الثلاثة جمع مقصود ومسموح: كلها مقاسة بنفس الوحدة (طن مادة سمادية) وبتتضاف لنفس الأرض. الجمع ده مش جمع دول ولا جمع بنود متداخلة.",
         "Adding the three nutrients is deliberate and legitimate: all are measured in the same unit (tonnes of nutrient) and go onto the same land. This is not adding countries or overlapping items."),
   cn: t("في " + y + " كان النيتروجين " + pct(n / tot * 100, 1) + " من إجمالي الأسمدة، والفوسفات " + pct(p / tot * 100, 1) + "، والبوتاس " + pct(k / tot * 100, 1) + ".",
         "In " + y + " nitrogen was " + pct(n / tot * 100, 1) + " of total fertilizer, phosphate " + pct(p / tot * 100, 1) + " and potash " + pct(k / tot * 100, 1) + ".")
  };
 }
});

ana({
 sec: "land",
 t: ["التسميد والإنتاجية: هل بيتحركوا مع بعض؟", "Fertilizer and yield: do they move together?"],
 s: ["معامل ارتباط بين كثافة النيتروجين وإنتاجية القمح في الدول العشر", "Correlation between nitrogen intensity and wheat yield across the ten countries"],
 inds: ["FERT_N", "WHEAT_Y"],
 ex: {
  what: ["بيحسب معامل ارتباط بيرسون بين كيلوجرام النيتروجين لكل هكتار وإنتاجية القمح، لكل دولة بآخر سنة عندها.",
         "It computes the Pearson correlation between kilograms of nitrogen per hectare and wheat yield, each country at its latest year."],
  ana: ["زي ما تلاحظ إن الطلبة اللي بيذاكروا أكتر بيجيبوا درجات أعلى، وتقول إن فيه علاقة — من غير ما تقول إن المذاكرة هي السبب الوحيد.",
        "Like noticing that students who study more get higher marks and calling it a relationship, without claiming study is the only cause."],
  where: ["مؤشر كثافة النيتروجين ومؤشر إنتاجية القمح من فاوستات، لكل دولة من العشر بآخر سنة متاحة للمؤشرين.",
          "FAOSTAT nitrogen intensity and wheat yield, each of the ten countries at its latest available year for both."],
  why: ["الارتباط بيفتح سؤالاً مفيداً: هل الفرق بين الدول في الإنتاجية مرتبط بالمدخلات؟ لكنه مايثبتش سبباً ولا يحسب أثر كيلو سماد.",
        "The correlation opens a useful question: is the yield gap between countries linked to inputs? It proves no cause and estimates no effect of a kilo of fertilizer."]
 },
 run: function () {
  var pairs = [], rows = [];
  CTC.forEach(function (c) {
   var f = latest("FERT_N", c), w = latest("WHEAT_Y", c);
   if (f && w && f.v > 0 && w.v > 0) { pairs.push([f.v, w.v]); rows.push([cname(c), f.y, f.v, w.y, w.v]); }
  });
  var r = pearson(pairs);
  if (r === null) return { html: note(t("بيانات غير كافية لحساب الارتباط.", "Not enough data for a correlation.")) };
  return {
   html: figs([
    [t("عدد الدول", "Countries"), String(pairs.length), "", ""],
    [t("معامل الارتباط", "Correlation coefficient"), fmt(r, 3), "", t("من −1 إلى +1", "from −1 to +1")],
    [t("قوة العلاقة", "Strength"), Math.abs(r) > 0.7 ? t("قوية", "strong") : Math.abs(r) > 0.4 ? t("متوسطة", "moderate") : t("ضعيفة", "weak"), "", ""],
    [t("الاتجاه", "Direction"), r > 0 ? t("طردي", "positive") : t("عكسي", "negative"), "", ""]
   ]) + tbl([t("الدولة", "Country"), t("سنة السماد", "Fertilizer year"), t("كجم/هكتار", "kg/ha"), t("سنة القمح", "Wheat year"), t("كجم/هكتار", "kg/ha")],
    rows.map(function (x) { return [esc(x[0]), String(x[1]), fmt(x[2], 1), String(x[3]), fmt(x[4], 0)]; })),
   f: "r = Σ(xᵢ−x̄)(yᵢ−ȳ) / √(Σ(xᵢ−x̄)² · Σ(yᵢ−ȳ)²)   over the ten countries",
   as: t("الارتباط محسوب على " + pairs.length + " نقطة (دولة واحدة لكل نقطة)، وكل دولة بسنتها، فالسنوات مش موحدة. الارتباط مش سببية: ممكن يكون فيه عامل تالت (المية أو التقاوي) بيحرك الاتنين.",
         "The correlation uses " + pairs.length + " points, one per country, each at its own year, so the years are not the same. Correlation is not causation: a third factor such as water or seed may drive both."),
   cn: t("معامل الارتباط بين كثافة النيتروجين وإنتاجية القمح " + fmt(r, 3) + "، أي علاقة " + (Math.abs(r) > 0.7 ? t("قوية", "strong") : Math.abs(r) > 0.4 ? t("متوسطة", "moderate") : t("ضعيفة", "weak")) + " " + (r > 0 ? t("طردية", "positive") : t("عكسية", "negative")) + " على " + pairs.length + " دولة. الرقم بيوصف الاقتران، ومابيقولش إن السماد هو السبب.",
         "The correlation between nitrogen intensity and wheat yield is " + fmt(r, 3) + ", a " + (Math.abs(r) > 0.7 ? "strong" : Math.abs(r) > 0.4 ? "moderate" : "weak") + " " + (r > 0 ? "positive" : "negative") + " relationship over " + pairs.length + " countries. It describes the association and does not say fertilizer is the cause.")
  };
 }
});

ana({
 sec: "land",
 t: ["المبيدات لكل هكتار: من 1990 لآخر سنة", "Pesticides per hectare: 1990 to the latest year"],
 s: ["كثافة الاستخدام في مصر وترتيبها بين الدول العشر", "Egypt's intensity and its rank among the ten countries"],
 inds: ["PEST"],
 ex: {
  what: ["بيقيس كيلوجرام المبيدات لكل هكتار محصولي في مصر، ويقارن 1990 بآخر سنة، ويحط الرقم في ترتيب الدول العشر.",
         "It measures kilograms of pesticide per hectare of cropland in Egypt, compares 1990 with the latest year, and ranks it among the ten countries."],
  ana: ["زي ما تحسب كام لتر دوا رش لكل فدان، وتقارن بجيرانك: الرقم بيقول كثافة الاستخدام، ومش بيقول نوع المادة ولا خطورتها.",
        "Like counting litres of spray per feddan and comparing with neighbours: the number says intensity of use, not which chemical or how risky."],
  where: ["مؤشر المبيدات الكلي لكل هكتار محصولي في فاوستات، كجم/هكتار، من 1990، وكل قيم السلسلة علامتها «تقدير».",
          "FAOSTAT total pesticides per hectare of cropland, kg/ha, from 1990; every value in the series carries the “estimated” flag."],
  why: ["الكثافة بتقول حاجة عن الاعتماد على الحماية الكيميائية، وده بيربط بين الإنتاجية والصحة والبيئة.",
        "Intensity says something about reliance on chemical protection, linking yield to health and environment."]
 },
 run: function () {
  var a = earliest("PEST", "EGY"), b = latest("PEST", "EGY");
  var e = rankOf("PEST", "EGY", 9999, "desc");
  var g = chg("PEST", "EGY", 0, 9999);
  if (!a || !b) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("كجم/هكتار " + a.y, "kg/ha " + a.y), fmt(a.v, 2), "", ""],
    [t("كجم/هكتار " + b.y, "kg/ha " + b.y), fmt(b.v, 2), "", sgn(g.pct, 1) + "%"],
    [t("الترتيب بين العشر", "Rank among the ten"), e.rank + " / " + CTC.length, "", t("الأعلى أولاً", "highest first")]
   ]),
   f: "intensity = pesticide agricultural use (t) / cropland area (ha)  [as FAO computes it]\nchange % = (value(latest) − value(1990)) / value(1990) × 100",
   as: t("الرقم إجمالي كل أنواع المبيدات مع بعض، ومفيش تفصيل لمادة بعينها في هذه اللقطة. الكثافة على الأرض المحصولية كلها، مش على المساحة المرشوشة فعلاً.",
         "The figure is all pesticide types together; this snapshot holds no split by active substance. Intensity is over all cropland, not only the area actually sprayed."),
   cn: t("المبيدات لكل هكتار " + fmt(a.v, 2) + " كجم في " + a.y + " و" + fmt(b.v, 2) + " كجم في " + b.y + " (" + sgn(g.pct, 1) + "%)، والترتيب " + e.rank + " من " + CTC.length + ".",
         "Pesticides per hectare were " + fmt(a.v, 2) + " kg in " + a.y + " and " + fmt(b.v, 2) + " kg in " + b.y + " (" + sgn(g.pct, 1) + "%), rank " + e.rank + " of " + CTC.length + ".")
  };
 }
});

ana({
 sec: "land",
 t: ["الحبوب لكل هكتار من الأرض المحصولية", "Cereals per hectare of cropland"],
 s: ["إجمالي الحبوب مقسوماً على الأرض المحصولية كلها، 2000 مقابل آخر سنة", "Total cereals over all cropland, 2000 against the latest year"],
 inds: ["CEREAL_P", "CROPLAND"],
 ex: {
  what: ["بيقسم إجمالي إنتاج الحبوب على كل الأرض المحصولية، مش على مساحة الحبوب وحدها. الرقم بيقول كثافة الحبوب في استخدام الأرض.",
         "It divides total cereal output by all cropland, not only the cereal area. The number says how cereal-intensive the land use is."],
  ana: ["زي ما تحسب كام طن غلال لكل فدان في المزرعة كلها، مش في الفدان اللي زرعته قمح بس.",
        "Like counting tonnes of grain per feddan across the whole farm, not only the feddan sown to wheat."],
  where: ["مؤشر إنتاج الحبوب بالطن ومؤشر الأرض المحصولية بألف هكتار، من فاوستات، لنفس السنة.",
          "FAOSTAT cereal production in tonnes and cropland in thousand hectares, same year."],
  why: ["الرقم بيربط محصول الحبوب بالأرض كلها، فبيبان أثر التوسع في محاصيل تانية على حصة الحبوب من الأرض.",
        "It ties the cereal harvest to all the land, so the effect of expanding other crops on cereals' share of land becomes visible."]
 },
 run: function () {
  function ip(y) { var p = val("CEREAL_P", "EGY", y), c = val("CROPLAND", "EGY", y); return p && c ? p / (c * 1000) : null; }
  var a = 2000, b = Math.min(latest("CEREAL_P", "EGY").y, latest("CROPLAND", "EGY").y);
  var ia = ip(a), ib = ip(b);
  if (ia === null || ib === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("طن/هكتار " + a, "t/ha " + a), fmt(ia, 2), "", ""],
    [t("طن/هكتار " + b, "t/ha " + b), fmt(ib, 2), "", sgn((ib - ia) / ia * 100, 1) + "%"],
    [t("الحبوب " + b, "Cereals " + b), fmt(val("CEREAL_P", "EGY", b), 0), t("طن", "tonnes"), ""],
    [t("الأرض المحصولية " + b, "Cropland " + b), fmt(val("CROPLAND", "EGY", b), 0), t("ألف هكتار", "1000 ha"), ""]
   ]),
   f: "cereals per cropland hectare = cereal production (t) / (cropland (1000 ha) × 1000)",
   as: t("الرقم مش إنتاجية: إنتاجية الحبوب هي الحبوب على مساحة الحبوب. ده الحبوب على كل الأرض، فبيقل لما محاصيل تانية تاخد مساحة أكبر.",
         "This is not yield: cereal yield is cereals over cereal area. This is cereals over all land, so it falls when other crops take more area."),
   cn: t("الحبوب لكل هكتار محصولي " + fmt(ia, 2) + " طن في " + a + " و" + fmt(ib, 2) + " طن في " + b + "، أي " + sgn((ib - ia) / ia * 100, 1) + "%.",
         "Cereals per cropland hectare were " + fmt(ia, 2) + " tonnes in " + a + " and " + fmt(ib, 2) + " in " + b + ", a change of " + sgn((ib - ia) / ia * 100, 1) + "%.")
  };
 }
});

ana({
 sec: "land",
 t: ["نمو الحبوب: من المساحة ولا من الإنتاجية؟", "Cereal growth: from area or from yield?"],
 s: ["تفكيك نمو الحبوب من 2000 لآخر سنة", "Splitting cereal growth since 2000"],
 inds: ["CEREAL_P", "CEREAL_A", "CEREAL_Y"],
 ex: {
  what: ["بيفصل نمو إنتاج الحبوب من 2000 لآخر سنة إلى أثر المساحة وأثر الإنتاجية والتفاعل بينهما.",
         "It splits the growth of cereal production since 2000 into an area effect, a yield effect and their interaction."],
  ana: ["زي ما تسأل: المحصول زاد لأننا زرعنا أرض أكتر، ولا لأن نفس الأرض أنتجت أكتر؟",
        "Like asking whether the harvest grew because more land was sown or because the same land produced more."],
  where: ["ثلاثة مؤشرات فاوستات للحبوب: الإنتاج بالطن، المساحة المحصودة بالهكتار، الإنتاجية.",
          "Three FAOSTAT cereal indicators: production in tonnes, harvested area in hectares, and yield."],
  why: ["التفكيك بيقول أي طريق سلكته الزراعة المصرية في الربع قرن الأخير، وده أساس أي تقدير للمستقبل.",
        "The split says which route Egyptian farming took in the last quarter century, which is the basis for any forward estimate."]
 },
 run: function () {
  var a0 = earliest("CEREAL_A", "EGY", 2000), a1 = latest("CEREAL_A", "EGY");
  var y0 = earliest("CEREAL_Y", "EGY", 2000), y1 = latest("CEREAL_Y", "EGY");
  var P0 = a0.v * y0.v / 1000, P1 = a1.v * y1.v / 1000;
  var areaEff = (a1.v - a0.v) * y0.v / 1000, yieldEff = (y1.v - y0.v) * a0.v / 1000;
  var inter = (a1.v - a0.v) * (y1.v - y0.v) / 1000, tot = P1 - P0;
  return {
   html: figs([
    [t("المحصول " + a0.y, "Harvest " + a0.y), fmt(P0, 0), t("طن", "tonnes"), ""],
    [t("المحصول " + a1.y, "Harvest " + a1.y), fmt(P1, 0), t("طن", "tonnes"), sgn(tot, 0)],
    [t("أثر المساحة", "Area effect"), sgn(areaEff, 0), t("طن", "tonnes"), pct(areaEff / tot * 100, 0)],
    [t("أثر الإنتاجية", "Yield effect"), sgn(yieldEff, 0), t("طن", "tonnes"), pct(yieldEff / tot * 100, 0)],
    [t("التفاعل", "Interaction"), sgn(inter, 0), t("طن", "tonnes"), ""]
   ]),
   f: "ΔP = (A₁−A₀)·Y₀/1000 + (Y₁−Y₀)·A₀/1000 + (A₁−A₀)·(Y₁−Y₀)/1000",
   as: t("السنتان " + a0.y + " و" + a1.y + ". الحساب بيفترض إن الإنتاجية المنشورة = الإنتاج ÷ المساحة، وده متحقق في السلسلة.",
         "The years are " + a0.y + " and " + a1.y + ". The calculation assumes published yield equals production divided by area, which holds in the series."),
   cn: t("من " + a0.y + " إلى " + a1.y + " زادت الحبوب " + fmt(tot, 0) + " طن: " + fmt(areaEff, 0) + " من المساحة (" + pct(areaEff / tot * 100, 0) + ") و" + fmt(yieldEff, 0) + " من الإنتاجية (" + pct(yieldEff / tot * 100, 0) + ").",
         "From " + a0.y + " to " + a1.y + " cereals grew by " + fmt(tot, 0) + " tonnes: " + fmt(areaEff, 0) + " from area (" + pct(areaEff / tot * 100, 0) + ") and " + fmt(yieldEff, 0) + " from yield (" + pct(yieldEff / tot * 100, 0) + ").")
  };
 }
});

ana({
 sec: "land",
 t: ["الأرض الزراعية مقابل الأرض المحصولية في مصر", "Agricultural land against cropland in Egypt"],
 s: ["الفرق بين البندين، وآخر سنة فيهما", "The gap between the two items, latest year"],
 inds: ["AGRI_LAND", "CROPLAND"],
 ex: {
  what: ["بيقارن الأرض الزراعية (محاصيل ومراعٍ دائمة) بالأرض المحصولية (محاصيل وبور ومراعٍ مؤقتة) في مصر.",
         "It compares agricultural land (crops plus permanent pasture) with cropland (crops, fallow and temporary meadow) in Egypt."],
  ana: ["زي ما تفرق بين الحوش اللي بتحرثه والحوش اللي سايب فيه مرعى دائم: الاتنين أرض زراعية، لكن واحد بيتحرث كل سنة.",
        "Like separating the yard you plough from the part kept as permanent grazing: both are farm land, but only one is ploughed every year."],
  where: ["مؤشرا استخدام الأرض في فاوستات، بألف هكتار، لنفس السنة.",
          "FAOSTAT land use indicators, thousand hectares, same year."],
  why: ["الفرق بين الرقمين هو المراعي الدائمة. في مصر الفرق ده صفر تقريباً، وده بيفسر ليه أرقام الأرض الزراعية والمحصولية بتتحرك مع بعض.",
        "The difference is permanent pasture. In Egypt it is almost zero, which explains why agricultural land and cropland move together."]
 },
 run: function () {
  var y = Math.min(latest("AGRI_LAND", "EGY").y, latest("CROPLAND", "EGY").y);
  var ag = val("AGRI_LAND", "EGY", y), cr = val("CROPLAND", "EGY", y);
  if (ag === null || cr === null) return { html: note(t("لا توجد سنة مشتركة.", "No common year.")) };
  return {
   html: figs([
    [t("أرض زراعية", "Agricultural land"), fmt(ag, 0), t("ألف هكتار", "1000 ha"), String(y)],
    [t("أرض محصولية", "Cropland"), fmt(cr, 0), t("ألف هكتار", "1000 ha"), String(y)],
    [t("الفرق (مراعٍ دائمة)", "Gap (permanent pasture)"), fmt(ag - cr, 1), t("ألف هكتار", "1000 ha"), pct((ag - cr) / ag * 100, 2)]
   ]),
   f: "permanent pasture = agricultural land − cropland",
   as: t("الفرق محسوب من الرقمين المنشورين، ومش رقم منشور لوحده. لو الفاو نشرت بند «مراعٍ دائمة» مباشرة، الرقم ده المفروض يطابقه؛ في مصر البندين متساويين تقريباً.",
         "The gap is computed from the two published figures and is not itself published. Where FAO publishes permanent pasture directly it should match; in Egypt the two figures are almost equal."),
   cn: t("في " + y + " الأرض الزراعية " + fmt(ag, 0) + " ألف هكتار والأرض المحصولية " + fmt(cr, 0) + "، فالفرق " + fmt(ag - cr, 1) + " ألف هكتار فقط، أي " + pct((ag - cr) / ag * 100, 2) + " من الأرض الزراعية.",
         "In " + y + " agricultural land is " + fmt(ag, 0) + " thousand hectares and cropland " + fmt(cr, 0) + ", leaving only " + fmt(ag - cr, 1) + " thousand hectares, or " + pct((ag - cr) / ag * 100, 2) + " of farm land, as permanent pasture.")
  };
 }
});
