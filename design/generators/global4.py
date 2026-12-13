"""Global pass 4: inner site pages share the home page's look (dark aurora hero, white nav,
dark pill header on scroll), US spelling to match USD pricing, How it works lists text
messages, Company drops unfinished placeholders."""
import glob, os, re

ROOT = os.path.join(os.path.dirname(__file__), '..', 'canvas', 'project')
INNER = {'Product': 'Product', 'HowItWorks': 'How it works', 'Pricing': 'Pricing', 'Company': 'Company',
         'Security': None, 'Contact': None, 'Careers': None, 'Help': None, 'BookDemo': None,
         'Terms': None, 'Legal': None}

GRAD = 'color: transparent; background: linear-gradient(100deg, #10B981 0%, #0EA5A4 25%, #3B6CF6 55%, #7C3AED 80%, #DB2777 100%); -webkit-background-clip: text; background-clip: text">vegham</span>'
GRAD_DARK = 'color: transparent; -webkit-background-clip: text; background-clip: text; background-image: linear-gradient(100deg, #FFFFFF 80%, #DB2777 100%); -webkit-text-fill-color: transparent">vegham</span>'
PILL_LIGHT = '@keyframes vg-pill{to{max-width:900px;margin-top:12px;padding:8px 10px 8px 24px;background:rgba(255,255,255,.82);border-color:#E4E4EA;box-shadow:0 12px 32px -16px rgba(22,24,42,.25);border-radius:999px;-webkit-backdrop-filter:saturate(1.4) blur(14px);backdrop-filter:saturate(1.4) blur(14px)}}'
PILL_DARK = '@keyframes vg-pill{to{max-width:900px;margin-top:12px;padding:8px 10px 8px 24px;background:rgba(10,12,22,.78);border-color:rgba(255,255,255,.12);box-shadow:0 16px 40px -18px rgba(3,5,14,.6);border-radius:999px;-webkit-backdrop-filter:saturate(1.4) blur(14px);backdrop-filter:saturate(1.4) blur(14px)}}'

HERO_OLD = '<section style="background: linear-gradient(180deg, #F7F7F8 0%, #FFFFFF 100%); border-bottom: 1px solid #EFEFEF"><div style="position: relative; max-width: 1200px; margin: 0 auto; padding: 88px 32px 72px; text-align: center">'
AURORA = ('<div aria-hidden="true" style="position: absolute; inset: 0; overflow: hidden; pointer-events: none">'
          '<div class="vg-aur1" style="position: absolute; left: -15%; top: -40%; width: 130%; height: 100%; filter: blur(60px); opacity: .85; background: radial-gradient(ellipse 30% 42% at 22% 55%, rgba(61,214,140,0.55), transparent 70%), radial-gradient(ellipse 26% 38% at 48% 45%, rgba(45,212,191,0.45), transparent 70%), radial-gradient(ellipse 28% 46% at 76% 52%, rgba(124,92,255,0.5), transparent 70%)"></div>'
          '<div class="vg-aur2" style="position: absolute; left: -10%; top: -30%; width: 120%; height: 85%; filter: blur(70px); opacity: .75; background: radial-gradient(ellipse 22% 36% at 36% 50%, rgba(79,124,255,0.4), transparent 70%), radial-gradient(ellipse 24% 40% at 66% 40%, rgba(61,214,140,0.35), transparent 70%), radial-gradient(ellipse 18% 30% at 90% 60%, rgba(236,72,153,0.2), transparent 70%)"></div>'
          '<div class="vg-curtain" style="position: absolute; left: 0; right: 0; top: 0; height: 70%; opacity: .3; background-image: repeating-linear-gradient(90deg, rgba(255,255,255,.07) 0 1px, transparent 1px 9px, rgba(255,255,255,.04) 9px 11px, transparent 11px 23px); -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 25%, #000 45%, transparent 100%); mask-image: linear-gradient(180deg, transparent 0%, #000 25%, #000 45%, transparent 100%)"></div>'
          '<div style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(11,13,24,0) 35%, rgba(11,13,24,.92) 100%)"></div></div>')
HERO_NEW = ('<section class="vg-ihero" style="position: relative; overflow: hidden; background: #0B0D18; color: #FFFFFF">' + AURORA +
            '<div style="position: relative; max-width: 1200px; margin: 0 auto; padding: 166px 32px 104px; text-align: center">')

HERO_RE = re.compile(r'<section style="background: linear-gradient\(180deg, #F7F7F8 0%, #FFFFFF 100%\); border-bottom: 1px solid #EFEFEF">(\s*)<div style="position: relative; max-width: 1200px; margin: 0 auto; padding: (\d+)px 32px (\d+)px(; text-align: center)?">')

def hero(t):
    m = HERO_RE.search(t)
    if not m: return t
    i = m.start(); j = t.find('</section>', i)
    top, bot = int(m.group(2)) + 78, int(m.group(3)) + 28
    new = ('<section class="vg-ihero" style="position: relative; overflow: hidden; background: #0B0D18; color: #FFFFFF">' + AURORA + m.group(1) +
           f'<div style="position: relative; max-width: 1200px; margin: 0 auto; padding: {top}px 32px {bot}px{m.group(4) or ""}">')
    h = new + t[m.end():j]
    # policy tabs (Terms, Legal)
    h = h.replace('border-radius: 999px; background: #FFFFFF; border: 1px solid #E6E6EA; font-size: 14px"',
                  'border-radius: 999px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.16); font-size: 14px"')
    h = h.replace('background: #16182A; color: #FFFFFF', 'background: #FFFFFF; color: #12141F')
    h = h.replace('color: #6B6B6B', 'color: #A9AECB')
    h = h.replace('display: inline-block; padding: 10px 28px; border-top: 1px solid #E2E2E6; border-bottom: 1px solid #E2E2E6; font-size: 15px; color: #3D3D3D',
                  'display: inline-flex; align-items: center; height: 32px; padding: 0 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.06); font-size: 14px; color: #D4D7E6')
    h = h.replace('letter-spacing: -0.045em; color: #141414">', 'letter-spacing: -0.045em; color: #FFFFFF; text-shadow: 0 2px 30px rgba(3,5,14,.5)">')
    h = h.replace('<span style="color: #8A8A8A">', '<span style="color: #A9AECB">')
    h = re.sub(r'(<p class="vg-hero"[^>]*?)color: #3D3D3D', r'\1color: #C9CCDD', h)
    h = h.replace('border-radius: 999px; background: #16182A; color: #FFFFFF; text-decoration: none; font-weight: 500">',
                  'border-radius: 999px; background: #FFFFFF; color: #12141F; text-decoration: none; font-weight: 500">')
    h = h.replace('border-radius: 999px; border: 1px solid #E2E2E6; color: #1F1F1F; text-decoration: none; font-weight: 500">',
                  'border-radius: 999px; border: 1px solid rgba(255,255,255,.3); background: rgba(255,255,255,.04); color: #FFFFFF; text-decoration: none; font-weight: 500">')
    # Product section chips
    h = h.replace('border-radius: 999px; background: #FFFFFF; border: 1px solid #E6E6EA; color: #141414; text-decoration: none; font-size: 14.5px',
                  'border-radius: 999px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.16); color: #E6E8F2; text-decoration: none; font-size: 14.5px')
    # Company name story card
    h = h.replace('border-radius: 24px; background: #FFFFFF; border: 1px solid #ECECEF; text-align: left',
                  'border-radius: 24px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.14); text-align: left; -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px)')
    h = h.replace('font-size: 16px; color: #5C5C5C"><b style="font-weight: 600; color: #141414">Vegham</b>',
                  'font-size: 16px; color: #C9CCDD"><b style="font-weight: 600; color: #FFFFFF">Vegham</b>')
    # any other dark text left inside the hero
    h = h.replace('color: #141414', 'color: #FFFFFF').replace('color: #3D3D3D', 'color: #C9CCDD').replace('color: #5C5C5C', 'color: #C9CCDD')
    return t[:i] + h + t[j:]

def header(t, current):
    i = t.find('<header'); j = t.find('</header>', i)
    if i < 0 or 'margin-bottom: -78px' in t[i:j]: return t
    h = t[i:j]
    h = h.replace('<header style="position: sticky; top: 0; z-index: 40; padding: 0 16px">',
                  '<header style="position: sticky; top: 0; z-index: 40; padding: 0 16px; margin-bottom: -78px">')
    h = h.replace(GRAD, GRAD_DARK, 1)
    h = re.sub(r'(<nav aria-label="Site" style="[^"]*?)color: #2B2B2B', r'\1color: #D4D7E6', h)
    h = h.replace('background: #16182A; color: #FFFFFF; text-decoration: none; font-size: 15px; font-weight: 500">Log in',
                  'background: #FFFFFF; color: #12141F; text-decoration: none; font-size: 15px; font-weight: 500">Log in')
    h = h.replace('background: #FFFFFF; border: 1px solid #E6E6EA; color: #1F1F1F; text-decoration: none; font-size: 15px; font-weight: 500">Book a demo',
                  'background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.2); color: #FFFFFF; text-decoration: none; font-size: 15px; font-weight: 500">Book a demo')
    h = re.sub(r'(class="vg-mbtn"[^>]*?)border: 1px solid #E2E2E6', r'\1border: 1px solid rgba(255,255,255,.22)', h)
    h = re.sub(r'(class="vg-mbtn".*?<svg[^>]*?)stroke="#16182A"', r'\1stroke="#FFFFFF"', h, count=1, flags=re.S)
    if current:
        h = h.replace(f'<a href="#" style="text-decoration: none">{current}</a>',
                      f'<a href="#" aria-current="page" style="text-decoration: none; color: #FFFFFF">{current}</a>', 1)
    t = t[:i] + h + t[j:]
    return t.replace(PILL_LIGHT, PILL_DARK)

SPELL = [('Help centre', 'Help center'), ('call centres', 'call centers'), ('call centre', 'call center'), ('centre', 'center'),
         ('Recognises', 'Recognizes'), ('recognised', 'recognized'), ('Recognised', 'Recognized'), ('recognise', 'recognize'),
         ('organiser', 'organizer'), ('summarised', 'summarized'), ('apologised', 'apologized')]

def text_only(t, pairs):
    # replace only in text between tags, never in markup
    parts = re.split(r'(<[^>]+>)', t)
    for k, p in enumerate(parts):
        if p and not p.startswith('<'):
            for a, b in pairs: p = p.replace(a, b)
            parts[k] = p
    return ''.join(parts)

def extras(name, t):
    if name == 'HowItWorks':
        t = t.replace('Add WhatsApp, Instagram, Messenger or Telegram', 'Add text messages, WhatsApp and other chat apps')
        i = t.find('<span style="flex: 1">WhatsApp</span><span style="font-size: 12.5px; color: #0B8F63; font-weight: 500">Connected</span>')
        if i > 0:
            j = t.rfind('<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="#25D366">', 0, i)
            k = t.find('</svg>', j) + 6
            sms = ('<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16182A" stroke-width="1.8" '
                   'stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"></path></svg>')
            t = t[:j] + sms + t[k:].replace('<span style="flex: 1">WhatsApp</span>', '<span style="flex: 1">Text messages</span>', 1)
    if name == 'Careers':
        t = t.replace('border-radius: 999px; border: 1px solid #E2E2E6; background: #FFFFFF; font-size: 14px; color: #C9CCDD',
                      'border-radius: 999px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.06); font-size: 14px; color: #D4D7E6')
    if name == 'Contact':
        t = t.replace('font-size: 18px; font-weight: 500">WhatsApp</b>', 'font-size: 18px; font-weight: 500">Text or WhatsApp</b>')
    if name == 'Help':
        t = t.replace('placeholder="Search: connect WhatsApp, change hours, invoices…"', 'placeholder="Search: forward calls, change hours, invoices…"')
    if name == 'Company':
        t = re.sub(r'\s*<span style="margin-top: 10px; font-size: 17px">\[contact email\]</span>', '', t)
        t = t.replace('<p style="margin: 0; color: #6B6B6B">We reply within one working day.</p>',
                      '<p style="margin: 0; color: #6B6B6B">Send us a note and we reply within one working day.</p>')
        t = re.sub(r'\s*<div class="vg-rv" style="flex: 1 1 360px; border: 1px solid #ECECF0; border-radius: 20px; padding: 32px; display: flex; flex-direction: column; gap: 10px">\s*<span class="vg-rv"[^>]*>Registered office</span>.*?</div>', '', t, flags=re.S)
    return t

for f in sorted(glob.glob(os.path.join(ROOT, '*.dc.html'))):
    n = os.path.basename(f)[:-8]
    if n.startswith('Wf'): continue
    t0 = t = open(f, encoding='utf-8').read()
    b = t.find('</helmet>')
    t = t[:b] + text_only(t[b:], SPELL) if b > 0 else text_only(t, SPELL)
    if n in INNER:
        t = header(t, INNER[n]); t = hero(t)
    t = extras(n, t)
    if t != t0: open(f, 'w', encoding='utf-8').write(t); print('updated', n)
