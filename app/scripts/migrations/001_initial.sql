-- ============================================================
-- futradar.com.ar — DDL SQL v1.0
-- MySQL 8.x | utf8mb4_unicode_ci
-- ============================================================

CREATE DATABASE IF NOT EXISTS futradar
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE futradar;

SET FOREIGN_KEY_CHECKS = 0;

-- ============================================================
-- 1. LEAGUES
-- ============================================================
CREATE TABLE IF NOT EXISTS leagues (
  id          INT           NOT NULL,
  name        VARCHAR(100)  NOT NULL,
  name_es     VARCHAR(100)  NOT NULL,
  slug        VARCHAR(50)   NOT NULL,
  type        ENUM('League','Cup') NOT NULL DEFAULT 'League',
  logo_url    VARCHAR(255)  NULL,
  country     VARCHAR(50)   NOT NULL DEFAULT 'Argentina',
  is_active   BOOLEAN       NOT NULL DEFAULT TRUE,
  PRIMARY KEY (id),
  UNIQUE KEY uq_leagues_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 2. SEASONS
-- ============================================================
CREATE TABLE IF NOT EXISTS seasons (
  league_id   INT           NOT NULL,
  year        SMALLINT      NOT NULL,
  start_date  DATE          NULL,
  end_date    DATE          NULL,
  current     BOOLEAN       NOT NULL DEFAULT FALSE,
  PRIMARY KEY (league_id, year),
  CONSTRAINT fk_seasons_league FOREIGN KEY (league_id) REFERENCES leagues (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 3. TEAMS
-- ============================================================
CREATE TABLE IF NOT EXISTS teams (
  id          INT           NOT NULL,
  name        VARCHAR(100)  NOT NULL,
  name_es     VARCHAR(100)  NOT NULL,
  slug        VARCHAR(80)   NOT NULL,
  short_name  VARCHAR(30)   NULL,
  logo_url    VARCHAR(255)  NULL,
  founded     SMALLINT      NULL,
  venue_name  VARCHAR(100)  NULL,
  venue_city  VARCHAR(50)   NULL,
  has_page    BOOLEAN       NOT NULL DEFAULT FALSE,
  PRIMARY KEY (id),
  UNIQUE KEY uq_teams_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 4. TEAM_SEASONS
-- ============================================================
CREATE TABLE IF NOT EXISTS team_seasons (
  team_id     INT           NOT NULL,
  league_id   INT           NOT NULL,
  season      SMALLINT      NOT NULL,
  PRIMARY KEY (team_id, league_id, season),
  CONSTRAINT fk_team_seasons_team   FOREIGN KEY (team_id)   REFERENCES teams   (id),
  CONSTRAINT fk_team_seasons_league FOREIGN KEY (league_id) REFERENCES leagues  (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_team_seasons_league ON team_seasons (league_id, season);

-- ============================================================
-- 5. PLAYERS
-- ============================================================
CREATE TABLE IF NOT EXISTS players (
  id          INT           NOT NULL,
  name        VARCHAR(100)  NOT NULL,
  first_name  VARCHAR(50)   NULL,
  last_name   VARCHAR(50)   NULL,
  photo_url   VARCHAR(255)  NULL,
  birth_date  DATE          NULL,
  nationality VARCHAR(50)   NULL,
  position    VARCHAR(20)   NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 6. FIXTURES
-- ============================================================
CREATE TABLE IF NOT EXISTS fixtures (
  id              INT              NOT NULL,
  league_id       INT              NOT NULL,
  season          SMALLINT         NOT NULL,
  round           VARCHAR(50)      NOT NULL,
  date            DATE             NULL,
  timestamp_utc   BIGINT           NULL,
  kick_off        TIME             NULL,
  venue_name      VARCHAR(100)     NULL,
  venue_city      VARCHAR(50)      NULL,
  referee         VARCHAR(80)      NULL,
  status          VARCHAR(5)       NOT NULL DEFAULT 'NS',
  status_long     VARCHAR(40)      NOT NULL DEFAULT 'Not Started',
  elapsed         TINYINT UNSIGNED NULL,
  home_team_id    INT              NOT NULL,
  away_team_id    INT              NOT NULL,
  goals_home      TINYINT          NULL,
  goals_away      TINYINT          NULL,
  score_ht_home   TINYINT          NULL,
  score_ht_away   TINYINT          NULL,
  score_ft_home   TINYINT          NULL,
  score_ft_away   TINYINT          NULL,
  score_et_home   TINYINT          NULL,
  score_et_away   TINYINT          NULL,
  score_pen_home  TINYINT          NULL,
  score_pen_away  TINYINT          NULL,
  updated_at      DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP
                                   ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT fk_fixtures_league    FOREIGN KEY (league_id)    REFERENCES leagues (id),
  CONSTRAINT fk_fixtures_home_team FOREIGN KEY (home_team_id) REFERENCES teams   (id),
  CONSTRAINT fk_fixtures_away_team FOREIGN KEY (away_team_id) REFERENCES teams   (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_fixtures_date_status         ON fixtures (date, status);
CREATE INDEX idx_fixtures_league_season_date  ON fixtures (league_id, season, date);
CREATE INDEX idx_fixtures_league_season_round ON fixtures (league_id, season, round);
CREATE INDEX idx_fixtures_home_team_season    ON fixtures (home_team_id, season);
CREATE INDEX idx_fixtures_away_team_season    ON fixtures (away_team_id, season);
CREATE INDEX idx_fixtures_timestamp_utc       ON fixtures (timestamp_utc);
CREATE INDEX idx_fixtures_status              ON fixtures (status);

-- ============================================================
-- 7. FIXTURE_EVENTS
-- ============================================================
CREATE TABLE IF NOT EXISTS fixture_events (
  id                INT              NOT NULL AUTO_INCREMENT,
  fixture_id        INT              NOT NULL,
  team_id           INT              NOT NULL,
  player_id         INT              NULL,
  assist_player_id  INT              NULL,
  type              VARCHAR(20)      NOT NULL,
  detail            VARCHAR(40)      NOT NULL,
  minute            TINYINT UNSIGNED NOT NULL,
  extra_minute      TINYINT UNSIGNED NULL,
  comments          VARCHAR(100)     NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_events_fixture FOREIGN KEY (fixture_id) REFERENCES fixtures (id) ON DELETE CASCADE,
  CONSTRAINT fk_events_team    FOREIGN KEY (team_id)    REFERENCES teams    (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_events_fixture ON fixture_events (fixture_id);
CREATE INDEX idx_events_player  ON fixture_events (player_id);

-- ============================================================
-- 8. FIXTURE_LINEUPS
-- ============================================================
CREATE TABLE IF NOT EXISTS fixture_lineups (
  id          INT          NOT NULL AUTO_INCREMENT,
  fixture_id  INT          NOT NULL,
  team_id     INT          NOT NULL,
  formation   VARCHAR(10)  NULL,
  coach_id    INT          NULL,
  coach_name  VARCHAR(80)  NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_lineups_fixture_team (fixture_id, team_id),
  CONSTRAINT fk_lineups_fixture FOREIGN KEY (fixture_id) REFERENCES fixtures (id) ON DELETE CASCADE,
  CONSTRAINT fk_lineups_team    FOREIGN KEY (team_id)    REFERENCES teams    (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_lineups_fixture ON fixture_lineups (fixture_id);

-- ============================================================
-- 9. FIXTURE_LINEUP_PLAYERS
-- ============================================================
CREATE TABLE IF NOT EXISTS fixture_lineup_players (
  id            INT              NOT NULL AUTO_INCREMENT,
  lineup_id     INT              NOT NULL,
  player_id     INT              NULL,
  player_name   VARCHAR(80)      NOT NULL,
  number        TINYINT UNSIGNED NULL,
  position      VARCHAR(5)       NULL,
  grid          VARCHAR(5)       NULL,
  is_substitute BOOLEAN          NOT NULL DEFAULT FALSE,
  PRIMARY KEY (id),
  CONSTRAINT fk_lineup_players_lineup FOREIGN KEY (lineup_id) REFERENCES fixture_lineups (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_lineup_players_lineup ON fixture_lineup_players (lineup_id);

-- ============================================================
-- 10. FIXTURE_STATISTICS
-- ============================================================
CREATE TABLE IF NOT EXISTS fixture_statistics (
  id          INT          NOT NULL AUTO_INCREMENT,
  fixture_id  INT          NOT NULL,
  team_id     INT          NOT NULL,
  stat_type   VARCHAR(40)  NOT NULL,
  stat_value  VARCHAR(10)  NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_stats_fixture_team_type (fixture_id, team_id, stat_type),
  CONSTRAINT fk_stats_fixture FOREIGN KEY (fixture_id) REFERENCES fixtures (id) ON DELETE CASCADE,
  CONSTRAINT fk_stats_team    FOREIGN KEY (team_id)    REFERENCES teams    (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_stats_fixture ON fixture_statistics (fixture_id);

-- ============================================================
-- 11. STANDINGS
-- ============================================================
CREATE TABLE IF NOT EXISTS standings (
  id            INT              NOT NULL AUTO_INCREMENT,
  league_id     INT              NOT NULL,
  season        SMALLINT         NOT NULL,
  group_name    VARCHAR(80)      NOT NULL DEFAULT 'General',
  `rank`        TINYINT UNSIGNED NOT NULL,
  team_id       INT              NOT NULL,
  points        SMALLINT         NOT NULL DEFAULT 0,
  played        SMALLINT         NOT NULL DEFAULT 0,
  won           SMALLINT         NOT NULL DEFAULT 0,
  drawn         SMALLINT         NOT NULL DEFAULT 0,
  lost          SMALLINT         NOT NULL DEFAULT 0,
  goals_for     SMALLINT         NOT NULL DEFAULT 0,
  goals_against SMALLINT         NOT NULL DEFAULT 0,
  goal_diff     SMALLINT         NOT NULL DEFAULT 0,
  form          VARCHAR(10)      NULL,
  description   VARCHAR(100)     NULL,
  updated_at    DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP
                                 ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_standings (league_id, season, group_name, team_id),
  CONSTRAINT fk_standings_league FOREIGN KEY (league_id) REFERENCES leagues (id),
  CONSTRAINT fk_standings_team   FOREIGN KEY (team_id)   REFERENCES teams   (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_standings_league_season ON standings (league_id, season, group_name);
CREATE INDEX idx_standings_team_season   ON standings (team_id, season);

-- ============================================================
-- 12. STANDINGS_SNAPSHOTS
-- ============================================================
CREATE TABLE IF NOT EXISTS standings_snapshots (
  id            INT          NOT NULL AUTO_INCREMENT,
  league_id     INT          NOT NULL,
  season        SMALLINT     NOT NULL,
  round         VARCHAR(50)  NOT NULL,
  snapshot_date DATE         NOT NULL,
  data_json     JSON         NOT NULL,
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_snapshots (league_id, season, round),
  CONSTRAINT fk_snapshots_league FOREIGN KEY (league_id) REFERENCES leagues (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_snapshots_league_season ON standings_snapshots (league_id, season);

-- ============================================================
-- 13. TOP_SCORERS
-- ============================================================
CREATE TABLE IF NOT EXISTS top_scorers (
  id             INT              NOT NULL AUTO_INCREMENT,
  league_id      INT              NOT NULL,
  season         SMALLINT         NOT NULL,
  `rank`         TINYINT UNSIGNED NOT NULL,
  player_id      INT              NOT NULL,
  team_id        INT              NOT NULL,
  goals          SMALLINT         NOT NULL DEFAULT 0,
  penalties      SMALLINT         NOT NULL DEFAULT 0,
  assists        SMALLINT         NOT NULL DEFAULT 0,
  games_played   SMALLINT         NOT NULL DEFAULT 0,
  minutes_played INT              NULL,
  updated_at     DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP
                                  ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_top_scorers (league_id, season, player_id),
  CONSTRAINT fk_scorers_league FOREIGN KEY (league_id) REFERENCES leagues  (id),
  CONSTRAINT fk_scorers_player FOREIGN KEY (player_id) REFERENCES players  (id),
  CONSTRAINT fk_scorers_team   FOREIGN KEY (team_id)   REFERENCES teams    (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_scorers_league_season ON top_scorers (league_id, season, goals DESC);

-- ============================================================
-- 14. SYNC_LOG
-- ============================================================
CREATE TABLE IF NOT EXISTS sync_log (
  id                INT          NOT NULL AUTO_INCREMENT,
  job_type          VARCHAR(30)  NOT NULL,
  league_id         INT          NULL,
  season            SMALLINT     NULL,
  status            ENUM('running','success','error') NOT NULL DEFAULT 'running',
  started_at        DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  finished_at       DATETIME     NULL,
  api_calls_made    SMALLINT     NOT NULL DEFAULT 0,
  records_affected  INT          NOT NULL DEFAULT 0,
  error_message     TEXT         NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_sync_log_job     ON sync_log (job_type, started_at DESC);
CREATE INDEX idx_sync_log_started ON sync_log (started_at DESC);

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- SEED: Las 5 ligas
-- ============================================================
INSERT IGNORE INTO leagues (id, name, name_es, slug, type, country) VALUES
  (128, 'Argentine Primera Division', 'Liga Profesional Argentina', 'liga-profesional',    'League', 'Argentina'),
  (129, 'Primera Nacional',           'Primera Nacional',           'primera-nacional',    'League', 'Argentina'),
  (130, 'Copa Argentina',             'Copa Argentina',             'copa-argentina',       'Cup',    'Argentina'),
  (517, 'Trofeo de Campeones',        'Trofeo de Campeones',        'trofeo-de-campeones', 'Cup',    'Argentina'),
  (1,   'World Cup',                  'Mundial FIFA',               'mundial',             'Cup',    'World');
