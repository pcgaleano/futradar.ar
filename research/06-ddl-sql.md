# Entregable 5: DDL SQL + Índices — futradar.com.ar

> Fecha: 2026-03-01
> MySQL 8.x | utf8mb4 | InnoDB
> Basado en Arquitectura (Entregable 4)

---

## Convenciones

- **IDs de API-Football**: se usan como PK directos (no se genera un surrogate key propio)
- **Slugs**: curados manualmente para los 66 equipos principales; resto generado automáticamente
- **Fechas**: `date DATE` = fecha local Argentina (UTC-3); `timestamp_utc BIGINT` = Unix timestamp para ordenar
- **Scores**: separados en halftime / fulltime / extratime / penalty para máxima granularidad
- **status**: códigos exactos de API-Football (NS, 1H, HT, 2H, ET, P, FT, AET, PEN, PST, CANC, ABD, SUSP, TBD, AWD, WO)
- **PN**: sin stats ni lineups → `fixture_statistics` y `fixture_lineups` solo tienen datos de LP/CA/Mundial

---

## DDL Completo

```sql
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
-- Las 5 competiciones fijas.
-- ============================================================
CREATE TABLE leagues (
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
-- Temporadas por liga. PK compuesta (league_id, year).
-- ============================================================
CREATE TABLE seasons (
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
-- 66 con has_page=TRUE (30 LP + 36 PN).
-- Resto: equipos de CA, Mundial, etc. sin página propia.
-- ============================================================
CREATE TABLE teams (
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
-- Qué equipo participó en qué liga cada temporada.
-- Permite saber si un equipo estuvo en LP vs PN en 2023.
-- ============================================================
CREATE TABLE team_seasons (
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
-- Se populan al sincronizar planteles y goleadores.
-- ============================================================
CREATE TABLE players (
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
-- Tabla central. Un registro por partido.
-- ============================================================
CREATE TABLE fixtures (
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

-- Índices orientados a las queries reales del sitio:

-- /hoy, /en-vivo: filtrar por fecha y/o status
CREATE INDEX idx_fixtures_date_status         ON fixtures (date, status);

-- /liga-profesional/fixture, tabla de posiciones por temporada
CREATE INDEX idx_fixtures_league_season_date  ON fixtures (league_id, season, date);

-- /liga-profesional/fecha-8
CREATE INDEX idx_fixtures_league_season_round ON fixtures (league_id, season, round);

-- /equipos/boca-juniors (partidos de local)
CREATE INDEX idx_fixtures_home_team_season    ON fixtures (home_team_id, season);

-- /equipos/boca-juniors (partidos de visitante)
CREATE INDEX idx_fixtures_away_team_season    ON fixtures (away_team_id, season);

-- Próximo partido de un equipo (ORDER BY timestamp_utc)
CREATE INDEX idx_fixtures_timestamp_utc       ON fixtures (timestamp_utc);

-- Live polling: detectar partidos en vivo ahora
CREATE INDEX idx_fixtures_status              ON fixtures (status);

-- ============================================================
-- 7. FIXTURE_EVENTS
-- Eventos minuto a minuto: goles, tarjetas, sustituciones, VAR.
-- ============================================================
CREATE TABLE fixture_events (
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

CREATE INDEX idx_events_fixture  ON fixture_events (fixture_id);
CREATE INDEX idx_events_player   ON fixture_events (player_id);

-- ============================================================
-- 8. FIXTURE_LINEUPS
-- Formación por equipo por partido. Solo LP y CA.
-- ============================================================
CREATE TABLE fixture_lineups (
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
-- Jugadores en la alineación (titulares + suplentes).
-- ============================================================
CREATE TABLE fixture_lineup_players (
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
-- Estadísticas del partido por equipo. Solo LP.
-- ============================================================
CREATE TABLE fixture_statistics (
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
-- Tabla de posiciones ACTUAL por liga. Se sobrescribe en cada sync.
-- group_name soporta múltiples tablas por liga/temporada:
--   LP: "General", "Anual 2025", "Promedios 2026", "Apertura", "Clausura"
--   CA: "Zona A", "Zona B", "Round of 16", etc.
--   Mundial: "Group A", "Group B", ..., "Knockout"
-- ============================================================
CREATE TABLE standings (
  id            INT              NOT NULL AUTO_INCREMENT,
  league_id     INT              NOT NULL,
  season        SMALLINT         NOT NULL,
  group_name    VARCHAR(80)      NOT NULL DEFAULT 'General',
  rank          TINYINT UNSIGNED NOT NULL,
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

-- /liga-profesional/tabla
CREATE INDEX idx_standings_league_season ON standings (league_id, season, group_name);
-- Posición de un equipo en cualquier tabla
CREATE INDEX idx_standings_team_season   ON standings (team_id, season);

-- ============================================================
-- 12. STANDINGS_SNAPSHOTS
-- Foto histórica de la tabla después de cada fecha/round.
-- Permite mostrar "tabla post-fecha 8" en páginas de jornada.
-- data_json: copia del resultado de getStandings() serializado.
-- ============================================================
CREATE TABLE standings_snapshots (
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
-- Goleadores por competición. Se sobrescribe en cada sync.
-- ============================================================
CREATE TABLE top_scorers (
  id             INT              NOT NULL AUTO_INCREMENT,
  league_id      INT              NOT NULL,
  season         SMALLINT         NOT NULL,
  rank           TINYINT UNSIGNED NOT NULL,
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

-- /goleadores/liga-profesional
CREATE INDEX idx_scorers_league_season ON top_scorers (league_id, season, goals DESC);

-- ============================================================
-- 14. SYNC_LOG
-- Registro de cada ejecución de job. Para debugging y monitoreo.
-- ============================================================
CREATE TABLE sync_log (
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

CREATE INDEX idx_sync_log_job       ON sync_log (job_type, started_at DESC);
CREATE INDEX idx_sync_log_started   ON sync_log (started_at DESC);

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- SEED: Las 5 ligas
-- ============================================================
INSERT INTO leagues (id, name, name_es, slug, type, country) VALUES
  (128, 'Argentine Primera Division', 'Liga Profesional Argentina', 'liga-profesional',    'League', 'Argentina'),
  (129, 'Primera Nacional',           'Primera Nacional',           'primera-nacional',    'League', 'Argentina'),
  (130, 'Copa Argentina',             'Copa Argentina',             'copa-argentina',       'Cup',    'Argentina'),
  (517, 'Trofeo de Campeones',        'Trofeo de Campeones',        'trofeo-de-campeones', 'Cup',    'Argentina'),
  (1,   'World Cup',                  'Mundial FIFA',               'mundial',             'Cup',    'World');
```

---

## Queries de referencia (usadas en Next.js)

### Partidos de hoy

```sql
SELECT
  f.id, f.status, f.elapsed, f.kick_off,
  f.goals_home, f.goals_away,
  ht.name_es AS home_name, ht.slug AS home_slug, ht.logo_url AS home_logo,
  at.name_es AS away_name, at.slug AS away_slug, at.logo_url AS away_logo,
  l.name_es AS league_name, l.slug AS league_slug
FROM fixtures f
JOIN teams   ht ON ht.id = f.home_team_id
JOIN teams   at ON at.id = f.away_team_id
JOIN leagues l  ON l.id  = f.league_id
WHERE f.date = CURDATE()
  AND f.league_id IN (128, 129, 130, 517, 1)
ORDER BY f.timestamp_utc ASC;
```
→ Índice usado: `idx_fixtures_date_status`

---

### Partidos en vivo

```sql
SELECT
  f.id, f.status, f.elapsed,
  f.goals_home, f.goals_away,
  ht.name_es AS home_name, ht.slug AS home_slug, ht.logo_url AS home_logo,
  at.name_es AS away_name, at.slug AS away_slug, at.logo_url AS away_logo,
  l.slug AS league_slug
FROM fixtures f
JOIN teams   ht ON ht.id = f.home_team_id
JOIN teams   at ON at.id = f.away_team_id
JOIN leagues l  ON l.id  = f.league_id
WHERE f.status IN ('1H', 'HT', '2H', 'ET', 'P')
ORDER BY f.timestamp_utc ASC;
```
→ Índice usado: `idx_fixtures_status`

---

### Próximo partido de un equipo

```sql
SELECT
  f.id, f.date, f.kick_off, f.status,
  ht.name_es AS home_name, ht.slug AS home_slug, ht.logo_url AS home_logo,
  at.name_es AS away_name, at.slug AS away_slug, at.logo_url AS away_logo,
  l.name_es AS league_name
FROM fixtures f
JOIN teams   ht ON ht.id = f.home_team_id
JOIN teams   at ON at.id = f.away_team_id
JOIN leagues l  ON l.id  = f.league_id
WHERE (f.home_team_id = :team_id OR f.away_team_id = :team_id)
  AND f.status = 'NS'
  AND f.timestamp_utc >= UNIX_TIMESTAMP()
ORDER BY f.timestamp_utc ASC
LIMIT 1;
```
→ Índices usados: `idx_fixtures_home_team_season` / `idx_fixtures_away_team_season` + `idx_fixtures_timestamp_utc`

---

### Tabla de posiciones

```sql
SELECT
  s.rank, s.points, s.played, s.won, s.drawn, s.lost,
  s.goals_for, s.goals_against, s.goal_diff, s.form, s.description,
  t.name_es, t.slug, t.logo_url
FROM standings s
JOIN teams t ON t.id = s.team_id
WHERE s.league_id = :league_id
  AND s.season    = :season
  AND s.group_name = :group_name
ORDER BY s.rank ASC;
```
→ Índice usado: `idx_standings_league_season`

---

### Historial H2H (sin tabla extra)

```sql
SELECT
  f.id, f.date, f.status,
  f.score_ft_home, f.score_ft_away,
  f.score_pen_home, f.score_pen_away,
  ht.name_es AS home_name, ht.slug AS home_slug,
  at.name_es AS away_name, at.slug AS away_slug,
  l.name_es AS league_name
FROM fixtures f
JOIN teams   ht ON ht.id = f.home_team_id
JOIN teams   at ON at.id = f.away_team_id
JOIN leagues l  ON l.id  = f.league_id
WHERE (
  (f.home_team_id = :team_a AND f.away_team_id = :team_b)
  OR
  (f.home_team_id = :team_b AND f.away_team_id = :team_a)
)
AND f.status IN ('FT', 'AET', 'PEN')
ORDER BY f.timestamp_utc DESC
LIMIT 20;
```
→ Índices usados: `idx_fixtures_home_team_season` / `idx_fixtures_away_team_season`

---

### Partido completo (para /partido/[id])

```sql
-- 1. Datos del partido
SELECT f.*,
  ht.name_es AS home_name, ht.slug AS home_slug, ht.logo_url AS home_logo,
  at.name_es AS away_name, at.slug AS away_slug, at.logo_url AS away_logo,
  l.name_es AS league_name, l.slug AS league_slug
FROM fixtures f
JOIN teams   ht ON ht.id = f.home_team_id
JOIN teams   at ON at.id = f.away_team_id
JOIN leagues l  ON l.id  = f.league_id
WHERE f.id = :fixture_id;

-- 2. Eventos
SELECT e.*, t.name_es AS team_name, p.name AS player_name
FROM fixture_events e
LEFT JOIN teams   t ON t.id = e.team_id
LEFT JOIN players p ON p.id = e.player_id
WHERE e.fixture_id = :fixture_id
ORDER BY e.minute ASC, e.extra_minute ASC;

-- 3. Stats
SELECT fs.team_id, fs.stat_type, fs.stat_value
FROM fixture_statistics fs
WHERE fs.fixture_id = :fixture_id;

-- 4. Lineups
SELECT fl.team_id, fl.formation, fl.coach_name,
  flp.player_name, flp.number, flp.position, flp.grid, flp.is_substitute
FROM fixture_lineups fl
JOIN fixture_lineup_players flp ON flp.lineup_id = fl.id
WHERE fl.fixture_id = :fixture_id
ORDER BY fl.team_id, flp.is_substitute, flp.grid;
```

---

## Estrategia de Slugs

| Entidad | Formato | Ejemplo | Notas |
|---------|---------|---------|-------|
| Equipo | `{nombre}` | `boca-juniors` | Curado manualmente para 66 equipos |
| Liga | hardcoded | `liga-profesional` | Constante en código |
| Partido | `{id}-{home_slug}-vs-{away_slug}` | `1491926-boca-juniors-vs-gimnasia-m` | Computado al vuelo |
| Fecha LP | `fecha-{N}` | `fecha-8` | Extraído del campo `round` |
| H2H | `{slug_alfa}-vs-{slug_beta}` | `boca-juniors-vs-river-plate` | Slugs en orden alfabético → determinístico |
| Cuando juega | `{team_slug}` | `boca-juniors` | Mismo que equipo |

### Slugs de equipos LP (30 equipos — curación manual)

```sql
-- Ejemplos de slugs curados
-- (se completan en el seed de equipos, Entregable 7)
-- boca-juniors        (no: ca-boca-juniors)
-- river-plate         (no: river-plate-buenos-aires)
-- racing-club         (no: racing-club-de-avellaneda)
-- independiente       (no: club-atletico-independiente)
-- san-lorenzo         (no: san-lorenzo-de-almagro)
-- huracan             (no: club-atletico-huracan)
-- lanus               (sin tilde)
-- atletico-tucuman    (sin tilde en atletico)
-- talleres-cordoba    (diferencia de Talleres de Remedios)
-- belgrano            (no: belgrano-de-cordoba)
```

### Función slug (TypeScript)

```typescript
// src/lib/slugs.ts
export function toSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')  // quita tildes
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function fixtureSlug(fixtureId: number, homeSlug: string, awaySlug: string): string {
  return `${fixtureId}-${homeSlug}-vs-${awaySlug}`;
}

export function h2hSlug(slugA: string, slugB: string): string {
  // Orden alfabético → URL siempre igual independiente de quién consulta
  return [slugA, slugB].sort().join('-vs-');
}
```

---

## Variables de entorno (.env.local)

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=MysQ8#fL29!xT
DB_NAME=futradar
DB_PORT=3306
```

---

## Volumen estimado

| Tabla | Filas (backfill completo) | Crecimiento anual |
|-------|--------------------------|-------------------|
| leagues | 5 | 0 |
| seasons | ~35 | +5 |
| teams | ~250 | +20 |
| team_seasons | ~700 | +120 |
| players | ~3,000 | +500 |
| fixtures | ~8,500 | +1,400 |
| fixture_events | ~85,000 | +14,000 |
| fixture_lineups | ~10,000 | +1,600 |
| fixture_lineup_players | ~260,000 | +40,000 |
| fixture_statistics | ~30,000 | +5,000 |
| standings | ~350 | sobrescrito |
| standings_snapshots | ~450 | +70 |
| top_scorers | ~250 | sobrescrito |
| sync_log | ~15,000 | +15,000 |

Total estimado año 1: **~408,000 filas** — MySQL single-server más que suficiente.

---

## Decisiones y justificaciones

| Decisión | Razón |
|----------|-------|
| IDs de API-Football como PK | Evita un campo extra; los IDs son estables y numéricos |
| Sin ORM | Queries predecibles con JOINs simples; ORM agrega complejidad sin beneficio |
| `date DATE` + `timestamp_utc BIGINT` | DATE para consultas "de hoy" (rápido); BIGINT para ORDER BY y cálculo de próximo partido |
| `stat_value VARCHAR(10)` | API devuelve "55%", "5", "1.23" — tipado heterogéneo, más seguro como string |
| `standings_snapshots.data_json JSON` | Evita reconstruir la tabla post-fecha N desde fixtures; snapshot directo |
| H2H sin tabla propia | Query directa sobre fixtures con índices existentes, <10ms |
| `ON DELETE CASCADE` en events/lineups/stats | Si se borra un fixture (edge case), los datos dependientes se borran automáticamente |
| `FOREIGN_KEY_CHECKS = 0/1` al inicio/fin | Permite crear tablas en cualquier orden durante setup |
