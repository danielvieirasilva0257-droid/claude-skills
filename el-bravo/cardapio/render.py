from playwright.sync_api import sync_playwright
import os,sys
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1920,'height':1240})
    pg.goto('file://'+os.path.abspath('cardapio.html')); pg.wait_for_timeout(3000)
    print(pg.evaluate('document.fonts.check("40px Lilita One")'))
    pg.screenshot(path='el-bravo_cardapio.png'); b.close()
