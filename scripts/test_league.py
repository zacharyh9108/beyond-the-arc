import time
import pandas as pd

from nba_api.stats.static import teams
from nba_api.stats.endpoints import ShotChartDetail

SEASON = "2023-24"

nba_teams = teams.get_teams()

# Test only the first three teams for now
test_teams = nba_teams[:3]

datasets = []

for team in test_teams:
    print(f"Fetching {team['full_name']}...", flush=True)

    try:
        response = ShotChartDetail(
            team_id=team["id"],
            player_id=0,
            season_nullable=SEASON,
            season_type_all_star="Regular Season",
            context_measure_simple="FGA",
            timeout=60
        )

        shots = response.get_data_frames()[0]

        datasets.append(shots)

        print(f"Retrieved {len(shots):,} shots")

    except Exception as error:
        print(f"Request failed: {error}")

    time.sleep(3)

if datasets:
    combined = pd.concat(datasets, ignore_index=True)

    print("\nCombined dataset:")
    print(combined.shape)

    print("\nShots per team:")
    print(combined.groupby("TEAM_NAME").size())

    print("\nDuplicate shot events:")
    print(
        combined.duplicated(
            subset=["GAME_ID", "GAME_EVENT_ID"]
        ).sum()
    )

else:
    print("No data was retrieved.")