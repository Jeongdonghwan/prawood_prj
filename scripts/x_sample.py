# 시범 글 점검: 형식(§5-3·§5-4·§5-7)과 같은 문장 비율(dup_measure 와 같은 뜻: 두 글의 문장 교집합 ÷ 작은 쪽).
# 사용: python -I -X utf8 scripts/x_sample.py [커튼명장 content/pages 폴더]
import json, re, sys, glob, os, itertools
BAN = re.compile('가르는|갈립니다|많이 찾|문의가 많|최저가|1위|프라우드|멜텍|PRAWOOD|커튼명장|무료 실측|하신가요|지금 바로', re.I)
sents = lambda t: [s.strip() for s in re.split(r'(?<=[.?!])\s+', t) if len(s.strip()) > 9]
def text(p): return ' '.join([p['lead'], p['summary']] + [s['p'] for s in p['sections']] + [f['a'] for f in p['faq']])
def overlap(a, b):
    A, B = set(sents(a)), set(sents(b)); return len(A & B) / max(1, min(len(A), len(B)))
def check(name, p):
    bad = []; body = text(p) + ''.join(s['h'] for s in p['sections']) + ''.join(f['q'] for f in p['faq'])
    n = len(re.sub(r'\s', '', body)); kw = p['kw']
    if n < 1800: bad.append(f'본문 {n}자')
    if len(p['title']) > 40: bad.append(f"title {len(p['title'])}자")
    if not 45 <= len(p['description']) <= 80: bad.append(f"description {len(p['description'])}자")
    if not p['title'].startswith(kw + ' ' + p['h1sub']): bad.append('title≠키워드+수식어')
    if not 6 <= len(p['sections']) <= 8: bad.append('절 수')
    if sum(kw in s['h'] for s in p['sections']) > 2: bad.append('키워드 h2 3개 이상')
    for s in p['sections']:
        ss = sents(s['p'])
        if len(ss) < 4: bad.append(f"절 4문장 미만: {s['h']}")
        ends = [x[-4:] for x in ss]
        if max(ends.count(e) for e in ends) >= 3: bad.append(f"같은 끝맺음 3회: {s['h']}")
    if len(p['faq']) < 5: bad.append('FAQ 5개 미만')
    for f in p['faq']:
        ss = sents(f['a'])
        if len(ss) < 3 or len(ss[0]) < 14: bad.append(f"FAQ 답: {f['q']}")
    if len(p['info']) != 4: bad.append('정보 칸 4개')
    if body.count(kw) > 20: bad.append('키워드 20회 초과')
    m = BAN.search(body + p['title'] + p['description'])
    if m: bad.append('금지 표현 ' + m.group())
    print(f"{name}: 본문 {n}자, title {len(p['title'])}, desc {len(p['description'])}, 절 {len(p['sections'])}, 키워드 {body.count(kw)}회 →", '통과' if not bad else bad)
    return not bad
if __name__ == '__main__':
    ps = {os.path.basename(f)[:-5]: json.load(open(f, encoding='utf-8')) for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__), '..', 'content', 'pages', '*.json')))}
    ok = all([check(k, p) for k, p in ps.items()])
    assert len({p['lead'].split('.')[0] for p in ps.values()}) == len(ps), '도입 첫 문장 중복'
    assert len({p['h1sub'] for p in ps.values()}) == len(ps), 'h1 수식어 중복'
    for a, b in itertools.combinations(ps, 2): print(f'  {a} ↔ {b}: 같은 문장 {overlap(text(ps[a]), text(ps[b])):.0%}')
    if len(sys.argv) > 1:
        others = {os.path.basename(f)[:-5]: json.load(open(f, encoding='utf-8')) for f in glob.glob(os.path.join(sys.argv[1], '*.json'))}
        for k, p in ps.items():
            best = max(((overlap(text(p), text(o)), n) for n, o in others.items() if 'sections' in o and 'lead' in o), default=(0, '-'))
            # 8글자 조각 포함률(문장이 달라도 구절이 같은지) — 가장 가까운 커튼명장 글 하나와
            g = lambda t: {t[i:i + 8] for i in range(len(t) - 7)}
            t = re.sub(r'\s', '', text(p)); G = g(t)
            near = max(((len(G & g(re.sub(r'\s', '', text(o)))) / len(G), n) for n, o in others.items() if 'sections' in o and 'lead' in o), default=(0, '-'))
            print(f'  {k} ↔ 커튼명장 {len(others)}편: 같은 문장 최대 {best[0]:.0%} ({best[1]}), 8글자 조각 최대 {near[0]:.0%} ({near[1]})')
    sys.exit(0 if ok else 1)
