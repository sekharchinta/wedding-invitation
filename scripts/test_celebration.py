#!/usr/bin/env python3.10
"""
Local live browser test for the countdown -> celebration completion effect.
Opens visible Google Chrome at 5 seconds before Sumuhurtham (2026-12-12 20:26 IST)
so you can watch the final 5-second countdown transition into the petal & gold shower.
"""

import os
import subprocess
import sys
import time
import urllib.request
from playwright.sync_api import sync_playwright

PORT = 4173
URL = f"http://127.0.0.1:{PORT}/#countdown"


def wait_for_server(url: str, timeout: float = 15.0) -> None:
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(url, timeout=1) as res:
                if res.status == 200:
                    return
        except Exception:
            time.sleep(0.25)
    raise RuntimeError(f"Preview server did not become ready at {url}")


def main() -> int:
    root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    server = subprocess.Popen(
        ["npx", "vite", "preview", "--port", str(PORT), "--host", "127.0.0.1"],
        cwd=root_dir,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    try:
        wait_for_server(f"http://127.0.0.1:{PORT}/")

        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path="/usr/bin/google-chrome",
                headless=False,
                args=["--window-size=1280,860"],
            )
            context = browser.new_context(viewport={"width": 1280, "height": 860})
            page = context.new_page()

            errors: list[str] = []
            page.on("pageerror", lambda err: errors.append(str(err)))
            page.on(
                "console",
                lambda msg: errors.append(msg.text) if msg.type == "error" else None,
            )

            # Fast-forward browser clock to 6 seconds before 2026-12-12 20:26:00 IST
            # Initialize startReal lazily on first Date call so network load time doesn't eat the 6s window.
            page.add_init_script(
                """
                (() => {
                  const realNow = Date.now.bind(Date);
                  const RealDate = Date;
                  const startFake = new RealDate('2026-12-12T20:25:54+05:30').getTime();
                  let startReal = null;

                  function fakeNow() {
                    if (startReal === null) {
                      startReal = realNow();
                    }
                    return startFake + (realNow() - startReal);
                  }

                  function MockDate(...args) {
                    if (args.length === 0) {
                      return new RealDate(fakeNow());
                    }
                    return new RealDate(...args);
                  }
                  MockDate.now = () => fakeNow();
                  MockDate.UTC = RealDate.UTC;
                  MockDate.parse = RealDate.parse;
                  MockDate.prototype = RealDate.prototype;
                  window.Date = MockDate;
                })();
                """
            )

            print("Opening Chrome 6 seconds before Sumuhurtham...")
            page.goto(URL, wait_until="domcontentloaded")
            page.locator("#countdown").scroll_into_view_if_needed()

            # Assert initial countdown is visible before reaching zero
            page.locator("#countdown [role='group']").wait_for(timeout=6000)
            initial_label = page.locator("#countdown [role='group']").get_attribute("aria-label")
            print(f"Initial countdown: {initial_label}")

            # Wait for the 6-second countdown to finish and trigger celebration
            page.locator("#countdown:has-text('The Celebration Has Begun')").wait_for(
                timeout=12000
            )
            assert page.locator("canvas[aria-hidden='true']").is_visible()
            print("Countdown reached 00:00:00:00 -> Celebration Burst triggered!")

            # Keep browser visible so you can watch the ~6.2s petal & gold shower
            page.wait_for_timeout(7500)

            assert len(errors) == 0, f"Console/page errors detected: {errors}"
            print("Celebration test PASSED with 0 errors!")
            browser.close()
        return 0
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except subprocess.TimeoutExpired:
            server.kill()


if __name__ == "__main__":
    sys.exit(main())
