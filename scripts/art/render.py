"""Renders the 3D artwork to src/art. Needs Playwright for Python with Chrome, and Pillow.

    npx vite build -c scripts/art/vite.config.mts
    python3 scripts/art/render.py
"""
import base64, functools, http.server, io, pathlib, threading
from PIL import Image
from playwright.sync_api import sync_playwright

OUT = pathlib.Path(__file__).resolve().parents[2] / "src/art"
WIDE, NORMAL = (1600, 800), (1200, 800)
JOBS = {"web-development": WIDE, "ai-automation": WIDE, "mobile-app-development": NORMAL, "agentic-ai": NORMAL, "cybersecurity": NORMAL,
        "software-development": NORMAL, "digital-marketing": NORMAL, "contact": (1000, 800), "approach": (2432, 430)}
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory="/tmp/sochix-art")
handler.log_message = lambda *a: None
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome", args=["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
    page = browser.new_page()
    page.goto(f"http://127.0.0.1:{server.server_port}")
    page.wait_for_function("document.title === 'ready'")
    def save(name, size, call):
        data = page.evaluate(call, [name, size[0] * 2, size[1] * 2])
        image = Image.open(io.BytesIO(base64.b64decode(data.split(",")[1]))).convert("RGBA").resize(size, Image.LANCZOS)
        image.save(OUT / f"{name}.webp", quality=92, method=6)
    save("hero", (1500, 1200), "([n, w, h]) => hero(w, h)")
    for name, size in JOBS.items(): save(name, size, "([n, w, h]) => service(n, w, h)")
    browser.close()
