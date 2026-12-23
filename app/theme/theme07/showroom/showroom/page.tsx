// 소개·제품 — /theme/theme07/showroom/showroom.php
import { meta, SHOWROOM_URL, CONTENTS_URL, GALLERY_URL, QA_URL, CONTACT, BRAND } from '../../../../../lib/site';
import { POSTS, SIDOS } from '../../../../../lib/data';
import { breadcrumb, webPage } from '../../../../../lib/jsonld';
import { Crumbs, JsonLd } from '../../../../../components/Common';

const M = { title: '커튼블라인드 소개 | 암막커튼·쉬폰커튼·롤스크린·콤비블라인드 제품 종류', description: '커튼블라인드 소개와 제품 종류. 암막커튼·쉬폰커튼·롤스크린·콤비블라인드·우드블라인드·버티컬의 빛 조절과 맞는 자리를 표로 비교합니다.', path: SHOWROOM_URL, og: 'showroom' };
export const metadata = meta(M);
const KINDS: [string, string, string, string][] = [
  ['암막커튼', '두꺼운 천으로 빛을 막습니다. 암막 단계가 높을수록 낮에도 어둡습니다.', '침실, 아이 방, 볕이 깊게 드는 높은 층 거실', '천이 무거워 레일이 잘 밀리는지 먼저 봅니다.'],
  ['쉬폰커튼(속커튼)', '빛은 들이고 바깥 시선만 흐리게 합니다.', '거실, 낮에 밝게 쓰는 방', '밤에 불을 켜면 안이 비치므로 겉커튼과 같이 답니다.'],
  ['린넨·면 커튼', '빛을 부드럽게 거르고 결이 보입니다.', '거실, 서재', '세탁하면 줄어드는 천이 있어 세탁 표시를 확인합니다.'],
  ['롤스크린', '한 장의 천을 위아래로 감아 올립니다.', '작은 창, 주방, 베란다 창', '창틀 안에 달지 밖에 달지에 따라 재는 자리가 달라집니다.'],
  ['콤비블라인드', '비치는 띠와 막힌 띠를 겹쳐 빛의 양을 조절합니다.', '거실, 사무 공간, 복도 쪽 방', '띠가 어긋나게 맞추면 낮에도 시선을 가립니다.'],
  ['우드블라인드', '나무 날개의 각도로 빛과 시선을 조절합니다.', '서재, 거실 한쪽 창', '무게가 있어 넓은 창은 여러 폭으로 나눕니다.'],
  ['버티컬블라인드', '세로 날개를 좌우로 밀어 엽니다.', '베란다 통창, 사무실 큰 창', '바닥에서 날개 끝을 조금 띄워 잽니다.'],
  ['알루미늄블라인드', '얇은 금속 날개라 물기에 강합니다.', '욕실, 주방, 다용도실', '날개 폭에 따라 창틀 안쪽 깊이를 확인합니다.'],
];
export default function Page() {
  const crumbs = [{ name: '홈', path: '/' }, { name: '소개·제품', path: SHOWROOM_URL }];
  return (
    <section className="sec"><div className="wrap narrow">
      <Crumbs items={crumbs} />
      <h1 className="h1">{BRAND} 소개<small>제품 종류와 이 사이트가 다루는 것</small></h1>
      <p className="lead">{BRAND}는 전국 시·도와 시·군·구의 아파트 단지 자료를 바탕으로 커튼과 블라인드를 고르는 순서를 적는 정보 사이트입니다. 지금은 시·도 {SIDOS.length}곳의 글 {POSTS.length}편을 싣고 있습니다.</p>
      <section className="blk"><h2><i>01</i>무엇을 보고 쓰나요</h2>
        <p>글마다 그 지역 단지의 사용승인 연도, 최고층, 복도 유형, 세대 구성을 먼저 봅니다. 단지 자료는 K-apt 공동주택관리정보시스템의 단지 기본정보(2026-10-26 추출)이고, 세대 자료는 행정안전부 주민등록 세대 통계(2026-09-30)입니다. 가격과 시공 일정처럼 업체마다 다른 내용은 싣지 않습니다.</p></section>
      <section className="blk"><h2><i>02</i>커튼·블라인드 종류 비교</h2>
        <div className="tbl-w"><table className="tbl"><caption>종류별 빛 조절과 맞는 자리</caption><thead><tr><th>종류</th><th>빛 조절</th><th>맞는 자리</th><th>달기 전에 볼 것</th></tr></thead>
          <tbody>{KINDS.map((k) => <tr key={k[0]}><th scope="row">{k[0]}</th><td>{k[1]}</td><td>{k[2]}</td><td>{k[3]}</td></tr>)}</tbody></table></div></section>
      <section className="blk"><h2><i>03</i>어디서부터 읽나요</h2>
        <p>사는 곳이 정해져 있으면 지역별 커튼에서 시·도를 고르는 것이 빠릅니다. 궁금한 것이 하나라면 질문과 답변에서 찾아 그 질문이 나온 글로 넘어가면 됩니다.</p>
        <p className="act"><a className="btn" href={CONTENTS_URL}>지역별 커튼</a><a className="tl" href={GALLERY_URL}>글 목록</a><a className="tl" href={QA_URL}>질문과 답변</a></p></section>
      {CONTACT.phone && <section className="blk"><h2><i>04</i>문의</h2><p>전화 <a href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a></p></section>}
    </div>
    <JsonLd data={webPage(M)} /><JsonLd data={breadcrumb(crumbs)} />
    </section>
  );
}
