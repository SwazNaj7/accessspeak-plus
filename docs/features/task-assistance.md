# Feature Spec: Task Assistance (Requests/Help)

## Summary
Enable users to request assistance for tasks (e.g., documentation pickup) with safe matching, scheduling, and in-app communication, respecting user privacy and accessibility needs.

## Goals
- Make it fast and safe to create assistance requests
- Provide clear coordination between requester and helper
- Support diverse accessibility preferences and safety controls

## Key User Stories
- As a user, I can request help for an errand within a time window and location.
- As a user, I can specify accessibility notes and privacy level (e.g., share partial info until matched).
- As a helper, I can discover nearby tasks, propose a time, and chat to coordinate.
- As a requester, I can track progress, share status with trusted contacts, and rate the experience.

## Flow
1) Create Request
- Choose category (Errand, Paperwork, Mobility, Tech Help, Other)
- Title, description (Easy Read guide available)
- Time window, location (map or address), budget/tip (optional)
- Accessibility notes (e.g., “prefer text chat”, “step-free pickup”)
- Privacy level (public to verified helpers, private to trusted network)
- Safety options (share live location with contacts, meeting location suggestions)

2) Matching
- Broadcast to eligible helpers based on location, rating, verification, schedule
- Helpers apply or system recommends matches
- Requester accepts and confirms

3) Coordination
- In-app chat with templates and saved phrases
- Status updates (accepted, en route, arrived, completed)
- Real-time map (optional)

4) Completion
- Mark complete; rate both sides; optionally tip; export receipt

## Data
- `tasks`: requester_id, category, title, description, location, time_window, accessibility_notes, privacy_level, status
- `matches`: helper_id, status, proposed_time
- `messages`, `ratings`

## Accessibility
- Wizard with clear steps; all actions available via buttons (no gestures-only)
- Voice input for description; TTS readback; Easy Read content
- High contrast, large targets; screen reader labels for status changes (live regions)

## Safety & Privacy
- Identity verification for helpers; background checks where legal
- Privacy-preserving location sharing and masked contact methods
- Panic button within chat/task
- Content moderation for chat

## Metrics
- Time from creation to accepted match
- Completion success rate and satisfaction
- Safety incident rate (target zero) and response times

## Risks & Mitigations
- Mismatch of expectations → structured forms + templated clarifications
- No-shows → deposit/commit signals, rating weighting
- Abuse → verification, rate limits, reporting, human review
