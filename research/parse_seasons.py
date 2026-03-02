import json

for fname, label in [('api_liga128.json', 'Liga Profesional (128)'), ('api_liga1032.json', 'Copa de la Liga (1032)')]:
    path = rf'F:\claude\futradar.com.ar\research\{fname}'
    with open(path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    print(f"\n=== {label} ===")
    for s in data['response'][0]['seasons']:
        if s['year'] >= 2020:
            print(f"  year={s['year']} start={s['start']} end={s['end']} current={s['current']}")
