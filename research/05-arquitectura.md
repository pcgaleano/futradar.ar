# Entregable 4: Arquitectura — futradar.com.ar

> Fecha: 2026-03-01
> Basado en: Sitemap priorizado (37 templates, ~1,660+ pags), API-Football v3 Pro verificada, MySQL

---

## 1. Visión General del Sistema

```
┌───────────┐     ┌──────────────┐     ┌──────────────────┐
│  Usuario  │────►│  Cloudflare  │────►│   Next.js App    │
│ (browser) │◄────│  (CDN / WAF) │◄────│   (VPS OVH)      │
└───────────┘     └──────────────┘     └────────┬─────────┘
                                                │ lee
                                         ┌──────▼──────┐
                                         │    MySQL     │
                                         │ (localhost)  │
                                         └──────▲──────┘
                                                │ escribe
                                         ┌──────┴──────┐
                                         │  Ingestion  │
                                         │   Worker    │
                                         │  (PM2)      │
                                         └──────┬──────┘
                                                │ consume
                                         ┌──────▼──────┐
                                         │ API-Football │
                                         │  v3 (REST)   │
                                         │ 7,500 req/d  │
                                         └──────────────┘
```

### Flujo de datos

1. **Ingestion Worker** consume API-Football → escribe en MySQL
2. **Next.js** lee MySQL → renderiza HTML (SSR/ISR/SSG)
3. **Cloudflare** cachea respuestas en el edge → sirve al usuario
4. El sitio **siempre funciona desde MySQL**, incluso si API-Football se cae

### Principios

- **Desacoplado**: El worker no sabe de Next.js. Next.js no sabe de API-Football.
- **Resiliente**: Todo se sirve desde DB propia. La API es solo fuente de ingestión.
- **Simple**: Sin Redis, sin message queues, sin microservicios. Dos procesos + MySQL.

---

## 2. Stack Tecnológico

| Capa | Tecnología | Versión | Notas |
|------|-----------|---------|-------|
| Frontend | Next.js (App Router) | 15.x | SSR/ISR/SSG |
| Lenguaje | TypeScript | 5.x | Estricto |
| Base de datos | MySQL | 8.x | localhost |
| Driver DB | mysql2 | latest | Con pool de conexiones |
| Styling | Tailwind CSS | 4.x | Utility-first, mobile-first |
| Runtime | Node.js | 20 LTS | Para Next.js y Worker |
| Process Manager | PM2 | latest | Gestiona Next.js + Worker |
| CDN / WAF | Cloudflare | — | Ya configurado |
| Scheduling | node-cron | latest | Dentro del Worker |
| API externa | API-Football v3 | — | Via `x-apisports-key` header |
| Imágenes | next/image | — | Proxy + optimización automática |

### Dependencias clave (pocas, a propósito)

```
# Producción
next, react, react-dom
mysql2
node-cron
date-fns             # Manejo de fechas (timezone-safe)

# Dev
typescript, @types/*
tailwindcss
eslint, prettier
```

No se usa ORM. Queries raw con funciones tipadas. Razón: las queries son predecibles (SELECT con JOINs simples), un ORM agrega complejidad sin beneficio real.

---

## 3. Estructura del Proyecto (Monorepo)

```
futradar/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # Layout global (header, footer, sidebar)
│   │   ├── page.tsx                  # T01: Home /
│   │   ├── hoy/page.tsx             # T02: /hoy
│   │   ├── en-vivo/page.tsx         # T03: /en-vivo
│   │   ├── resultados/
│   │   │   ├── page.tsx             # T18: /resultados
│   │   │   └── [comp]/page.tsx      # T19: /resultados/liga-profesional
│   │   ├── liga-profesional/
│   │   │   ├── page.tsx             # T20: Hub LP
│   │   │   ├── tabla/page.tsx       # T04: Tabla LP
│   │   │   ├── tabla-anual/page.tsx # T05: Tabla Anual
│   │   │   ├── fixture/page.tsx     # T10: Fixture LP
│   │   │   ├── fecha-[n]/page.tsx   # T14: Fecha LP
│   │   │   └── goleadores/page.tsx  # T12: Goleadores LP
│   │   ├── primera-nacional/
│   │   │   ├── page.tsx             # T21: Hub PN
│   │   │   ├── tabla/page.tsx       # T07: Tabla PN
│   │   │   ├── fixture/page.tsx     # T11: Fixture PN
│   │   │   └── fecha-[n]/page.tsx   # T15: Fecha PN
│   │   ├── copa-argentina/
│   │   │   ├── page.tsx             # T16: Copa Argentina
│   │   │   └── goleadores/page.tsx  # T28: Goleadores CA
│   │   ├── trofeo-de-campeones/
│   │   │   └── page.tsx             # T17: Trofeo
│   │   ├── promedios/
│   │   │   ├── page.tsx             # T27: Hub promedios
│   │   │   └── liga-profesional/page.tsx  # T06: Promedios LP
│   │   ├── posiciones/page.tsx      # T26: Hub posiciones
│   │   ├── equipos/
│   │   │   ├── page.tsx             # T25: Directorio equipos
│   │   │   └── [slug]/
│   │   │       ├── page.tsx         # T08: Equipo
│   │   │       ├── plantel/page.tsx # T22: Plantel
│   │   │       ├── fixture/page.tsx # T23: Fixture equipo
│   │   │       └── resultados/page.tsx  # T24: Resultados equipo
│   │   ├── cuando-juega/
│   │   │   └── [slug]/page.tsx      # T09: Cuando Juega
│   │   ├── partido/
│   │   │   └── [id]/page.tsx        # T13: Partido
│   │   ├── historial/
│   │   │   └── [matchup]/page.tsx   # T35: H2H
│   │   ├── mundial-2026/
│   │   │   ├── page.tsx             # T30: Hub Mundial
│   │   │   ├── grupos/page.tsx      # T31: Grupos Mundial
│   │   │   ├── fixture/page.tsx     # T32: Fixture Mundial
│   │   │   └── partido/[id]/page.tsx  # T33: Partido Mundial
│   │   ├── fixture/page.tsx         # T29: Hub fixture
│   │   ├── estadisticas/page.tsx    # T36: Hub estadísticas
│   │   ├── fuentes/page.tsx         # T37: EEAT
│   │   ├── metodologia/page.tsx     # T37: EEAT
│   │   ├── sobre-nosotros/page.tsx  # T37: EEAT
│   │   ├── sitemap.ts               # Sitemap dinámico
│   │   ├── robots.ts                # robots.txt dinámico
│   │   └── api/
│   │       └── revalidate/route.ts  # On-demand ISR revalidation
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Sidebar.tsx          # Tabla LP resumida + próximo partido
│   │   │   ├── Breadcrumbs.tsx
│   │   │   └── SearchBox.tsx        # Autocompletar equipos
│   │   ├── match/
│   │   │   ├── MatchCard.tsx        # Tarjeta de partido (home/away/score)
│   │   │   ├── MatchTimeline.tsx    # Eventos del partido
│   │   │   ├── MatchStats.tsx       # Estadísticas comparativas
│   │   │   ├── MatchLineup.tsx      # Formación visual
│   │   │   └── LiveTicker.tsx       # Marcadores en vivo
│   │   ├── standings/
│   │   │   ├── StandingsTable.tsx   # Tabla completa
│   │   │   ├── StandingsMini.tsx    # Tabla resumida (top N)
│   │   │   └── PromediosTable.tsx   # Tabla de promedios
│   │   ├── team/
│   │   │   ├── TeamHeader.tsx       # Escudo + nombre + info
│   │   │   ├── TeamForm.tsx         # Últimos 5 resultados (GGEPP)
│   │   │   └── SquadList.tsx        # Lista de jugadores
│   │   ├── fixture/
│   │   │   ├── FixtureList.tsx      # Lista de partidos
│   │   │   └── FixtureRound.tsx     # Partidos de una fecha
│   │   └── ui/
│   │       ├── Skeleton.tsx         # Loading placeholder (CLS)
│   │       ├── Badge.tsx
│   │       ├── Tabs.tsx
│   │       └── Countdown.tsx        # "Faltan X días"
│   │
│   ├── lib/
│   │   ├── db/
│   │   │   ├── pool.ts             # MySQL connection pool
│   │   │   └── queries/
│   │   │       ├── fixtures.ts      # getFixtureById, getFixturesByDate, etc.
│   │   │       ├── standings.ts     # getStandings, getPromedios, etc.
│   │   │       ├── teams.ts         # getTeamBySlug, getTeams, etc.
│   │   │       ├── players.ts       # getTopScorers, getSquad, etc.
│   │   │       └── h2h.ts           # getHeadToHead
│   │   ├── dto/                     # Interfaces internas (desacopladas de API)
│   │   │   ├── fixture.ts
│   │   │   ├── team.ts
│   │   │   ├── standing.ts
│   │   │   ├── player.ts
│   │   │   └── event.ts
│   │   ├── api-football/            # Adapter API-Football → DTO
│   │   │   ├── client.ts            # HTTP client con rate-limit
│   │   │   ├── types.ts             # Tipos de respuesta de API-Football
│   │   │   └── mappers/
│   │   │       ├── fixture.mapper.ts
│   │   │       ├── team.mapper.ts
│   │   │       ├── standing.mapper.ts
│   │   │       └── player.mapper.ts
│   │   ├── seo/
│   │   │   ├── schema.ts            # Generadores de Schema.org JSON-LD
│   │   │   ├── meta.ts              # Generadores de <meta> tags
│   │   │   └── breadcrumbs.ts       # Generador de breadcrumbs
│   │   ├── slugs.ts                 # Utilidades de slug
│   │   └── constants.ts             # League IDs, revalidation times, etc.
│   │
│   └── worker/                      # Servicio de Ingestión (proceso separado)
│       ├── index.ts                 # Entry point + scheduler
│       ├── jobs/
│       │   ├── live-matches.ts      # Polling de partidos en vivo
│       │   ├── sync-fixtures.ts     # Sync diario de fixtures
│       │   ├── sync-standings.ts    # Sync de standings
│       │   ├── sync-scorers.ts      # Sync de goleadores
│       │   └── backfill.ts          # Backfill histórico
│       ├── scheduler.ts             # Smart scheduling logic
│       └── revalidate.ts            # Trigger ISR revalidation
│
├── scripts/
│   ├── migrate.ts                   # Ejecutar migraciones
│   └── migrations/
│       └── 001_initial.sql          # DDL (Entregable 5)
│
├── public/
│   └── (assets estáticos)
│
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── ecosystem.config.js              # PM2 config
└── .env.local                       # Variables de entorno
```

---

## 4. Base de Datos MySQL — Modelo Conceptual

> El DDL completo (CREATE TABLE, índices, constraints) es el **Entregable 5**.
> Aquí se define la estructura lógica.

### 4.1 Diagrama de Entidades

```
leagues ──< seasons
leagues ──< standings
leagues ──< top_scorers
leagues ──< fixtures

teams ──< fixtures (home/away)
teams ──< standings
teams ──< fixture_lineups
teams ──< fixture_events
teams ──< fixture_statistics

fixtures ──< fixture_events
fixtures ──< fixture_lineups
fixtures ──< fixture_statistics

fixture_lineups ──< fixture_lineup_players

players ──< fixture_events (player/assist)
players ──< fixture_lineup_players
players ──< top_scorers
```

### 4.2 Entidades

#### `leagues`
Almacena las 5 competiciones.

| Columna | Tipo | Notas |
|---------|------|-------|
| id | INT PK | ID de API-Football (128, 129, 130, 517, 1) |
| name | VARCHAR(100) | "Liga Profesional Argentina" |
| name_es | VARCHAR(100) | Nombre en es-AR para mostrar |
| slug | VARCHAR(50) | "liga-profesional" |
| type | ENUM('League','Cup') | |
| logo_url | VARCHAR(255) | |
| country | VARCHAR(50) | |

#### `seasons`
Temporadas por liga.

| Columna | Tipo | Notas |
|---------|------|-------|
| league_id | INT | FK → leagues |
| year | SMALLINT | 2020-2026 |
| start_date | DATE | |
| end_date | DATE | |
| current | BOOLEAN | |
| PK | (league_id, year) | |

#### `teams`
66 equipos con página propia + equipos adicionales (CA, Mundial) sin página propia.

| Columna | Tipo | Notas |
|---------|------|-------|
| id | INT PK | ID de API-Football |
| name | VARCHAR(100) | Nombre original de la API |
| name_es | VARCHAR(100) | Nombre en español para mostrar |
| slug | VARCHAR(80) UNIQUE | SEO slug: "boca-juniors" |
| short_name | VARCHAR(30) | "Boca", "River" |
| logo_url | VARCHAR(255) | |
| founded | SMALLINT | NULL si desconocido |
| venue_name | VARCHAR(100) | |
| venue_city | VARCHAR(50) | |
| has_page | BOOLEAN | true para LP+PN (66), false para resto |

#### `team_seasons`
Relación equipo-liga por temporada. Permite saber quién está en LP vs PN cada año.

| Columna | Tipo | Notas |
|---------|------|-------|
| team_id | INT | FK → teams |
| league_id | INT | FK → leagues |
| season | SMALLINT | |
| PK | (team_id, league_id, season) | |

#### `players`
Jugadores. Se importan al sincronizar planteles y goleadores.

| Columna | Tipo | Notas |
|---------|------|-------|
| id | INT PK | ID de API-Football |
| name | VARCHAR(100) | |
| first_name | VARCHAR(50) | |
| last_name | VARCHAR(50) | |
| photo_url | VARCHAR(255) | |
| birth_date | DATE | NULL si desconocido |
| nationality | VARCHAR(50) | |
| position | VARCHAR(20) | "Goalkeeper", "Defender", etc. |

#### `fixtures`
Tabla central. Un registro por partido.

| Columna | Tipo | Notas |
|---------|------|-------|
| id | INT PK | ID de API-Football |
| league_id | INT | FK → leagues |
| season | SMALLINT | |
| round | VARCHAR(50) | "Regular Season - 8", "Round of 64" |
| date | DATE | Fecha local (AR, UTC-3) |
| timestamp_utc | BIGINT | Timestamp UNIX para ordenar |
| kick_off | TIME | Hora local |
| venue_name | VARCHAR(100) | |
| venue_city | VARCHAR(50) | |
| referee | VARCHAR(80) | |
| status | VARCHAR(5) | NS/1H/HT/2H/ET/P/FT/AET/PEN/PST/CANC/ABD/... |
| status_long | VARCHAR(30) | "Not Started", "First Half", "Match Finished" |
| home_team_id | INT | FK → teams |
| away_team_id | INT | FK → teams |
| goals_home | TINYINT | NULL si no empezó |
| goals_away | TINYINT | NULL si no empezó |
| score_ht_home | TINYINT | Parcial 1er tiempo |
| score_ht_away | TINYINT | |
| score_ft_home | TINYINT | Resultado final (tiempo regular) |
| score_ft_away | TINYINT | |
| score_et_home | TINYINT | Extra time (si aplica) |
| score_et_away | TINYINT | |
| score_pen_home | TINYINT | Penales (si aplica) |
| score_pen_away | TINYINT | |
| updated_at | DATETIME | Última actualización |

**Índices clave** (se detallan en Entregable 5):
- `(league_id, season, date)` — para fixture por liga/temporada
- `(date, status)` — para "partidos de hoy", "en vivo"
- `(home_team_id, season)`, `(away_team_id, season)` — para partidos del equipo
- `(league_id, season, round)` — para fechas/jornadas

#### `fixture_events`
Eventos minuto a minuto (goles, tarjetas, sustituciones).

| Columna | Tipo | Notas |
|---------|------|-------|
| id | INT PK AUTO | |
| fixture_id | INT | FK → fixtures |
| team_id | INT | FK → teams |
| player_id | INT | FK → players (NULL si no identificado) |
| assist_player_id | INT | FK → players (NULL) |
| type | VARCHAR(20) | "Goal", "Card", "subst", "Var" |
| detail | VARCHAR(30) | "Normal Goal", "Yellow Card", "Red Card", "Penalty" |
| minute | TINYINT | |
| extra_minute | TINYINT | Tiempo adicionado |
| comments | VARCHAR(100) | |

#### `fixture_lineups`
Formación por equipo por partido. Solo LP y Copa Argentina (PN no tiene datos).

| Columna | Tipo | Notas |
|---------|------|-------|
| id | INT PK AUTO | |
| fixture_id | INT | FK → fixtures |
| team_id | INT | FK → teams |
| formation | VARCHAR(10) | "4-3-3", "4-4-2", etc. |
| coach_id | INT | |
| coach_name | VARCHAR(80) | |

#### `fixture_lineup_players`
Jugadores en la alineación.

| Columna | Tipo | Notas |
|---------|------|-------|
| id | INT PK AUTO | |
| lineup_id | INT | FK → fixture_lineups |
| player_id | INT | FK → players |
| player_name | VARCHAR(80) | Respaldo por si el player no está en tabla |
| number | TINYINT | Número de camiseta |
| position | VARCHAR(5) | "G", "D", "M", "F" |
| grid | VARCHAR(5) | "1:1", "2:3" (posición en formación) |
| is_substitute | BOOLEAN | false = titular, true = suplente |

#### `fixture_statistics`
Estadísticas del partido por equipo. Solo LP (PN no tiene datos).

| Columna | Tipo | Notas |
|---------|------|-------|
| id | INT PK AUTO | |
| fixture_id | INT | FK → fixtures |
| team_id | INT | FK → teams |
| stat_type | VARCHAR(30) | "Shots on Goal", "Ball Possession", etc. |
| stat_value | VARCHAR(10) | "5", "55%", "1.23" — string por variabilidad |

#### `standings`
Tabla de posiciones **actual** por liga. Se sobrescribe en cada sync.

| Columna | Tipo | Notas |
|---------|------|-------|
| id | INT PK AUTO | |
| league_id | INT | FK → leagues |
| season | SMALLINT | |
| group_name | VARCHAR(50) | "Apertura - Group A", "Promedios 2026", "Anual 2026" |
| rank | TINYINT | Posición en la tabla |
| team_id | INT | FK → teams |
| points | SMALLINT | |
| played | SMALLINT | |
| won | SMALLINT | |
| drawn | SMALLINT | |
| lost | SMALLINT | |
| goals_for | SMALLINT | |
| goals_against | SMALLINT | |
| goal_diff | SMALLINT | |
| form | VARCHAR(10) | "WWDLW" |
| description | VARCHAR(100) | "Promotion", "Relegation", etc. |
| updated_at | DATETIME | |
| UNIQUE | (league_id, season, group_name, team_id) | |

#### `standings_snapshots`
Foto de las standings después de cada fecha. Para mostrar "mini-tabla post-fecha N".

| Columna | Tipo | Notas |
|---------|------|-------|
| id | INT PK AUTO | |
| league_id | INT | |
| season | SMALLINT | |
| round | VARCHAR(50) | "Regular Season - 8" |
| snapshot_date | DATE | |
| data_json | JSON | Copia completa de standings en formato JSON |
| created_at | DATETIME | |
| UNIQUE | (league_id, season, round) | |

#### `top_scorers`
Tabla de goleadores por competición.

| Columna | Tipo | Notas |
|---------|------|-------|
| id | INT PK AUTO | |
| league_id | INT | FK → leagues |
| season | SMALLINT | |
| rank | TINYINT | |
| player_id | INT | FK → players |
| team_id | INT | FK → teams |
| goals | SMALLINT | |
| penalties | SMALLINT | |
| assists | SMALLINT | |
| games_played | SMALLINT | |
| minutes_played | INT | |
| updated_at | DATETIME | |
| UNIQUE | (league_id, season, player_id) | |

#### `sync_log`
Registro de cada ejecución de job. Para debugging y monitoreo.

| Columna | Tipo | Notas |
|---------|------|-------|
| id | INT PK AUTO | |
| job_type | VARCHAR(30) | "live_matches", "standings", "daily_sync", "backfill" |
| league_id | INT | NULL si aplica a todas |
| season | SMALLINT | NULL si N/A |
| status | ENUM('running','success','error') | |
| started_at | DATETIME | |
| finished_at | DATETIME | |
| api_calls_made | SMALLINT | Requests consumidos |
| records_affected | INT | |
| error_message | TEXT | NULL si success |

### 4.3 Volumen estimado

| Tabla | Filas estimadas (año 1) | Crecimiento anual |
|-------|------------------------|-------------------|
| leagues | 5 | 0 |
| seasons | ~35 (5 ligas × 7 años) | +5 |
| teams | ~200 | +20 |
| fixtures | ~8,000 (backfill 2020-2026) | +1,200 |
| fixture_events | ~80,000 | +12,000 |
| fixture_lineups | ~10,000 | +1,500 |
| fixture_lineup_players | ~250,000 | +35,000 |
| fixture_statistics | ~30,000 | +5,000 |
| standings | ~300 | sobrescrito |
| standings_snapshots | ~400 | +60 |
| top_scorers | ~200 | sobrescrito |
| sync_log | ~10,000 | +10,000 |

Todas las tablas caben cómodamente en un MySQL single-server.

---

## 5. Capa de Abstracción: DTO y Adapters

### 5.1 Patrón

```
API-Football JSON → Mapper → DTO interno → MySQL
MySQL rows         → Query function → DTO interno → Next.js component
```

Next.js **nunca** ve tipos de API-Football. Solo trabaja con DTOs internos.
El Worker **nunca** genera HTML. Solo escribe en MySQL.

### 5.2 DTOs internos (ejemplos)

```typescript
// src/lib/dto/fixture.ts
export interface FixtureDTO {
  id: number;
  league: { id: number; name: string; slug: string };
  season: number;
  round: string;
  date: string;          // YYYY-MM-DD
  kickOff: string;       // HH:mm (hora AR)
  timestampUtc: number;
  venue: { name: string; city: string } | null;
  referee: string | null;
  status: FixtureStatus;
  homeTeam: TeamBriefDTO;
  awayTeam: TeamBriefDTO;
  goals: { home: number | null; away: number | null };
  score: {
    halftime: { home: number | null; away: number | null };
    fulltime: { home: number | null; away: number | null };
    extratime: { home: number | null; away: number | null };
    penalty: { home: number | null; away: number | null };
  };
  events?: FixtureEventDTO[];
  lineups?: FixtureLineupDTO[];
  statistics?: FixtureStatDTO[];
}

export type FixtureStatus =
  | 'scheduled'   // NS
  | 'live'        // 1H, HT, 2H, ET, P
  | 'finished'    // FT, AET, PEN
  | 'postponed'   // PST
  | 'cancelled'   // CANC
  | 'abandoned'   // ABD
  | 'suspended';  // SUSP

export interface TeamBriefDTO {
  id: number;
  name: string;
  slug: string;
  logo: string;
}
```

```typescript
// src/lib/dto/standing.ts
export interface StandingRowDTO {
  rank: number;
  team: TeamBriefDTO;
  points: number;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDiff: number;
  form: string;          // "WWDLW"
  description: string | null;  // "Promotion", "Relegation"
}

export interface StandingsGroupDTO {
  groupName: string;     // "Apertura - Group A"
  rows: StandingRowDTO[];
}
```

### 5.3 Adapter (API-Football → DTO)

```typescript
// src/lib/api-football/mappers/fixture.mapper.ts
import type { APIFootballFixture } from '../types';
import type { FixtureDTO } from '../../dto/fixture';

export function mapApiFixture(raw: APIFootballFixture): FixtureDTO {
  return {
    id: raw.fixture.id,
    league: {
      id: raw.league.id,
      name: raw.league.name,
      slug: leagueSlugMap[raw.league.id],
    },
    season: raw.league.season,
    round: raw.league.round,
    date: raw.fixture.date.slice(0, 10),
    kickOff: formatToAR(raw.fixture.date),
    timestampUtc: raw.fixture.timestamp,
    // ... etc
  };
}
```

### 5.4 Cambio de proveedor

Si mañana cambiamos de API-Football a otra API:
1. Crear nuevo directorio `src/lib/nueva-api/`
2. Implementar mappers que conviertan al **mismo** DTO
3. Actualizar los jobs del Worker para usar el nuevo client
4. **Cero cambios** en Next.js, components, queries MySQL

---

## 6. Servicio de Ingestión (Worker)

### 6.1 Arquitectura del Worker

El worker es un proceso Node.js independiente que:
- Se ejecuta como daemon via PM2
- Usa node-cron para scheduling interno
- Conecta a MySQL con su propio pool
- Consume API-Football y escribe en DB
- Opcionalmente llama a Next.js para revalidar ISR

```typescript
// src/worker/index.ts (simplificado)
import cron from 'node-cron';
import { scheduleLivePolling } from './scheduler';
import { syncFixtures } from './jobs/sync-fixtures';
import { syncStandings } from './jobs/sync-standings';
import { syncScorers } from './jobs/sync-scorers';

// === DAILY SYNC (4:00 AM Argentina, UTC-3 = 7:00 UTC) ===
cron.schedule('0 7 * * *', async () => {
  await syncFixtures();    // Sync fixtures de todas las ligas
  await syncStandings();   // Sync standings
  await syncScorers();     // Sync goleadores
});

// === SMART LIVE POLLING ===
// Se activa automáticamente según horarios de partidos
scheduleLivePolling();

console.log('Ingestion worker running');
```

### 6.2 Jobs

#### Job: `sync-fixtures` (diario, 4 AM)
- **Objetivo**: Tener fixtures actualizados para los próximos 30 días
- **Endpoints**: `fixtures?league=X&season=2026` para cada liga activa
- **Requests**: 5 (una por liga) = 5 req
- **Lógica**: UPSERT — si el fixture existe, actualiza; si no, inserta
- **También**: Detecta partidos de HOY y programa live polling

#### Job: `sync-standings` (cada 30 min durante días de partido)
- **Objetivo**: Tablas de posiciones actualizadas
- **Endpoints**: `standings?league=X&season=2026`
- **Requests**: 2-3 (LP + PN, y Mundial si activo) = 3 req
- **Lógica**: Borra standings previos de la liga/season y reinserta
- **Snapshot**: Si la fecha/round cambió, guarda snapshot en `standings_snapshots`

#### Job: `sync-scorers` (diario)
- **Endpoints**: `players/topscorers?league=X&season=2026`
- **Requests**: 2-3 (LP + CA, no hay para PN)
- **Lógica**: Borra y reinserta top 20

#### Job: `live-matches` (cada 1 min durante partidos)
- **Objetivo**: Marcadores y eventos en tiempo real
- **Endpoint**: `fixtures?live=all` (1 req, todos los partidos en vivo) + `fixtures?id=X` individual para LP (events/stats)
- **Requests**: 1 general + N LP en vivo por ciclo — presupuesto permite 1 min con holgura
- **Lógica**: Actualiza goals, status, events, lineups, statistics
- **Trigger**: Revalida páginas ISR afectadas (partido, hoy, en-vivo)

#### Job: `backfill` (one-time, luego semanal para completar)
- Detallado en sección 8

### 6.3 Rate Limiting

```typescript
// src/lib/api-football/client.ts
const DAILY_LIMIT = 7500;
const SAFETY_MARGIN = 500; // Reserva
const EFFECTIVE_LIMIT = DAILY_LIMIT - SAFETY_MARGIN; // 7,000

class ApiFootballClient {
  private callsToday = 0;
  private lastResetDate = '';

  async get(endpoint: string, params: Record<string, string>): Promise<any> {
    const today = new Date().toISOString().slice(0, 10);
    if (today !== this.lastResetDate) {
      this.callsToday = 0;
      this.lastResetDate = today;
    }

    if (this.callsToday >= EFFECTIVE_LIMIT) {
      throw new Error(`API daily limit reached: ${this.callsToday}/${EFFECTIVE_LIMIT}`);
    }

    this.callsToday++;
    // ... fetch con retry, timeout, etc.
  }
}
```

### 6.4 Idempotencia

Todos los jobs son idempotentes:
- `sync-fixtures`: UPSERT por fixture.id (PK de API)
- `sync-standings`: DELETE + INSERT por (league_id, season)
- `sync-scorers`: DELETE + INSERT por (league_id, season)
- `live-matches`: UPDATE por fixture.id
- Doble ejecución = mismo resultado

---

## 7. Smart Scheduling (Polling Inteligente)

### 7.1 Algoritmo

```
1. A las 4 AM: sync diario. Obtener fixtures del día.
2. Si NO hay partidos hoy → idle hasta mañana 4 AM
3. Si SÍ hay partidos:
   a. Calcular hora del primer partido (ej: 19:00)
   b. 15 min antes (18:45): activar sync-standings
   c. Al kick-off: activar live-matches (polling cada 1 min)
   d. Durante partidos: poll cada 2 min + standings cada 30 min
   e. 30 min después del último partido: sync final + desactivar
4. Repetir mañana
```

### 7.2 Presupuesto de API por escenario

**Día sin partidos** (~10 req):
| Job | Requests |
|-----|----------|
| sync-fixtures (5 ligas) | 5 |
| sync-standings (2 ligas) | 2 |
| sync-scorers (2 ligas) | 2 |
| **Total** | **~9** |

**Día normal (5 partidos LP, 21:00-23:00)**:
| Job | Requests |
|-----|----------|
| sync diario | 9 |
| live-matches: 1 general/min × 2h + 5 LP individuales/min × 2h | 120 + 600 |
| standings refresh (4 veces) | 8 |
| **Total** | **~737** |

> Con batching general (`fixtures?live=all`) se reduce a 1 req/min para scores. Las llamadas individuales de LP (events/stats) se pueden throttlear a cada 1 min solo mientras el partido está activo.

**Día pico (15 partidos LP+PN, 14:00-23:00)**:
| Job | Requests |
|-----|----------|
| sync diario | 9 |
| live-matches: 1 general/min × 9h (540) + ~5 LP simultáneos/min promedio × 9h (2,700) | ~3,240 |
| standings refresh | 18 |
| **Total** | **~3,267** |

**Día de Mundial (3 partidos, fase grupos)**:
| Job | Requests |
|-----|----------|
| live-matches Mundial: 1 general/min × 3h | 180 |
| **Total extra** | **~180** |

**Peor caso absoluto** (LP + PN + Mundial mismo día): **~3,500 req** de 7,000 disponibles — margen del 50%.

### 7.3 Batching de fixtures

API-Football permite consultar múltiples fixtures en un solo request:
```
fixtures?id=1491926-1491927-1491928
```
Esto reduce drásticamente el consumo. 15 partidos en vivo = 1 request en vez de 15.

**Sin embargo**: el endpoint `?id=X-Y-Z` devuelve datos básicos. Para obtener events, lineups y statistics hay que usar:
```
fixtures?id=X (un solo ID, con query params para incluir events/lineups/stats)
```

**Estrategia híbrida**:
1. Poll general: `fixtures?live=all` (1 request) → obtiene scores de todos los partidos en vivo
2. Solo para partidos LP (con stats): `fixtures?id=X` individual para obtener events/stats
3. Para partidos PN (sin stats): el poll general es suficiente

---

## 8. Backfill Histórico

### 8.1 Alcance

Desde 2020 en adelante:
- LP: temporadas 2020, 2021, 2022, 2023, 2024, 2025, 2026
- PN: temporadas 2020-2026
- CA: temporadas 2020-2026
- Trofeo: temporadas disponibles
- Mundial: 2022 (Qatar), 2026

### 8.2 Datos a importar

| Dato | Endpoint | Req por liga/season |
|------|----------|-------------------|
| Fixtures (básicos) | `fixtures?league=X&season=Y` | 1 |
| Events por fixture | `fixtures?id=X` (individual) | N partidos |
| Standings | `standings?league=X&season=Y` | 1 |
| Top scorers | `players/topscorers?league=X&season=Y` | 1 |

### 8.3 Estimación de requests para backfill

LP tiene ~400 partidos/temporada × 7 temporadas = ~2,800 fixtures.
Para obtener events/stats de cada uno: 2,800 requests solo para LP.

PN: ~540/temporada × 7 = ~3,780 fixtures (sin stats, solo events básicos).

**Total backfill completo: ~8,000-10,000 requests**

Con 7,000 req/día disponibles: **2 días de backfill dedicado**.

### 8.4 Estrategia

1. **Día 1**: Backfill fixtures básicos de TODAS las ligas/temporadas (~50 req)
2. **Día 1-2**: Backfill events/stats de fixtures LP 2024-2026 (prioridad alta, ~1,200 req)
3. **Día 2-3**: Backfill LP 2020-2023 (~1,600 req)
4. **Día 3-4**: Backfill PN events (~3,780 req, pero sin stats = más rápido)
5. **Día 4+**: CA + Trofeo + Mundial 2022

El backfill corre como job con throttle (max 100 req/minuto para no bloquear el daily sync).

---

## 9. Estrategia de Rendering

### 9.1 Tabla completa

| Página | Rendering | Revalidación | Motivo |
|--------|-----------|-------------|--------|
| `/` | SSR | cada request | Contenido dinámico: partidos de hoy, en vivo |
| `/hoy` | SSR | cada request | Cambia cada minuto durante partidos |
| `/en-vivo` | SSR | cada request | Tiempo real |
| `/resultados` | SSR | cada request | Cambia después de cada partido |
| `/liga-profesional/tabla` | ISR | 30 min + on-demand | Cambia después de cada fecha |
| `/liga-profesional/tabla-anual` | ISR | 30 min + on-demand | Ídem |
| `/promedios/liga-profesional` | ISR | 30 min + on-demand | Ídem |
| `/primera-nacional/tabla` | ISR | 30 min + on-demand | Ídem |
| `/equipos/[slug]` | ISR | 15 min + on-demand | Próximo partido, posición, forma |
| `/cuando-juega/[slug]` | ISR | 15 min + on-demand | Calendario de próximos partidos |
| `/liga-profesional/fixture` | ISR | 1 hora | Cambios infrecuentes |
| `/primera-nacional/fixture` | ISR | 1 hora | Ídem |
| `/liga-profesional/goleadores` | ISR | 1 hora + on-demand | Cambia después de cada fecha |
| `/partido/[id]` (en vivo) | ISR | 1 min + on-demand | Datos en tiempo real |
| `/partido/[id]` (finalizado) | ISR | 24 horas | Datos estáticos |
| `/partido/[id]` (futuro) | ISR | 1 hora | Puede cambiar horario |
| `/liga-profesional/fecha-[N]` | ISR | 1 hora | Semi-estático |
| `/copa-argentina` | ISR | 1 hora | |
| `/trofeo-de-campeones` | ISR | 1 hora | |
| `/mundial-2026/*` | ISR | Variable | Igual que local, durante el torneo |
| `/historial/[matchup]` | ISR | 24 horas | Solo cambia cuando hay nuevo partido |
| `/equipos/[slug]/plantel` | ISR | 24 horas | Cambios raros |
| `/equipos/[slug]/fixture` | ISR | 1 hora | |
| `/equipos/[slug]/resultados` | ISR | 1 hora + on-demand | |
| `/equipos` | SSG | build | Lista estática de equipos |
| `/fuentes`, `/metodologia`, `/sobre-nosotros` | SSG | build | Contenido estático |
| Hub pages (posiciones, promedios, fixture, estadísticas) | ISR | 30 min | |

### 9.2 On-demand Revalidation

Cuando el Worker actualiza datos en MySQL, puede invalidar el cache ISR de Next.js:

```typescript
// src/worker/revalidate.ts
const REVALIDATE_SECRET = process.env.REVALIDATE_SECRET;
const NEXTJS_URL = 'http://localhost:3000';

export async function revalidateTags(tags: string[]) {
  for (const tag of tags) {
    await fetch(`${NEXTJS_URL}/api/revalidate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tag, secret: REVALIDATE_SECRET }),
    });
  }
}
```

```typescript
// src/app/api/revalidate/route.ts
import { revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { tag, secret } = await request.json();
  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ error: 'Invalid secret' }, { status: 401 });
  }
  revalidateTag(tag);
  return NextResponse.json({ revalidated: true, tag });
}
```

**Tags utilizados**:
- `standings-128` — cuando se actualizan standings LP
- `standings-129` — standings PN
- `fixture-{id}` — cuando se actualiza un partido específico
- `team-{id}` — cuando cambian datos del equipo
- `scorers-128` — goleadores LP
- `live` — cualquier cambio en partidos en vivo

### 9.3 Interacción con Cloudflare

Cloudflare está delante del VPS. Headers recomendados:

```typescript
// next.config.ts
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Cloudflare respeta Cache-Control para CDN caching
          // SSR pages: no-cache en Cloudflare (CDN), cachear en browser 0s
          // ISR pages: Next.js maneja el cache, Cloudflare pasa el Cache-Control de Next
        ],
      },
    ];
  },
};
```

Para páginas SSR (`/hoy`, `/en-vivo`):
- `Cache-Control: public, s-maxage=60, stale-while-revalidate=30`
- Cloudflare cachea 60s en edge, sirve stale 30s mientras revalida

Para páginas ISR:
- Next.js maneja el cache internamente
- Cloudflare respeta el `Cache-Control` que Next.js genera

---

## 10. Caché y Performance (sin Redis)

### 10.1 Capas de caché

```
L1: Cloudflare Edge (CDN global)
    → Cachea HTML completo por URL
    → TTL según headers Cache-Control
    → Reduce carga al VPS a casi cero para páginas estáticas

L2: Next.js ISR (servidor)
    → Cachea páginas renderizadas en filesystem
    → Revalida por tiempo + on-demand
    → Solo re-renderiza cuando el cache expiró Y hay un request

L3: MySQL Query Cache (motor)
    → MySQL 8 tiene cache de queries desactivado por defecto
    → No dependemos de esto; las queries son rápidas con índices

L4: Connection Pool (mysql2)
    → Pool de 10-20 conexiones persistentes
    → Evita overhead de connect/disconnect en cada query
```

### 10.2 No necesitamos Redis porque:

1. **ISR reemplaza cache de páginas**: Next.js cachea el HTML renderizado
2. **Cloudflare reemplaza cache de edge**: CDN global sin costo extra
3. **MySQL es suficiente para nuestro volumen**: ~1,660 páginas, queries simples con índices = <10ms
4. **No hay sesiones de usuario**: No hay login, no hay carrito, no hay estado de sesión
5. **No hay pub/sub**: El Worker escribe directo a MySQL, Next.js lee directo de MySQL
6. **No hay rate limiting de usuarios**: Cloudflare maneja DDoS

### 10.3 Connection Pool

```typescript
// src/lib/db/pool.ts
import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 20,
  queueLimit: 0,
  timezone: '-03:00', // Argentina
});
```

---

## 11. SEO Técnico

### 11.1 Sitemaps

Generados dinámicamente por Next.js (`src/app/sitemap.ts`):

```typescript
// Next.js App Router soporta sitemap index nativo
// src/app/sitemap.ts genera el index
// src/app/sitemap/[type]/route.ts genera cada sub-sitemap
```

| Sitemap | Contenido | Frecuencia actualización |
|---------|-----------|------------------------|
| sitemap-pages.xml | Páginas estáticas (home, tablas, hubs, EEAT) | Semanal |
| sitemap-equipos.xml | 66 equipos + sub-páginas (plantel, fixture, resultados) | Semanal |
| sitemap-cuando-juega.xml | 66 páginas cuando-juega | Semanal |
| sitemap-partidos.xml | Últimos 90 días + próximos 30 días | Diario |
| sitemap-fechas.xml | Páginas de fecha/jornada | Semanal |
| sitemap-historial.xml | Páginas H2H (~100) | Mensual |
| sitemap-mundial.xml | Todo Mundial 2026 | Semanal (activo en junio) |

### 11.2 robots.txt

```
User-agent: *
Allow: /
Disallow: /api/

Sitemap: https://futradar.com.ar/sitemap-index.xml
```

### 11.3 Canonical URLs

Cada página tiene un canonical absoluto:
- `/partido/1491926-boca-juniors-vs-gimnasia-m` — el ID va primero
- Si el usuario llega con un slug incorrecto → **301 redirect** al canonical
- `/historial/boca-juniors-vs-river-plate` — orden alfabético por slug (determinístico)

### 11.4 Estrategia de Slugs

| Entidad | Formato | Ejemplo | Almacenamiento |
|---------|---------|---------|---------------|
| Equipo | `{nombre-slug}` | `boca-juniors` | Columna `teams.slug` |
| Competición | Hardcoded en rutas | `liga-profesional` | Constante |
| Partido | `{fixture_id}-{home_slug}-vs-{away_slug}` | `1491926-boca-juniors-vs-gimnasia-m` | Computado |
| Fecha LP | `fecha-{N}` | `fecha-8` | Computado del round |
| H2H | `{slug1}-vs-{slug2}` | `boca-juniors-vs-river-plate` | Computado (alfa order) |
| Cuando juega | `{team_slug}` | `boca-juniors` | Mismo que team |

Los slugs de equipos se curan manualmente para los 66 equipos principales:
- `boca-juniors` (no "ca-boca-juniors")
- `river-plate` (no "river-plate-buenos-aires")
- `racing-club` (no "racing-club-de-avellaneda")
- etc.

### 11.5 Schema.org JSON-LD

Implementado via `<script type="application/ld+json">` en el `<head>`:

```typescript
// src/lib/seo/schema.ts
export function sportsEventSchema(fixture: FixtureDTO) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SportsEvent',
    name: `${fixture.homeTeam.name} vs ${fixture.awayTeam.name}`,
    startDate: `${fixture.date}T${fixture.kickOff}:00-03:00`,
    homeTeam: {
      '@type': 'SportsTeam',
      name: fixture.homeTeam.name,
      url: `https://futradar.com.ar/equipos/${fixture.homeTeam.slug}`,
    },
    awayTeam: { /* ... */ },
    location: fixture.venue ? {
      '@type': 'Place',
      name: fixture.venue.name,
      address: { addressLocality: fixture.venue.city },
    } : undefined,
    // ... eventStatus, result si finalizado
  };
}
```

### 11.6 Meta Tags (por página)

Cada page.tsx exporta `generateMetadata()`:

```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const team = await getTeamBySlug(params.slug);
  return {
    title: `${team.name} Hoy: Próximo Partido, Posiciones y Resultados - FutRadar`,
    description: `Todo sobre ${team.name}: próximo partido, posición en la tabla, últimos resultados y fixture completo.`,
    alternates: {
      canonical: `https://futradar.com.ar/equipos/${team.slug}`,
      languages: { 'es-AR': `https://futradar.com.ar/equipos/${team.slug}` },
    },
    openGraph: {
      title: `${team.name} - FutRadar`,
      images: [team.logo],
    },
  };
}
```

---

## 12. Deploy y Operación

### 12.1 PM2 (Process Manager)

```javascript
// ecosystem.config.js
module.exports = {
  apps: [
    {
      name: 'futradar-web',
      script: 'node_modules/.bin/next',
      args: 'start',
      cwd: '/var/www/futradar',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      instances: 1,        // Single instance (VPS pequeño)
      max_memory_restart: '512M',
    },
    {
      name: 'futradar-worker',
      script: 'dist/worker/index.js',
      cwd: '/var/www/futradar',
      env: {
        NODE_ENV: 'production',
      },
      instances: 1,        // Siempre 1 (evitar duplicar API calls)
      max_memory_restart: '256M',
      restart_delay: 5000,
    },
  ],
};
```

### 12.2 Variables de Entorno

```env
# .env.local (NUNCA commitear)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=MysQ8#fL29!xT
DB_NAME=futradar
DB_PORT=3306

API_FOOTBALL_KEY=991398079b4a3eca27d521b86530861a
API_FOOTBALL_BASE=https://v3.football.api-sports.io

REVALIDATE_SECRET=<random-secret-generado>

NEXT_PUBLIC_SITE_URL=https://futradar.com.ar
```

### 12.3 Build & Deploy

```bash
# Build
npm run build                # Compila Next.js + TypeScript
npx tsc --project tsconfig.worker.json  # Compila worker por separado

# Deploy (en el VPS)
pm2 start ecosystem.config.js
pm2 save
pm2 startup                  # Auto-restart al reboot
```

### 12.4 Monitoreo

**Logs del Worker** — lo más importante a monitorear:
- `sync_log` table: cada job registra inicio, fin, requests usados, errores
- PM2 logs: `pm2 logs futradar-worker`

**Alertas recomendadas (futuro)**:
- API calls/día > 5,000 (80% del límite)
- Job fallido 3 veces consecutivas
- 0 partidos sincronizados en un día de partido (algo anda mal)

**Dashboard simple** (futuro `/admin`):
- Requests usados hoy / 7,500
- Último sync exitoso
- Partidos en vivo ahora
- Estado del worker

### 12.5 Renovación del Plan API

> **IMPORTANTE**: El plan Pro de API-Football vence el **2026-04-01**.
> Si no se renueva, el sitio sigue funcionando con datos en MySQL pero deja de actualizarse.
> Renovar antes de vencimiento para no perder cobertura durante la etapa crítica (abril-junio).

---

## 13. Imágenes

### 13.1 Logos de equipos

API-Football provee logos en: `https://media.api-sports.io/football/teams/{id}.png`

**Estrategia**: Proxy a través de `next/image` para:
- Optimización automática (WebP, resize)
- Cache en disco del VPS
- CDN de Cloudflare cachea la imagen optimizada

```typescript
// next.config.ts
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'media.api-sports.io',
        pathname: '/football/**',
      },
    ],
  },
};
```

### 13.2 Tamaños

| Contexto | Tamaño | Formato |
|----------|--------|---------|
| Header equipo | 64×64 | WebP |
| Tabla posiciones | 24×24 | WebP |
| Match card | 32×32 | WebP |
| Equipo página completa | 128×128 | WebP |

---

## 14. Decisiones Arquitectónicas (ADR)

### ADR-01: MySQL en vez de PostgreSQL
- **Decisión**: Usar MySQL 8 (cambio del brief original que decía PostgreSQL)
- **Motivo**: El usuario ya instaló MySQL. Para nuestro caso de uso (reads pesados, queries simples, JOINs básicos) no hay diferencia significativa.
- **Trade-off**: Perdemos JSONB nativo de PostgreSQL, pero JSON de MySQL 8 es suficiente para `standings_snapshots.data_json`.

### ADR-02: Sin ORM
- **Decisión**: Queries raw con mysql2 + funciones tipadas
- **Motivo**: Las queries son predecibles y simples (SELECT con JOIN). Un ORM agrega complejidad, overhead y una capa de abstracción innecesaria. Las funciones de query están tipadas con TypeScript.
- **Trade-off**: Migraciones manuales (SQL files), pero son pocas (~15 tablas) y no cambian frecuentemente.

### ADR-03: Worker separado, no API routes
- **Decisión**: El ingestion worker es un proceso Node.js separado, no API routes de Next.js
- **Motivo**: Los jobs corren en schedule (node-cron), no en respuesta a HTTP requests. Separar mantiene Next.js ligero y el worker no interfiere con el rendering.
- **Trade-off**: Dos procesos para manejar (PM2 lo simplifica). Comparten código via monorepo.

### ADR-04: ISR + on-demand revalidation, no SSR para todo
- **Decisión**: Mayoría de páginas usan ISR con revalidation on-demand desde el Worker
- **Motivo**: ISR cachea el HTML en filesystem → respuesta instantánea. On-demand revalidation desde el Worker garantiza frescura cuando los datos cambian. Solo /hoy, /en-vivo, /resultados y / son SSR (cambian cada minuto durante partidos).
- **Trade-off**: Ligera complejidad en el Worker (debe llamar a /api/revalidate), pero mejora mucho la performance.

### ADR-05: Sin Redis, sin cache custom
- **Decisión**: Confiar en ISR (L1), Cloudflare (L2) y MySQL con índices (L3)
- **Motivo**: Nuestro volumen (~1,660 páginas) no justifica Redis. MySQL con índices responde en <10ms. ISR + Cloudflare manejan la caché. Redis agregaría un servicio más que mantener.
- **Trade-off**: Si el sitio escala a millones de visitas/día, podríamos necesitar Redis para hot data. Pero eso es un buen problema para tener.

### ADR-06: Batching de live fixtures
- **Decisión**: Usar `fixtures?live=all` (1 request) para obtener scores, y requests individuales solo para partidos LP que necesitan stats detalladas
- **Motivo**: Minimiza requests de API. PN no tiene stats, así que el poll general es suficiente.
- **Trade-off**: Partidos LP tienen ~30s más de delay para estadísticas detalladas vs. scores.

### ADR-07: Timezone Argentina (UTC-3) como estándar
- **Decisión**: Almacenar `timestamp_utc` (BIGINT) para sorting, `date` (DATE) y `kick_off` (TIME) en hora argentina para display
- **Motivo**: El sitio es solo es-AR. Mostrar siempre en hora argentina elimina conversiones en el frontend.
- **Trade-off**: Si algún día se internacionaliza, hay que agregar conversión. Pero `timestamp_utc` permite recalcular.

---

## 15. Riesgos y Mitigaciones

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|-------------|---------|-----------|
| API-Football se cae | Media | Alto | Sitio sigue con datos en MySQL. Alert en sync_log. |
| Plan Pro vence sin renovar | Baja | Crítico | Recordatorio 2 semanas antes. Datos existentes siguen. |
| Exceder 7,500 req/día | Baja | Medio | Safety margin de 500 req. Alertas en 80%. |
| MySQL se queda sin espacio | Muy baja | Alto | Volumen bajo (~1GB total). Monitorear disco. |
| Cloudflare cachea datos stale | Media | Bajo | Cache-Control headers correctos. Purge manual si necesario. |
| API cambia formato de respuesta | Baja | Medio | Adapter pattern aísla el cambio. Solo modificar mappers. |
| Partido suspendido/reprogramado | Media | Bajo | Worker detecta status PST/CANC y actualiza. ISR revalida. |
| Equipo asciende/desciende (cambio de liga) | Anual | Bajo | team_seasons table permite tracking. Actualizar has_page + slug. |
| Next.js ISR cache corrupto | Baja | Medio | `next build` regenera todo. PM2 restart limpia cache. |

---

## 16. Timeline de Implementación

Basado en los entregables restantes:

| Fase | Contenido | Entregable |
|------|-----------|-----------|
| 1 | DDL SQL + migraciones + seed | E5 |
| 2 | Diseño UI (tokens + wireframes) | E6 |
| 3 | Scaffolding Next.js + Worker + DB connection | E7 (inicio) |
| 4 | Ingestion Worker: sync-fixtures, sync-standings | E7 |
| 5 | Backfill histórico (2020-2026) | E7 |
| 6 | Páginas P0: Home, Hoy, En Vivo, Tablas, Equipos, Cuando Juega | E7 |
| 7 | Páginas P1: Partido, Fechas, Copa Argentina, Resultados | E7 |
| 8 | Páginas P2: Plantel, Fixture equipo, Hubs | E7 |
| 9 | Páginas P3: Mundial 2026 | E7 |
| 10 | SEO: Sitemaps, Schema, robots, canonicals | E9 |
| 11 | Testing + QA | E8 |
| 12 | Deploy VPS + PM2 + Cloudflare headers | E7 |
| 13 | Páginas P4: H2H, Estadísticas | Post-launch |

---

## 17. Próximos Pasos

Aprobada esta arquitectura, el siguiente entregable es:

**Entregable 5: DDL SQL + Índices**
- CREATE TABLE para todas las entidades
- Índices optimizados para las queries reales
- Script de migración
- Seed data (ligas, equipos con slugs curados)

---

*Fin del Entregable 4: Arquitectura. Pendiente de aprobación para pasar al Entregable 5: DDL SQL.*
