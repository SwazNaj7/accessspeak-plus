# UX & Accessibility Testing Protocols

## Standards & Targets
- WCAG 2.1 AA minimum; AAA where feasible
- Platform-specific guidelines: iOS Human Interface Guidelines (Accessibility), Android Accessibility, ARIA for Web

## Testing Cadence
- Design reviews at wireframe and prototype stages with a11y leads
- Automated checks on each PR (axe, eslint-plugin-jsx-a11y, lighthouse, pa11y)
- Manual assistive tech sweeps per release
- Quarterly audits with external experts and users with disabilities

## Modalities & Tools
- Screen reader testing: VoiceOver (iOS/macOS), TalkBack (Android), NVDA/JAWS (Windows)
- Magnification/Zoom; High contrast; Reduced motion; Switch control; Voice control
- Keyboard-only navigation on web; Gamepad/remote emulation where relevant

## Scenarios (Extract)
- Onboarding and disability selection with full keyboard/switch/voice operability
- Dashboard customization without drag-only interactions
- Communication Hub live captions and adjustable TTS
- Map alternative list view and details fully navigable
- Task Assistance wizard with Easy Read mode
- Emergency button reachable, focusable, operable, and cancellable

## Acceptance Criteria Patterns
- All actionable elements have accessible names/roles/states
- No focus traps; visible focus indicator
- Color not sole means; text alternatives present
- Live announcements for state changes with appropriate politeness
- Performance thresholds: < 2s typical interactions, < 500ms real-time updates

## User Testing
- Recruit across disability profiles; compensate participants
- Mixed methods: moderated sessions, unmoderated tasks, analytics review
- Measure task completion, time-on-task, errors, SUS, and qualitative feedback

## Regression Suite
- Snapshot of key journeys with automated a11y checks and smoke tests
- Real device matrix for mobile; top browsers for web
