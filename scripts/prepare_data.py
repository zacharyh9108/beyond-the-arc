"""Validate existing NBA shot snapshots and export compact, weighted aggregates."""
import json
from pathlib import Path
import pandas as pd
from fetch_shots import validate_shots
root = Path(__file__).resolve().parents[1]
files = sorted((root / 'data/raw/shots/2023-24').glob('*.parquet'))
assert len(files) == 30
frames = []
for f in files:
    frame = pd.read_parquet(f)
    validate_shots(frame, int(f.stem))
    frames.append(frame)
d = pd.concat(frames, ignore_index=True)
assert not d.duplicated(['GAME_ID', 'GAME_EVENT_ID']).any()
assert d.GAME_ID.nunique() == 1230
assert d.groupby('TEAM_ID').GAME_ID.nunique().eq(82).all()
assert d.SHOT_DISTANCE.ge(0).all()
bins = [(0, 5), (5, 10), (10, 15), (15, 20), (20, 24), (24, 26), (26, 30), (30, None)]
def count(g, name):
    return {'label': name, 'attempts': len(g), 'makes': int(g.SHOT_MADE_FLAG.sum()), 'points': int((g.SHOT_MADE_FLAG * g.SHOT_TYPE.str.startswith('3').map({True: 3, False: 2})).sum())}
def aggregate(g, name, ident):
    return {'id': str(ident), 'name': name, 'total': count(g, 'All shots'),
        'types': [count(g[g.SHOT_TYPE.str.startswith(str(n))], f'{n}-point') for n in [2, 3]],
        'zones': [count(z, name) for name, z in g.groupby('SHOT_ZONE_BASIC')],
        'bins': [count(g[(g.SHOT_DISTANCE >= lo) & (g.SHOT_DISTANCE < hi if hi else True)], f'{lo}–<{hi} ft' if hi else '30+ ft') for lo, hi in bins]}
result = {'season': '2023–24', 'games': 1230, 'teams': 30, 'validated': '2026-12-07',
    'source': 'https://www.nba.com/stats/players/shooting',
    'retrieved': 'Original retrieval timestamp not recorded; existing local snapshots preserved.',
    'league': aggregate(d, 'NBA league-wide', 'league'),
    'players': [aggregate(g, str(g.PLAYER_NAME.iloc[-1]), ident) for ident, g in d.groupby('PLAYER_ID')]}
result['players'].sort(key=lambda p: p['name'])
(root / 'src/data/shots.json').write_text(json.dumps(result, separators=(',', ':')))
(root / 'public/data/shots-summary.json').write_text(json.dumps(result, separators=(',', ':')))
print(f'Validated {len(d):,} attempts, 1,230 games, 30 teams, {len(result["players"])} players.')
