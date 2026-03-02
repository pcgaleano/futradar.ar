\# PROYECTO.MD — Portal de Fútbol Argentino (SEO-first, datos propios)

www.futradar.com.ar
Va a traer datos de Api Footbal para poder armar las web automaticamente con Claude IA, vas a tener que armar el sistema en si que trae y actualiza los datos automaticamente

\## 0) Objetivo

Construir un portal de fútbol argentino (Liga Profesional, Primera Nacional, Copa Argentina) orientado a \*\*tráfico masivo\*\* y \*\*sustentable a largo plazo\*\*, basado en \*\*datos (no noticias copiadas)\*\*, con UI \*\*clean + responsive\*\* y paleta estilo Google.



El portal debe resolver en segundos:

\- “cuando juega X”

\- “X hoy”

\- “en vivo”

\- “tabla/fixture/resultados”

\- “partido \[id] con eventos y stats”



\## 1) Stack y restricciones (obligatorias)

\- Front: Next.js (App Router), TypeScript

\- DB: PostgreSQL (única base)

\- Sin Redis (no implementar Redis)

\- Sin capa de cache custom por ahora (no diseñar Redis/queues dependientes de Redis)

\- Infra: Cloudflare ya está delante (podés sugerir headers razonables, pero sin sistemas extra)

\- Prioridad: páginas livianas, CWV excelente, SSR donde corresponda



\## 2) Fuente de datos

\- Consumir una API externa de fútbol (ej: API-Football), pero construir \*\*base propia histórica\*\* en Postgres.

\- El sistema debe seguir funcionando aunque la API se caiga temporalmente (sirviendo desde DB).

\- No depender del proveedor a largo plazo: diseñar DTO/contrato interno para poder cambiar de API sin romper todo.



\## 3) Legal y contenido

\- NO scrapear ni reescribir artículos de medios.

\- NO copiar titulares ni textos de notas.

\- Sí se permite: generar texto breve “data-driven” (insights) basado en estadísticas propias/fixtures, y linkear fuentes si se citan.

\- Si se hace research web, solo extraer estructura/metadata/patrones UX/SEO, no contenido editorial.



\## 4) Diseño (UI/Brand) — obligatorio

\- Estética clean tipo Google:

&nbsp; - fondo blanco

&nbsp; - grises suaves

&nbsp; - tipografía simple

&nbsp; - acento principal azul “google-like”

&nbsp; - rojo/verde/amarillo solo para estados (live, win/lose, alertas)

\- Mobile-first, responsive

\- Layout estable (evitar CLS), skeletons

\- Componentes: SearchBox (autocompletar), MatchCard, StandingsTable, FixtureList, TeamHeader, LiveTicker, Breadcrumbs

\- No banners invasivos ni popups agresivos



\## 5) SEO “primera página” — obligatorio

\- SSR: /hoy, /en-vivo, /cuando-juega/\[equipo], /partido/\[id]

\- ISR/SSG: páginas más estables (ligas/equipos/estadísticas) con revalidación razonable

\- Sitemaps por tipo:

&nbsp; - sitemap-index.xml

&nbsp; - teams.xml

&nbsp; - leagues.xml

&nbsp; - fixtures.xml (próximos + últimos 60–90 días)

\- Canonical, breadcrumbs, hreflang es-AR

\- Schema.org:

&nbsp; - SportsEvent en /partido/\[id]

&nbsp; - SportsTeam en /equipos/\[slug]

&nbsp; - BreadcrumbList

\- EEAT:

&nbsp; - /fuentes

&nbsp; - /metodologia (ELO y métricas)

&nbsp; - “actualizado hace X min” en páginas críticas



\## 6) INPUT OBLIGATORIO: carpeta `keywords/`

Vas a recibir una carpeta `keywords/` con CSV exportados del Keyword Planner.

Debés:

\- Parsearlos

\- Clusterizar por intención (cuando-juega / hoy / en vivo / resultados / tabla / fixture / equipo / partido / goleadores / descenso / etc.)

\- Detectar oportunidades (alto volumen + competencia baja/media + intención clara)

\- Proponer el sitemap inicial (50–150 URLs/templates) en orden de prioridad



\## 7) Research web con internet (obligatorio)

Con internet, debés:

1\) SERP research para las 30–50 keywords más importantes:

&nbsp;  - registrar patrones (titles, urls, features SERP, PAA)

2\) Competencia:

&nbsp;  - analizar Promiedos, Flashscore, Sofascore y un medio (TyC u Olé)

&nbsp;  - extraer estructura, módulos, orden, SEO técnico (meta/schema/canonical), performance percibida

3\) Documentar fuentes:

&nbsp;  - URL + fecha/hora + qué se extrajo (estructura/metadata/patrones)



\## 8) Modelo de datos (Postgres) — obligatorio (10+ años)

Diseñar DB para:

\- leagues, seasons

\- teams (+ slugs)

\- players

\- fixtures

\- events (minuto a minuto)

\- match\_stats (por partido)

\- standings\_snapshots (histórico por fecha/round, no solo tabla actual)

\- derived\_metrics:

&nbsp; - elo\_ratings

&nbsp; - form\_index

&nbsp; - attack/defense index

Debe soportar:

\- torneos con fases/grupos/playoffs

\- partidos suspendidos/reprogramados

\- cambios de formato por temporada



Entregar:

\- DDL SQL (migraciones)

\- índices recomendados orientados a consultas reales (hoy/en vivo/tabla/equipo/partido)

\- estrategia de slugs SEO



\## 9) Ingestión (sin Redis)

Implementar jobs programados (cron del sistema o scheduler simple dentro del backend) para:

\- Live: cada 2–5 min cuando haya partidos

\- Standings/fixture: cada 30–60 min

\- Batch diario: backfill histórico, mantenimiento, sitemaps

Requisitos:

\- idempotente (no duplicar)

\- detectar updates de fixtures

\- rate-limit y reintentos

\- logs claros

\- contrato interno DTO para desacoplar la API



\## 10) Páginas mínimas (MVP)

Debés diseñar y construir estas rutas:

\- / (home: hoy, en vivo, próximos, tablas rápidas)

\- /hoy

\- /en-vivo

\- /resultados (últimos 7 días)

\- /liga-profesional/tabla

\- /liga-profesional/fixture

\- /primera-nacional/tabla

\- /primera-nacional/fixture

\- /copa-argentina (fixture + resultados)

\- /equipos/\[slug]

\- /cuando-juega/\[slug]

\- /partido/\[id]

\- /goleadores/\[competicion]

\- /estadisticas (rankings propios)

Y generar templates SEO para:

\- “X hoy”

\- “cuando juega X”

\- “tabla \[competición] \[año]”



\## 11) Entregables y orden (NO saltear)

\*\*No escribas código hasta que yo apruebe\*\*:

1\) 12 preguntas máximas (solo críticas)

2\) Research (keywords CSV + SERPs + competencia) con fuentes documentadas

3\) Sitemap priorizado (50–150 templates) con: URL, title template, H1, módulos, schema

4\) Arquitectura (SSR/ISR, backend, jobs, DB) sin Redis

5\) DDL SQL + índices

6\) Diseño UI (tokens + wireframes)

Recién después:

7\) Implementación por etapas en un repo (con plan de commits)

8\) Testing básico (unit/integration donde aplique)

9\) Checklist SEO (CWV, sitemap, robots, schema, canonicals)



\## 12) Modo de trabajo del agente (obligatorio)

\- Primero: proponé un plan de 8–12 pasos y lista de archivos que tocarías.

\- Luego: esperá mi “OK” antes de tocar el repo.

\- Cada vez que termines una etapa, entregá:

&nbsp; - resumen

&nbsp; - decisiones tomadas

&nbsp; - riesgos

&nbsp; - próximos pasos

\- Si falta información, hacé preguntas puntuales (máx 12 al inicio; luego solo las imprescindibles).



\## 13) Preguntas iniciales que debés hacerme (máximo 12)

(Generá tus propias preguntas, pero deben cubrir: dominio/nombre, proveedor de datos, hosting, idioma, monetización, alcance de temporadas/histórico, y si hay prioridades tipo Boca/River.)



---



\### START

1\) Pedime acceso/ubicación de la carpeta `keywords/` (o confirmá si ya la ves).

2\) Ejecutá el research y volvé con entregables 1–6 en el orden indicado.

