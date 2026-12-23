// 시·도 허브 — /bbs/contents/<시도>
import { notFound } from 'next/navigation';
import { SIDOS, FACTS, postsOfSido, sggsOf, sggSlug, n } from '../../../../lib/data';
import { meta, hubUrl, postUrl, CONTENTS_URL } from '../../../../lib/site';
import { hubMeta, hubSummary } from '../../../../lib/hub';
import { breadcrumb, itemList, webPage } from '../../../../lib/jsonld';
import { Crumbs, JsonLd, PostLinks } from '../../../../components/Common';

const dec = (s: string) => { try { return decodeURIComponent(s); } catch { return s; } };
export const dynamicParams = false;
export const generateStaticParams = () => SIDOS.map((sido) => ({ sido }));
export function generateMetadata({ params }: { params: { sido: string } }) { const s = dec(params.sido); return SIDOS.includes(s) ? meta(hubMeta(s)) : {}; }
export default function Page({ params }: { params: { sido: string } }) {
  const sido = dec(params.sido); if (!SIDOS.includes(sido)) notFound();
  const m = hubMeta(sido), posts = postsOfSido(sido), sggs = sggsOf(sido), by = Object.entries(m.f['아래지역별_단지수'] as Record<string, number>).filter(([k]) => k);
  const crumbs = [{ name: '홈', path: '/' }, { name: sido, path: m.path }];
  return (
    <section className="sec"><div className="wrap">
      <Crumbs items={crumbs} />
      <h1 className="h1">{sido} 커튼·블라인드<small>단지 {n(m.f['단지수'])}곳 · {n(m.f['주민등록_세대수'])}세대</small></h1>
      <div className="two">
        <div className="prose">{hubSummary(sido).map((t) => <p key={t}>{t}</p>)}</div>
        <table className="tbl"><caption>{sido} 지역별 K-apt 등록 단지 수</caption><thead><tr><th>지역</th><th>단지</th></tr></thead>
          <tbody>{by.map(([k, v]) => <tr key={k}><td>{k}</td><td>{n(v)}곳</td></tr>)}</tbody></table>
      </div>
      <section className="grp"><h2>{sido} 커튼·블라인드 글</h2><PostLinks posts={posts} /></section>
      {sggs.length > 0 && <section className="grp"><h2>{sido} 시·군·구별로 보기</h2>
        <ul className="chips">{sggs.map((r) => <li key={r}><a href={hubUrl(sido, sggSlug(r))}>{r}<span>단지 {n(FACTS[r]['단지수'])}곳</span></a></li>)}</ul></section>}
      <p><a className="tl" href={CONTENTS_URL}>전국 지역별 커튼</a></p>
    </div>
    <JsonLd data={webPage(m)} /><JsonLd data={breadcrumb(crumbs)} /><JsonLd data={itemList(posts.map((p) => ({ name: p.title, path: postUrl(p.id), og: `g${p.id}` })))} />
    </section>
  );
}
