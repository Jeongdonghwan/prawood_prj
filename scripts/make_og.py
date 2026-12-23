"""og 이미지(1200×630) — 사진이 없어 글자만. public/og/<이름>.jpg (git 제외, 빌드 전에 만든다). 이미 있으면 건너뛴다.
  python -I -X utf8 scripts/make_og.py
"""
import json, os, re, glob
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(ROOT, 'public', 'og'); os.makedirs(OUT, exist_ok=True)
FONTS = ['C:/Windows/Fonts/malgunbd.ttf', '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', '/usr/share/fonts/truetype/noto/NotoSansCJK-Bold.ttc']
FP = next(f for f in FONTS if os.path.exists(f)); font = lambda s: ImageFont.truetype(FP, s)
def card(name, big, small):
    f = os.path.join(OUT, name + '.jpg')
    if os.path.exists(f): return 0
    im = Image.new('RGB', (1200, 630), '#22352f'); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1200, 14], fill='#b7792b'); d.text((80, 70), '커튼블라인드', font=font(34), fill='#e3c48f')
    size = 104
    while d.textlength(big, font=font(size)) > 1040 and size > 56: size -= 4
    d.text((80, 210), big, font=font(size), fill='#ffffff')
    lines, cur = [], ''
    for w in small.split():
        if d.textlength(cur + ' ' + w, font=font(40)) > 1040: lines.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
    lines.append(cur)
    for i, l in enumerate(lines[:3]): d.text((80, 370 + i * 58, ), l, font=font(40), fill='#d5ddd9')
    im.save(f, quality=84); return 1
posts = {p['id']: p for p in json.load(open(os.path.join(ROOT, 'data', 'posts.json'), encoding='utf-8'))}
n = 0; sidos, sggs = [], []
for f in glob.glob(os.path.join(ROOT, 'content', 'gallery', '*.json')):
    p = json.load(open(f, encoding='utf-8')); m = posts[p['id']]
    n += card(f"g{p['id']}", p['kw'], p['h1sub'])
    if m['sido'] not in sidos: sidos.append(m['sido'])
    if m['level'] != '시·도' and (m['sido'], m['region']) not in sggs: sggs.append((m['sido'], m['region']))
for s in sidos: n += card(f'hub-{s}', f'{s} 커튼·블라인드', '지역별 단지 자료와 글')
for s, r in sggs: n += card(f"hub-{s}-{re.sub(r'^(부산|광주|대전|서울) ', '', r)}", f'{r} 커튼·블라인드', '단지별 창 정보와 글')
for name, big, small in (('home', '커튼·블라인드', '사는 곳 단지부터 봅니다 — 전국 지역별 글'), ('gallery', '커튼·블라인드 글', '전국 지역별 글 목록'), ('contents', '지역별 커튼·블라인드', '시·도와 시·군·구로 찾기'), ('qa', '질문과 답변', '암막커튼·레일·실측·세탁·콤비블라인드'), ('showroom', '소개·제품 종류', '암막커튼·쉬폰커튼·롤스크린·콤비블라인드 비교')):
    n += card(name, big, small)
print('og 새로 만든 것', n, '| 전체', len(os.listdir(OUT)))
