"""Free Playwright smoke/regression tests for the actual lesson UI.
Run from repository root: python tests/browser_regression.py
Install: python -m pip install playwright==1.57.0
         python -m playwright install chromium
"""
import functools
import http.server
import os
from pathlib import Path
import threading
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

def run_browser(browser, origin, viewport):
    context = browser.new_context(viewport=viewport, service_workers="block")
    # No live Worker, AI, analytics, or paid audio requests.
    context.route("**/*", lambda route: route.continue_()
                  if route.request.url.startswith(origin + "/") else route.abort())
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(origin + "/")
    page.wait_for_function("window.Facil && window.FacilQuality")
    page.evaluate("""() => {
      Facil.progress.lessonAttempts[Facil.lessons[0].id] = 0;
      Facil.practiceLesson(0);
    }""")
    deck = page.evaluate("Facil.state.activeDeck")
    assert deck and any(a["type"] == "matching" for a in deck)
    assert any(a["type"] == "translation" for a in deck)
    for i, activity in enumerate(deck):
        assert page.evaluate("Facil.state.activityIndex") == i
        kind = activity["type"]
        if kind == "matching":
            pairs = activity["pairs"]
            left = page.locator('[data-action="match-left"]')
            right = page.locator('[data-action="match-right"]')
            ids = [int(left.nth(j).get_attribute("data-index")) for j in range(left.count())]
            targets = [right.nth(j).get_attribute("data-value") for j in range(right.count())]
            assert sorted(ids) == list(range(len(pairs)))
            assert sorted(targets) == sorted(p[1] for p in pairs)
            if len(pairs) > 1:
                assert any(pairs[k][1] != v for k, v in zip(ids, targets))
            for k, pair in enumerate(pairs):
                page.locator(f'[data-action="match-left"][data-index="{k}"]').click()
                expect(page.locator('[data-action="match-right"]:not(:disabled)').first).to_be_focused()
                index = targets.index(pair[1])
                right.nth(index).click()
            page.locator('[data-action="submit-match"]').click()
        elif activity.get("options"):
            buttons = page.locator('[data-action="answer"]')
            index = next(j for j in range(buttons.count())
                         if buttons.nth(j).get_attribute("data-value") == activity["answer"])
            buttons.nth(index).click()
        elif kind == "build":
            # Click the real shuffled tile buttons in canonical word order.
            words = page.evaluate("Facil.state.tileWords")
            for j in range(len(activity["words"])):
                assert words[j] == activity["words"][j]
                page.locator(f'[data-action="add-word"][data-index="{j}"]').click()
            page.locator('[data-action="submit-build"]').click()
        else:
            answer = (activity.get("answers") or [activity["answer"]])[0]
            # Ordinary formatting must not cost a point, even in a listening task.
            answer = answer.translate(str.maketrans("", "", ".!?¿¡,;:")).upper()
            page.locator("#text-answer").fill(answer)
            page.locator('[data-action="submit-text"]').click()
        assert page.evaluate("Facil.state.feedback?.correct") is True, activity["id"]
        expect(page.locator(".clean-feedback")).to_contain_text("¡Muy bien!")
        expect(page.locator('[data-action="next-activity"]')).to_be_focused()
        page.locator('[data-action="next-activity"]').click()
    expect(page.locator(".completion-page")).to_contain_text("100%")
    history = page.evaluate("Facil.progress.history.length")
    assert history > 0
    page.reload()
    page.wait_for_function("window.Facil")
    assert page.evaluate("Facil.progress.history.length") == history
    # Verify the advanced reading-only route, including real comprehension answers.
    page.evaluate("Facil.navigate('immersion')")
    page.locator('[data-action="imm-level"][data-value="B2"]').click()
    page.locator('[data-action="imm-start"][data-id="audit2-b2-mercado"][data-value="read"]').click()
    expect(page.locator(".immersion-page h1")).to_have_text("Un mercado que busca cambiar")
    expect(page.locator('.immersion-page [data-action="imm-play"]')).to_have_count(0)
    passage = page.evaluate("FacilImmersionData.passages.find(p => p.id === 'audit2-b2-mercado')")
    for q in passage["questions"]:
        buttons = page.locator('[data-action="imm-answer"]')
        index = next(j for j in range(buttons.count())
                     if buttons.nth(j).get_attribute("data-value") == q["answer"])
        buttons.nth(index).click()
        page.locator('[data-action="imm-next"]').click()
    expect(page.locator(".immersion-page")).to_contain_text("4/4")
    expect(page.locator('.immersion-page [data-action="imm-dict-play"]')).to_have_count(0)
    page.locator('[data-action="imm-model"]').click()
    expect(page.locator(".immersion-page")).to_contain_text(passage["model"])
    assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"), "Horizontal overflow in reading result"
    # Simulated audio tests exercise the actual UI without calling Javier or paid APIs.
    page.evaluate("""() => {
      FacilExperience.resolveRecording = async () => ({url: '/mock-audio.mp3'});
      window.Audio = class {
        play() { setTimeout(() => this.onended?.(), 10); return Promise.resolve(); }
        pause() {}
        removeAttribute() {}
      };
    }""")
    page.get_by_role("button",name="← Immersion library",exact=True).click()
    page.locator('[data-action="imm-level"][data-value="A1"]').click()
    page.locator('[data-action="imm-start"][data-id="listen-mensaje"][data-value="listen"]').click()
    expect(page.locator('#imm-ready')).to_be_disabled()
    expect(page.locator('[data-action="imm-answer"]')).to_have_count(0)
    expect(page.locator('.imm-transcript')).to_have_count(0)
    page.locator('[data-action="imm-play"]').click()
    expect(page.locator('#imm-ready')).to_be_enabled()
    page.locator('#imm-ready').click()
    def answer_listening(item_id):
        item=page.evaluate("(id) => FacilImmersionData.passages.find(p=>p.id===id)",item_id)
        for q in item["questions"]:
            buttons=page.locator('[data-action="imm-answer"]')
            index=next(i for i in range(buttons.count()) if buttons.nth(i).get_attribute("data-value")==q["answer"])
            buttons.nth(index).click()
            page.locator('[data-action="imm-next"]').click()
        expect(page.locator(".immersion-page")).to_contain_text(f'{len(item["questions"])}/{len(item["questions"])}')
        expect(page.locator('[data-action="imm-dict-play"]')).to_have_count(0)
    answer_listening("listen-mensaje")
    assert page.evaluate("Facil.progress.immersion['listen-mensaje:listen'].best")==3
    page.get_by_role("button",name="← Immersion library",exact=True).click()
    page.locator('[data-action="imm-level"][data-value="Pre-A1"]').click()
    page.locator('[data-action="imm-start"][data-id="listen-presentacion"][data-value="listen"]').click()
    page.locator('[data-action="imm-help"]').click()
    page.locator('[data-action="imm-translation"]').click()
    expect(page.locator('#imm-ready')).to_be_enabled()
    page.locator('#imm-ready').click()
    answer_listening("listen-presentacion")
    assert page.evaluate("Facil.progress.immersion['listen-presentacion:listen-supported'].best")==2
    assert page.evaluate("!Facil.progress.immersion['listen-presentacion:listen']")
    assert not errors, errors
    print(f"PASS: {viewport['width']}px lesson, matching, grading, progress, extended reading, listening and assisted listening")
    context.close()

def main():
    handler = functools.partial(QuietHandler, directory=str(ROOT))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    origin = f"http://127.0.0.1:{server.server_port}"
    try:
        with sync_playwright() as p:
            launch = {}
            if os.environ.get("PLAYWRIGHT_CHROMIUM_EXECUTABLE"):
                launch["executable_path"] = os.environ["PLAYWRIGHT_CHROMIUM_EXECUTABLE"]
            browser = p.chromium.launch(**launch)
            try:
                for viewport in [{"width": 1280, "height": 900}, {"width": 390, "height": 844}]:
                    run_browser(browser, origin, viewport)
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()

if __name__ == "__main__":
    main()
