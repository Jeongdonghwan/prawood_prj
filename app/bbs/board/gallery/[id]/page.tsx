// 글 한 편 — 주소는 /bbs/board.php?bo_table=gallery&wr_id=<번호> (빌드 파일 /bbs/board/gallery/<번호>.html)
import { notFound } from 'next/navigation';
import { POSTS, getPost, FACTS } from '../../../../../lib/data';
import { meta, postUrl, hubUrl, UPDATED, CONTACT } from '../../../../../lib/site';
import { article, breadcrumb, faqPage, itemList } from '../../../../../lib/jsonld';
import { Crumbs, JsonLd, PostLinks } from '../../../../../components/Common';

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ id: String(p.id) }));
export function generateMetadata({ params }: { params: { id: string } }) {
  const p = getPost(Number(params.id)); if (!p) return {};
  return meta({ title: p.title, description: p.description, path: postUrl(p.id), og: `g${p.id}`, type: 'article' });
}
export default function Page({ params }: { params: { id: string } }) {
  const p = getPost(Number(params.id)); if (!p) notFound();
  const crumbs = [{ name: '홈', path: '/' }, { name: p.sido, path: hubUrl(p.sido) }, ...(p.sgg ? [{ name: p.regionName, path: hubUrl(p.sido, p.sgg) }] : []), { name: p.kw, path: postUrl(p.id) }];
  const near = POSTS.filter((x) => x.sido === p.sido && x.id !== p.id).slice(0, 8);
  const same = POSTS.filter((x) => x.word === p.word && x.sido !== p.sido && x.zone !== p.zone).filter((_, i) => (i + p.id) % 7 === 0).slice(0, 8);
  const rel = [...near, ...same];
  return (
    <article className="post">
      <div className="post-top"><div className="wrap narrow">
        <Crumbs items={crumbs} />
        <h1 className="h1">{p.kw}<small>{p.h1sub}</small></h1>
        <p className="date">최종 수정 <time dateTime={UPDATED}>{UPDATED}</time> · {FACTS[p.regionName]?.['단위'] === '시·도' ? `${p.sido} 전체` : `${p.sido} ${p.sgg}`}</p>
        <p className="lead">{p.lead}</p>
      </div></div>
      <div className="wrap narrow">
        <section className="sum" aria-label="핵심 요약"><h2>핵심 요약</h2><p>{p.summary}</p>
          <dl className="info">{p.info.map((x) => <div key={x.k}><dt>{x.k}</dt><dd>{x.v}</dd></div>)}</dl></section>
        {p.sections.map((s, i) => <section className="blk" key={s.h}><h2><i>{String(i + 1).padStart(2, '0')}</i>{s.h}</h2><p>{s.p}</p></section>)}
        <section className="faq"><h2>{p.kw} 자주 묻는 질문</h2>
          {p.faq.map((f) => <details key={f.q} open><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>
        {CONTACT.phone && <p className="act"><a className="btn" href={`tel:${CONTACT.phone}`}>전화 {CONTACT.phone}</a></p>}
        <p className="src">자료: {p.sources.join(' · ')}</p>
      </div>
      <div className="rel"><div className="wrap narrow">
        {near.length > 0 && <section><h2>{p.sido} 다른 글</h2><PostLinks posts={near} /></section>}
        {same.length > 0 && <section><h2>다른 지역 {p.word} 글</h2><PostLinks posts={same} /></section>}
        <p><a className="tl" href={hubUrl(p.sido, p.sgg)}>{p.sgg ? p.regionName : p.sido} 커튼·블라인드 모아 보기</a></p>
      </div></div>
      <JsonLd data={article({ title: p.title, description: p.description, path: postUrl(p.id), og: `g${p.id}` })} />
      <JsonLd data={breadcrumb(crumbs)} /><JsonLd data={faqPage(p.faq)} />
      <JsonLd data={itemList(rel.map((x) => ({ name: x.title, path: postUrl(x.id), og: `g${x.id}` })))} />
    </article>
  );
}
