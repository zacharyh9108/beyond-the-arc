from nba_api.stats.endpoints import ShotChartDetail

response = ShotChartDetail(
    team_id=1610612752,
    player_id=0,
    season_nullable="2023-24",
    season_type_all_star="Regular Season",
    context_measure_simple="FGA",
    timeout=60
)

shots = response.get_data_frames()[0]

print("\nDataset dimensions:")
print(shots.shape)

print("\nAvailable columns:")
print(shots.columns.tolist())

print("\nSample shot data:")
print(shots.head())

print("\nMissing values:")
print(shots.isnull().sum())

print("\nShot distribution:")
print(shots["SHOT_TYPE"].value_counts())