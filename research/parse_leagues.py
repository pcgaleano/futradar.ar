import json

with open(r'F:\claude\futradar.com.ar\research\api_leagues_ar.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

for l in data['response']:
    league = l['league']
    seasons = l['seasons']
    latest = seasons[-1] if seasons else {}
    cov = latest.get('coverage', {})
    fix = cov.get('fixtures', {})
    print(f"ID:{league['id']:4d} | {league['name']:40s} | type:{league['type']:6s} | seasons:{len(seasons):2d} | latest:{latest.get('year','?')} cur={latest.get('current','?')} | standings={cov.get('standings','?')} | events={fix.get('events','?')} lineups={fix.get('lineups','?')} stats_fix={fix.get('statistics_fixtures','?')} stats_play={fix.get('statistics_players','?')} | scorers={cov.get('top_scorers','?')}")
