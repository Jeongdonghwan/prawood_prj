// 글(content/gallery/<번호>.json)·지역 사실표(data/facts.json)·번호표(data/posts.json) 읽기. 화면과 내용을 나눈다 — 디자인을 바꿔도 이 파일과 글 파일은 그대로.
import fs from 'fs';
import path from 'path';
import postsMeta from '../data/posts.json';
import factsJson from '../data/facts.json';
import wave from '../data/wave1.json';

export type Post = { id: number; kw: string; word: string; regionName: string; sido: string; sgg?: string; zone: string;
  h1sub: string; title: string; description: string; lead: string; summary: string; info: { k: string; v: string }[];
  sections: { h: string; p: string }[]; faq: { q: string; a: string }[]; sources: string[] };
export type Facts = Record<string, any>;
export const FACTS = factsJson as Record<string, Facts>;
const DIR = path.join(process.cwd(), 'content', 'gallery');
export const sggSlug = (name: string) => name.replace(/^(부산|광주|대전|서울) /, '');

export const POSTS: Post[] = (postsMeta as any[]).flatMap((m, i) => {
  const f = path.join(DIR, `${m.id}.json`);
  if (!fs.existsSync(f)) return [];
  const p = JSON.parse(fs.readFileSync(f, 'utf-8'));
  return [{ ...p, id: m.id, kw: m.kw, word: m.word, regionName: m.region, sido: m.sido, sgg: m.level === '시·도' ? undefined : sggSlug(m.region), zone: (wave as any).wave1[i][0] }];
});
export const getPost = (id: number) => POSTS.find((p) => p.id === id);
export const ZONES = ['부산', '경상도', '전라도', '충청도', '경기도', '인천', '서울'];
export const SIDOS = Array.from(new Set(POSTS.map((p) => p.sido)));
export const sggsOf = (sido: string) => Array.from(new Set(POSTS.filter((p) => p.sido === sido && p.sgg).map((p) => p.regionName)));
export const postsOfSido = (sido: string) => POSTS.filter((p) => p.sido === sido);
export const postsOfRegion = (regionName: string) => POSTS.filter((p) => p.regionName === regionName);
export const regionOfSgg = (sido: string, slug: string) => sggsOf(sido).find((n) => sggSlug(n) === slug);
export const n = (v: number) => v.toLocaleString('ko-KR');
export const yearRange = (f: Facts) => `${f['사용승인_가장이른해']}~${f['사용승인_가장늦은해']}년`;
// "단지명(아래지역, 2021년, 2666세대, 최고 26층, 계단식)" → 칸으로
export const aptRow = (s: string) => { const m = s.match(/^(.*)\(([^,]*), (\d{4})년, (\d+)세대, 최고 (\d+)층, ([^)]*)\)$/); return m ? { name: m[1].trim(), sub: m[2], year: m[3], hh: Number(m[4]), floor: m[5], type: m[6] } : null; };
