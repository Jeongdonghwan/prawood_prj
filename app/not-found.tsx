import { CONTENTS_URL, GALLERY_URL } from '../lib/site';
export const metadata = { title: '페이지를 찾을 수 없습니다', robots: { index: false } };
export default function NotFound() {
  return (<section className="sec"><div className="wrap narrow"><h1 className="h1">페이지를 찾을 수 없습니다</h1><p className="lead">주소가 바뀌었거나 없는 글 번호입니다.</p>
    <p className="act"><a className="btn" href={CONTENTS_URL}>지역별 커튼</a><a className="tl" href={GALLERY_URL}>커튼·블라인드 글 목록</a></p></div></section>);
}
