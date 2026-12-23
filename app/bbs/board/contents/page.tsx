// 지역별 커튼(전국 허브) — /bbs/board.php?bo_table=contents
import { SIDOS, FACTS, ZONES, POSTS, postsOfSido, sggsOf, sggSlug, n, yearRange } from '../../../../lib/data';
import { meta, CONTENTS_URL, hubUrl, postUrl } from '../../../../lib/site';
import { breadcrumb, itemList, webPage } from '../../../../lib/jsonld';
import { Crumbs, JsonLd } from '../../../../components/Common';

const M = { title: '지역별 커튼·블라인드 부산·대구·광주·대전·경기·인천·서울 시·군·구 찾기', description: `지역별 커튼·블라인드 찾기. 시·도 ${SIDOS.length}곳과 시·군·구별 K-apt 단지 수·사용승인 연도를 표로 싣고 암막커튼·롤스크린 글로 이어집니다.`, path: CONTENTS_URL, og: 'contents' };
export const metadata = meta(M);
export default function Page() {
  const crumbs = [{ name: '홈', path: '/' }, { name: '지역별 커튼', path: CONTENTS_URL }];
  return (
    <section className="sec"><div className="wrap">
      <Crumbs items={crumbs} />
      <h1 className="h1">지역별 커튼·블라인드<small>시·도 {SIDOS.length}곳</small></h1>
      <p className="lead">사는 시·도를 고르면 그 지역 단지의 입주 연도와 층수, 복도 유형을 정리한 쪽과 커튼·블라인드 글로 이어집니다. 표의 숫자는 K-apt 단지 기본정보(2026-10-26 추출) 값입니다.</p>
      <div className="tbl-w"><table className="tbl"><caption>시·도별 등록 단지와 사용승인 연도</caption><thead><tr><th>시·도</th><th>단지</th><th>사용승인</th><th>20층 이상 단지</th><th>글</th></tr></thead>
        <tbody>{SIDOS.map((s) => <tr key={s}><td><a href={hubUrl(s)}>{s}</a></td><td>{n(FACTS[s]['단지수'])}곳</td><td>{yearRange(FACTS[s])}</td><td>{n(FACTS[s]['최고층_20층이상_단지수'])}곳</td><td>{postsOfSido(s).length}편</td></tr>)}</tbody></table></div>
      {ZONES.map((z) => { const ss = SIDOS.filter((s) => POSTS.some((p) => p.sido === s && p.zone === z)); return (
        <section className="grp" key={z}><h2>{z}</h2>
          {ss.map((s) => <div className="rg" key={s}><h3><a href={hubUrl(s)}>{s} 커튼·블라인드</a></h3>
            <ul className="chips">{sggsOf(s).map((r) => <li key={r}><a href={hubUrl(s, sggSlug(r))}>{r}</a></li>)}{postsOfSido(s).filter((p) => !p.sgg).map((p) => <li key={p.id}><a href={postUrl(p.id)}>{p.kw}</a></li>)}</ul></div>)}
        </section>); })}
    </div>
    <JsonLd data={webPage(M)} /><JsonLd data={breadcrumb(crumbs)} /><JsonLd data={itemList(SIDOS.map((s) => ({ name: `${s} 커튼·블라인드`, path: hubUrl(s), og: `hub-${s}` })))} />
    </section>
  );
}
