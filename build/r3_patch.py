# Round 3 (2026-12-02): fixes found by the width matrix.
# Font size on text that is already bold / italic / underlined: Chrome puts the temporary "xxx-large" on the <b>/<i>/<u> element,
# not on a span, so the size was left at 36 pt instead of the chosen size. Convert any element carrying it.
_a = 'page.querySelectorAll(\'span[style*="xxx-large"],font[size="7"]\')'
_n = s.count(_a)
if _n < 2: sys.exit("missing: font size marker selector (%d)" % _n)
s = s.replace(_a, 'page.querySelectorAll(\'[style*="xxx-large"],font[size="7"]\')')
