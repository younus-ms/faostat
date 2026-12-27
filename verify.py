#!/usr/bin/env python3
"""Independent verification of the rendered FAOSTAT app.

This script shares no code with the app. It re-reads the raw rows that were
downloaded from FAOSTAT (data/raw/*.csv.gz, area-filtered but otherwise
untouched), recomputes a sample of figures from scratch, then opens the built
app in headless Chrome, finds each analysis by its title, and checks that the
figure the page prints is the figure computed here.

    python3 verify.py

Exit code 0 means every checked figure matched. Anything else means a mismatch
and the failing check is printed.
"""
import csv, gzip, json, math, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(ROOT, "data", "raw")
APP = os.path.join(ROOT, "app", "FAOSTAT.html")
OUT = os.path.join(ROOT, "data", "verification.json")

M49 = {"EGY": "'818", "SAU": "'682", "MAR": "'504", "JOR": "'400", "TUR": "'792",
       "ZAF": "'710", "DZA": "'012", "TUN": "'788", "LBY": "'434", "SDN": "'729"}

# dataset -> raw file
FILES = {
    "QCL": "QCL_10countries.csv.gz", "FBS": "FBS_10countries.csv.gz",
    "FS": "FS_10countries.csv.gz", "RL": "RL_10countries.csv.gz",
    "RFN": "RFN_10countries.csv.gz", "RP": "RP_10countries.csv.gz",
    "GT": "GT_10countries.csv.gz", "QI": "QI_10countries.csv.gz",
    "QV": "QV_10countries.csv.gz", "OA": "OA_10countries.csv.gz",
    "PP": "PP_10countries.csv.gz",
}

def load(ds):
    """(item_code, element, area_m49, year_label) -> float, straight from the file."""
    out = {}
    path = os.path.join(RAW, FILES[ds])
    with gzip.open(path, "rt", encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            v = row["value"].strip()
            if v == "":
                continue
            try:
                out[(row["item_code"], row["element"], row["area_m49"], row["year"])] = float(v)
            except ValueError:
                continue
    return out

D = {k: load(k) for k in FILES}

def get(ds, item, element, cty, year):
    return D[ds].get((item, element, M49[cty], str(year)))

def end_year(label):
    return int(label.split("-")[-1])

def fs_get(item, cty, year):
    """food security values are labelled as a 3-year window in the raw file"""
    for (it, el, area, lab), v in D["FS"].items():
        if it == item and area == M49[cty] and end_year(lab) == int(year):
            return v
    return None

# ---------- formatting that matches the app's en-US output ----------
def fmt(v, dec=2):
    if v is None:
        return "—"
    neg = v < 0
    a = abs(v)
    if a >= 1000 and dec > 0 and a >= 100000:
        dec = 0
    q = math.floor(a * 10 ** dec + 0.5) / 10 ** dec          # round half up, like JS toFixed
    s = ("{:.%df}" % dec).format(q)
    ip, _, fp = s.partition(".")
    ip = "{:,}".format(int(ip))
    out = ip + ("." + fp if fp else "")
    return ("−" + out) if neg else out

def sgn(v, dec=2):
    if v is None:
        return "—"
    return ("+" if v > 0 else "−" if v < 0 else "") + fmt(abs(v), dec)

def pct(v, dec=1):
    # the app formats percentages through toLocaleString, which uses an ASCII hyphen
    return "—" if v is None else fmt(v, dec).replace("\u2212", "-") + "%"

def cagr(v0, v1, n):
    return (v1 / v0) ** (1.0 / n) - 1

# ---------- the checks: each recomputes from raw and states what the page must print ----------
CHECKS = []

def check(title, expected, note):
    CHECKS.append({"title": title, "expect": expected, "note": note})

# 1 wheat production
w24 = get("QCL", "15", "Production", "EGY", 2024)
w61 = get("QCL", "15", "Production", "EGY", 1961)
check("Wheat production from 1961 to the latest year", [fmt(w24, 0), fmt(w61, 0)],
      "QCL item 15 Production, Egypt 2024 and 1961")
g = cagr(w61, w24, 2024 - 1961)
check("Wheat production from 1961 to the latest year", [pct(g * 100, 2)], "CAGR 1961->2024")

# 2 decomposition
a0 = get("QCL", "15", "Area harvested", "EGY", 1961)
a1 = get("QCL", "15", "Area harvested", "EGY", 2024)
y0 = get("QCL", "15", "Yield", "EGY", 1961)
y1 = get("QCL", "15", "Yield", "EGY", 2024)
area_eff = (a1 - a0) * y0 / 1000
yield_eff = (y1 - y0) * a0 / 1000
check("Where the increase came from", [sgn(area_eff, 0), sgn(yield_eff, 0), fmt(a1 * y1 / 1000, 0)],
      "area effect, yield effect, harvest 2024 rebuilt as area x yield")

# 3 wheat area
check("Wheat area: expanding or standing still", [fmt(a1, 0), fmt(a0, 0)],
      "QCL item 15 Area harvested, 2024 and 1961")

# 4 wheat yield rank (ten countries, latest year each)
def latest_year(ds, item, element, cty):
    ys = [int(lab) for (it, el, area, lab) in D[ds] if it == item and el == element and area == M49[cty]]
    return max(ys) if ys else None

rows = []
for c in M49:
    y = latest_year("QCL", "15", "Yield", c)
    if y:
        rows.append((get("QCL", "15", "Yield", c, y), y))
rows.sort(reverse=True)
ey = latest_year("QCL", "15", "Yield", "EGY")
check("Wheat yield: Egypt against its peers",
      [fmt(get("QCL", "15", "Yield", "EGY", ey), 0), str([r for r in rows].index((get("QCL", "15", "Yield", "EGY", ey), ey)) + 1) + " / 10"],
      "yield 2024 and rank among ten latest values")

# 5 cereal mix
tot24 = get("QCL", "1717", "Production", "EGY", 2024)
ma24 = get("QCL", "56", "Production", "EGY", 2024)
ri24 = get("QCL", "27", "Production", "EGY", 2024)
check("Egypt's cereal mix", [pct(w24 / tot24 * 100, 1), pct(ma24 / tot24 * 100, 1), pct(ri24 / tot24 * 100, 1)],
      "wheat, maize, rice shares of the cereals aggregate in 2024")

# 7 wheat vs cereal yield
cy24 = get("QCL", "1717", "Yield", "EGY", 2024)
check("The yield gap between wheat and all cereals", [fmt(y1, 0), fmt(cy24, 0), sgn((y1 - cy24) / cy24 * 100, 1)],
      "wheat yield, cereal yield, gap %")

# 9 milk per person
milk24 = get("QCL", "1780", "Production", "EGY", 2024)
pop24 = get("OA", "3010", "Total Population - Both sexes", "EGY", 2024)
pop2000 = get("OA", "3010", "Total Population - Both sexes", "EGY", 2000)
milk2000 = get("QCL", "1780", "Production", "EGY", 2000)
check("Milk per person per year", [fmt(milk2000 / pop2000, 1), fmt(milk24 / pop24, 1)],
      "milk tonnes / population thousands, 2000 and 2024")

# 15 agricultural land
al24 = get("RL", "6610", "Area", "EGY", 2024)
al61 = get("RL", "6610", "Area", "EGY", 1961)
check("Egypt's agricultural land", [fmt(al61, 0), fmt(al24, 0), sgn((al24 - al61) / al61 * 100, 1)],
      "RL item 6610, 1961 and 2024, and % change")

# 16 cropland per person
cr61 = get("RL", "6620", "Area", "EGY", 1961)
cr24 = get("RL", "6620", "Area", "EGY", 2024)
pop61 = get("OA", "3010", "Total Population - Both sexes", "EGY", 1961)
check("Cropland per person", [fmt(cr61 / pop61 * 1000, 0), fmt(cr24 / pop24 * 1000, 0)],
      "cropland (1000 ha) / population (1000), 1961 and 2024")

# 17 irrigation share
ir24 = get("RL", "6690", "Area", "EGY", 2024)
check("The share of cropland equipped for irrigation", [pct(ir24 / cr24 * 100, 1)],
      "irrigated-equipped land / cropland, 2024")

# 20 nitrogen per hectare
n24 = get("RFN", "3102", "Use per area of cropland", "EGY", 2024)
n61 = get("RFN", "3102", "Use per area of cropland", "EGY", 1961)
check("Nitrogen fertilizer per hectare", [fmt(n61, 1), fmt(n24, 1)],
      "RFN item 3102 use per cropland area, 1961 and 2024")

# 21 fertilizer mix
nn = get("RFN", "3102", "Agricultural Use", "EGY", 2024)
pp = get("RFN", "3103", "Agricultural Use", "EGY", 2024)
kk = get("RFN", "3104", "Agricultural Use", "EGY", 2024)
check("The fertilizer mix", [pct(nn / (nn + pp + kk) * 100, 1), fmt(nn + pp + kk, 0)],
      "nitrogen share and total N+P+K, 2024")

# 23 pesticides
pe24 = get("RP", "1357", "Use per area of cropland", "EGY", 2024)
pe90 = get("RP", "1357", "Use per area of cropland", "EGY", 1990)
check("Pesticides per hectare", [fmt(pe90, 2), fmt(pe24, 2)],
      "RP item 1357, 1990 and 2024")

# 27 food energy
k24 = get("FBS", "2901", "Food supply (kcal/capita/day)", "EGY", 2024)
k10 = get("FBS", "2901", "Food supply (kcal/capita/day)", "EGY", 2010)
check("Food energy per person", [fmt(k10, 0), fmt(k24, 0), pct((k24 / k10 - 1) * 100, 1)],
      "FBS grand total kcal/cap/day, 2010 and 2024")

# 28 wheat share of calories
wk24 = get("FBS", "2511", "Food supply (kcal/capita/day)", "EGY", 2024)
check("Wheat's share of the Egyptian calorie", [pct(wk24 / k24 * 100, 1)],
      "wheat kcal / total kcal, 2024")

# 29 protein
pr24 = get("FBS", "2901", "Protein supply quantity (g/capita/day)", "EGY", 2024)
pr10 = get("FBS", "2901", "Protein supply quantity (g/capita/day)", "EGY", 2010)
check("Protein available per person", [fmt(pr10, 1), fmt(pr24, 1)],
      "FBS protein g/cap/day, 2010 and 2024")

# 30 protein share of calories
check("Protein's share of the calories", [pct(pr24 * 4 / k24 * 100, 1)],
      "protein x 4 / kcal, 2024")

# 32 stunting
st24 = fs_get("21025", "EGY", 2024)
st00 = fs_get("21025", "EGY", 2000)
check("Stunting among children", [pct(st00, 1), pct(st24, 1)],
      "FS item 21025, 2000 and 2024")

# 38 undernourishment
un25 = fs_get("210041", "EGY", 2025)
unn25 = fs_get("210011", "EGY", 2025)
check("Undernourishment: the share and the count", [pct(un25, 1), fmt(unn25, 1)],
      "FS 210041 share and 210011 million people, window ending 2025")

# 39 severe food insecurity
sev25 = fs_get("210401", "EGY", 2025)
ms25 = fs_get("210091", "EGY", 2025)
check("Severe food insecurity", [pct(sev25, 1), pct(ms25, 1)],
      "FS severe and moderate-or-severe, window ending 2025")

# 40 wheat import dependence
imp24 = get("FBS", "2511", "Import quantity", "EGY", 2024)
sup24 = get("FBS", "2511", "Domestic supply quantity", "EGY", 2024)
check("Egypt's dependence on imported wheat", [pct(imp24 / sup24 * 100, 1), fmt(imp24, 0), fmt(sup24, 0)],
      "wheat imports / domestic supply, 2024")

# 43 self-sufficiency
check("Wheat self-sufficiency", [pct((w24 / 1000) / sup24 * 100, 1)],
      "production (t)/1000 over supply (1000 t), 2024")

# 44 gap
check("The gap between what is grown and what is used", [fmt(sup24 - w24 / 1000, 0)],
      "supply minus production, 2024")

# 46 biggest jump in wheat imports
series = {}
for (it, el, area, lab), v in D["FBS"].items():
    if it == "2511" and el == "Import quantity" and area == M49["EGY"]:
        series[int(lab)] = v
best = max(((series[y] - series[y - 1], y - 1, y) for y in series if y - 1 in series), key=lambda x: abs(x[0]))
check("The biggest jump in wheat imports", [fmt(series[best[1]], 0), fmt(series[best[2]], 0)],
      "largest year-on-year change in the raw series")

# 50 agricultural value
v24 = get("QV", "2051", "Gross Production Value (constant 2014-2016 thousand I$)", "EGY", 2024)
v61 = get("QV", "2051", "Gross Production Value (constant 2014-2016 thousand I$)", "EGY", 1961)
check("Agricultural production value at constant prices", [fmt(v61 / 1e6, 1), fmt(v24 / 1e6, 1),
      pct(cagr(v61, v24, 2024 - 1961) * 100, 2)],
      "QV item 2051 constant value, billions, and CAGR")

# 52 producer price
ppy = latest_year("PP", "15", "Producer Price (USD/tonne)", "EGY")
ppv = get("PP", "15", "Producer Price (USD/tonne)", "EGY", ppy)
check("The wheat producer price", [fmt(ppv, 0)],
      "PP item 15 annual producer price, latest year %d" % ppy)

# 54 agricultural emissions
gh24 = get("GT", "1711", "Emissions (CO2eq) (AR5)", "EGY", 2024)
gh61 = get("GT", "1711", "Emissions (CO2eq) (AR5)", "EGY", 1961)
check("Egypt's agricultural emissions", [fmt(gh61 / 1000, 1), fmt(gh24 / 1000, 1)],
      "GT item 1711 FAO TIER 1, million t CO2eq, 1961 and 2024")

# 56 agriculture share of agrifood
afs24 = get("GT", "6518", "Emissions (CO2eq) (AR5)", "EGY", 2024)
check("Agriculture's share of agrifood emissions", [pct(gh24 / afs24 * 100, 1)],
      "agriculture / agrifood emissions, 2024")

# 60 value per person
check("Agricultural value per person", [fmt(v24 / pop24, 0)],
      "constant value / population, 2024")

# 11 food production index
fi24 = get("QI", "2054", "Gross Production Index Number (2014-2016 = 100)", "EGY", 2024)
fip24 = get("QI", "2054", "Gross per capita Production Index Number (2014-2016 = 100)", "EGY", 2024)
check("The food production index against the per-person index", [fmt(fi24, 1), fmt(fip24, 1), fmt(fi24 - fip24, 1)],
      "QI item 2054 both indices, 2024, and the gap")

# 12 Egypt's share of the ten countries' cereals
tot = 0.0
for c in M49:
    y = latest_year("QCL", "1717", "Production", c)
    if y:
        tot += get("QCL", "1717", "Production", c, y)
check("Egypt's share of the ten countries' cereals", [pct(tot24 / tot * 100, 1)],
      "Egypt 2024 / sum of the ten countries' latest values")

# ---------- checks added with the second version: the analyses 71–105 ----------
def series(ds, item, element, cty):
    out = {}
    for (it, el, area, lab), v in D[ds].items():
        if it == item and el == element and area == M49[cty]:
            out[int(lab)] = v
    return out

def fs_series(item, cty):
    """the Value element only: the FS files also carry lower and upper bounds"""
    out = {}
    for (it, el, area, lab), v in D["FS"].items():
        if it == item and el == "Value" and area == M49[cty]:
            out[end_year(lab)] = v
    return out

def cagr_y(a, b, n):
    return (b / a) ** (1.0 / n) - 1

def cvs(vals):
    m = sum(vals) / len(vals)
    sd = (sum((x - m) ** 2 for x in vals) / len(vals)) ** 0.5
    return sd / abs(m) * 100, m, min(vals), max(vals)

# 71 wheat yield, two periods
wy = series("QCL", "15", "Yield", "EGY")
y81, y01, y24 = wy[1981], wy[2001], wy[2024]
check("Wheat yield: the last two decades lost the pace",
      [fmt(y81, 0), fmt(y01, 0), fmt(y24, 0), pct(cagr_y(y81, y01, 20) * 100, 2), pct(cagr_y(y01, y24, 23) * 100, 2)],
      "yield 1981, 2001, 2024 and the two compound rates")

# 72 cereals per person, peak year
cp = series("QCL", "1717", "Production", "EGY")
pp = series("OA", "3010", "Total Population - Both sexes", "EGY")
per = {y: cp[y] / pp[y] for y in cp if y in pp}
pk = max(per, key=per.get)
check("Cereals per person: the peak was 2008",
      [str(pk), fmt(per[pk], 1), fmt(per[2024], 1), sgn((per[2024] / per[pk] - 1) * 100, 1)],
      "peak year, peak value, 2024 value, change from peak")

# 73 meat against cereals
me = series("QCL", "1765", "Production", "EGY")
gm = cagr_y(me[min(me)], me[max(me)], max(me) - min(me))
gc = cagr_y(cp[min(cp)], cp[max(cp)], max(cp) - min(cp))
check("Meat against cereals: which grew faster",
      [pct(gm * 100, 2), pct(gc * 100, 2), fmt((me[max(me)] / cp[max(cp)]) / (me[min(me)] / cp[min(cp)]), 2)],
      "meat CAGR, cereals CAGR, ratio change")

# 74 yield dispersion across the ten
def yield_stat(year):
    vals = []
    for c in M49:
        s = series("QCL", "15", "Yield", c)
        if year in s:
            vals.append(s[year])
    cv, m, lo, hi = cvs(vals)
    return cv, hi / lo
cv90, r90 = yield_stat(1990)
cv24, r24 = yield_stat(2024)
check("Wheat yield: did the ten countries converge or drift apart",
      [pct(cv90, 1), pct(cv24, 1), fmt(r24, 2)],
      "CV of wheat yield across the ten, 1990 and 2024, and the 2024 top/bottom ratio")

# 75 Egypt's share of the ten countries' wheat
def wheat_total(year):
    return sum(series("QCL", "15", "Production", c).get(year, 0) for c in M49)
wp = series("QCL", "15", "Production", "EGY")
check("Egypt's share of the ten countries' wheat",
      [pct(wp[1961] / wheat_total(1961) * 100, 1), pct(wp[2024] / wheat_total(2024) * 100, 1)],
      "Egypt wheat / ten-country total, 1961 and 2024")

# 76 nitrogen per tonne of cereals
nt = series("RFN", "3102", "Agricultural Use", "EGY")
n61, n24 = nt[1961] / cp[1961] * 1000, nt[2024] / cp[2024] * 1000
check("Nitrogen per tonne of grain: up 73%",
      [fmt(n61, 1), fmt(n24, 1), pct((n24 / n61 - 1) * 100, 1)],
      "kg N per tonne of cereals, 1961 and 2024, and the change")

# 77 potash
kt = series("RFN", "3104", "Agricultural Use", "EGY")
pt = series("RFN", "3103", "Agricultural Use", "EGY")
k61, k24 = kt[1961], kt[2024]
t61 = nt[1961] + pt[1961] + k61
t24 = nt[2024] + pt[2024] + k24
check("Potash: from 2,000 tonnes to 140,000",
      [fmt(k61, 0), fmt(k24, 0), pct(k61 / t61 * 100, 1), pct(k24 / t24 * 100, 1)],
      "potash 1961 and 2024, and its share of N+P+K in both years")

# 78 cropland per person
cl = series("RL", "6620", "Area", "EGY")
eg2000 = cl[2000] / pp[2000] * 1000
eg2024 = cl[2024] / pp[2024] * 1000
losses = []
for c in M49:
    s = series("RL", "6620", "Area", c)
    p = series("OA", "3010", "Total Population - Both sexes", c)
    if 2000 in s and max(s) >= 2024 and 2000 in p and 2024 in p:
        losses.append((s[2024] / p[2024] / (s[2000] / p[2000]) - 1) * 100)
check("Cropland per person: all ten countries lost",
      [fmt(eg2000, 1), fmt(eg2024, 1), pct(min(losses), 1)],
      "Egypt cropland per 1000 people 2000 and 2024, and the biggest loss")

# 79 irrigation against yield
xs, ys = [], []
for c in M49:
    ir = series("RL", "6690", "Area", c)
    cr = series("RL", "6620", "Area", c)
    yy = series("QCL", "1717", "Yield", c)
    if 2024 in ir and 2024 in cr and 2024 in yy:
        xs.append(ir[2024] / cr[2024])
        ys.append(yy[2024])
n_ = len(xs)
sx, sy = sum(xs), sum(ys)
sxx = sum(x * x for x in xs); syy = sum(y * y for y in ys); sxy = sum(x * y for x, y in zip(xs, ys))
r_ = (n_ * sxy - sx * sy) / (((n_ * sxx - sx * sx) * (n_ * syy - sy * sy)) ** 0.5)
check("Irrigation and yield: a strong link across the ten",
      [fmt(r_, 2), str(n_)], "Pearson r between irrigated share and cereal yield, 2024")

# 80 pesticides
pe = series("RP", "1357", "Use per area of cropland", "EGY")
check("Pesticides: a sharp fall in 1995, then a return",
      [fmt(pe[1990], 2), fmt(min(pe.values()), 2), fmt(pe[2024], 2), str(min(pe, key=pe.get))],
      "1990, trough, 2024 and the trough year")

# 81 calories per person, 2010 to 2024
kch = {}
for c in M49:
    s = series("FBS", "2901", "Food supply (kcal/capita/day)", c)
    if 2010 in s and 2024 in s:
        kch[c] = s[2024] - s[2010]
check("Calories per person: five countries up, four down",
      [sgn(kch["EGY"], 1), sgn(max(kch.values()), 1), sgn(min(kch.values()), 1),
       str(sum(1 for v in kch.values() if v > 0)), str(sum(1 for v in kch.values() if v < 0))],
      "Egypt change, largest gain, largest fall, and the counts up/down")

# 82 wheat share of calories
def wshare(c):
    w = series("FBS", "2511", "Food supply (kcal/capita/day)", c)
    k = series("FBS", "2901", "Food supply (kcal/capita/day)", c)
    return w[2024] / k[2024] * 100
shares = {c: wshare(c) for c in M49}
check("Wheat's share of each country's calories",
      [pct(shares["EGY"], 1), pct(max(shares.values()), 1), pct(min(shares.values()), 1)],
      "Egypt, highest and lowest wheat share of calories, 2024")

# 83 protein density
def dens(c, y):
    p = series("FBS", "2901", "Protein supply quantity (g/capita/day)", c)
    k = series("FBS", "2901", "Food supply (kcal/capita/day)", c)
    return p[y] * 1000 / k[y]
d24 = {c: dens(c, 2024) for c in M49}
check("Protein density: how many grams of protein per 1,000 calories",
      [fmt(max(d24.values()), 1), fmt(min(d24.values()), 1), fmt(dens("EGY", 2024), 1)],
      "highest, lowest and Egyptian protein per 1000 kcal, 2024")

# 84 undernourishment against stunting
check("Egypt: undernourishment rising while stunting falls",
      [pct(fs_series("210041", "EGY")[2025], 1), pct(fs_series("21025", "EGY")[2024], 1),
       sgn((fs_series("210041", "EGY")[2025] / fs_series("210041", "EGY")[2002] - 1) * 100, 1)],
      "undernourishment 2025 window, stunting 2024, relative change in undernourishment")

# 85 severe against moderate-or-severe
sev = fs_series("210401", "EGY"); mod = fs_series("210091", "EGY")
check("Food insecurity: severe rising, moderate flat",
      [fmt(mod[2016] - sev[2016], 1), fmt(mod[2025] - sev[2025], 1), sgn((mod[2025] - sev[2025]) - (mod[2016] - sev[2016]), 1)],
      "the gap in 2016 and 2025, and how much it moved")

# 86 wheat against all cereals
def dep(item):
    i = series("FBS", item, "Import quantity", "EGY")
    s = series("FBS", item, "Domestic supply quantity", "EGY")
    return i[2024] / s[2024] * 100
w_d, c_d = dep("2511"), dep("2905")
check("Wheat is more imported than all cereals in most countries",
      [pct(w_d, 1), pct(c_d, 1), sgn(w_d - c_d, 1)],
      "Egypt wheat dependence, cereals dependence, and the gap")

# 87 the wheat bill
imp = series("FBS", "2511", "Import quantity", "EGY")
pr = series("PP", "15", "Producer Price (USD/tonne)", "EGY")
b10 = imp[2010] * pr[2010] / 1e6
b23 = imp[2023] * pr[2023] / 1e6
check("The wheat bill: an estimate from quantity and price",
      [fmt(b10, 2), fmt(b23, 2), sgn((b23 / b10 - 1) * 100, 1) + "%"],
      "imports x producer price, 2010 and 2023, and the change")

# 88 import volatility
def import_cv(c):
    s = series("FBS", "2511", "Import quantity", c)
    ys_ = sorted(s)
    ch = [(s[y] / s[y - 1] - 1) * 100 for y in ys_ if y - 1 in s]
    m = sum(ch) / len(ch)
    sd = (sum((x - m) ** 2 for x in ch) / len(ch)) ** 0.5
    return sd / abs(m) * 100
check("Import volatility: who imports steadily",
      [pct(import_cv("EGY"), 1), pct(import_cv("MAR"), 1)],
      "coefficient of variation of yearly import changes, Egypt and Morocco")

# 89 Egypt's share of the group's imports
imp24 = {c: series("FBS", "2511", "Import quantity", c)[2024] for c in M49}
check("Egypt alone takes a fifth of the group's wheat imports",
      [pct(imp24["EGY"] / sum(imp24.values()) * 100, 1), fmt(sum(imp24.values()), 0)],
      "Egypt share of the ten-country import total and the total itself")

# 90 supply accounting
dp = (wp[2024] - wp[2010]) / 1000
di = imp[2024] - imp[2010]
sup = series("FBS", "2511", "Domestic supply quantity", "EGY")
ds_ = sup[2024] - sup[2010]
check("Where did the extra wheat go between 2010 and 2024",
      [sgn(dp, 0), sgn(di, 0), sgn(ds_, 0), sgn(dp + di - ds_, 0)],
      "production change, import change, supply change, residual")

# 91 revenue per hectare
wyield = series("QCL", "15", "Yield", "EGY")
rev0 = pr[2000] * wyield[2000] / 1000
rev1 = pr[2023] * wyield[2023] / 1000
check("Revenue per hectare: price times yield",
      [fmt(rev0, 0), fmt(rev1, 0), sgn((rev1 / rev0 - 1) * 100, 1)],
      "price x yield, 2000 and 2023, and the change")

# 92 value per kilogram of carbon
gva = series("QV", "2051", "Gross Production Value (constant 2014-2016 thousand I$)", "EGY")
ghg = series("GT", "1711", "Emissions (CO2eq) (AR5)", "EGY")
v90, v24 = gva[1990] / (ghg[1990] * 1000), gva[2024] / (ghg[2024] * 1000)
check("How many dollars of output per kilogram of carbon",
      [fmt(v90, 3), fmt(v24, 3), sgn((v24 / v90 - 1) * 100, 1)],
      "constant value per kg CO2eq, 1990 and 2024, and the change")

# 93 the farm-gate price spread
prices = {}
for c in M49:
    s = series("PP", "15", "Producer Price (USD/tonne)", c)
    if s:
        y = max(s)
        prices[c] = (s[y], y)
hi = max(prices.values())[0]; lo = min(prices.values())[0]
check("The farm-gate wheat price: one crop, very different prices",
      [fmt(lo, 0), fmt(hi, 0), fmt(hi / lo, 2), fmt(prices["EGY"][0], 0)],
      "lowest, highest, the ratio, and Egypt's price")

# 94 off-farm emissions
afs = series("GT", "6518", "Emissions (CO2eq) (AR5)", "EGY")
r90 = afs[1990] / ghg[1990]; r24 = afs[2024] / ghg[2024]
check("Beyond the farm gate: the part that outgrew farming",
      [fmt(r90, 2), fmt(r24, 2), sgn(((afs[2024] - ghg[2024]) / (afs[1990] - ghg[1990]) - 1) * 100, 1)],
      "system/farm ratio 1990 and 2024, and off-farm growth")

# 95 agrifood emissions per person
def afs_pc(c):
    a = series("GT", "6518", "Emissions (CO2eq) (AR5)", c)
    p = series("OA", "3010", "Total Population - Both sexes", c)
    return a[2024] / p[2024]
apc = {c: afs_pc(c) for c in M49}
check("Agrifood emissions per person: Egypt at the bottom of the group",
      [fmt(apc["EGY"], 2), fmt(max(apc.values()), 2), fmt(min(apc.values()), 2)],
      "tonnes per person, Egypt, highest and lowest, 2024")

# 96 completeness at 2024, over all 39 indicators
INDICATORS = [
    ("QCL", "15", "Production"), ("QCL", "15", "Area harvested"), ("QCL", "15", "Yield"),
    ("QCL", "56", "Production"), ("QCL", "27", "Production"), ("QCL", "1717", "Production"),
    ("QCL", "1717", "Area harvested"), ("QCL", "1717", "Yield"), ("QCL", "1735", "Production"),
    ("QCL", "1780", "Production"), ("QCL", "1765", "Production"),
    ("RL", "6610", "Area"), ("RL", "6620", "Area"), ("RL", "6690", "Area"), ("RL", "6646", "Area"),
    ("RFN", "3102", "Use per area of cropland"), ("RFN", "3102", "Agricultural Use"),
    ("RFN", "3103", "Agricultural Use"), ("RFN", "3104", "Agricultural Use"),
    ("RP", "1357", "Use per area of cropland"),
    ("FBS", "2901", "Food supply (kcal/capita/day)"), ("FBS", "2901", "Protein supply quantity (g/capita/day)"),
    ("FBS", "2511", "Food supply (kcal/capita/day)"), ("FBS", "2511", "Import quantity"),
    ("FBS", "2511", "Domestic supply quantity"), ("FBS", "2905", "Import quantity"),
    ("FBS", "2905", "Domestic supply quantity"),
    ("FS", "210041", "Value"), ("FS", "210011", "Value"), ("FS", "210401", "Value"),
    ("FS", "210091", "Value"), ("FS", "21025", "Value"),
    ("GT", "1711", "Emissions (CO2eq) (AR5)"), ("GT", "6518", "Emissions (CO2eq) (AR5)"),
    ("QI", "2054", "Gross Production Index Number (2014-2016 = 100)"),
    ("QI", "2054", "Gross per capita Production Index Number (2014-2016 = 100)"),
    ("QV", "2051", "Gross Production Value (constant 2014-2016 thousand I$)"),
    ("OA", "3010", "Total Population - Both sexes"),
    ("PP", "15", "Producer Price (USD/tonne)"),
]
assert len(INDICATORS) == 39, len(INDICATORS)

def count2024(c):
    n = 0
    for ds, it, el in INDICATORS:
        if ds == "FS":
            if 2024 in fs_series(it, c):
                n += 1
        elif 2024 in series(ds, it, el, c):
            n += 1
    return n

counts24 = {c: count2024(c) for c in M49}
check("Data completeness: who has all 39 indicators in 2024",
      [str(counts24["EGY"]), str(max(counts24.values())), str(min(counts24.values())),
       str(sum(1 for v in counts24.values() if v == 39))],
      "Egypt's count, the highest and lowest counts, and how many countries have all 39")

# 97 production rebuilt from area and yield
worst = 0.0
cases = 0
for c in M49:
    a = series("QCL", "1717", "Area harvested", c)
    yy = series("QCL", "1717", "Yield", c)
    p = series("QCL", "1717", "Production", c)
    for year in p:
        if year in a and year in yy:
            cases += 1
            worst = max(worst, abs(a[year] * yy[year] / 1000 / p[year] - 1) * 100)
check("Internal check: does production equal area times yield",
      [pct(worst, 2), str(cases)],
      "largest deviation between rebuilt and published cereals production, and the number of cases")

# 98 the rice gap
rg = series("QCL", "27", "Production", "SAU")
miss = [y for y in range(min(rg), max(rg) + 1) if y not in rg]
run_ = best_ = 0
for y in range(min(rg), max(rg) + 1):
    run_ = run_ + 1 if y not in rg else 0
    best_ = max(best_, run_)
check("Saudi rice: 21 missing years", [str(len(miss)), str(best_), str(min(miss)), str(max(miss))],
      "missing years, longest unbroken gap, and the gap's first and last year")

# 99 index against level
idx = series("QI", "2054", "Gross Production Index Number (2014-2016 = 100)", "EGY")
check("The index against the level: two items measuring two things",
      [pct(cagr_y(idx[1961], idx[2024], 63) * 100, 2), pct(cagr_y(cp[1961], cp[2024], 63) * 100, 2)],
      "food production index CAGR and cereals CAGR, 1961 to 2024")

# 100 widest spread across the ten: rice production at 2024
rice = [series("QCL", "27", "Production", c).get(2024) for c in M49]
rice = [x for x in rice if x]
cv_rice = cvs(rice)[0]
check("Which indicator splits the ten countries the most",
      [pct(cv_rice, 1), str(len(rice))],
      "coefficient of variation of rice production across the countries that report it in 2024")

# 101 simulation: self-sufficiency by 2035
sup24 = sup[2024]
ss = wp[2024] / 1000 / sup24 * 100
need = (sup24 / (wp[2024] / 1000)) ** (1.0 / 11) - 1
check("Simulation: what wheat yield reaches self-sufficiency by 2035",
      [pct(ss, 1), pct(need * 100, 2), fmt(wyield[2024] * (1 + need) ** 11, 0)],
      "measured self-sufficiency, required rate, and the yield it implies")

# 104 simulation: emissions 30% cut
need_e = 0.7 ** (1.0 / 16) - 1
check("Simulation: farm emissions and a 30% cut by 2040",
      [pct(need_e * 100, 2), fmt(ghg[2024] * 0.7 / 1000, 2)],
      "required annual rate and the target level")

# 105 simulation: nitrogen back to 1990
nha = series("RFN", "3102", "Use per area of cropland", "EGY")
need_n = (nha[1990] / nha[2024]) ** (1.0 / 11) - 1
check("Simulation: nitrogen per hectare and a return to the 1990 level",
      [pct(need_n * 100, 2), fmt(nha[2024], 1)],
      "required annual rate and the 2024 starting level")

# ---------- render the page and read the cards ----------
def render():
    cmd = ["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu",
           "--virtual-time-budget=20000", "--dump-dom",
           "file://" + APP + "?lang=en#analyses"]
    out = subprocess.run(cmd, capture_output=True, text=True, timeout=180).stdout
    if "class=\"ana\"" not in out:
        sys.exit("could not render the app: no analysis cards in the DOM")
    return out

def cards(dom):
    """analysis number -> (title, text)"""
    res = {}
    for m in re.finditer(r'<section class="ana" id="a(\d+)".*?</section>', dom, re.S):
        block = m.group(0)
        t = re.search(r'<h4 class="ana-t">(.*?)</h4>', block, re.S)
        title = re.sub(r"<[^>]+>", "", t.group(1)) if t else ""
        text = re.sub(r"<[^>]+>", " ", block)
        text = re.sub(r"\s+", " ", text)
        res[int(m.group(1))] = (title, text)
    return res

def main():
    dom = render()
    C = cards(dom)
    print("cards rendered:", len(C))
    results, fails = [], 0
    for ch in CHECKS:
        hit = None
        for n, (title, text) in C.items():
            if ch["title"].lower() in title.lower():
                hit = (n, text)
                break
        if not hit:
            fails += 1
            results.append({"title": ch["title"], "ok": False, "reason": "analysis not found", "expect": ch["expect"]})
            print("MISSING", ch["title"])
            continue
        n, text = hit
        missing = [e for e in ch["expect"] if e not in text]
        ok = not missing
        if not ok:
            fails += 1
        results.append({"analysis": n, "title": ch["title"], "ok": ok, "expect": ch["expect"],
                        "missing": missing, "note": ch["note"]})
        print(("OK   " if ok else "FAIL ") + "a%-3d %-55s %s" % (n, ch["title"][:55], ", ".join(ch["expect"])))
        if missing:
            print("      not found on the page:", missing)
    total = len(CHECKS)
    summary = {"checked": total, "passed": total - fails, "failed": fails, "results": results}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(summary, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("\n%d figures checked, %d matched, %d failed" % (total, total - fails, fails))
    return 1 if fails else 0

if __name__ == "__main__":
    sys.exit(main())
