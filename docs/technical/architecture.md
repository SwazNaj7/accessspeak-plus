# Technical Architecture

## Platforms
- Mobile: iOS (SwiftUI) and Android (Kotlin/Jetpack Compose) with shared domain via SDK or Kotlin Multiplatform for shared logic (optional). Alternative: Flutter/React Native for single codebase with native accessibility bridges.
- Web: React (Next.js/Remix) with strong a11y tooling and SSR for performance.

## Backend
- API: GraphQL (Apollo) or REST (FastAPI/NestJS) with real-time via WebSockets/GraphQL Subscriptions.
- Services:
  - User & Auth Service (OAuth2/OIDC, biometric on-device)
  - Profile & Personalization Service
  - Communication Service (STT/TTS, Sign-to-Text pipeline)
  - Mapping Service (Google Maps + overlays, caching, offline tiles)
  - Community Service (forums, resources, events)
  - Tasks Service (assistance requests, matching, messaging)
  - Emergency Service (trusted contacts, SOS, location sharing)
- Data: PostgreSQL (primary), Redis (cache/queues), S3/GCS (media), Timescale extension for telemetry.
- Messaging: NATS/Kafka for events (elevator outage, task updates, emergency pings).

## ML/Media
- STT: Device-first (OS APIs) with server fallback (e.g., Vosk/Whisper) respecting privacy.
- TTS: OS voices; server custom voices via Polly/Cloud TTS.
- Sign-to-Text: Edge model (pose/keypoint) + server refinement; opt-in; no retention by default.
- Content moderation: On-device filters + server rules for community safety.

## Offline
- Mobile: Local DB (SQLite/Room/CoreData); background sync; offline queues.
- Web: Service Worker for caching, offline mode for critical features (phrases, emergency card).

## Observability
- Metrics (Prometheus/OpenTelemetry), logs with PII redaction, traces.
- Feature flags and remote config.

## Deployment
- Containers; Kubernetes; blue/green for critical services; global CDN for static and tiles.
