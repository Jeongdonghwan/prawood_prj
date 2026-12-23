// 화면 조각. 글·주소는 lib/ 와 content/ 에 있고 여기는 모양만 — 디자인을 바꿀 때는 이 파일과 app/globals.css 만 고친다.
import { BRAND, CONTACT, CONTENTS_URL, GALLERY_URL, QA_URL, SHOWROOM_URL, UPDATED, postUrl } from '../lib/site';
import type { Post } from '../lib/data';

export const NAV = [{ t: '지역별 커튼', h: CONTENTS_URL }, { t: '커튼·블라인드 글', h: GALLERY_URL }, { t: '질문과 답변', h: QA_URL }, { t: '소개·제품', h: SHOWROOM_URL }];
export const JsonLd = ({ data }: { data: unknown }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
export const Logo = () => (
  <svg className="logo-m" viewBox="0 0 64 64" width="30" height="30" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#2f4a43" /><path d="M12 16h40" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><path d="M16 18h13c0 14-4 22-13 30z M48 18H35c0 14 4 22 13 30z" fill="#fff" /></svg>
);
export function Header() {
  return (
    <header className="hd"><div className="wrap hd-in">
      <a className="logo" href="/"><Logo /><b>{BRAND}</b></a>
      <nav className="nav" aria-label="주 메뉴">{NAV.map((x) => <a key={x.t} href={x.h}>{x.t}</a>)}</nav>
      {CONTACT.phone && <a className="btn btn-s" href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a>}
    </div></header>
  );
}
export function Footer() {
  return (
    <footer className="ft"><div className="wrap ft-in">
      <div><b className="ft-b">{BRAND}</b><p>전국 커튼·블라인드 지역별 정보. 단지 자료는 K-apt 공동주택관리정보시스템, 세대 자료는 행정안전부 주민등록 통계를 씁니다.</p></div>
      <nav aria-label="바닥 메뉴">{NAV.map((x) => <a key={x.t} href={x.h}>{x.t}</a>)}<a href="/rss.xml">RSS</a></nav>
      <p className="ft-c">최종 수정 <time dateTime={UPDATED}>{UPDATED}</time></p>
    </div></footer>
  );
}
export const Crumbs = ({ items }: { items: { name: string; path: string }[] }) => (
  <nav className="crumbs" aria-label="경로"><ol>{items.map((it, i) => <li key={it.path}>{i < items.length - 1 ? <a href={it.path}>{it.name}</a> : <span aria-current="page">{it.name}</span>}</li>)}</ol></nav>
);
export const PostLinks = ({ posts, sub = true }: { posts: Post[]; sub?: boolean }) => (
  <ul className="plist">{posts.map((p) => <li key={p.id}><a href={postUrl(p.id)}><b>{p.kw}</b>{sub && <span>{p.h1sub}</span>}</a></li>)}</ul>
);
export const SecHead = ({ no, title, lead }: { no: string; title: string; lead?: string }) => (
  <div className="sec-h"><span className="no">{no}</span><h2>{title}</h2>{lead && <p>{lead}</p>}</div>
);
