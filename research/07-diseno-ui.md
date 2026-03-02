# Entregable 6: Diseño UI — futradar.com.ar

> Fecha: 2026-03-01
> Stack: Next.js 15 + Tailwind 4 + TypeScript
> Principios: Google-like, mobile-first, CLS=0, sin popups agresivos

---

## 1. Design Tokens

### 1.1 Paleta de colores

```
Fondo y superficies
─────────────────────────────────────────────────
bg-white       #ffffff   Fondo principal
bg-surface     #f8f9fa   Superficies (cards, sidebar, header)
bg-surface-2   #f1f3f4   Hover sobre superficies, chips activos
border         #e8eaed   Bordes de cards, separadores
border-strong  #dadce0   Bordes más visibles (tablas)

Texto
─────────────────────────────────────────────────
text-primary   #202124   Texto principal
text-secondary #5f6368   Texto secundario (subtítulos, metadatos)
text-tertiary  #80868b   Texto terciario (labels, placeholders)
text-link      #1a73e8   Links y texto de acento

Acento principal
─────────────────────────────────────────────────
blue-600       #1a73e8   Acento principal (Google blue)
blue-700       #1557b0   Hover sobre acento
blue-50        #e8f0fe   Fondo suave azul (badges, highlights)
blue-100       #d2e3fc   Fondo azul medio

Estados (solo para estados reales, no decoración)
─────────────────────────────────────────────────
live-red       #d93025   Punto LIVE, badge en vivo
live-red-bg    #fce8e6   Fondo badge LIVE
win-green      #137333   Victoria
win-green-bg   #e6f4ea   Fondo victoria
draw-gray      #5f6368   Empate
loss-red       #c5221f   Derrota
yellow         #f29900   Tarjeta amarilla, alertas menores
yellow-bg      #fef7e0   Fondo alerta

Especiales
─────────────────────────────────────────────────
relegation     #ea4335   Zona de descenso (fila roja suave)
relegation-bg  #fce8e6
promotion      #1e8e3e   Zona de ascenso (fila verde suave)
promotion-bg   #e6f4ea
playoff        #f29900   Playoff/repechaje
playoff-bg     #fef7e0
```

En Tailwind 4 (CSS variables en `@theme`):

```css
/* src/app/globals.css */
@import "tailwindcss";

@theme {
  --color-surface:      #f8f9fa;
  --color-surface-2:    #f1f3f4;
  --color-border:       #e8eaed;
  --color-border-strong:#dadce0;

  --color-text-primary:   #202124;
  --color-text-secondary: #5f6368;
  --color-text-tertiary:  #80868b;

  --color-blue-600: #1a73e8;
  --color-blue-700: #1557b0;
  --color-blue-50:  #e8f0fe;
  --color-blue-100: #d2e3fc;

  --color-live-red:     #d93025;
  --color-live-red-bg:  #fce8e6;
  --color-win-green:    #137333;
  --color-win-green-bg: #e6f4ea;
  --color-loss-red:     #c5221f;
  --color-yellow:       #f29900;
  --color-yellow-bg:    #fef7e0;
}
```

---

### 1.2 Tipografía

**Font family**: Inter (Google Fonts) — idéntica al estilo Google.

```html
<!-- En <head> — display=swap para no bloquear render -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

```css
/* Fallback stack */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

| Uso | Tamaño | Peso | Clase Tailwind |
|-----|--------|------|----------------|
| H1 página | 24px / 28px | 600 | `text-2xl font-semibold` |
| H2 sección | 18px | 600 | `text-lg font-semibold` |
| H3 subsección | 15px | 500 | `text-[15px] font-medium` |
| Body normal | 14px | 400 | `text-sm` |
| Body secundario | 13px | 400 | `text-[13px]` |
| Caption / label | 12px | 400 | `text-xs` |
| Score (marcador) | 20px / 24px | 700 | `text-xl font-bold` |
| Score grande (partido) | 48px | 700 | `text-5xl font-bold` |

---

### 1.3 Espaciado

Base: **4px** (Tailwind por defecto).

| Token | px | Tailwind |
|-------|----|----------|
| xs | 4 | `p-1` / `gap-1` |
| sm | 8 | `p-2` / `gap-2` |
| md | 12 | `p-3` / `gap-3` |
| base | 16 | `p-4` / `gap-4` |
| lg | 20 | `p-5` / `gap-5` |
| xl | 24 | `p-6` / `gap-6` |
| 2xl | 32 | `p-8` / `gap-8` |

---

### 1.4 Breakpoints

| Nombre | Ancho | Uso |
|--------|-------|-----|
| mobile | < 640px | Base, diseño principal |
| sm | 640px | Tablet pequeña |
| md | 768px | Tablet |
| lg | 1024px | Desktop: activa sidebar |
| xl | 1280px | Desktop ancho: max-width del contenido |

**Max content width**: `max-w-[1200px] mx-auto`

---

### 1.5 Sombras y bordes

```
card shadow:  box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)
              Tailwind: shadow-sm

hover shadow: box-shadow: 0 2px 8px rgba(0,0,0,0.15)
              Tailwind: shadow-md (en hover)

border-radius: 8px (cards, inputs)  → rounded-lg
               4px (badges, chips)  → rounded
               12px (modal)         → rounded-xl
```

---

## 2. Layout General

### 2.1 Estructura global (desktop ≥ 1024px)

```
┌─────────────────────────────────────────────────────────────┐
│  HEADER (sticky, altura 56px, bg-white, border-bottom)      │
│  [Logo FutRadar]  [Nav: LP | PN | CA | Mundial]  [Search]   │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────┬───────────────────────────┐
│                                 │                           │
│   CONTENT AREA                  │   SIDEBAR (288px fijo)   │
│   (flex-1, max ~900px)          │                           │
│                                 │  ┌─────────────────────┐  │
│   [página actual]               │  │  Tabla LP (top 5)   │  │
│                                 │  ├─────────────────────┤  │
│                                 │  │  Partidos de hoy    │  │
│                                 │  ├─────────────────────┤  │
│                                 │  │  Próximo partido    │  │
│                                 │  │  destacado          │  │
│                                 │  └─────────────────────┘  │
│                                 │                           │
└─────────────────────────────────┴───────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│  FOOTER (bg-surface, text-secondary)                        │
│  © FutRadar · Fuentes · Metodología · Sobre nosotros        │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 Estructura global (mobile < 1024px)

```
┌──────────────────────────────────┐
│  HEADER (56px)                   │
│  [≡]  [FutRadar]      [🔍]       │
└──────────────────────────────────┘
┌──────────────────────────────────┐
│  NAV HORIZONTAL SCROLL           │
│  [LP] [PN] [CA] [Mundial] [Hoy]  │
└──────────────────────────────────┘
┌──────────────────────────────────┐
│                                  │
│   CONTENT (full width)           │
│                                  │
└──────────────────────────────────┘
┌──────────────────────────────────┐
│  FOOTER                          │
└──────────────────────────────────┘
```

### 2.3 Tailwind classes del layout

```tsx
// Layout raíz
<div className="min-h-screen bg-white font-sans text-[#202124]">
  <Header />
  <div className="max-w-[1200px] mx-auto px-4 lg:px-6">
    <div className="flex gap-6 py-4">
      <main className="flex-1 min-w-0">
        {children}
      </main>
      <aside className="hidden lg:block w-72 shrink-0">
        <Sidebar />
      </aside>
    </div>
  </div>
  <Footer />
</div>
```

---

## 3. Componentes — Especificaciones

### 3.1 Header

```
Desktop:
┌─────────────────────────────────────────────────────────────┐
│  ⚽ FutRadar   Liga Prof.  Primera Nac.  Copa Arg.  Mundial  │ 🔍
└─────────────────────────────────────────────────────────────┘

Mobile:
┌───────────────────────────────┐
│  ≡  ⚽ FutRadar           🔍  │
└───────────────────────────────┘
```

- **Altura**: 56px, `sticky top-0 z-40`
- **Fondo**: `bg-white border-b border-[#e8eaed]`
- **Logo**: "⚽ FutRadar" en `text-blue-600 font-semibold text-lg`
- **Nav links**: `text-[#5f6368] hover:text-[#202124] text-sm font-medium px-3 py-1 rounded hover:bg-[#f1f3f4]`
- **Active link**: `text-[#1a73e8] bg-[#e8f0fe]`
- **Search**: ícono lupa. Click abre SearchBox overlay.

---

### 3.2 SearchBox (overlay)

```
┌─────────────────────────────────────────────────┐
│  ×  🔍 Buscar equipo...                          │
├─────────────────────────────────────────────────┤
│  🔵 Boca Juniors                    Liga Prof.  │
│  🔴 River Plate                     Liga Prof.  │
│  🔵 Racing Club                     Liga Prof.  │
│  ...                                            │
└─────────────────────────────────────────────────┘
```

- Overlay de ancho completo en mobile, `max-w-lg` centrado en desktop
- Autocompletar por nombre de equipo (fetch a `/api/search?q=`)
- Navega a `/equipos/[slug]` al seleccionar
- Sin submit button — navegación instantánea al seleccionar

---

### 3.3 MatchCard — La pieza más importante

Muestra un partido en cualquier estado (programado / en vivo / finalizado).

**Mobile (full width):**
```
┌──────────────────────────────────────────────────┐
│  Liga Profesional · Fecha 8          21:00       │
├──────────────────────────────────────────────────┤
│                                                  │
│  [logo]  Boca Juniors          2  :  1  Talleres [logo] │
│                                                  │
│  ●LIVE 73'                                       │
└──────────────────────────────────────────────────┘

Programado:
┌──────────────────────────────────────────────────┐
│  Primera Nacional · Fecha 3          19:00       │
├──────────────────────────────────────────────────┤
│                                                  │
│  [logo]  San Martín SJ         vs       Agropecuario [logo] │
│                                                  │
│  Estadio Hilario Sánchez                         │
└──────────────────────────────────────────────────┘

Finalizado:
┌──────────────────────────────────────────────────┐
│  Liga Profesional · Fecha 7        Finalizado    │
├──────────────────────────────────────────────────┤
│                                                  │
│  [logo]  River Plate           3  :  0  Huracán  [logo] │
│                                                  │
│  ⚽ Colidio 12' · Borja 45+2' · Solari 78'      │
└──────────────────────────────────────────────────┘
```

**Variante compacta** (para listas largas, sidebar):
```
┌────────────────────────────────────────────────────────┐
│ [logo] Boca    2 - 1    Talleres [logo]    ●LIVE 73'  │
└────────────────────────────────────────────────────────┘
```

**Specs:**
- Card: `bg-white rounded-lg border border-[#e8eaed] p-4 hover:shadow-md transition-shadow cursor-pointer`
- Liga/fecha: `text-xs text-[#5f6368]`
- Nombre equipo: `text-sm font-medium text-[#202124]` (truncate)
- Marcador: `text-xl font-bold text-[#202124] w-8 text-center`
- Badge LIVE: `bg-[#fce8e6] text-[#d93025] text-xs font-semibold px-2 py-0.5 rounded-full`
- Punto pulsante LIVE: `animate-pulse inline-block w-2 h-2 rounded-full bg-[#d93025]`
- Escudo: `w-8 h-8 object-contain` (next/image con lazy loading)

---

### 3.4 StandingsTable

```
┌────────────────────────────────────────────────────────────┐
│  TABLA DE POSICIONES · Liga Profesional 2026               │
│  [General] [Anual] [Promedios]  ← Tabs                     │
├────┬──────────────────────┬────┬──┬──┬──┬──┬──┬──┬────┬──┤
│ Pos│ Equipo               │ Pts│PJ│G │E │P │GF│GC│DG│Forma│
├────┼──────────────────────┼────┼──┼──┼──┼──┼──┼──┼────┼──┤
│  1 │🔵[logo] Boca Juniors │ 25 │11│ 8│1 │2 │22│ 9│+13│WDWWW│
│  2 │🔴[logo] River Plate  │ 22 │11│ 7│1 │3 │19│11│ +8│WWLWW│
│  3 │ [logo] Racing Club   │ 20 │11│ 6│2 │3 │17│12│ +5│WWWDL│
│────│──────────────────────│────│──│──│──│──│──│──│────│──│
│  N │🟡[logo] Platense     │  8 │11│ 2│2 │7 │ 9│20│-11│LLLLL│
│  ...                                                        │
└────────────────────────────────────────────────────────────┘
```

**Mobile**: oculta GF, GC, DG. Solo muestra Pos, Equipo, Pts, PJ, Forma.

**Leyenda colores de fila:**
- Verde tenue `bg-[#e6f4ea]`: clasificación (top 4 o según competición)
- Amarillo tenue `bg-[#fef7e0]`: playoff/repechaje
- Rojo tenue `bg-[#fce8e6]`: zona de descenso/promedios bajos

**Forma**: cada letra es un chip circular 20×20px:
- W: `bg-[#e6f4ea] text-[#137333]`
- D: `bg-[#f1f3f4] text-[#5f6368]`
- L: `bg-[#fce8e6] text-[#d93025]`

---

### 3.5 TeamHeader

```
┌──────────────────────────────────────────────────────┐
│                                                      │
│   [logo 64px]   Boca Juniors                        │
│                 Liga Profesional · 3° posición       │
│                 Forma: [W][W][D][L][W]               │
│                                                      │
│   [Resumen]  [Plantel]  [Fixture]  [Resultados]     │
│                                                      │
└──────────────────────────────────────────────────────┘
```

- Logo: `w-16 h-16 object-contain`
- Nombre: `text-2xl font-semibold`
- Tabs: `border-b border-[#e8eaed]` con tab activo `border-b-2 border-[#1a73e8] text-[#1a73e8]`

---

### 3.6 LiveTicker (en vivo)

```
┌───────────────────────────────────────────────────────┐
│  ● EN VIVO · 73'                                      │
│  ┌─────────────────────────────────────────────────┐  │
│  │ [logo] Boca Juniors    2 - 1    Talleres [logo] │  │
│  └─────────────────────────────────────────────────┘  │
│                                                       │
│  Últimos eventos:                                     │
│  ⚽ 71' Merentiel (Boca Juniors)                      │
│  🟨 65' González (Talleres)                           │
│  ⚽ 43' Valoyes (Talleres)                            │
│  ⚽ 23' Cavani (Boca Juniors)                         │
└───────────────────────────────────────────────────────┘
```

- Se refresca automáticamente cada 60s via `router.refresh()` (Server Component)
- Sin WebSocket ni polling client-side — el servidor tiene los datos actualizados
- Punto pulsante animado: `animate-pulse`

---

### 3.7 Breadcrumbs

```
Inicio › Liga Profesional › Boca Juniors
Inicio › Liga Profesional › Fecha 8
Inicio › Partido › Boca Juniors vs Talleres
```

- `text-xs text-[#5f6368]`
- Separador `›` en `text-[#dadce0]`
- Último ítem: `text-[#202124]` (no clickeable)
- Schema: `BreadcrumbList` JSON-LD

---

### 3.8 Skeleton (Loading placeholder)

```
┌──────────────────────────────────────┐
│  ▓▓▓▓▓▓▓▓▓▓▓▓    ▓▓▓▓▓▓▓▓▓▓▓▓       │
│                                      │
│  ▓▓▓▓▓▓  ▓▓▓▓▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓▓▓▓  │
│                                      │
│  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓               │
└──────────────────────────────────────┘
```

```tsx
// Skeleton base
<div className="animate-pulse bg-[#f1f3f4] rounded h-4 w-full" />
```

Usar en `loading.tsx` de cada route para evitar CLS.

---

### 3.9 Countdown

```
Próximo partido en:
  02 d  14 h  33 m
```

- Client Component (único que necesita JS para el timer)
- Oculto si faltan más de 7 días (poco relevante)
- `text-2xl font-bold text-[#202124]`

---

## 4. Wireframes de páginas principales

---

### 4.1 Home `/` — Mobile

```
┌──────────────────────────────────┐
│  ≡  ⚽ FutRadar           🔍     │
├──────────────────────────────────┤
│  [LP] [PN] [CA] [Mundial] [Hoy]  │
├──────────────────────────────────┤
│                                  │
│  ⚽ Fútbol Argentino Hoy         │
│                                  │
│  ● EN VIVO                       │
│  ┌──────────────────────────────┐│
│  │ [B] Boca  2-1  Talleres [T] ││
│  │ ●LIVE 73' · Liga Prof.       ││
│  └──────────────────────────────┘│
│                                  │
│  PARTIDOS DE HOY                 │
│  ┌──────────────────────────────┐│
│  │ [R] River  vs  Huracán [H]  ││
│  │ 21:00 · Liga Prof. · Fecha 8 ││
│  └──────────────────────────────┘│
│  ┌──────────────────────────────┐│
│  │[S] San Mart vs Agrop.[A]    ││
│  │ 19:30 · Primera Nacional     ││
│  └──────────────────────────────┘│
│                                  │
│  LIGA PROFESIONAL · TABLA        │
│  ┌──────────────────────────────┐│
│  │  1  [B] Boca Juniors    25  ││
│  │  2  [R] River Plate     22  ││
│  │  3  [Ra] Racing Club    20  ││
│  │  4  [I] Independiente   18  ││
│  │  5  [SL] San Lorenzo    17  ││
│  │  → Ver tabla completa        ││
│  └──────────────────────────────┘│
│                                  │
│  ÚLTIMA FECHA                    │
│  ┌──────────────────────────────┐│
│  │ [R] River  3-0  Huracán [H] ││
│  │ FT · Liga Prof. · Fecha 7    ││
│  └──────────────────────────────┘│
│  ┌──────────────────────────────┐│
│  │ [B] Boca   1-1  Lanús  [L]  ││
│  │ FT · Liga Prof. · Fecha 7    ││
│  └──────────────────────────────┘│
│  → Ver todos los resultados      │
│                                  │
└──────────────────────────────────┘
```

### 4.1b Home `/` — Desktop

```
┌─────────────────────────────────────────────────────────────────────┐
│  ⚽ FutRadar   Liga Prof.  Primera Nac.  Copa Arg.  Mundial    🔍   │
└─────────────────────────────────────────────────────────────────────┘
┌────────────────────────────────────────┬────────────────────────────┐
│                                        │  SIDEBAR                   │
│  ⚽ Fútbol Argentino Hoy               │                            │
│                                        │  Liga Prof. · Tabla        │
│  ●EN VIVO                              │  ┌──────────────────────┐  │
│  ┌──────────────────────────────────┐  │  │ 1 [B] Boca      25  │  │
│  │ [B] Boca Juniors  2-1  Talleres  │  │  │ 2 [R] River     22  │  │
│  │ ●LIVE 73' · Fecha 8              │  │  │ 3 [Ra] Racing   20  │  │
│  └──────────────────────────────────┘  │  │ 4 [I] Indep.    18  │  │
│                                        │  │ 5 [SL] S.Lor.   17  │  │
│  PARTIDOS DE HOY                       │  │ → Tabla completa    │  │
│  ┌──────────────────────────────────┐  │  └──────────────────────┘  │
│  │ [R] River Plate  vs  Huracán     │  │                            │
│  │ 21:00 · Liga Profesional · F8    │  │  Hoy juega                 │
│  └──────────────────────────────────┘  │  ┌──────────────────────┐  │
│  ┌──────────────────────────────────┐  │  │ [R] River 21:00      │  │
│  │ [S] San Martín SJ vs Agropecuario│  │  │ vs Huracán           │  │
│  │ 19:30 · Primera Nacional · F3    │  │  └──────────────────────┘  │
│  └──────────────────────────────────┘  │                            │
│                                        │  Próximo partido           │
│  ─────────────────────────────         │  ┌──────────────────────┐  │
│  ÚLTIMA FECHA · Liga Profesional       │  │ [B] Boca Juniors     │  │
│  ┌──────────────────────────────────┐  │  │ vs Racing Club       │  │
│  │ [R] River  3-0  Huracán [H]     │  │  │ Dom 8 Mar · 21:00   │  │
│  │ FT · Fecha 7                     │  │  └──────────────────────┘  │
│  └──────────────────────────────────┘  │                            │
│  ┌──────────────────────────────────┐  │                            │
│  │ [B] Boca   1-1  Lanús   [L]     │  │                            │
│  │ FT · Fecha 7                     │  │                            │
│  └──────────────────────────────────┘  │                            │
│  → Ver todos los resultados            │                            │
└────────────────────────────────────────┴────────────────────────────┘
```

---

### 4.2 `/hoy` — Mobile

```
┌──────────────────────────────────┐
│  ≡  ⚽ FutRadar           🔍     │
├──────────────────────────────────┤
│  Inicio › Hoy                    │
├──────────────────────────────────┤
│                                  │
│  Partidos de Hoy                 │
│  Domingo 1 de marzo 2026         │
│                                  │
│  [Todos] [Liga Prof] [Prim.Nac]  │ ← filtro tabs
│          [Copa Arg]              │
│                                  │
│  ● EN VIVO                       │
│  ┌──────────────────────────────┐│
│  │ Liga Profesional · Fecha 8   ││
│  │ [B] Boca Jun.  2-1  Talleres ││
│  │ ●LIVE 73'    → Ver partido   ││
│  └──────────────────────────────┘│
│                                  │
│  PRÓXIMOS                        │
│  ┌──────────────────────────────┐│
│  │ Liga Profesional · Fecha 8   ││
│  │ [R] River Plate  vs  Huracán ││
│  │ 21:00  ·  Estadio Monumental ││
│  └──────────────────────────────┘│
│  ┌──────────────────────────────┐│
│  │ Primera Nacional · Fecha 3   ││
│  │ [S] San Martín vs Agropecuario││
│  │ 19:30                        ││
│  └──────────────────────────────┘│
│                                  │
│  FINALIZADOS                     │
│  ┌──────────────────────────────┐│
│  │ Liga Profesional · Fecha 8   ││
│  │ [I] Independiente 2-0 Racing ││
│  │ FT  ⚽ Giménez 34' 67'      ││
│  └──────────────────────────────┘│
│                                  │
└──────────────────────────────────┘
```

---

### 4.3 `/en-vivo` — Mobile

```
┌──────────────────────────────────┐
│  ≡  ⚽ FutRadar           🔍     │
├──────────────────────────────────┤
│  Inicio › En Vivo                │
├──────────────────────────────────┤
│                                  │
│  ● Fútbol en Vivo                │
│  Actualizado hace 23 segundos    │
│                                  │
│  ┌──────────────────────────────┐│
│  │ Liga Profesional · Fecha 8   ││
│  │ [B] Boca Jun.  2  :  1  Tall ││
│  │ ●LIVE 73'                    ││
│  │                              ││
│  │ Últimos eventos:             ││
│  │ ⚽ 71' Merentiel (Boca)      ││
│  │ 🟨 65' González (Talleres)   ││
│  │ ⚽ 43' Valoyes (Talleres)    ││
│  │                              ││
│  │         → Ver partido        ││
│  └──────────────────────────────┘│
│                                  │
│  ┌──────────────────────────────┐│
│  │ Primera Nacional · Fecha 3   ││
│  │ [S] San Mart.  1  :  0  Agro ││
│  │ ●LIVE 61'                    ││
│  │ ⚽ 38' Rodríguez (S.Martín) ││
│  └──────────────────────────────┘│
│                                  │
└──────────────────────────────────┘

[Sin partidos en vivo:]
┌──────────────────────────────────┐
│  ● Fútbol en Vivo                │
│                                  │
│  No hay partidos en este momento │
│                                  │
│  Próximo partido:                │
│  [R] River Plate vs Huracán      │
│  Hoy a las 21:00                 │
│                                  │
│  ⏱ Empieza en  02h  33m  14s    │
│                                  │
└──────────────────────────────────┘
```

---

### 4.4 `/liga-profesional/tabla` — Mobile

```
┌──────────────────────────────────┐
│  ≡  ⚽ FutRadar           🔍     │
├──────────────────────────────────┤
│  Inicio › Liga Profesional       │
│  → Tabla │ Fixture │ Goleadores  │
├──────────────────────────────────┤
│                                  │
│  Tabla de Posiciones             │
│  Liga Profesional Argentina 2026 │
│                                  │
│  [General] [Anual] [Promedios]   │
│  Actualizada hace 8 min          │
│                                  │
│ Pos Equipo           Pts PJ Forma│
│ ─── ─────────────── ─── ── ──── │
│ 🟢1  [B] Boca Jun.  25  11 WDWWW│
│    2  [R] River P.  22  11 WWLWW│
│    3  [Ra] Racing   20  11 WWWDL│
│    4  [I] Independ  18  11 WWDDW│
│ ─── ─────────────── ─── ── ──── │ ← leyenda
│    5  [SL] S.Loren  17  11 WDWLW│
│    6  [H] Huracán   15  11 LWWDW│
│    7  [T] Talleres  14  11 DWLWL│
│ ─── ─────────────── ─── ── ──── │ ← relegation
│  🔴14  [Pl] Platense  8  11 LLLLL│
│                                  │
│  🟢 Clasificado Copa Libertadores│
│  🔴 Zona de descenso/promedios   │
└──────────────────────────────────┘
```

### 4.4b Desktop (con columnas completas)

```
 Pos │ Equipo               │ Pts │ PJ │  G │  E │  P │ GF │ GC │  DG │ Forma
─────┼──────────────────────┼─────┼────┼────┼────┼────┼────┼────┼─────┼───────
🟢 1 │ [B] Boca Juniors     │  25 │ 11 │  8 │  1 │  2 │ 22 │  9 │ +13 │ WDWWW
   2 │ [R] River Plate      │  22 │ 11 │  7 │  1 │  3 │ 19 │ 11 │  +8 │ WWLWW
```

---

### 4.5 `/equipos/[slug]` — Mobile (ej: Boca Juniors)

```
┌──────────────────────────────────┐
│  ≡  ⚽ FutRadar           🔍     │
├──────────────────────────────────┤
│  Inicio › Equipos › Boca Juniors │
├──────────────────────────────────┤
│                                  │
│  [logo 64px]                     │
│  Boca Juniors                    │
│  Liga Profesional · 1° posición  │
│  Forma: [W][D][W][W][W]          │
│                                  │
│  [Resumen] [Plantel] [Fixture]   │
│                                  │
├──────────────────────────────────┤
│                                  │
│  PRÓXIMO PARTIDO                 │
│  ┌──────────────────────────────┐│
│  │ Liga Prof. · Fecha 9         ││
│  │ [B] Boca  vs  Racing [Ra]   ││
│  │ Dom 8 Mar · 21:00 · Bombonera││
│  │ Faltan  06d  14h  22m        ││
│  └──────────────────────────────┘│
│                                  │
│  POSICIÓN EN LA TABLA            │
│  ┌──────────────────────────────┐│
│  │ Pos │ Equipo      │ Pts │ DG ││
│  │ ─── ─────────────  ─── ─── ││
│  │ ... │ (anterior)  │     │    ││
│  │  1  │ Boca Jun. ← │  25 │+13 ││ ← resaltado
│  │ ... │ (siguiente) │     │    ││
│  │  → Ver tabla completa        ││
│  └──────────────────────────────┘│
│                                  │
│  ÚLTIMOS RESULTADOS              │
│  ┌──────────────────────────────┐│
│  │ [B] Boca  1-1  Lanús  [L]   ││
│  │ FT · Fecha 7 · 1 mar         ││
│  └──────────────────────────────┘│
│  ┌──────────────────────────────┐│
│  │ [H] Hurac.  0-2  Boca [B]   ││
│  │ FT · Fecha 6 · 22 feb        ││
│  └──────────────────────────────┘│
│  → Ver todos los resultados      │
│                                  │
│  GOLEADORES DEL EQUIPO           │
│  ┌──────────────────────────────┐│
│  │ 1. Merentiel          7 goles││
│  │ 2. Cavani             5 goles││
│  │ 3. Zenón              3 goles││
│  └──────────────────────────────┘│
│                                  │
└──────────────────────────────────┘
```

---

### 4.6 `/cuando-juega/[slug]` — Mobile (ej: River Plate)

```
┌──────────────────────────────────┐
│  ≡  ⚽ FutRadar           🔍     │
├──────────────────────────────────┤
│  Inicio › Cuando juega › River   │
├──────────────────────────────────┤
│                                  │
│  [logo] Cuando juega             │
│         River Plate              │
│                                  │
│  PRÓXIMO PARTIDO                 │
│  ┌──────────────────────────────┐│
│  │ ● PRÓXIMO                    ││
│  │ [R] River  vs  Huracán  [H] ││
│  │ Hoy, Domingo · 21:00         ││
│  │ Estadio Monumental           ││
│  │ Liga Prof. · Fecha 8         ││
│  └──────────────────────────────┘│
│                                  │
│  PRÓXIMOS PARTIDOS               │
│  ┌──────────────────────────────┐│
│  │ Dom 8 Mar · 21:00            ││
│  │ [Ra] Racing vs River [R]    ││
│  │ Liga Prof. · Fecha 9         ││
│  └──────────────────────────────┘│
│  ┌──────────────────────────────┐│
│  │ Mar 17 Mar · 19:00           ││
│  │ [R] River  vs  Belgrano [Be] ││
│  │ Liga Prof. · Fecha 10        ││
│  └──────────────────────────────┘│
│                                  │
│  ÚLTIMOS RESULTADOS              │
│  ┌──────────────────────────────┐│
│  │ [R] River  3-0  Huracán [H] ││
│  │ FT · Sáb 22 Feb · Fecha 7   ││
│  └──────────────────────────────┘│
│                                  │
└──────────────────────────────────┘
```

---

### 4.7 `/partido/[id]` — Mobile

```
┌──────────────────────────────────┐
│  ≡  ⚽ FutRadar           🔍     │
├──────────────────────────────────┤
│  Inicio › Liga Prof. › Partido   │
├──────────────────────────────────┤
│                                  │
│  Liga Profesional · Fecha 8      │
│  Domingo 1 de marzo 2026         │
│                                  │
│  ┌──────────────────────────────┐│
│  │                              ││
│  │  [logo]           [logo]     ││
│  │  Boca             Talleres   ││
│  │                              ││
│  │      2      :      1         ││ ← text-5xl font-bold
│  │                              ││
│  │  (1-0)  ●LIVE 73'  Bombonera ││
│  │                              ││
│  └──────────────────────────────┘│
│                                  │
│  [Resumen] [Stats] [Alineación]  │
│                                  │
│  ── EVENTOS ──────────────────   │
│  ⚽ 71'  Merentiel          Boca │
│           (asistencia: Zenón)    │
│  🟨 65'  González         Tall.  │
│  ⚽ 43'  Valoyes           Tall. │
│           (asistencia: Barco)    │
│  ⚽ 23'  Cavani             Boca │
│  ───  1er TIEMPO  ───────────   │
│                                  │
│  ── ESTADÍSTICAS ─────────────   │
│  Posesión          55%  │  45%   │
│  Tiros al arco      6   │   3    │
│  Tiros totales      9   │   7    │
│  Corners            4   │   2    │
│  Faltas             8   │  12    │
│                                  │
└──────────────────────────────────┘
```

### 4.7b `/partido/[id]` Tab Alineación — Mobile

```
┌──────────────────────────────────┐
│  [Resumen] [Stats] [Alineación]  │
│                 ↑ activo         │
├──────────────────────────────────┤
│                                  │
│  BOCA JUNIORS · 4-3-3            │
│  ┌──────────────────────────────┐│
│  │         [campo verde]        ││
│  │   Romero                     ││
│  │  Advíncula  Rojo  Lautaro  F ││
│  │     Pol. E.  Equi.  Zenón    ││
│  │  Merentiel  Cavani  Valentín ││
│  └──────────────────────────────┘│
│                                  │
│  Suplentes: Medel, Blondel, ...  │
│  DT: Diego Martínez              │
│                                  │
└──────────────────────────────────┘
```

---

## 5. Micro-interacciones y estados

### 5.1 MatchCard — estados visuales

| Estado | Indicador visual |
|--------|-----------------|
| Programado | Hora en gris, sin marcador |
| En vivo | Badge `●LIVE` rojo pulsante + minuto |
| Medio tiempo | Badge `HT` naranja + `(X-Y)` |
| Finalizado | `FT` gris + goles resaltados |
| Postergado | `PST` amarillo + texto "Postergado" |
| Suspendido | `SUSP` rojo + texto "Suspendido" |

### 5.2 Hover / focus

- Cards: `hover:shadow-md hover:border-[#dadce0] transition-all duration-150`
- Links: `hover:text-[#1a73e8] transition-colors`
- Buttons: `hover:bg-[#1557b0] active:scale-[0.98]`

### 5.3 "Actualizado hace X"

En páginas críticas (`/hoy`, `/en-vivo`, equipo):
```
Actualizado hace 23 segundos  ↻
```
- `text-xs text-[#5f6368]`
- Computed desde `updated_at` del fixture más reciente

---

## 6. Páginas especiales

### 6.1 Sidebar (desktop)

```
┌─────────────────────────┐
│  Liga Prof. · Tabla     │
│ ─────────────────────── │
│  1 [B] Boca Jun.   25   │
│  2 [R] River P.    22   │
│  3 [Ra] Racing     20   │
│  4 [I] Indep.      18   │
│  5 [SL] S.Lor.     17   │
│  → Tabla completa        │
├─────────────────────────┤
│  Hoy juegan             │
│ ─────────────────────── │
│  [R] River · 21:00      │
│  [I] Independiente · — │
├─────────────────────────┤
│  Próximo destacado      │
│ ─────────────────────── │
│  [B] Boca vs Racing [Ra]│
│  Dom 8 Mar · 21:00      │
└─────────────────────────┘
```

### 6.2 Footer

```
┌─────────────────────────────────────────────────────────┐
│  ⚽ FutRadar                                            │
│  Portal de fútbol argentino basado en datos             │
│                                                         │
│  Liga Profesional  Primera Nacional  Copa Argentina     │
│  Fuentes  Metodología  Sobre nosotros                   │
│                                                         │
│  Datos: API-Football · Actualizado continuamente        │
│  © 2026 FutRadar.com.ar                                 │
└─────────────────────────────────────────────────────────┘
```

---

## 7. Decisiones de diseño y justificaciones

| Decisión | Razón |
|----------|-------|
| Inter como fuente | Google-like, variable, excelente legibilidad en pantallas densas |
| Sin WebSocket en cliente | SSR con `router.refresh()` evita JS client-side; más simple, mejor CWV |
| Sidebar contextual en desktop | Responde a la página actual: en /hoy muestra tabla LP; en /equipos/[slug] muestra próximo partido del equipo |
| Filtros client-side en /hoy | Evita navegación a sub-URLs; canonical único `/hoy`; mejor SEO |
| Skeleton en loading.tsx | Elimina CLS completamente — layout reservado antes de que lleguen los datos |
| `animate-pulse` para LIVE | Señal visual clara sin ser invasivo |
| Forma como cuadrados de color | Solo color, sin letra — verde/gris/rojo se leen en un vistazo sin procesar texto |
| H2H sin tabla propia | Query directa en fixtures — la URL `/historial/boca-juniors-vs-river-plate` es determinística por orden alfabético |
| Promedios como tab en tabla | Mismo componente StandingsTable, misma UX — el `group_name` en DB maneja la diferencia |

---

## 8. Refinamientos aprobados (revisión Jony Ive)

> Fecha: 2026-03-01. Aplicar durante implementación.

### 8.1 MatchCard — sin repetir la liga dentro del card

La liga y fecha van en el label de grupo (encima del primer card del bloque). El card no repite esa info.

```
Liga Profesional · Fecha 8          ← text-xs text-[#5f6368], fuera del card
┌──────────────────────────────────┐
│ [B] Boca Juniors   2 - 1   ●73' │
└──────────────────────────────────┘
┌──────────────────────────────────┐
│ [R] River Plate    vs    21:00   │
└──────────────────────────────────┘
```

### 8.2 Números tabulares en marcadores y horarios

```css
/* En scores, horarios, minutos en vivo */
font-variant-numeric: tabular-nums;
```

Garantiza alineación visual en listas densas con múltiples partidos.

### 8.3 Badge LIVE simplificado

```
Antes:  ●LIVE 73'
Después: ●73'          ← solo el punto rojo pulsante + minuto
```

Si no hay minuto disponible: `● En curso`. El color es el mensaje.

### 8.4 Barra inferior mobile — SVG, sin emoji

Íconos SVG de trazo fino (24px, stroke-width 1.5), monocromo.

| Tab | Ícono SVG | Label |
|-----|-----------|-------|
| Home | casa simple | Inicio |
| LP | campo de fútbol | LP |
| Tabla | barras horizontales | Tabla |
| Hoy | reloj | Hoy |
| Más | tres puntos | Más |

- Inactivo: `color: #5f6368`
- Activo: `color: #1a73e8` + label visible

### 8.5 Forma en standings — cuadrados de color, sin letra

```tsx
// Antes: chip con letra
<span className="w-5 h-5 rounded-full bg-green-100 text-green-700 text-xs flex items-center justify-center">W</span>

// Después: cuadrado de color puro
<span className="w-2.5 h-2.5 rounded-sm bg-[#137333]" title="Victoria" />
<span className="w-2.5 h-2.5 rounded-sm bg-[#5f6368]" title="Empate" />
<span className="w-2.5 h-2.5 rounded-sm bg-[#d93025]" title="Derrota" />
```

### 8.6 Logo — hexágono SVG + wordmark

```tsx
// Hexágono SVG 18×18px sólido en #1a73e8
<svg width="18" height="18" viewBox="0 0 18 18">
  <polygon points="9,1 16,4.5 16,13.5 9,17 2,13.5 2,4.5"
           fill="#1a73e8" />
</svg>
<span className="font-semibold text-[#202124]">FutRadar</span>
```

### 8.7 Sidebar — contextual según la página

| Página | Sidebar muestra |
|--------|----------------|
| `/`, `/hoy`, `/en-vivo` | Tabla LP top 5 + partidos de hoy |
| `/liga-profesional/*` | Tabla LP completa top 8 |
| `/primera-nacional/*` | Tabla PN top 8 |
| `/equipos/[slug]` | Próximo partido del equipo + su posición en tabla |
| `/partido/[id]` | Posición en tabla de ambos equipos |
| `/cuando-juega/[slug]` | Misma lógica que `/equipos/[slug]` |

### 8.8 Tabla de posiciones — borde izquierdo de zona

En vez de solo fondo de fila, agregar borde izquierdo de 3px:

```tsx
// Zona de clasificación
className="border-l-[3px] border-l-[#137333] bg-[#e6f4ea]"

// Zona media (sin indicador)
className="border-l-[3px] border-l-transparent"

// Zona de descenso/promedios bajos
className="border-l-[3px] border-l-[#d93025] bg-[#fce8e6]"
```

Más inmediato, sin depender de la leyenda para entender la zona.

---

## 9. Opciones de diseño confirmadas

| Pregunta | Decisión |
|----------|----------|
| Densidad | Denso (Sofascore-like) |
| Dark mode | Solo light mode por ahora |
| Logo | Ícono hexágono + wordmark |
| Animaciones | Mínimas y funcionales (150ms) |
| Agrupación en /hoy | Por competición, luego cronológico dentro |
| Nav mobile | Barra inferior fija con SVG |
| Estilo lista | Cards con sombra muy sutil |
