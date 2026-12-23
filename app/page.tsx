import { POSTS, SIDOS, ZONES, FACTS, n } from '../lib/data';
import { meta, hubUrl, postUrl, CONTENTS_URL, GALLERY_URL, QA_URL, SHOWROOM_URL } from '../lib/site';
import { itemList, webSite } from '../lib/jsonld';
import { JsonLd, SecHead } from '../components/Common';

const M = { title: '부산·대구·대전·전주·청주·수원 커튼·암막커튼·블라인드·롤스크린', description: '부산·대구·대전·전주·청주·수원·인천·서울 커튼·블라인드. 지역 단지의 입주 연도·층수·복도 유형에 맞춰 암막커튼·롤스크린·콤비블라인드를 고릅니다.', path: '/', og: 'home' };
export const metadata = meta(M);
const KINDS = ['암막커튼', '쉬폰커튼', '롤스크린', '콤비블라인드', '우드블라인드', '버티컬블라인드'];
export default function Home() {
  const qs = POSTS.filter((p) => p.id % 17 === 3).slice(0, 6);
  return (<>
    <section className="hero"><div className="wrap">
      <p className="eyebrow">전국 {SIDOS.length}개 시·도 · 글 {POSTS.length}편</p>
      <h1>커튼·블라인드,<br />사는 곳 단지부터 봅니다</h1>
      <p className="hero-l">같은 커튼도 입주한 지 30년 된 복도식 단지와 새로 지은 35층 단지에서는 고르는 순서가 다릅니다. 지역마다 단지의 연식과 층수, 세대 구성을 살펴 적었습니다.</p>
      <p className="act"><a className="btn btn-w" href={CONTENTS_URL}>지역별 커튼 찾기</a><a className="tl tl-w" href={GALLERY_URL}>글 {POSTS.length}편 모두 보기</a></p>
    </div></section>
    <section className="sec"><div className="wrap">
      <SecHead no="01" title="시·도별로 찾기" lead="시·도를 누르면 그 지역 단지 자료와 글로 이어집니다." />
      <ul className="sido">{SIDOS.map((s) => <li key={s}><a href={hubUrl(s)}><b>{s}</b><span>단지 {n(FACTS[s]['단지수'])}곳</span><span>{n(FACTS[s]['주민등록_세대수'])}세대</span></a></li>)}</ul>
    </div></section>
    <section className="sec alt"><div className="wrap">
      <SecHead no="02" title="지역별 커튼·블라인드 글" lead="권역별로 묶었습니다. 글마다 그 지역 단지에서 먼저 볼 것을 하나씩 잡았습니다." />
      {ZONES.map((z) => { const ps = POSTS.filter((p) => p.zone === z); return ps.length ? <div className="zone" key={z}><h3>{z}</h3><ul className="links">{ps.map((p) => <li key={p.id}><a href={postUrl(p.id)}>{p.kw}</a></li>)}</ul></div> : null; })}
    </div></section>
    <section className="sec"><div className="wrap two">
      <div><SecHead no="03" title="제품 종류" lead="천으로 가리는 커튼과 날개·스크린으로 조절하는 블라인드를 표로 비교했습니다." />
        <ul className="kinds">{KINDS.map((k) => <li key={k}>{k}</li>)}</ul><p><a className="tl" href={SHOWROOM_URL}>종류별 비교표 보기</a></p></div>
      <div><SecHead no="04" title="질문과 답변" />
        <ul className="qmini">{qs.map((p) => <li key={p.id}><a href={postUrl(p.id)}>{p.faq[0].q}</a></li>)}</ul><p><a className="tl" href={QA_URL}>질문 모두 보기</a></p></div>
    </div></section>
    <JsonLd data={webSite()} /><JsonLd data={itemList(POSTS.slice(0, 30).map((p) => ({ name: p.title, path: postUrl(p.id), og: `g${p.id}` })))} />
  </>);
}
