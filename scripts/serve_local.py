"""로컬에서 out/ 을 보는 작은 서버 — scripts/nginx-site.conf 와 같은 규칙(물음표 값으로 파일 고르기).
  python -I scripts/serve_local.py [포트=8144] [폴더=out]
"""
import http.server, io, os, re, sys, urllib.parse
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8144
ROOT = os.path.abspath(sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), '..', 'out'))

def pick(path, query):
    """주소 → 파일 경로(없으면 None)."""
    q = urllib.parse.parse_qs(query, keep_blank_values=True)
    if path == '/bbs/board.php':
        t, w = q.get('bo_table', [''])[0], q.get('wr_id', [''])[0]
        if t not in ('contents', 'gallery', 'qa') or not re.fullmatch(r'\d*', w): return None
        return f'/bbs/board/{t}{"/" + w if w else ""}.html'
    if path == '/theme/theme07/showroom/showroom.php': return '/theme/theme07/showroom/showroom.html'
    if path.startswith('/bbs/board/') or path.startswith('/.git'): return None   # 안쪽 파일 경로는 숨김
    if path == '/': return '/index.html'
    return path if os.path.splitext(path)[1] else path + '.html'

class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def send_head(self):
        u = urllib.parse.urlsplit(self.path); p = pick(urllib.parse.unquote(u.path), u.query)
        f = p and os.path.join(ROOT, p.lstrip('/'))
        if not f or not os.path.isfile(f):
            e = os.path.join(ROOT, '404.html'); body = open(e, 'rb').read() if os.path.isfile(e) else b'404'
            self.send_response(404); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.send_header('Content-Length', str(len(body))); self.end_headers()
            return io.BytesIO(body)
        self.path = '/' + urllib.parse.quote(os.path.relpath(f, ROOT).replace(os.sep, '/'))
        return super().send_head()
    def log_message(self, *a): pass

if __name__ == '__main__':
    assert pick('/bbs/board.php', 'bo_table=gallery&wr_id=63') == '/bbs/board/gallery/63.html' and pick('/bbs/board.php', 'bo_table=qa&sca=') == '/bbs/board/qa.html'
    assert pick('/bbs/board.php', 'bo_table=x') is None and pick('/bbs/board/gallery/63.html', '') is None and pick('/bbs/contents/부산', '') == '/bbs/contents/부산.html'
    print(f'http://localhost:{PORT}/  ({ROOT})')
    http.server.ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
