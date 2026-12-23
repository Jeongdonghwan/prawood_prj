// 지역 허브(시·도, 시·군·구)의 title·description·요약 문장. 숫자는 data/facts.json 값 그대로.
import { FACTS, n, yearRange, sggsOf, sggSlug } from './data';
import { hubUrl } from './site';

const fit = (cands: string[], max: number) => cands.find((c) => c.length <= max) || cands[cands.length - 1];
export function hubMeta(sido: string, regionName?: string) {
  const name = regionName || sido, f = FACTS[name];
  const subs = regionName ? Object.keys(f['아래지역별_단지수']).filter(Boolean) : (sggsOf(sido).length ? sggsOf(sido) : Object.keys(f['아래지역별_단지수']));
  const tail = regionName ? '단지별 창 정보' : '지역별 찾기';
  const title = fit([3, 2, 1].map((k) => `${name} 커튼·블라인드·암막커튼 ${subs.slice(0, k).join('·')} ${tail}`).concat(`${name} 커튼·블라인드·암막커튼·롤스크린 ${tail}`), 40);
  const base = `${name} 커튼·블라인드 글 모음. K-apt 등록 단지 ${n(f['단지수'])}곳(사용승인 ${yearRange(f)}), 주민등록 ${n(f['주민등록_세대수'])}세대.`;
  const description = fit([`${base} ${subs.slice(0, 3).join('·')} 암막커튼·롤스크린·콤비블라인드.`, `${base} 암막커튼·롤스크린·콤비블라인드.`, base], 80);
  return { title, description, path: hubUrl(sido, regionName ? sggSlug(regionName) : undefined), og: regionName ? `hub-${sido}-${sggSlug(regionName)}` : `hub-${sido}`, name, f, subs };
}
// 허브 요약 문단 — 사실만. 창과 이어지는 말은 한 문장씩.
export function hubSummary(name: string) {
  const f = FACTS[name], dec = f['사용승인_연대별_단지수'] as Record<string, number>, cor = f['복도유형별_단지수'] as Record<string, number>;
  const decs = Object.entries(dec).map(([k, v]) => `${k} ${n(v)}곳`).join(', ');
  return [
    `${name}에는 K-apt 에 등록된 공동주택 단지가 ${n(f['단지수'])}곳 있고, 사용승인 연도는 ${yearRange(f)}에 걸쳐 있습니다.`,
    `입주 연대로 나누면 ${decs}입니다. 오래된 단지는 쓰던 레일과 커튼박스 상태를, 새 단지는 입주 전 실측 시점을 먼저 봅니다.`,
    `최고층이 20층 이상인 단지는 ${n(f['최고층_20층이상_단지수'])}곳, 15층 이하인 단지는 ${n(f['최고층_15층이하_단지수'])}곳입니다. 높은 층은 볕이 깊게 들어 암막 단계를, 낮은 층은 바깥 시선을 먼저 따집니다.`,
    `복도 유형은 ${Object.entries(cor).slice(0, 3).map(([k, v]) => `${k} ${n(v)}곳`).join(', ')}입니다. 복도 쪽으로 창이 난 방은 블라인드나 비침이 적은 속커튼이 맞습니다.`,
    `주민등록 세대는 ${n(f['주민등록_세대수'])}세대이고 이 가운데 1인 세대가 ${f['1인세대_비율']}, 4~5인 세대가 ${f['4~5인세대_비율']}입니다.`,
  ];
}
