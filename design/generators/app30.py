"""One top bar on every app page.
- The bar sits at the top of the content, 60px high, lined up with the sidebar's wordmark
- Left: where you are (Home, People › Rohan Mehta, Your agent › Languages ...)
- Right: the page's own actions, then Search (opens the search palette, ⌘K) and the bell
- The sidebar goes back to the wordmark alone: its Search field and bell move into the bar
- The loose action rows and the Person back link are folded into the bar
- The conversation list loses its own search field (the bar has one)
- Notifications open from the bell again, top right

  python3 app30.py <folder with the App*.dc.html boards>
"""
import os, re, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
from app28 import block, children, svg, SEP
from app29 import SEARCH

ROW = '<div style="display: flex; justify-content: flex-end; align-items: center; gap: 8px; padding: 16px 28px 0">'
BACK = '<div style="padding: 18px 28px 0; font-size: 13px"><a href="AppPeople.dc.html" style="color: var(--mut)">← People</a></div>'
LIST_SEARCH_START = '<div style="padding: 14px 16px 0"><label for="ov-pal" class="fld"'

CRUMB_SEP = '<span aria-hidden="true" style="color: var(--mut2); margin: 0 8px">/</span>'


def crumb(parent, here, href=None):
    if not parent:
        return '<h1 style="font-size: 15px; font-weight: 600; margin: 0">%s</h1>' % here
    p = ('<a href="%s" style="color: var(--mut)">%s</a>' % (href, parent)) if href else '<span style="color: var(--mut)">%s</span>' % parent
    return '<h1 style="font-size: 15px; font-weight: 600; margin: 0; display: flex; align-items: center">%s%s<span>%s</span></h1>' % (p, CRUMB_SEP, here)


TITLES = {
    'Home': crumb(None, 'Home'), 'Menu': crumb(None, 'Home'), 'Settings': crumb(None, 'Home'),
    'Welcome': crumb(None, 'Welcome'),
    'Conversations': crumb(None, 'Conversations'), 'ConversationChat': crumb(None, 'Conversations'),
    'People': crumb(None, 'People'), 'Person': crumb('People', 'Rohan Mehta', 'AppPeople.dc.html'),
    'Followups': crumb(None, 'Follow-ups'), 'Insights': crumb(None, 'Insights'),
    'Agent': crumb('Your agent', 'Agent'), 'AgentLanguages': crumb('Your agent', 'Languages'),
    'AgentMemory': crumb('Your agent', 'Memory'), 'AgentKnowledge': crumb('Your agent', 'Knowledge'),
    'Channels': crumb('Your agent', 'Channels'), 'AgentTest': crumb('Your agent', 'Test call'),
}

BAR_SEARCH = ('<label for="ov-pal" class="fld" style="width: 240px; height: 36px; gap: 8px; color: var(--mut2); cursor: pointer">' + svg(SEARCH)
              + '<span>Search</span><span style="margin-left: auto; font-size: 11.5px; color: var(--mut2); border: 1px solid var(--line); border-radius: 6px; padding: 0 6px; line-height: 18px">⌘K</span></label>')


BELL = ('<label for="ov-notif" class="ibtn" aria-label="Notifications" style="position: relative">' + svg('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"></path>')
        + '<span style="position: absolute; top: 7px; right: 8px; width: 7px; height: 7px; border-radius: 50%; background: #10B981; box-shadow: 0 0 0 2px var(--bg)"></span></label>')


def bar(title, actions, bell):
    bell = bell or BELL
    right = ''.join(actions)
    if right:
        right += SEP
    return ('<div class="tb" style="height: 60px; flex: none; display: flex; align-items: center; gap: 8px; padding: 0 20px 0 32px; border-bottom: 1px solid var(--line); background: var(--bg)">'
            + title + '<span style="flex: 1"></span>' + right + BAR_SEARCH + bell + '</div>')


def fix(path, name):
    s = open(path).read()
    bell = ''
    # sidebar: wordmark only
    if '<aside' in s:
        a = s.index('<aside')
        head = s.index('<div', s.index('>', a))
        hend = block(s, head)
        hdr = s[head:hend]
        lab = hdr.find('<label for="ov-notif"')
        if lab >= 0:
            lend = block(hdr, lab, 'label')
            bell = hdr[lab:lend]
            hdr = hdr[:lab] + hdr[lend:]
        s = s[:head] + hdr + s[hend:]
        hend = head + len(hdr)
        if s.startswith('<label for="ov-pal" class="nv', hend):
            s = s[:hend] + s[block(s, hend, 'label'):]
    if name in TITLES and '<main' in s:
        m0 = s.index('>', s.index('<main')) + 1
        m1 = s.index('</main>')
        main = s[m0:m1]
        actions = []
        while ROW in main:
            r = main.index(ROW)
            end = block(main, r)
            actions += [k for k in children(main[r:end]) if k != '<span style="flex: 1"></span>' and 'for="ov-pal"' not in k]
            main = main[:r] + main[end:]
        main = main.replace(BACK, '')
        if name in ('Conversations', 'ConversationChat') and LIST_SEARCH_START in main:
            r = main.index(LIST_SEARCH_START)
            main = main[:r] + main[block(main, r):]
            main = main.replace('<div style="display: flex; gap: 6px; padding: 10px 16px 6px"><span class="chip2 on">All</span>',
                                '<div style="display: flex; gap: 6px; padding: 14px 16px 6px"><span class="chip2 on">All</span>', 1)
        # the page body fills what is left under the bar
        lead = len(main) - len(main.lstrip())
        first = main[lead:main.index('>', lead) + 1]
        main = main[:lead] + first.replace('height: 100%', 'flex: 1; min-height: 0', 1) + main[lead + len(first):]
        main = main[:lead] + bar(TITLES[name], actions, bell) + main[lead:]
        s = s[:m0] + main + s[m1:]
    # chat thread: older messages fade out under the hand-over banner instead of being cut
    s = s.replace('<div style="flex: 1; overflow: hidden; padding: 18px 28px; display: flex; flex-direction: column; justify-content: flex-end; gap: 14px">',
                  '<div style="flex: 1; overflow: hidden; padding: 18px 28px; display: flex; flex-direction: column; justify-content: flex-end; gap: 14px; -webkit-mask-image: linear-gradient(to bottom, transparent, #000 56px); mask-image: linear-gradient(to bottom, transparent, #000 56px)">')
    # list filters wrap instead of running off the edge
    s = s.replace('<div style="display: flex; gap: 6px; padding: 14px 16px 6px"><span class="chip2 on">All</span>',
                  '<div style="display: flex; flex-wrap: wrap; gap: 6px; padding: 14px 16px 6px"><span class="chip2 on">All</span>')
    # every page keeps its sample-data label in the same corner
    s = s.replace('class="smp" style="position: absolute; right: 24px; top: 80px"', 'class="smp" style="position: absolute; right: 18px; bottom: 10px"')
    # notifications open from the bell, top right
    s = s.replace('aria-label="Notifications" style="position: absolute; left: 272px; top: 12px; width: 400px',
                  'aria-label="Notifications" style="position: absolute; right: 16px; top: 64px; width: 400px')
    open(path, 'w').write(s)


if __name__ == '__main__':
    folder = sys.argv[1]
    names = ['Agent', 'AgentKnowledge', 'AgentLanguages', 'AgentMemory', 'AgentTest', 'Channels', 'ConversationChat', 'Conversations', 'Followups', 'Home',
             'Insights', 'Menu', 'People', 'Person', 'Settings', 'Setup1', 'Setup2', 'Setup3', 'Setup4', 'Welcome']
    for n in names:
        fix(os.path.join(folder, 'App%s.dc.html' % n), n)
    print('top bar added to', len([n for n in names if n in TITLES]), 'boards')
