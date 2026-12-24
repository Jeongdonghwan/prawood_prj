// 사이트 한 곳 설정. 도메인·이름·날짜·연락처는 여기만 고친다(canonical·사이트맵·og·RSS 가 모두 여기서 나온다).
export const SITE_URL = process.env.SITE_URL || 'https://www.prawood.co.kr'; // www 로 통일(네이버에 www 로 남아 있음)
export const BRAND = '커튼블라인드';
export const SITE_NAME = '커튼블라인드';
export const PUBLISHED = '2026-12-23'; // 글 게시일
export const UPDATED = '2026-12-23';   // 최종 수정 = 사이트맵 lastmod = 화면 날짜 = JSON-LD dateModified
// 전화·상담 창구: 정해지면 여기에 넣는다. 비어 있으면 화면·구조화 데이터에 아무것도 나오지 않는다(지어내지 않는다).
export const CONTACT = { phone: '', kakao: '' };
export const NAVER_VERIFY = 'b0c7bbb54dc0a2fea4aec0e7a2508e87d3e30d50';
export const GOOGLE_VERIFY = 'o4mi6MRV0L0hNiAvwK1-57YcZwlgelK1pcH6fmL8pqk';

// 예전 주소 꼴(그누보드)을 그대로 쓴다. 빌드 파일은 /bbs/board/<게시판>[/<번호>].html, nginx 가 물음표 값으로 고른다.
export const postUrl = (id: number) => `/bbs/board.php?bo_table=gallery&wr_id=${id}`;
export const GALLERY_URL = '/bbs/board.php?bo_table=gallery';
export const CONTENTS_URL = '/bbs/board.php?bo_table=contents';
export const QA_URL = '/bbs/board.php?bo_table=qa&sca=';
export const SHOWROOM_URL = '/theme/theme07/showroom/showroom.php';
export const hubUrl = (sido: string, sgg?: string) => `/bbs/contents/${encodeURIComponent(sido)}${sgg ? `/${encodeURIComponent(sgg)}` : ''}`;
export const abs = (path: string) => `${SITE_URL}${path}`;
export const ogUrl = (name: string) => `${SITE_URL}/og/${encodeURIComponent(name)}.jpg`;

export const meta = (o: { title: string; description: string; path: string; og: string; type?: 'article' | 'website' }) => {
  const images = [{ url: ogUrl(o.og), width: 1200, height: 630, alt: o.title }];
  return {
    title: o.title, description: o.description, alternates: { canonical: abs(o.path) },
    openGraph: { type: o.type || 'website', siteName: SITE_NAME, locale: 'ko_KR', title: o.title, description: o.description, url: abs(o.path), images,
      ...(o.type === 'article' ? { publishedTime: `${PUBLISHED}T09:00:00+09:00`, modifiedTime: `${UPDATED}T09:00:00+09:00` } : {}) },
    twitter: { card: 'summary_large_image' as const, title: o.title, description: o.description, images },
  };
};
