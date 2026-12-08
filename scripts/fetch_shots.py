import argparse
import time

from nba_api.stats.endpoints import (
    ShotChartDetail,
    LeagueDashTeamStats,
)

from config import (
    SHOTS_DIR,
    SEASON_TYPE,
    REQUEST_TIMEOUT,
    REQUEST_DELAY,
    MAX_RETRIES,
    RETRY_DELAY,
    REQUIRED_COLUMNS,
    format_season,
)


def request_with_retry(operation):
    for attempt in range(1, MAX_RETRIES + 1):
        try:
            return operation()

        except Exception as error:
            print(
                f"Attempt {attempt}/{MAX_RETRIES} failed: {error}",
                flush=True,
            )

            if attempt == MAX_RETRIES:
                raise

            delay = RETRY_DELAY * (2 ** (attempt - 1))

            print(f"Retrying in {delay} seconds...")
            time.sleep(delay)


def get_season_teams(season):
    response = request_with_retry(
        lambda: LeagueDashTeamStats(
            season=season,
            season_type_all_star=SEASON_TYPE,
            timeout=REQUEST_TIMEOUT,
        )
    )

    teams = response.get_data_frames()[0]

    return teams[
        ["TEAM_ID", "TEAM_NAME"]
    ].to_dict("records")


def validate_shots(shots, team_id):
    if shots.empty:
        raise ValueError("Empty shot dataset")

    missing = set(REQUIRED_COLUMNS) - set(shots.columns)

    if missing:
        raise ValueError(f"Missing columns: {missing}")

    if shots[REQUIRED_COLUMNS].isnull().any().any():
        raise ValueError("Missing values in required columns")

    if not shots["TEAM_ID"].eq(team_id).all():
        raise ValueError("Unexpected team ID")

    if not shots["SHOT_MADE_FLAG"].isin([0, 1]).all():
        raise ValueError("Invalid shot result")

    if not shots["SHOT_ATTEMPTED_FLAG"].eq(1).all():
        raise ValueError("Invalid shot attempt")

    if not shots["SHOT_TYPE"].isin([
        "2PT Field Goal",
        "3PT Field Goal",
    ]).all():
        raise ValueError("Invalid shot type")

    duplicates = shots.duplicated(
        subset=["GAME_ID", "GAME_EVENT_ID"]
    ).sum()

    if duplicates:
        raise ValueError(
            f"Found {duplicates} duplicate shot events"
        )


def fetch_team_shots(team_id, season):
    response = ShotChartDetail(
        team_id=team_id,
        player_id=0,
        season_nullable=season,
        season_type_all_star=SEASON_TYPE,
        context_measure_simple="FGA",
        timeout=REQUEST_TIMEOUT,
    )

    shots = response.get_data_frames()[0]

    validate_shots(shots, team_id)

    return shots


def download_season(season):
    season_dir = SHOTS_DIR / season
    season_dir.mkdir(parents=True, exist_ok=True)

    print(f"\nDownloading season {season}")
    print("=" * 50)

    teams = get_season_teams(season)

    total_teams = len(teams)
    total_shots = 0
    failures = []

    print(f"Found {total_teams} teams")

    for index, team in enumerate(teams, start=1):
        team_id = team["TEAM_ID"]
        team_name = team["TEAM_NAME"]

        file_path = season_dir / f"{team_id}.parquet"

        print(
            f"\n[{index}/{total_teams}] {team_name}",
            flush=True,
        )

        try:
            if file_path.exists():
                import pandas as pd

                cached = pd.read_parquet(file_path)
                validate_shots(cached, team_id)

                total_shots += len(cached)

                print(f"Cached: {len(cached):,} shots")
                continue

            shots = request_with_retry(
                lambda: fetch_team_shots(team_id, season)
            )

            # Write to a temporary file first.
            temp_path = file_path.with_suffix(".tmp")

            shots.to_parquet(
                temp_path,
                index=False,
                compression="snappy",
            )

            temp_path.replace(file_path)

            total_shots += len(shots)

            print(f"Saved {len(shots):,} shots")

        except Exception as error:
            print(f"Failed: {error}")
            failures.append(team_name)

        time.sleep(REQUEST_DELAY)

    print("\n" + "=" * 50)
    print(f"Season: {season}")
    print(f"Total shots: {total_shots:,}")
    print(f"Successful teams: {total_teams - len(failures)}")
    print(f"Failed teams: {len(failures)}")

    if failures:
        print("\nFailed downloads:")

        for team in failures:
            print(f"- {team}")

    return not failures


def main():
    parser = argparse.ArgumentParser(
        description="Download historical NBA shot data"
    )

    parser.add_argument(
        "--start",
        type=int,
        default=2023,
        help="Starting season year",
    )

    parser.add_argument(
        "--end",
        type=int,
        default=None,
        help="Ending season year (inclusive)",
    )

    args = parser.parse_args()

    end_year = args.end if args.end is not None else args.start

    if end_year < args.start:
        parser.error("End year must not precede start year")

    failed_seasons = []

    for year in range(args.start, end_year + 1):
        season = format_season(year)

        if not download_season(season):
            failed_seasons.append(season)

    if failed_seasons:
        print(f"Incomplete seasons: {failed_seasons}")
        raise SystemExit(1)


if __name__ == "__main__":
    main()