from pathlib import Path

# Project directories
ROOT_DIR = Path(__file__).resolve().parent.parent
RAW_DATA_DIR = ROOT_DIR / "data" / "raw"
SHOTS_DIR = RAW_DATA_DIR / "shots"
PROCESSED_DATA_DIR = ROOT_DIR / "data" / "processed"
PUBLIC_DATA_DIR = ROOT_DIR / "public" / "data"

# Historical coverage
START_YEAR = 1996
END_YEAR = 2025

# API configuration
SEASON_TYPE = "Regular Season"
REQUEST_TIMEOUT = 60
REQUEST_DELAY = 3
MAX_RETRIES = 3
RETRY_DELAY = 10

# Required shot attributes
REQUIRED_COLUMNS = [
    "GAME_ID",
    "GAME_EVENT_ID",
    "PLAYER_ID",
    "PLAYER_NAME",
    "TEAM_ID",
    "TEAM_NAME",
    "SHOT_TYPE",
    "SHOT_ZONE_BASIC",
    "SHOT_DISTANCE",
    "LOC_X",
    "LOC_Y",
    "SHOT_ATTEMPTED_FLAG",
    "SHOT_MADE_FLAG",
    "GAME_DATE",
    "ACTION_TYPE",
]


def format_season(year):
    return f"{year}-{str(year + 1)[-2:]}"