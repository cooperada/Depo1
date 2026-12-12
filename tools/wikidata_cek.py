"""Wikidata'dan Türkçe Vikipedi makalesi olan hastalıkları SPARQL ile toplar.

Kullanım:  python3 tools/wikidata_cek.py [tools/wikidata_ham.json]
Çıktı derleme girdisidir; uygulama çalışırken internet gerekmez.
Sunucuyu yormamak için sorgular arasında bekleme yapılır."""
import json, sys, time, urllib.parse, urllib.request

UA = "SemptomRehberi-offline-builder/2.0"
URL = "https://query.wikidata.org/sparql"
TR = "<https://tr.wikipedia.org/>"

# Hastalık kimlikleri: ICD-10, ICD-10-CM, ICD-11, Disease Ontology, DiseasesDB, MeSH-hastalık (C ağacı yerine DO yeterli)
KIMLIKLER = ["P494", "P4229", "P7807", "P699", "P557"]
# İlişkiler -> alan adı
OZELLIK = {"P1995": "uzmanlik", "P780": "belirti", "P828": "neden", "P5642": "risk",
           "P2176": "ilac", "P924": "tedavi", "P923": "tani", "P279": "ust"}


def sorgu(q, deneme=4):
    data = urllib.parse.urlencode({"query": q}).encode()
    for i in range(deneme):
        try:
            req = urllib.request.Request(URL, data=data, headers={"User-Agent": UA, "Accept": "application/sparql-results+json"})
            with urllib.request.urlopen(req, timeout=120) as r:
                return json.load(r)["results"]["bindings"]
        except Exception as e:  # zaman aşımı / geçici hata: bekleyip yeniden dene
            print("  tekrar:", e, file=sys.stderr)
            time.sleep(10 * (i + 1))
    raise RuntimeError("sorgu başarısız")


def qid(b, k="item"):
    return b[k]["value"].rsplit("/", 1)[1]


def main(cikti):
    ogeler = {}
    for p in KIMLIKLER:
        rows = sorgu(f"""SELECT DISTINCT ?item ?makale WHERE {{
          ?item wdt:{p} [] . ?makale schema:about ?item ; schema:isPartOf {TR} . }}""")
        for b in rows:
            ogeler[qid(b)] = b["makale"]["value"]
        print(p, len(rows), "→ toplam", len(ogeler), file=sys.stderr)
        time.sleep(2)

    kayit = {q: {"q": q, "url": u} for q, u in ogeler.items()}
    liste = sorted(kayit)
    for i in range(0, len(liste), 250):
        values = " ".join("wd:" + q for q in liste[i:i + 250])
        rows = sorgu(f"""SELECT ?item ?ad ?acik ?en
          (GROUP_CONCAT(DISTINCT ?icd; separator="|") AS ?icd10)
          (GROUP_CONCAT(DISTINCT ?i11; separator="|") AS ?icd11)
          (SAMPLE(?m) AS ?mesh) WHERE {{
          VALUES ?item {{ {values} }}
          OPTIONAL {{ ?item rdfs:label ?ad . FILTER(LANG(?ad) = "tr") }}
          OPTIONAL {{ ?item schema:description ?acik . FILTER(LANG(?acik) = "tr") }}
          OPTIONAL {{ ?item rdfs:label ?en . FILTER(LANG(?en) = "en") }}
          OPTIONAL {{ ?item wdt:P494|wdt:P4229 ?icd }}
          OPTIONAL {{ ?item wdt:P7807 ?i11 }}
          OPTIONAL {{ ?item wdt:P486 ?m }}
        }} GROUP BY ?item ?ad ?acik ?en""")
        for b in rows:
            k = kayit[qid(b)]
            k["ad"] = b.get("ad", {}).get("value") or k.get("ad", "")
            k["acik"] = b.get("acik", {}).get("value", "")
            k["en"] = b.get("en", {}).get("value", "")
            k["icd10"] = sorted(set(x for x in b["icd10"]["value"].split("|") if x))
            k["icd11"] = sorted(set(x for x in b["icd11"]["value"].split("|") if x))
            k["mesh"] = b.get("mesh", {}).get("value", "")
        time.sleep(1.5)
        # İlişkiler (Türkçe etiketli değerler)
        for pid, alan in OZELLIK.items():
            rows = sorgu(f"""SELECT ?item (GROUP_CONCAT(DISTINCT ?l; separator="|") AS ?d) WHERE {{
              VALUES ?item {{ {values} }} ?item wdt:{pid} ?v . ?v rdfs:label ?l . FILTER(LANG(?l) = "tr")
            }} GROUP BY ?item""")
            for b in rows:
                kayit[qid(b)][alan] = sorted(set(b["d"]["value"].split("|")))
            time.sleep(1.5)
        print("ayrıntı", min(i + 250, len(liste)), "/", len(liste), file=sys.stderr)

    # Makale adı Türkçe etiket yoksa URL'den alınır
    for k in kayit.values():
        if not k.get("ad"):
            k["ad"] = urllib.parse.unquote(k["url"].rsplit("/", 1)[1]).replace("_", " ")
    out = [k for k in kayit.values() if not k["ad"].startswith(("Şablon:", "Kategori:"))]
    json.dump(sorted(out, key=lambda k: k["ad"].lower()), open(cikti, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    print("yazıldı:", len(out), file=sys.stderr)


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "tools/wikidata_ham.json")
