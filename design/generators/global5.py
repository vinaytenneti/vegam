"""Global pass 5: one theme, fewer template tells.
- headlines in one colour (no grey second line)
- remove decorative all-caps eyebrows sitting right above a heading (keep "Step n of 4")
- drop 01/02 markers where the content is not a sequence (Company values, Product side nav)
- drop trailing arrows from link and button text"""
import glob, os, re
ROOT = os.path.join(os.path.dirname(__file__), '..', 'canvas', 'project')

def headings(t):
    def fix(m):
        h = m.group(0)
        h = re.sub(r'<span style="color: #(?:8A8A8A|A9AECB|9A9AA3|8C90A8)">', '<span>', h)
        h = re.sub(r'(<span style="display: block); color: #(?:8A8A8A|A9AECB|9A9AA3|8C90A8)"', r'\1"', h)
        h = re.sub(r'(<span\b[^>]*style="[^"]*?);\s*color: #(?:8A8A8A|A9AECB|9A9AA3|8C90A8)"', r'\1"', h)
        return h
    return re.sub(r'<h[1-3]\b.*?</h[1-3]>', fix, t, flags=re.S)

EYEBROW = re.compile(r'<(span|p|div)\b[^>]*text-transform: uppercase[^>]*>([^<]*)</\1>(\s*)(?=<h[1-3]\b)')
def eyebrows(t):
    return EYEBROW.sub(lambda m: m.group(0) if m.group(2).strip().lower().startswith('step') else m.group(3), t)

def text_nodes(t, fn):
    parts = re.split(r'(<[^>]+>)', t)
    return ''.join(p if p.startswith('<') else fn(p) for p in parts)

def arrows(s):
    return re.sub(r'(\w[^→]*?)\s*→\s*$', r'\1', s) if re.search(r'\w', s) else s

for f in sorted(glob.glob(os.path.join(ROOT, '*.dc.html'))):
    n = os.path.basename(f)[:-8]
    if n.startswith(('Wf', 'Piece', 'Hero', 'Brand')): continue
    t0 = t = open(f, encoding='utf-8').read()
    b = t.find('</helmet>'); b = b if b > 0 else 0
    body = t[b:]
    body = headings(body)
    body = eyebrows(body)
    body = text_nodes(body, arrows)
    if n == 'Company':  # values are not a sequence
        body = re.sub(r'<span[^>]*>0[1-4]</span>', '', body)
    if n == 'Product':  # side nav numbers
        body = re.sub(r'<span[^>]*>0[1-8]</span>(\s*)(?=[A-Z][a-z-]+</)', r'\1', body)
    body = body.replace('WhatsApp, Instagram, Telegram and a link', 'Calls, texts, WhatsApp and a link').replace('Log into your account', 'Log in to your account')
    t = t[:b] + body
    if t != t0: open(f, 'w', encoding='utf-8').write(t); print('updated', n)
