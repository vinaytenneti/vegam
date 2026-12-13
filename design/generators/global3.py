"""Global pass 3: neutral demo owner name (Vinay -> Alex)."""
import glob, os, re
ROOT = os.path.join(os.path.dirname(__file__), '..', 'canvas', 'project')
for f in sorted(glob.glob(os.path.join(ROOT, '*.dc.html'))):
    if os.path.basename(f).startswith('Wf'): continue
    t0 = t = open(f, encoding='utf-8').read()
    # avatar initial right before the owner name
    t = re.sub(r'>V(</span>(?:(?!</span>\s*<span class="av").){0,260}?>Vinay<)', r'>A\1', t, flags=re.S)
    t = t.replace('placeholder="Vinay Kumar"', 'placeholder="Alex Carter"')
    t = t.replace('vinay@', 'alex@').replace('Vinay', 'Alex')
    if t != t0: open(f, 'w', encoding='utf-8').write(t)
