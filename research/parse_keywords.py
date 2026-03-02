#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Parse all 8 Google Keyword Planner CSV files (UTF-16, tab-separated),
cluster by search intent, and output a comprehensive keyword analysis.
"""

import os
import glob
import json
import re
from collections import defaultdict

SEARCH_DIR = r"F:\claude\futradar.com.ar\google search"
OUTPUT_FILE = r"F:\claude\futradar.com.ar\research\keyword_data.json"

def parse_volume(val):
    """Parse search volume string to integer."""
    if not val or val.strip() == '':
        return 0
    val = val.strip().replace(',', '').replace('.', '')
    try:
        return int(val)
    except ValueError:
        return 0

def parse_competition(val):
    """Normalize competition string."""
    val = val.strip().lower()
    mapping = {
        'bajo': 'Low',
        'low': 'Low',
        'medio': 'Medium',
        'medium': 'Medium',
        'alto': 'High',
        'high': 'High',
        '': 'N/A'
    }
    return mapping.get(val, val)

def parse_competition_index(val):
    """Parse competition indexed value."""
    if not val or val.strip() == '':
        return 0
    try:
        return int(val.strip())
    except ValueError:
        return 0

def parse_bid(val):
    """Parse bid value."""
    if not val or val.strip() == '':
        return 0.0
    try:
        return float(val.strip().replace(',', '.'))
    except ValueError:
        return 0.0

def classify_keyword(kw):
    """Classify a keyword into one of the intent clusters."""
    kw_lower = kw.lower()

    # Order matters - more specific patterns first

    # cuando juega
    if 'cuando juega' in kw_lower or 'cuándo juega' in kw_lower or 'cuando juga' in kw_lower:
        return 'cuando-juega'

    # en vivo / live
    if 'en vivo' in kw_lower or 'en directo' in kw_lower or 'live' in kw_lower or 'streaming' in kw_lower or 'ver ' in kw_lower and ('partido' in kw_lower or 'futbol' in kw_lower or 'fútbol' in kw_lower):
        return 'en-vivo'

    # hoy (today)
    if ' hoy' in kw_lower or kw_lower.startswith('hoy ') or kw_lower == 'hoy' or 'partidos de hoy' in kw_lower or 'futbol hoy' in kw_lower or 'fútbol hoy' in kw_lower:
        return 'hoy'

    # resultados
    if 'resultado' in kw_lower or 'score' in kw_lower or 'marcador' in kw_lower:
        return 'resultados'

    # copa argentina / copa
    if 'copa argentina' in kw_lower or 'copa de la liga' in kw_lower or 'copa sudamericana' in kw_lower or 'copa libertadores' in kw_lower or 'trofeo de campeones' in kw_lower:
        return 'copa-argentina'

    # seleccion
    if 'seleccion' in kw_lower or 'selección' in kw_lower or 'argentina vs' in kw_lower or 'vs argentina' in kw_lower or 'eliminatoria' in kw_lower or 'mundial' in kw_lower or 'afa' in kw_lower:
        return 'seleccion'

    # goleadores
    if 'goleador' in kw_lower or 'gol ' in kw_lower or ' goles' in kw_lower or 'artillero' in kw_lower:
        return 'goleadores'

    # descenso/promedios
    if 'descenso' in kw_lower or 'promedio' in kw_lower or 'promedios' in kw_lower or 'ascenso' in kw_lower:
        return 'descenso-promedios'

    # tabla/posiciones
    if 'tabla' in kw_lower or 'posicion' in kw_lower or 'clasificacion' in kw_lower or 'clasificación' in kw_lower or 'standing' in kw_lower:
        return 'tabla-posiciones'

    # fixture
    if 'fixture' in kw_lower or 'calendario' in kw_lower or 'programacion' in kw_lower or 'programación' in kw_lower or 'fecha ' in kw_lower or ' fecha' in kw_lower or 'cronograma' in kw_lower or 'proxima fecha' in kw_lower or 'próxima fecha' in kw_lower:
        return 'fixture'

    # historial
    if 'historial' in kw_lower or 'head to head' in kw_lower or 'h2h' in kw_lower or 'clasico' in kw_lower or 'clásico' in kw_lower or 'superclasico' in kw_lower or 'superclásico' in kw_lower:
        return 'historial'

    # estadisticas/rankings
    if 'estadistic' in kw_lower or 'estadístic' in kw_lower or 'stats' in kw_lower or 'ranking' in kw_lower or 'record' in kw_lower or 'récord' in kw_lower:
        return 'estadisticas-rankings'

    # partido (match pages)
    if 'partido' in kw_lower or ' vs ' in kw_lower or ' contra ' in kw_lower:
        return 'partido'

    # en-vivo second pass (broader)
    if 'ver ' in kw_lower or 'transmision' in kw_lower or 'transmisión' in kw_lower or 'canal' in kw_lower or 'tv ' in kw_lower or ' tv' in kw_lower or 'donde ver' in kw_lower or 'dónde ver' in kw_lower or 'donde dan' in kw_lower:
        return 'en-vivo'

    # equipo (team pages) - check for known team names
    teams = [
        'boca', 'river', 'racing', 'independiente', 'san lorenzo', 'huracan', 'huracán',
        'velez', 'vélez', 'argentinos juniors', 'lanus', 'lanús', 'banfield', 'defensa y justicia',
        'talleres', 'belgrano', 'estudiantes', 'gimnasia', 'newells', 'newell', 'rosario central',
        'central', 'colon', 'colón', 'union', 'unión', 'godoy cruz', 'atletico tucuman',
        'atlético tucumán', 'platense', 'barracas', 'tigre', 'sarmiento', 'instituto',
        'central cordoba', 'central córdoba', 'aldosivi', 'arsenal', 'patronato',
        'san martin', 'san martín', 'riestra', 'deportivo riestra'
    ]
    for team in teams:
        if team in kw_lower:
            return 'equipo'

    # hoy second pass
    if 'esta noche' in kw_lower or 'esta tarde' in kw_lower or 'ahora' in kw_lower:
        return 'hoy'

    return 'otros'

def parse_monthly_searches(fields, header_fields):
    """Extract monthly search data from the row."""
    monthly = {}
    for i, h in enumerate(header_fields):
        if h.startswith('Searches:') or h.startswith('Búsquedas:'):
            month_name = h.split(':')[1].strip() if ':' in h else h
            if i < len(fields):
                monthly[month_name] = parse_volume(fields[i])
    return monthly

def main():
    csv_files = glob.glob(os.path.join(SEARCH_DIR, "*.csv"))
    print(f"Found {len(csv_files)} CSV files")

    all_keywords = {}  # keyword -> data dict (deduplication)

    for fpath in csv_files:
        fname = os.path.basename(fpath)
        print(f"\nProcessing: {fname}")

        with open(fpath, 'rb') as f:
            raw = f.read()

        text = raw.decode('utf-16')
        lines = text.split('\n')

        # Find header line (contains 'Keyword')
        header_idx = None
        for i, line in enumerate(lines):
            if line.strip().startswith('Keyword\t') or line.strip().startswith('Keyword'):
                header_idx = i
                break

        if header_idx is None:
            print(f"  WARNING: No header found in {fname}")
            continue

        header_fields = lines[header_idx].strip().split('\t')
        print(f"  Header at line {header_idx}: {len(header_fields)} columns")
        print(f"  Columns: {header_fields[:8]}...")

        count = 0
        for line in lines[header_idx + 1:]:
            line = line.strip()
            if not line:
                continue
            fields = line.split('\t')
            if len(fields) < 3:
                continue

            keyword = fields[0].strip()
            if not keyword:
                continue

            volume = parse_volume(fields[2]) if len(fields) > 2 else 0
            competition = parse_competition(fields[5]) if len(fields) > 5 else 'N/A'
            comp_index = parse_competition_index(fields[6]) if len(fields) > 6 else 0
            bid_low = parse_bid(fields[7]) if len(fields) > 7 else 0.0
            bid_high = parse_bid(fields[8]) if len(fields) > 8 else 0.0

            # Keep the entry with higher volume if duplicate
            if keyword in all_keywords:
                if volume > all_keywords[keyword]['volume']:
                    all_keywords[keyword]['volume'] = volume
                    all_keywords[keyword]['competition'] = competition
                    all_keywords[keyword]['comp_index'] = comp_index
                    all_keywords[keyword]['bid_low'] = bid_low
                    all_keywords[keyword]['bid_high'] = bid_high
            else:
                all_keywords[keyword] = {
                    'keyword': keyword,
                    'volume': volume,
                    'competition': competition,
                    'comp_index': comp_index,
                    'bid_low': bid_low,
                    'bid_high': bid_high,
                    'cluster': classify_keyword(keyword),
                    'source_file': fname,
                }
            count += 1

        print(f"  Parsed {count} keyword rows")

    print(f"\n{'='*60}")
    print(f"Total unique keywords: {len(all_keywords)}")

    # Build cluster summaries
    clusters = defaultdict(lambda: {'keywords': [], 'total_volume': 0})
    for kw, data in all_keywords.items():
        cluster = data['cluster']
        clusters[cluster]['keywords'].append(data)
        clusters[cluster]['total_volume'] += data['volume']

    # Sort keywords in each cluster by volume
    for cluster in clusters:
        clusters[cluster]['keywords'].sort(key=lambda x: x['volume'], reverse=True)

    # Print summary
    print(f"\n{'='*60}")
    print("CLUSTER SUMMARY")
    print(f"{'='*60}")

    cluster_order = sorted(clusters.keys(), key=lambda c: clusters[c]['total_volume'], reverse=True)

    for cluster in cluster_order:
        data = clusters[cluster]
        print(f"\n--- {cluster} ---")
        print(f"  Keywords: {len(data['keywords'])}")
        print(f"  Total volume: {data['total_volume']:,}")
        print(f"  Top 10:")
        for kw_data in data['keywords'][:10]:
            print(f"    {kw_data['volume']:>8,}  [{kw_data['competition']:>6}] {kw_data['keyword']}")

    # Identify top opportunities: volume >= 5000, Low/Medium competition
    print(f"\n{'='*60}")
    print("TOP OPPORTUNITIES (volume >= 5000, Low/Medium competition)")
    print(f"{'='*60}")

    opportunities = []
    for kw, data in all_keywords.items():
        if data['volume'] >= 5000 and data['competition'] in ('Low', 'N/A'):
            opportunities.append(data)

    opportunities.sort(key=lambda x: x['volume'], reverse=True)

    for opp in opportunities[:50]:
        print(f"  {opp['volume']:>8,}  [{opp['competition']:>6}] [{opp['cluster']:>20}] {opp['keyword']}")

    # Also add medium competition opportunities
    medium_opps = []
    for kw, data in all_keywords.items():
        if data['volume'] >= 5000 and data['competition'] == 'Medium':
            medium_opps.append(data)
    medium_opps.sort(key=lambda x: x['volume'], reverse=True)

    print(f"\n  Medium competition opportunities (vol >= 5000):")
    for opp in medium_opps[:30]:
        print(f"  {opp['volume']:>8,}  [{opp['competition']:>6}] [{opp['cluster']:>20}] {opp['keyword']}")

    # Save full data as JSON for further processing
    output = {
        'total_keywords': len(all_keywords),
        'clusters': {},
        'opportunities_low': [{'keyword': o['keyword'], 'volume': o['volume'], 'competition': o['competition'], 'comp_index': o['comp_index'], 'cluster': o['cluster']} for o in opportunities],
        'opportunities_medium': [{'keyword': o['keyword'], 'volume': o['volume'], 'competition': o['competition'], 'comp_index': o['comp_index'], 'cluster': o['cluster']} for o in medium_opps],
        'all_keywords': list(all_keywords.values()),
    }

    for cluster in cluster_order:
        data = clusters[cluster]
        output['clusters'][cluster] = {
            'count': len(data['keywords']),
            'total_volume': data['total_volume'],
            'top_20': [{'keyword': k['keyword'], 'volume': k['volume'], 'competition': k['competition'], 'comp_index': k['comp_index']} for k in data['keywords'][:20]],
        }

    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        json.dump(output, f, ensure_ascii=False, indent=2)

    print(f"\nData saved to {OUTPUT_FILE}")

if __name__ == '__main__':
    main()
