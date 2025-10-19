# Design System (Accessible)

## Design Principles
- Inclusive by default; personalization without stigma
- Clarity over density; predictable structure; progressive disclosure
- Respect sensory needs: contrast, motion, sound, haptics are controllable

## Color
- Semantic tokens:
  - `--color-bg`, `--color-surface`, `--color-text`, `--color-muted`
  - `--color-primary`, `--color-success`, `--color-warning`, `--color-danger`, `--color-info`
- Contrast: Target ≥ 7:1 for text in High Contrast mode; ≥ 4.5:1 otherwise
- Themes: Default, High Contrast, Low Light; user-customizable palettes

## Typography
- Base: Sans-serif family (system-first), clear numerals
- Scale: 16, 18, 20, 24, 28, 32, 40, 48
- Line height: 1.5–1.8; generous letter-spacing for ALL CAPS
- Easy Read mode: +20–40% font size; simplified language labels

## Spacing and Targets
- Grid: 4/8pt rhythm
- Touch targets: ≥ 44×44 px; spacing ≥ 8–12 px
- Focus ring: 3 px high-contrast outline; offset shadow for visibility

## Motion, Sound, Haptics
- Respects OS “Reduce motion” and “Mono audio”
- Motion as state change only; avoid parallax
- Haptics: distinct patterns (tap confirm, success, warning, emergency)

## Components (selected)
- Button (Primary/Secondary/Danger, Large/Medium/Small)
- Tile/Card with icon, label, description; reorderable with accessible controls
- Toggles, Sliders (with numeric inputs), Segmented controls
- Tabs with ARIA semantics; Keyboard and screen reader support
- MapMarker with accessibility attributes and large tap zone
- EmergencyButton: persistent, large, labeled, confirm affordance

## Content & Language
- Plain language defaults; adjustable complexity
- Consistent terminology; avoid idioms; culturally inclusive visuals
- Alt text, transcripts, labels for all media and icons

## Iconography & Imagery
- Simple, bold icons with labels
- Image alt text; avoid flashing/strobing content

## Accessibility QA Checklist (extract)
- Labels and roles present; names match visuals
- Focus order logical; no traps
- All actions available without gestures; keyboard- and switch-operable
- Color is not the only indicator; error text provided
- Live regions for dynamic updates; polite/assertive as appropriate
