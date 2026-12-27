"""Regenerates the share image from the logo. Needs Playwright for Python with Chrome.

Usage: python3 scripts/brand-images.py
"""
import base64, pathlib
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
logo = (root / "public/brand/sochix-logo-on-dark.svg").read_text()
mark = (root / "public/brand/sochix-mark-color.svg").read_text()
font = base64.b64encode((root / "src/app/fonts/host-grotesk.woff2").read_bytes()).decode()
html = f"""<style>
@font-face {{ font-family: Host; src: url(data:font/woff2;base64,{font}); font-weight: 300 800 }}
body {{ margin: 0; width: 1200px; height: 630px; background: #0a1036; color: #fff; font-family: Host; position: relative; overflow: hidden }}
.logo svg {{ position: absolute; left: 72px; top: 72px; height: 50px }}
.mark svg {{ position: absolute; right: -40px; top: -90px; height: 810px }}
h1 {{ position: absolute; left: 72px; bottom: 128px; margin: 0; width: 660px; font-size: 72px; line-height: 1.03; letter-spacing: -.035em; font-weight: 640 }}
p {{ position: absolute; left: 72px; bottom: 66px; margin: 0; font-size: 28px; color: #c3cbf0 }}
</style><div class="mark">{mark}</div><div class="logo">{logo}</div>
<h1>Technology that moves your business forward.</h1><p>Software, AI and automation from Pakistan</p>"""
with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    page.set_content(html); page.evaluate("document.fonts.ready"); page.wait_for_timeout(300)
    page.screenshot(path=root / "src/app/opengraph-image.png")
    browser.close()
