# Data Model (Conceptual)

## Users
- id, email, auth_provider_ids, created_at
- profile: display_name, avatar_url, locale, timezone
- disability_profile: ["deaf", "blind", "low_vision", "mobility", "cognitive", "speech"], custom_notes
- accessibility_prefs: text_scale, contrast_mode, reduce_motion, input_method, haptics, easy_read_level
- privacy_settings: share_disability (boolean), community_anonymous (boolean), data_sharing_levels

## Assistive Devices
- id, user_id, type, status, last_seen, metadata (battery, connected)

## Phrases
- id, user_id, category_id, text, tts_voice, sort_order, is_favorite
- categories: id, user_id, name, color

## Communication History
- id, user_id, mode (stt, tts, sign), transcript, language, duration, exported_at

## Map Entities
- locations: id, name, address, geo(lat,lng), features {ramps, elevators, restrooms, parking, seating, lighting}
- reviews: id, location_id, user_id, rating, text, media_urls, created_at, verification_flags
- outages: id, location_id, type (elevator, ramp), status, starts_at, ends_at, source

## Routes
- id, from_geo, to_geo, preferences (avoid_stairs, prefer_elevators, curb_cuts), path_geometry, duration

## Learning
- lessons: id, title, level, media_url, transcript_url
- progress: id, user_id, lesson_id, status, score, last_practiced_at

## Community
- forums: id, name, description, disability_tags[]
- posts: id, forum_id, user_id, title, body, media_urls, created_at, is_anonymous
- comments: id, post_id, user_id, body, created_at
- experts: id, user_id, credential, verified_at
- events: id, title, location, starts_at, ends_at, url
- resources: id, title, category, link, description, region

## Tasks (Assistance)
- tasks: id, requester_id, category, title, description, location, time_window, accessibility_notes, privacy_level, status
- matches: id, task_id, helper_id, status, proposed_time
- messages: id, task_id, sender_id, body, created_at
- ratings: id, task_id, rater_id, ratee_id, score, comment

## Emergency
- trusted_contacts: id, user_id, name, relationship, phone, email, share_location (boolean)
- emergency_profiles: id, user_id, medical_info, protocols, preferred_hospital
- sos_events: id, user_id, started_at, resolved_at, location_trace[]
