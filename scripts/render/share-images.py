"""Makes the 1200 x 630 images shown when a page is shared. Needs playwright. Run from the project folder. Names after the command make only those."""
import base64, pathlib, sys
from playwright.sync_api import sync_playwright

ART, OUT = pathlib.Path("src/art"), pathlib.Path("public/og")
b64 = lambda p: base64.b64encode(pathlib.Path(p).read_bytes()).decode()
PAGES = {
    "home": ("hero", "Building Intelligence. Engineering the Future."), "about": ("macro", "A young company with a long view"),
    "services": ("software-development", "Everything a modern business runs on"), "contact": ("closeup", "Let's talk about your project"), "blog": ("approach", "Technology advice you can use"), "start": ("macro", "Plan your project"),
    "web-development": (None, "Web Development"), "mobile-app-development": (None, "Mobile App Development"), "agentic-ai": (None, "Agentic AI"),
    "business-automation": (None, "Business Automation"), "cybersecurity": (None, "Cybersecurity"), "software-development": (None, "Software Development"), "digital-marketing": (None, "Digital Marketing"),
}
CSS = f"""@font-face{{font-family:H;src:url(data:font/woff2;base64,{b64('src/app/fonts/host-grotesk.woff2')});font-weight:300 800}}
*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;background:#050818;font-family:H;color:#fff;position:relative;overflow:hidden}}
.i{{position:absolute;right:-60px;top:0;height:630px;width:945px;object-fit:cover;mask:linear-gradient(90deg,transparent,#000 45%)}}
.home .i{{right:0;width:1200px;mask:none}}.l{{position:absolute;left:70px;top:64px;height:46px}}h1{{position:absolute;left:70px;bottom:66px;width:620px;font-size:84px;line-height:1;letter-spacing:-.04em;font-weight:600}}"""
with sync_playwright() as p:
    page = p.chromium.launch().new_page(viewport={"width": 1200, "height": 630})
    for name, (art, title) in PAGES.items():
        if sys.argv[1:] and name not in sys.argv[1:]: continue
        page.set_content(f'<style>{CSS}</style><body class="{name}"><img class="i" src="data:image/webp;base64,{b64(ART / f"{art or name}.webp")}"><img class="l" src="data:image/svg+xml;base64,{b64("public/brand/sochix-logo-on-dark.svg")}"><h1>{title}</h1>')
        page.wait_for_timeout(250)
        page.screenshot(path=OUT / f"{name}.jpg", type="jpeg", quality=86)
