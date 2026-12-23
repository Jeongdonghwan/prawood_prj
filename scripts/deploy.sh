#!/usr/bin/env bash
# 빌드 결과(out/)만 deploy 브랜치로 올린다. GitHub Actions(.github/workflows/deploy.yml)가 main 푸시마다 실행.
#   bash scripts/deploy.sh <https://도메인>
# 서버 갱신: cd /var/www/prawood_prj && git fetch -q origin deploy && git reset -q --hard origin/deploy
set -euo pipefail
URL=${1:?https://도메인}
cd "$(dirname "$0")/.."
PY=$(command -v python3 || command -v python)
$PY -I -X utf8 scripts/check_posts.py >/dev/null || { $PY -I -X utf8 scripts/check_posts.py | tail -5; echo "글 점검 미달"; exit 1; }
$PY -I -X utf8 scripts/make_og.py
rm -rf out
SITE_URL=$URL npx next build
$PY -I -X utf8 scripts/postbuild.py out
grep -q "$URL" out/sitemap.xml || { echo "sitemap에 도메인이 없음"; exit 1; }
test -f out/bbs/board/gallery/63.html || { echo "wr_id=63 글이 없음(네이버에 남은 주소)"; exit 1; }
REMOTE=$(git remote get-url origin)
GD="$PWD/.deploy.git"
rm -rf "$GD"; git --git-dir="$GD" init -q -b deploy
git --git-dir="$GD" fetch -q --depth 1 "$REMOTE" deploy 2>/dev/null && git --git-dir="$GD" reset -q --soft FETCH_HEAD || true
git --git-dir="$GD" --work-tree=out add -A
git --git-dir="$GD" --work-tree=out -c user.name="$(git config user.name)" -c user.email="$(git config user.email)" \
  commit -q -m "deploy: $(date +%F)" || echo "바뀐 파일 없음"
git --git-dir="$GD" push -q "$REMOTE" deploy
rm -rf "$GD"
echo "deploy 브랜치 갱신 완료: $(find out -name '*.html' | wc -l) html"
