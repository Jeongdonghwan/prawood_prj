"""빌드 뒤 손질: 안 쓰는 RSC .txt 지우기, llms.txt 만들기, 예전 주소 파일이 다 있는지 확인.
  python -I -X utf8 scripts/postbuild.py out
"""
import os, re, sys, html
out = sys.argv[1] if len(sys.argv) > 1 else 'out'
n = 0
for d, _, fs in os.walk(out):
    for f in fs:
        if f.endswith('.txt') and f not in ('robots.txt', 'llms.txt'): os.remove(os.path.join(d, f)); n += 1   # 링크가 모두 <a> 라 RSC 조각을 쓰지 않는다
sm = open(os.path.join(out, 'sitemap.xml'), encoding='utf-8').read()
locs = [html.unescape(x) for x in re.findall(r'<loc>([^<]+)</loc>', sm)]
def file_of(u):  # 주소 → 빌드 파일 (scripts/nginx-site.conf·serve_local.py 와 같은 규칙)
    p = re.sub(r'^https?://[^/]+', '', u)
    if p in ('', '/'): return 'index.html'
    m = re.match(r'^/bbs/board\.php\?bo_table=(\w+)(?:&wr_id=(\d+))?', p)
    if m: return f"bbs/board/{m.group(1)}{'/' + m.group(2) if m.group(2) else ''}.html"
    if p.endswith('.php'): return p[1:-4] + '.html'
    from urllib.parse import unquote
    return unquote(p[1:]) + '.html'
missing = [u for u in locs if not os.path.isfile(os.path.join(out, file_of(u)))]
assert not missing, missing[:5]
titles = {}
for u in locs:
    t = re.search(r'<title>(.*?)</title>', open(os.path.join(out, file_of(u)), encoding='utf-8').read())
    titles[u] = html.unescape(t.group(1)) if t else u
posts = [u for u in locs if 'wr_id=' in u]; hubs = [u for u in locs if '/bbs/contents/' in u]; top = [u for u in locs if u not in posts and u not in hubs]
L = ['# 커튼블라인드', '', '> 전국 커튼·블라인드 지역별 정보. 지역 단지의 입주 연도·층수·복도 유형(K-apt)과 세대 구성(행정안전부)을 바탕으로 커튼과 블라인드 고르는 순서를 적습니다.', '',
     '## 주요 쪽', *[f'- [{titles[u]}]({u})' for u in top], '', '## 글', *[f'- [{titles[u]}]({u})' for u in posts], '', '## 지역', *[f'- [{titles[u]}]({u})' for u in hubs], '']
open(os.path.join(out, 'llms.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(L))
print(f'postbuild: 사이트맵 {len(locs)} (글 {len(posts)} · 허브 {len(hubs)} · 그 밖 {len(top)}), 지운 .txt {n}, llms.txt')
