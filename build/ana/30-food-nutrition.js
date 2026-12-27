/* ============================================================================
   Analyses 27–37: food supply and nutrition
   ========================================================================== */
sec("food", "الغذاء والتغذية", "Food supply and nutrition");

ana({
 sec: "food",
 t: ["الطاقة الغذائية المتاحة للفرد: من 2010 لآخر سنة", "Food energy per person: 2010 to the latest year"],
 s: ["المستوى والتغير والترتيب بين الدول العشر", "Level, change, and rank among the ten countries"],
 inds: ["KCAL"],
 ex: {
  what: ["بيقيس متوسط الطاقة الغذائية المتاحة للفرد في اليوم في مصر، ويقارن أول سنة في جداول الموازين الحالية بآخر سنة، ويحط الرقم في ترتيب الدول العشر.",
         "It measures the average food energy available per person per day in Egypt, compares the first year of the current balance sheets with the latest, and ranks it among the ten countries."],
  ana: ["زي ما تحسب سعرات كل الأكل اللي دخل بيت في سنة وتقسمها على أفراده وأيام السنة: الرقم بيقول المتاح، مش اللي أكله كل واحد.",
        "Like adding the calories of all food that entered a household in a year and dividing by people and days: the number says what was available, not what each person ate."],
  where: ["مؤشر الطاقة الغذائية للفرد في جداول الموازين الغذائية بفاوستات، من 2010، لمصر وللدول العشر.",
          "The food supply indicator in FAOSTAT's food balance sheets, from 2010, for Egypt and the ten countries."],
  why: ["لما المتاح يزيد بسرعة أكبر من الاحتياج، الزيادة بتظهر في هدر أو سمنة، ولما يقل، بتظهر في نقص تغذية.",
        "When availability rises faster than need, the extra shows up as waste or obesity; when it falls, undernourishment shows up."]
 },
 run: function () {
  var a = earliest("KCAL", "EGY"), b = latest("KCAL", "EGY");
  var e = rankOf("KCAL", "EGY");
  var g = chg("KCAL", "EGY", 0, 9999);
  return {
   html: figs([
    [t("كيلو كالوري/فرد/يوم " + a.y, "kcal/person/day " + a.y), fmt(a.v, 0), "", ""],
    [t("كيلو كالوري/فرد/يوم " + b.y, "kcal/person/day " + b.y), fmt(b.v, 0), "", sgn(b.v - a.v, 0)],
    [t("التغير", "Change"), pct(g.pct, 1), "", ""],
    [t("الترتيب بين العشر", "Rank among the ten"), e.rank + " / " + CTC.length, "", ""]
   ]),
   f: "change % = (value(" + b.y + ") − value(" + a.y + ")) / value(" + a.y + ") × 100\nrank = position of the latest value among the ten countries",
   as: t("الرقم متاح للاستهلاك البشري مقسوماً على السكان، ومش استهلاك فعلي: فيه هدر على مستوى البيت والمطعم مش داخل في الحساب. والسلسلة كلها بتبدأ 2010 لأن المنهجية الحالية للموازين الغذائية بتبدأ من السنة دي.",
         "The figure is what is available for human consumption divided by population, not actual intake: household and restaurant waste is outside it. The series starts in 2010 because the current food balance methodology begins there."),
   cn: t("الطاقة المتاحة للفرد " + fmt(a.v, 0) + " كيلو كالوري في " + a.y + " و" + fmt(b.v, 0) + " في " + b.y + " (" + pct(g.pct, 1) + ")، والترتيب " + e.rank + " من " + CTC.length + ".",
         "Food energy available per person was " + fmt(a.v, 0) + " kcal in " + a.y + " and " + fmt(b.v, 0) + " in " + b.y + " (" + pct(g.pct, 1) + "), ranking " + e.rank + " of " + CTC.length + ".")
  };
 }
});

ana({
 sec: "food",
 t: ["نصيب القمح من سعرات المصري", "Wheat's share of the Egyptian calorie"],
 s: ["الطاقة من القمح مقسومة على إجمالي الطاقة، آخر سنة مقابل 2010", "Energy from wheat over total energy, latest year against 2010"],
 inds: ["WHEAT_KCAL", "KCAL"],
 ex: {
  what: ["بيحسب نسبة السعرات اللي بتيجي من القمح ومنتجاته من إجمالي السعرات المتاحة للفرد، ويقارنها بالدول العشر.",
         "It computes the share of calories coming from wheat and its products out of total calories available per person, and compares it across the ten countries."],
  ana: ["زي ما تحسب كام رغيف في سلة البيت وتشوفه نسبة من كل الأكل: النسبة بتقول قد إيه البيت معلّق على محصول واحد.",
        "Like counting the loaves in a household's basket as a share of all its food: the share says how far the household hangs on one crop."],
  where: ["مؤشرا الطاقة الغذائية في الموازين الغذائية بفاوستات: البند الإجمالي وبند القمح ومنتجاته، لنفس السنة.",
          "Two food supply indicators in FAOSTAT's balance sheets: the grand total and wheat and products, same year."],
  why: ["كل ما النسبة تعلى، كل ما تقلب سعر القمح أو الاستيراد بيوصل للبيت أسرع وأقوى.",
        "The higher the share, the faster and harder a wheat price or import shock reaches households."]
 },
 run: function () {
  var y = Math.min(latest("KCAL", "EGY").y, latest("WHEAT_KCAL", "EGY").y);
  var k = val("KCAL", "EGY", y), w = val("WHEAT_KCAL", "EGY", y);
  var k0 = val("KCAL", "EGY", 2010), w0 = val("WHEAT_KCAL", "EGY", 2010);
  var rows = CTC.map(function (c) {
   var kk = latest("KCAL", c), ww = latest("WHEAT_KCAL", c);
   return kk && ww ? { c: c, y: kk.y, v: ww.v / kk.v * 100 } : null;
  }).filter(Boolean).sort(function (a, b) { return b.v - a.v; });
  var rank = 1; rows.forEach(function (r, i) { if (r.c === "EGY") rank = i + 1; });
  return {
   html: figs([
    [t("نصيب القمح " + y, "Wheat share " + y), pct(w / k * 100, 1), "", fmt(w, 0) + " / " + fmt(k, 0) + " kcal"],
    [t("نصيب القمح 2010", "Wheat share 2010"), k0 && w0 ? pct(w0 / k0 * 100, 1) : "—", "", ""],
    [t("الترتيب بين العشر", "Rank among the ten"), rank + " / " + rows.length, "", t("الأعلى أولاً", "highest first")],
    [t("أعلى دولة", "Highest"), pct(rows[0].v, 1), "", cname(rows[0].c) + " · " + rows[0].y]
   ]) + tbl([t("الدولة", "Country"), t("السنة", "Year"), t("نصيب القمح", "Wheat share")],
    rows.map(function (r) { return [esc(cname(r.c)), String(r.y), pct(r.v, 1)]; })),
   f: "wheat share = energy from wheat (kcal/person/day) / total food energy (kcal/person/day) × 100",
   as: t("الطاقة من القمح بتحسب كل منتجات القمح (دقيق وعيش ومكرونة)، مش القمح الخام. النسبة على المتاح، مش على المأكول.",
         "Energy from wheat counts all wheat products (flour, bread, pasta), not raw grain. The share is of availability, not of intake."),
   cn: t("القمح بيوفر " + pct(w / k * 100, 1) + " من السعرات المتاحة في مصر سنة " + y + "، وهي المرتبة " + rank + " من " + rows.length + "، وأعلى نسبة عند " + cname(rows[0].c) + " (" + pct(rows[0].v, 1) + ").",
         "Wheat provides " + pct(w / k * 100, 1) + " of available calories in Egypt in " + y + ", rank " + rank + " of " + rows.length + ", with the highest share in " + cname(rows[0].c) + " (" + pct(rows[0].v, 1) + ").")
  };
 }
});

ana({
 sec: "food",
 t: ["البروتين المتاح للفرد", "Protein available per person"],
 s: ["المستوى والتغير والترتيب بين الدول العشر", "Level, change and rank among the ten countries"],
 inds: ["PROTEIN"],
 ex: {
  what: ["بيقيس جرامات البروتين المتاحة للفرد في اليوم، ويقارن 2010 بآخر سنة، ويحط الرقم في ترتيب الدول العشر.",
         "It measures grams of protein available per person per day, compares 2010 with the latest year, and ranks Egypt among the ten countries."],
  ana: ["زي ما تحسب البروتين في سلة أكل البيت وتقسمه على الأفراد: الرقم بيقول جودة السلة مش حجمها.",
        "Like computing the protein in a household's food basket and dividing by its members: the number says the quality of the basket, not its size."],
  where: ["مؤشر البروتين للفرد في الموازين الغذائية بفاوستات، من 2010.",
          "The protein supply indicator in FAOSTAT's food balance sheets, from 2010."],
  why: ["السعرات ممكن تكون كافية والبروتين قليل، وده بيبان في نمو الأطفال وقدرة الجسم على العمل.",
        "Calories can be sufficient while protein is short, which shows up in children's growth and in the body's capacity to work."]
 },
 run: function () {
  var a = earliest("PROTEIN", "EGY"), b = latest("PROTEIN", "EGY");
  var e = rankOf("PROTEIN", "EGY");
  var g = chg("PROTEIN", "EGY", 0, 9999);
  return {
   html: figs([
    [t("جرام/فرد/يوم " + a.y, "g/person/day " + a.y), fmt(a.v, 1), "", ""],
    [t("جرام/فرد/يوم " + b.y, "g/person/day " + b.y), fmt(b.v, 1), "", sgn(b.v - a.v, 1)],
    [t("التغير", "Change"), pct(g.pct, 1), "", ""],
    [t("الترتيب بين العشر", "Rank among the ten"), e.rank + " / " + CTC.length, "", ""]
   ]),
   f: "change % = (value(" + b.y + ") − value(" + a.y + ")) / value(" + a.y + ") × 100",
   as: t("البروتين المتاح مجموع من كل الأغذية، نباتي وحيواني مع بعض، ومفيش تفصيل للمصدر في هذه اللقطة.",
         "Available protein is summed across all foods, plant and animal together; this snapshot holds no split by source."),
   cn: t("البروتين المتاح " + fmt(a.v, 1) + " جرام للفرد يومياً في " + a.y + " و" + fmt(b.v, 1) + " في " + b.y + " (" + pct(g.pct, 1) + ")، والترتيب " + e.rank + " من " + CTC.length + ".",
         "Protein available was " + fmt(a.v, 1) + " g per person per day in " + a.y + " and " + fmt(b.v, 1) + " in " + b.y + " (" + pct(g.pct, 1) + "), ranking " + e.rank + " of " + CTC.length + ".")
  };
 }
});

ana({
 sec: "food",
 t: ["نصيب البروتين من السعرات", "Protein's share of the calories"],
 s: ["مؤشر بسيط لجودة السلة الغذائية", "A simple indicator of diet quality"],
 inds: ["PROTEIN", "KCAL"],
 ex: {
  what: ["بيحوّل البروتين المتاح إلى سعرات (كل جرام 4 سعرات) ويقسمها على إجمالي السعرات، فالنتيجة نسبة السعرات اللي بتيجي من البروتين.",
         "It converts available protein into calories (four per gram) and divides by total calories, giving the share of calories that come from protein."],
  ana: ["زي ما تحسب نسبة اللحمة والخضار في طبق مقابل الرز: النسبة بتقول تركيب الأكل مش كميته.",
        "Like computing the meat and vegetables on a plate against the rice: the ratio describes the composition of the meal, not its size."],
  where: ["مؤشرا البروتين والطاقة للفرد من الموازين الغذائية بفاوستات، لنفس السنة.",
          "The protein and energy per-person indicators from FAOSTAT's balance sheets, same year."],
  why: ["السلة اللي سعراتها كلها من النشويات بتبان كافية في الرقم، لكنها مختلفة في الجودة عن سلة فيها بروتين أكتر.",
        "A basket whose calories are all starch looks adequate in the total, but differs in quality from one with more protein."]
 },
 run: function () {
  var y = Math.min(latest("KCAL", "EGY").y, latest("PROTEIN", "EGY").y);
  var k = val("KCAL", "EGY", y), p = val("PROTEIN", "EGY", y);
  var k0 = val("KCAL", "EGY", 2010), p0 = val("PROTEIN", "EGY", 2010);
  if (!k || !p) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  var sh = p * 4 / k * 100, sh0 = k0 && p0 ? p0 * 4 / k0 * 100 : null;
  return {
   html: figs([
    [t("نصيب البروتين " + y, "Protein share " + y), pct(sh, 1), "", ""],
    [t("نصيب البروتين 2010", "Protein share 2010"), sh0 === null ? "—" : pct(sh0, 1), "", ""],
    [t("البروتين " + y, "Protein " + y), fmt(p, 1), t("جرام", "g"), ""],
    [t("السعرات " + y, "Energy " + y), fmt(k, 0), t("كيلو كالوري", "kcal"), ""]
   ]),
   f: "protein share % = protein (g/person/day) × 4 / food energy (kcal/person/day) × 100",
   as: t("معامل 4 سعرات للجرام هو المعامل الغذائي المتعارف عليه للبروتين. الرقم بيقيس نصيب البروتين من السعرات، ومش بيقيس جودة البروتين ولا نوعه.",
         "The factor of four kilocalories per gram is the standard energy value of protein. The figure measures protein's share of energy, not protein quality or type."),
   cn: t("البروتين بيمثل " + pct(sh, 1) + " من السعرات المتاحة في " + y + (sh0 === null ? "" : "، مقابل " + pct(sh0, 1) + " في 2010") + ".",
         "Protein accounts for " + pct(sh, 1) + " of available calories in " + y + (sh0 === null ? "" : ", against " + pct(sh0, 1) + " in 2010") + ".")
  };
 }
});

ana({
 sec: "food",
 t: ["السعرات ونقص التغذية: علاقة متوقعة ولا لأ؟", "Calories and undernourishment: is the expected relationship there?"],
 s: ["ارتباط بين الطاقة المتاحة للفرد ونسبة نقص التغذية في الدول العشر", "Correlation between available energy per person and undernourishment across the ten countries"],
 inds: ["KCAL", "UNDERNOUR"],
 ex: {
  what: ["بيحسب معامل ارتباط بين الطاقة المتاحة للفرد ونسبة نقص التغذية في الدول العشر، كل دولة بآخر سنة عندها.",
         "It computes the correlation between available energy per person and undernourishment across the ten countries, each at its latest year."],
  ana: ["زي ما تلاحظ إن الفصول اللي فيها كتب أكتر طلبتها درجات أعلى: العلاقة موجودة، لكن مش كل فرق في الدرجة جاي من الكتب.",
        "Like noticing that classes with more books got higher marks: the relationship exists, but not every mark difference comes from the books."],
  where: ["مؤشر الطاقة للفرد ومؤشر نسبة نقص التغذية من فاوستات، كل دولة بآخر سنة متاحة للمؤشرين.",
          "FAOSTAT's energy per person and undernourishment indicators, each country at its latest year for both."],
  why: ["لو العلاقة قوية وعكسية، ده بيأكد إن الرقمين بيقيسوا نفس الحكاية من زاويتين. لو ضعيفة، يبقى فيه عوامل تانية أهم.",
        "If the relationship is strong and negative, the two numbers are measuring the same story from two angles. If weak, other factors matter more."]
 },
 run: function () {
  var pairs = [], rows = [];
  CTC.forEach(function (c) {
   var k = latest("KCAL", c), u = latest("UNDERNOUR", c);
   if (k && u) { pairs.push([k.v, u.v]); rows.push([cname(c), k.y, k.v, ylabel("UNDERNOUR", u.y), u.v]); }
  });
  var r = pearson(pairs);
  if (r === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("عدد الدول", "Countries"), String(pairs.length), "", ""],
    [t("معامل الارتباط", "Correlation coefficient"), fmt(r, 3), "", t("من −1 إلى +1", "from −1 to +1")],
    [t("الاتجاه", "Direction"), r < 0 ? t("عكسي", "negative") : t("طردي", "positive"), "", ""],
    [t("قوة العلاقة", "Strength"), Math.abs(r) > 0.7 ? t("قوية", "strong") : Math.abs(r) > 0.4 ? t("متوسطة", "moderate") : t("ضعيفة", "weak"), "", ""]
   ]) + tbl([t("الدولة", "Country"), t("سنة الطاقة", "Energy year"), t("كيلو كالوري", "kcal"), t("فترة نقص التغذية", "Undernourishment window"), t("%", "%")],
    rows.map(function (x) { return [esc(x[0]), String(x[1]), fmt(x[2], 0), esc(String(x[3])), fmt(x[4], 1)]; })),
   f: "r = Σ(xᵢ−x̄)(yᵢ−ȳ) / √(Σ(xᵢ−x̄)² · Σ(yᵢ−ȳ)²)",
   as: t("الارتباط على " + pairs.length + " دولة فقط، وده عدد صغير؛ معامل الارتباط بيتقلب بسهولة لما النقط قليلة. ونقص التغذية رقمه متوسط ثلاث سنوات، فسنة الطاقة وسنة نقص التغذية مش متطابقين بالضبط.",
         "The correlation rests on only " + pairs.length + " countries, a small number, and a correlation coefficient moves easily with few points. Undernourishment is a three-year average, so its window and the energy year do not match exactly."),
   cn: t("الارتباط بين السعرات ونقص التغذية " + fmt(r, 3) + "، أي علاقة " + (Math.abs(r) > 0.7 ? t("قوية", "strong") : Math.abs(r) > 0.4 ? t("متوسطة", "moderate") : t("ضعيفة", "weak")) + " " + (r < 0 ? t("عكسية", "negative") : t("طردية", "positive")) + " على " + pairs.length + " دولة.",
         "The correlation between calories and undernourishment is " + fmt(r, 3) + ", a " + (Math.abs(r) > 0.7 ? "strong" : Math.abs(r) > 0.4 ? "moderate" : "weak") + " " + (r < 0 ? "negative" : "positive") + " relationship over " + pairs.length + " countries.")
  };
 }
});

ana({
 sec: "food",
 t: ["التقزم بين الأطفال: من 2000 لآخر سنة", "Stunting among children: 2000 to the latest year"],
 s: ["المستوى والتغير والترتيب بين الدول العشر", "Level, change and rank among the ten countries"],
 inds: ["STUNT"],
 ex: {
  what: ["بيقيس نسبة الأطفال دون الخامسة اللي طولهم أقل من الطبيعي لعمرهم، ويقارن 2000 بآخر سنة، ويحط مصر في ترتيب الدول العشر.",
         "It measures the share of children under five whose height is below normal for their age, compares 2000 with the latest year, and ranks Egypt among the ten countries."],
  ana: ["زي ما تقيس طول أطفال في حضانة وتقارنه بمنحنى النمو: اللي بعيد تحت المنحنى بيعكس نقص تغذية متراكم على سنين.",
        "Like measuring children in a nursery against the growth curve: those well below it reflect nutrition shortfalls accumulated over years."],
  where: ["مؤشر التقزم في مؤشرات الأمن الغذائي بفاوستات، تقديرات مشتركة بين الفاو واليونيسف والصحة العالمية، لمصر والدول العشر.",
          "The stunting indicator in FAOSTAT's food security suite, joint FAO, UNICEF and WHO estimates, for Egypt and the ten countries."],
  why: ["التقزم مش جوع يوم، لكنه أثر طويل المدى على التعلم والإنتاجية، وبيتحرك ببطء شديد.",
        "Stunting is not a hungry day but a long-run effect on learning and productivity, and it moves very slowly."]
 },
 run: function () {
  var a = earliest("STUNT", "EGY", 2000), b = latest("STUNT", "EGY");
  var e = rankOf("STUNT", "EGY", 9999, "desc");
  var g = chg("STUNT", "EGY", 0, 9999);
  return {
   html: figs([
    [t("النسبة " + a.y, "Share " + a.y), pct(a.v, 1), "", ""],
    [t("النسبة " + b.y, "Share " + b.y), pct(b.v, 1), "", sgn(b.v - a.v, 1)],
    [t("التغير", "Change"), pct(g.pct, 1), "", ""],
    [t("الترتيب بين العشر", "Rank among the ten"), e.rank + " / " + CTC.length, "", t("الأقل أفضل", "lower is better")]
   ]),
   f: "change % = (value(" + b.y + ") − value(" + a.y + ")) / value(" + a.y + ") × 100",
   as: t("الأرقام تقديرات نموذجية مش مسوح ميدانية كل سنة، والترتيب محسوب من الأقل للأعلى لأن النسبة الأقل أفضل.",
         "The values are modelled estimates rather than annual field surveys, and the ranking runs from lowest to highest because a lower share is better."),
   cn: t("التقزم بين الأطفال " + pct(a.v, 1) + " في " + a.y + " و" + pct(b.v, 1) + " في " + b.y + " (" + pct(g.pct, 1) + ")، والترتيب " + e.rank + " من " + CTC.length + " (الأقل أفضل).",
         "Child stunting was " + pct(a.v, 1) + " in " + a.y + " and " + pct(b.v, 1) + " in " + b.y + " (" + pct(g.pct, 1) + "), ranking " + e.rank + " of " + CTC.length + " where lower is better.")
  };
 }
});

ana({
 sec: "food",
 t: ["السعرات والتقزم: هل السلة الكبيرة بتمنع التقزم؟", "Calories and stunting: does a bigger basket prevent stunting?"],
 s: ["ارتباط بين الطاقة المتاحة والتقزم في الدول العشر", "Correlation between available energy and stunting across the ten countries"],
 inds: ["KCAL", "STUNT"],
 ex: {
  what: ["بيحسب معامل ارتباط بين السعرات المتاحة للفرد ونسبة التقزم بين الأطفال في الدول العشر.",
         "It computes the correlation between calories available per person and child stunting across the ten countries."],
  ana: ["زي ما تلاحظ إن البيت اللي فيه أكل أكتر مش بالضرورة أطفاله أطول: الكمية جزء، والنوعية والصحة جزء تاني.",
        "Like noticing that the household with more food does not automatically have taller children: quantity is one part, quality and health another."],
  where: ["مؤشر الطاقة للفرد ومؤشر التقزم من فاوستات، كل دولة بآخر سنة متاحة.",
          "FAOSTAT's energy per person and stunting indicators, each country at its latest year."],
  why: ["لو الارتباط ضعيف، ده دليل إن السعرات لوحدها مش كفاية لتفسير التقزم، وإن النوعية والعدوى والمية بتلعب دور.",
        "A weak relationship is evidence that calories alone do not explain stunting, and that quality, infection and water play a part."]
 },
 run: function () {
  var pairs = [], rows = [];
  CTC.forEach(function (c) {
   var k = latest("KCAL", c), s = latest("STUNT", c);
   if (k && s) { pairs.push([k.v, s.v]); rows.push([cname(c), k.y, k.v, s.y, s.v]); }
  });
  var r = pearson(pairs);
  if (r === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("عدد الدول", "Countries"), String(pairs.length), "", ""],
    [t("معامل الارتباط", "Correlation coefficient"), fmt(r, 3), "", ""],
    [t("الاتجاه", "Direction"), r < 0 ? t("عكسي", "negative") : t("طردي", "positive"), "", ""],
    [t("قوة العلاقة", "Strength"), Math.abs(r) > 0.7 ? t("قوية", "strong") : Math.abs(r) > 0.4 ? t("متوسطة", "moderate") : t("ضعيفة", "weak"), "", ""]
   ]) + tbl([t("الدولة", "Country"), t("سنة الطاقة", "Energy year"), t("كيلو كالوري", "kcal"), t("سنة التقزم", "Stunting year"), t("%", "%")],
    rows.map(function (x) { return [esc(x[0]), String(x[1]), fmt(x[2], 0), String(x[3]), fmt(x[4], 1)]; })),
   f: "r = Σ(xᵢ−x̄)(yᵢ−ȳ) / √(Σ(xᵢ−x̄)² · Σ(yᵢ−ȳ)²)",
   as: t("نقط قليلة (" + pairs.length + ")، وسنوات غير موحدة، والتقزم تقدير نموذجي. الارتباط هنا سؤال يُفتح، مش نتيجة تُقفل.",
         "Few points (" + pairs.length + "), unmatched years, and modelled stunting. The correlation opens a question rather than settling one."),
   cn: t("الارتباط بين السعرات والتقزم " + fmt(r, 3) + " على " + pairs.length + " دولة، أي علاقة " + (Math.abs(r) > 0.4 ? t("متوسطة", "moderate") : t("ضعيفة", "weak")) + " " + (r < 0 ? t("عكسية", "negative") : t("طردية", "positive")) + ".",
         "The correlation between calories and stunting is " + fmt(r, 3) + " over " + pairs.length + " countries, a " + (Math.abs(r) > 0.4 ? "moderate" : "weak") + " " + (r < 0 ? "negative" : "positive") + " relationship.")
  };
 }
});

ana({
 sec: "food",
 t: ["الغذاء المتاح كلية: زاد ولا لحق السكان؟", "Total food available: did it keep up with population?"],
 s: ["نمو الطاقة المتاحة كلية من 2010، مقابل نمو السكان", "Growth in total available energy since 2010 against population growth"],
 inds: ["KCAL", "POP"],
 ex: {
  what: ["بيحوّل الطاقة للفرد إلى طاقة كلية (بالضرب في السكان)، ويقارن نموها بنمو السكان من 2010 لآخر سنة.",
         "It converts per-person energy into total energy (multiplying by population) and compares its growth with population growth since 2010."],
  ana: ["زي ما تضرب نصيب كل فرد في عدد الأفراد عشان تعرف حجم الأكل في البيت كله، وتشوف كبر أسرع من الناس ولا لأ.",
        "Like multiplying each person's share by the number of people to get the household's total food, then seeing whether it grew faster than the people."],
  where: ["مؤشر الطاقة للفرد ومؤشر السكان من فاوستات، لنفس السنتين. الرقم الكلي حساب البرنامج، مش رقم منشور.",
          "FAOSTAT's energy per person and population indicators, same two years. The total is this app's arithmetic, not a published figure."],
  why: ["ده الفرق بين «البلد بياكل أكتر» و«البلد عنده ناس أكتر»: الاتنين بيرفعوا الاستهلاك الكلي، لكن معناهم مختلف تماماً.",
        "This is the difference between “the country eats more” and “the country has more people”: both raise total consumption, but they mean very different things."]
 },
 run: function () {
  function tot(y) { var k = val("KCAL", "EGY", y), p = val("POP", "EGY", y); return k && p ? k * p : null; }
  var a = 2010, b = Math.min(latest("KCAL", "EGY").y, latest("POP", "EGY").y);
  var ta = tot(a), tb = tot(b);
  var pa = val("POP", "EGY", a), pb = val("POP", "EGY", b);
  if (ta === null || tb === null) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("طاقة كلية " + a, "Total energy " + a), fmt(ta / 1e6, 1), t("مليون كيلو كالوري/يوم", "million kcal/day"), ""],
    [t("طاقة كلية " + b, "Total energy " + b), fmt(tb / 1e6, 1), t("مليون كيلو كالوري/يوم", "million kcal/day"), pct((tb / ta - 1) * 100, 1)],
    [t("نمو السكان", "Population growth"), pct((pb / pa - 1) * 100, 1), "", ""],
    [t("الفارق", "Difference"), sgn((tb / ta - pb / pa) * 100, 1), t("نقطة مئوية", "percentage points"), ""]
   ]),
   f: "total energy = kcal per person per day × population (thousand)\ngrowth % = (value(" + b + ") / value(" + a + ") − 1) × 100",
   as: t("الرقم الكلي بالضرب في السكان، والسكان بالآلاف، فالوحدة مليون كيلو كالوري في اليوم. الرقم للاتجاه فقط، لأن كلا المكونين تقديري.",
         "The total multiplies by population in thousands, so the unit is million kilocalories per day. The figure is for direction only, since both components are estimates."),
   cn: t("الطاقة المتاحة كلية زادت " + pct((tb / ta - 1) * 100, 1) + " من " + a + " إلى " + b + "، والسكان زادوا " + pct((pb / pa - 1) * 100, 1) + "، فالفارق " + sgn((tb / ta - pb / pa) * 100, 1) + " نقطة.",
         "Total available energy grew " + pct((tb / ta - 1) * 100, 1) + " from " + a + " to " + b + " while population grew " + pct((pb / pa - 1) * 100, 1) + ", a gap of " + sgn((tb / ta - pb / pa) * 100, 1) + " points.")
  };
 }
});

ana({
 sec: "food",
 t: ["السعرات من القمح للفرد: بترتفع ولا بتنخفض؟", "Calories from wheat per person: rising or falling?"],
 s: ["طاقة القمح للفرد، 2010 مقابل آخر سنة، ومقارنة بالدول العشر", "Wheat energy per person, 2010 against the latest year, and across the ten countries"],
 inds: ["WHEAT_KCAL"],
 ex: {
  what: ["بيقيس السعرات اليومية اللي بتيجي من القمح للفرد، ويقارن 2010 بآخر سنة، ويحط مصر في ترتيب الدول العشر.",
         "It measures the daily calories coming from wheat per person, compares 2010 with the latest year, and ranks Egypt among the ten countries."],
  ana: ["زي ما تحسب كام رغيف في اليوم للفرد وتشوف الرقم ده كبر ولا صغر مع الوقت.",
        "Like counting loaves per person per day and seeing whether that number grew or shrank over time."],
  where: ["مؤشر الطاقة من القمح ومنتجاته للفرد في الموازين الغذائية بفاوستات، من 2010.",
          "The energy-from-wheat indicator per person in FAOSTAT's balance sheets, from 2010."],
  why: ["لو الرقم ثابت أو بيزيد مع إن السعرات الكلية بتزيد، معناها إن القمح لسه العمود الفقري مش بيتراجع.",
        "If it holds or rises while total calories rise, wheat is still the backbone rather than receding."]
 },
 run: function () {
  var a = earliest("WHEAT_KCAL", "EGY"), b = latest("WHEAT_KCAL", "EGY");
  var e = rankOf("WHEAT_KCAL", "EGY");
  var g = chg("WHEAT_KCAL", "EGY", 0, 9999);
  return {
   html: figs([
    [t("كيلو كالوري " + a.y, "kcal " + a.y), fmt(a.v, 0), "", ""],
    [t("كيلو كالوري " + b.y, "kcal " + b.y), fmt(b.v, 0), "", sgn(b.v - a.v, 0)],
    [t("التغير", "Change"), pct(g.pct, 1), "", ""],
    [t("الترتيب بين العشر", "Rank among the ten"), e.rank + " / " + CTC.length, "", ""]
   ]),
   f: "change % = (value(" + b.y + ") − value(" + a.y + ")) / value(" + a.y + ") × 100",
   as: t("الرقم بيقيس المتاح من القمح للاستهلاك البشري، مش المزروع ولا المستورد. الفرق بينهم هو الاستخدامات الأخرى والهدر.",
         "The figure measures wheat available for human consumption, not what was grown or imported. The difference is other uses and waste."),
   cn: t("السعرات من القمح للفرد " + fmt(a.v, 0) + " في " + a.y + " و" + fmt(b.v, 0) + " في " + b.y + " (" + pct(g.pct, 1) + ")، والترتيب " + e.rank + " من " + CTC.length + ".",
         "Calories from wheat per person were " + fmt(a.v, 0) + " in " + a.y + " and " + fmt(b.v, 0) + " in " + b.y + " (" + pct(g.pct, 1) + "), ranking " + e.rank + " of " + CTC.length + ".")
  };
 }
});

ana({
 sec: "food",
 t: ["مصر مقابل وسيط النظراء في خمسة مؤشرات غذائية", "Egypt against the peer median on five food indicators"],
 s: ["الفرق عن وسيط التسع دول الأخرى، آخر سنة لكل مؤشر", "The gap to the median of the other nine countries, latest year per indicator"],
 inds: ["KCAL", "PROTEIN", "WHEAT_KCAL", "UNDERNOUR", "STUNT"],
 ex: {
  what: ["بيحسب وسيط التسع دول الأخرى في خمسة مؤشرات غذائية، ويقارن رقم مصر بيه في كل واحد.",
         "It computes the median of the other nine countries on five food indicators and compares Egypt's value with it on each."],
  ana: ["زي ما تقارن درجة طالب بمتوسط الفصل بدل ما تقارنها بأعلى طالب أو أقل طالب: المتوسط بيقول موقعه الحقيقي.",
        "Like comparing a student's mark with the class median rather than the top or bottom pupil: the median says where they really stand."],
  where: ["خمسة مؤشرات من فاوستات (الطاقة، البروتين، طاقة القمح، نقص التغذية، التقزم)، ومصر مع تسع دول، كل مؤشر بآخر سنة متاحة لكل دولة.",
          "Five FAOSTAT indicators (energy, protein, wheat energy, undernourishment, stunting) for Egypt and nine peers, each at its latest available year."],
  why: ["الوسيط أقل حساسية من المتوسط للقيم الشاذة، فبيبقى مرجع أعدل لما الدول مختلفة في الحجم.",
        "The median is less sensitive to outliers than the mean, making it a fairer reference when countries differ in size."]
 },
 run: function () {
  var codes = ["KCAL", "PROTEIN", "WHEAT_KCAL", "UNDERNOUR", "STUNT"];
  var rows = codes.map(function (c) {
   var vals = [], e = null;
   CTC.forEach(function (k) {
    var L = latest(c, k);
    if (!L) return;
    if (k === "EGY") e = L; else vals.push(L.v);
   });
   if (!e || !vals.length) return null;
   var m = median(vals);
   return [esc(iname(c)), fmt(e.v, 1), fmt(m, 1), sgn(e.v - m, 1), e.y];
  }).filter(Boolean);
  if (!rows.length) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: tbl([t("المؤشر", "Indicator"), t("مصر", "Egypt"), t("وسيط التسعة", "Median of nine"), t("الفرق", "Gap"), t("السنة", "Year")], rows),
   f: "median = middle value of the nine other countries' latest values\ngap = Egypt − median",
   as: t("الوسيط محسوب على الدول التسعة الأخرى فقط، ومش على مصر، عشان المقارنة تبقى خارجية. كل مؤشر بسنة مختلفة، والفرق بيقارن مستوى مش اتجاه.",
         "The median uses the other nine countries only, not Egypt, so the comparison is external. Each indicator is at a different year, and the gap compares levels, not trends."),
   cn: t("مصر أعلى من وسيط النظراء في " + rows.filter(function (r) { return String(r[3]).charAt(0) === "+"; }).length + " من " + rows.length + " مؤشرات، وأقل في الباقي. الجدول بيقول الفرق في كل واحد بالرقم.",
         "Egypt is above the peer median on " + rows.filter(function (r) { return String(r[3]).charAt(0) === "+"; }).length + " of " + rows.length + " indicators and below on the rest, with the gap shown for each.")
  };
 }
});

ana({
 sec: "food",
 t: ["نصيب مصر من الجياع في المنطقة", "Egypt's share of the region's undernourished people"],
 s: ["عدد من يعانون نقص التغذية في مصر مقابل مجموع الدول العشر", "Undernourished people in Egypt against the ten-country total"],
 inds: ["UNDERNOUR_N"],
 ex: {
  what: ["بيقارن عدد من يعانون نقص التغذية في مصر بمجموع نفس العدد في الدول العشر، في آخر فترة متاحة.",
         "It compares the number of undernourished people in Egypt with the same number summed across the ten countries in the latest available period."],
  ana: ["زي ما تحسب نصيب بيت واحد من عدد المحتاجين في الحي: الرقم بيقول حجم المسؤولية مش نسبتها.",
        "Like computing one household's share of the neighbourhood's people in need: the number says the size of the need, not its rate."],
  where: ["مؤشر عدد من يعانون نقص التغذية (بالمليون) من مؤشرات الأمن الغذائي بفاوستات، متوسط ثلاث سنوات، لكل دولة.",
          "FAOSTAT's number of undernourished people (millions) from the food security suite, a three-year average, for each country."],
  why: ["النسبة المئوية ممكن تبان صغيرة في بلد كبير، لكن العدد هو اللي بيتحول لاحتياج فعلي في الأكل والدعم.",
        "A percentage can look small in a large country, but the headcount is what turns into actual need for food and support."]
 },
 run: function () {
  var rows = rankAt("UNDERNOUR_N", 9999, "desc");
  var tot = sum(rows.map(function (r) { return r.v; }));
  var e = null; rows.forEach(function (r) { if (r.cty === "EGY") e = r; });
  if (!e) return { html: note(t("بيانات غير كافية.", "Not enough data.")) };
  return {
   html: figs([
    [t("مصر", "Egypt"), fmt(e.v, 1), t("مليون نسمة", "million people"), ylabel("UNDERNOUR_N", e.y)],
    [t("مجموع العشر", "Ten-country total"), fmt(tot, 1), t("مليون نسمة", "million people"), t("محسوب", "computed")],
    [t("نصيب مصر", "Egypt's share"), pct(e.v / tot * 100, 1), "", ""],
    [t("الترتيب", "Rank"), e.rank + " / " + rows.length, "", ""]
   ]),
   f: "share = undernourished in Egypt / Σ undernourished in the ten countries × 100",
   as: t("العدد منشور كمتوسط ثلاث سنوات لكل دولة، والمجموع حساب البرنامج. السنوات متقاربة لكن مش متطابقة، فالنتيجة تقريبية.",
         "Each country's number is a published three-year average and the total is this app's arithmetic. The windows are close but not identical, so the result is approximate."),
   cn: t("مصر فيها " + fmt(e.v, 1) + " مليون نسمة يعانون نقص التغذية في " + ylabel("UNDERNOUR_N", e.y) + "، أي " + pct(e.v / tot * 100, 1) + " من مجموع الدول العشر.",
         "Egypt has " + fmt(e.v, 1) + " million undernourished people in " + ylabel("UNDERNOUR_N", e.y) + ", " + pct(e.v / tot * 100, 1) + " of the ten-country total.")
  };
 }
});
