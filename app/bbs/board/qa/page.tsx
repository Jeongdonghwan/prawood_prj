// 질문과 답변 — /bbs/board.php?bo_table=qa&sca=  (글마다 첫 질문 하나씩, 답은 그 글로 이어진다)
import { POSTS } from '../../../../lib/data';
import { meta, QA_URL, postUrl } from '../../../../lib/site';
import { breadcrumb, itemList, webPage } from '../../../../lib/jsonld';
import { Crumbs, JsonLd } from '../../../../components/Common';

const first = (t: string) => (t.match(/^.*?[.?!](?=\s|$)/) || [t])[0];
const seen = new Set<string>();
const QS = POSTS.flatMap((p) => { const f = p.faq.find((x) => !seen.has(x.q) && !seen.has(first(x.a))); if (!f) return []; seen.add(f.q); seen.add(first(f.a)); return [{ p, q: f.q, a: first(f.a) }]; });
const M = { title: '커튼·블라인드 질문과 답변 암막커튼·레일·실측·세탁·콤비블라인드', description: `커튼·블라인드 질문과 답변 ${QS.length}가지. 암막커튼 단계, 레일과 커튼박스, 창 실측, 세탁, 콤비블라인드·롤스크린 고르는 법을 지역별 글과 함께 봅니다.`, path: QA_URL, og: 'qa' };
export const metadata = meta(M);
export default function Page() {
  const crumbs = [{ name: '홈', path: '/' }, { name: '질문과 답변', path: QA_URL }];
  return (
    <section className="sec"><div className="wrap narrow">
      <Crumbs items={crumbs} />
      <h1 className="h1">커튼·블라인드 질문과 답변<small>{QS.length}가지</small></h1>
      <p className="lead">지역별 글에 실린 질문을 한곳에 모았습니다. 답의 첫 문장만 싣고, 나머지는 그 질문이 나온 글에서 이어집니다.</p>
      {(['커튼', '블라인드'] as const).map((w) => <section className="grp" key={w}><h2>{w} 질문</h2>
        <ul className="qlist">{QS.filter((x) => x.p.word === w).map((x) => <li key={x.p.id}><h3>{x.q}</h3><p>{x.a}</p><a className="tl" href={postUrl(x.p.id)}>{x.p.kw} 글에서 이어 읽기</a></li>)}</ul></section>)}
    </div>
    <JsonLd data={webPage(M)} /><JsonLd data={breadcrumb(crumbs)} /><JsonLd data={itemList(QS.map((x) => ({ name: x.q, path: postUrl(x.p.id), og: `g${x.p.id}` })))} />
    </section>
  );
}
