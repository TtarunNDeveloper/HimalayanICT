"""Optional browser smoke test: Python Playwright and a Chromium installation required.
Run against npm run preview. Set BASE_URL and CHROME_EXECUTABLE if needed.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
base=os.environ.get('BASE_URL','http://127.0.0.1:3147')
with sync_playwright() as p:
 options={'args':['--no-sandbox','--disable-dev-shm-usage']}
 if os.environ.get('CHROME_EXECUTABLE'):
  options['executable_path']=os.environ['CHROME_EXECUTABLE']
 b=p.chromium.launch(**options)
 pages=['/','/about-us/','/managed-it-services/','/who-we-serve/','/solutions/','/resources/','/business/','/news/','/contact-us/']
 for width,height in [(1440,900),(768,1024),(390,844),(320,720)]:
  page=b.new_page(viewport={'width':width,'height':height})
  errors=[];failed=[];outside=[]
  page.on('pageerror',lambda err:errors.append(str(err)))
  page.on('response',lambda resp:failed.append(f'{resp.status} {resp.url}') if resp.status>=400 else None)
  page.on('request',lambda req:outside.append(req.url) if not req.url.startswith(base) else None)
  for path in pages:
   response=page.goto(base+path,wait_until='networkidle')
   assert response.status==200, (path,response.status)
   assert page.locator('h1').count()==1, path
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'), (width,path,page.evaluate('document.documentElement.scrollWidth'))
   assert page.locator('img').evaluate_all('(imgs)=>imgs.every(i=>i.complete && i.naturalWidth>0 || i.loading==="lazy")'), (width,path)
  page.goto(base+'/',wait_until='networkidle')
  page.get_by_role('button',name='Next slide').click()
  assert page.locator('h1').inner_text()=='Boost your business with us.'
  page.get_by_role('button',name='Previous slide').click()
  assert page.locator('h1').inner_text()=='Empowering your web identity.'
  if width<=840:
   page.get_by_role('button',name='Open navigation').click()
   page.get_by_role('navigation',name='Main navigation').get_by_role('link',name='Contact Us').click()
   assert page.get_by_role('button',name='Open navigation').get_attribute('aria-expanded')=='false'
  else:
   page.get_by_role('navigation',name='Main navigation').get_by_role('link',name='Contact Us').click()
  page.wait_for_url('**/contact-us/')
  page.get_by_role('button',name='Review enquiry').click()
  assert page.locator('input[name=name]').evaluate('(e)=>!e.validity.valid')
  page.locator('input[name=name]').fill('UI Test')
  page.locator('input[name=email]').fill('test@example.com')
  page.locator('textarea[name=message]').fill('   ')
  page.get_by_role('button',name='Review enquiry').click()
  assert page.locator('.form-error').is_visible()
  page.locator('textarea[name=message]').fill('Testing the frontend only.')
  page.get_by_role('button',name='Review enquiry').click()
  assert page.get_by_text('Enquiry prepared — not sent').is_visible()
  assert page.get_by_role('link',name='Open email draft').get_attribute('href').startswith('mailto:info@himalayaninvestmentsglobal.com?')
  page.get_by_role('button',name='Edit details').click()
  assert not page.get_by_text('Enquiry prepared — not sent').is_visible()
  if width in [1440,390] and os.environ.get('SAVE_SCREENSHOTS'):
   page.goto(base+'/',wait_until='networkidle')
   page.screenshot(path=f'qa/home-{width}.png',full_page=True)
   page.goto(base+'/contact-us/',wait_until='networkidle')
   page.screenshot(path=f'qa/contact-{width}.png',full_page=True)
  assert not failed, failed
  assert not errors, errors
  assert not outside, outside
  print(f'PASS: {width}px, all nine routes, carousel, navigation, responsive widths, form validation and preview, no failed requests or JS errors.',flush=True)
  page.close()
 b.close()
