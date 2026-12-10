"""Design review pass on the app: simpler, calmer, one system.
- One type scale for UI text: 11 / 12 / 13 / 14 / 15 / 17 (no more half-pixel sizes, nothing under 11px)
- One radius for cards and panels: 16px (was a mix of 14, 16 and 18)
- "Sample data" moves from a floating corner label into the top bar
- Insights shows 4 headline numbers instead of 6 (the other two are already in the summary line)
- The top bar gets a menu button (shown on small screens only) that opens the sidebar as a drawer

  python3 app31.py <folder with the App*.dc.html boards>
"""
import os, re, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
from app28 import block, svg

SCALE = {'10': '11', '10.5': '11', '11': '12', '11.5': '12', '12.5': '13', '13.5': '14', '14.5': '14', '15.5': '15', '16': '17', '16.5': '17'}
SMP_FLOAT = re.compile(r'<span class="smp" style="position: absolute; right: (?:18|24)px; (?:bottom: 10px|top: 80px)">Sample data</span>')
SMP_BAR = '<span class="smp" style="margin-right: 4px">Sample data</span>'
MENU = ('<label for="ov-nav" class="ibtn mnav" aria-label="Open menu">'
        + svg('<path d="M4 6h16M4 12h16M4 18h16"></path>') + '</label>')
SEARCH_IN_BAR = '<label for="ov-pal" class="fld" style="width: 240px;'


def fix(path, name):
    s = open(path).read()
    s = re.sub(r'(font-size:\s*)([0-9.]+)px', lambda m: m.group(1) + SCALE.get(m.group(2), m.group(2)) + 'px', s)
    s = re.sub(r'(border-radius:\s*)1[48]px(?=\s*[;"}])', r'\g<1>16px', s)
    if 'class="tb"' in s:
        if SMP_FLOAT.search(s):
            s = SMP_FLOAT.sub('', s)
            i = s.index(SEARCH_IN_BAR)
            s = s[:i] + SMP_BAR + s[i:]
        if 'class="ibtn mnav"' not in s:
            t = s.index('>', s.index('class="tb"')) + 1
            s = s[:t] + MENU + s[t:]
    if '<input class="vh" type="radio" name="ov" id="ov-notif" aria-label="notif" />' in s and 'id="ov-nav"' not in s:
        s = s.replace('<input class="vh" type="radio" name="ov" id="ov-notif" aria-label="notif" />',
                      '<input class="vh" type="radio" name="ov" id="ov-notif" aria-label="notif" /><input class="vh" type="radio" name="ov" id="ov-nav" aria-label="menu drawer" />'
                      '<label for="ov-none" class="navscrim" aria-label="Close menu"></label>', 1)
    if name == 'Insights':
        for label in ('WhatsApp chats', 'Handled without you'):
            k = s.find('<div class="kc"><span class="l">%s</span>' % label)
            if k >= 0:
                s = s[:k] + s[block(s, k):]
        s = s.replace('grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px"><div class="kc">',
                      'grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px"><div class="kc">', 1)
    open(path, 'w').write(s)


if __name__ == '__main__':
    folder = sys.argv[1]
    names = ['Agent', 'AgentKnowledge', 'AgentLanguages', 'AgentMemory', 'AgentTest', 'Channels', 'ConversationChat', 'Conversations', 'Followups', 'Home',
             'Insights', 'Menu', 'People', 'Person', 'Settings', 'Setup1', 'Setup2', 'Setup3', 'Setup4', 'Welcome']
    for n in names:
        fix(os.path.join(folder, 'App%s.dc.html' % n), n)
    print('design pass applied to', len(names), 'boards')
