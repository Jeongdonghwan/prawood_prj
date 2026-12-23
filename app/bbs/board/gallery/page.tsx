// 글 목록 — /bbs/board.php?bo_table=gallery
import { POSTS, ZONES } from '../../../../lib/data';
import { meta, GALLERY_URL, postUrl } from '../../../../lib/site';
import { breadcrumb, itemList, webPage } from '../../../../lib/jsonld';
import { Crumbs, JsonLd, PostLinks } from '../../../../components/Common';

const M = { title: '전국 커튼·블라인드·암막커튼·롤스크린·콤비블라인드 지역별 글', description: `전국 커튼·블라인드 지역별 글 ${POSTS.length}편. 부산·대구·광주·대전·수원·인천·서울의 단지 연식과 층수에 맞춰 암막커튼·롤스크린·콤비블라인드 고르는 법.`, path: GALLERY_URL, og: 'gallery' };
export const metadata = meta(M);
export default function Page() {
  const crumbs = [{ name: '홈', path: '/' }, { name: '커튼·블라인드 글', path: GALLERY_URL }];
  return (
    <section className="sec"><div className="wrap">
      <Crumbs items={crumbs} />
      <h1 className="h1">커튼·블라인드 글<small>지역별 {POSTS.length}편</small></h1>
      <p className="lead">시·도와 시·군·구마다 아파트 단지의 입주 연도, 층수, 복도 유형을 살펴 커튼과 블라인드를 고르는 순서를 적었습니다. 권역별로 묶어 두었으니 사는 곳부터 찾아보세요.</p>
      {ZONES.map((z) => { const ps = POSTS.filter((p) => p.zone === z); return ps.length ? <section className="grp" key={z}><h2>{z}</h2><PostLinks posts={ps} /></section> : null; })}
    </div>
    <JsonLd data={webPage(M)} /><JsonLd data={breadcrumb(crumbs)} /><JsonLd data={itemList(POSTS.map((p) => ({ name: p.title, path: postUrl(p.id), og: `g${p.id}` })))} />
    </section>
  );
}
