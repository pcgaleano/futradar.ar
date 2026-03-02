import json

path = r'F:\claude\futradar.com.ar\research\api_standings_128_2026.json'
with open(path, 'r', encoding='utf-8') as f:
    data = json.load(f)

print(f"Results: {data['results']}")
for i, group in enumerate(data['response'][0]['league']['standings']):
    print(f"\n=== Grupo {i+1} ({len(group)} equipos) ===")
    for team in group:
        t = team['team']
        print(f"  {team['rank']:2d}. {t['name']:25s} | PJ={team['all']['played']:2d} G={team['all']['win']:2d} E={team['all']['draw']:2d} P={team['all']['lose']:2d} | Pts={team['points']:2d} | GF={team['all']['goals']['for']:2d} GC={team['all']['goals']['against']:2d}")
