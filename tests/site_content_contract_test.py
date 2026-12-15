from html.parser import HTMLParser
from pathlib import Path
import re
import unittest
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parents[1]
PUBLIC_PAGES = sorted(ROOT.rglob("*.html"))


class LinkParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.links: list[str] = []
        self.ids: set[str] = set()

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = {key: value or "" for key, value in attrs}
        if values.get("id"):
            self.ids.add(values["id"])
        if tag == "a" and "href" in values:
            self.links.append(values["href"])


class CadenceExperienceParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.h1_count = 0
        self.proof_chapters = 0
        self.videos: list[dict[str, str]] = []
        self.local_media: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = {key: value or "" for key, value in attrs}
        if tag == "h1":
            self.h1_count += 1
        if tag == "article" and "data-product-proof" in values:
            self.proof_chapters += 1
        if tag == "video":
            self.videos.append(values)
        if tag in {"img", "source", "video", "figure"}:
            for source in (
                values.get("src"),
                values.get("data-src"),
                values.get("poster"),
                values.get("data-desktop-model"),
                values.get("data-mobile-model"),
                values.get("data-desktop-poster"),
                values.get("data-mobile-poster"),
            ):
                if source and not urlsplit(source).scheme and not source.startswith("data:"):
                    self.local_media.append(source)


def route_file(path: str) -> Path:
    normalized = path.rstrip("/")
    if not normalized:
        return ROOT / "index.html"
    direct = ROOT / normalized.lstrip("/")
    if direct.is_dir():
        return direct / "index.html"
    if direct.suffix:
        return direct
    return direct.with_suffix(".html")


class SiteContentContractTest(unittest.TestCase):
    def test_internal_cadence_links_use_the_canonical_directory_route(self) -> None:
        failures = []
        for page in PUBLIC_PAGES:
            parser = LinkParser()
            parser.feed(page.read_text(encoding="utf-8"))
            for href in parser.links:
                parsed = urlsplit(href)
                if parsed.path == "/cadence":
                    failures.append(f"{page.relative_to(ROOT)}: {href}")

        self.assertEqual(failures, [])

    def test_legacy_cadence_redirect_never_exposes_an_unstyled_page(self) -> None:
        html = (ROOT / "cadence.html").read_text(encoding="utf-8")
        head = html.split("</head>", 1)[0]

        self.assertIn("window.location.replace", head)
        self.assertIn("background: #08090c", head)
        self.assertIn("color-scheme: dark", head)

    def test_public_pages_have_no_dead_or_missing_internal_links(self) -> None:
        failures = []
        for page in PUBLIC_PAGES:
            parser = LinkParser()
            parser.feed(page.read_text(encoding="utf-8"))
            for href in parser.links:
                if href == "#":
                    failures.append(f"{page.name}: dead # link")
                    continue
                parsed = urlsplit(href)
                if parsed.scheme or href.startswith("//"):
                    continue
                if not parsed.path:
                    if parsed.fragment and parsed.fragment not in parser.ids:
                        failures.append(f"{page.name}: missing fragment #{parsed.fragment}")
                    continue
                target = route_file(parsed.path)
                if not target.is_file():
                    failures.append(f"{page.name}: missing {parsed.path}")
                    continue
                if parsed.fragment:
                    target_parser = LinkParser()
                    target_parser.feed(target.read_text(encoding="utf-8"))
                    if parsed.fragment not in target_parser.ids:
                        failures.append(f"{page.name}: missing {href}")
        self.assertEqual(failures, [])

    def test_cadence_page_contains_no_authoring_placeholders(self) -> None:
        html = (ROOT / "cadence" / "index.html").read_text(encoding="utf-8").lower()
        self.assertNotIn("todo:", html)
        self.assertNotIn("drop your app store screenshots", html)
        self.assertNotIn("screenshots placeholder", html)

    def test_cadence_commerce_copy_defers_to_live_storefront_truth(self) -> None:
        html = (ROOT / "cadence" / "index.html").read_text(encoding="utf-8").lower()
        self.assertNotIn("includes a free trial", html)
        self.assertNotIn("$5", html)
        self.assertNotIn("$35", html)
        self.assertNotIn("$80", html)
        self.assertIn("local storefront", html)
        self.assertIn("write unlimited songs locally", html)
        self.assertIn("write unlimited song notes for free on android, iphone and ipad", html)
        self.assertIn("record, arrange, mix and export for free", html)
        self.assertIn('href="/cadence/songwriting-app-android/#free-local-writing"', html)

    def test_company_page_does_not_promise_recording_backup(self) -> None:
        html = (ROOT / 'index.html').read_text(encoding='utf-8')
        self.assertNotIn('automatic backup', html)
        self.assertNotIn('Export important recordings', html)
        product = (ROOT / 'cadence' / 'index.html').read_text(encoding='utf-8')
        self.assertIn('Account sync is not a recording backup', product)

    def test_cadence_feature_copy_matches_the_current_catalogue(self) -> None:
        html = (ROOT / "cadence" / "index.html").read_text(encoding="utf-8").lower()
        self.assertIn("27 theme families", html)
        self.assertIn("transcribe a take on-device", html)
        self.assertIn("draft demo", html)
        self.assertIn("product feedback", html)

    def test_privacy_policy_matches_explicit_analytics_consent(self) -> None:
        html = (ROOT / "privacy.html").read_text(encoding="utf-8").lower()

        self.assertNotIn("help improve cadence</strong> is on by default", html)
        self.assertIn("stays off until you choose to enable it", html)
        self.assertIn("turning it off stops new collection", html)

    def test_cadence_experience_pairs_the_story_with_product_proof(self) -> None:
        page = ROOT / "cadence" / "index.html"
        parser = CadenceExperienceParser()
        parser.feed(page.read_text(encoding="utf-8"))

        self.assertEqual(parser.h1_count, 1)
        self.assertGreaterEqual(parser.proof_chapters, 4)
        html = page.read_text(encoding="utf-8")
        self.assertEqual(html.count("<model-viewer"), 1)
        self.assertEqual(html.count("data-cadence-v3-scene"), 0)
        self.assertEqual(html.count("data-screen-video"), 4)

    def test_product_films_have_native_controls_and_load_on_demand(self) -> None:
        parser = CadenceExperienceParser()
        parser.feed((ROOT / "cadence" / "index.html").read_text(encoding="utf-8"))

        self.assertGreaterEqual(len(parser.videos), 1)
        for video in parser.videos:
            self.assertIn("controls", video)
            self.assertIn("playsinline", video)
            self.assertEqual(video.get("preload"), "none")
            self.assertNotIn("autoplay", video)
            self.assertNotIn("loop", video)

    def test_product_media_has_no_fake_controls_or_overlay_caption(self) -> None:
        html = (ROOT / "cadence" / "index.html").read_text(encoding="utf-8")
        self.assertNotIn("data-media-toggle", html)
        self.assertNotIn("Springtime Showers</strong><span>13 songs", html)
        self.assertNotIn("cadence-studio-word", html)
        self.assertNotIn("rhyme-key", html)
        self.assertNotIn("mix-annotation", html)

    def test_product_media_is_integrated_without_a_decorative_box(self) -> None:
        html = (ROOT / "cadence" / "index.html").read_text(encoding="utf-8")
        css = (ROOT / "cadence" / "cadence.css").read_text(encoding="utf-8")

        self.assertNotIn("cadence-media-stage", html)
        self.assertIn("cadence-live-device", html)
        self.assertIn("<model-viewer", html)
        self.assertIn("studio-november/studio.webp", html)
        self.assertIn("cadence-phone-workflow.glb", html)
        self.assertRegex(css, r"\.cadence-live-device\s*\{[^}]*position:\s*sticky")
        self.assertRegex(css, r"model-viewer[^}]*background:\s*transparent")
        self.assertRegex(css, r"\.cadence-v3-scene\s*\{[^}]*background:\s*transparent")

    def test_gallery_exposes_four_current_workspaces(self) -> None:
        html = (ROOT / "cadence/index.html").read_text()
        for name in ("studio", "write", "rhymes", "listen"):
            self.assertIn(f'data-view="{name}"', html)
            self.assertTrue((ROOT / f"assets/cadence/studio-november/{name}.webp").is_file())
        self.assertNotIn("01-library-neutral", html)
        self.assertNotIn("themes-desktop.web.glb", html)

    def test_product_chapters_drive_one_persistent_live_phone(self) -> None:
        html = (ROOT / "cadence" / "index.html").read_text(encoding="utf-8")
        story = html.split('<section id="workflow"', 1)[1].split("</section>", 1)[0]

        self.assertEqual(story.count("<model-viewer"), 1)
        self.assertEqual(story.count("data-phone-chapter"), 4)
        self.assertEqual(story.count("data-screen-video"), 4)
        self.assertEqual(story.count("data-screen-image"), 0)
        self.assertIn("phone-stage.js", html)
        stage_script = (ROOT / "cadence" / "phone-stage.js").read_text(encoding="utf-8")
        self.assertIn("model-viewer.min.js", stage_script)

    def test_authored_hero_and_live_story_use_separate_scene_assets(self) -> None:
        html = (ROOT / "cadence" / "index.html").read_text(encoding="utf-8")
        self.assertIn('studio-november/studio.webp', html)
        self.assertIn('fetchpriority="high"', html)
        self.assertIn('cadence-phone-workflow.glb', html)

    def test_live_phone_layers_do_not_escape_their_mobile_layout(self) -> None:
        css = (ROOT / "cadence" / "cadence.css").read_text(encoding="utf-8")
        hero_rule = re.search(r"\.cadence-hero-object\s*\{(?P<body>[^}]*)\}", css)
        phone_rule = re.search(r"\.cadence-phone-model\s*\{(?P<body>[^}]*)\}", css)

        self.assertIsNotNone(hero_rule)
        self.assertIsNotNone(phone_rule)
        assert hero_rule is not None
        assert phone_rule is not None
        combined = hero_rule.group("body") + phone_rule.group("body")
        self.assertNotIn("mix-blend-mode", combined)
        self.assertNotIn("mask-image", combined)
        self.assertNotIn("filter:", combined)
        self.assertIn("scroll-margin-top: calc(68px + var(--phone-height))", css)
        self.assertNotIn("margin-top: -43vh", css)
        mobile_css = css.split("@media (max-width: 640px)", 1)[1]
        self.assertNotIn("width: calc(100% - 2 * var(--gut));", mobile_css)

    def test_cadence_media_references_are_local_and_resolve(self) -> None:
        page = ROOT / "cadence" / "index.html"
        parser = CadenceExperienceParser()
        parser.feed(page.read_text(encoding="utf-8"))

        missing = []
        for source in parser.local_media:
            resolved = (page.parent / source).resolve()
            if not resolved.is_file():
                missing.append(source)
        self.assertEqual(missing, [])

    def test_listen_section_demonstrates_export_and_explains_playback(self) -> None:
        html = (ROOT / "cadence/index.html").read_text()
        feature = html.split('class="listen-feature"', 1)[1].split('</section>', 1)[0]
        self.assertIn('springtime-arrangement-export.mp4', feature)
        self.assertIn('springtime-arrangement-export.vtt', feature)
        self.assertIn('/cadence/guide/#listen-offline', feature)
        self.assertIn('/cadence/offline-music-player/', feature)

    def test_live_phone_fallbacks_use_current_product_frames(self) -> None:
        html = (ROOT / "cadence" / "index.html").read_text(encoding="utf-8")
        css = (ROOT / "cadence" / "cadence.css").read_text(encoding="utf-8")
        script = (ROOT / "cadence" / "phone-stage.js").read_text(encoding="utf-8")

        hero = html.split('class="studio-spread"', 1)[1].split("</figure>", 1)[0]
        self.assertNotIn("hero-device.webp", hero)
        self.assertEqual(hero.count("studio-november/studio.webp"), 1)
        self.assertIn("studio-november/rhymes.webp", hero)
        self.assertNotIn(".glb", hero)
        head = html.split("</head>", 1)[0]
        self.assertNotIn("hero-device.webp", head)
        self.assertIn("assets/cadence/studio-november/share-graphite.png", head)
        primary = html.split('class="cadence-phone-model cadence-phone-model--primary"', 1)[1].split("</model-viewer>", 1)[0]
        self.assertNotIn("poster=", primary)
        self.assertNotIn("<img", primary)
        self.assertIn("viewer.dismissPoster()", script)
        self.assertIn("data-film-state", css)
        self.assertIn('html[data-phone-stage="poster"] .cadence-proof', css)
        self.assertIn("requestVideoFrameCallback", script)
        self.assertIn("cadence-phone-ready", script)

    def test_live_screen_replaces_blenders_emissive_material_map(self) -> None:
        stage_script = (ROOT / "cadence" / "phone-stage.js").read_text(encoding="utf-8")
        self.assertIn("material.emissiveTexture.setTexture(texture)", stage_script)
        self.assertIn("context.scale(1, -1)", stage_script)
        self.assertIn("viewer.model?.materials?.length", stage_script)
        self.assertIn("setTimeout(", stage_script)
        self.assertIn("viewer.dataset.screenError", stage_script)
        self.assertIn("detail.replaceChildren(video)", stage_script)
        self.assertIn("viewer.createTexture(still)", stage_script)
        self.assertIn("video.addEventListener('loadeddata', draw", stage_script)
        self.assertIn("viewers.forEach((viewer) => observer.observe(viewer))", stage_script)
        self.assertIn("observer.unobserve(viewer)", stage_script)

    def test_vendored_model_viewer_guards_a_stale_ar_scene(self) -> None:
        vendor = (ROOT / "assets" / "vendor" / "model-viewer.min.js").read_text(encoding="utf-8")
        self.assertIn("this.xrMode!==Mv&&null!=this.presentedScene&&(", vendor)

    def test_cadence_navigation_uses_locked_mark_not_square_app_icon(self) -> None:
        html = (ROOT / "cadence" / "index.html").read_text(encoding="utf-8")
        nav = html.split('<header class="nav cadence-nav">', 1)[1].split("</header>", 1)[0]

        self.assertIn('class="cadence-mark"', nav)
        self.assertIn("cadence-mark-nav.webp", nav)
        self.assertIn("cadence-mark-nav-static.webp", nav)
        self.assertIn("data-animated-mark", nav)
        self.assertNotIn("app-icon.webp", nav)

    def test_store_ctas_have_a_44_pixel_touch_target(self) -> None:
        css = (ROOT / "cadence" / "cadence.css").read_text(encoding="utf-8")
        rules = re.findall(r"\.cadence-store-button\s*\{(?P<body>[^}]*)\}", css)

        self.assertTrue(rules)
        self.assertTrue(any(re.search(r"min-height:\s*(?:4[4-9]|[5-9]\d)px", rule) for rule in rules))

    def test_mobile_page_has_no_fixed_cta_over_product_proof(self) -> None:
        html = (ROOT / "cadence" / "index.html").read_text(encoding="utf-8")

        self.assertNotIn("cadence-mobile-cta", html)

    def test_locked_mark_assets_are_local(self) -> None:
        for name in ("cadence-mark.webp", "cadence-mark-static.webp"):
            self.assertTrue((ROOT / "assets" / "cadence" / name).is_file(), name)

    def test_support_copy_handles_both_platforms_and_the_in_app_delete_route(self) -> None:
        html = (ROOT / "support.html").read_text(encoding="utf-8").lower()
        self.assertIn("operating-system version", html)
        self.assertIn("settings", html)
        self.assertIn("delete account", html)
        self.assertIn("/cadence/feedback/", html)

    def test_public_pricing_explains_free_local_writing_on_both_platforms(self) -> None:
        for page in ("support.html", "terms.html"):
            with self.subTest(page=page):
                html = (ROOT / page).read_text(encoding="utf-8").lower()
                for phrase in ("unlimited local writing", "android", "iphone", "ipad", "no account or subscription", "private sync"):
                    self.assertIn(phrase, html)
                self.assertNotIn("limited free tier", html)

    def test_terms_do_not_omit_the_quarterly_plan(self) -> None:
        html = (ROOT / "terms.html").read_text(encoding="utf-8").lower()
        self.assertIn("quarterly", html)

    def test_public_pages_have_no_corrupt_replacement_characters(self) -> None:
        corrupt = [str(page.relative_to(ROOT)) for page in PUBLIC_PAGES if "\ufffd" in page.read_text(encoding="utf-8")]
        self.assertEqual(corrupt, [])

    def test_privacy_policy_covers_product_feedback_and_optional_evidence(self) -> None:
        privacy = (ROOT / "privacy.html").read_text(encoding="utf-8")
        self.assertIn("Cadence product feedback", privacy)
        self.assertIn("optional screenshots or screen recordings", privacy)
        self.assertIn("not use that evidence publicly or in advertising", privacy)


if __name__ == "__main__":
    unittest.main()
