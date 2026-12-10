"""A global product: US-dollar prices, global sample people, numbers and languages.
- Prices in USD (plans $49 / $149 / from $399); sample amounts converted
- Sample people get global names that keep their avatar initials
- Phone numbers in the +1 (US) format; the business is in "Downtown"
- The multilingual demos use Spanish, French, Arabic and friends instead of Indian languages
- "Made in India" lines and the INR currency switch go; privacy copy cites GDPR

  python3 global1.py <folder with the .dc.html boards>
"""
import glob, os, re, sys

PHRASES = [
    # language-switch demos
    ('Sorry… Hindi mein baat kar sakte hain?', 'Sorry… ¿podemos hablar en español?'),
    ('Bilkul! Bataiye, main aapki kaise madad kar sakti hoon?', '¡Claro! Dígame, ¿en qué le puedo ayudar?'),
    ('Bilkul! Bataiye, kaise madad karoon?', '¡Claro! Dígame, ¿cómo le ayudo?'),
    ('Saturday ko slot hai?', '¿Hay hueco el sábado?'),
    ('Haan, Saturday 11 baje khali hai. Book kar doon?', 'Sí, el sábado a las 11 está libre. ¿Se lo reservo?'),
    ('Haan… Hindi mein baat karein? Aur parking hai wahan?', 'Sí… ¿hablamos en español? ¿Y hay parking?'),
    ('Bilkul Rohan ji. Haan, building ke peeche free parking hai, 7th Cross se entry.', '¡Claro, Ryan! Sí, hay parking gratis detrás del edificio, entrando por la calle 7.'),
    ('Hindi mein baat karein?', '¿Hablamos en español?'),
    ('Haan, actually yes.', 'Yeah, actually yes.'),
    ('Nimma hattira parking ide-ya?', 'Vous avez un parking ?'),
    ('Tamil-la pesalama?', '¿Habla español?'),
    ('Namaste, Nila &amp; Co.', 'Hello, Nila &amp; Co.'), ('Namaste, Nila & Co.', 'Hello, Nila & Co.'),
    ('twelve hundred rupees', 'a hundred and twenty dollars'),
    ('7th Cross', '7th Street'),
    ('IF ROHAN CALLS', 'IF RYAN CALLS'), ('says “PREE-ya”', 'says “PAW-luh”'),
    # places, law, origin
    ('Indiranagar', 'Downtown'),
    ('India’s DPDP Act:', 'GDPR and local privacy laws:'),
    ('Made in India 🇮🇳 for businesses everywhere', 'Made for businesses everywhere'),
    ('Made in India · ₹ / $', 'Prices in USD'),
    ('Built in India, for everyone', 'Built for everyone, everywhere'),
    ('₹ INR', '$ USD'),
    ('nilaandco.in', 'nilaandco.com'),
    ('prices include GST', 'prices include tax'),
    ('pays by UPI', 'pays by card'),
    # phones
    ('+91 98•• ••21', '+1 415 ••• ••21'), ('+91 98765 43210', '+1 415 555 0132'), ('+91 98450 11220', '+1 415 555 0148'),
    ('+91 80 4123 5678', '+1 415 555 0100'), ('+91 70•• ••88', '+1 628 ••• ••88'), ('+91 98••• ••210', '+1 415 ••• •210'),
    ('+91 98450 33221', '+1 415 555 0177'), ('+91 80•• ••14', '+1 415 ••• ••14'),
    ('placeholder="98765 43210"', 'placeholder="415 555 0132"'), ('value="98765 432"', 'value="415 555 01"'), ('+91 <input', '+1 <input'),
    ('*21*08047192200#', '*72 415 555 0199'), ('*67*…#', '*90…'), ('*61*08047192200*11*20#', '*71 415 555 0199'),
    ('080 4719 2200', '(415) 555 0199'),
    # plans and sample amounts
    ('from ₹19,999', 'from $399'), ('₹7,999', '$149'), ('₹2,999', '$49'),
    ('₹2,56,800', '$25,680'), ('₹45,600', '$4,560'), ('₹8,400', '$840'), ('₹8,000', '$280'), ('₹7,200', '$250'),
    ('₹1,750', '$175'), ('₹1,200', '$120'), ('₹800', '$80'), ('₹350', '$35'),
]

NAMES = [
    ('Meera Iyer', 'Maya Ortiz'), ('Rohan Iyer', 'Ryan Lee'), ('P. Iyer', 'P. Okafor'), ('Kabir Rao', 'Kofi Mensah'), ('Ananya Rao', 'Anna Rossi'),
    ('Sunita Das', 'Sofia Martins'), ('Divya Menon', 'Diana Cole'), ('Neha Kapoor', 'Nora Klein'), ('Vikram Singh', 'Victor Hale'), ('Kavya Nair', 'Kate Nolan'),
    ('Rohan', 'Ryan'), ('Mehta', 'Mitchell'), ('Mehra', 'Mitchell'), ('Meera', 'Maya'), ('Priya', 'Paula'), ('Riya', 'Rita'), ('Arjun', 'Aaron'),
    ('Rahul', 'Raul'), ('Sunita', 'Sofia'), ('Ananya', 'Anna'), ('Kabir', 'Kofi'), ('Divya', 'Diana'), ('Neha', 'Nora'), ('Kavya', 'Kate'),
    ('Vikram', 'Victor'), ('Iyer', 'Okafor'), ('Rao', 'Rossi'), ('Das', 'Martins'), ('Menon', 'Cole'), ('Nair', 'Nolan'), ('Kapoor', 'Klein'), ('Singh', 'Hale'),
]

LANGS = [('Hindi', 'Spanish'), ('Kannada', 'French'), ('Tamil', 'Arabic'), ('Telugu', 'Portuguese'), ('Marathi', 'German'),
         ('Malayalam', 'Mandarin'), ('Bengali', 'Japanese')]


GREETINGS = [('नमस्ते', 'Hindi', 'Hallo', 'German'), ('வணக்கம்', 'Tamil', 'こんにちは', 'Japanese'), ('నమస్కారం', 'Telugu', '你好', 'Mandarin')]


def convert(s):
    # the Product page's greeting cards: swap the Indian ones for other world languages
    for g, l, g2, l2 in GREETINGS:
        s = re.sub(r'%s((?:\s*<[^>]+>\s*)+)%s\b' % (g, l), lambda m: g2 + m.group(1) + l2, s)
    for a, b in PHRASES:
        s = s.replace(a, b)
    for a, b in NAMES + LANGS:
        s = re.sub(r'\b%s\b' % re.escape(a), b, s)
    s = s.replace('rohan-mehra', 'ryan-mitchell')
    s = re.sub(r'>(\s*)rohan<', r'>\1ryan<', s)  # what is typed in the search palette
    s = re.sub(r'\+91((?:</span>)?\s*<input)', r'+1\1', s)
    # language chips in their own script
    if 'ಕನ್ನಡ' in s:  # How it works: the voice step's languages
        for a, b in [('हिन्दी', 'Español'), ('ಕನ್ನಡ', 'Français'), ('தமிழ்', 'العربية'), ('తెలుగు', 'Português')]:
            s = s.replace('>' + a + '<', '>' + b + '<')
    for a, b in [('हिन्दी', '日本語'), ('தமிழ்', '中文'), ('తెలుగు', 'Italiano')]:
        s = s.replace('>' + a + '<', '>' + b + '<')
    return s


if __name__ == '__main__':
    n = 0
    for p in glob.glob(os.path.join(sys.argv[1], '*.dc.html')):
        if os.path.basename(p).startswith('Wf'):
            continue
        s = open(p).read()
        t = convert(s)
        if t != s:
            open(p, 'w').write(t); n += 1
    print('made global:', n, 'boards')
