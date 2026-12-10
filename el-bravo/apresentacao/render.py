from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1400,'height':1000})
    pg.goto('file://'+os.path.abspath('index.html')); pg.wait_for_timeout(3500)
    pg.screenshot(path='previa_completa.png',full_page=True); b.close()
