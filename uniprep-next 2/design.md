# UniPrep AI Design

## Visual direction

The interface uses a warm, editorial study theme: dark brown surfaces, parchment text, muted supporting copy, and brass/orange accents. The landing experience pairs this visual language with a high-contrast, cinematic 3D scene.

### Core palette

| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#211713` | Main background |
| `--moss` | `#30211b` | Section background |
| `--moss2` | `#3a2921` | Raised surfaces |
| `--brass` | `#d9a66e` | Primary accent and focus color |
| `--chalk` | `#f1dfc3` | Primary text |
| `--dim` | `#c4ad91` | Secondary text |
| `--line` | `#72513d` | Borders and separators |
| `--mint` | `#9dbb87` | Supporting data and icons |

The theme tokens are declared in `app/globals.css`; Tailwind theme colors are in `tailwind.config.js`.

## Typography

- **Fraunces** is the display face for headings and wordmarks.
- **Bricolage Grotesque** is the body face.
- System fonts are fallbacks if the web fonts cannot load.

## Landing and Loom

- `/` layers the full-screen Three.js Temporal Loom under the UniPrep heading and entry button.
- The Loom uses a dark space backdrop, multicolored threads, a bright core, and a detailed mechanical structure. Its intro reveals the scene progressively; pointer movement and clicks interact with the threads.
- The loading screen is a separate route and appears once per browser tab session before the first Loom landing render.
- The Loom adapts rendering quality to device capability. Reduced-motion preference uses a static fallback instead of starting the animated scene.
- The Loom is framed edge-to-edge; do not add a generic border rule to its canvas or wrapper.

## Explore page

- The five-book Three.js stack responds to scroll progress and pointer movement.
- The journey section tells the student progression from first semester through placement.
- The readiness panel is illustrative sample data, not a live score.
- The six capability rows use a cursor-following warm glow, a localized border highlight, color changes, and a slight press response. Their links open the corresponding app section.
- The wordmark footer uses the same theme and folds link columns into expandable rows on small screens.

## Motion and accessibility

- GSAP powers page transitions and scroll-related presentation.
- The Loom and book stack respond to `prefers-reduced-motion`.
- Interactive rows are anchors, so they work with keyboard navigation; `:focus-visible` uses the brass accent.
- Keep motion non-essential: each page should remain understandable when animation is reduced or unavailable.

## Styling conventions

Global layout and theme styles live in `app/globals.css`. Tailwind utilities are used by the Loom and footer components. Tailwind preflight is disabled to avoid resetting the existing app styling; when adding a border, specify its style explicitly where needed.
