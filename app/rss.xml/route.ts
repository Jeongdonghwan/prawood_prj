// RSS — 글 최신 50편(번호 큰 순), 본문 전체, pubDate 는 글마다 다른 시각(번호 순서대로 1분 간격).
import { SITE_URL, SITE_NAME, PUBLISHED, postUrl } from '../../lib/site';
import { POSTS } from '../../lib/data';
export const dynamic = 'force-static';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function GET() {
  const items = [...POSTS].sort((a, b) => b.id - a.id).slice(0, 50).map((p) => {
    const link = esc(SITE_URL + postUrl(p.id));
    const body = [p.lead, p.summary, ...p.info.map((x) => `${x.k}: ${x.v}`), ...p.sections.flatMap((s) => [s.h, s.p]), `${p.kw} 자주 묻는 질문`, ...p.faq.flatMap((f) => [f.q, f.a])].join('\n');
    return `<item><title>${esc(p.title)}</title><link>${link}</link><description>${esc(body)}</description><pubDate>${new Date(Date.parse(`${PUBLISHED}T09:00:00+09:00`) + p.id * 60000).toUTCString()}</pubDate><guid isPermaLink="true">${link}</guid></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(SITE_NAME)}</title><link>${SITE_URL}/</link><description>전국 커튼·블라인드 지역별 글</description><language>ko</language>\n${items.join('\n')}\n</channel></rss>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
