# Competitor Analysis for futradar.com.ar

**Date:** 2026-02-28
**Scope:** Structure, SEO, content modules, UX/performance analysis of 4 key competitors
**Methodology:** Web fetching of public pages, web search for traffic/SEO data, robots.txt/sitemap analysis

---

## Table of Contents

1. [Promiedos (promiedos.com.ar)](#1-promiedos-promiedoscomar)
2. [Flashscore (flashscore.com.ar)](#2-flashscore-flashscorecomar)
3. [Sofascore (sofascore.com)](#3-sofascore-sofascorecom)
4. [TyC Sports (tycsports.com)](#4-tyc-sports-tycsportscom)
5. [Cross-Competitor Comparison Matrix](#5-cross-competitor-comparison-matrix)
6. [Strategic Opportunities for futradar.com.ar](#6-strategic-opportunities-for-futradarcomar)
7. [Sources & Data Provenance](#7-sources--data-provenance)

---

## 1. Promiedos (promiedos.com.ar)

**Category:** Argentine football data portal (dominant local player)
**Market Position:** #1 in Soccer category; ~512K unique visitors/day; ranked #1,269 globally (SimilarWeb, Sep 2025)

### 1.1 Structure & Navigation

#### Homepage Layout (Above the Fold)
- **Header:** Promiedos logo + calendar widget ("febrero 2026") with date picker
- **Primary Module:** "Partidos de HOY" (today's matches) with a "VIVO" (live) filter toggle
- **Match Cards:** Organized by league/competition, showing team names, scores, odds, and TV broadcast info

#### Main Navigation Structure
- **Primary tabs:** "Destacado" (Featured), "Argentina", "Internacional", then country-specific sections (England, Spain, Italy, Germany, Portugal, France, Brazil, Uruguay, Paraguay, Colombia, Chile, Mexico, USA, National Teams)
- **Secondary links:** Each country expands to show league/cup options
- **Utility links:** "Calendario", "Tu opinion cuenta" (feedback)

#### League/Team/Match Organization
- Competitions grouped by: domestic leagues (Liga Profesional, Primera Nacional, Copa Argentina), international tournaments (Copa Libertadores, Champions League, World Cup)
- Matches displayed organized by league with fixture date, team names, odds, TV networks

#### URL Patterns
| Page Type | Pattern | Example |
|-----------|---------|---------|
| League page | `/league/[league-slug]/[2-letter-code]` | `/league/liga-profesional/hc` |
| Team page | `/club/[team-slug]/[2-letter-code]` | `/club/boca-juniors/bj` (inferred) |
| Homepage | `/` | Root domain |

### 1.2 SEO Technical

#### Meta Title Pattern
- **Homepage:** `PROMIEDOS - Futbol Argentino - Fixture, Posiciones, Copas`
- **League page:** `Liga Profesional Argentina - POSICIONES, RESULTADOS ESTADISTICAS EN PROMIEDOS`
- **Pattern:** `[League Name] - [KEY DATA TYPES] EN PROMIEDOS` (uses uppercase for keywords)

#### Schema.org Markup
- No specific SportsEvent or SportsTeam schema detected from external analysis
- Opportunity: structured data appears minimal or absent

#### Robots.txt / Sitemap
- robots.txt returned 404 (not found as of 2026-02-28)
- No sitemap.xml reference detected
- **Assessment:** Major SEO gap -- no robots.txt or discoverable sitemap

#### URL Structure
- Clean, slug-based URLs with 2-letter league/team codes
- Relatively flat hierarchy: `/league/[name]/[code]`
- No date components in URLs
- No language prefixes (Spanish-only site)

#### Technology Stack
- Web server: LiteSpeed (HTTP/3 support)
- Frontend: jQuery, jQuery CDN
- Analytics: Google Analytics, Google AdSense
- 37 technologies across 14 categories (BuiltWith)
- Performance: Desktop speed index 63, mobile speed index 66 (moderate)
- Average load time: 236ms (fast server response)

### 1.3 Content Modules

#### League Page Modules
1. **Standings Tables** -- Zone-based format (Zona A / Zona B), Annual Averages table (Promedios for relegation), Annual Overall Table (Tabla Anual)
2. **Fixtures by Matchday** -- Organized by "Fecha" (round), showing completed results and upcoming matches
3. **Top Scorers** -- Goals leaders table with top 6 visible, expandable

#### Data Points Per Match
- Team names and abbreviations
- Final scores and match status (live/finished/scheduled)
- Goal scorers with minute timestamps
- Red card records
- Match start times
- Win/loss/draw indicators

#### Standings Table Columns
- Position, Team, PTS (points), J (games played), G (wins), E (draws), P (losses), Gol (goals), +/- (goal difference), Last 5 Results (form trend)

#### Live State Handling
- "VIVO" filter button on homepage to show only live matches
- Real-time score updates within match cards

### 1.4 Performance & UX

#### Strengths
- **Fast server response** (236ms average) thanks to LiteSpeed
- **Argentine-first focus** -- deep coverage of all Argentine divisions including lower leagues
- **Promedios (relegation averages)** -- unique and essential feature for Argentine football fans
- **Simple, data-dense layout** -- minimal distractions, focused on numbers
- **Massive direct traffic** (87.92% direct, 5.96% Google) -- strong brand loyalty
- **Mobile app** available (4.6/5 rating on Google Play, 5K+ ratings)

#### Weaknesses
- **Dated visual design** -- text-heavy, minimal modern UI elements
- **Missing robots.txt and sitemap** -- major SEO technical gap
- **Limited structured data** -- missing schema.org markup
- **App complaints** -- recent version update received negative feedback ("very bad, not recommended")
- **Push notification issues** reported by users
- **No advanced stats** -- no xG, heatmaps, or player-level analytics
- **Ad-dependent revenue** -- Google AdSense is primary monetization (~$745/day estimated)

---

## 2. Flashscore (flashscore.com.ar)

**Category:** International live scores platform (Argentine localization)
**Market Position:** 2.76M visits (Argentina-specific domain); parent flashscore.com is a top-5 global sports score site

### 2.1 Structure & Navigation

#### Homepage Layout (Above the Fold)
- **Header:** Primary links for "Resultados" (Results) and "Noticias" (News)
- **Sport Selector:** Football as default, expandable to 30+ sports
- **User Authentication:** "Conectar" (Login) button
- **Quick Access:** Favorites, "Mis Equipos" (My Teams) sections
- **Pinned Leagues:** "Ligas Fijadas" showing 14 pinned tournaments as shortcuts

#### Main Navigation Structure
- **Hierarchical:** Sport > Country/Region > League/Tournament > Match detail
- **Sports supported:** Football, Tennis, Basketball, Hockey, and 30+ others
- **Countries:** Argentina, Spain, England, Brazil, etc.
- **Tabs per league:** Resumen (Summary), Cuotas (Odds), Noticias (News), Resultados (Results), Partidos (Matches), Clasificacion (Standings), Archivo (Archive)

#### URL Patterns
| Page Type | Pattern | Example |
|-----------|---------|---------|
| League page | `/futbol/[country]/[league-slug]/` | `/futbol/argentina/liga-profesional/` |
| Standings | `/futbol/[country]/[league-slug]/clasificacion/` | `/futbol/argentina/liga-profesional/clasificacion/` |
| Results | `/futbol/[country]/[league-slug]/resultados/` | `/futbol/argentina/liga-profesional/resultados/` |
| Fixtures | `/futbol/[country]/[league-slug]/partidos/` | Follows pattern |
| Odds | `/futbol/[country]/[league-slug]/cuotas/` | Follows pattern |
| Match detail | `/partido/[match-id]/` | `/partido/[alphanumeric-id]/` |

### 2.2 SEO Technical

#### Meta Title Pattern
- **Homepage:** `Torneo Betano, Resultados de futbol en vivo, resultados en vivo | Flashscore.com.ar`
- **League page:** `Resultados en vivo de Liga Profesional 2026, resultados, Futbol Argentina - Flashscore`
- **Standings:** `Clasificacion Liga Profesional - Futbol/Argentina`
- **Pattern:** `[Content Type] [League Name] [Year] - [Sport] [Country] - Flashscore`

#### Schema.org Markup
- No specific SportsEvent schema confirmed from external analysis
- AJAX-heavy site (dynamic content loading) may limit schema implementation

#### Robots.txt (fetched 2026-02-28)
```
Sitemap: https://www.flashscore.com.ar/sitemap.xml

User-agent: *
Disallow: /clasificacion/
Disallow: /cuadro/
Disallow: /newsfeed/
Disallow: */x/js/browsercompatibility*.js

# Blocked AI/specialty bots (complete disallow):
# SmartViper, CCBot, Omgilibot, FacebookBot, Meta-ExternalAgent,
# Meta-ExternalFetcher, Diffbot, DuckAssistBot, AI2Bot, Bytespider,
# ImagesiftBot, cohere-ai, Timpibot, YouBot, and others

Mediapartners-Google:
Disallow: /clasificacion/
Disallow: /cuadro/
Disallow: /x/

AmazonAdBot: (no restrictions)
```

**Key insight:** Flashscore blocks `/clasificacion/` (standings) from crawling -- standings pages are NOT indexed. This is a strategic SEO gap competitors can exploit.

#### Sitemap Structure (fetched 2026-02-28)
- **Sitemap index** containing multiple category-specific sitemaps:
  - Core site pages
  - News articles and tag-based content
  - Season calendars
  - League/competition rankings
  - **Match detail pages:** 29 separate XML sitemaps (match-detail-1 through match-detail-30) -- the dominant content type
- All sitemaps share last-modified date of 2026-02-28 (synchronized daily updates)

#### URL Structure
- Clean, hierarchical: `/[sport]/[country]/[league]/[section]/`
- Consistent pattern across all sports
- Localized to Spanish (Argentine market)
- AJAX-driven content loading (potential SSR/CSR concerns)

### 2.3 Content Modules

#### League Page Modules
1. **Recent Results** -- completed matches with scores
2. **Upcoming Fixtures** -- scheduled matches ("Proximos")
3. **Tab Navigation:** Resumen, Cuotas, Noticias, Resultados, Partidos, Clasificacion, Archivo

#### Standings Page Modules (clasificacion)
- **Multiple views:** General, Home, Away, Form (overall/home/away)
- **Advanced tabs:** Over/Under stats, Streaks, HT/FT results, Top Scorers
- **Live Table** ("Tabla En Directo") -- real-time standings updates
- **Historical access:** Standings data from 2000/2001 through 2026
- **Tournament stages:** Annual Table, Averages, Apertura, Clausura

#### Match Detail Page Modules
- Live scores with real-time updates
- Shots on goal, ball possession, xG (expected goals)
- Corner stats, yellow/red cards, fouls
- Odds comparison from multiple bookmakers
- Player ratings (unique algorithm)
- Average team rating
- Player of the match
- Predicted lineups and formations
- H2H (head-to-head) stats
- Live commentary text feed
- Video highlights
- Match previews (form analysis, key players)

#### Data Points Per Match
- Team names (home/away) with logos
- Final score
- Match day/round ("Jornada 7")
- Live streaming availability indicators
- Broadcast information (TV channels)
- Bookmaker odds
- Audio commentary availability

#### Live State Handling
- Real-time score updates via AJAX (no full page reload)
- Live commentary feed
- Minute-by-minute incidents (goals, cards, substitutions)

### 2.4 Performance & UX

#### Strengths
- **Comprehensive multi-sport coverage** -- 30+ sports, global scope
- **Deep standings analytics** -- multiple views (home/away/form/over-under/streaks)
- **Rich match detail pages** -- xG, player ratings, H2H, odds, lineups
- **Historical data** -- standings going back to 2000/2001
- **Well-organized sitemap** with 29+ match detail sitemaps
- **Betting integration** -- deep odds data from Argentine bookmakers (Betano.ar, bet365)
- **Personalized experience** -- favorites, team following, custom notifications
- **App ecosystem** (iOS/Android) with robust notification system

#### Weaknesses
- **Standings pages blocked from crawling** -- `/clasificacion/` disallowed in robots.txt
- **AJAX-heavy** -- potential SEO issues with dynamic content rendering
- **Sponsor branding in title** -- "Torneo Betano" in homepage title dilutes pure football SEO
- **Generic international feel** -- lacks Argentine cultural specificity
- **Ad/betting heavy** -- prominent bookmaker integration may alienate some users
- **No relegation averages** (Promedios) -- critical for Argentine football context

---

## 3. Sofascore (sofascore.com)

**Category:** International statistics and live scores platform
**Market Position:** Global ranking ~648; 76.5% male audience; 25-34 largest age group; traffic growing 2.33% MoM

### 3.1 Structure & Navigation

#### Homepage Layout (Above the Fold)
- **Sport selector bar** at top -- switch between sports via icons
- **Trending tab** -- shortcut to most popular live matches across all sports
- **Quick Links** -- personal control panel: Notifications, Transfers, FIFA/UEFA/ATP rankings
- **Bottom navigation (mobile):** Sport, Favourites, Feed, Fantasy
- **Clean, modern design** -- minimalist with data-first approach

#### Main Navigation Structure
- **Primary:** Sport selection (Football, Basketball, Tennis, etc.)
- **Secondary:** Country/League drill-down
- **Tertiary:** Match/team/player detail
- **User features:** Favourites, Feed, Fantasy (where available)

#### URL Patterns
| Page Type | Pattern | Example |
|-----------|---------|---------|
| Tournament/League | `/tournament/football/[country]/[league-slug]/[numeric-id]` | `/tournament/football/england/premier-league/17` |
| Alt League URL | `/football/tournament/[country]/[league-slug]/[numeric-id]` | `/football/tournament/argentina/liga-profesional-de-futbol/155` |
| Team page | `/football/team/[team-slug]/[numeric-id]` | `/football/team/juventus/2687` |
| Country overview | `/football/[country]` | `/football/argentina` |
| Player page | (inferred) `/football/player/[player-slug]/[numeric-id]` | Pattern follows team convention |

**Note:** Sofascore uses numeric IDs appended to slugs for all entities (leagues: `/17`, teams: `/2687`, `/33`, `/48`, etc.)

### 3.2 SEO Technical

#### Meta Title Patterns
- **Homepage:** `Football Live Scores, Fixtures & Odds | Sofascore | Championship League, Premier League`
- **League page:** `Premier League 2025/2026 table, schedule & stats | Sofascore`
- **Team page:** `[Team Name] live score, schedule & player stats | Sofascore`
- **Pattern:** `[Entity] [data types] | Sofascore`

#### Robots.txt (from WebSearch data, 2026-02-28)
- **Disallowed:** Archive content from 2017-2025, image sharing directories, standings/classification pages across multiple language versions
- **Sitemaps referenced:**
  - `en_sitemap_main_index.xml.gz`
  - `en_sitemap_events_index.xml.gz`
  - `en_sitemap_players_index.xml`
- **Multi-language handling:** Blocks duplicate standings pages across 20+ language versions (Croatian, Italian, Spanish, Portuguese, German, French, Polish, Hungarian, Danish, Turkish, Dutch, Indonesian, Swedish, Serbian, Slovenian, Romanian, Norwegian, Czech, Slovak)
- **Aggressive AI bot blocking** likely in place (industry trend)

#### URL Structure
- Hierarchical with numeric entity IDs
- Multi-language support via subdirectories/subdomains
- Compressed sitemaps (.xml.gz)
- Separate sitemaps for events, players, and main pages

### 3.3 Content Modules

#### League/Tournament Page Modules
1. **Live Scores** -- real-time match updates
2. **Standings Table** -- with schedule and stats
3. **Match Schedule/Fixtures** -- upcoming matches
4. **Top Scorers** -- goal leaders
5. **Statistics** -- league-level stats

#### Team Page Modules
1. **Schedule/Fixtures** -- last 100 matches with win/draw/lose icons, plus future matches
2. **Player Stats** -- full roster with per-player stats (matches played/started, minutes, goals, cards)
3. **Standings** -- team's position in league context
4. **Last 10 matches** with detailed statistics

#### Match Detail Page Modules (Key Differentiator)
1. **Sofascore Rating** -- proprietary algorithm using 300+ statistics
2. **Attack Momentum Graph** -- real-time visualization of team pressure/attack intensity
3. **Heatmaps** -- player movement visualization
4. **ShotMap** -- shot location and outcome visualization
5. **Attribute Overview** -- player strengths in attacking, defending, creativity, technical
6. **Box Score** -- comprehensive match statistics
7. **Lineups** with formations (redesigned feature)
8. **Passing, Dribbling, and Defending Maps** -- advanced tactical visualizations
9. **Live scores with halftime/fulltime results**
10. **Goal scorers, assistants, cards, substitutions**

#### Data Points Per Match
- All standard data (scores, goal scorers, cards, substitutions)
- xG (expected goals)
- Player ratings (proprietary)
- Attack Momentum timeline
- Shot maps with xG per shot
- Heatmaps per player
- Passing networks
- Defensive action maps

#### Live State Handling
- Real-time score updates
- Live Attack Momentum graph updating in real-time
- Live player ratings updating through match
- Incident timeline (goals, cards, subs) updating live

### 3.4 Performance & UX

#### Strengths
- **Best-in-class advanced statistics** -- xG, heatmaps, attack momentum, shot maps are unmatched
- **Proprietary player ratings** (300+ data points) -- unique value proposition
- **Clean, modern UI** -- visually appealing, data-driven design
- **Strong mobile experience** -- redesigned bottom nav, trending tab, quick links
- **Deep player-level analytics** -- attribute overviews, passing/dribbling/defending maps
- **Multi-sport coverage** -- 25+ sports
- **Widgets available** for third-party embedding (B2B revenue stream)
- **Global reach** with 20+ language localizations

#### Weaknesses
- **403 errors on direct page fetches** -- aggressive bot blocking may hurt SEO discovery
- **Blocks archive content** (2017-2025) from crawling -- lost historical SEO value
- **No Argentine-specific localization** -- no .com.ar domain, no Promedios data
- **Numeric IDs in URLs** -- less readable than pure slug URLs
- **Ads in free version** -- noted as intrusive by users
- **No Argentine lower division coverage** -- focused on top leagues globally
- **Complex for casual fans** -- data density may overwhelm non-analytics users

---

## 4. TyC Sports (tycsports.com)

**Category:** Argentine sports media / TV channel portal
**Market Position:** 47.26M visits/month (Nov 2024); Domain Rating 72; 10.4K referring domains; Argentina's leading sports TV channel

### 4.1 Structure & Navigation

#### Homepage Layout
- **Header navigation** with main sports sections
- **Sidebar information panel** + main content area
- **Content-first approach** -- news/editorial content dominates above the fold
- **Sports covered:** Football, Tennis, Basketball, Motorsports, Volleyball

#### Main Navigation Structure
- **Primary:** Sports categories (Futbol, Tenis, Basquetbol, Automovilismo, Voley)
- **Secondary:** Leagues within football (Liga Profesional, La Liga, Bundesliga, Serie A, Premier League, Champions League, Europa League, Copa Libertadores, Copa Sudamericana)
- **Tertiary:** News articles, video content, live TV
- **Associated platforms:** TyC Sports Play (streaming), live TV

#### URL Patterns (inferred from search data)
| Page Type | Pattern | Example |
|-----------|---------|---------|
| Football section | `/futbol/` | `/futbol/liga-profesional` |
| News article | `/futbol/[article-slug]` | Standard CMS article URL |
| Standings | `/futbol/[league]/posiciones` | Inferred from competitor patterns |
| Live TV | Separate platform (tycsportsplay.com) | |

### 4.2 SEO Technical

#### Performance Metrics (from Accessify analysis)
- **Overall PageSpeed Score:** 23/100 (extremely poor)
- **Largest Contentful Paint:** 5.7s (score: 16/100)
- **Total Blocking Time:** 6,770ms (score: 0/100)
- **Speed Index:** 14.1s (score: 1/100)
- **First Response:** 77ms
- **Total Load Time:** 2.8s (first byte), 7.9s (full load)
- **Page Size:** 1.3MB (67% reduction possible via optimization)
- **JavaScript:** 759.6KB (56% compression potential)

#### SEO Scores
- **Accessibility Score:** 89/100
- **SEO Score:** 91/100
- **Language:** Spanish (ES) properly declared

#### Known Issues
- Missing alt attributes on images
- Insufficient color contrast
- Missing link labels
- CSS needs minification (could save 751.3KB / 87%)
- HTML language meta tag mismatch reported historically

#### Technology Stack
- CSS: Custom (bundle.tycsports.min.css), Source Sans Pro font
- JavaScript: Multiple bundles (bundle.min_np.js, 10016_tyc.2023.2.js)
- Tracking: Google Analytics, Google Tag Manager, Facebook Pixel
- Advertising: Google AdSense, Google Publisher Tags
- Static files: statics-files.tycsports.com CDN
- Fonts: Google Fonts (fonts.gstatic.com)
- 49 total HTTP requests; 43% to static file servers
- Encoding: UTF-8

#### Traffic Sources
- Direct: 52.84%
- Google (organic): 35.7%
- Search traffic: ~9.6M visits/month (Jan 2026, Semrush)
- Traffic value: $383.9K/month

### 4.3 Content Modules

#### Content Focus
- **Primary:** News articles and editorial content (journalism-first)
- **Secondary:** Fixtures, standings, results (data as supporting content)
- **Tertiary:** Video content, live TV streams
- **Sports coverage:** Football-centric but multi-sport

#### Football Data Modules (inferred)
- Liga Profesional standings/fixture
- Match results and schedules
- Live scores during broadcasts
- Video highlights and analysis

#### Live State Handling
- Live TV streaming via TyC Sports Play
- Real-time match updates during broadcasts
- Live score ticker (typical for media sites)

### 4.4 Performance & UX

#### Strengths
- **Massive brand recognition** in Argentina -- TyC Sports is the leading sports TV channel
- **High domain authority** (DR 72) with 10.4K referring domains
- **Strong organic search presence** -- 35.7% traffic from Google
- **Multi-platform** -- TV + web + app + streaming (tycsportsplay.com)
- **Editorial authority** -- journalist-produced content with original analysis
- **Video content** -- unique broadcast/replay content not available elsewhere
- **Good accessibility score** (89/100)

#### Weaknesses
- **Catastrophic page performance** -- 23/100 PageSpeed, 14.1s Speed Index
- **Heavy ad load** -- Google AdSense + Publisher Tags throughout
- **Editorial focus over data** -- fixtures/standings are secondary to news
- **No advanced football statistics** -- no xG, heatmaps, or analytical tools
- **Technical debt** -- unminified CSS/JS, excessive JavaScript bundles
- **Slow full page load** -- 7.9 seconds for complete render
- **Total Blocking Time of 6.7 seconds** -- severe interactivity issues
- **Content competes with data** -- users seeking pure data must wade through news

---

## 5. Cross-Competitor Comparison Matrix

### 5.1 Feature Comparison

| Feature | Promiedos | Flashscore | Sofascore | TyC Sports |
|---------|-----------|------------|-----------|------------|
| **Argentine focus** | ★★★★★ | ★★★☆☆ | ★★☆☆☆ | ★★★★★ |
| **Live scores** | ★★★☆☆ | ★★★★★ | ★★★★★ | ★★☆☆☆ |
| **Standings depth** | ★★★★☆ | ★★★★★ | ★★★★☆ | ★★☆☆☆ |
| **Promedios (relegation avg)** | ★★★★★ | ☆☆☆☆☆ | ☆☆☆☆☆ | ★★☆☆☆ |
| **Advanced stats (xG, etc.)** | ☆☆☆☆☆ | ★★★★☆ | ★★★★★ | ☆☆☆☆☆ |
| **Player analytics** | ★☆☆☆☆ | ★★★☆☆ | ★★★★★ | ☆☆☆☆☆ |
| **Multi-sport** | ☆☆☆☆☆ | ★★★★★ | ★★★★★ | ★★★☆☆ |
| **Editorial content** | ☆☆☆☆☆ | ★★☆☆☆ | ★☆☆☆☆ | ★★★★★ |
| **Video content** | ☆☆☆☆☆ | ★★☆☆☆ | ☆☆☆☆☆ | ★★★★★ |
| **Mobile app quality** | ★★★☆☆ | ★★★★★ | ★★★★★ | ★★★☆☆ |
| **Page speed** | ★★★★☆ | ★★★★☆ | ★★★★☆ | ★☆☆☆☆ |
| **SEO technical** | ★☆☆☆☆ | ★★★☆☆ | ★★★★☆ | ★★★☆☆ |
| **Betting/odds integration** | ★★☆☆☆ | ★★★★★ | ★★★☆☆ | ☆☆☆☆☆ |
| **Lower divisions (Arg.)** | ★★★★★ | ★★☆☆☆ | ★☆☆☆☆ | ★★★☆☆ |
| **Historical data** | ★★★☆☆ | ★★★★☆ | ★★★☆☆ | ★★☆☆☆ |
| **Modern UI/UX** | ★★☆☆☆ | ★★★★☆ | ★★★★★ | ★★★☆☆ |
| **Brand loyalty (Arg.)** | ★★★★★ | ★★☆☆☆ | ★★☆☆☆ | ★★★★★ |

### 5.2 Traffic Comparison

| Metric | Promiedos | Flashscore.ar | Sofascore | TyC Sports |
|--------|-----------|---------------|-----------|------------|
| Monthly visits | ~15M | ~2.76M | ~150M+ (global) | ~47M |
| Primary traffic source | Direct (87.9%) | Mixed | Organic/Direct | Direct (52.8%) |
| Organic search % | 22% | Moderate | High | 35.7% |
| Target audience | Argentine football fans | Argentine sports fans | Global sports fans | Argentine sports consumers |
| Domain Rating | Moderate | High (parent) | High | 72 |

### 5.3 URL Pattern Comparison

| Site | League URL | Standings URL | Team URL | Match URL |
|------|-----------|---------------|----------|-----------|
| Promiedos | `/league/[slug]/[code]` | Embedded in league page | `/club/[slug]/[code]` | Embedded/unknown |
| Flashscore | `/futbol/[country]/[league]/` | `/futbol/.../clasificacion/` | `/equipo/[slug]/[id]/` | `/partido/[id]/` |
| Sofascore | `/tournament/football/[country]/[league]/[id]` | Tab within tournament page | `/football/team/[slug]/[id]` | `/football/match/[slug]/[id]` |
| TyC Sports | `/futbol/[league-slug]` | `/futbol/.../posiciones` | N/A (editorial focus) | N/A (editorial focus) |

### 5.4 SEO Technical Comparison

| Aspect | Promiedos | Flashscore | Sofascore | TyC Sports |
|--------|-----------|------------|-----------|------------|
| robots.txt | Missing (404) | Present, detailed | Present, multi-language | Unknown (blocked fetch) |
| Sitemap | Not found | Sitemap index with 30+ files | Compressed sitemaps (.xml.gz) | Unknown |
| Structured data | Minimal/none | Minimal detected | Likely present | Unknown |
| Standings indexable | Yes | **No** (blocked) | Blocked in some languages | Unknown |
| Meta title optimization | Basic | Good, localized | Good, consistent | Good (91/100 SEO score) |
| Canonical strategy | Unknown | Localized domains | Multi-language with blocks | Unknown |
| PageSpeed | 63-66 (moderate) | Good | Good (but 403s) | 23/100 (terrible) |

---

## 6. Strategic Opportunities for futradar.com.ar

### 6.1 What Competitors Do Well (Learn From)

#### From Promiedos:
- **Promedios/relegation averages** -- essential Argentine football data that international competitors ignore entirely
- **Argentine-first mentality** -- deep coverage of all domestic divisions
- **Simple data-first design** -- users come for numbers, not decoration
- **Strong brand loyalty** -- 87.9% direct traffic shows habitual usage

#### From Flashscore:
- **Tab-based league navigation** (Resumen/Cuotas/Resultados/Partidos/Clasificacion/Archivo) -- excellent UX pattern
- **Deep standings analytics** -- home/away/form/over-under/streaks views
- **Historical data depth** -- standings going back to 2000/2001
- **Well-structured sitemap** -- 30+ category-specific XML sitemaps, daily updates
- **Match detail richness** -- xG, player ratings, H2H, odds, lineups, commentary

#### From Sofascore:
- **Advanced match visualizations** -- Attack Momentum, heatmaps, shot maps, passing maps
- **Proprietary player ratings** -- unique value proposition based on 300+ data points
- **Clean modern UI** -- professional, data-driven design that appeals to analytics-minded fans
- **Multi-entity sitemaps** -- separate sitemaps for events, players, main pages
- **Widget ecosystem** -- B2B revenue stream through embeddable data widgets

#### From TyC Sports:
- **High domain authority** (DR 72) -- strong backlink profile from media authority
- **Editorial content** -- original journalism drives organic search traffic (35.7% from Google)
- **Multi-platform presence** -- TV + web + app + streaming creates ecosystem lock-in
- **Brand trust** -- media authority lends credibility

### 6.2 What Competitors Do Poorly (Exploit)

#### Promiedos Gaps to Exploit:
1. **No robots.txt or sitemap** -- they are leaving massive SEO value on the table. futradar can dominate search by having proper technical SEO from day one
2. **No structured data/schema markup** -- implementing SportsEvent, SportsTeam, and BreadcrumbList schema will give futradar rich snippet advantages in Google
3. **Dated visual design** -- a modern, mobile-first design will attract younger demographics
4. **No advanced statistics** -- no xG, heatmaps, or player analytics; futradar can be "Promiedos data + Sofascore analytics"
5. **App quality issues** -- recent negative reviews create an acquisition opportunity for disgruntled users
6. **Limited interactivity** -- no favorites, no personalization, no user accounts

#### Flashscore Gaps to Exploit:
1. **Standings pages are NOT indexed** (blocked in robots.txt) -- futradar can own "posiciones [league name]" search queries
2. **No Promedios data** -- critical for Argentine fans, completely absent
3. **Generic international feel** -- lacks Argentine cultural resonance and local color
4. **Betting-heavy branding** -- "Torneo Betano" in title may alienate family/casual users
5. **No lower Argentine division depth** -- limited coverage beyond Liga Profesional

#### Sofascore Gaps to Exploit:
1. **No Argentine-specific localization** -- no .com.ar domain, no Promedios
2. **Blocks archive content from crawling** -- historical data not indexed
3. **No lower division coverage** -- focused on top-tier global leagues only
4. **Over-complex for casual fans** -- too much data can overwhelm the average hincha
5. **403 errors on crawling** -- aggressive bot blocking may hurt discoverability
6. **Numeric IDs in URLs** -- less SEO-friendly than pure slug URLs

#### TyC Sports Gaps to Exploit:
1. **Catastrophic page performance** (23/100) -- futradar with a fast, lightweight site wins on UX
2. **Data is secondary to editorial** -- users wanting pure stats/fixtures must fight through news articles
3. **No advanced analytics** -- no xG, no heatmaps, no modern football data
4. **7.9-second full load time** -- mobile users will bounce; futradar targeting sub-2s load will capture these users
5. **6.7-second Total Blocking Time** -- the site is essentially unusable during load

### 6.3 Content Gaps to Fill

#### Gap 1: "Argentine Data + Modern Analytics" Fusion
No competitor combines Promiedos-level Argentine coverage (Promedios, all divisions, historical data) with Sofascore-level analytics (xG, heatmaps, player ratings). This is the primary positioning opportunity.

#### Gap 2: Indexed Standings Pages with Rich Schema
Flashscore blocks standings from crawling. Promiedos has no sitemap. futradar can own Google search results for "[league] posiciones 2026" and "[league] tabla de posiciones" by:
- Creating fast, well-structured standings pages
- Implementing SportsEvent and SportsTeam schema markup
- Building a comprehensive sitemap with proper update frequencies
- Targeting Spanish-language long-tail keywords

#### Gap 3: Historical Argentine Football Database
No competitor offers a deep, searchable historical database of Argentine football with:
- Historical league tables going back decades
- All-time head-to-head records
- Historical Promedios data
- Copa Argentina full bracket history
- Lower division promotion/relegation records

#### Gap 4: Mobile-First Argentine Football Experience
- Promiedos app has quality complaints
- TyC Sports is painfully slow on mobile
- Neither offers a fast, modern PWA experience
- Opportunity for a progressive web app that works offline during matchday

#### Gap 5: Argentine Lower Divisions + Grassroots
- Primera Nacional, Primera B, Primera C, Primera D
- Regional leagues (Federal A, Federal B)
- Women's football (Liga Profesional Femenina)
- Youth divisions (Reserva, Inferiores)
- No competitor covers all of these comprehensively with modern UX

#### Gap 6: Community & User-Generated Content
- None of the competitors offer meaningful community features
- Opportunity for: match predictions, fan polls, user-submitted match reports
- Fantasy football integration specific to Argentine leagues
- "Tu equipo" (Your team) personalized experience

#### Gap 7: Argentine Football Calendar Intelligence
- Unified calendar showing all Argentine competitions with TV schedules
- "What to watch tonight" recommendations
- Conflict detection (overlapping matches)
- Regional broadcast information

### 6.4 Recommended Competitive Positioning

**Positioning statement:** "futradar.com.ar -- La inteligencia del futbol argentino"

**Core differentiators:**
1. **Argentine depth** (all divisions, Promedios, historical data) -- from Promiedos playbook
2. **Modern analytics** (xG, heatmaps, player stats) -- from Sofascore playbook
3. **Technical excellence** (fast, mobile-first, proper SEO) -- exploiting all competitors' weaknesses
4. **Rich structured data** -- schema markup for Google rich snippets
5. **Indexed standings/fixtures** -- capturing search queries competitors leave behind

**Priority targets:**
- Short term: Own "posiciones" and "fixture" search queries for Argentine leagues (Flashscore blocks these, Promiedos has no sitemap)
- Medium term: Become the go-to for Argentine football data with analytics depth
- Long term: Build the definitive Argentine football historical database

---

## 7. Sources & Data Provenance

All data collected on 2026-02-28. Only structural, metadata, and pattern information was extracted. No editorial content was copied.

### Promiedos
| Source URL | What Was Extracted |
|-----------|-------------------|
| `https://www.promiedos.com.ar` | Homepage structure, navigation, meta title, URL patterns, module layout |
| `https://www.promiedos.com.ar/league/liga-profesional/hc` | League page modules, standings table columns, data points per match, fixtures structure |
| `https://www.promiedos.com.ar/robots.txt` | 404 (not found) -- confirmed no robots.txt |
| SimilarWeb (via WebSearch) | Traffic data: 512K daily visitors, #1 Soccer category, traffic sources |
| Semrush (via WebSearch) | Competitor landscape, organic search %, domain analytics |
| HypeStat (via WebSearch) | Performance metrics: 236ms load time, speed indexes 63/66 |
| Google Play (via WebSearch) | App rating 4.6/5, user complaints about recent version |

### Flashscore
| Source URL | What Was Extracted |
|-----------|-------------------|
| `https://www.flashscore.com.ar` | Homepage structure, navigation, meta title, URL patterns, sport categories |
| `https://www.flashscore.com.ar/futbol/argentina/liga-profesional/` | League page modules, tab navigation, data points per match |
| `https://www.flashscore.com.ar/futbol/argentina/liga-profesional/clasificacion/` | Standings page structure, available views/filters, historical data range |
| `https://www.flashscore.com.ar/robots.txt` | Full robots.txt rules, blocked bots, disallowed paths |
| `https://www.flashscore.com.ar/sitemap.xml` | Sitemap index structure, content categories, 29 match-detail sitemaps |
| SaaSHub (via WebSearch) | Feature comparison with Sofascore |
| Flashscore news (via WebSearch) | Match detail page features, stats modules |

### Sofascore
| Source URL | What Was Extracted |
|-----------|-------------------|
| Search results referencing sofascore.com URLs | URL patterns for tournaments, teams, and players with numeric IDs |
| Sofascore news articles (via WebSearch) | Homepage redesign features, new home screen structure, Attack Momentum, heatmaps |
| Sofascore corporate site (via WebSearch) | Advertising/B2B model, widget ecosystem, player rating methodology |
| sofascore.com/robots.txt (via WebSearch) | Disallow rules, multi-language blocking, sitemap references |
| SimilarWeb (via WebSearch) | Global ranking ~648, audience demographics, traffic trends |
| App Store/Google Play (via WebSearch) | App features, 300+ statistics, player-level analytics modules |
| Wikipedia (via WebSearch) | Company background, sports coverage scope |

### TyC Sports
| Source URL | What Was Extracted |
|-----------|-------------------|
| Accessify.com analysis of tycsports.com.ar | Performance metrics (23/100 PageSpeed), technology stack, accessibility scores, page size |
| Semrush (via WebSearch) | Traffic: 9.6M search visits/month, DR 72, 10.4K referring domains |
| SimilarWeb (via WebSearch) | 47.26M visits/month, traffic sources (52.84% direct, 35.7% Google) |
| Wikipedia (via WebSearch) | Company structure, sports coverage scope, launch history |
| Google Play (via WebSearch) | App listings for TyC Sports and TyC Sports Play |

### General / Cross-Competitor
| Source | What Was Extracted |
|--------|-------------------|
| Schema.org documentation (via WebSearch) | SportsEvent, SportsTeam schema types relevant to football sites |
| SEO best practices sources (via WebSearch) | Structured data implementation approaches for sports sites |
| Semrush competitor analysis (via WebSearch) | Promiedos top competitors: sofascore.com, ligaprofesional.ar, aiscore.com, 365scores.com |

---

*Analysis completed 2026-02-28. This document should be reviewed and updated quarterly or when significant competitor changes are detected.*
