/* ============================================================================
   Analyses 61–68: cross-cutting checks and data quality
   ========================================================================== */
sec("cross", "مقارنات وجودة البيانات", "Cross-checks and data quality");

ana({
 sec: "cross",
 t: ["مؤشرات فيها سنوات ناقصة لمصر", "Indicators with missing years for Egypt"],
 s: ["كل مؤشر فيه فراغات، وعددها والسنوات نفسها", "Every indicator with gaps, how many, and which years"],
 inds: ["WHEAT_Y"],
 ex: {
  what: ["بيدور في التسعة والثلاثين مؤشر على اللي فيها سنوات ناقصة لمصر، ويطلع عددها وأسماء السنوات.",
         "It scans the thirty-nine indicators for missing years for Egypt and lists the count and the years themselves."],
  ana: ["زي ما تراجع كشف حضور وتحدد الحصص الفاضية بالتاريخ، عشان ماتبنيش على رقم مش موجود.",
        "Like reviewing an attendance sheet and naming the blank sessions by date, so you do not build on a number that is not there."],
  where: ["محسوب من اللقطة المخزّنة نفسها: السنوات بين أول وآخر سنة منشورة وليس فيها رقم.",
          "Computed from the stored snapshot: years between the first and last published year that carry no value."],
  why: ["الفراغ مش صفر: لو اتعاملت معاه كصفر، الرسم والتحليل هيطلعوا غلط. الرقم هنا بيقول أي مؤشر ينفع لخط سنة بسنة وأي واحد لأ.",
        "A gap is not a zero: treating it as zero distorts charts and analysis. This tells you which indicators suit a yearly line and which do not."]
 },
 run: function () {
  var rows = [], gaps = 0;
  CODES.forEach(function (c) {
   var cv = coverage(c, "EGY");
   if (cv.missing.length) {
    gaps += cv.missing.length;
    rows.push([esc(iname(c)), String(cv.missing.length), String(cv.y0) + "–" + String(cv.y1), cv.missing.join(", ")]);
   }
  });
  return {
   html: figs([
    [t("مؤشرات فيها فراغ", "Indicators with gaps"), String(rows.length), "/ " + CODES.length, ""],
    [t("إجمالي السنوات الناقصة", "Total missing years"), String(gaps), "", t("لمصر", "for Egypt")],
    [t("مؤشرات كاملة", "Complete indicators"), String(CODES.length - rows.length), "", ""]
   ]) + (rows.length ? tbl([t("المؤشر", "Indicator"), t("عدد السنوات", "Missing years"), t("المدى", "Range"), t("السنوات", "The years")], rows)
    : note(t("لا توجد سنوات ناقصة لأي مؤشر لمصر في هذه اللقطة.", "No indicator has missing years for Egypt in this snapshot."))),
   f: "missing = years between first and last published year where no value exists",
   as: t("الحساب على مدى كل مؤشر من أول سنة لآخر سنة لمصر. السنوات قبل أول سنة وبعد آخر سنة مش «ناقصة»، لأن المؤشر ماابتداش أو وقف عند كده عند الفاو.",
         "The check runs from each indicator's first to last year for Egypt. Years before the first or after the last are not “missing”, because the series had not started or had stopped at FAO."),
   cn: t(rows.length + " مؤشر من " + CODES.length + " فيه سنوات ناقصة لمصر، بإجمالي " + gaps + " سنة. الجدول بيسمّي كل سنة، والبرنامج بيسيبها فراغ في الرسم والجدول ومش بيقدّرها.",
         rows.length + " of " + CODES.length + " indicators have missing years for Egypt, " + gaps + " years in total. The table names each year; the app leaves them as gaps in charts and tables and never estimates them.")
  };
 }
});

ana({
 sec: "cross",
 t: ["جودة الأرقام: رسمي ولا تقديري؟", "Data quality: official or estimated?"],
 s: ["توزيع علامات الفاو على قيم مصر في كل مؤشر", "The distribution of FAO's flags on Egypt's values, by indicator"],
 inds: ["WHEAT_Y"],
 ex: {
  what: ["كل قيمة في ملفات الفاو معاها علامة: A رسمي، E تقدير، I مُقدَّر من جهة مستلمة، X من جهة خارجية. التحليل ده بيعد العلامات لكل مؤشر لمصر.",
         "Every value in FAO's files carries a flag: A official, E estimated, I imputed by a receiving agency, X from an external organization. This counts the flags per indicator for Egypt."],
  ana: ["زي ما تبص على مصدر كل رقم في تقرير: ده من سجل رسمي، وده تقدير، وده منقول من جهة تانية.",
        "Like checking the source of every figure in a report: this one is from an official record, this one an estimate, this one passed on by another body."],
  where: ["حقل العلامة في الملفات الرسمية لفاوستات، لمصر، لكل مؤشر، كما نُشر بلا تعديل.",
          "The flag field in FAO's official files, for Egypt, per indicator, exactly as published."],
  why: ["لو مؤشر كامل علامته «تقدير»، فمعناه إن الرقم مبني على نموذج مش على عدّ، ولازم يتقرا بحذر في القرارات الحساسة.",
        "If an indicator is entirely flagged as estimated, the number rests on a model rather than a count and must be read cautiously in sensitive decisions."]
 },
 run: function () {
  var rows = [], allEst = [];
  CODES.forEach(function (c) {
   var f = IND[c].flags_EGY || {};
   var tot = 0; Object.keys(f).forEach(function (k) { tot += f[k]; });
   if (!tot) return;
   var parts = [];
   ["A", "E", "I", "X", "L"].forEach(function (k) { if (f[k]) parts.push(k + " " + f[k] + " (" + Math.round(f[k] / tot * 100) + "%)"); });
   rows.push([esc(iname(c)), String(tot), parts.join(" · ")]);
   if (f.E === tot) allEst.push(iname(c));
  });
  return {
   html: figs([
    [t("عدد المؤشرات", "Indicators"), String(rows.length), "", ""],
    [t("مؤشرات كلها تقديرية", "Entirely estimated"), String(allEst.length), "", ""],
    [t("مؤشرات فيها رسمي", "With some official values"), String(rows.length - allEst.length), "", ""]
   ]) + tbl([t("المؤشر", "Indicator"), t("عدد القيم", "Values"), t("العلامات", "Flags")], rows) +
    (allEst.length ? note(t("مؤشرات كل قيمها لمصر علامتها «تقدير»: " + allEst.join(" · ") + ".", "Indicators whose Egyptian values are all flagged as estimated: " + allEst.join(" · ") + "."), "proj") : ""),
   f: "share(flag) = count(values with flag) / count(all values) × 100",
   as: t("A = رسمي، E = تقدير، I = مُقدَّر من جهة مستلمة، X = من جهة خارجية، L = قيمة مفقودة. العدّ على قيم مصر فقط، مش على كل الدول.",
         "A = official, E = estimated, I = imputed by a receiving agency, X = from an external organization, L = missing. The count covers Egypt's values only, not all countries."),
   cn: t("من " + rows.length + " مؤشر، " + allEst.length + " كل قيمها لمصر تقديرية، والباقي فيه قيم رسمية على الأقل. الجدول بيقول نسبة كل علامة في كل مؤشر.",
         "Of " + rows.length + " indicators, " + allEst.length + " rest entirely on estimated values for Egypt, and the rest contain at least some official values. The table gives each flag's share per indicator.")
  };
 }
});

ana({
 sec: "cross",
 t: ["آخر سنة لكل مؤشر: ليه المقارنة محتاجة حذر", "Each indicator's last year: why comparisons need care"],
 s: ["توزيع المؤشرات حسب آخر سنة منشورة", "How the indicators are spread across their latest published year"],
 inds: ["WHEAT_Y"],
 ex: {
  what: ["بيجمع المؤشرات حسب آخر سنة منشورة لكل واحد، ويطلّع عدد المؤشرات في كل سنة.",
         "It groups the indicators by their latest published year and counts how many end in each."],
  ana: ["زي ما تقارن تقارير مكتوبة في سنين مختلفة: كل رقم صحيح في وقته، لكن جمعهم كأنهم لحظة واحدة غلط.",
        "Like comparing reports written in different years: each number is right for its time, but treating them as one moment is wrong."],
  where: ["حقل آخر سنة في اللقطة المخزّنة، لمصر، لكل مؤشر.",
          "The last-year field in the stored snapshot, for Egypt, for each indicator."],
  why: ["لما تحط مؤشر من 2025 جنب مؤشر من 2019 في جملة واحدة، لازم تقول السنة، وإلا الجملة بتبقى مضللة.",
        "When a 2025 indicator sits beside a 2019 one in a single sentence, the years must be named or the sentence misleads."]
 },
 run: function () {
  var by = {};
  CODES.forEach(function (c) {
   var L = latest(c, "EGY");
   if (!L) return;
   by[L.y] = by[L.y] || [];
   by[L.y].push(iname(c));
  });
  var keys = Object.keys(by).map(Number).sort(function (a, b) { return b - a; });
  var rows = keys.map(function (y) { return [String(y), String(by[y].length), by[y].slice(0, 6).join(" · ") + (by[y].length > 6 ? " …" : "")]; });
  return {
   html: figs([
    [t("عدد سنوات النهاية المختلفة", "Distinct end years"), String(keys.length), "", ""],
    [t("أحدث سنة", "Most recent year"), String(keys[0]), "", String(by[keys[0]].length) + " " + t("مؤشراً", "indicators")],
    [t("أقدم سنة نهاية", "Oldest end year"), String(keys[keys.length - 1]), "", String(by[keys[keys.length - 1]].length) + " " + t("مؤشراً", "indicators")]
   ]) + tbl([t("آخر سنة", "Last year"), t("عدد المؤشرات", "Indicators"), t("أمثلة", "Examples")], rows),
   f: "group indicators by the latest year with a value for Egypt",
   as: t("المؤشرات بمتوسط ثلاث سنوات (نقص التغذية وانعدام الأمن الغذائي) بتسجل بسنة النهاية، فآخر سنة 2025 معناها نافذة 2023–2025.",
         "The three-year average indicators (undernourishment, food insecurity) are recorded by their end year, so a last year of 2025 means the 2023–2025 window."),
   cn: t("المؤشرات في هذه اللقطة بتنتهي في " + keys.length + " سنة مختلفة، من " + keys[keys.length - 1] + " إلى " + keys[0] + ". أي جملة بتجمع مؤشرين لازم تسمّي سنة كل واحد.",
         "The indicators in this snapshot end in " + keys.length + " different years, from " + keys[keys.length - 1] + " to " + keys[0] + ". Any sentence combining two indicators must name each one's year.")
  };
 }
});

ana({
 sec: "cross",
 t: ["أين تقف مصر من وسيط النظراء؟", "Where Egypt stands against the peer median"],
 s: ["اثنا عشر مؤشراً أساسياً: مصر مقابل وسيط التسع دول الأخرى", "Twelve core indicators: Egypt against the median of the other nine"],
 inds: ["WHEAT_Y", "CEREAL_Y", "KCAL", "PROTEIN", "UNDERNOUR", "STUNT"],
 ex: {
  what: ["بيحسب وسيط التسع دول الأخرى في اثني عشر مؤشراً، ويقارن رقم مصر بيه، ويعد في كام مؤشر مصر أعلى.",
         "It computes the median of the other nine countries on twelve indicators, compares Egypt's value with it, and counts how many Egypt is above."],
  ana: ["زي ما تحط ابنك في نص الفصل وتشوف هو فوق المتوسط ولا تحته في كل مادة، مش في المجموع بس.",
        "Like placing a pupil at the class median and seeing whether they are above or below it in each subject, not only overall."],
  where: ["اثنا عشر مؤشراً من فاوستات، لكل دولة بآخر سنة متاحة، والوسيط محسوب على الدول التسع الأخرى.",
          "Twelve FAOSTAT indicators, each country at its latest available year, with the median taken over the other nine."],
  why: ["الصورة بتوضح أين القوة وأين الضعف في وقت واحد، بدل رقم واحد بيقول «أحسن» أو «أسوأ».",
        "The picture shows strengths and weaknesses at once, instead of a single number saying better or worse."]
 },
 run: function () {
  var codes = ["WHEAT_Y", "CEREAL_Y", "KCAL", "PROTEIN", "WHEAT_KCAL", "UNDERNOUR", "SEV_FI", "STUNT", "FERT_N", "PEST", "AGRI_GHG", "FOOD_IDX_PC"];
  var rows = [], above = 0, below = 0;
  codes.forEach(function (c) {
   var vals = [], e = null;
   CTC.forEach(function (k) {
    var L = latest(c, k);
    if (!L) return;
    if (k === "EGY") e = L; else vals.push(L.v);
   });
   if (!e || !vals.length) return;
   var m = median(vals);
   var better = DOWN[c] ? e.v < m : e.v > m;
   if (better) above++; else below++;
   rows.push([esc(iname(c)), fmt(e.v, IND[c].dec), fmt(m, IND[c].dec), sgn(e.v - m, IND[c].dec), better ? t("أفضل من الوسيط", "better than median") : t("أضعف من الوسيط", "worse than median"), ylabel(c, e.y)]);
  });
  return {
   html: figs([
    [t("مؤشرات مصر فيها أفضل", "Indicators where Egypt is better"), String(above), "/ " + rows.length, ""],
    [t("مؤشرات أضعف", "Indicators where worse"), String(below), "/ " + rows.length, ""],
    [t("الوسيط", "Median"), t("على التسع الأخرى", "of the other nine"), "", ""]
   ]) + tbl([t("المؤشر", "Indicator"), t("مصر", "Egypt"), t("الوسيط", "Median"), t("الفرق", "Gap"), t("الموقف", "Position"), t("السنة", "Year")], rows),
   f: "median = middle value of the other nine countries\nbetter = higher value, except for indicators where higher is worse",
   as: t("اتجاه «أفضل» محدد لكل مؤشر: أعلى أفضل في الإنتاجية والسعرات والبروتين، وأقل أفضل في نقص التغذية والتقزم والأسمدة والمبيدات والانبعاثات. المقارنة بين مستويات في سنوات مختلفة، ومش بين اتجاهات.",
         "The “better” direction is set per indicator: higher is better for yield, calories and protein; lower is better for undernourishment, stunting, fertilizer, pesticides and emissions. The comparison is between levels at different years, not between trends."),
   cn: t("مصر أفضل من وسيط النظراء في " + above + " من " + rows.length + " مؤشراً وأضعف في " + below + ". الجدول بيقول الفرق في كل واحد وفي أي سنة.",
         "Egypt is better than the peer median on " + above + " of " + rows.length + " indicators and worse on " + below + ". The table gives the gap and year for each.")
  };
 }
});

ana({
 sec: "cross",
 t: ["معدلات النمو طويلة المدى في ثمانية مؤشرات", "Long-run growth rates across eight indicators"],
 s: ["النمو السنوي المركب من 2000 لآخر سنة متاحة", "The compound annual rate from 2000 to each latest year"],
 inds: ["WHEAT_P", "CEREAL_P", "VEG_P", "MILK_P", "MEAT_P", "KCAL", "AGRI_GVA", "POP"],
 ex: {
  what: ["بيحسب النمو السنوي المركب لثمانية مؤشرات من 2000 لآخر سنة، ويحطهم في جدول واحد.",
         "It computes the compound annual growth of eight indicators from 2000 to each latest year and puts them in one table."],
  ana: ["زي ما تحط سرعات ثماني عربيات في جدول واحد بدل ما تشوف كل واحدة لوحدها.",
        "Like putting eight cars' speeds in one table instead of looking at each alone."],
  where: ["ثمانية مؤشرات من فاوستات، لمصر، من 2000 لآخر سنة متاحة لكل مؤشر.",
          "Eight FAOSTAT indicators for Egypt, from 2000 to each one's latest year."],
  why: ["المقارنة بتقول أي جزء من المنظومة بيتحرك أسرع: السكان، أم الإنتاج، أم القيمة.",
        "The comparison says which part of the system moves fastest: people, output, or value."]
 },
 run: function () {
  var codes = ["WHEAT_P", "CEREAL_P", "VEG_P", "MILK_P", "MEAT_P", "KCAL", "AGRI_GVA", "POP"];
  var rows = codes.map(function (c) {
   var g = chg(c, "EGY", 2000, 9999);
   if (!g.ok) return null;
   return [esc(iname(c)), pct(g.cagr * 100, 2), g.y0 + "→" + g.y1];
  }).filter(Boolean);
  if (!rows.length) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var pop = chg("POP", "EGY", 2000, 9999);
  return {
   html: tbl([t("المؤشر", "Indicator"), t("النمو السنوي المركب", "Compound annual growth"), t("الفترة", "Period")], rows),
   f: "CAGR = (value(latest) / value(2000))^(1 / (latest − 2000)) − 1",
   as: t("الفترات مختلفة الطول من مؤشر لمؤشر حسب آخر سنة متاحة، والنمو المركب بيخلي المقارنة ممكنة رغم ده.",
         "The periods differ in length by indicator depending on the latest year, and the compound rate makes comparison possible anyway."),
   cn: t("في الفترة من 2000 لآخر سنة، نمو السكان " + pct(pop.cagr * 100, 2) + " سنوياً، والجدول بيقول أي مؤشر سبقه وأي مؤشر تخلف عنه.",
         "From 2000 to the latest year, population grew " + pct(pop.cagr * 100, 2) + " a year, and the table shows which indicators ran ahead of that and which fell behind.")
  };
 }
});

ana({
 sec: "cross",
 t: ["فجوة إنتاجية القمح مع أفضل نظير", "The wheat yield gap to the best peer"],
 s: ["نسبة إنتاجية مصر إلى أعلى إنتاجية بين الدول الأخرى، 1990 مقابل آخر سنة", "Egypt's yield over the best other country, 1990 against the latest year"],
 inds: ["WHEAT_Y"],
 ex: {
  what: ["بيحسب نسبة إنتاجية القمح في مصر إلى أعلى إنتاجية بين الدول التسع الأخرى، في سنتين.",
         "It computes the ratio of Egypt's wheat yield to the highest yield among the other nine countries, in two years."],
  ana: ["زي ما تقارن سرعتك بأسرع واحد في المجموعة، وتشوف الفرق بينك وبينه بيضيق ولا بيتوسع مع الوقت.",
        "Like comparing your speed with the fastest in the group and seeing whether the gap narrows or widens over time."],
  where: ["مؤشر إنتاجية القمح من فاوستات، لمصر وللتسع الأخرى، في 1990 وآخر سنة.",
          "FAOSTAT wheat yield for Egypt and the other nine, in 1990 and the latest year."],
  why: ["الفجوة بتقول هل مصر قريبة من سقف الإنتاجية في المنطقة ولا لسه بعيدة، وده بيحدد مجال التحسن.",
        "The gap says whether Egypt is near the region's yield frontier or still far from it, which bounds the room for improvement."]
 },
 run: function () {
  function best(y) { var b = null; CTC.forEach(function (c) { if (c === "EGY") return; var v = val("WHEAT_Y", c, y); if (v !== null && (b === null || v > b)) b = v; }); return b; }
  var L = latest("WHEAT_Y", "EGY");
  var e0 = val("WHEAT_Y", "EGY", 1990), e1 = val("WHEAT_Y", "EGY", L.y);
  var b0 = best(1990), b1 = best(L.y);
  if (e0 === null || b0 === null || b1 === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("نسبة 1990", "Ratio 1990"), fmt(e0 / b0, 2), "", fmt(e0, 0) + " / " + fmt(b0, 0)],
    [t("نسبة " + L.y, "Ratio " + L.y), fmt(e1 / b1, 2), "", fmt(e1, 0) + " / " + fmt(b1, 0)],
    [t("التغير", "Change"), sgn((e1 / b1 - e0 / b0) * 100, 1), t("نقطة مئوية", "percentage points"), ""]
   ]),
   f: "ratio = yield(EGY) / max(yield of the other nine countries)",
   as: t("«أفضل نظير» هو أعلى رقم في سنة المقارنة نفسها، وممكن يكون دولة مختلفة في السنتين. النسبة 1 معناها إن مصر في المقدمة.",
         "The “best peer” is the highest value in the same comparison year and may be a different country in the two years. A ratio of 1 means Egypt is at the front."),
   cn: t("إنتاجية مصر كانت " + fmt(e0 / b0, 2) + " من أفضل نظير في 1990 و" + fmt(e1 / b1, 2) + " في " + L.y + "، أي " + sgn((e1 / b1 - e0 / b0) * 100, 1) + " نقطة.",
         "Egypt's yield was " + fmt(e0 / b0, 2) + " of the best peer in 1990 and " + fmt(e1 / b1, 2) + " in " + L.y + ", a change of " + sgn((e1 / b1 - e0 / b0) * 100, 1) + " points.")
  };
 }
});

ana({
 sec: "cross",
 t: ["توفر بيانات القمح في الدول العشر", "Wheat data availability across the ten countries"],
 s: ["أول وآخر سنة، وعدد السنوات، لكل دولة", "First and last year, and the count, for each country"],
 inds: ["WHEAT_P", "WHEAT_Y"],
 ex: {
  what: ["بيوضح لكل دولة أول وآخر سنة فيها بيانات قمح، وعدد السنوات، عشان تعرف أي مقارنة ممكنة وأي واحدة مش ممكنة.",
         "It shows each country's first and last year with wheat data and the number of years, so you know which comparisons are possible and which are not."],
  ana: ["زي ما تراجع مين عنده سجلات كاملة ومين عنده سجلات متقطعة قبل ما تقارن بينهم.",
        "Like checking who has complete records and who has patchy ones before comparing them."],
  where: ["مؤشرا إنتاج القمح وإنتاجيته من فاوستات، لكل دولة من العشر.",
          "FAOSTAT's wheat production and yield indicators for each of the ten countries."],
  why: ["المقارنة بين دولة عندها 60 سنة ودولة عندها 20 سنة لازم تتعامل بحذر، خصوصاً في الاتجاهات.",
        "Comparing a country with sixty years of data to one with twenty needs care, especially for trends."]
 },
 run: function () {
  var rows = CTC.map(function (c) {
   var cp = coverage("WHEAT_P", c), cy = coverage("WHEAT_Y", c);
   return [esc(cname(c)), cp.y0 === null ? "—" : String(cp.y0), cp.y1 === null ? "—" : String(cp.y1), String(cp.n), String(cy.n), cp.n ? fmt(val("WHEAT_Y", c, cp.y1), 0) : "—"];
  });
  return {
   html: tbl([t("الدولة", "Country"), t("أول سنة", "First year"), t("آخر سنة", "Last year"), t("سنوات إنتاج", "Production years"), t("سنوات إنتاجية", "Yield years"), t("آخر إنتاجية", "Latest yield")], rows),
   f: "count = number of years with a published value for that country",
   as: t("العدّ من اللقطة المخزّنة. أي فراغ داخل المدى مش محسوب، فممكن دولة عندها مدى طويل وعدد سنوات أقل.",
         "The count comes from the stored snapshot. Any gap inside the range is not counted, so a country can have a long range and fewer years."),
   cn: t("كل الدول العشر عندها بيانات قمح، لكن عدد السنوات بيختلف: من " + Math.min.apply(null, CTC.map(function (c) { return coverage("WHEAT_P", c).n; })) + " إلى " + Math.max.apply(null, CTC.map(function (c) { return coverage("WHEAT_P", c).n; })) + " سنة.",
         "All ten countries have wheat data, but the number of years differs: from " + Math.min.apply(null, CTC.map(function (c) { return coverage("WHEAT_P", c).n; })) + " to " + Math.max.apply(null, CTC.map(function (c) { return coverage("WHEAT_P", c).n; })) + " years.")
  };
 }
});

ana({
 sec: "cross",
 t: ["مؤشرات بمتوسط ثلاث سنوات: السنة مش سنة", "Three-year averages: the year is not a year"],
 s: ["المؤشرات التي تُنشر كنافذة ثلاث سنوات، وكيف تُقرأ", "Indicators published as a three-year window, and how to read them"],
 inds: ["UNDERNOUR", "SEV_FI", "MODSEV_FI"],
 ex: {
  what: ["بعض مؤشرات الأمن الغذائي بتتنشر كمتوسط ثلاث سنوات، فالرقم المنسوب لسنة 2025 هو متوسط 2023 و2024 و2025.",
         "Some food security indicators are published as three-year averages, so the value attached to 2025 is the average of 2023, 2024 and 2025."],
  ana: ["زي ما تقول متوسط دخلك في تلات سنين وتكتبه تحت سنة معينة: الرقم مش دخل السنة دي لوحدها.",
        "Like quoting your average income over three years and writing it under one year: the number is not that year's income alone."],
  where: ["مؤشرات الأمن الغذائي في فاوستات، وحقل السنة في الملف الأصلي بيظهر كنطاق (مثل 2023-2025)، والبرنامج بيسجله بسنة النهاية.",
          "FAOSTAT's food security indicators: the year field in the original file appears as a range (for example 2023-2025), and the app records the end year."],
  why: ["لو قريت الرقم كأنه سنة واحدة، ممكن تربطه بحدث حصل في سنة تانية، والاستنتاج يطلع غلط.",
        "Reading the value as a single year can tie it to an event in another year and produce a wrong conclusion."]
 },
 run: function () {
  var codes = CODES.filter(function (c) { return IND[c].yaverage === 3; });
  var rows = codes.map(function (c) {
   var L = latest(c, "EGY");
   return [esc(iname(c)), nd(c), L ? ylabel(c, L.y) : "—", L ? fmt(L.v, IND[c].dec) : "—"];
  });
  return {
   html: figs([
    [t("عدد المؤشرات", "Indicators"), String(codes.length), "", ""],
    [t("مثال: آخر نافذة", "Example: latest window"), rows.length ? rows[0][2] : "—", "", ""]
   ]) + tbl([t("المؤشر", "Indicator"), t("الكود", "Code"), t("آخر نافذة", "Latest window"), t("القيمة", "Value")], rows),
   f: "label = (end year − 2) + \"–\" + end year",
   as: t("البرنامج بيحفظ سنة النهاية فقط، وبيعرض النافذة كاملة في كل مكان: في الكروت والجداول والرسوم والتحليلات.",
         "The app stores only the end year and displays the full window everywhere: in cards, tables, charts and analyses."),
   cn: t("فيه " + codes.length + " مؤشرات في هذه اللقطة بتتنشر كمتوسط ثلاث سنوات، والبرنامج بيكتب النافذة كاملة في كل مكان عشان ماتتقراش كسنة واحدة.",
         codes.length + " indicators in this snapshot are published as three-year averages, and the app writes the full window everywhere so they are not read as a single year.")
  };
 }
});

ana({
 sec: "cross",
 t: ["السنوات المشتركة بين مؤشرين", "The years two indicators share"],
 s: ["مثال: الطاقة الغذائية وإنتاج الحبوب، والسنوات المتاحة للاثنين", "Example: food energy and cereal output, and the years both exist"],
 inds: ["KCAL", "CEREAL_P"],
 ex: {
  what: ["بيحدد السنوات اللي فيها المؤشرين معاً، عشان أي مقارنة بينهم تبقى على نفس السنة مش على سنين مختلفة.",
         "It identifies the years where both indicators exist, so any comparison between them uses the same year rather than different ones."],
  ana: ["زي ما تتأكد إن الصورتين اللي بتقارنهم من نفس اليوم، مش واحدة الصبح وواحدة بعد سنة.",
        "Like making sure the two photos you compare are from the same day, not one in the morning and one a year later."],
  where: ["مؤشر الطاقة الغذائية (من 2010) ومؤشر إنتاج الحبوب (من 1961)، من فاوستات، لمصر.",
          "The food energy indicator (from 2010) and cereal production (from 1961), from FAOSTAT, for Egypt."],
  why: ["المؤشرات اللي بتبدأ في سنين مختلفة بتغري بالمقارنة الغلط، والتحليل ده بيقول بالظبط فين المقارنة ممكنة.",
        "Indicators that start in different years invite the wrong comparison, and this analysis says exactly where a comparison is possible."]
 },
 run: function () {
  var a = years("KCAL", "EGY"), b = years("CEREAL_P", "EGY");
  var common = a.filter(function (y) { return b.indexOf(y) >= 0; });
  if (!common.length) return { html: note(t("لا توجد سنوات مشتركة.", "No common years.")) };
  return {
   html: figs([
    [t("سنوات الطاقة", "Energy years"), String(a.length), "", a[0] + "–" + a[a.length - 1]],
    [t("سنوات الحبوب", "Cereal years"), String(b.length), "", b[0] + "–" + b[b.length - 1]],
    [t("السنوات المشتركة", "Common years"), String(common.length), "", common[0] + "–" + common[common.length - 1]]
   ]),
   f: "common = years present in both series",
   as: t("الطاقة الغذائية بتبدأ 2010 لأن الموازين الغذائية الحالية بتبدأ من السنة دي، والحبوب من 1961. المقارنة بينهم لازم تكون داخل النطاق المشترك.",
         "Food energy starts in 2010 because the current balance sheets start there, while cereals start in 1961. Any comparison between them must stay inside the common range."),
   cn: t("المؤشران بيتشاركوا " + common.length + " سنة من " + common[0] + " إلى " + common[common.length - 1] + "، وأي مقارنة بينهم خارج النطاق ده مش ممكنة.",
         "The two indicators share " + common.length + " years from " + common[0] + " to " + common[common.length - 1] + ", and any comparison outside that range is not possible.")
  };
 }
});
