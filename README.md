# Brand Name Changes website

The public website for **Brand Name Changes Ltd** and **Cadence**. The frontend is plain HTML, CSS and JavaScript with no build step. Production is served from GitHub Pages at [brandnamechanges.com](https://brandnamechanges.com).

See [global search and regional rollout](docs/seo/GLOBAL-SEARCH.md),
[architecture](docs/ARCHITECTURE.md) and [development](docs/DEVELOPMENT.md).

## Cadence artist sessions

Preview the [interactive feature recordings](cadence/index.html#session-rhyme), [beat walkthrough](cadence/resources/index.html#free-studio), [comparison exercise](cadence/resources/best-songwriting-app-ios-android/index.html#bilingual-test) and [language directory](cadence/languages/index.html) through the local server below. The optional email flow is disabled for public use. See [artist session checks](docs/DEVELOPMENT.md#artist-session-checks).

The [Android guide](cadence/songwriting-app-android/index.html#free-local-writing) and [iPhone and iPad guide](cadence/songwriting-app/index.html) explain free local writing. The [buyer guide](cadence/resources/choosing-a-songwriting-app/index.html) compares song limits and filters by device, task and access. Cadence supports unlimited local writing, recording, arrangement, mixing and export without an account or subscription on both platforms. See [the storefront checks](docs/DEVELOPMENT.md#storefront-checks) before publishing.

## What is here

The [organic-search guide](docs/SEARCH-GROWTH.md) covers the five Cadence search
pages, browser-only rhyme tool, dictionary licensing, regeneration and measurement.

```text
index.html                         Company landing page
cadence/index.html                 Cadence product page
cadence/cadence.css                Cadence product-page art direction and responsive layout
cadence/media-policy.js            Lazy loading and deterministic scroll-scrub policy
cadence/phone-stage.js              Live GLB screen binding and scroll-driven camera controller
cadence/v3-scenes.js                Authored-camera V3 scene loader and scroll controller
cadence/feedback/index.html        Four-step private product feedback form
cadence/feedback/*.js              Validation, recovery and resumable upload client
cadence/feedback/feedback.css      Feedback-page presentation
privacy.html                       Privacy policy
terms.html                         Terms of service
support.html                       Support and FAQ
delete-account.html                Account-deletion instructions
supabase/migrations/               Private feedback schema and Storage bucket
supabase/functions/                Feedback intake and upload verification
scripts/                           Private import/export operator tools
assets/cadence/                    Verified capture manifest and web-ready Blender media
tests/                             Frontend, backend, schema and data-tool contracts
```

`cadence.html` is a compatibility redirect. The canonical product URL is `/cadence/`; this avoids a file/directory collision with `/cadence/feedback/`.
GitHub Pages also serves clean legal URLs (`privacy.html` → `/privacy`).

## Android listening links

`.well-known/assetlinks.json` associates `brandnamechanges.com` with the
Google Play-signed `io.cadenceapp.mobile` package. Its SHA-256 fingerprint was
read from the Play Developer API `generatedApks.list` response for versions
106, 107 and 108, which all returned the same signing key. Do not substitute
the local upload or emulator debug certificate. The app manifest restricts
handling to `/cadence/listen/`; the association file alone cannot make an older
installed build handle HTTPS links. After the manifest-bearing Play build is
distributed, test a Play-signed installation with `pm verify-app-links` and
`pm get-app-links`. The listening page's explicit **Open in Cadence** button
provides the custom-scheme fallback until then.

## Local preview

The [beat-writing lesson](cadence/resources/writing-rap-lyrics-over-a-beat/index.html)
includes a free, device-local worksheet and a blank text download. See
[lesson maintenance](docs/seo/BEAT-TO-DEMO-LESSON.md) for its content and evidence boundaries.

```bash
cd /path/to/bnc-site
python3 serve.py
```

Open `http://127.0.0.1:8000`. The development server supports the same clean routes and media byte ranges used in production, so scroll-seeking video can be reviewed locally.

## Validation

Regenerate editorial pages before validation (the second and third commands extend the
sitemap produced by the first):

```bash
node scripts/build_search_pages.mjs
node scripts/build_resource_hub.mjs
node scripts/build_international_pages.mjs
node scripts/build_growth_pages.mjs
```

```bash
python3 -m unittest discover -s tests -p '*test*.py' -v
node --test tests/*.test.mjs
deno test supabase/functions/cadence-beta-feedback/handler.test.ts \
  supabase/functions/cadence-beta-feedback/store.test.ts \
  supabase/functions/cadence-search-events/handler.test.ts \
  supabase/functions/cadence-letters/handler.test.ts
deno check cadence/feedback/feedback.js \
  cadence/media-policy.js \
  supabase/functions/cadence-beta-feedback/index.ts \
  supabase/functions/cadence-letters/index.ts
```

## Deploy

Push a reviewed commit to `master`. GitHub Pages publishes the static files at
`brandnamechanges.com`; there is no package install or build command. Confirm the
custom-domain and HTTPS settings remain enabled in the repository's Pages
settings, then verify:

1. `https://brandnamechanges.com/cadence`
2. `https://brandnamechanges.com/privacy`
3. `https://brandnamechanges.com/terms`
4. `https://brandnamechanges.com/support`
5. `https://brandnamechanges.com/cadence/feedback/`

The live response should identify GitHub Pages and return HTTP 200 for each URL.

## Store-console URLs

Keep these exact URLs in both store consoles:

- https://brandnamechanges.com/privacy
- https://brandnamechanges.com/terms
- https://brandnamechanges.com/support  ← these are what App Store review needs.
- https://brandnamechanges.com/delete-account

The browser acceptance pass covers 320, 375, 390, 430, 768, 1024 and 1440 pixel viewports, forward and reverse scrubbing, the four-stage feedback journey, error-summary focus, broken media, internal links and horizontal overflow.

## Cadence media provenance

Feature media must resolve to the populated demo account and the capture metadata in `assets/cadence/source-capture-manifest.json`. Validate the locked Arctic, Neon and Crimson captures before rendering:

```bash
python3 scripts/cadence_capture_manifest.py validate \
  --manifest assets/cadence/source-capture-manifest.json \
  --source-root /path/to/locked-captures \
  --require-themes arctic neon crimson
```

`assets/cadence/workflow-capture-manifest.json` separately locks the current-build library, transcription, rhyme, arrangement and mix source recordings to their shipped MP4 derivatives. The workflow manifest records the exact simulator, populated account, project, screen/control state, capture time, source checksum and derivative checksum so a polished Blender render cannot disguise stale or invented app pixels.

`assets/cadence/live-3d-manifest.json` locks the exported Blender roots, runtime versions and checksums for every public GLB, screen texture, V3 poster and vendored runtime file.

The navigation mark is generated from the native component, not redrawn by eye:

```bash
node scripts/render_cadence_mark.mjs \
  /path/to/cadence/apps/mobile/src/components/CadenceLogo.tsx \
  assets/cadence
```

The middle product journey uses one persistent live Blender handset. `cadence/phone-stage.js` maps scroll position to its camera orbit and current verified app recording. The source-locked V3 Library and Themes scenes use their own authored desktop/mobile cameras through `cadence/v3-scenes.js`; only an on-screen V3 scene retains a WebGL context. Reduced-motion, data-saving and unavailable-WebGL visitors receive verified posters without downloading the GLB or MP4.

## Feedback service deployment

The form writes only through the `cadence-beta-feedback` Edge Function. Browser roles have no direct table or bucket access.

Required operator environment:

```text
SUPABASE_PROJECT_REF
SUPABASE_URL
SUPABASE_SERVICE_ROLE_KEY
SUPABASE_ACCESS_TOKEN
SUPABASE_DB_PASSWORD
```

Link the intended Cadence project, apply the reviewed migration, set a new private salt, and deploy the public intake function:

```bash
supabase link --project-ref "$SUPABASE_PROJECT_REF"
supabase db push --linked
openssl rand -hex 32
supabase secrets set FEEDBACK_IP_SALT='<generated value>' --project-ref "$SUPABASE_PROJECT_REF"
supabase functions deploy cadence-beta-feedback --project-ref "$SUPABASE_PROJECT_REF" --no-verify-jwt
```

The function itself enforces the production/local origin allowlist, field and file bounds, a timing trap, a honeypot and a salted per-IP rate limit. Optional evidence uses server-issued signed TUS paths in the private `cadence-feedback-evidence` bucket. Written answers are committed before an upload starts.

## Import the two original Google Form responses

Keep the source CSV outside this repository. The importer expects the original 27-column export, parses Google’s month/day timestamp in `Europe/London`, retains the complete legacy payload and ignores a row already imported with the same SHA-256 identity.

```bash
SUPABASE_URL='https://project.supabase.co' \
SUPABASE_SERVICE_ROLE_KEY='<private service key>' \
python3 scripts/import_cadence_feedback.py '/private/path/Form Responses 1.csv'
```

Run the same command a second time to prove idempotency: it should report zero inserted rows and two skipped duplicates.

## Export responses

Exports intentionally include participant answers and contact details. They exclude IP, invitation, completion and deduplication hashes plus request user-agent data. The tool refuses to put an export inside the Git repository.

```bash
SUPABASE_URL='https://project.supabase.co' \
SUPABASE_SERVICE_ROLE_KEY='<private service key>' \
python3 scripts/export_cadence_feedback.py --output '/private/path/cadence-feedback.json'
```

Use a `.csv` suffix for a spreadsheet-friendly export. Delete temporary verification exports when the check is complete.

## Privacy boundary

- Responses and optional evidence are private product-research data.
- They are not public testimonials or advertising assets without separate permission.
- Source CSV files, exports, local environment files and Supabase CLI state stay outside Git.
- Public `anon` and `authenticated` roles have no table or Storage policy granting feedback access.
- Access or deletion requests go to `hello@brandnamechanges.com`.

## Production release

GitHub Pages publishes the default branch and uses the checked-in `CNAME`. Before pushing, run the complete validation block, inspect the staged diff, scan for secrets and confirm that no response CSV or export is tracked. After deployment, verify:

- `https://brandnamechanges.com/cadence/`
- `https://brandnamechanges.com/cadence/feedback/`
- `https://brandnamechanges.com/support`
- `https://brandnamechanges.com/privacy`
- `https://brandnamechanges.com/terms`
- `https://brandnamechanges.com/delete-account`

### Search content

The search architecture groups related queries around useful workflows, with type-beat and Android entry pages, product introductions for all 20 downloadable packs, English pack-specific writing guides and regional download guidance. See `docs/seo/ALL-LANGUAGE-COVERAGE.md` for the 248-query hypothesis map, observed competitor reports and remaining evidence gaps; historical traffic bands remain in `docs/seo/GLOBAL-SEARCH.md`. After all generators, run `python3 scripts/audit_crawl.py`; the sitemap lists 98 URLs. Published coverage is not proof of indexing or page-one rankings.

### Language tools and acquisition counts

Run `node scripts/build_growth_pages.mjs` after the three generators above.
This adds the source-attributed French/Spanish browser tools to the sitemap.
The independent data builder is `scripts/build_public_romance.py`; it requires
the exact source files/revisions in `cadence/search/public-romance-provenance.json`.
Do not substitute mobile-app packs. Run `node --test tests/public_romance.test.mjs`
and `deno test supabase/functions/cadence-search-events/handler.test.ts` alongside
the full suite. Operator guides are in `docs/seo/growth/`; private reports and
outreach logs stay outside this public repository.

### Feature walkthrough

The public [Cadence guide](https://brandnamechanges.com/cadence/guide/) explains where to find and use 14 writing, recording, language and export workflows. Edit `content/feature-guide.mjs` and regenerate with the fourth generator. Follow `docs/seo/growth/FEATURE-GUIDE.md` when app controls change.

The guide includes workflow shortcuts, local feature lookup and an optional 3D handset. Its reading content stays static; 3D is fetched only on request, with still-image and lightweight fallbacks.

## Web-design preferences

Use Motion, Kokonut UI and Bklit UI for relevant animation, components and data visualisation. See `AGENTS.md` and `docs/WEB-DESIGN-STACK.md` for the integration and accessibility rules. This preference does not itself add frontend dependencies.

### Search discovery follow-through

Current Google/Bing inspection results, the dated query/country/device baseline, native-review requests and external dependencies are recorded in `docs/seo/growth/INDEXING.md`, `BING.md`, `QUERY-IMPROVEMENTS.md` and `EXECUTION.md`. Keep account exports and recording sources private. Search-console submission receipts are not ranking or indexing guarantees.

## Client projects

`/work-with-us/` presents client services alongside the product studio. `/services/` is its canonical alias; `/contact/` uses the same generated enquiry form. Fictional concept previews under `/work-with-us/concepts/` are noindex demonstrations with local-only booking/quote interactions.

Run `node scripts/build_studio_pages.mjs` after the existing editorial generators. The search generator preserves the two new indexable URLs; concept and native result pages stay outside the sitemap. Validate with `node --test tests/services.test.mjs`, `deno test supabase/functions/studio-enquiry/handler.test.ts` and `deno check supabase/functions/studio-enquiry/index.ts`, plus the full validation block above.

The homepage showcase and services comparison are authored in `content/studio-experience.mjs`. Each concept has its own composition in `content/concept-layouts.mjs` and loads `work-with-us/concepts.css`. The project switcher uses static images. Only the Volt concept loads the optional lighting renderer. Run the browser scripts documented in [Development](docs/DEVELOPMENT.md) for rendered visibility, responsive journeys and graphics fallbacks.

Bristol and London have complete service/enquiry pages under `/work-with-us/`, with a consistent studio entity and city-specific service metadata. See [local SEO operations](docs/services/LOCAL-SEO.md) for profile and Search Console release steps.

**Enquiry backend:** the function, additive abuse-counter migration and server-side mail configuration were activated on 26 October 2026; native and enhanced production test messages reached the studio inbox. Follow the operator checklist for subsequent deployments. See [operations](docs/services/OPERATIONS.md), [design](docs/services/DESIGN.md) and [credits](CREDITS.md). Publishing a reviewed merge to master deploys the static site through GitHub Pages.


Spanish dictionary ranking can be rebuilt with the pinned offline authoring
dependency documented in [Development](docs/DEVELOPMENT.md). The buyer guide
includes anonymised workflow experiences and a blank comparison scorecard; neither
is presented as an independent controlled benchmark.

Homepage performance assets: run `node scripts/build_home_performance.mjs` after shared CSS/script/image changes (also called by the studio builder). See [development instructions](docs/DEVELOPMENT.md#homepage-loading-and-asset-versions) and [cache deployment scope](docs/services/STATIC-ASSET-CACHE.md).

The studio presents client services independently. A footer link leads to Cadence. The fictional websites demonstrate reservations, lighting estimates and appointment selection without sending data.

The three fictional [studio studies](/work-with-us/#proof) pair a still cover with a motion sequence on the project page. Regenerate with `node scripts/build_studio_pages.mjs` and check the pages with `node scripts/verify_studio_motion.cjs` against the local preview.
