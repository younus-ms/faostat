# فاوستات — مصر والغذاء والزراعة

![لقطة من البرنامج / Screenshot](shots/overview-ar.png)

**أسئلة يجيبها:** هل يكفي إنتاج القمح؟ وأين ذهبت المساحة المزروعة؟
**Questions it answers:** Does wheat output keep up, and where did the harvested area go?

# FAOSTAT — Egypt, food and farming

**ملف واحد يعمل بدون إنترنت · One offline file · 105 تحليلاً مرقّماً · 39 مؤشراً · 10 دول**

---

## العربية

### ما هذا؟
تطبيق واحد (`FAOSTAT.html`) يُفتح بالنقر المزدوج، ويعمل بالكامل بدون إنترنت. كل الأرقام مخزّنة داخل الملف نفسه من **فاوستات** — قاعدة منظمة الأغذية والزراعة (الفاو) الإحصائية — ولا يوجد أي طلب شبكة وقت التشغيل. الرسوم مرسومة بـ SVG بخط اليد، بلا أي مكتبة خارجية.

### الشاشات الست
| الشاشة | ماذا فيها |
|---|---|
| نظرة عامة | آخر رقم منشور لثمانية مؤشرات أساسية، وخمس جمل محسوبة منها، ورسمان، وجدول تغطية لكل مؤشر لمصر |
| السلاسل الزمنية | أي مؤشر من الـ39، سنة بسنة، لأي مجموعة من الدول العشر، مع جدول يحمل كل رقم وسنته |
| مقارنة الدول | نفس المؤشر في الدول العشر، كل دولة بآخر سنة عندها، مع الفرق عن الأعلى والأقل |
| محاكاة | إسقاط حسابي من آخر رقم مقاس بمعدل تختاره، مع المعادلة والافتراضات، وحساب عكسي للمعدل المطلوب لهدف |
| التحليلات | 105 تحليلاً مرقّماً في سبعة أقسام، كل واحد بأرقامه المحسوبة ومعادلته بأرقامها وافتراضه وخلاصته. القسم السابع محاكاة بحساب عكسي: إسقاط بمعدل تاريخي في عمود منفصل عن المقاس، والمعدل المطلوب لهدف في عمود ثانٍ |
| المصادر والمنهج | الناشر، الترخيص، ملفات التنزيل وتواريخ تحديثها، كيف سُحبت البيانات، وحدودها |

### اللغة
عربي وإنجليزي، مع اختيار **اللغة الافتراضية** من الشريط الأعلى (محفوظ في المتصفح)، واتجاه RTL كامل للعربية. كل شاشة وكل رسم وكل جدول وكل زر وكل مؤشر وكل تحليل يحمل شرحاً مطوّياً بالعربية والإنجليزية (شرح مبسط / Plain explanation) يقول: ما الذي يقيسه، مثال من الحياة، من أين تأتي الأرقام، ولماذا يهم.

### البيانات
- **المصدر:** فاوستات، منظمة الأغذية والزراعة للأمم المتحدة.
- **مسار التنزيل المستخدم:** ملفات التنزيل الرسمية الكاملة من `https://bulks-faostat.fao.org/production/` — أحد عشر جدولاً (QCL, FBS, FS, RL, RFN, RP, GT, QI, QV, OA, PP).
- **الواجهة البرمجية:** `https://fenixservices.fao.org/faostat/api/v1/en/data` كانت راجعة **HTTP 521** يوم السحب (26 ديسمبر 2026)، فلم تُستخدم، واستُخدمت الملفات الرسمية بدلاً منها. هذا مذكور داخل التطبيق أيضاً.
- **تاريخ اللقطة:** 26 ديسمبر 2026. تواريخ آخر تحديث لكل جدول عند الفاو مذكورة في شاشة المصادر.
- **الدول:** مصر، السعودية، المغرب، الأردن، تركيا، جنوب أفريقيا، الجزائر، تونس، ليبيا، السودان (نفس مجموعة النظراء في مشاريع البيانات المفتوحة الأخرى، مع الجيران).
- **المؤشرات (39):** إنتاج وإنتاجية القمح والذرة والأرز والحبوب والخضروات واللبن واللحوم؛ الأرض الزراعية والمحصولية والري والغابات؛ الأسمدة النيتروجينية والفوسفات والبوتاس والمبيدات؛ الطاقة الغذائية والبروتين والطاقة من القمح؛ واردات القمح والحبوب والمتاح للاستخدام؛ نقص التغذية وانعدام الأمن الغذائي والتقزم؛ انبعاثات الزراعة ومنظومة الأغذية؛ مؤشرات الإنتاج والقيمة الثابتة؛ السكان؛ سعر المنتج للقمح.

### الترخيص (كما تعلنه الفاو)
بيانات فاوستات مرخّصة تحت **CC BY 4.0** مع «شروط استخدام قواعد البيانات الإحصائية» الإضافية:
- **مسموح:** الاستخدام والتنزيل والنسخ والتعديل وإعادة النشر مع نسبة العمل للفاو.
- **ممنوع:** استخدام البيانات في الترويج لمنتج أو شركة، أو أي استخدام يوحي بأن الفاو تعتمد شركة أو منتجاً أو خدمة؛ وتحريف البيانات أو تمثيلها خطأ.
- **الاقتباس المطلوب:** «FAO. [سنة آخر تحديث]. [اسم القاعدة: اسم الجدول]. [تاريخ الوصول]. [الرابط]. Licence: CC-BY-4.0.»
- النص الكامل والشروط منقولان داخل التطبيق في شاشة «المصادر والمنهج» مع الرابط: https://www.fao.org/contact-us/terms/db-terms-of-use/en

### التحقق
- **سكربت مستقل** (`verify.py`) لا يشارك أي كود مع التطبيق: يقرأ الصفوف الخام المنزّلة من فاوستات، ويعيد حساب **65 رقماً** بنفسه، ثم يفتح الصفحة في متصفح Chrome بلا واجهة، ويبحث عن كل رقم داخل التحليل الذي يعرضه. النتيجة الأخيرة: **65 من 65 مطابق** (التفاصيل في `data/verification.json`).
- **اختبار ذاتي مدمج:** افتح الملف بـ `?selftest=1` أو `FAOSTAT.html?selftest=1` — يمر على الشاشات الست في اللغتين، يفتح كل شرح، يجرّب كل زر وقائمة، ويعرض النتيجة في نهاية الصفحة. آخر نتيجة: **0 أخطاء JavaScript**، 105 تحليلات، 246 خطوة في اللغتين.

### الحدود
- كثير من أرقام فاوستات **تقديرات** مبنية على نماذج، وكل قيمة في الملف الأصلي تحمل علامة (A رسمي، E تقدير، I مقدَّر من جهة مستلمة، X من جهة خارجية). التطبيق يعرض توزيع هذه العلامات في تحليل مخصص.
- جداول الموازين الغذائية الحالية تبدأ من **2010**، فلا توجد سلسلة طاقة غذائية قبل ذلك.
- مؤشرات الأمن الغذائي (نقص التغذية، انعدام الأمن الغذائي) منشورة كـ**متوسط ثلاث سنوات**، والتطبيق يكتب النافذة كاملة (مثل 2023–2025) ولا يقرأها كسنة واحدة.
- السنوات الناقصة تُترك **فراغاً** ولا تُملأ ولا تُقدَّر، وكل شاشة تسمّي السنوات الناقصة.
- لا تفصيل داخلي (محافظات)، ولا أسعار تجزئة، ولا بيانات تغذية فردية.
- الأرقام على مستوى الدولة، ولا تصلح لتقييم شخص أو مزرعة بعينها، والتحليلات تصف ولا تدّعي سببية.

### كيف تفتحه
1. نزّل `FAOSTAT.html`.
2. انقر عليه نقراً مزدوجاً — يفتح في أي متصفح حديث، بدون إنترنت.
3. غيّر اللغة من أعلى الصفحة، وحدد اللغة الافتراضية من القائمة المجاورة.

### الملفات
```
FAOSTAT.html                 التطبيق النهائي (ملف واحد، ~666 كيلوبايت)
README.md                    هذا الملف
LOG.md                       سجل العمل والقرارات والأخطاء التي التُقطت
CODE-GUIDE.md                شرح كل جزء من الكود
verify.py                    سكربت التحقق المستقل
app/FAOSTAT.html             نسخة التطبيق
build/                       مصدر البناء: shell.html, app-1..4.js, ind.js, ana/*.js, build.py
extract.py                   بناء اللقطة من ملفات فاوستات الخام
data/snapshot.json           اللقطة المخزّنة داخل التطبيق
data/raw/*.csv.gz            الصفوف الخام للدول العشر (كما نُزّلت، بلا تعديل)
data/verification.json       نتيجة التحقق الأخيرة
shots/                       12 صورة حقيقية من التطبيق (6 شاشات × لغتين)
```

---

## English

### What this is
A single file (`FAOSTAT.html`) that opens on a double-click and runs fully offline. Every number is stored inside the file from **FAOSTAT**, FAO's statistical database for food and agriculture. There is no network request at run time. Charts are hand-written inline SVG with no external library.

### The six screens
| Screen | What it holds |
|---|---|
| Overview | The latest published number for eight core indicators, five sentences computed from them, two charts, and a coverage table for all 39 indicators for Egypt |
| Series | Any of the 39 indicators, year by year, for any set of the ten countries, with a table carrying every number and its year |
| Country comparison | The same indicator across the ten countries, each at its own latest year, with the gap to the highest and lowest |
| Simulation | An arithmetic projection from the latest measured value at a rate you choose, with the formula and assumptions, plus a reverse calculation for the rate a target would need |
| Analyses | 105 numbered analyses in seven sections, each with its computed figures, a formula with the real numbers substituted, an assumption and a plain conclusion. The seventh section is simulation with a reverse calculation: a projection at the historical rate in a column separate from the measured figures, and the rate a target requires |
| Sources & method | Publisher, licence, the download files and their update dates, how the data was taken, and its limits |

### Language
Arabic and English, with a **configurable default language** in the header (remembered by the browser) and full RTL for Arabic. Every screen, chart, table, control, indicator and analysis carries a collapsed plain-language explanation in both languages (شرح مبسط / Plain explanation) covering what it measures, an everyday analogy, where the numbers come from, and why it matters.

### The data
- **Source:** FAOSTAT, Food and Agriculture Organization of the United Nations.
- **Download path used:** the official bulk files at `https://bulks-faostat.fao.org/production/` — eleven datasets (QCL, FBS, FS, RL, RFN, RP, GT, QI, QV, OA, PP).
- **API:** `https://fenixservices.fao.org/faostat/api/v1/en/data` answered **HTTP 521** on the download day (26 December 2026), so it was not used; the official files were. This is stated inside the app as well.
- **Snapshot date:** 26 December 2026. Each dataset's own last-update date is listed on the sources screen.
- **Countries:** Egypt, Saudi Arabia, Morocco, Jordan, Türkiye, South Africa, Algeria, Tunisia, Libya, Sudan — the same peer set as the other Open Data pilots, plus the neighbours.
- **Indicators (39):** wheat, maize, rice, cereal, vegetable, milk and meat output and yield; agricultural land, cropland, irrigation and forest; nitrogen, phosphate and potash fertilizer and pesticides; food energy, protein and energy from wheat; wheat and cereal imports and domestic supply; undernourishment, food insecurity and stunting; farm and agrifood emissions; production indices and constant-value output; population; the wheat producer price.

### Licence (as FAO states it)
FAOSTAT data are licensed under **CC BY 4.0**, with FAO's additional Statistical Database Terms of Use:
- **Allowed:** access, download, copying, adaptation and re-dissemination, with attribution to FAO.
- **Not allowed:** using the data to promote a commercial enterprise or its products or services, or in any way suggesting FAO endorses a company, product or service; falsifying or misrepresenting the data.
- **Required citation:** “FAO. [YYYY (year of last update)]. [Name of database: Name of dataset]. [Accessed on DD Month YYYY]. [URL]. Licence: CC-BY-4.0.”
- The full text is reproduced inside the app on the sources screen, with the link: https://www.fao.org/contact-us/terms/db-terms-of-use/en

### Verification
- **Independent script** (`verify.py`), sharing no code with the app: it re-reads the raw downloaded rows, recomputes **32 figures** itself, then opens the page in headless Chrome and looks for each figure inside the analysis that displays it. Latest result: **32 of 32 matched** (`data/verification.json`).
- **Built-in self-test:** open the file with `?selftest=1` — it walks all six screens in both languages, opens every explanation, exercises every control and prints the result at the foot of the page. Latest result: **0 JavaScript errors**, 105 analyses, 246 steps across both languages.

### Limits
- Many FAOSTAT values are **estimates** from models, and every value in the original file carries a flag (A official, E estimated, I imputed by a receiving agency, X from an external organization). The app shows the flag distribution in a dedicated analysis.
- The current food balance sheets start in **2010**, so there is no food-supply series before that.
- Food security indicators (undernourishment, food insecurity) are published as **three-year averages**; the app writes the full window (for example 2023–2025) and never reads it as a single year.
- Missing years stay **gaps**; nothing is interpolated or estimated, and every screen names the missing years.
- No sub-national detail, no retail prices, no individual nutrition data.
- Every number is national and cannot assess a person or a single farm; the analyses describe and do not claim causes.

### How to open it
1. Download `FAOSTAT.html`.
2. Double-click it — it opens in any modern browser, with no internet connection.
3. Switch language at the top and set the default language from the list beside it.

### Files
```
FAOSTAT.html                 the finished single-file app (~666 KB)
README.md                    this file
LOG.md                       what was done, the decisions, and the data problems caught
CODE-GUIDE.md                an explanation of every part of the code
verify.py                    the independent verification script
app/FAOSTAT.html             a copy of the built app
build/                       build source: shell.html, app-1..4.js, ind.js, ana/*.js, build.py
extract.py                   builds the snapshot from the raw FAOSTAT files
data/snapshot.json           the snapshot embedded in the app
data/raw/*.csv.gz            the raw rows for the ten countries, as downloaded, unmodified
data/verification.json       the latest verification result
shots/                       12 real screenshots (6 screens × 2 languages)
```

## لينكس / Linux

```bash
bash run.sh
# ثم افتح http://localhost:8000/FAOSTAT.html في المتصفح
```

نفس الخطوات من شِل: السكربت يبدأ سيرفر محلي على المنفذ 8000 (غيّره بـ `PORT=9000 bash run.sh`).

```bash
bash run.sh
# then open http://localhost:8000/FAOSTAT.html in the browser
```

The same steps from a shell: the script starts a local server on port 8000 (change it with `PORT=9000 bash run.sh`).
