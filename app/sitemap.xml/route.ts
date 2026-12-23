// 사이트맵 — 물음표 주소의 & 를 &amp; 로 적어야 해서 직접 만든다. 예전 주소 4개 + 글 목록 + 글 + 허브.
import { SITE_URL, UPDATED, postUrl, hubUrl, GALLERY_URL, CONTENTS_URL, QA_URL, SHOWROOM_URL } from '../../lib/site';
import { POSTS, SIDOS, sggsOf, sggSlug } from '../../lib/data';
export const dynamic = 'force-static';
const esc = (s: string) => s.replace(/&/g, '&amp;');
export function GET() {
  const paths = ['/', CONTENTS_URL, GALLERY_URL, QA_URL, SHOWROOM_URL, ...POSTS.map((p) => postUrl(p.id)), ...SIDOS.flatMap((s) => [hubUrl(s), ...sggsOf(s).map((r) => hubUrl(s, sggSlug(r)))])];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${esc(SITE_URL + p)}</loc><lastmod>${UPDATED}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
