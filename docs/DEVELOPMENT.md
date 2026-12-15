# Development

## Prerequisites

- Python 3.11 or newer;
- Node.js with the built-in test runner;
- Deno;
- Supabase CLI for deployment only.

No frontend package install is required. Editorial source changes must be
regenerated with `node scripts/build_search_pages.mjs` followed by
`node scripts/build_resource_hub.mjs`,
`node scripts/build_international_pages.mjs` and `node scripts/build_growth_pages.mjs`. Keep generated pages with their sources.

Resource content lives in `content/resources/guides/` and
`content/resources/comparisons/`. Keep source checks truthful and update their
dates only after rechecking the cited product information. Do not imply hands-on
testing from a vendor-documentation comparison or invent ratings and authors.

## Workflow

1. Preview with `python3 serve.py`.
2. Add or update a contract test before changing behavior.
3. Run the validation block in `README.md`.
4. Exercise affected pages at 320, 375, 390, 430, 768, 1024 and 1440 pixels.
5. Stage only named files and inspect the staged diff.

## Storefront checks

For an offer change, compare the current public listing and its version with the platform-specific copy. The Apple copy uses App Store 1.0.1. Check each regional name against Apple’s catalogue for ID 6778554520. Keep Google Play plan language tied to its own listing. Check the limits on the linked Songcraft and Song Cage plan pages and the Rhymer’s Block Pro inclusions before updating review dates.

The [Google Play listing](https://play.google.com/store/apps/details?id=io.cadenceapp.mobile) and [App Store listing](https://apps.apple.com/gb/app/cadence-songwriting-studio/id6778554520) both describe unlimited free local writing, recording, arrangement, mixing and export with no account required. Keep each name attached to its own store ID. Private sync and hosting shared songs require membership. Keep translated offers, support, payment information and comparison filters consistent. Date the terms revision when it is published.

For on-device checks, use the public build without a subscription. Save four separate lyric drafts, close the app, reopen and edit the fourth offline. Record a take, arrange it and export the mix. Verify private sync separately. A free download alone cannot verify those features.

After rebuilding, run `node --test tests/download_intent.test.mjs tests/android_discovery.test.mjs tests/app_shortlist_model.test.mjs` and `node scripts/verify_app_shortlist.cjs` with the loopback settings below. Check the store links on mobile and desktop. On the songwriting and rap pages, verify that each ten-second recording waits for play and can be paused and scrubbed without scripts. The two rhyme lessons should lead with the lesson and offer the stores after the exercise. No migration or external setup is required.

## Artist session checks

Run the generators in the README and the existing studio builder. Then run the README tests and these checks from the repository root.

```sh
python3 scripts/audit_crawl.py
deno test supabase/functions/*/*.test.ts
deno check supabase/functions/*/index.ts
node scripts/verify_artist_sessions.cjs
node scripts/verify_phone_scroll.cjs
```

The browser checks need Chrome, Playwright and the local server. Set `BNC_PREVIEW_URL` to its loopback origin and `BNC_PLAYWRIGHT_PATH` if Playwright is installed outside the repository. The artist check covers seven widths, chapter jumps, timed beat walkthrough navigation, both Romance dictionaries and preview consent. The phone check stalls the model download, blocks third-party network requests, checks the four clips and rhyme cues, and exercises pause, enlarge, export and lightweight fallbacks. The recordings predate the current app UI. Check menu names against the current guide and review screen contents before replacing a clip. The native player remains available without JavaScript on the two longer films. Unit tests inject email responses. No signup or provider access is needed.

Keep a separate review for the product, price and comparison copy, the two dictionaries, and the language sessions. Check the referenced app versions, links, natural phrasing and pronunciation. Check the Android writing offer separately from audio and cloud features. Update `content/published-page-updates.json` after actual publication only.

### Optional email activation

The release template defaults to `data-enabled="false"` in `content/resources/studio.mjs`. Only loopback or other non-production previews show the simulated form. They save and send nothing. After separate approval, verify the Brevo sender, confirmation template, list, suppression rules, privacy text and unsubscribe link. Configure the function environment with `LETTERS_BREVO_KEY`, `LETTERS_LIST_ID`, `LETTERS_TEMPLATE_ID` and a unique random `LETTERS_RATE_SALT` of at least 32 characters. Never put values in the repository.

Confirm the existing rate-limit RPC and trusted proxy address are available. Check confirmation, duplicate, unsubscribe and provider failure paths using an authorised test address before opening signup. Enable the template only once the function and list are ready. Regenerate the hub. A 202 response acknowledges a request. Only a confirmed contact counts towards list growth.

## Cadence product media

- Use approved, populated-account product captures; never substitute invented interface imagery for feature proof.
- Keep source recordings and Blender scenes in the controlled marketing asset library. Commit only web-ready MP4/WebP derivatives under `assets/cadence/`.
- Validate `assets/cadence/source-capture-manifest.json` against the controlled source directory before rendering. Theme renders must keep the project, screen, lyric text, crop and in-app control fixed while only the theme changes.
- Keep `assets/cadence/workflow-capture-manifest.json` aligned with every hero and feature derivative. Each entry must point to a capture from the current app build and populated demo project; update both source and derivative checksums whenever that evidence changes.
- The native navigation mark is generated by `scripts/render_cadence_mark.mjs` from `apps/mobile/src/components/CadenceLogo.tsx`; do not substitute the square app icon.
- Export the approved Blender handset to GLB with the screen material named `MAT-F03V5-screen-b01-v8-library`. Optimise each public model with `gltf-transform optimize --compress draco --texture-compress webp`; the current files must remain below 250 KB.
- Keep the pinned model-viewer bundle and its licence in `assets/vendor/`. Do not replace it with a runtime CDN import.
- Keep the pinned Three.js module, addons, Draco decoder and licence in `assets/vendor/three/`; V3 must preserve its authored camera and must not load Three.js from a CDN.
- Render every feature inside the live handset. `cadence/phone-stage.js` attaches the verified screen recording only when its chapter becomes active, seeks it from scroll progress and updates both the base-colour and emissive material maps. Wait for the outstanding video seek to finish before applying the newest scroll target. The hero selector decodes its selected still on demand and keeps the current view visible until the next one is ready. Do not add loop, autoplay, fake pause controls or baked marketing copy.
- Use `cadence/v3-scenes.js` only for source-locked authored scenes. Desktop and mobile GLBs are distinct compositions, not responsive resizes. Keep mobile Themes at its 780:4000 normal-flow ratio, and dispose off-screen renderers before another V3 scene becomes active.
- Encode web derivatives as H.264/yuv420p with faststart, a six-frame GOP and no audio. `scripts/encode_cadence_scrub_media.sh` also removes simulator status chrome; `scripts/render_cadence_phone_batch.sh` performs the Blender handset render and bounded FFmpeg composite on Clevo.
- The feedback page uses its own optimised GLB and a verified still screen texture. Its existing cutout remains only as the poster fallback.
- Run Blender/FFmpeg batches on Clevo under `/home/luke/blender-cad-motion/cadence-website-v2/`; copy only final MP4/WebP derivatives back to this repository. Keep frame sequences, source recordings and derived `.blend` files on Clevo.
- Reduced-motion, `saveData` and unavailable-WebGL modes must not attach MP4 sources. The WebP poster is the complete fallback.
- Responsive product captures must set `height: auto` whenever CSS overrides their intrinsic width; HTML width and height attributes reserve space but must not distort the rendered image.
- Before release, confirm no horizontal overflow or broken media at every locked width; scroll forward and backward through every demonstration and prove every clip stays paused while only the active scene time changes. At 200% zoom confirm the form remains usable and all primary mobile targets are at least 44 pixels high.

Independent visual acceptance is mandatory. A verifier who did not author the renders must explicitly check text, screen, crop, theme, current in-app control, status chrome, aspect ratio and the absence of decorative boxes or invented UI.

## Feedback changes

Keep browser validation in `form-model.js`, transport behavior in `api-client.js` and DOM behavior in `feedback.js`. Mirror every browser constraint at the Edge Function boundary; client checks are user assistance, never authorization.

Schema changes require a new timestamped migration. Do not weaken RLS or add a public Storage policy to make uploads work—uploads use server-created signed tokens.

## Troubleshooting

Resource illustrations and reading routes live in `content/resources/visuals.mjs`;
run `node scripts/build_resource_hub.mjs` after editing. Keep whole-device images
in contain-fit frames. Check 320px and desktop, keyboard table scrolling and the
no-JS reading fallback. Do not label historical render textures as current-build
screenshots; provenance is recorded in `docs/RESOURCE-HUB-REVIEW.md`.

- A clean URL returning 404 under `python3 -m http.server` is expected; use `serve.py`.
- If the form preserves answers but evidence fails, inspect TUS create/PATCH responses and then finalize status. Do not ask the tester to rewrite the response.
- If an import reports duplicates, compare only counts or hash prefixes in logs; never print participant rows during routine verification.
- If a price or plan changes, update the storefront. The website intentionally does not duplicate numerical pricing.

## Regional content and SEO

Edit `content/regions.mjs`, then run all three generators in the documented order.
The third generator owns marked FAQ/alternate blocks on the product page and the
seven country-directory routes. Edit search-page FAQs through `searchFaqs` in the
same content module. Keep structured answers equal to visible answers.

Check local storefront availability before adding a region; language metadata
must not imply new app language packs. Test reciprocal alternates, self-canonicals,
sitemap discoverability, local store links and keyboard-operable FAQ disclosures.
If regional routes disappear from the sitemap, rerun the third generator.

The alias uses proxied redirect-only DNS records and a Cloudflare 301. Check DNS,
HTTP/HTTPS and apex/www separately. A public 200 or a submitted sitemap does not
prove indexing; use Search Console page inspection and country/query reports.
The rollout guide records observed Keyword Planner ranges separately from organic
traffic and install attribution. Optional website measurement is documented in `docs/seo/growth/MEASUREMENT.md` and the privacy policy.

## Search expansion validation

Run `python3 scripts/audit_crawl.py` after the four generators. Edit added workflow copy in `content/acquisition.mjs`, existing French/Spanish copy in `content/locales.mjs`, and other pack introductions in `content/pack-locales.mjs`. The catalog is `content/language-packs.mjs`; original English pack exercises are in `content/pack-writing-exercises.mjs`. Review language-pack and platform claims against current release evidence; locale is not a promise of translated UI. Keep private GSC exports outside the public repository. See `docs/seo/GLOBAL-SEARCH.md`, its historical 109-query map, and `docs/seo/ALL-LANGUAGE-COVERAGE.md` with the all-pack research map.

The fourth generator also regenerates the optional measurement function's route
allowlist from the completed sitemap. Deploy `cadence-search-events` after adding
landing routes, using the existing project and JWT configuration. This updates
allowed public paths; it does not change consent, collected dimensions or RLS.

## Maintaining the app guide

Public French/Spanish rhyme examples are authored in `content/rhyme-examples.mjs`
and rendered by the fourth generator. Each listed sound match must pass
`tests/rhyme_examples.test.mjs` against the public dictionary. Keep examples and
instructions in static HTML; example buttons progressively enhance that content
by selecting the documented mode and moving focus back to the search. Interaction
coverage lives in `tests/romance_example_actions.test.mjs`. Native editorial
acceptance remains separate from dictionary and automated checks.

For the beat-to-demo lesson, edit `content/resources/beat-lesson.mjs` and regenerate
with the four commands above. The model is `cadence/resources/beat-worksheet-model.mjs`;
run `node --test tests/beat-worksheet.test.mjs` for timing and download edge cases.
Check invalid values, zero-bar sections, multilingual entries, actual text
download and print layout. Do not add lyrics or worksheet fields to measurement.

The blank PDF is authored by `scripts/build_beat_worksheet_pdf.py` (ReportLab).
Regenerate with the bundled Python runtime when editing it, then run `pdfinfo`,
extract text with pypdf and inspect both Poppler-rendered pages. It is separate
from the browser's filled-note print action. `scripts/build_video_metadata.mjs`
derives the video sitemap entry during the fourth generator; do not duplicate
watch metadata manually or list decorative product scrub clips as watch videos.

Edit `content/feature-guide.mjs`; the fourth generator publishes `/cadence/guide/`. Keep chapter anchors stable and review actual app controls with each release. Run `python3 scripts/check_feature_guide_sources.py --app-root /path/to/cadence` to catch changed source labels, then perform the separate UI review. See `docs/seo/growth/FEATURE-GUIDE.md` for the update and evidence procedure.

### Guide interaction and 3D checks

`cadence/guide/guide.mjs` filters only the contents links; it never removes instructional chapters. Check empty search, no match and keyboard deep links. The 3D handset loads the existing pinned model-viewer only after Explore in 3D, shares `initialiseViewer` with the product page and retains the static poster until texture binding succeeds. Check rotation, Reset view, Use still image, failed renderer loading, reduced motion and data saving. Network-quality changes alone must not close the view. No search words are persisted or sent.


### Verified arrangement export media

The 17 October Springtime capture is published on the existing song page, with
captions and static instructions. `assets/cadence/type-beat/springtime-export-evidence.json`
records source/derivative hashes, the installed development build, edit scope
and fresh six-stem file-format evidence. Original footage and exported audio
stay private. Do not infer a finished mix or desktop import from silent footage.
The fourth generator adds both watch-page video entries from their actual
VideoObjects. Rerun the generators before the media/hash contract tests.


The international generator owns the product page's marked language-picker block.
It reads native names/routes from `content/language-packs.mjs`; preserve all 21
links and the no-JavaScript details control. The main navigation links to the
language hub; the regional hub shows native language choices before English
storefront guides. Keep the hero's mobile grid order in sync with the picker.

Feature-led search pages live in `content/feature-search.mjs`, included by
`content/acquisition.mjs`. Keep their version limits aligned with the matching
manual chapters and update the source-evidence record in
`docs/seo/growth/FEATURE-SEARCH-EXPANSION-2026-10-23.md` when controls change.
Regenerate all four layers and deploy the measurement route allowlist when adding
routes. The feature-search contract checks real destinations and FAQ/schema parity.

## Client-services pages

Edit `content/studio.mjs` and the shared form/page template in `scripts/build_studio_pages.mjs`, then run `node scripts/build_studio_pages.mjs` after the four editorial generators. Keep `/work-with-us/` and `/contact/` in the sitemap seed. Do not add fictional previews or result routes. Run the new enquiry handler tests and typecheck alongside the full suite. Native no-JS submission, preserved enhanced errors, disabled duplicate-submit button, fictional demo confirmations and reduced-motion comparison are required browser checks. See `docs/services/OPERATIONS.md` for the activated backend and local test transport.

### Studio visual acceptance

After regenerating the studio pages, run `scripts/verify_home_visibility.cjs`, `scripts/verify_studio_browser.cjs` and `scripts/verify_studio_motion.cjs` with an installed Playwright package supplied through `BNC_PLAYWRIGHT_PATH`. Use `BNC_PREVIEW_URL` to target a preview or live origin. The browser suite stubs enquiry responses and sends no mail. The motion suite saves local video and comparison endpoints under ignored `.gstack/redesign-previews/`. Inspect mobile compositions and both range endpoints; automated pixel changes alone do not establish creative quality. Test reduced-motion, save-data and unavailable-WebGL fallbacks. Do not infer visible CTAs from their bounding boxes: the homepage script checks computed opacity through their ancestors.

Local services are authored in `content/studio-local.mjs`; regenerate with the studio builder after the editorial generators. Keep the homepage identity/local-link markers and sitemap seed in sync. Run `node --test tests/local-services.test.mjs` and the full suites; the browser grid now includes the two city pages. See `docs/services/LOCAL-SEO.md` for Google profile and Search Console release steps. Volt's scoped identity and working circuit/dimmer controls are separate from studio-page styling.

### SEO reading layout

Search, international and Romance-tool generators apply `scripts/reader-layout.mjs`.
Edit that helper and `cadence/search/reader.css` / `reader.mjs`, then regenerate
all editorial layers. Preserve authored section IDs, titles, canonicals and schema.
Run the reader tests and full validation. Check mobile contents, RTL, long steps
and real rhyme results; see `docs/seo/READER-DESIGN.md` for visual contracts.

French/Spanish dictionary results are paged in batches of 100. Keep worker offsets validated, query snapshots stable across additional pages and stale responses ignored. Run `tests/romance_pagination.test.mjs` when changing lookup or rendering. Counts describe displayed versus total matches.


### Spanish dictionary frequency ordering

Use an isolated Python environment with `wordfreq==3.1.1` to run
`python scripts/enrich_spanish_frequency.py`. The full Romance source builder
also requires that pinned authoring dependency. Browser users install nothing.
The enrichment replaces only frequency values, retains every pronunciation row,
and updates the public manifest hash. Keep the full wordfreq notice and embedded
JSON attribution. General-language frequency is not lyric quality or search volume.
Run `node scripts/evaluate_spanish_ranking.mjs /path/to/private/output` for the
100-query engineering comparison and blank blind-review worksheet. Human ratings
remain blank until reviewed; the fixture is not a search-demand sample.
Regenerate all four editorial layers and run the full suites.

Workflow evidence is authored in `content/resources/workflow-evidence.mjs`.
Quotes must continue to match the approved product-page text. The downloadable
scorecard is a reader exercise, not a completed comparative benchmark.


### Romance dictionary filters

Optional starting-letter and ordering controls use the existing static form and
native details disclosure. Filtering applies to the entire match set before
pagination. The worker receives a query snapshot: changing a form field must not
change subsequent pages until a new search is submitted. Reset restores common
words first; example buttons reset filters to avoid misleading empty examples.
Prefixes preserve accents and are not fuzzy phonetic matching. No grammatical
or syllable metadata is inferred. Run filter/pagination tests and check both
languages for empty matches, reset, alphabetical pages and accented prefixes.


### Search update notifications

The final growth generator applies `content/published-page-updates.json` through
`scripts/sitemap-updates.mjs`. Record a date only after a significant content
change is confirmed live, linking its release. Rebuilds and minor navigation,
footer or styling changes do not reset dates. Omit unknown dates. Run the full
four-generator pipeline so the initial sitemap seed cannot erase the final
metadata; later append-only generators preserve it. Test date validation,
idempotence and preservation of existing video metadata.

After Pages finishes, run `python3 scripts/notify_indexnow.py URL [URL ...]` to
review the canonical sitemap allowlist, then repeat with `--submit` to notify
participating IndexNow engines. It verifies the live public ownership token and
200/no-redirect URL responses before sending. The token in indexnow.json and its
root text file is public verification material, not a secret or account key.
Do not send private preview URLs, queries, analytics or every unchanged page.
A 200 means received, 202 means pending validation; neither proves indexing.
Google discovery continues through the existing sitemap and internal links.

Follow the [storefront checks](#storefront-checks) for each platform release.
Product FAQ data comes from `content/regions.mjs` and `content/local-writing.mjs`.
Visible answers and structured data must agree.


### Query-led refinements, 6 November 2026

Existing query intent maps to existing URLs: songwriting and draft organisation
use /cadence/songwriting-app/; comparison intent uses the buyer guide; French
and Spanish dictionary intent uses the matching tools. The main page's
#for-ai-agents is a human-readable fact/reference section, not an MCP endpoint
or a ranking guarantee. It preserves current versus upcoming pricing limits.
International store icons are decorative inline SVG with visible translated
labels; test all pack routes and Arabic/Hebrew responsive layouts.


### Spanish dictionary download journey

The growth generator owns the Spanish #cadence-app panel and the compact jump
before long rhyme results. Keep both store options visible on every device;
no user-agent redirect, forced install or blocking overlay. Links retain destinations
recognised by existing consent-based measurement; lookups remain uncollected.
The browser dictionary is free; retain current versus upcoming app-plan limits.
Shared decorative store SVGs live in scripts/store-icons.mjs. Test real lookup,
jump/return preserving results, no-JS downloads, mobile targets and seven widths.
Compare search CTR separately from opt-in store visits; neither establishes installs.


### Workflow discovery paths

content/resources/workflow-routes.mjs owns task-led links near the resource-hub
introduction. Link to existing evidenced workflows and stable anchors; avoid
duplicate acquisition pages. Buyer-guide direct comparison access is conditional
on its existing slug. Verify destinations, no-JS access and responsive reading.


### Free songwriting comparisons

The optional buyer shortlist uses `content/resources/comparisons/shortlist.mjs`
and `cadence/resources/app-shortlist*`. Keep offer/device constraints explicit;
do not imply desktop trials apply to mobile. Run both shortlist test files and
`BNC_PLAYWRIGHT_PATH=/path/to/playwright node scripts/verify_app_shortlist.cjs`
against serve.py (or BNC_PREVIEW_URL). It checks no-JS disclosure access, native
reset ordering, empty results, device/trial combinations, keyboard operation,
seven widths and no unsolicited media/analytics requests. Screenshots default
to the system temporary directory; set BNC_SHORTLIST_OUTPUT for private artifacts. The original captioned export clip uses
preload=none and its existing provenance; do not relabel it as a new build or
cross-app benchmark. Guide source dates remain attached to individual checks.

The buyer guide’s early free/paid comparison is authored in content/resources/comparisons/free-options.mjs. Verify offers against live vendor sources before changing check dates; free downloads, limited plans and timed trials are different offers. Keep the current three-note/Pro model separate from upcoming pricing. The existing buyer URL owns broad comparison intent; do not add a competing thin free-app route. Regenerate all four layers, run tests/free_songwriting.test.mjs and the full suites, and verify no-JS anchors and keyboard-scrollable tables.


### English rhyme examples

`content/english-rhyme-examples.mjs` builds worked searches from the public English
pack and the same matcher used by the browser worker. The search-page generator
renders these as HTML; they are readable without JavaScript or a dictionary
download. Do not substitute hand-picked candidates while describing them as tool
output. Run `tests/english_rhyme_examples.test.mjs` after pack or matcher changes.
Example buttons progressively enhance the static cards; each selects its intended
mode. A mode-less example resets to Perfect instead of retaining a previous
phrase/slant mode. Browser verification must cover phrase → normal word, each
worked search, no-JS content, a failed worker, keyboard access and mobile widths.
Run `BNC_PLAYWRIGHT_PATH=/path/to/playwright node scripts/verify_english_rhyme.cjs`
against serve.py; optionally set BNC_PREVIEW_URL and BNC_RHYME_OUTPUT.
This improves accessible content; it does not establish Google's reason for
excluding the URL or guarantee inclusion.


The type-beat watch page is authored in `content/type-beat-walkthrough.html`.
Transcript timestamps must match the existing VTT, and the practice exercise
must retain the original capture's limits. Do not imply that its saved take is
the separate Springtime Showers arrangement/export. The growth builder copies
this HTML and maintains its VideoObject/sitemap metadata. Run the video metadata
tests and crawl audit after editing. A crawl request is not index inclusion.


### Homepage loading and asset versions

After changing styles.css, tactile.css, work-with-us/studio.css,
work-with-us/experience.css, site.js, work-with-us/experience.mjs or the homepage
showcase imagery, run `node scripts/build_home_performance.mjs`. The studio
generator calls this automatically after updating homepage content. The builder
inlines the full four-file CSS cascade (including no-JS/media/focus states),
preloads only the three initially used fonts and writes content-hashed copies of
the homepage's two script entries and two responsive image files. Original files
remain shared with other pages. The experience module uses an absolute deferred
effect import so the copied entry keeps its correct lazy dependency.

Do not mutate or immediately remove a previously published assets/immutable file:
cached HTML can still refer to it. Fonts are already SHA256-named and the builder
checks their names against their actual bytes. content/home-assets.json records
current hashes; it is not a claim that long cache headers are active.

Run `node --test tests/home_performance.test.mjs`, the full suites and
`BNC_PLAYWRIGHT_PATH=/path/to/playwright node scripts/verify_home_performance.cjs`.
Optional BNC_HOME_REFERENCE compares layout and typography with the live baseline
before release; BNC_PERF_OUTPUT keeps browser evidence outside the public repo.
Use gzip-enabled previews for performance comparisons; serve.py intentionally
uses no-store/uncompressed development responses. Repeat Lighthouse with the same
version/settings against the published URL. Preserve interaction and no-JS
acceptance rather than hiding content to change a score.

Cache deployment requirements are in docs/services/STATIC-ASSET-CACHE.md.
GitHub Pages currently sends max-age=600; HTML meta tags cannot override that.


### Spanish dictionary desktop workspace

The Spanish dictionary opts into `readerLayout` with `toolFirst: true` and
`illustration: false`. Other pages keep the default reading layout. Its scoped
`spanish-dictionary.css` keeps the search before article navigation; desktop
search controls must fit in a 1024×713 viewport or larger. Worked cards render
the first six real frequency-ordered consonant results per authored word, using
the public matcher at build time. No additional public engine or pack is shipped.

Keep examples before the app promotion and preserve the app jump/return route.
The promotion and technical-source section use `data-nosnippet`; this limits
snippet selection, not crawling or indexing. Google still chooses the final
title/description. Preserve the current app-plan qualifications.

Run `node --test tests/spanish_dictionary_desktop.test.mjs` and the full suites.
Use `BNC_PLAYWRIGHT_PATH=/path/to/playwright node scripts/verify_spanish_dictionary.cjs`
with the existing preview. `BNC_SPANISH_OUTPUT` selects a private evidence folder;
`BNC_PREVIEW_URL` selects the live origin. The browser checks both real modes,
filter reset, return from downloads, no-JS examples and worker failure, eight
widths and desktop fold/44px target bounds. No query or lyric tracking is added.

For workflow media changes, run `scripts/verify_phone_scroll.cjs` with Node, an installed Playwright package in `BNC_PLAYWRIGHT_PATH`, and the preview origin in `BNC_PREVIEW_URL`. It checks initial recording requests, the four real screen textures, reverse scrolling and decoder activity after scrolling stops.

The November product-page visuals use the release captures documented in `docs/PRODUCT-PREVIEW.md`. The current story uses four still textures on the rotating phone. Verify forward and reverse chapter changes with `scripts/verify_phone_scroll.cjs`; this version should request zero chapter videos.

Run `node scripts/verify_studio_controls.cjs` with the installed Playwright path in `BNC_PLAYWRIGHT_PATH` and product URL in `BNC_PRODUCT_URL` to verify keyboard and touch selection, reduced-motion loading and tool card destinations.

The studio browser suite checks that client pages exclude product demos, the studio artwork responds to input and changes to sample availability. The motion suite checks unchanged preview pixels on hover, menu changes, lighting, appointment selection and fallback layouts. Regenerate concept preview WebPs from the 1440 × 900 viewport after fonts and motion settle.

For changes to the studies, run `node scripts/build_studio_pages.mjs` and set `BNC_PREVIEW_URL` to the local preview origin. Run `node scripts/verify_studio_browser.cjs` and `node scripts/verify_studio_motion.cjs`. Review both endpoints of the comparison, the opening frames at phone and desktop widths and the return to the top after scrolling. Keep the trace aligned with the photograph using the same centred crop on both layers.

The concept browser checks include 600, 714 and 790 px widths to catch intermediate layout changes. Review the wine image width, console clearance and visit row alignment. The motion suite also checks the exploded view with WebGL disabled, data saving and reduced motion.
