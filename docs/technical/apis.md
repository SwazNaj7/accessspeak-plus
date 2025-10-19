# APIs (Outline)

## Auth & Users
- POST /auth/login, /auth/register, /auth/refresh
- GET/PUT /me
- GET/PUT /me/preferences (accessibility, privacy)
- GET /me/devices, POST /me/devices

## Dashboard
- GET /dashboard: personalized modules and quick actions

## Communication
- POST /stt/stream (WS) → transcript events
- POST /tts (text → audio)
- POST /sign/translate (video → text) [async job + callback]
- GET /phrases, POST /phrases, PUT /phrases/:id, DELETE /phrases/:id
- GET /phrases/categories, POST /phrases/categories

## Mapping
- GET /map/locations?filters=...
- POST /map/locations (contribute)
- GET /map/locations/:id
- POST /map/reviews
- GET /map/outages/nearby
- POST /routes (accessible routing)

## Learning
- GET /lessons, GET /lessons/:id
- GET/PUT /progress/:lesson_id

## Community
- GET /forums, GET /forums/:id/posts, POST /forums/:id/posts
- POST /posts/:id/comments
- GET /experts
- GET /events, GET /resources

## Tasks (Assistance)
- POST /tasks (create request)
- GET /tasks?mine=..., GET /tasks/:id
- POST /tasks/:id/matches (apply/accept)
- WS /tasks/:id/updates (status + chat)
- POST /tasks/:id/ratings

## Emergency
- GET/POST /trusted-contacts
- GET/PUT /emergency/profile
- POST /sos (start), POST /sos/:id/resolve
- WS /sos/:id/telemetry

## Webhooks/Callbacks
- POST /callbacks/sign-translate/:job_id

## Notes
- All endpoints enforce scopes and privacy levels. PII minimized in logs.
