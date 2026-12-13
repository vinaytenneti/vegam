"""Global pass 2: Harbor & Co sample business, calls and texts first,
GDPR/CCPA wording, Company name story without Devanagari."""
import glob, os, re, sys

ROOT = os.path.join(os.path.dirname(__file__), '..', 'canvas', 'project')

SMS_ICON = ('<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" '
            'stroke="#16182A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'
            '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"></path>'
            '<path d="M8.5 12h.01M12 12h.01M15.5 12h.01"></path></svg>')

R = [
    # --- sample business
    ('Nila &amp; Co', 'Harbor &amp; Co'), ('Nila & Co', 'Harbor & Co'),
    ('nilaandco', 'harborandco'), ('nila-and-co', 'harbor-and-co'),
    ('NEE-la and co', 'HAR-bor and co'), ('“Nila', '“Harbor'),
    # --- privacy law
    ('Data protection (DPDP)', 'Data protection (GDPR, CCPA)'),
    ('DPDP Act', 'GDPR, CCPA and local privacy laws'),
    ('DPDP', 'GDPR, CCPA and local privacy laws'),
    # --- time zone
    ('9 AM–9 PM IST', '9 AM–9 PM, Monday to Saturday'),
    ('(30 minutes, IST)', '(30 minutes, your time)'),
    # --- calls and texts first (longest first)
    ('Add your phone number, WhatsApp or the link', 'Add your phone number, text messages or the link'),
    ('Shall I hold it and send the details on WhatsApp, like last time?', 'Shall I hold it and text you the details, like last time?'),
    ('Should I send the details on WhatsApp like last time?', 'Should I text you the details like last time?'),
    ('Details are on WhatsApp now.', 'I’ve texted you the details.'),
    ('Phone, WhatsApp and a link for your website to start with; Instagram, Messenger and Telegram when you want them',
     'Phone, text messages and a link for your website to start with; WhatsApp, Instagram, Messenger and Telegram when you want them'),
    ('Phone calls, WhatsApp, Instagram, Messenger, Telegram', 'Phone calls, text messages, WhatsApp, Instagram, Messenger, Telegram'),
    ('Vegham replies on WhatsApp, answers calls,', 'Vegham answers calls, replies to texts and chats,'),
    ('An AI front desk that replies on WhatsApp, answers your calls,', 'An AI front desk that answers your calls, replies to texts and chats,'),
    ('Works on WhatsApp · Phone · Instagram', 'Works on Phone · Text · WhatsApp · Instagram'),
    ('WhatsApp, calls, Instagram and your website', 'Calls, texts, WhatsApp and your website'),
    ('Watch Vegham answer a WhatsApp, take a call', 'Watch Vegham take a call, answer a text'),
    ('a WhatsApp that sits unread', 'a message that sits unread'),
    ('in many languages, on WhatsApp, on the phone.', 'in many languages, by text, on the phone.'),
    ('Call and WhatsApp charges at cost', 'Call and message charges at cost'),
    ('Phone minutes and WhatsApp’s own message fees', 'Phone minutes and message fees from carriers and chat apps'),
    ('Only what the phone company and WhatsApp charge', 'Only what phone carriers and chat apps charge'),
    ('Mobile (WhatsApp)', 'Mobile'),
    ('We’ll confirm on WhatsApp.', 'We’ll confirm by text.'),
    ('We sent a 6-digit code on WhatsApp to', 'We sent a 6-digit code by text to'),
    ('We’ve sent the details on WhatsApp to', 'We’ve texted the details to'),
    ('Email or WhatsApp number', 'Email or mobile number'),
    ('Connecting WhatsApp or a phone number can take', 'Connecting a phone number or WhatsApp can take'),
    ('Connect WhatsApp and your phone', 'Connect your phone number'),
    ('Join calls and WhatsApp from the same number', 'Join calls and texts from the same number'),
    ('Answering calls and WhatsApp', 'Answering calls and texts'),
    ('Send the caller a WhatsApp summary', 'Text the caller a summary'),
    ('Saturday mornings, details on WhatsApp', 'Saturday mornings, details by text'),
    ('Details on WhatsApp, calls in the evening', 'Details by text, calls in the evening'),
    ('prefers WhatsApp for details', 'prefers details by text'),
    ('Prefers details on WhatsApp', 'Prefers details by text'),
    ('Likes details on WhatsApp', 'Likes details by text'),
    ('Prefers WhatsApp, never calls', 'Prefers texts, never calls'),
    ('and sent details on WhatsApp.', 'and texted the details.'),
    ('Texted back on WhatsApp', 'Texted back'),
    ('Missed call → WhatsApp', 'Missed call → text'),
    ('Code on WhatsApp when you log in', 'Code by text when you log in'),
    ('On WhatsApp within seconds', 'By text within seconds'),
    ('Gets hand-overs on WhatsApp', 'Gets hand-overs by text'),
    ('8 PM on WhatsApp', '8 PM by text'),
    ('Phone and WhatsApp', 'Phone and messaging'),
    ('WhatsApp conversations', 'Text and chat conversations'),
    ('WhatsApp replies', 'Text and chat replies'),
    ('first reply on WhatsApp', 'first reply to a text'),
    ('>WhatsApp chats<', '>texts and chats<'),
    ('>WhatsApp and app<', '>Text and app<'),
    ('Today · WhatsApp', 'Today · Text'),
    ('Today, 6:13 PM · WhatsApp', 'Today, 6:13 PM · Text'),
    ('Also answer WhatsApp', 'Also answer WhatsApp and other chat apps'),
    ('WhatsApp, Meta and phone rules', 'Phone, text and messaging platform rules'),
    ('Prefer WhatsApp? Message us at', 'Prefer to text? Message us at'),
    ('[WhatsApp number]', '[Phone number]'),
    ('>WhatsApp us<', '>Text us<'),
    ('Offers on WhatsApp', 'Offers by text'),
    ('font-size: 13px">WhatsApp<svg', 'font-size: 13px">Text message<svg'),
    ('<span class="chip2">WhatsApp</span><span class="chip2">Needs you', '<span class="chip2">Messages</span><span class="chip2">Needs you'),
    ('</i>texts and chats<', '</i>Texts and chats<'),
    ('">Connect WhatsApp</b><span style="font-size: 13px; color: var(--mut)">Scan once with your business number. Takes 2 minutes.',
     '">Turn on text messages</b><span style="font-size: 13px; color: var(--mut)">Uses the number customers already call. Takes 2 minutes.'),
    # Company name story
    ('comes from <i>vegam</i>, the Sanskrit word for speed.', 'comes from <i>vegam</i>, an old word for speed.'),
]

def footer(t):
    return re.sub(r'(<li><a href="#" class="vg-flink"[^>]*>Phone calls</a></li>)(?!<li><a href="#" class="vg-flink"[^>]*>Text messages)',
                  lambda m: m.group(1) + m.group(1).replace('Phone calls', 'Text messages'), t)

def per_file(name, t):
    if name == 'Company.dc.html':
        # drop the Devanagari mark next to the name story
        t = re.sub(r'<span style="flex: none; font-family: \'Inter Tight\'[^>]*>वेग</span>', '', t)
        # marquee: keep "speed" in a few languages but not as an India list
        words = ['speed', 'vitesse', 'velocidad', 'Tempo', 'snelheid', 'velocità']
        lst = ''.join(f'<span>{w}</span><span style="color: #C4C4CC">·</span>' for w in words)
        t = re.sub(r'(<span (?:aria-hidden="true" )?style="display: flex; gap: 48px; padding-right: 48px">)<span>(?:वेग|speed)</span>(?:<span[^>]*>[^<]*</span>)*?</span>',
                   lambda m: m.group(1) + lst + '</span>', t)
    if name == 'LandingV2.dc.html':
        # WhatsApp channel card becomes "Texts and chat apps"
        i = t.find('>WhatsApp</b><span style="display: block; margin-top: 4px; font-size: 14.5px; color: #5C5C5C">Replies to messages and voice notes on your WhatsApp number.')
        if i > 0:
            j = t.rfind('<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="#25D366">', 0, i)
            k = t.find('</svg>', j) + 6
            t = t[:j] + SMS_ICON + t[k:]
            t = t.replace('>WhatsApp</b><span style="display: block; margin-top: 4px; font-size: 14.5px; color: #5C5C5C">Replies to messages and voice notes on your WhatsApp number.',
                          '>Texts and chat apps</b><span style="display: block; margin-top: 4px; font-size: 14.5px; color: #5C5C5C">Replies to text messages, WhatsApp and other chat apps, voice notes included.')
    if name == 'Pricing.dc.html' and '>Text messages (SMS)<' not in t:
        m = re.search(r'<tr class="vg-rv"><td style="padding: 14px 16px 14px 0[^>]*>WhatsApp</td>.*?</tr>', t, re.S)
        if m:
            row = m.group(0).replace('>WhatsApp</td>', '>Text messages (SMS)</td>')
            t = t[:m.start()] + row + t[m.start():]
    if name == 'Product.dc.html' and '>Text messages</b>' not in t:
        tiles = list(re.finditer(r'<div class="vg-slide" style="display: flex; align-items: center; gap: 14px; padding: 12px 16px;.*?</span></span></div>', t, re.S))
        names = [re.search(r'font-size: 14.5px">([^<]+)</b>', x.group(0)).group(1) if re.search(r'font-size: 14.5px">([^<]+)</b>', x.group(0)) else '' for x in tiles]
        if 'Phone number' in names and 'Telegram' in names:
            ph = tiles[names.index('Phone number')]
            sms = re.sub(r'<svg.*?</svg>', SMS_ICON, ph.group(0), count=1, flags=re.S)
            sms = sms.replace('>Phone number</b>', '>Text messages</b>').replace('color: #8A8A8A">Voice</span>', 'color: #8A8A8A">SMS · same number</span>')
            tg = tiles[names.index('Telegram')]
            t = t[:tg.start()] + t[tg.end():]
            t = t[:ph.end()] + sms + t[ph.end():]
    if name == 'AppChannels.dc.html' and '>Text messages</b>' not in t:
        m = re.search(r'<div class="li" style="border-top: 0">.*?>Phone number</b>.*?Manage</span></div>', t, re.S)
        if m:
            li = m.group(0).replace(' style="border-top: 0"', '', 1)
            li = re.sub(r'<svg.*?</svg>', SMS_ICON, li, count=1, flags=re.S)
            li = li.replace('>Phone number</b>', '>Text messages</b>')
            li = re.sub(r'\(415\) 555 0199 · picks up when you miss a call', '(415) 555 0199 · same number as your calls', li)
            li = li.replace('font-weight: 500">Voice</span>', 'font-weight: 500">Texts</span>')
            t = t[:m.end()] + li + t[m.end():]
            t = t.replace('+1 415 555 0177 · same number as your calls', '+1 415 555 0177 · your business number')
            t = t.replace('Vegham answers on 3 channels', 'Vegham answers on 4 channels')
    return t

def review_fixes(name, t):
    # workspace badge next to the business name: H for Harbor
    t = re.sub(r'(font-weight: 600; flex: none">)N(</span>\s*<span class="lbl"[^>]*><b[^>]*>Harbor)', r'\1H\2', t)
    if name == 'LandingV2.dc.html':
        t = t.replace('font-size: 24px">N</span><b style="display: block; margin-top: 16px; font-family: \'Inter Tight\', sans-serif; font-weight: 500; font-size: 24px; letter-spacing: -0.03em">Harbor',
                      'font-size: 24px">H</span><b style="display: block; margin-top: 16px; font-family: \'Inter Tight\', sans-serif; font-weight: 500; font-size: 24px; letter-spacing: -0.03em">Harbor')
    if name == 'Company.dc.html':
        t = t.replace('class="vg-lift vg-rv" style="flex: 1 1 260px; background: #F6F6F8; border-radius: 28px; padding: 28px; min-height: 220px"',
                      'class="vg-lift vg-rv" style="flex: 1 1 220px; background: #F6F6F8; border-radius: 28px; padding: 28px; min-height: 220px"')
    if name == 'Pricing.dc.html':
        t = t.replace('>WhatsApp, Instagram, Messenger and Telegram<', '>Text messages, WhatsApp, Instagram, Messenger and Telegram<')
    if name == 'Product.dc.html':
        t = t.replace('<div style="margin: 40px auto 0; max-width: 820px; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px"><a href="#voice"',
                      '<div style="margin: 40px auto 0; max-width: 960px; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px"><a href="#voice"')
        i = t.find('Today · Text</b>')
        if i > 0:
            j = t.rfind('<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="#25D366">', 0, i)
            if j > 0 and i - j < 3000:
                k = t.find('</svg>', j) + 6
                t = t[:j] + SMS_ICON + t[k:]
    return t

changed = 0
for f in sorted(glob.glob(os.path.join(ROOT, '*.dc.html'))):
    n = os.path.basename(f)
    if n.startswith('Wf'): continue
    t0 = t = open(f, encoding='utf-8').read()
    for a, b in R: t = t.replace(a, b)
    t = footer(t)
    t = per_file(n, t)
    t = review_fixes(n, t)
    if t != t0:
        open(f, 'w', encoding='utf-8').write(t); changed += 1
print('changed', changed)
