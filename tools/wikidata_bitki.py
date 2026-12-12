"""Bitki monografilerinin Latince adlarını Wikidata takson adıyla (P225) eşleştirir.
Kullanım: python3 tools/wikidata_bitki.py   → tools/wikidata_bitki.json"""
import json, re, subprocess, sys, time
sys.path.insert(0, "tools")
from wikidata_cek import sorgu, qid

js = subprocess.run(["node", "-e", 'global.window={};require("./js/bitkiler.js");console.log(JSON.stringify(window.BITKILER.map(b=>[b.ad,b.latin])))'],
                    capture_output=True, text=True, check=True).stdout
bitkiler = json.loads(js)
adlar = {}
for ad, latin in bitkiler:
    # "Cinnamomum verum / cassia" → "Cinnamomum verum"; "Thymus vulgaris / Origanum" → ilk iki kelime
    ilk = re.split(r"\s*/\s*", latin)[0]
    m = re.match(r"^([A-Z][a-z]+(?: [a-z×-]+)?)", ilk.replace("× ", "×"))
    if m and " " in m.group(1):
        adlar[m.group(1)] = ad
values = " ".join(json.dumps(x) for x in adlar)
rows = sorgu(f"""SELECT ?latin ?item ?ad ?acik ?makale ?en (GROUP_CONCAT(DISTINCT ?t; separator="|") AS ?tedavi) WHERE {{
  VALUES ?latin {{ {values} }}
  ?item wdt:P225 ?latin .
  OPTIONAL {{ ?item rdfs:label ?ad . FILTER(LANG(?ad)="tr") }}
  OPTIONAL {{ ?item schema:description ?acik . FILTER(LANG(?acik)="tr") }}
  OPTIONAL {{ ?item rdfs:label ?en . FILTER(LANG(?en)="en") }}
  OPTIONAL {{ ?makale schema:about ?item ; schema:isPartOf <https://tr.wikipedia.org/> }}
  OPTIONAL {{ ?item wdt:P2175 ?tv . ?tv rdfs:label ?t . FILTER(LANG(?t)="tr") }}
}} GROUP BY ?latin ?item ?ad ?acik ?makale ?en""")
out = {}
for b in rows:
    bitki = adlar[b["latin"]["value"]]
    if bitki in out and out[bitki].get("url"):
        continue
    out[bitki] = {"q": qid(b), "latin": b["latin"]["value"], "ad": b.get("ad", {}).get("value", ""),
                  "acik": b.get("acik", {}).get("value", ""), "url": b.get("makale", {}).get("value", ""),
                  "en": b.get("en", {}).get("value", ""),
                  "tedavi": [x for x in b["tedavi"]["value"].split("|") if x]}
json.dump(out, open("tools/wikidata_bitki.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(adlar), "latin adı,", len(out), "eşleşti,", sum(1 for v in out.values() if v["url"]), "tr makalesi", file=sys.stderr)
