/* ============================================================================
   Part 2 of 4: plain explanations for every screen, chart, table and control
   ========================================================================== */
var EX = {
 "screen:overview": {
  what: ["الصفحة دي بتعرض آخر رقم نشرته الفاو لكل مؤشر من المؤشرات التسعة والثلاثين، لمصر، في كروت واضحة، وتحتها جدول يقول كل مؤشر من أي سنة لأي سنة وكام سنة ناقصة في النص.",
         "This screen shows the latest number FAO published for each of the thirty-nine indicators for Egypt, in clear cards, followed by a table that says which years each indicator covers and how many years are missing in between."],
  ana: ["زي لوحة عدادات في مخبز: كل عداد له اسم ووحدة قياس، وتحت كل عداد ورقة مكتوب فيها مين أصدر الرقم وامتى. مش رقم واحد مبهم في نص الصفحة.",
        "Like the gauge panel of a bakery: every gauge has a name and a unit, and under each one a label saying who issued the reading and when. Not one mysterious number in the middle of the page."],
  where: ["كل الأرقام من فاوستات — قاعدة الفاو الإحصائية — ومكتوب تحت كل كارت كود المؤشر والسنة والجدول اللي جه منه. تاريخ سحب البيانات مكتوب في صفحة المصادر والمنهج.",
          "Every number comes from FAOSTAT, FAO's statistical database, and each card names the indicator code, the year and the dataset it came from. The download date is on the sources-and-method screen."],
  why: ["عشان تاخد صورة سريعة عن أكل مصر وزراعتها في نص دقيقة، وفي نفس الوقت تقدر تتأكد من أي رقم بنفسك من الملف الأصلي اللي اتنزل من الفاو.",
        "So you get a quick picture of Egypt's food and farming in half a minute, while still being able to check any number yourself against the original file downloaded from FAO."]
 },
 "screen:series": {
  what: ["الصفحة دي بتعرض المؤشر اللي تختاره سنة بسنة، لأي مجموعة من الدول العشر تحددها. الرسم بيوضح الشكل، والجدول بيعرض كل سنة برقمها.",
         "This screen shows the indicator you pick year by year, for any set of the ten countries you choose. The chart shows the shape; the table shows every year with its number."],
  ana: ["زي كشف حساب: الرسم بيوريك الاتجاه، والجدول بيوريك كل حركة بتاريخها. الاتنين من نفس البيانات.",
        "Like a bank statement: the chart shows the trend, the table shows every entry with its date. Both come from the same data."],
  where: ["من فاوستات مباشرة بلا أي تعديل. لو الفاو مش ناشرة رقم لسنة معينة، الخلية تبقى «—» والخط يقف عند السنة دي ويكمل بعدها.",
          "Straight from FAOSTAT with no adjustment. If FAO published no number for a year, the cell shows a dash and the line stops there and resumes after the gap."],
  why: ["الاتجاه أهم من رقم سنة واحدة. الرسم بيوريك هل المؤشر بيتحسن بسرعة ولا ببطء، والجدول بيديك الرقم اللي تنقله أو تحسب بيه.",
        "The trend matters more than a single year. The chart shows whether things are improving quickly or slowly, and the table gives you the number to quote or compute with."]
 },
 "screen:compare": {
  what: ["نفس المؤشر في الدول العشر جانب بعض، بآخر سنة متاحة لكل دولة. الرسم أفقى عشان الأسماء تتقرأ، والجدول تحته فيه الرقم وسنته وعدد السنوات المتاحة.",
         "The same indicator for the ten countries side by side, using each country's latest available year. The chart is horizontal so the names are readable; the table below gives the value, its year, and how many years are available."],
  ana: ["زي ما تحط عشر عربيات على ميزان واحد، كل واحدة بآخر قراءة عندها، وتكتب جنب كل قراءة تاريخ القياس.",
        "Like putting ten cars on one scale, each with its most recent reading, and writing the date of each reading next to it."],
  where: ["من فاوستات، مؤشر واحد لكل الدول. سنة كل دولة مكتوبة جنب رقمها لأن السنوات مش واحدة دايماً، خصوصاً في المؤشرات اللي وقفت عند سنة قديمة.",
          "FAOSTAT, one indicator for all countries. Each country's year is written next to its value because the years are not always the same, especially for indicators that stop at an older year."],
  why: ["عشان تعرف موقع مصر الحقيقي بالنسبة لدول شبهها، بدل ما تشوف رقمها لوحده من غير مرجع.",
        "So you can see where Egypt really stands next to comparable countries, instead of reading its number with no reference point."]
 },
 "screen:simulate": {
  what: ["القسم ده بياخد آخر رقم مقاس ويطبّق عليه معدل تغيير تختاره أنت، لسنين جاية. مش بيانات: ده حساب ظاهر بالمعادلة، ومكتوب عليه «إسقاط» في كل مكان.",
         "This section takes the latest measured value and applies a rate of change you choose, forward in time. It is not data: it is arithmetic with the formula shown, and it is labelled a projection everywhere."],
  ana: ["زي ما تحسب ميعاد وصولك لو مشيت بنفس السرعة الحالية: الرقم مفيد للتخطيط، لكنه مش وعد — لو السرعة اتغيرت، الوصول يتغير.",
        "Like working out your arrival time if you keep your current speed: useful for planning, but not a promise. If the speed changes, the arrival time changes."],
  where: ["نقطة البداية رقم حقيقي من فاوستات (مؤشر وسنة مكتوبين). باقي الأرقام حساب البرنامج من المعدل اللي اخترته، ومفيش أي رقم منها منشور من الفاو.",
          "The starting point is a real FAOSTAT number (indicator and year named). Every later number is this app's arithmetic from the rate you chose; none of them is published by FAO."],
  why: ["عشان تشوف أثر معدل معين: لو التحسن استمر بنفس السرعة، فين نكون بعد عشر سنين؟ ولو ابطأ، إيه الفرق؟",
        "So you can see what a given rate does: if improvement continues at the same speed, where do we land in ten years, and what changes if it slows?"]
 },
 "screen:analyses": {
  what: ["الصفحة دي فيها التحليلات المرقّمة: كل واحد بيحسب أرقامه من البيانات المخزّنة، ويكتب المعادلة والافتراض والخلاصة بالكلام العادي.",
         "This screen holds the numbered analyses: each one computes its figures from the stored data and writes the formula, the assumption and a plain-language conclusion."],
  ana: ["زي تقرير مفتش زراعي: قياس، ثم شرح إزاي اتقاس، ثم جملة واحدة معناها إيه. مش جدول أرقام من غير تفسير.",
        "Like an agronomist's field note: a measurement, then how it was measured, then one sentence on what it means. Not a table of numbers with no reading."],
  where: ["من نفس اللقطة المخزّنة من فاوستات. كل تحليل بيسمّي المؤشر والسنة جوه أرقامه.",
          "From the same stored FAOSTAT snapshot. Every analysis names the indicator and the year inside its own figures."],
  why: ["عشان تعرف مش بس الرقم، لكن إيه اللي بيقوله وإيه اللي مايقولهوش. التحليل بيقف عند الوصف، ومابيدّعيش سبب.",
        "So you get not just the number but what it does and does not say. The analyses stop at description and do not claim causes."]
 },
 "screen:sources": {
  what: ["الصفحة دي بتقول المصدر بالظبط: مين نشر البيانات، بأي ترخيص، إزاي البرنامج سحبها، وإيه حدودها.",
         "This screen states the source exactly: who published the data, under which licence, how the app downloaded it, and what its limits are."],
  ana: ["زي الملصق على شيكارة تقاوي: الصنف، المصدر، والتحذيرات. لو مش عارف المصدر، مش تقدر تعتمد على الرقم.",
        "Like the label on a seed sack: the variety, the source, and the warnings. Without the source, you cannot rely on the number."],
  where: ["فيها كود كل مؤشر كما هو في فاوستات، والملف اللي اتسحبت منه البيانات، وتاريخ السحب، وتاريخ آخر تحديث لكل جدول عند الفاو.",
          "It lists each indicator's code as FAOSTAT writes it, the file the data came from, the download date, and the last update date of each dataset at FAO."],
  why: ["عشان أي حد يقدر يعيد نفس الأرقام بنفسه، ويعرف إيه اللي البرنامج ماعندهوش إجابة عليه.",
        "So anyone can reproduce the same numbers, and know what this app does not answer."]
 },
 "chart:overview-wheat": {
  what: ["خط لكل دولة: إنتاجية القمح بالكيلوجرام من الهكتار، من 1961 لآخر سنة منشورة.",
         "One line per country: wheat yield in kilograms per hectare, from 1961 to the latest published year."],
  ana: ["زي ما تقيس محصول فدان عند أربع مزارع كل سنة: نفس الأرض تقريباً، لكن النتيجة بتقول مين بيحصد أكتر من الهكتار.",
        "Like measuring the harvest of four farms every year: roughly the same kind of land, but the result says who gets more from each hectare."],
  where: ["مؤشر إنتاجية القمح من فاوستات، سنة بسنة، بلا أي ملء للفراغات. الرقم هو المحصول مقسوماً على المساحة المحصودة كما تحسبه الفاو.",
          "FAOSTAT wheat yield, year by year, with no gap filling. The number is the harvest divided by the harvested area, as FAO computes it."],
  why: ["الإنتاجية هي الجزء اللي مش بيعتمد على التوسع في الأرض. مصر بتزرع مساحة قمح شبه ثابتة، فأي زيادة في المحصول لازم تيجي من الإنتاجية.",
        "Yield is the part that does not depend on taking more land. Egypt sows a nearly fixed wheat area, so any increase in the harvest has to come from yield."]
 },
 "chart:overview-kcal": {
  what: ["خط واحد لمصر: متوسط الطاقة الغذائية المتاحة للفرد في اليوم، من 2010 لآخر سنة في جداول الموازين الغذائية.",
         "One line for Egypt: the average food energy available per person per day, from 2010 to the latest year in the food balance sheets."],
  ana: ["زي ما تحسب سعرات الأكل اللي دخل البيت في السنة وتقسمها على عدد أفراد البيت وأيام السنة: الرقم بيقول متوسط المتاح، مش اللي أكله كل واحد.",
        "Like adding up the calories that entered a household in a year and dividing by people and days: the number says what was available on average, not what each person ate."],
  where: ["مؤشر الطاقة الغذائية من جداول الموازين الغذائية في فاوستات، لمصر، 2010–2024. الفاو بتحسبه من المتاح للاستهلاك البشري مقسوماً على السكان وعدد الأيام.",
          "The food supply indicator from FAOSTAT's food balance sheets, Egypt, 2010–2024. FAO computes it from what is available for human consumption, divided by population and days."],
  why: ["لما المتاح للفرد يزيد بسرعة أكبر من الاحتياج، الزيادة بتظهر في هدر أو سمنة، ولما يقل، بتظهر في نقص تغذية. الرقم بيقول اتجاه المتاح.",
        "When what is available per person rises faster than need, the extra shows up as waste or obesity; when it falls, undernourishment shows up. The number says which way availability is moving."]
 },
 "chart:series": {
  what: ["خط لكل دولة مختارة، سنة بسنة. لو سنة ناقصة، الخط بيقف عندها ويكمل بعدها من غير ما يوصّل النقطتين.",
         "One line per selected country, year by year. If a year is missing, the line stops there and resumes after it without joining the two points."],
  ana: ["زي صورة فيها جزء مقطوع: بنشوف الجزء الموجود، وبنسيب الفراغ فاضي بدل ما نلوّن عليه.",
        "Like a photo with a torn strip: you see what exists, and you leave the gap empty instead of painting over it."],
  where: ["البيانات المخزّنة من فاوستات. الفراغ معناه «الفاو مش ناشرة رقم»، ومش معناه صفر.",
          "The stored FAOSTAT data. A gap means FAO published no number, not that the value was zero."],
  why: ["عشان ماتقارنش نقطتين بينهم فراغ كبير كأنهم متصلين، وتعرف بالظبط أي سنين فيها دليل وأي سنين مافيهاش.",
        "So you do not read two points across a big gap as if they were connected, and you know exactly which years have evidence and which do not."]
 },
 "chart:compare": {
  what: ["أعمدة أفقية: طول العمود هو قيمة المؤشر، وكل عمود مكتوب جنبه الرقم وسنته.",
         "Horizontal bars: the bar length is the indicator value, and each bar is labelled with its number and year."],
  ana: ["زي ما تصفّ عشر مساطر جنب بعض على حيطة واحدة، كل واحدة بعلامة عند آخر قياس ليها.",
        "Like ten rulers lined up on one wall, each with a mark at its most recent measurement."],
  where: ["فاوستات، آخر سنة متاحة لكل دولة على حدة.",
          "FAOSTAT, each country's own latest available year."],
  why: ["المقارنة البصرية أسرع من جدول، بشرط إنك تفضل شايف سنة كل عمود.",
        "Visual comparison is faster than a table, provided you keep seeing each bar's year."]
 },
 "chart:sim": {
  what: ["الجزء المتصل هو التاريخ المقاس، والجزء المتقطع هو الإسقاط المحسوب من المعدل اللي اخترته.",
         "The solid part is measured history; the dashed part is the projection computed from the rate you chose."],
  ana: ["زي خط الرسم على الأرض: الجزء اللي اتخط فعلاً بلون، والجزء اللي متوقع تكملة بخط متقطع — لو المشية اتغيرت، التكملة تتغير.",
        "Like a line drawn on the floor: the part already walked is solid, the expected continuation is dashed. If the pace changes, the continuation changes."],
  where: ["نقطة البداية رقم منشور من فاوستات؛ كل ما بعدها حساب البرنامج.",
          "The starting point is a published FAOSTAT number; everything after it is this app's arithmetic."],
  why: ["عشان تفرّق بالعين بين اللي اتقاس واللي اتوقع، من غير ما تحتاج تقرا الأرقام.",
        "So your eye separates what was measured from what was projected without reading the numbers."]
 },
 "table:coverage": {
  what: ["جدول بيقول لكل مؤشر: أول سنة، آخر سنة، عدد السنوات اللي فيها رقم، وعدد السنوات الناقصة في النص.",
         "A table that says, for each indicator: the first year, the last year, how many years carry a number, and how many years are missing in between."],
  ana: ["زي كشف حضور: مش بس درجات، لكن كام حصة اتسجلت وكام حصة فاضية.",
        "Like an attendance sheet: not only the marks, but how many sessions were recorded and how many are blank."],
  where: ["محسوب من اللقطة المخزّنة نفسها، مؤشر بمؤشر، لمصر.",
          "Computed from the stored snapshot itself, indicator by indicator, for Egypt."],
  why: ["عشان تعرف قبل ما تبني على مؤشر: بياناته كاملة ولا فيها فراغات؟ المؤشرات اللي فيها فراغات كبيرة ماينفعش ترسم عليها خط سنة بسنة.",
        "So you know before relying on an indicator whether its data is complete or has holes. Indicators with big holes are not suitable for a year-by-year line."]
 },
 "table:series": {
  what: ["كل صف سنة، وكل عمود دولة، والخلية فيها الرقم أو «—» لو مفيش رقم منشور.",
         "Each row is a year, each column a country, and each cell holds the number or a dash when none was published."],
  ana: ["زي جدول مباريات: التقاطع بين الفريق والسنة بيقول النتيجة، ولو الماتش ماتلعبش بتلاقي شرطة.",
        "Like a fixture table: the crossing of team and year gives the result, and a match that was not played leaves a dash."],
  where: ["اللقطة المخزّنة من فاوستات بلا تعديل.",
          "The stored FAOSTAT snapshot, unmodified."],
  why: ["عشان تنقل رقم محدد بدقته، وتعرف إذا كانت السنة اللي بتتكلم عنها موجودة أصلاً.",
        "So you can quote a specific number precisely, and know whether the year you are talking about exists at all."]
 },
 "table:compare": {
  what: ["لكل دولة: القيمة، السنة، عدد السنوات المتاحة، والفرق عن أعلى وأقل دولة في نفس المؤشر.",
         "For each country: the value, the year, how many years are available, and the gap to the highest and lowest country on the same indicator."],
  ana: ["زي ترتيب في مسابقة مع توضيح إن كل متسابق جرى في يوم مختلف.",
        "Like a race ranking that notes each runner ran on a different day."],
  where: ["فاوستات، وكل رقم بسنتنه.",
          "FAOSTAT, and every number with its year."],
  why: ["عشان المقارنة تبقى عادلة وواضحة: مين أعلى، بكم، وسنة كام.",
        "So the comparison is fair and clear: who is higher, by how much, and in which year."]
 },
 "ctl:lang": {
  what: ["زرار بيغيّر لغة العرض بين العربي والإنجليزي، والقائمة اللي جنبه بتحدد اللغة اللي البرنامج يفتح بيها في المرة الجاية.",
         "A button that switches the display language between Arabic and English, and the list beside it sets the language the app opens with next time."],
  ana: ["زي ما تختار لغة القائمة في التلفزيون: التغيير فوري، والاختيار بيفضل محفوظ.",
        "Like choosing the menu language on a TV: the change is instant and the choice is remembered."],
  where: ["إعداد محلي على جهازك، محفوظ في المتصفح، ومش بيتبعت لأي مكان.",
          "A local setting on your device, stored by the browser, not sent anywhere."],
  why: ["عشان تفتح البرنامج باللغة اللي تريحك، وتغيّرها في أي لحظة من غير ما تفقد مكانك.",
        "So you can open the app in the language you prefer and switch at any moment without losing your place."]
 },
 "ctl:indicator": {
  what: ["قائمة فيها المؤشرات التسعة والثلاثين المتاحة، بتسميتها ووحدتها.",
         "A list of the thirty-nine available indicators with their names and units."],
  ana: ["زي اختيار القناة: كل قناة محتوى مختلف، لكن نفس الشاشة.",
        "Like changing the channel: different content, same screen."],
  where: ["أسماء المؤشرات من فاوستات، مترجمة هنا للعربي. الوحدة هي اللي بتستخدمها الفاو بالحرف.",
          "Indicator names come from FAOSTAT and are translated here into Arabic. The unit is the one FAO uses, literally."],
  why: ["عشان تتنقل بين المؤشرات بسرعة وتقارن بينهم على نفس الشكل.",
        "So you can move between indicators quickly and compare them in the same layout."]
 },
 "ctl:countries": {
  what: ["أزرار بتضيف أو تشيل دولة من الرسم والجدول. مصر موجودة دايماً كمرجع.",
         "Buttons that add or remove a country from the chart and table. Egypt is always included as the reference."],
  ana: ["زي ما تختار مين يقف في الصورة: كل ما قللت الناس، الصورة بقت أوضح.",
        "Like choosing who stands in the photo: the fewer people, the clearer the picture."],
  where: ["قائمة الدول جزء من البرنامج؛ البيانات لكل دولة من فاوستات.",
          "The country list is part of the app; each country's data comes from FAOSTAT."],
  why: ["عشان ماتزحمش الرسم بعشر خطوط لما تكون مهتم بدولتين.",
        "So you are not crowding the chart with ten lines when you care about two."]
 },
 "ctl:export": {
  what: ["زرار بيحمّل البيانات اللي على الشاشة كملف CSV يفتح في Excel، بكل رقم وسنته.",
         "A button that downloads the data on screen as a CSV file that opens in Excel, with every number and its year."],
  ana: ["زي ما تصوّر الصفحة، لكن بدل صورة بتاخد الجدول نفسه قابل للتعديل.",
        "Like taking a photo of the page, except you get the table itself, editable."],
  where: ["من نفس اللقطة المخزّنة، بدون أي تعديل. الملف بيتنزل على جهازك.",
          "From the same stored snapshot, unadjusted. The file downloads to your device."],
  why: ["عشان تكمل شغلك في Excel أو تبعت الأرقام لحد يتحقق منها.",
        "So you can continue in Excel or send the numbers to someone to check."]
 },
 "method:source": {
  what: ["المصدر هو فاوستات، قاعدة الفاو الإحصائية للأغذية والزراعة، وملفاتها الرسمية للتنزيل الكامل.",
         "The source is FAOSTAT, FAO's statistical database for food and agriculture, and its official bulk download files."],
  ana: ["زي ما تاخد القمح من الصومعة نفسها بدل ما تشتريه من كيس في السوق: نفس الحبة، وأقرب للمصدر.",
        "Like taking wheat from the silo itself instead of buying a bag in the market: same grain, closer to the source."],
  where: ["اسم كل ملف تنزيل وتاريخ آخر تحديث له عند الفاو مكتوبين في صفحة المصادر، وتاريخ السحب محفوظ داخل الملف.",
          "Each download file's name and FAO's last-update date are written on the sources screen, and the download date is stored inside the file."],
  why: ["عشان أي حد يعيد نفس الأرقام بنفسه في أي وقت، من نفس الملفات المفتوحة.",
        "So anyone can reproduce the same numbers at any time from the same open files."]
 },
 "method:limits": {
  what: ["حدود الاستخدام: أرقام الفاو كثير منها تقديرات محسوبة بنماذج، وبعض الجداول اتغيرت منهجيتها في 2010، وفيه مؤشرات وقفت عند سنة قديمة، وفيه فراغات.",
         "The limits: many FAO numbers are model-based estimates, some tables changed methodology in 2010, some indicators stop at an older year, and some years are missing."],
  ana: ["زي خريطة الطريق: بتوصلك، لكنها مش صورة فضائية لكل حجر.",
        "Like a road map: it gets you there, but it is not a satellite photo of every stone."],
  where: ["كل مؤشر مكتوب جنبه اسمه الرسمي وكوده والجدول اللي جه منه، وتقدر ترجع لصفحة المؤشر عند الفاو لتفاصيل طريقة التقدير.",
          "Each indicator is listed with its official name, code and source dataset, and you can go to FAO's indicator page for how the estimate is made."],
  why: ["عشان ماتبنيش قرار كبير على رقم تقديري كأنه إحصاء دقيق، وتعرف الفرق بين «اتقاس» و«اتقدّر».",
        "So you do not build a big decision on an estimate as if it were an exact count, and you know the difference between measured and estimated."]
 },
 "method:formula": {
  what: ["كل معادلة مستخدمة مكتوبة نصاً تحت التحليل اللي بيستخدمها، بنفس الرموز.",
         "Every formula used is written out under the analysis that uses it, with the same symbols."],
  ana: ["زي وصفة طبخ مكتوبة: تقدر تعيدها بنفسك وتشوف النتيجة.",
        "Like a written recipe: you can repeat it yourself and see the result."],
  where: ["المعادلات مكتوبة في البرنامج، وبتشتغل على الأرقام المخزّنة فقط.",
          "The formulas live in the app and operate only on the stored numbers."],
  why: ["عشان ماتكونش مضطر تثق في رقم من غير ما تعرف إزاي اتولد.",
        "So you never have to trust a number without knowing how it was produced."]
 },
 "method:licence": {
  what: ["الترخيص اللي بتعلنه الفاو لبياناتها الإحصائية: CC BY 4.0 مع شروط إضافية مكتوبة في صفحة شروط استخدام قواعد البيانات الإحصائية.",
         "The licence FAO states for its statistical databases: CC BY 4.0 with additional terms written in its Statistical Database Terms of Use."],
  ana: ["زي رخصة استخدام أرض: تقدر تزرع فيها وتعطي المحصول لحد تاني، بشرط تسمّي صاحب الأرض وماتقولش إنه وافق على خطتك.",
        "Like a land-use permit: you may farm it and pass the harvest on, provided you name the landowner and do not claim they approved your plan."],
  where: ["نص الترخيص والشروط منقولة في صفحة المصادر مع رابطها، والاقتباس المطلوب مكتوب بالصيغة اللي طلبتها الفاو.",
          "The licence text and terms are reproduced on the sources screen with their link, and the required citation is written in the format FAO asks for."],
  why: ["عشان تعرف بالظبط إيه المسموح وإيه الممنوع قبل ما تستخدم الأرقام في شغل أو منتج.",
        "So you know exactly what is allowed and what is not before using the numbers in work or a product."]
 }
};
