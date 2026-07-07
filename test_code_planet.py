from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    page.set_viewport_size({"width": 1440, "height": 900})
    print("Navigating to code-planet...")
    page.goto('http://localhost:3000')
    page.wait_for_load_state('networkidle')
    print("Taking screenshot...")
    page.screenshot(path='/tmp/code-planet.png', full_page=True)
    print("Screenshot saved to /tmp/code-planet.png")
    browser.close()
