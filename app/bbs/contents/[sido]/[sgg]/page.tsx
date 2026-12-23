// 시·군·구 허브 — /bbs/contents/<시도>/<시군구>
import { notFound } from 'next/navigation';
import { SIDOS, sggsOf, sggSlug, regionOfSgg, postsOfRegion, postsOfSido, aptRow, n } from '../../../../../lib/data';
import { meta, hubUrl, postUrl } from '../../../../../lib/site';
import { hubMeta, hubSummary } from '../../../../../lib/hub';
import { breadcrumb, itemList, webPage } from '../../../../../lib/jsonld';
import { Crumbs, JsonLd, PostLinks } from '../../../../../components/Common';

const dec = (s: string) => { try { return decodeURIComponent(s); } catch { return s; } };
export const dynamicParams = false;
export const generateStaticParams = () => SIDOS.flatMap((sido) => sggsOf(sido).map((r) => ({ sido, sgg: sggSlug(r) })));
export function generateMetadata({ params }: { params: { sido: string; sgg: string } }) { const s = dec(params.sido), r = regionOfSgg(s, dec(params.sgg)); return r ? meta(hubMeta(s, r)) : {}; }
export default function Page({ params }: { params: { sido: string; sgg: string } }) {
  const sido = dec(params.sido), region = regionOfSgg(sido, dec(params.sgg)); if (!region) notFound();
  const m = hubMeta(sido, region), posts = postsOfRegion(region), others = sggsOf(sido).filter((r) => r !== region);
  const sidoPosts = postsOfSido(sido).filter((p) => !p.sgg);
  const apts = (m.f['세대수_큰_단지'] as string[]).map(aptRow).filter(Boolean) as NonNullable<ReturnType<typeof aptRow>>[];
  const crumbs = [{ name: '홈', path: '/' }, { name: sido, path: hubUrl(sido) }, { name: region, path: m.path }];
  return (
    <section className="sec"><div className="wrap">
      <Crumbs items={crumbs} />
      <h1 className="h1">{region} 커튼·블라인드<small>단지 {n(m.f['단지수'])}곳 · {n(m.f['주민등록_세대수'])}세대</small></h1>
      <div className="prose">{hubSummary(region).map((t) => <p key={t}>{t}</p>)}</div>
      <section className="grp"><h2>{region} 커튼·블라인드 글</h2><PostLinks posts={posts} /></section>
      <section className="grp"><h2>{region}에서 세대수가 큰 단지</h2>
        <div className="tbl-w"><table className="tbl"><caption>K-apt 단지 기본정보(2026-10-26 추출)</caption><thead><tr><th>단지</th><th>{m.f['아래단위'] === '구' ? '구' : '동·읍·면'}</th><th>사용승인</th><th>세대</th><th>최고층</th><th>복도 유형</th></tr></thead>
          <tbody>{apts.map((a) => <tr key={a.name + a.year}><td>{a.name}</td><td>{a.sub}</td><td>{a.year}년</td><td>{n(a.hh)}</td><td>{a.floor}층</td><td>{a.type}</td></tr>)}</tbody></table></div></section>
      {sidoPosts.length > 0 && <section className="grp"><h2>{sido} 전체 글</h2><PostLinks posts={sidoPosts} /></section>}
      {others.length > 0 && <section className="grp"><h2>{sido} 다른 시·군·구</h2><ul className="chips">{others.map((r) => <li key={r}><a href={hubUrl(sido, sggSlug(r))}>{r}</a></li>)}</ul></section>}
    </div>
    <JsonLd data={webPage(m)} /><JsonLd data={breadcrumb(crumbs)} /><JsonLd data={itemList([...posts, ...sidoPosts].map((p) => ({ name: p.title, path: postUrl(p.id), og: `g${p.id}` })))} />
    </section>
  );
}
