# Optional Cadence writing emails

Proposed for review. Public subscriptions are disabled.

A visitor can watch the beat walkthrough, try a lesson and compare apps without subscribing. A separate, unchecked opt-in on the resource hub asks for an email address and consent to writing exercises and release news in English. A local preview simulates the form without making a request. The fallback points to an open exercise.

The static site cannot keep provider credentials. The proposed Supabase Edge Function validates the exact origin and form fields, applies the existing atomic limiter with separate hourly HMAC buckets for address and network, then requests a double opt-in from Brevo. The function never receives lyrics, search terms or audio and writes no subscriber table. The service must retain evidence of confirmation and honour unsubscribe requests. The existing hourly counter table cleans old buckets on the next claim after two hours.

The alternatives were a single opt-in list and a second database of subscriber addresses. A confirmation email helps protect writers from unwanted subscriptions. One provider reduces the places that hold addresses. It introduces delivery, cost, retention and sender verification dependencies. Review the provider and the published privacy wording before enabling it.

Rollback by disabling the form in the template, rebuilding the resource hub and disabling the function. Keep unsubscribe working for existing members. No database migration is required.
