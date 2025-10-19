# Feature Spec: Dashboard Personalization

## Summary
A personalized dashboard adapts modules, layout, and defaults based on the user’s disability profile and accessibility preferences selected during onboarding and updated anytime in settings.

## Goals
- Reduce cognitive load with relevant, high-priority tiles
- Ensure critical actions (Emergency, Communication) are always accessible
- Respect individualized accessibility preferences across devices

## Scope
- Disability profile selection (multi-select) drives default tile set and ordering
- Quick-access tiles with large targets; reorder and pin/unpin
- Device status indicators for connected assistive devices
- News/updates panel tuned to interests and locale
- Always-visible Emergency button

## Default Tile Matrix (by profile)
- Deaf/HoH: Communication Hub, Saved Phrases, Learning (sign), Community, Map, Emergency
- Blind/Low Vision: Communication (TTS/STT), Map (list-first), Emergency, Tasks, Devices, Community
- Mobility: Map (accessible routes), Tasks (assistance), Emergency, Community, Events
- Cognitive/Neurodivergent: Easy Read toggle, Tasks (guided), Learning, Routine shortcuts, Community
- Speech: Text-to-Speech, Saved Phrases, Communication History, Tasks, Emergency

Tiles are additive for multi-profile users; ordering uses weighted priorities with user overrides.

## Personalization Engine
- Inputs: disability_profile[], accessibility_prefs, usage analytics (local), device capabilities, location context (optional)
- Outputs: ranked list of modules, layout density, default settings (contrast, font size, motion)
- Rules:
  - Safety-first: Emergency tile persistently visible
  - Respect user overrides: manual order and visibility are sticky
  - Reduce motion, increase contrast and type scale per prefs/OS
  - Provide alternatives for gestures (explicit controls)

## Interactions
- Edit mode: “Customize” → reorder via up/down buttons and drag (if enabled), toggle visibility, change tile size
- Quick settings: contrast, text size, Easy Read, haptics
- Announcements: Live region updates when layout changes; tutorial hints on first edit

## Data
- `user_dashboard_config`: tile_order[], hidden_tiles[], tile_size_map, last_modified
- `usage_local`: recent_tiles[], dwell_time (stored locally with opt-in)

## Accessibility
- Screen reader: Landmarks for header, tiles, news; logical focus order
- Keyboard/switch: Full operability for reordering via buttons
- Voice: Actionable labels ("Open Communication Hub", "Move tile up")

## Telemetry & Success
- Task completion rate for primary modules per profile
- Time-to-action for Emergency and Communication tiles
- Customization adoption and reversions

## Risks & Mitigations
- Over-personalization hides useful features → show “All apps” library
- Complexity of multi-profile conflicts → weighted merge + user overrides
- Performance on low-end devices → cache configs, defer non-critical modules
