# 커튼블라인드 (prawood.co.kr) — 사이트 문서

## 무엇인가
- 전국 지역별 커튼·블라인드 정보 글 사이트. 주소 https://www.prawood.co.kr (www 로 통일, apex → www 301).
- 도메인에 남은 네이버 색인을 살리려고 예전 주소 꼴을 그대로 쓴다. 예전 업체의 상호·글·사진은 쓰지 않는다.
- 시공 사례가 아니라 정보 글이다. 전화번호·상호는 아직 없다(`lib/site.ts` CONTACT 가 빈 칸 — 받으면 채운다, 지어내지 않는다).

## 주소
| 주소 | 내용 | 빌드 파일 |
|---|---|---|
| `/bbs/board.php?bo_table=gallery&wr_id=N` | 글 N번 (1~100, 63번 = 네이버에 남은 주소) | `out/bbs/board/gallery/N.html` |
| `/bbs/board.php?bo_table=gallery` | 글 목록 | `out/bbs/board/gallery.html` |
| `/bbs/board.php?bo_table=contents` | 전국 허브(시·도) | `out/bbs/board/contents.html` |
| `/bbs/board.php?bo_table=qa&sca=` | 질문과 답변 | `out/bbs/board/qa.html` |
| `/theme/theme07/showroom/showroom.php` | 소개·제품 종류 | `out/theme/theme07/showroom/showroom.html` |
| `/bbs/contents/<시도>[/<시군구>]` | 지역 허브 | 같은 경로 `.html` |
- 물음표 주소는 nginx 가 `$arg_bo_table`·`$arg_wr_id` 로 파일을 고른다(`scripts/nginx-site.conf`). `/bbs/board/…` 를 직접 부르면 404. 없는 번호·없는 게시판도 404.
- 로컬 확인: `python -I scripts/serve_local.py 8144 out` (nginx 와 같은 규칙).

## 글
- `data/posts.json` 100편(번호·키워드·지역) → `content/gallery/<번호>.json` (쪽마다 따로 쓴 글, Sonnet).
- 사실은 `data/facts.json`(72개 지역: K-apt 단지 + 행정안전부 주민등록 세대, `scripts/build_facts.py`) 값만. 가격·후기·시공 사례·순위 없음.
- 점검: `python -I -X utf8 scripts/check_posts.py` — 본문 1,800자+, title = 키워드 + h1 수식어 28~40자, description 45~80자, 절 6~8, FAQ 5, 금지어, 같은 문장 30% 이하.
- title 에 상호를 붙이지 않는다(상호 미정 — 정해지면 seo-meta 규칙으로 다시 본다).
- 경로(빵부스러기)는 `홈 › 시도 › 시군구 › 키워드`, 칸마다 허브.

## 빌드·배포
- `npm run build` (og 이미지 → next build → postbuild: RSC .txt 삭제·llms.txt·사이트맵 파일 대조).
- GitHub 저장소·서버는 아직 없다. 만들면: 원격 연결 → main 푸시 → Actions(`.github/workflows/deploy.yml`)가 `scripts/deploy.sh` 로 deploy 브랜치 갱신 → 서버 `/var/www/prawood_prj` 에 deploy 브랜치 clone + `scripts/nginx-site.conf` + certbot + 매시 cron.
- `node_modules` 는 로컬에서 `..\usedcar_prj\node_modules` 로 이은 것(같은 next 14).

## 디자인
- 내용 먼저 올리는 단계라 수수한 읽기용 화면(`app/globals.css` 한 파일, 받아 오는 글꼴·사진 없음). 화면은 뒤에 바꿔도 주소·글은 그대로 둔다.

## 확인 필요 (사용자)
- 전화번호·카카오 등 연락처, 상호·사업자 정보, 영업 지역, 실제 사진.
- 사이트 이름 '커튼블라인드'가 curtainblind.co.kr 과 겹쳐 보이는지.
- 서치어드바이저·서치콘솔 소유확인 코드.
