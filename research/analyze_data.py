#!/usr/bin/env python
# -*- coding: utf-8 -*-
import json

with open(r"F:\claude\futradar.com.ar\research\keyword_data.json", "r", encoding="utf-8") as f:
    data = json.load(f)

# Competition distribution
comp_dist = {}
for kw in data["all_keywords"]:
    c = kw["competition"]
    if c not in comp_dist:
        comp_dist[c] = {"count": 0, "volume": 0}
    comp_dist[c]["count"] += 1
    comp_dist[c]["volume"] += kw["volume"]

print("COMPETITION DISTRIBUTION:")
for c, v in sorted(comp_dist.items(), key=lambda x: x[1]["volume"], reverse=True):
    print("  {:>12}: {:>6} kws, vol={:>12,}".format(c, v["count"], v["volume"]))

# Volume distribution
brackets = [(0,0), (1,49), (50,499), (500,4999), (5000,49999), (50000,499999), (500000, 4999999), (5000000, 999999999)]
print()
print("VOLUME DISTRIBUTION:")
for lo, hi in brackets:
    count = sum(1 for kw in data["all_keywords"] if lo <= kw["volume"] <= hi)
    vol = sum(kw["volume"] for kw in data["all_keywords"] if lo <= kw["volume"] <= hi)
    print("  {:>10}-{:>10}: {:>6} kws, vol={:>12,}".format(lo, hi, count, vol))

# Total volume
total_vol = sum(kw["volume"] for kw in data["all_keywords"])
print("\nTOTAL VOLUME: {:,}".format(total_vol))

# Low competition + high volume opportunities by cluster
print()
print("LOW COMP HIGH VOL BY CLUSTER:")
for cluster_name, cdata in sorted(data["clusters"].items(), key=lambda x: x[1]["total_volume"], reverse=True):
    low_vol = sum(kw["volume"] for kw in data["all_keywords"] if kw["cluster"] == cluster_name and kw["competition"] == "Low")
    low_count = sum(1 for kw in data["all_keywords"] if kw["cluster"] == cluster_name and kw["competition"] == "Low")
    print("  {:>25}: {:>5} low kws, vol={:>12,} / {:>12,}".format(cluster_name, low_count, low_vol, cdata["total_volume"]))

# Per-cluster detailed stats
print()
print("=" * 80)
print("DETAILED CLUSTER ANALYSIS")
print("=" * 80)
for cluster_name in sorted(data["clusters"].keys(), key=lambda x: data["clusters"][x]["total_volume"], reverse=True):
    cdata = data["clusters"][cluster_name]
    cluster_kws = [kw for kw in data["all_keywords"] if kw["cluster"] == cluster_name]

    # Competition breakdown
    comp_breakdown = {}
    for kw in cluster_kws:
        c = kw["competition"]
        if c not in comp_breakdown:
            comp_breakdown[c] = {"count": 0, "volume": 0}
        comp_breakdown[c]["count"] += 1
        comp_breakdown[c]["volume"] += kw["volume"]

    print("\n--- {} ---".format(cluster_name.upper()))
    print("  Total keywords: {}".format(cdata["count"]))
    print("  Total volume: {:,}".format(cdata["total_volume"]))
    print("  Competition breakdown:")
    for c in ["Low", "Medium", "High", "N/A"]:
        if c in comp_breakdown:
            print("    {}: {} kws ({:,} vol)".format(c, comp_breakdown[c]["count"], comp_breakdown[c]["volume"]))

    # Volume buckets
    v5k = sum(1 for kw in cluster_kws if kw["volume"] >= 5000)
    v50k = sum(1 for kw in cluster_kws if kw["volume"] >= 50000)
    v500k = sum(1 for kw in cluster_kws if kw["volume"] >= 500000)
    print("  Keywords >= 5K vol: {}, >= 50K: {}, >= 500K: {}".format(v5k, v50k, v500k))

    print("  Top 15:")
    for kw in cdata["top_20"][:15]:
        print("    {:>10,}  [{:>6}]  ci={:>3}  {}".format(kw["volume"], kw["competition"], kw["comp_index"], kw["keyword"]))

# Find all keywords >= 5000 volume
print()
print("=" * 80)
print("ALL KEYWORDS WITH VOLUME >= 5000 (by cluster)")
print("=" * 80)
high_vol = [kw for kw in data["all_keywords"] if kw["volume"] >= 5000]
high_vol.sort(key=lambda x: x["volume"], reverse=True)

by_cluster = {}
for kw in high_vol:
    c = kw["cluster"]
    if c not in by_cluster:
        by_cluster[c] = []
    by_cluster[c].append(kw)

for c in sorted(by_cluster.keys(), key=lambda x: sum(kw["volume"] for kw in by_cluster[x]), reverse=True):
    kws = by_cluster[c]
    print("\n  {} ({} keywords, {:,} vol):".format(c, len(kws), sum(kw["volume"] for kw in kws)))
    for kw in kws[:30]:
        print("    {:>10,}  [{:>6}]  {}".format(kw["volume"], kw["competition"], kw["keyword"]))

# Team-specific analysis
print()
print("=" * 80)
print("TEAM-SPECIFIC KEYWORD COUNTS")
print("=" * 80)
teams = ["boca", "river", "racing", "independiente", "san lorenzo", "huracan",
         "velez", "talleres", "belgrano", "estudiantes", "gimnasia",
         "newells", "rosario central", "colon", "union", "godoy cruz",
         "tucuman", "platense", "barracas", "tigre", "sarmiento",
         "instituto", "central cordoba", "lanus", "defensa", "banfield",
         "argentinos"]
for team in sorted(teams):
    count = sum(1 for kw in data["all_keywords"] if team in kw["keyword"].lower())
    vol = sum(kw["volume"] for kw in data["all_keywords"] if team in kw["keyword"].lower())
    if count > 0:
        print("  {:>20}: {:>5} kws, vol={:>10,}".format(team, count, vol))
