# Entregable 3: Sitemap Priorizado — futradar.com.ar

> Fecha: 2026-03-01
> Basado en: keyword analysis (19,228 kw), SERP research (25 kw), competitor analysis (4 competidores), API-Football v3 verificada

---

## Resumen Ejecutivo

**37 templates de URL** que generan **~1,200-2,500 páginas** cubriendo **~63M búsquedas/mes** con 99% competencia baja.

### Competiciones cubiertas

| ID API | Competición | Tipo páginas | Equipos con página |
|--------|-------------|-------------|-------------------|
| 128 | Liga Profesional Argentina | Ricas (stats, lineups, goleadores) | 30 |
| 129 | Primera Nacional | Simples (fixture, tabla, eventos) | 36 |
| 130 | Copa Argentina | Simples (fixture, eventos) | Solo en contexto partido |
| 517 | Trofeo de Campeones | Simples (fixture, eventos) | Solo en contexto partido |
| 1 | Mundial 2026 | Ricas (cuando arranque) | Solo en contexto partido |

### Prioridades de lanzamiento

| Tier | Templates | Páginas | Vol. mensual | Timeline |
|------|-----------|---------|-------------|----------|
| P0: Core | 12 | ~80 | ~55M | Marzo-Abril |
| P1: Partidos + Fixture | 8 | ~500-1,500 | ~5M | Abril |
| P2: Profundidad | 9 | ~200-500 | ~2M | Abril-Mayo |
| P3: Mundial | 5 | ~60-100 | ~1M+ (pico junio) | Mayo |
| P4: Historial + Stats | 3 | ~100-300 | ~500K | Post-Mundial |

---

## TIER P0: CORE — Lanzar primero (~55M búsquedas/mes)

Estas páginas capturan el 87% del volumen total. Son la razón de existir del sitio.

---

### T01. Home `/`

**Volumen capturado:** Tráfico directo + branded
**Rendering:** SSR (revalida cada 60s)

| Campo | Valor |
|-------|-------|
| Title | `Fútbol Argentino Hoy: Resultados, Posiciones y Fixture - FutRadar` |
| H1 | `Fútbol Argentino Hoy` |
| Módulos | 1) Partidos en vivo (si hay) 2) Partidos de hoy 3) Tabla LP resumida (top 5 + posición de Boca/River) 4) Tabla PN resumida 5) Próximos partidos destacados 6) Últimos resultados |
| Schema | `WebSite` + `SearchAction` + `BreadcrumbList` |
| API endpoints | `fixtures?date=today`, `standings?league=128`, `standings?league=129` |

---

### T02. Hoy `/hoy`

**Volumen capturado:** ~17M/mes — "boca hoy" (5M), "river hoy" (5M), "futbol argentino hoy" (500K), "racing hoy" (500K), etc.
**Rendering:** SSR (revalida cada 60s)

| Campo | Valor |
|-------|-------|
| Title | `Partidos de Hoy Fútbol Argentino: Horarios, Resultados en Vivo - FutRadar` |
| H1 | `Partidos de Hoy` |
| Módulos | 1) Filtro por competición (LP / PN / CA / Todos) 2) Partidos en vivo con marcador actualizado 3) Partidos terminados hoy 4) Próximos partidos de hoy con horario y cancha 5) "Mañana" preview |
| Schema | `SportsEvent` por cada partido del día |
| API endpoints | `fixtures?date=today&league=128,129,130` |
| Canonical | `/hoy` (no `/hoy/liga-profesional/`) — una sola página con filtros client-side |

---

### T03. En Vivo `/en-vivo`

**Volumen capturado:** ~4.9M/mes — "en vivo" cluster
**Rendering:** SSR (revalida cada 30s durante partidos, cada 5min sin partidos)

| Campo | Valor |
|-------|-------|
| Title | `Fútbol Argentino en Vivo: Marcadores y Minuto a Minuto - FutRadar` |
| H1 | `En Vivo` |
| Módulos | 1) Lista de partidos en curso con marcador en tiempo real 2) Eventos recientes (último gol, última tarjeta) 3) Si no hay partidos: "Próximo partido en X horas" con countdown 4) Mini-tabla de posiciones actualizada |
| Schema | `SportsEvent` con `eventStatus: EventInProgress` |
| API endpoints | `fixtures?live=all` (filtrado por ligas argentinas) |
| Nota | Cuando no hay partidos en vivo, mostrar contenido útil (no página vacía) |

---

### T04. Tabla Liga Profesional `/liga-profesional/tabla`

**Volumen capturado:** ~6.3M/mes — "posiciones de primera division" (5M), "tabla de posiciones liga argentina" (500K), variantes (50K c/u)
**Rendering:** ISR (revalida cada 30min)

| Campo | Valor |
|-------|-------|
| Title | `Tabla de Posiciones Liga Profesional Argentina 2026 - FutRadar` |
| H1 | `Posiciones Liga Profesional 2026` |
| Módulos | 1) Tabs: Grupo A / Grupo B / Tabla Anual / Promedios 2) Tabla completa con: Pos, Escudo, Equipo, PJ, G, E, P, GF, GC, DIF, PTS, Últimos 5 3) Zona de clasificación (Libertadores/Sudamericana) destacada con color 4) Zona de descenso destacada con color 5) Leyenda de clasificación 6) "Actualizado hace X minutos" |
| Schema | `Table` + `BreadcrumbList` |
| API endpoints | `standings?league=128&season=2026` (devuelve las 4 tablas) |
| Internal links | Cada equipo linkea a `/equipos/[slug]`, cada fila tiene link a `/cuando-juega/[slug]` |

---

### T05. Tabla Anual `/liga-profesional/tabla-anual`

**Volumen capturado:** ~100K/mes — "tabla anual liga argentina" (50K), "tabla anual futbol argentino" (50K)
**Oportunidad SERP:** Solo Canchallena tiene página dedicada. Gap enorme.
**Rendering:** ISR (revalida cada 30min)

| Campo | Valor |
|-------|-------|
| Title | `Tabla Anual Liga Argentina 2026: Clasificación a Copas Internacionales - FutRadar` |
| H1 | `Tabla Anual 2026` |
| Módulos | 1) Tabla anual completa (30 equipos) 2) Zonas marcadas: Libertadores (verde), Sudamericana (azul), Descenso (rojo) 3) Explicación breve de cómo se clasifica a copas 4) Comparativa con tabla anual del año anterior |
| Schema | `Table` + `BreadcrumbList` + `FAQPage` (preguntas sobre clasificación) |
| API endpoints | Tabla 3 de `standings?league=128&season=2026` (ya viene como "Anual 2026") |
| SEO note | Contenido diferenciado vs /tabla — incluir texto explicativo sobre sistema de clasificación |

---

### T06. Promedios `/promedios/liga-profesional`

**Volumen capturado:** ~166K/mes — "promedios liga argentina" (50K), "promedio del futbol argentino" (50K), variantes
**Oportunidad SERP:** Solo Promiedos y PromediosInfo. FUERTE oportunidad — concepto 100% argentino que internacionales ignoran.
**Rendering:** ISR (revalida cada 30min)

| Campo | Valor |
|-------|-------|
| Title | `Promedios Liga Profesional Argentina 2026 - Tabla de Descenso Actualizada - FutRadar` |
| H1 | `Promedios Liga Profesional 2026` |
| Módulos | 1) Tabla de promedios completa (30 equipos): PTS totales, PJ totales, Promedio, zona de descenso 2) Zona roja de descenso destacada 3) Simulador: "¿Cuántos puntos necesita [equipo] para salvarse?" (futuro) 4) Explicación del sistema de promedios 5) "Actualizado hace X minutos" |
| Schema | `Table` + `FAQPage` (cómo funciona el descenso) + `BreadcrumbList` |
| API endpoints | Tabla 4 de `standings?league=128&season=2026` (ya viene como "Promedios 2026") |
| SEO note | Página con mayor potencial de diferenciación. Flashscore/ESPN no tienen esto. |

---

### T07. Tabla Primera Nacional `/primera-nacional/tabla`

**Volumen capturado:** ~600K/mes — "posiciones primera nacional" (500K), "tabla primera nacional" (50K), "b nacional posiciones" (50K)
**Oportunidad SERP:** Muy desatendida por sitios grandes.
**Rendering:** ISR (revalida cada 30min)

| Campo | Valor |
|-------|-------|
| Title | `Tabla de Posiciones Primera Nacional 2026 - FutRadar` |
| H1 | `Posiciones Primera Nacional 2026` |
| Módulos | 1) Tabs: Grupo 1 / Grupo 2 2) Tabla completa por grupo (18 equipos c/u) 3) Zona de ascenso/reducido destacada 4) Leyenda |
| Schema | `Table` + `BreadcrumbList` |
| API endpoints | `standings?league=129&season=2026` |

---

### T08. Equipo (template) `/equipos/[slug]`

**Volumen capturado:** ~14.8M/mes — "boca juniors" (5M), "club atletico boca juniors" (500K), cada equipo tiene su volumen
**Páginas generadas:** 66 (30 LP + 36 PN)
**Rendering:** ISR (revalida cada 15min)

| Campo | Valor |
|-------|-------|
| Title | `[Equipo] Hoy: Próximo Partido, Posiciones y Resultados - FutRadar` |
| H1 | `[Equipo]` |
| Módulos | 1) Header: escudo, nombre, estadio, competición actual 2) **Próximo partido** (fecha, hora, rival, cancha) — responde "cuando juega [equipo]" y "[equipo] hoy" 3) **Último resultado** con marcador y eventos principales 4) **Posición en tabla** (extracto de la tabla con posición resaltada) 5) **Últimos 5 partidos** (forma: G/E/P con íconos) 6) **Fixture restante** (próximos 5 partidos) 7) Links: Ver fixture completo, Ver tabla completa |
| Schema | `SportsTeam` + `BreadcrumbList` + `SportsEvent` (próximo partido) |
| API endpoints | `teams?id=[X]`, `fixtures?team=[X]&season=2026&next=5`, `fixtures?team=[X]&season=2026&last=5`, `standings?league=[X]&season=2026` |
| Slugs ejemplo | `boca-juniors`, `river-plate`, `racing-club`, `independiente`, `san-lorenzo`, `velez-sarsfield`, `estudiantes-lp`, `talleres-cordoba`, `belgrano-cordoba`, `tigre`, `huracan`, etc. |
| SEO note | Esta página responde TRES clusters a la vez: "[equipo]", "[equipo] hoy", "posiciones de [equipo]". Title incluye "Hoy" para capturar el cluster temporal. |

---

### T09. Cuando Juega (template) `/cuando-juega/[slug]`

**Volumen capturado:** ~6.5M/mes — "cuando juega boca" (5M), "cuando juega river" (500K), "cuando juega [equipo]" (50K c/u)
**Páginas generadas:** 66
**Rendering:** ISR (revalida cada 15min)

| Campo | Valor |
|-------|-------|
| Title | `Cuándo Juega [Equipo] - Próximo Partido, Horario y Canal - FutRadar` |
| H1 | `¿Cuándo juega [Equipo]?` |
| Módulos | 1) **Próximo partido** GRANDE: fecha, hora, rival, estadio, competición, canal de TV 2) Countdown ("Faltan X días, X horas") 3) **Calendario de próximos 10 partidos** 4) **Últimos 5 resultados** 5) Sección FAQ: "¿A qué hora juega [equipo]?", "¿Por qué canal pasan el partido de [equipo]?", "¿Dónde juega [equipo] de local?" |
| Schema | `SportsEvent` (próximo partido) + `FAQPage` + `BreadcrumbList` |
| API endpoints | `fixtures?team=[X]&season=2026&next=10`, `fixtures?team=[X]&season=2026&last=5` |
| SEO note | FAQPage schema para capturar People Also Ask de Google. Responde "a que hora juega [equipo]", "en que canal juega [equipo]". |

---

### T10. Fixture Liga Profesional `/liga-profesional/fixture`

**Volumen capturado:** ~259K/mes — "fixture liga argentina" (50K), "fixture primera division" (50K), variantes
**Rendering:** ISR (revalida cada 1h)

| Campo | Valor |
|-------|-------|
| Title | `Fixture Liga Profesional Argentina 2026: Fechas, Horarios y Resultados - FutRadar` |
| H1 | `Fixture Liga Profesional 2026` |
| Módulos | 1) Selector de fecha/jornada (1 a N) 2) Vista de la fecha actual/próxima por defecto 3) Cada partido: equipos + escudos + hora/resultado + estadio 4) Resultados de fechas pasadas colapsados |
| Schema | `BreadcrumbList` |
| API endpoints | `fixtures?league=128&season=2026` |

---

### T11. Fixture Primera Nacional `/primera-nacional/fixture`

**Volumen capturado:** ~50K/mes
**Rendering:** ISR (revalida cada 1h)

| Campo | Valor |
|-------|-------|
| Title | `Fixture Primera Nacional 2026: Fechas, Horarios y Resultados - FutRadar` |
| H1 | `Fixture Primera Nacional 2026` |
| Módulos | Igual que T10 adaptado a Primera Nacional |
| API endpoints | `fixtures?league=129&season=2026` |

---

### T12. Goleadores Liga Profesional `/liga-profesional/goleadores`

**Volumen capturado:** ~18K/mes — "goleadores liga argentina", "tabla goleadores liga argentina"
**Oportunidad SERP:** Baja barrera de entrada, sitios chicos rankean.
**Rendering:** ISR (revalida cada 1h)

| Campo | Valor |
|-------|-------|
| Title | `Goleadores Liga Profesional Argentina 2026 - Tabla de Máximos Anotadores - FutRadar` |
| H1 | `Goleadores Liga Profesional 2026` |
| Módulos | 1) Tabla: posición, jugador, equipo (con escudo), goles, PJ, promedio de gol 2) Top 3 destacados con foto |
| Schema | `Table` + `BreadcrumbList` |
| API endpoints | `players/topscorers?league=128&season=2026` |

---

## TIER P1: PARTIDOS + FIXTURE DETALLADO (~5M búsquedas/mes)

---

### T13. Partido (template) `/partido/[id]`

**Volumen capturado:** ~5.3M/mes — "partido de boca" (500K), "boca junior vs racing club" (500K), cientos de variantes
**Páginas generadas:** ~400/temporada LP + ~540 PN + ~100 CA + históricas = ~1,000-7,000
**Rendering:** ISR (revalida cada 5min si live, cada 24h si finalizado)

| Campo | Valor |
|-------|-------|
| Title (pre-partido) | `[Equipo1] vs [Equipo2]: Horario, Formaciones y Pronóstico - FutRadar` |
| Title (post-partido) | `[Equipo1] [G1] - [G2] [Equipo2]: Resumen y Estadísticas - FutRadar` |
| H1 | `[Equipo1] vs [Equipo2]` / `[Equipo1] [G1] - [G2] [Equipo2]` |
| Módulos LP (rica) | 1) Header: equipos + marcador + fecha + competición + jornada 2) **Eventos** (timeline): goles, tarjetas, sustituciones, VAR 3) **Estadísticas** (barras comparativas): posesión, tiros, corners, pases, etc. 4) **Formación** (visual): alineaciones con formación táctica 5) **Suplentes** 6) Árbitro, estadio 7) Posición de ambos en la tabla 8) "Actualizado hace X min" si en vivo |
| Módulos PN (simple) | 1) Header + marcador 2) Eventos (goles, tarjetas) 3) Sin estadísticas ni formación (API no provee) 4) Árbitro (si disponible), estadio |
| Schema | `SportsEvent` completo (teams, startDate, location, result) |
| API endpoints | `fixtures?id=[X]` (trae todo: events, lineups, statistics) |
| URL note | Usar ID numérico de API-Football. Slug SEO para canonical: `/partido/1491926-boca-juniors-vs-gimnasia-m` |

---

### T14. Fecha/Jornada LP (template) `/liga-profesional/fecha-[N]`

**Páginas generadas:** ~27 por temporada
**Rendering:** ISR

| Campo | Valor |
|-------|-------|
| Title | `Fecha [N] Liga Profesional 2026: Resultados y Partidos - FutRadar` |
| H1 | `Fecha [N] - Liga Profesional 2026` |
| Módulos | 1) Todos los partidos de la fecha con resultado/horario 2) Link a cada partido individual 3) Mini-tabla post-fecha |
| API endpoints | `fixtures?league=128&season=2026&round=Regular Season - [N]` |

---

### T15. Fecha/Jornada PN (template) `/primera-nacional/fecha-[N]`

**Páginas generadas:** ~30+ por temporada
**Rendering:** ISR
Igual que T14 adaptado a Primera Nacional.

---

### T16. Copa Argentina `/copa-argentina`

**Volumen capturado:** ~115K/mes
**Rendering:** ISR (revalida cada 1h)

| Campo | Valor |
|-------|-------|
| Title | `Copa Argentina 2026: Fixture, Resultados y Cuadro - FutRadar` |
| H1 | `Copa Argentina 2026` |
| Módulos | 1) Cuadro/bracket visual por rondas (32avos, 16avos, 8vos, 4tos, semi, final) 2) Resultados por ronda 3) Próximos partidos |
| Schema | `BreadcrumbList` |
| API endpoints | `fixtures?league=130&season=2026` (agrupa por round) |

---

### T17. Trofeo de Campeones `/trofeo-de-campeones`

**Rendering:** ISR

| Campo | Valor |
|-------|-------|
| Title | `Trofeo de Campeones 2026: Fecha, Equipos y Resultado - FutRadar` |
| H1 | `Trofeo de Campeones 2026` |
| Módulos | 1) Partido (cuando se defina/juegue) 2) Historial de ediciones anteriores |
| API endpoints | `fixtures?league=517&season=2026` |

---

### T18. Resultados `/resultados`

**Volumen capturado:** ~260K/mes
**Rendering:** SSR (revalida cada 60s)

| Campo | Valor |
|-------|-------|
| Title | `Resultados Fútbol Argentino: Últimos Partidos y Marcadores - FutRadar` |
| H1 | `Resultados` |
| Módulos | 1) Filtro por competición 2) Resultados de hoy 3) Resultados de ayer 4) Resultados últimos 7 días agrupados por fecha |
| API endpoints | `fixtures?league=128&season=2026&from=...&to=...` |

---

### T19. Resultados por competición `/resultados/[competicion]`

**Páginas:** 3 (liga-profesional, primera-nacional, copa-argentina)
**Rendering:** ISR

| Campo | Valor |
|-------|-------|
| Title | `Resultados [Competición] 2026 - FutRadar` |
| H1 | `Resultados [Competición] 2026` |
| Módulos | Resultados de la competición por fecha/jornada |

---

### T20. Hub Liga Profesional `/liga-profesional`

**Rendering:** ISR (revalida cada 30min)

| Campo | Valor |
|-------|-------|
| Title | `Liga Profesional Argentina 2026: Posiciones, Fixture y Resultados - FutRadar` |
| H1 | `Liga Profesional Argentina 2026` |
| Módulos | 1) Tabla resumida (top 5 por grupo) 2) Próxima fecha 3) Últimos resultados 4) Goleadores (top 5) 5) Links a: tabla completa, fixture, goleadores, promedios |
| Schema | `SportsOrganization` + `BreadcrumbList` |

---

### T21. Hub Primera Nacional `/primera-nacional`

Igual que T20 adaptado (sin goleadores porque API no provee).

---

## TIER P2: PROFUNDIDAD (~2M búsquedas/mes)

---

### T22. Plantel (template) `/equipos/[slug]/plantel`

**Páginas generadas:** 30 (solo LP — tienen lineups completos)
**Rendering:** ISR (revalida cada 24h)

| Campo | Valor |
|-------|-------|
| Title | `Plantel [Equipo] 2026: Jugadores, DT y Formación - FutRadar` |
| H1 | `Plantel [Equipo] 2026` |
| Módulos | 1) DT 2) Tabla de jugadores: nombre, posición, número, partidos, goles, tarjetas 3) Agrupado por posición (Arqueros, Defensores, Mediocampistas, Delanteros) |
| API endpoints | `players/squads?team=[X]`, `players?team=[X]&season=2026&league=128` |

---

### T23. Fixture del equipo (template) `/equipos/[slug]/fixture`

**Páginas generadas:** 66
**Rendering:** ISR

| Campo | Valor |
|-------|-------|
| Title | `Fixture [Equipo] 2026: Calendario Completo de Partidos - FutRadar` |
| H1 | `Fixture [Equipo] 2026` |
| Módulos | 1) Lista cronológica de TODOS los partidos (jugados + pendientes) 2) Resultado o "Próximo" 3) Competición de cada partido |
| API endpoints | `fixtures?team=[X]&season=2026` |

---

### T24. Resultados del equipo (template) `/equipos/[slug]/resultados`

**Páginas generadas:** 66
**Rendering:** ISR

| Campo | Valor |
|-------|-------|
| Title | `Resultados [Equipo] 2026: Todos los Partidos y Marcadores - FutRadar` |
| H1 | `Resultados [Equipo] 2026` |
| Módulos | Últimos partidos jugados con resultado, goleadores, tarjetas rojas |
| API endpoints | `fixtures?team=[X]&season=2026&status=FT` |

---

### T25. Directorio de equipos `/equipos`

**Rendering:** SSG

| Campo | Valor |
|-------|-------|
| Title | `Equipos del Fútbol Argentino: Liga Profesional y Primera Nacional - FutRadar` |
| H1 | `Equipos` |
| Módulos | 1) Sección LP: 30 equipos con escudo + nombre + link 2) Sección PN: 36 equipos con escudo + nombre + link |

---

### T26. Hub de posiciones `/posiciones`

**Rendering:** ISR

| Campo | Valor |
|-------|-------|
| Title | `Posiciones Fútbol Argentino 2026: Liga Profesional y Primera Nacional - FutRadar` |
| H1 | `Posiciones` |
| Módulos | 1) Tabla LP resumida (top 8 por grupo) con link "Ver completa" 2) Tabla PN resumida con link "Ver completa" 3) Link a tabla anual, promedios |

---

### T27. Hub de promedios `/promedios`

**Rendering:** ISR

| Campo | Valor |
|-------|-------|
| Title | `Promedios Fútbol Argentino 2026 - Tabla de Descenso - FutRadar` |
| H1 | `Promedios del Fútbol Argentino` |
| Módulos | 1) Promedios LP (resumen, link a completo) 2) Explicación del sistema 3) FAQ sobre el descenso |

---

### T28. Goleadores Copa Argentina `/copa-argentina/goleadores`

**Rendering:** ISR

| Campo | Valor |
|-------|-------|
| Title | `Goleadores Copa Argentina 2026 - FutRadar` |
| H1 | `Goleadores Copa Argentina 2026` |
| API endpoints | `players/topscorers?league=130&season=2026` |

---

### T29. Hub de fixture `/fixture`

**Rendering:** ISR

| Campo | Valor |
|-------|-------|
| Title | `Fixture Fútbol Argentino 2026: Liga Profesional, Primera Nacional y Copa Argentina - FutRadar` |
| H1 | `Fixture` |
| Módulos | Próxima fecha de cada competición con links a fixture completo |

---

## TIER P3: MUNDIAL 2026 (~1M+ búsquedas/mes, PICO en junio)

---

### T30. Hub Mundial `/mundial-2026`

**Rendering:** ISR

| Campo | Valor |
|-------|-------|
| Title | `Mundial 2026: Fixture, Grupos, Resultados y Partidos de Argentina - FutRadar` |
| H1 | `Mundial 2026` |
| Módulos | 1) Partidos de Argentina destacados 2) Tabla de grupos (Argentina en Grupo X) 3) Próximos partidos del día 4) Bracket de eliminatorias (cuando arranque) |
| Schema | `SportsEvent` por cada partido |
| API endpoints | `fixtures?league=1&season=2026`, `standings?league=1&season=2026` |

---

### T31. Grupos Mundial `/mundial-2026/grupos`

**Rendering:** ISR

| Campo | Valor |
|-------|-------|
| Title | `Grupos Mundial 2026: Tablas de Posiciones y Clasificación - FutRadar` |
| H1 | `Grupos Mundial 2026` |
| Módulos | Tabla de cada grupo (12 grupos en Mundial 2026 con 48 selecciones) |

---

### T32. Fixture Mundial `/mundial-2026/fixture`

**Rendering:** ISR

| Campo | Valor |
|-------|-------|
| Title | `Fixture Mundial 2026: Calendario Completo de Partidos - FutRadar` |
| H1 | `Fixture Mundial 2026` |
| Módulos | Todos los partidos por fecha de grupo + eliminatorias |

---

### T33. Partido Mundial (template) `/mundial-2026/partido/[id]`

**Páginas generadas:** ~54 fase grupos + ~32 eliminatorias = ~86
**Rendering:** ISR (5min si live, 24h si terminado)

Misma estructura que T13 (partido), adaptado al contexto mundial.

---

### T34. Cuando Juega Argentina `/cuando-juega/argentina`

**Volumen capturado:** ~50K/mes — "cuando juega argentina", "proximo partido de argentina"
**Rendering:** ISR

| Campo | Valor |
|-------|-------|
| Title | `Cuándo Juega Argentina en el Mundial 2026 - Horario y Canal - FutRadar` |
| H1 | `¿Cuándo juega Argentina?` |
| Módulos | 1) Próximo partido de Argentina 2) Calendario completo de Argentina en el mundial 3) Resultados previos 4) FAQ |
| Schema | `SportsEvent` + `FAQPage` |
| API endpoints | `fixtures?league=1&season=2026` (filtrado por Argentina, team id=26) |

---

## TIER P4: HISTORIAL + ESTADÍSTICAS (~500K búsquedas/mes)

---

### T35. Historial H2H (template) `/historial/[slug1]-vs-[slug2]`

**Volumen capturado:** ~382K/mes — "historial boca river" (50K), "clasico river boca" (50K), variantes
**Páginas generadas:** ~100 (combinaciones principales entre los 30 equipos LP)
**Oportunidad SERP:** Wikipedia domina con contenido estático. Página dinámica + actualizada = ventaja.
**Rendering:** ISR (revalida cada 24h)

| Campo | Valor |
|-------|-------|
| Title | `Historial [Equipo1] vs [Equipo2]: Todos los Resultados y Estadísticas - FutRadar` |
| H1 | `[Equipo1] vs [Equipo2] - Historial` |
| Módulos | 1) Resumen: partidos jugados, victorias c/u, empates, goles 2) Últimos 10 enfrentamientos 3) Lista completa de partidos entre ambos (desde 2020) 4) Stats: goles por equipo, mayor goleada, rachas |
| Schema | `FAQPage` + `BreadcrumbList` |
| API endpoints | `fixtures/headtohead?h2h=[team1_id]-[team2_id]` |
| Prioridad de creación | Primero: Boca-River, Boca-Independiente, River-Racing, River-San Lorenzo, clásicos principales |

---

### T36. Estadísticas (hub) `/estadisticas`

**Volumen capturado:** ~112K/mes
**Rendering:** ISR

| Campo | Valor |
|-------|-------|
| Title | `Estadísticas Fútbol Argentino: Rankings y Datos - FutRadar` |
| H1 | `Estadísticas` |
| Módulos | 1) Links a goleadores por liga 2) Links a historiales más buscados 3) Datos curiosos generados desde la DB |

---

### T37. Páginas estáticas SEO/EEAT

**Rendering:** SSG

| URL | Title | Propósito |
|-----|-------|-----------|
| `/fuentes` | `Fuentes de Datos - FutRadar` | Transparencia: de dónde vienen los datos (API-Football, AFA) |
| `/metodologia` | `Metodología - FutRadar` | Cómo calculamos promedios, métricas (futuro: ELO) |
| `/sobre-nosotros` | `Sobre FutRadar - Portal de Fútbol Argentino` | EEAT: quiénes somos |

---

## Resumen de Templates

| # | Template | URL Pattern | Páginas | Tier |
|---|----------|------------|---------|------|
| T01 | Home | `/` | 1 | P0 |
| T02 | Hoy | `/hoy` | 1 | P0 |
| T03 | En Vivo | `/en-vivo` | 1 | P0 |
| T04 | Tabla LP | `/liga-profesional/tabla` | 1 | P0 |
| T05 | Tabla Anual | `/liga-profesional/tabla-anual` | 1 | P0 |
| T06 | Promedios LP | `/promedios/liga-profesional` | 1 | P0 |
| T07 | Tabla PN | `/primera-nacional/tabla` | 1 | P0 |
| T08 | Equipo | `/equipos/[slug]` | 66 | P0 |
| T09 | Cuando Juega | `/cuando-juega/[slug]` | 66 | P0 |
| T10 | Fixture LP | `/liga-profesional/fixture` | 1 | P0 |
| T11 | Fixture PN | `/primera-nacional/fixture` | 1 | P0 |
| T12 | Goleadores LP | `/liga-profesional/goleadores` | 1 | P0 |
| T13 | Partido | `/partido/[id]` | ~1,000+ | P1 |
| T14 | Fecha LP | `/liga-profesional/fecha-[N]` | ~27 | P1 |
| T15 | Fecha PN | `/primera-nacional/fecha-[N]` | ~30 | P1 |
| T16 | Copa Argentina | `/copa-argentina` | 1 | P1 |
| T17 | Trofeo Campeones | `/trofeo-de-campeones` | 1 | P1 |
| T18 | Resultados | `/resultados` | 1 | P1 |
| T19 | Resultados x comp | `/resultados/[comp]` | 3 | P1 |
| T20 | Hub LP | `/liga-profesional` | 1 | P1 |
| T21 | Hub PN | `/primera-nacional` | 1 | P1 |
| T22 | Plantel | `/equipos/[slug]/plantel` | 30 | P2 |
| T23 | Fixture equipo | `/equipos/[slug]/fixture` | 66 | P2 |
| T24 | Resultados equipo | `/equipos/[slug]/resultados` | 66 | P2 |
| T25 | Dir. equipos | `/equipos` | 1 | P2 |
| T26 | Hub posiciones | `/posiciones` | 1 | P2 |
| T27 | Hub promedios | `/promedios` | 1 | P2 |
| T28 | Goleadores CA | `/copa-argentina/goleadores` | 1 | P2 |
| T29 | Hub fixture | `/fixture` | 1 | P2 |
| T30 | Hub Mundial | `/mundial-2026` | 1 | P3 |
| T31 | Grupos Mundial | `/mundial-2026/grupos` | 1 | P3 |
| T32 | Fixture Mundial | `/mundial-2026/fixture` | 1 | P3 |
| T33 | Partido Mundial | `/mundial-2026/partido/[id]` | ~86 | P3 |
| T34 | Cuando juega ARG | `/cuando-juega/argentina` | 1 | P3 |
| T35 | Historial H2H | `/historial/[s1]-vs-[s2]` | ~100 | P4 |
| T36 | Hub estadísticas | `/estadisticas` | 1 | P4 |
| T37 | Páginas EEAT | `/fuentes`, `/metodologia`, `/sobre-nosotros` | 3 | P4 |
| | **TOTAL** | | **~1,660+** | |

---

## Sitemaps XML

```
/sitemap-index.xml
  ├── /sitemap-pages.xml          (páginas estáticas: home, hoy, tablas, hubs, EEAT)
  ├── /sitemap-equipos.xml        (66 páginas de equipos + sub-páginas)
  ├── /sitemap-cuando-juega.xml   (66 páginas cuando-juega)
  ├── /sitemap-partidos.xml       (fixtures últimos 90 días + próximos 30 días)
  ├── /sitemap-fechas.xml         (páginas de fecha/jornada)
  ├── /sitemap-historial.xml      (páginas H2H)
  └── /sitemap-mundial.xml        (todo Mundial 2026)
```

Cada sitemap se regenera automáticamente:
- `sitemap-partidos.xml`: diario (agregar nuevos partidos, remover >90 días)
- Resto: semanal o cuando hay cambios

---

## Rendering Strategy

| Tipo | Estrategia | Páginas |
|------|-----------|---------|
| **SSR** | Server-side en cada request | `/hoy`, `/en-vivo`, `/resultados`, `/` |
| **ISR** | Incremental Static Regen | Tablas, fixture, equipos, partidos, mundial |
| **SSG** | Static Generation (build) | `/equipos`, `/fuentes`, `/metodologia`, `/sobre-nosotros` |

Revalidación ISR:
- Partidos en vivo: 30-60s
- Tablas/standings: 30min
- Equipos: 15min
- Fixture: 1h
- Partidos finalizados: 24h
- Historial: 24h

---

## Breadcrumb Structure

```
Home > Liga Profesional > Tabla
Home > Liga Profesional > Fixture > Fecha 8
Home > Liga Profesional > Goleadores
Home > Primera Nacional > Tabla
Home > Equipos > Boca Juniors
Home > Equipos > Boca Juniors > Plantel
Home > Equipos > Boca Juniors > Fixture
Home > Cuando Juega > Boca Juniors
Home > Partido > Boca Juniors vs Gimnasia M.
Home > Promedios > Liga Profesional
Home > Copa Argentina
Home > Mundial 2026 > Grupos
Home > Mundial 2026 > Partido > Argentina vs Algeria
Home > Historial > Boca Juniors vs River Plate
Home > Resultados > Liga Profesional
```

---

## Internal Linking Strategy

### Links desde cada tipo de página:

**Tabla de posiciones** → cada equipo linkea a `/equipos/[slug]` y `/cuando-juega/[slug]`
**Página de equipo** → linkea a tabla de su liga, fixture, cuando juega, últimos partidos
**Cuando juega** → linkea a página del equipo, al partido específico, a la tabla
**Partido** → linkea a ambos equipos, a la fecha/jornada, al historial H2H, a la tabla
**Fixture/Fecha** → linkea a cada partido, a la tabla post-fecha
**Home** → linkea a hoy, en vivo, tablas, equipos principales (Boca, River)
**Goleadores** → linkea a cada jugador (futuro) y equipo
**Historial** → linkea a ambos equipos, últimos partidos entre ellos

### Sidebar/Footer global:
- Tabla LP resumida (siempre visible)
- Próximo partido destacado
- Links a: Posiciones, Fixture, Cuando Juega Boca, Cuando Juega River

---

*Fin del sitemap priorizado. Pendiente de aprobación para pasar al Entregable 4: Arquitectura.*
