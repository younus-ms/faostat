/* ============================================================================
   Part 3 of 4: what each indicator measures, in plain words
   ========================================================================== */
var INDEX = {};

INDEX.WHEAT_P = {
 what: ["كم طن قمح حصدتها الدولة في السنة. الرقم إجمالي المحصول كله، مش متوسط للفدان ولا سعر.",
        "How many tonnes of wheat a country harvested in the year. The total harvest, not a yield per field and not a price."],
 ana: ["زي ما توزن محصول السنة كلها عند طاحونة واحدة: الرقم بيقول حجم الحصاد، ومش بيقول حاجة عن جودة الحبة ولا عن سعرها.",
       "Like weighing the whole year's harvest at one mill: the number says how much grain there is, not how good it is or what it sells for."],
 where: ["فاوستات، جدول الإنتاج النباتي والحيواني، بند القمح، عنصر الإنتاج، بالطن. الفاو بتجمعها من الجهات الوطنية وبتقدّر الناقص.",
         "FAOSTAT, the crops and livestock products dataset, item Wheat, element Production, in tonnes. FAO assembles it from national sources and estimates what is missing."],
 why: ["حجم الحصاد هو أول رقم في أي حديث عن الأمن الغذائي: قارنه بالاستهلاك تعرف قد إيه البلد بتعتمد على الاستيراد.",
       "The size of the harvest is the first number in any food-security conversation: compare it with consumption and you see how far the country depends on imports."]
};
INDEX.WHEAT_A = {
 what: ["كم هكتار اتزرع قمح واتحصد فعلاً في السنة. المساحة المحصودة، مش المساحة المزروعة، لأن جزء ممكن يتلف قبل الحصاد.",
        "How many hectares of wheat were actually harvested in the year. Harvested area, not planted area, because part of a crop can fail before harvest."],
 ana: ["زي ما تعد الفدادين اللي طلع منها محصول فعلاً، مش اللي اتزرعت وبس.",
       "Like counting the fields that actually produced a crop, not every field that was sown."],
 where: ["فاوستات، بند القمح، عنصر المساحة المحصودة، بالهكتار.",
         "FAOSTAT, item Wheat, element Area harvested, in hectares."],
 why: ["مع الإنتاج، المساحة بتقول هل الزيادة جات من أرض أكتر ولا من إنتاجية أعلى — وده الفرق بين التوسع الأفقي والرأسي.",
       "Together with production, area says whether growth came from more land or from higher yields, which is the difference between horizontal and vertical expansion."]
};
INDEX.WHEAT_Y = {
 what: ["كم كيلوجرام قمح طلعت من كل هكتار في السنة. الفاو بتحسبها بقسمة الإنتاج على المساحة المحصودة.",
        "How many kilograms of wheat came from each hectare in the year. FAO computes it as production divided by harvested area."],
 ana: ["زي ما تقيس محصول الفدان: نفس المساحة، لكن النتيجة بتقول قوة الأرض والمية والتقاوي والطريقة.",
       "Like measuring the harvest of one feddan: same land, but the result reflects soil, water, seed and method."],
 where: ["فاوستات، بند القمح، عنصر الإنتاجية، كجم/هكتار. مش تقدير مستقل: هي قسمة الإنتاج على المساحة في نفس الجدول.",
         "FAOSTAT, item Wheat, element Yield, kg/ha. It is not an independent estimate: it is production divided by area in the same table."],
 why: ["الإنتاجية هي المؤشر اللي بيقول هل البلد بيستخرج أكتر من أرضه، وده المحدد الحقيقي في بلد صحراوي زي مصر.",
       "Yield is the indicator that says whether a country gets more from its land, and that is the real constraint in a desert country like Egypt."]
};
INDEX.MAIZE_P = {
 what: ["كم طن ذرة حصدتها الدولة في السنة، بكل أنواعها.",
        "How many tonnes of maize a country harvested in the year, all types together."],
 ana: ["زي عداد محصول في مخزن علف: بيقول كام طن دخل، ومش بيقول كام راح للأكل وكام للعلف.",
       "Like a feed-store counter: it says how many tonnes came in, not how much went to people and how much to animals."],
 where: ["فاوستات، بند الذرة، عنصر الإنتاج، بالطن.",
         "FAOSTAT, item Maize, element Production, in tonnes."],
 why: ["الذرة في مصر محصول علف أساسي، فحجمها بيقول حاجة عن اللحوم واللبن والأسعار، مش عن رغيف العيش.",
       "In Egypt maize is mainly a feed crop, so its size says something about meat, milk and prices, not about the bread loaf."]
};
INDEX.RICE_P = {
 what: ["كم طن أرز شعيري (غير مقشور) حصدتها الدولة في السنة.",
        "How many tonnes of paddy (unmilled) rice a country harvested in the year."],
 ana: ["زي ما توزن الأرز قبل التقشير: الرقم أكبر من الأرز اللي في الكيس، لأن القشرة والردة لسه فيه.",
       "Like weighing rice before milling: the number is bigger than the rice in the bag because husk and bran are still in it."],
 where: ["فاوستات، بند الأرز، عنصر الإنتاج، بالطن، وهو وزن الشعير وليس المبيض.",
         "FAOSTAT, item Rice, element Production, in tonnes, and it is paddy weight, not milled rice."],
 why: ["الأرز محصول مية بامتياز، فتقلبه سنة بسنة بيقول حاجة عن توفر المية وسياسة الزراعة، خصوصاً في الدلتا.",
       "Rice is a water-intensive crop, so its year-to-year swing says something about water availability and cropping policy, especially in the Delta."]
};
INDEX.CEREAL_P = {
 what: ["إجمالي الحبوب: قمح وذرة وأرز وشعير وحبوب أخرى، بالطن. بند إجمالي تحسبه الفاو من مكوناته.",
        "All cereals together: wheat, maize, rice, barley and other grains, in tonnes. An aggregate FAO computes from the components."],
 ana: ["زي ما تجمع كل الغلال في شونة واحدة: الرقم بيقول حجم المخزون، ومش بيقول نوعه.",
       "Like gathering all the grain into one silo: the number says how much there is, not what kind."],
 where: ["فاوستات، بند الحبوب الأساسية، عنصر الإنتاج، بالطن. البند إجمالي، فماينفعش تجمعه مع بنود الحبوب الفرعية في نفس الحساب وإلا تتحسب مرتين.",
         "FAOSTAT, item Cereals, primary, element Production, in tonnes. It is an aggregate, so it must not be added to its own components or the grain is counted twice."],
 why: ["الحبوب هي أساس السعرات في مصر، فحجمها الإجمالي بيقول هل البلد قادر يغذي سكانه من أرضه.",
       "Cereals are the base of Egypt's calorie supply, so their total says whether the country can feed its people from its own land."]
};
INDEX.CEREAL_A = {
 what: ["المساحة المحصودة بكل الحبوب في السنة، بالهكتار.",
        "The area harvested with all cereals in the year, in hectares."],
 ana: ["زي ما تعد مساحة الشونة كلها مرة واحدة بدل ما تعد كل محصول لوحده.",
       "Like measuring the whole grain yard at once instead of each crop separately."],
 where: ["فاوستات، بند الحبوب الأساسية، عنصر المساحة المحصودة، بالهكتار.",
         "FAOSTAT, item Cereals, primary, element Area harvested, in hectares."],
 why: ["بتقول قد إيه من الأرض الزراعية مخصصة للحبوب، وده رقم سياسة مش رقم سوق.",
       "It says how much farmland is given to cereals, which is a policy number rather than a market one."]
};
INDEX.CEREAL_Y = {
 what: ["متوسط إنتاجية الحبوب كلها، كجم/هكتار، محسوبة بقسمة إجمالي الحبوب على إجمالي مساحتها.",
        "Average cereal yield, kg/ha, computed as total cereal production divided by total cereal area."],
 ana: ["زي متوسط درجات فصل كامل: بيتأثر بمحصول عالي ومحصول ضعيف، ومش بيوصف أي أرض لوحدها.",
       "Like the average mark of a whole class: it is pulled by the best and worst crop, and describes no single field."],
 where: ["فاوستات، بند الحبوب الأساسية، عنصر الإنتاجية. الرقم متوسط مرجّح بالمساحة، مش متوسط بسيط.",
         "FAOSTAT, item Cereals, primary, element Yield. It is an area-weighted average, not a simple mean of crops."],
 why: ["مقارنة إنتاجية الحبوب بين الدول بتقول الفرق في التقنية والمية، مش الفرق في الأرض.",
       "Comparing cereal yield between countries shows differences in technology and water, not in land."]
};
INDEX.VEG_P = {
 what: ["إجمالي إنتاج الخضروات الطازجة بالطن، بكل أنواعها.",
        "Total production of fresh vegetables in tonnes, all kinds together."],
 ana: ["زي ما توزن كل الخضار اللي خرج من السوق في يوم: الرقم إجمالي، ومش بيقول سعره.",
       "Like weighing all the vegetables that left a market in a day: a total, with no price attached."],
 where: ["فاوستات، بند الخضروات الأساسية، عنصر الإنتاج، بالطن.",
         "FAOSTAT, item Vegetables, primary, element Production, in tonnes."],
 why: ["الخضروات محصول نقدي وسريع، ونموها بيقول حاجة عن تنويع الزراعة بعيداً عن الحبوب.",
       "Vegetables are a fast cash crop, and their growth says something about diversifying away from cereals."]
};
INDEX.MILK_P = {
 what: ["كم طن لبن خام أنتجته الدولة في السنة، من كل الحيوانات الحلابة.",
        "How many tonnes of raw milk a country produced in the year, from all dairy animals."],
 ana: ["زي ما تجمع كل لبن الصبح من كل المزارع في تنك واحد: الرقم بيقول الحجم، ومش بيقول جودة ولا سعر.",
       "Like pouring every farm's morning milk into one tank: the number says the volume, not the quality or the price."],
 where: ["فاوستات، بند اللبن الكلي، عنصر الإنتاج، بالطن. الأرقام كثير منها تقديرات لأن الحلابين الصغار مش كلهم في السجلات.",
         "FAOSTAT, item Milk, total, element Production, in tonnes. Many values are estimates because smallholders are not all in the records."],
 why: ["اللبن مؤشر على الثروة الحيوانية والعلف، ونصيب الفرد منه بيقول حاجة عن البروتين الحيواني في البيت المصري.",
       "Milk is a marker of livestock and feed, and the amount per person says something about animal protein in Egyptian households."]
};
INDEX.MEAT_P = {
 what: ["إجمالي إنتاج اللحوم بالطن، لحوم حمراء ودواجن مع بعض.",
        "Total meat production in tonnes, red meat and poultry together."],
 ana: ["زي ما توزن كل اللحوم اللي خرجت من المجزر في سنة: رقم إجمالي، ومش بيفرّق بين نوع ونوع.",
       "Like weighing all the meat that left the slaughterhouse in a year: one total, with no split by type."],
 where: ["فاوستات، بند اللحوم الكلي، عنصر الإنتاج، بالطن، محسوب من عدد الحيوانات المذبوحة وأوزانها.",
         "FAOSTAT, item Meat, total, element Production, in tonnes, computed from animals slaughtered and their carcass weights."],
 why: ["اللحوم أغلى سعرات في السلة، فنصيب الفرد منها بيقول حاجة عن القدرة الشرائية مش عن الجوع.",
       "Meat is the most expensive calorie in the basket, so the amount per person says something about purchasing power, not hunger."]
};
INDEX.AGRI_LAND = {
 what: ["مساحة الأرض الزراعية: محاصيل ومراعٍ دائمة، بألف هكتار. مش بتشمل الغابات ولا الأرض المبنية.",
        "The agricultural land area: crops plus permanent pastures, in thousand hectares. It excludes forest and built-up land."],
 ana: ["زي ما تحدد مساحة الحوش اللي بتزرع فيه وتربي فيه: الباقي بره الحساب.",
       "Like marking out the yard you farm and graze: everything else is outside the count."],
 where: ["فاوستات، جدول استخدام الأرض، بند الأرض الزراعية، عنصر المساحة، بألف هكتار.",
         "FAOSTAT, land use dataset, item Agricultural land, element Area, thousand hectares."],
 why: ["هي الحد الأقصى لما يمكن زراعته أو رعيه، وثباتها في مصر معناه إن أي زيادة في الإنتاج لازم تيجي من الإنتاجية.",
       "It is the ceiling on what can be farmed or grazed, and its flatness in Egypt means any output growth must come from yield."]
};
INDEX.CROPLAND = {
 what: ["الأرض المحصولية: أرض تحت محاصيل موسمية وأرض بور ومراعٍ مؤقتة، بألف هكتار.",
        "Cropland: land under temporary crops, temporary fallow and temporary meadows, in thousand hectares."],
 ana: ["زي الجزء من الحوش اللي بتحرثه كل سنة، مش الجزء اللي سايب فيه الشجر أو المرعى الدائم.",
       "Like the part of the yard you plough every year, as opposed to the part with trees or permanent grazing."],
 where: ["فاوستات، جدول استخدام الأرض، بند الأرض المحصولية، بألف هكتار.",
         "FAOSTAT, land use dataset, item Cropland, thousand hectares."],
 why: ["المحصولية هي الأرض اللي بتتحرك فيها دورة الزراعة، وهي المقام في أي حساب إنتاجية لكل هكتار.",
       "Cropland is the land the crop cycle moves on, and it is the denominator in any per-hectare productivity calculation."]
};
INDEX.IRRIG = {
 what: ["الأرض المجهزة للري بألف هكتار: الأرض اللي فيها شبكة تقدر توصّل مية، حتى لو ما اتريتش في سنة معينة.",
        "Land equipped for irrigation in thousand hectares: land with infrastructure that can deliver water, even if it was not irrigated in a given year."],
 ana: ["زي ما تعد البيوت اللي فيها حنفية، مش البيوت اللي فتحت الحنفية النهاردة.",
       "Like counting the houses that have a tap, not the houses that opened it today."],
 where: ["فاوستات، جدول استخدام الأرض، بند الأرض المجهزة للري، بألف هكتار.",
         "FAOSTAT, land use dataset, item Land area equipped for irrigation, thousand hectares."],
 why: ["في بلد مطرها شبه معدوم، الري هو الفرق بين أرض وأرض فاضية، ونسبته للمحصولية بتقول هشاشة النظام.",
       "In a country with almost no rain, irrigation is the difference between farmland and desert, and its share of cropland says how exposed the system is."]
};
INDEX.FOREST = {
 what: ["مساحة الغابات بألف هكتار، بتعريف الفاو: أرض فيها أشجار بغطاء تاجي أكتر من 10%.",
        "Forest area in thousand hectares, using FAO's definition: land with tree crown cover above 10%."],
 ana: ["زي ما تعد المساحات اللي فيها شجر كفاية إنها تتعرف كغابة، مش كل شجرة لوحدها.",
       "Like counting the patches with enough trees to count as forest, not every single tree."],
 where: ["فاوستات، جدول استخدام الأرض، بند أرض الغابات، بألف هكتار، من 1990.",
         "FAOSTAT, land use dataset, item Forest land, thousand hectares, from 1990."],
 why: ["الغابة في مصر مساحة صغيرة جداً، والرقم موجود عشان تعرف إن الحدود الطبيعية للأرض الزراعية مش بس الصحرا — فيه استخدامات بتتنافس على نفس الأرض.",
       "Forest in Egypt is a very small area, and the number is here so you see that the limit on farmland is not only desert: other uses compete for the same land."]
};
INDEX.FERT_N = {
 what: ["كيلوجرام نيتروجين سمادي لكل هكتار من الأرض المحصولية في السنة.",
        "Kilograms of nitrogen fertilizer per hectare of cropland in the year."],
 ana: ["زي ما تحسب كام كيس سماد لكل فدان: الرقم بيقول كثافة التسميد، ومش بيقول كفاءة امتصاص النبات ليه.",
       "Like counting bags of fertilizer per feddan: the number says how heavily the land is fertilized, not how much of it the crop takes up."],
 where: ["فاوستات، جدول الأسمدة حسب العنصر، بند النيتروجين، عنصر الاستخدام لكل هكتار محصولي.",
         "FAOSTAT, fertilizers by nutrient dataset, item Nitrogen, element Use per area of cropland."],
 why: ["التسميد النيتروجيني بيرفع الإنتاجية وبيرفع الانبعاثات في نفس الوقت، فالرقم بيقول حاجة عن التوازن ده.",
       "Nitrogen fertilizer raises yield and raises emissions at the same time, so the number says something about that trade-off."]
};
INDEX.FERT_N_T = {
 what: ["إجمالي النيتروجين المستخدم زراعياً بالطن في السنة، مش لكل هكتار.",
        "Total nitrogen used in agriculture in tonnes in the year, not per hectare."],
 ana: ["زي ما توزن كل شكاير السماد اللي دخلت البلد في سنة.",
       "Like weighing every fertilizer sack that entered the country in a year."],
 where: ["فاوستات، جدول الأسمدة حسب العنصر، بند النيتروجين، عنصر الاستخدام الزراعي، بالطن.",
         "FAOSTAT, fertilizers by nutrient dataset, item Nitrogen, element Agricultural use, in tonnes."],
 why: ["الحجم الكلي بيربط بين كثافة التسميد ومساحة الأرض: زيادة الكثافة على نفس المساحة بتزود الرقم الكلي.",
       "The total links intensity to area: higher intensity on the same land raises the total."]
};
INDEX.FERT_P_T = {
 what: ["إجمالي الفوسفات المستخدم زراعياً بالطن في السنة (بصيغة P2O5).",
        "Total phosphate used in agriculture in tonnes in the year (as P2O5)."],
 ana: ["زي عداد توريد نوع تاني من السماد، بيتقاس بنفس طريقة الوزن لكن بوحدة مختلفة.",
       "Like a separate meter for a different fertilizer, weighed the same way but in its own unit."],
 where: ["فاوستات، جدول الأسمدة حسب العنصر، بند الفوسفات، عنصر الاستخدام الزراعي، بالطن.",
         "FAOSTAT, fertilizers by nutrient dataset, item Phosphate, element Agricultural use, in tonnes."],
 why: ["الفوسفات بيرتبط بالتربة وبيتحرك ببطء، فتراكمه أو نقصه بيأثر في المحصول على سنين مش على سنة.",
       "Phosphate binds to soil and moves slowly, so its build-up or shortfall affects the crop over years, not one season."]
};
INDEX.FERT_K_T = {
 what: ["إجمالي البوتاس المستخدم زراعياً بالطن في السنة (بصيغة K2O).",
        "Total potash used in agriculture in tonnes in the year (as K2O)."],
 ana: ["زي عداد تالت لنوع تالت من السماد، كل واحد بوحدته.",
       "Like a third meter for a third fertilizer, each in its own unit."],
 where: ["فاوستات، جدول الأسمدة حسب العنصر، بند البوتاس، عنصر الاستخدام الزراعي، بالطن.",
         "FAOSTAT, fertilizers by nutrient dataset, item Potash, element Agricultural use, in tonnes."],
 why: ["البوتاس بيأثر في جودة المحصول ومقاومة النبات، ونسبته في المزيج بتقول حاجة عن نوع التسميد مش كميته.",
       "Potash affects crop quality and plant resilience, and its share of the mix says something about the kind of fertilizing, not the amount."]
};
INDEX.PEST = {
 what: ["كيلوجرام مبيدات لكل هكتار من الأرض المحصولية في السنة، بكل أنواع المبيدات.",
        "Kilograms of pesticide per hectare of cropland in the year, all pesticide types together."],
 ana: ["زي ما تحسب كام لتر دوا رش لكل فدان: الرقم بيقول كثافة الرش، ومش بيقول نوع المادة ولا خطورتها.",
       "Like counting litres of spray per feddan: the number says spraying intensity, not which chemical or how risky it is."],
 where: ["فاوستات، جدول استخدام المبيدات، بند المبيدات الكلي، عنصر الاستخدام لكل هكتار محصولي، من 1990.",
         "FAOSTAT, pesticides use dataset, item Pesticides total, element Use per area of cropland, from 1990."],
 why: ["المبيدات بتحمي المحصول وبتحمل مخاطر على الصحة والبيئة، والرقم بيقول حجم الاستخدام مش أمانه.",
       "Pesticides protect the crop and carry health and environmental risks, and the number says how much is used, not how safely."]
};
INDEX.KCAL = {
 what: ["متوسط الطاقة الغذائية المتاحة للفرد في اليوم، من كل الأغذية اللي وصلت للاستهلاك البشري في البلد.",
        "The average food energy available per person per day, from all food reaching human consumption in the country."],
 ana: ["زي ما تجمع سعرات كل الأكل اللي دخل بيت في سنة وتقسمها على عدد الأفراد وأيام السنة: المتاح، مش المأكول.",
       "Like adding the calories of all food that entered a house in a year and dividing by people and days: what was available, not what was eaten."],
 where: ["فاوستات، جداول الموازين الغذائية، البند الإجمالي، عنصر الطاقة الغذائية للفرد يومياً. الجداول الحالية بتبدأ من 2010.",
         "FAOSTAT, food balance sheets, the grand total item, element Food supply (kcal/capita/day). The current tables start in 2010."],
 why: ["هو أقرب رقم لكفاية الغذاء على مستوى البلد، ومقارنته بالاحتياج بتقول هل في فايض ولا عجز.",
       "It is the closest single number for national food adequacy, and comparing it with requirement says whether there is a surplus or a shortfall."]
};
INDEX.PROTEIN = {
 what: ["متوسط جرامات البروتين المتاحة للفرد في اليوم من كل الأغذية.",
        "The average grams of protein available per person per day from all foods."],
 ana: ["زي ما تحسب البروتين في سلة الأكل اليومية للبيت وتقسمه على عدد الأفراد.",
       "Like computing the protein in a household's daily food basket and dividing by the number of people."],
 where: ["فاوستات، جداول الموازين الغذائية، البند الإجمالي، عنصر البروتين للفرد يومياً.",
         "FAOSTAT, food balance sheets, the grand total item, element Protein supply per person per day."],
 why: ["الكمية مش كل حاجة: البروتين بيقول حاجة عن جودة السلة، حتى لو السعرات كافية.",
       "Quantity is not everything: protein says something about the quality of the basket even when calories are enough."]
};
INDEX.WHEAT_KCAL = {
 what: ["الطاقة اليومية للفرد اللي بتيجي من القمح ومنتجاته (دقيق وعيش ومكرونة).",
        "The daily energy per person that comes from wheat and its products (flour, bread, pasta)."],
 ana: ["زي ما تحسب كام رغيف في سلة البيت وتشوف السعرات اللي بتيجي منه بالنسبة لباقي الأكل.",
       "Like counting the loaves in a household's basket and seeing what share of calories they bring compared with everything else."],
 where: ["فاوستات، جداول الموازين الغذائية، بند القمح ومنتجاته، عنصر الطاقة الغذائية للفرد يومياً.",
         "FAOSTAT, food balance sheets, item Wheat and products, element Food supply (kcal/capita/day)."],
 why: ["لما القمح يحمل نسبة كبيرة من السعرات، أي تقلب في سعره أو في الاستيراد بيوصل للبيت بسرعة.",
       "When wheat carries a large share of calories, any swing in its price or in imports reaches households quickly."]
};
INDEX.WHEAT_IMP = {
 what: ["كم ألف طن قمح ومنتجاته دخلت البلد في السنة كواردات.",
        "How many thousand tonnes of wheat and its products entered the country as imports in the year."],
 ana: ["زي ما تعد شكاير الدقيق اللي دخلت المخبز من بره: مش من أرضك، لكنها بتخبز للناس.",
       "Like counting the flour sacks the bakery brought in from outside: not from your land, but they still bake bread."],
 where: ["فاوستات، جداول الموازين الغذائية، بند القمح ومنتجاته، عنصر كمية الواردات، بألف طن.",
         "FAOSTAT, food balance sheets, item Wheat and products, element Import quantity, thousand tonnes."],
 why: ["مصر من أكبر مستوردي القمح في العالم، فالرقم ده بيقول حاجة عن الأمن الغذائي أكتر من أي رقم إنتاج.",
       "Egypt is one of the world's largest wheat importers, so this number says more about food security than any production figure."]
};
INDEX.WHEAT_SUP = {
 what: ["إجمالي القمح ومنتجاته المتاح للاستخدام في البلد في السنة: إنتاج زائد واردات ناقص صادرات وتغير مخزون.",
        "All wheat and products available for use in the country in the year: production plus imports minus exports and stock change."],
 ana: ["زي ما تحسب كل الدقيق اللي دخل المطبخ في سنة من كل مصدر، وده اللي بيتوزع على الأكل والعلف والهدر.",
       "Like counting all the flour that entered the kitchen in a year from every source, which is then split between food, feed and waste."],
 where: ["فاوستات، جداول الموازين الغذائية، بند القمح ومنتجاته، عنصر الكمية المتاحة للاستخدام المحلي، بألف طن.",
         "FAOSTAT, food balance sheets, item Wheat and products, element Domestic supply quantity, thousand tonnes."],
 why: ["هو المقام الطبيعي لحساب نسبة الاكتفاء الذاتي: الإنتاج مقسوماً على المتاح.",
       "It is the natural denominator for self-sufficiency: production divided by what is available."]
};
INDEX.CEREAL_IMP = {
 what: ["كم ألف طن حبوب بكل أنواعها دخلت البلد كواردات في السنة.",
        "How many thousand tonnes of all cereals entered the country as imports in the year."],
 ana: ["زي ما تجمع كل شكاير الغلال اللي دخلت البلد من بره في سنة.",
       "Like adding up every sack of grain that entered the country from outside in a year."],
 where: ["فاوستات، جداول الموازين الغذائية، بند الحبوب، عنصر كمية الواردات، بألف طن.",
         "FAOSTAT, food balance sheets, item Cereals, element Import quantity, thousand tonnes."],
 why: ["الحبوب هي أساس السعرات، فحجم وارداتها بيقول حجم الاعتماد على السوق العالمي.",
       "Cereals are the base of calories, so the size of their imports says how much the country leans on the world market."]
};
INDEX.CEREAL_SUP = {
 what: ["إجمالي الحبوب المتاحة للاستخدام في البلد في السنة، بألف طن.",
        "All cereals available for use in the country in the year, thousand tonnes."],
 ana: ["زي سعة الشونة اللي بتغطي استهلاك البلد في سنة، من أي مصدر.",
       "Like the silo capacity that covers a country's use in a year, from whatever source."],
 where: ["فاوستات، جداول الموازين الغذائية، بند الحبوب، عنصر الكمية المتاحة للاستخدام المحلي، بألف طن.",
         "FAOSTAT, food balance sheets, item Cereals, element Domestic supply quantity, thousand tonnes."],
 why: ["بيحوّل رقم الواردات من كمية مجردة لنسبة: قد إيه من اللي بيستهلكه البلد جه من بره.",
       "It turns the import number from a bare quantity into a share: how much of what the country uses came from outside."]
};
INDEX.UNDERNOUR = {
 what: ["نسبة السكان اللي استهلاكهم من الطاقة أقل من الحد الأدنى المطلوب، كمتوسط ثلاث سنوات. مش مقياس للسمنة ولا لجودة الأكل.",
        "The share of the population whose energy intake is below the minimum requirement, as a three-year average. It is not a measure of obesity or diet quality."],
 ana: ["زي ما تعد كام بيت في الحي مش لاقي سعرات كفاية للي فيه، على مدى تلات سنين عشان الرقم مايتأثرش بسنة وحشة.",
       "Like counting how many households in a neighbourhood cannot get enough calories, over three years so one bad year does not swing the number."],
 where: ["فاوستات، مؤشرات الأمن الغذائي، بند نسبة نقص التغذية، قيمة سنوية لمتوسط ثلاث سنوات. الرقم تقدير إحصائي بحدود ثقة.",
         "FAOSTAT, suite of food security indicators, item Prevalence of undernourishment, a three-year average value. It is a statistical estimate with confidence bounds."],
 why: ["هو المؤشر الرسمي للهدف الثاني من أهداف التنمية المستدامة، فأي كلام عن الجوع في مصر بيتقاس بيه.",
       "It is the official indicator for the second Sustainable Development Goal, so any statement about hunger in Egypt is measured with it."]
};
INDEX.UNDERNOUR_N = {
 what: ["عدد الناس اللي يعانون نقص التغذية بالمليون، نفس حساب النسبة لكن بعدد الرؤوس.",
        "The number of people living with undernourishment in millions, the same calculation expressed in people."],
 ana: ["زي ما تحول نسبة إلى عدد: 10% من بيت كبير مش زي 10% من بيت صغير.",
       "Like turning a share into a headcount: 10% of a big household is not the same as 10% of a small one."],
 where: ["فاوستات، مؤشرات الأمن الغذائي، بند عدد من يعانون نقص التغذية، بالمليون، متوسط ثلاث سنوات.",
         "FAOSTAT, suite of food security indicators, item Number of undernourished people, in millions, three-year average."],
 why: ["لما السكان يزيدوا بسرعة، النسبة ممكن تفضل ثابتة والعدد يزيد — والعدد هو اللي بيترجم لاحتياج فعلية.",
       "When population grows fast, the share can stay flat while the number rises, and the number is what translates into actual need."]
};
INDEX.SEV_FI = {
 what: ["نسبة البالغين اللي مروا بانعدام أمن غذائي شديد: جاعوا أو ناموا من غير أكل في يوم من السنة، متوسط ثلاث سنوات.",
        "The share of adults who experienced severe food insecurity: they went hungry or skipped eating on a day in the year, three-year average."],
 ana: ["زي ما تسأل الناس: هل في يوم في السنة دي ما كانش عندك أكل؟ النسبة بتقول كام واحد قال آه.",
       "Like asking people whether there was a day this year when they had no food: the share says how many said yes."],
 where: ["فاوستات، مؤشرات الأمن الغذائي، بند انتشار انعدام الأمن الغذائي الشديد، من مسوح عالمية، متوسط ثلاث سنوات.",
         "FAOSTAT, suite of food security indicators, item Prevalence of severe food insecurity, from global surveys, three-year average."],
 why: ["بيختلف عن نقص التغذية: ده بيقيس تجربة الجوع نفسها، مش حساب السعرات، وبيتحرك أسرع مع الأزمات.",
       "It differs from undernourishment: it measures the experience of hunger rather than a calorie calculation, and it moves faster with crises."]
};
INDEX.MODSEV_FI = {
 what: ["نسبة البالغين اللي مروا بانعدام أمن غذائي متوسط أو شديد: قللوا كمية أو نوعية الأكل أو ناموا جعانين، متوسط ثلاث سنوات.",
        "The share of adults who experienced moderate or severe food insecurity: they reduced the quantity or quality of food, or went hungry, three-year average."],
 ana: ["زي ما تسأل: هل في وقت في السنة دي أكلت أقل أو أكل أرخص من اللي محتاجه؟ ده أوسع من سؤال الجوع.",
       "Like asking whether there was a time this year you ate less, or cheaper, than you needed: that is wider than the hunger question."],
 where: ["فاوستات، مؤشرات الأمن الغذائي، بند انتشار انعدام الأمن الغذائي المتوسط أو الشديد، متوسط ثلاث سنوات.",
         "FAOSTAT, suite of food security indicators, item Prevalence of moderate or severe food insecurity, three-year average."],
 why: ["الفرق بين المتوسط والشديد بيقول حاجة عن الطبقة اللي لسه بتقاوم: مش جعانة، لكن مش مرتاحة.",
       "The gap between moderate and severe says something about the layer still coping: not hungry, but not secure."]
};
INDEX.STUNT = {
 what: ["نسبة الأطفال دون الخامسة اللي طولهم أقل من الطبيعي لعمرهم، تقديرات نموذجية.",
        "The share of children under five whose height is below what is normal for their age, from modelled estimates."],
 ana: ["زي ما تقيس طول الأطفال في حضانة وتقارنه بمنحنى النمو: اللي بعيد تحت المنحنى بيبقى مؤشر على نقص مزمن في التغذية.",
       "Like measuring children in a nursery against the growth curve: those well below it signal chronic undernutrition."],
 where: ["فاوستات، مؤشرات الأمن الغذائي، بند نسبة التقزم بين الأطفال دون الخامسة، تقديرات مشتركة بين الفاو واليونيسف والصحة العالمية.",
         "FAOSTAT, suite of food security indicators, item Prevalence of stunting among children under five, joint FAO, UNICEF and WHO estimates."],
 why: ["التقزم بيقيس تراكم سوء التغذية على سنين، مش جوع يوم، وبيأثر في التعلم والإنتاجية بعد كده.",
       "Stunting measures the accumulation of poor nutrition over years, not a hungry day, and it affects later learning and productivity."]
};
INDEX.AGRI_GHG = {
 what: ["انبعاثات غازات الدفيئة من الزراعة نفسها (تربة وحيوانات وأسمدة) بآلاف الأطنان مكافئة ثاني أكسيد الكربون.",
        "Greenhouse-gas emissions from farming itself (soils, animals, fertilizer) in thousand tonnes of CO2 equivalent."],
 ana: ["زي عداد دخان لمزرعة: بيقيس اللي بيطلع من الحقل والحيوان، مش اللي بيطلع من نقل الأكل ولا من تصنيعه.",
       "Like a smoke meter for a farm: it measures what leaves the field and the animal, not what comes from transporting or processing the food."],
 where: ["فاوستات، جداول انبعاثات منظومة الأغذية، بند انبعاثات الزراعة (IPCC)، عنصر مكافئ CO2، بمنهجية الفاو من المستوى الأول.",
         "FAOSTAT, agrifood systems emissions, item IPCC Agriculture, element CO2eq, using FAO's Tier 1 method."],
 why: ["الزراعة هي القطاع اللي بيطلع منه الميثان وأكسيد النيتروز، وهمّ أقوى من CO2 على المدى القصير.",
       "Farming is where methane and nitrous oxide come from, and both trap more heat than CO2 in the short run."]
};
INDEX.AFS_GHG = {
 what: ["انبعاثات منظومة الأغذية كلها: الزراعة زائد النقل والتصنيع والتعبئة والتبريد والهدر.",
        "Emissions from the whole agrifood system: farming plus transport, processing, packaging, refrigeration and waste."],
 ana: ["زي ما تحسب دخان السلسلة كلها: من الحقل للمصنع للعربية للثلاجة للزبالة.",
       "Like adding the smoke of the whole chain: field, factory, truck, fridge, bin."],
 where: ["فاوستات، جداول انبعاثات منظومة الأغذية، بند منظومة الأغذية، عنصر مكافئ CO2، من 1990.",
         "FAOSTAT, agrifood systems emissions, item Agrifood systems, element CO2eq, from 1990."],
 why: ["الفرق بين الرقمين بيقول قد إيه من أثر الأكل بيحصل بعد ما يخرج من الأرض — وده الجزء اللي السياسة الزراعية لوحدها مش بتوصله.",
       "The gap between the two numbers says how much of food's footprint happens after it leaves the land, which farm policy alone does not reach."]
};
INDEX.FOOD_IDX = {
 what: ["مؤشر إنتاج الغذاء: كمية الإنتاج الزراعي الغذائي مقارنة بمتوسط 2014–2016 = 100، بعد استبعاد الأعلاف وغير الغذائي.",
        "The food production index: the volume of food production against the 2014–2016 average set to 100, excluding feed and non-food output."],
 ana: ["زي ما تحط ميزان عند 100 في سنة معينة وتقيس كل سنة بعدها بالنسبة له.",
       "Like fixing a scale at 100 in a chosen period and measuring every later year against it."],
 where: ["فاوستات، مؤشرات الإنتاج، بند الغذاء، عنصر مؤشر الإنتاج الإجمالي (2014–2016 = 100). الرقم بيقيس الكمية مش القيمة.",
         "FAOSTAT, production indices, item Food, element Gross Production Index Number (2014–2016 = 100). It measures volume, not value."],
 why: ["بيفصل نمو الإنتاج عن تغير الأسعار، فتقدر تقول هل الأكل زاد فعلاً ولا الفلوس بس اللي زادت.",
       "It separates output growth from price change, so you can say whether food actually increased or only its money value did."]
};
INDEX.FOOD_IDX_PC = {
 what: ["نفس مؤشر إنتاج الغذاء لكن مقسوماً على عدد السكان: نصيب الفرد من نمو الإنتاج.",
        "The same food production index divided by population: the per-person share of production growth."],
 ana: ["زي ما توزع كيكة أكبر على عدد أكبر من الناس: الكيكة زادت، لكن نصيب كل واحد ممكن ما يزيدش.",
       "Like dividing a bigger cake among more people: the cake grew, but each person's slice may not have."],
 where: ["فاوستات، مؤشرات الإنتاج، بند الغذاء، عنصر مؤشر الإنتاج للفرد (2014–2016 = 100).",
         "FAOSTAT, production indices, item Food, element Gross per capita Production Index Number (2014–2016 = 100)."],
 why: ["الفرق بين المؤشرين هو أثر النمو السكاني بالظبط، وده أهم رقم في بلد سكانه بيتضاعف كل جيل.",
       "The difference between the two indices is exactly the effect of population growth, which matters most where population doubles within a generation."]
};
INDEX.AGRI_GVA = {
 what: ["قيمة الإنتاج الزراعي بأسعار ثابتة (2014–2016) بالدولار الدولي، عشان المقارنة عبر السنين ماتتأثرش بالتضخم.",
        "The value of agricultural production at constant 2014–2016 prices in international dollars, so comparisons across years are not distorted by inflation."],
 ana: ["زي ما تحسب محصول السنة بأسعار سنة واحدة ثابتة، عشان تعرف الكمية زادت ولا الأسعار بس.",
       "Like valuing each year's harvest at one fixed year's prices, so you see whether quantity grew or only prices."],
 where: ["فاوستات، قيمة الإنتاج الزراعي، بند الزراعة، عنصر القيمة الثابتة بالدولار الدولي.",
         "FAOSTAT, value of agricultural production, item Agriculture, element constant value in international dollars."],
 why: ["بيحوّل الإنتاج لرقم اقتصادي قابل للمقارنة، وبيقول وزن الزراعة في الاقتصاد.",
       "It turns output into a comparable economic number and says how much agriculture weighs in the economy."]
};
INDEX.POP = {
 what: ["عدد السكان بالآلاف في السنة، من تقديرات الأمم المتحدة اللي بتستخدمها الفاو. البرنامج بيستخدم السنوات التقديرية فقط وبيستبعد الإسقاطات.",
        "Population in thousands for the year, from the UN estimates FAO uses. This app keeps estimate years only and excludes projections."],
 ana: ["زي ما تعد سكان البلد في آخر السنة، عشان أي رقم للفرد يبقى له مقام صحيح.",
       "Like counting the country's people at the end of the year, so any per-person figure has a correct denominator."],
 where: ["فاوستات، جدول السكان السنوي، بند السكان، عنصر إجمالي السكان، بالآلاف. كل سنة بعد 2024 إسقاط ومش مستخدمة هنا.",
         "FAOSTAT, annual population dataset, item Population, element total population, in thousands. Every year after 2024 is a projection and is not used here."],
 why: ["أي حساب للفرد بيتقسم على الرقم ده، فأي خطأ فيه بيعدي على كل المؤشرات.",
       "Every per-person figure is divided by this number, so an error in it passes into every indicator."]
};
INDEX.WHEAT_PP = {
 what: ["سعر المنتج للقمح بالدولار للطن: السعر اللي بيقبضه المزارع عند أول بيع، مش سعر العيش في الفرن.",
        "The producer price of wheat in US dollars per tonne: what the farmer receives at first sale, not the price of bread in the bakery."],
 ana: ["زي ما تفرق بين سعر القمح عند الفلاح وسعر الرغيف عند الفرن: سلسلة طويلة بينهم.",
       "Like the difference between what the farmer gets for the grain and what the loaf costs: a long chain sits between them."],
 where: ["فاوستات، أسعار المنتجين، بند القمح، عنصر السعر بالدولار للطن، القيمة السنوية.",
         "FAOSTAT, producer prices, item Wheat, element Producer Price (USD/tonne), annual value."],
 why: ["سعر المنتج بيقول هل المزارع عنده حافز يزرع أكتر، والدولار بيسمح بالمقارنة بين الدول.",
       "The producer price says whether the farmer has a reason to grow more, and the dollar figure makes countries comparable."]
};
