# 글 점검(content/gallery/<번호>.json): 형식(§5-3·§5-4·§5-7)과 같은 문장 비율(dup_measure 와 같은 뜻: 두 글의 문장 교집합 ÷ 작은 쪽).
# 사용: python -I -X utf8 scripts/check_posts.py [번호 시작 끝]
import json, re, sys, glob, os, itertools
BAN = re.compile('가르는|가릅니다|갈립니다|많이 찾|문의가 많|경우가 많|흔합니다|대부분|최저가|1위|프라우드|멜텍|PRAWOOD|커튼명장|무료|하신가요|지금 바로|시공 사례|시공했|후기|저희|당사|[0-9,]+ ?원|만 ?원', re.I)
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
    if p['title'] != kw + ' ' + p['h1sub']: bad.append('title≠키워드+수식어')
    if len(p['title']) < 28: bad.append(f"title 짧음 {len(p['title'])}자")
    if not p['description'].startswith(kw): bad.append('description 이 키워드로 시작 안 함')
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
    root = os.path.join(os.path.dirname(__file__), '..')
    posts = json.load(open(os.path.join(root, 'data', 'posts.json'), encoding='utf-8'))
    lo, hi = (int(sys.argv[1]), int(sys.argv[2])) if len(sys.argv) > 2 else (1, 100)
    ps = {}
    for q in posts:
        f = os.path.join(root, 'content', 'gallery', f"{q['id']}.json")
        if os.path.exists(f):
            p = json.load(open(f, encoding='utf-8')); assert p['kw'] == q['kw'] and p['id'] == q['id'], f; ps[q['id']] = p
    ok = all([check(str(k), p) for k, p in ps.items() if lo <= k <= hi])
    missing = [q['id'] for q in posts if lo <= q['id'] <= hi and q['id'] not in ps]
    for key, nm in (('h1sub', 'h1 수식어'), ('title', 'title'), ('description', 'description')):
        d = [v for v in {p[key] for p in ps.values()} if sum(x[key] == v for x in ps.values()) > 1]
        if d: ok = False; print(nm, '중복', d)
    firsts = [p['lead'].split('.')[0].replace(p['kw'].rsplit(' ', 1)[0], '') for p in ps.values()]
    if len(set(firsts)) < len(firsts): ok = False; print('도입 첫 문장 중복(지역 이름 가리고)')
    worst = sorted(((overlap(text(ps[a]), text(ps[b])), a, b) for a, b in itertools.combinations(ps, 2)), reverse=True)[:5]
    print('같은 문장 비율 큰 쌍:', [(f'{o:.0%}', a, b) for o, a, b in worst])
    if worst and worst[0][0] > 0.3: ok = False
    # 한 글 안 같은 문장
    for k, p in ps.items():
        ss = sents(text(p))
        if len(ss) != len(set(ss)): ok = False; print(k, '한 글 안 같은 문장')
    print('글', len(ps), '| 없는 번호', missing, '|', '전부 통과' if ok else '미달 있음')
    sys.exit(0 if ok else 1)  # 아직 안 쓴 번호는 미달이 아니다 — 그 번호는 빌드에 안 들어가고 404
