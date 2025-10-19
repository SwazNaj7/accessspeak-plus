# Security & Privacy

## Identity & Auth
- OIDC/OAuth2 with PKCE; short-lived access tokens, rotating refresh tokens
- Device-bound biometrics (FaceID/TouchID) for local unlock; no biometric data leaves device

## Data Protection
- Encryption in transit (TLS 1.2+); at rest (AES-256).
- Field-level encryption for medical and emergency data; separate KMS keys.
- Role- and attribute-based access control; purpose-limited data access

## Privacy Controls
- Granular sharing for disability info and community anonymity
- On-device processing preference; opt-in for cloud models; no default retention for media
- Clear data export/delete; region-aware data residency

## Safety & Abuse Prevention
- Moderation pipelines; blocklists; rate limits; CSAM and harassment detection (privacy-respecting)
- SOS features resistant to spoofing; emergency escalation paths

## Compliance & Auditing
- WCAG-first SDLC; DPIA where required; HIPAA-adjacent safeguards for medical profile
- Logging with PII redaction; tamper-evident audit trails for critical actions

## Threats & Mitigations (selected)
- Account takeover: 2FA, suspicious login detection, device verification
- Injection/XSS: parameterized queries, CSP, strict input validation, output encoding
- Model abuse: adversarial input checks, size/time limits, consent prompts for recordings
- Availability: rate limiting, WAF, autoscaling, circuit breakers, multi-region failover
