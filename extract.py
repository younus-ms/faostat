#!/usr/bin/env python3
"""Build the FAOSTAT snapshot from the official bulk download files.

The FAOSTAT API (fenixservices.fao.org) answered HTTP 521 on 26 Dec 2026, so the
official bulk downloads (bulks-faostat.fao.org) are the source used here.
Every row is read from the published CSV exactly as downloaded: no interpolation,
no filling of missing years, no re-scaling.
"""
import csv, gzip, io, json, os, sys, zipfile, datetime, collections

ROOT = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(ROOT, "raw")
OUT = os.path.join(ROOT, "data")

COUNTRIES = [
    ("EGY", "مصر", "Egypt", "59", "'818"),
    ("SAU", "السعودية", "Saudi Arabia", "194", "'682"),
    ("MAR", "المغرب", "Morocco", "143", "'504"),
    ("JOR", "الأردن", "Jordan", "112", "'400"),
    ("TUR", "تركيا", "Türkiye", "223", "'792"),
    ("ZAF", "جنوب أفريقيا", "South Africa", "202", "'710"),
    ("DZA", "الجزائر", "Algeria", "4", "'012"),
    ("TUN", "تونس", "Tunisia", "222", "'788"),
    ("LBY", "ليبيا", "Libya", "124", "'434"),
    ("SDN", "السودان", "Sudan", "276", "'729"),
]
M49 = {c[4] for c in COUNTRIES}

# dataset code -> zip file name
ZIPS = {
    "QCL": "Production_Crops_Livestock_E_All_Data_(Normalized).zip",
    "FBS": "FoodBalanceSheets_E_All_Data_(Normalized).zip",
    "FS":  "Food_Security_Data_E_All_Data_(Normalized).zip",
    "RL":  "Inputs_LandUse_E_All_Data_(Normalized).zip",
    "RFN": "Inputs_FertilizersNutrient_E_All_Data_(Normalized).zip",
    "RP":  "Inputs_Pesticides_Use_E_All_Data_(Normalized).zip",
    "GT":  "Emissions_Totals_E_All_Data_(Normalized).zip",
    "QI":  "Production_Indices_E_All_Data_(Normalized).zip",
    "QV":  "Value_of_Production_E_All_Data_(Normalized).zip",
    "OA":  "Population_E_All_Data_(Normalized).zip",
    "PP":  "Prices_E_All_Data_(Normalized).zip",
}

# code, dataset, item code, element name, dec, ar name, en name, unit ar, unit en, notes
IND = [
 ("WHEAT_P","QCL","15","Production",0,"إنتاج القمح","Wheat production","طن","tonnes",None,None),
 ("WHEAT_A","QCL","15","Area harvested",0,"مساحة القمح المحصودة","Wheat area harvested","هكتار","hectares",None,None),
 ("WHEAT_Y","QCL","15","Yield",0,"إنتاجية القمح","Wheat yield","كجم/هكتار","kg/ha",None,None),
 ("MAIZE_P","QCL","56","Production",0,"إنتاج الذرة","Maize production","طن","tonnes",None,None),
 ("RICE_P","QCL","27","Production",0,"إنتاج الأرز (شعيري)","Rice production (paddy)","طن","tonnes",None,None),
 ("CEREAL_P","QCL","1717","Production",0,"إنتاج الحبوب","Cereals production","طن","tonnes",None,None),
 ("CEREAL_A","QCL","1717","Area harvested",0,"مساحة الحبوب المحصودة","Cereals area harvested","هكتار","hectares",None,None),
 ("CEREAL_Y","QCL","1717","Yield",0,"إنتاجية الحبوب","Cereals yield","كجم/هكتار","kg/ha",None,None),
 ("VEG_P","QCL","1735","Production",0,"إنتاج الخضروات","Vegetables production","طن","tonnes",None,None),
 ("MILK_P","QCL","1780","Production",0,"إنتاج اللبن","Milk production","طن","tonnes",None,None),
 ("MEAT_P","QCL","1765","Production",0,"إنتاج اللحوم","Meat production","طن","tonnes",None,None),
 ("AGRI_LAND","RL","6610","Area",0,"الأرض الزراعية","Agricultural land","ألف هكتار","1000 ha",None,None),
 ("CROPLAND","RL","6620","Area",0,"الأرض المحصولية","Cropland","ألف هكتار","1000 ha",None,None),
 ("IRRIG","RL","6690","Area",0,"أرض مجهزة للري","Land equipped for irrigation","ألف هكتار","1000 ha",None,None),
 ("FOREST","RL","6646","Area",0,"أرض الغابات","Forest land","ألف هكتار","1000 ha",None,None),
 ("FERT_N","RFN","3102","Use per area of cropland",1,"سماد نيتروجيني لكل هكتار محصولي","Nitrogen fertilizer per hectare of cropland","كجم/هكتار","kg/ha",None,None),
 ("FERT_N_T","RFN","3102","Agricultural Use",0,"استخدام النيتروجين","Nitrogen agricultural use","طن","tonnes",None,None),
 ("FERT_P_T","RFN","3103","Agricultural Use",0,"استخدام الفوسفات","Phosphate agricultural use","طن","tonnes",None,None),
 ("FERT_K_T","RFN","3104","Agricultural Use",0,"استخدام البوتاس","Potash agricultural use","طن","tonnes",None,None),
 ("PEST","RP","1357","Use per area of cropland",2,"المبيدات لكل هكتار محصولي","Pesticides per hectare of cropland","كجم/هكتار","kg/ha",None,None),
 ("KCAL","FBS","2901","Food supply (kcal/capita/day)",0,"الطاقة الغذائية للفرد يومياً","Food supply per person per day","كيلو كالوري/فرد/يوم","kcal/person/day",None,None),
 ("PROTEIN","FBS","2901","Protein supply quantity (g/capita/day)",1,"البروتين للفرد يومياً","Protein supply per person per day","جرام/فرد/يوم","g/person/day",None,None),
 ("WHEAT_KCAL","FBS","2511","Food supply (kcal/capita/day)",0,"الطاقة من القمح للفرد يومياً","Energy from wheat and products","كيلو كالوري/فرد/يوم","kcal/person/day",None,None),
 ("WHEAT_IMP","FBS","2511","Import quantity",0,"واردات القمح ومنتجاته","Wheat and products import quantity","ألف طن","1000 t",None,None),
 ("WHEAT_SUP","FBS","2511","Domestic supply quantity",0,"المتاح من القمح للاستخدام","Wheat and products domestic supply","ألف طن","1000 t",None,None),
 ("CEREAL_IMP","FBS","2905","Import quantity",0,"واردات الحبوب","Cereals import quantity","ألف طن","1000 t",None,None),
 ("CEREAL_SUP","FBS","2905","Domestic supply quantity",0,"المتاح من الحبوب","Cereals domestic supply","ألف طن","1000 t",None,None),
 ("UNDERNOUR","FS","210041","Value",1,"نسبة نقص التغذية","Prevalence of undernourishment","%","%",3,None),
 ("UNDERNOUR_N","FS","210011","Value",1,"عدد من يعانون نقص التغذية","Number of undernourished people","مليون نسمة","million people",3,None),
 ("SEV_FI","FS","210401","Value",1,"انعدام الأمن الغذائي الشديد","Prevalence of severe food insecurity","%","%",3,None),
 ("MODSEV_FI","FS","210091","Value",1,"انعدام الأمن الغذائي المتوسط أو الشديد","Prevalence of moderate or severe food insecurity","%","%",3,None),
 ("STUNT","FS","21025","Value",1,"التقزم بين الأطفال دون الخامسة","Stunting among children under 5","%","%",None,None),
 ("AGRI_GHG","GT","1711","Emissions (CO2eq) (AR5)",0,"انبعاثات الزراعة","Agriculture emissions (IPCC)","كيلو طن مكافئ CO2","kt CO2eq",None,None),
 ("AFS_GHG","GT","6518","Emissions (CO2eq) (AR5)",0,"انبعاثات منظومة الأغذية","Agrifood systems emissions","كيلو طن مكافئ CO2","kt CO2eq",None,None),
 ("FOOD_IDX","QI","2054","Gross Production Index Number (2014-2016 = 100)",1,"مؤشر إنتاج الغذاء","Food production index (2014–2016 = 100)","مؤشر (2014–2016 = 100)","index (2014–2016 = 100)",None,None),
 ("FOOD_IDX_PC","QI","2054","Gross per capita Production Index Number (2014-2016 = 100)",1,"مؤشر إنتاج الغذاء للفرد","Food production index per person","مؤشر (2014–2016 = 100)","index (2014–2016 = 100)",None,None),
 ("AGRI_GVA","QV","2051","Gross Production Value (constant 2014-2016 thousand I$)",0,"قيمة الإنتاج الزراعي (ثابتة)","Agricultural production value (constant)","ألف دولار دولي (2014–2016)","1000 int. $ (2014–2016)",None,None),
 ("POP","OA","3010","Total Population - Both sexes",0,"عدد السكان","Population","ألف نسمة","1000 people",None,None),
 ("WHEAT_PP","PP","15","Producer Price (USD/tonne)",0,"سعر المنتج للقمح (دولار)","Wheat producer price (USD)","دولار/طن","USD/tonne",None,None),
]

def parse_year(row, hdr):
    y = row[hdr.index("Year")].strip()
    return y

def main():
    series = collections.defaultdict(lambda: collections.defaultdict(dict))
    dups = collections.Counter()
    flags = collections.defaultdict(lambda: collections.Counter())
    flags_egy = collections.defaultdict(lambda: collections.Counter())
    elem_codes = {}
    item_names = {}
    yearset = collections.defaultdict(set)
    # raw archive: area-filtered rows per dataset, for the independent verifier
    os.makedirs(os.path.join(OUT, "raw"), exist_ok=True)

    by_ds = collections.defaultdict(list)
    for spec in IND:
        by_ds[spec[1]].append(spec)

    for ds, specs in by_ds.items():
        zpath = os.path.join(RAW, ZIPS[ds])
        z = zipfile.ZipFile(zpath)
        csvname = [n for n in z.namelist() if n.endswith("(Normalized).csv")][0]
        fh = io.TextIOWrapper(z.open(csvname), encoding="utf-8")
        r = csv.reader(fh)
        hdr = next(r)
        iA = hdr.index("Area Code (M49)")
        iI = hdr.index("Item Code")
        iE = hdr.index("Element")
        iY = hdr.index("Year")
        iV = hdr.index("Value")
        iF = hdr.index("Flag")
        iT = hdr.index("Item")
        iU = hdr.index("Unit")
        iM = hdr.index("Months") if "Months" in hdr else None
        iS = hdr.index("Source") if "Source" in hdr else None
        wanted = {}
        for spec in specs:
            wanted.setdefault((spec[2], spec[3]), []).append(spec)
        area2code = {c[4]: c[0] for c in COUNTRIES}
        rawout = gzip.open(os.path.join(OUT, "raw", ds + "_10countries.csv.gz"), "wt", encoding="utf-8", newline="")
        w = csv.writer(rawout)
        w.writerow(["area_m49", "item_code", "item", "element_code", "element", "year", "unit", "value", "flag", "months"])
        nrows = 0
        for row in r:
            if row[iA] not in M49:
                continue
            if iM is not None and row[iM] not in ("", "Annual value"):
                # keep only annual rows in the archive as well: the app uses annual values only
                continue
            if iS is not None and row[iS] != "FAO TIER 1":
                # the emissions dataset carries two sources per country-year (FAO TIER 1, UNFCCC);
                # only FAO TIER 1 covers all ten countries on one method, so only that is stored
                continue
            w.writerow([row[iA], row[iI], row[iT], row[hdr.index("Element Code")], row[iE], row[iY], row[iU], row[iV], row[iF], row[iM] if iM is not None else ""])
            nrows += 1
            key = (row[iI], row[iE])
            if key not in wanted:
                continue
            val = row[iV].strip()
            if val == "":
                continue
            try:
                v = float(val)
            except ValueError:
                continue
            y = parse_year(row, hdr)
            if "-" in y:  # 3-year average label such as 2022-2024 -> end year
                y = y.split("-")[-1]
            y = int(y)
            if ds == "OA" and y > 2024:
                continue  # population projections after 2024 are excluded: this app holds estimates only
            cty = area2code[row[iA]]
            for spec in wanted[key]:
                code = spec[0]
                if y in series[code][cty]:
                    dups[(code, cty, y)] += 1
                series[code][cty][y] = v
                yearset[code].add(y)
                flags[code][row[iF]] += 1
                if cty == "EGY":
                    flags_egy[code][row[iF]] += 1
                elem_codes[(code, ds)] = row[hdr.index("Element Code")]
                item_names[(code, ds)] = row[iT]
        rawout.close()
        print(ds, "raw rows kept", nrows, "size", os.path.getsize(os.path.join(OUT, "raw", ds + "_10countries.csv.gz")))

    if dups:
        print("DUPLICATE country-year rows (last one kept):", len(dups), list(dups.items())[:5])
    meta_ind = []
    for spec in IND:
        code, ds, item, elem, dec, ar, en, uar, uen, ya, _note = spec
        ys = sorted(yearset[code])
        meta_ind.append({
            "code": code, "dataset": ds, "item_code": item, "item_en": item_names.get((code, ds), ""),
            "element_en": elem, "element_code": elem_codes.get((code, ds), ""),
            "ar": ar, "en": en, "unit_ar": uar, "unit_en": uen, "dec": dec,
            "y0": ys[0] if ys else None, "y1": ys[-1] if ys else None,
            "yaverage": ya, "flags": dict(flags[code]), "flags_EGY": dict(flags_egy[code]),
            "note_ar": None, "note_en": None
        })
    countries = [{"code": c[0], "ar": c[1], "en": c[2], "fao": c[3], "m49": c[4]} for c in COUNTRIES]
    dsinfo = []
    dsj = json.load(open(os.path.join(ROOT, "ds.json")))
    for d in dsj["Datasets"]["Dataset"]:
        if d["DatasetCode"] in ZIPS:
            dsinfo.append({"code": d["DatasetCode"], "name": d["DatasetName"],
                           "updated": d["DateUpdate"][:10], "file": ZIPS[d["DatasetCode"]],
                           "rows": d["FileRows"], "size_kb": d["FileSize"]})
    snap = {
        "meta": {
            "publisher_ar": "منظمة الأغذية والزراعة للأمم المتحدة (الفاو)",
            "publisher_en": "Food and Agriculture Organization of the United Nations (FAO)",
            "portal": "https://www.fao.org/faostat/en/",
            "api": "https://fenixservices.fao.org/faostat/api/v1/en/data",
            "licence": "CC BY 4.0",
            "licence_url": "https://www.fao.org/contact-us/terms/en/",
            "retrieved_utc": datetime.datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC"),
            "datasets": dsinfo,
            "indicators": meta_ind,
            "countries": countries,
            "country_order": [c[0] for c in COUNTRIES]
        },
        "series": {k: {c: {str(y): round(v, 6) for y, v in sorted(d.items())} for c, d in cs.items()} for k, cs in series.items()}
    }
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, "snapshot.json"), "w", encoding="utf-8") as f:
        json.dump(snap, f, ensure_ascii=False, separators=(",", ":"))
    print("snapshot", os.path.getsize(os.path.join(OUT, "snapshot.json")), "bytes")
    for i in meta_ind:
        n = sum(len(series[i["code"]][c]) for c in series[i["code"]])
        print(f'  {i["code"]:12} {i["dataset"]:4} {i["y0"]}-{i["y1"]} values={n:6} flags={i["flags"]}')

if __name__ == "__main__":
    main()
