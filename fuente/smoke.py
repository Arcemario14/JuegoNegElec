from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as a:
 b=a.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':850,'height':600});p.set_default_timeout(12000)
 p.on('pageerror',lambda e:print(e))
 p.on('console',lambda e:print(e.text[:150]) if e.type=='error' else None)
 p.goto('http://127.0.0.1:8123/')
 p.get_by_text('Nueva aventura').click()
 p.keyboard.down('d');p.keyboard.down('s');p.wait_for_timeout(1000);p.keyboard.up('d');p.keyboard.up('s')
 p.screenshot(path='../shot.png')
 p.keyboard.press('i');p.get_by_text('Volver').click()
 p.keyboard.press('Escape');p.get_by_text('Menú').click();p.get_by_text('Continuar',exact=False).click()
 print(p.locator('#hud').inner_text())
 b.close()
