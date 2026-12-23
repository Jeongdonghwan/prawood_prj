"""1차 100쪽이 쓰는 지역(시·도 14 + 시·군·구 58) 사실표 → data/facts.json
출처: K-apt 단지 기본정보(2026-10-26 추출)·행정안전부 주민등록 세대 통계(2026-09-30). 원본은 curtain_prj/data/raw (읽기만).
  python -I -X utf8 scripts/build_facts.py
"""
import csv, json, os, re, collections, openpyxl, warnings
warnings.simplefilter('ignore')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = 'C:/side_Prj/curtain_prj/data/raw/'
SIDO = {'부산': '부산광역시', '대구': '대구광역시', '울산': '울산광역시', '경북': '경상북도', '경남': '경상남도', '전북': '전북특별자치도',
        '대전': '대전광역시', '충북': '충청북도', '충남': '충청남도', '경기': '경기도', '인천': '인천광역시', '서울': '서울특별시'}
GJ = ['동구', '서구', '남구', '북구', '광산구']  # 원자료는 '전남광주통합특별시' 한 덩어리 — 광주는 이 다섯 구
# 시·군·구: 이름 → (시·도 약칭, K-apt 시군구 앞글자). 같은 이름의 구가 여러 시에 있어 손으로 적는다.
SGG = {'부산진구': ('부산', '부산진구'), '해운대구': ('부산', '해운대구'), '사하구': ('부산', '사하구'), '동래구': ('부산', '동래구'), '부산 북구': ('부산', '북구'),
       '부산 남구': ('부산', '남구'), '금정구': ('부산', '금정구'), '연제구': ('부산', '연제구'), '사상구': ('부산', '사상구'), '수영구': ('부산', '수영구'),
       '창원': ('경남', '창원'), '포항': ('경북', '포항'), '김해': ('경남', '김해시'), '구미': ('경북', '구미시'), '진주': ('경남', '진주시'),
       '수성구': ('대구', '수성구'), '달서구': ('대구', '달서구'), '전주': ('전북', '전주'), '광주 북구': ('광주', '북구'), '광산구': ('광주', '광산구'),
       '완산구': ('전북', '전주완산구'), '덕진구': ('전북', '전주덕진구'), '익산': ('전북', '익산시'), '광주 서구': ('광주', '서구'),
       '청주': ('충북', '청주'), '천안': ('충남', '천안'), '대전 서구': ('대전', '서구'), '서북구': ('충남', '천안서북구'), '유성구': ('대전', '유성구'),
       '아산': ('충남', '아산시'), '흥덕구': ('충북', '청주흥덕구'), '수원': ('경기', '수원'), '고양': ('경기', '고양'), '용인': ('경기', '용인'),
       '화성': ('경기', '화성'), '성남': ('경기', '성남'), '부천': ('경기', '부천'), '남양주': ('경기', '남양주시'), '평택': ('경기', '평택시'), '안산': ('경기', '안산'),
       '남동구': ('인천', '남동구'), '부평구': ('인천', '부평구'), '미추홀구': ('인천', '미추홀구'), '서해구': ('인천', '서해구'), '연수구': ('인천', '연수구'),
       '계양구': ('인천', '계양구'), '검단구': ('인천', '검단구'), '영종구': ('인천', '영종구'), '제물포구': ('인천', '제물포구'),
       '관악구': ('서울', '관악구'), '송파구': ('서울', '송파구'), '서울 강서구': ('서울', '강서구'), '강남구': ('서울', '강남구'), '강동구': ('서울', '강동구'),
       '노원구': ('서울', '노원구'), '은평구': ('서울', '은평구'), '성북구': ('서울', '성북구'), '영등포구': ('서울', '영등포구')}
num = lambda v: int(float(v)) if str(v).replace('.', '').isdigit() else 0

def in_sido(r, s):
    if s == '광주': return r['시도'] == '전남광주통합특별시' and r['시군구'] in GJ
    if s == '전남': return r['시도'] == '전남광주통합특별시' and r['시군구'] not in GJ
    return r['시도'] == SIDO[s]

def apt_facts(rs, sub):  # sub = 아래 단위 이름을 주는 함수
    ys = [int(str(r['사용승인일'])[:4]) for r in rs if str(r['사용승인일'])[:4].isdigit() and 1960 < int(str(r['사용승인일'])[:4]) < 2027]
    dec = collections.Counter('1989년 이전' if y < 1990 else f'{y // 10 * 10}년대' for y in ys)
    cor = collections.Counter(r['복도유형'] for r in rs if r['복도유형'])
    fl = [num(r['최고층수(건축물대장상)']) or num(r['최고층수']) for r in rs]; fl = [f for f in fl if 1 < f < 90]
    big = sorted(rs, key=lambda r: -num(r['세대수']))[:8]
    new = sorted([r for r in rs if str(r['사용승인일'])[:4] >= '2021'], key=lambda r: -num(r['세대수']))[:6]
    old = sorted([r for r in rs if '1970' < str(r['사용승인일'])[:4] <= '1995'], key=lambda r: -num(r['세대수']))[:6]
    name = lambda r: f"{r['단지명']}({sub(r)}, {str(r['사용승인일'])[:4]}년, {num(r['세대수'])}세대, 최고 {num(r['최고층수(건축물대장상)']) or num(r['최고층수'])}층, {r['복도유형'] or '유형 미기재'})"
    by = collections.Counter(sub(r) for r in rs)
    return {'단지수': len(rs), '세대수합': sum(num(r['세대수']) for r in rs), '사용승인_연대별_단지수': dict(sorted(dec.items())),
            '사용승인_가장이른해': min(ys) if ys else None, '사용승인_가장늦은해': max(ys) if ys else None,
            '복도유형별_단지수': dict(cor.most_common()), '최고층_20층이상_단지수': sum(f >= 20 for f in fl), '최고층_30층이상_단지수': sum(f >= 30 for f in fl),
            '최고층_15층이하_단지수': sum(f <= 15 for f in fl), '가장높은층': max(fl) if fl else None,
            '난방_단지수': dict(collections.Counter(r['난방방식'] for r in rs if r['난방방식']).most_common(3)),
            '세대수_큰_단지': [name(r) for r in big], '2021년이후_입주_큰단지': [name(r) for r in new], '1995년이전_입주_큰단지': [name(r) for r in old],
            '아래지역별_단지수': dict(by.most_common(12))}

def hh_facts(rs):
    t = sum(int(r['전체세대수']) for r in rs); one = sum(int(r['1인세대']) for r in rs); two = sum(int(r['2인세대']) for r in rs); f4 = sum(int(r['4인세대']) + int(r['5인세대']) for r in rs)
    return {'주민등록_세대수': t, '1인세대_비율': f'{one / t:.0%}', '2인세대_비율': f'{two / t:.0%}', '4~5인세대_비율': f'{f4 / t:.0%}'} if t else {}

def main():
    ws = openpyxl.load_workbook(RAW + 'kapt_basic_20261026.xlsx', read_only=True)['sheet1']; ws.reset_dimensions()
    it = ws.iter_rows(values_only=True); next(it); head = next(it)
    apts = [r for r in (dict(zip(head, x)) for x in it) if r['단지명']]
    hh = [dict(r, 시도=r['시도명'], 시군구=re.sub(r'^(.+?)시(.+구)$', r'\1\2', r['시군구명'].replace(' ', ''))) for r in csv.DictReader(open(RAW + 'mois_households_20260930.csv', encoding='cp949')) if r['읍면동명']]
    hh_sido = sorted({r['시도'] for r in hh})
    def hin(r, s):  # 세대 통계의 시·도 이름은 K-apt 와 다를 수 있어 앞 두 글자로
        if s in ('광주', '전남'):
            g = r['시도'].startswith('광주') or (r['시도'].startswith('전남') and r['시군구'] in GJ and '광주' in r['시도'])
            if r['시도'].startswith('전남광주'): g = r['시군구'] in GJ
            return g if s == '광주' else (r['시도'].startswith('전남') or r['시도'].startswith('전라남')) and not g
        return r['시도'] == SIDO[s]
    out = {}
    for s in [*SIDO, '광주', '전남']:
        rs = [r for r in apts if in_sido(r, s)]
        out[s] = {'단위': '시·도', '이름': s, **apt_facts(rs, lambda r: r['시군구']), **hh_facts([r for r in hh if hin(r, s)])}
    for n, (s, pre) in SGG.items():
        exact = pre.endswith(('구', '시', '군')) and pre not in ('수원', '고양', '용인', '화성', '성남', '부천', '안산', '창원', '포항', '전주', '청주', '천안')
        ok = lambda v: v == pre if exact else v.startswith(pre)
        rs = [r for r in apts if in_sido(r, s) and ok(r['시군구'])]
        hs = [r for r in hh if hin(r, s) and ok(r['시군구'])]
        multi = len({r['시군구'] for r in rs}) > 1  # 구가 있는 시는 아래 단위를 구로, 아니면 동·읍면으로
        sub = (lambda r: r['시군구'][len(pre):] or r['시군구']) if multi else (lambda r: (r['읍면'] if r['읍면'] and r['읍면'] != 'None' else r['동리']) or '')
        out[n] = {'단위': '시·군·구', '이름': n, '시도': s, '아래단위': '구' if multi else '동·읍·면', **apt_facts(rs, sub), **hh_facts(hs),
                  '동별_세대수_큰곳': [f"{k}({v}세대)" for k, v in collections.Counter({r['읍면동명']: int(r['전체세대수']) for r in hs}).most_common(8)]}
    json.dump(out, open(os.path.join(ROOT, 'data', 'facts.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    bad = [k for k, v in out.items() if v['단지수'] < 5 or not v.get('주민등록_세대수')]
    assert not bad and out['경북']['주민등록_세대수'] != out['경남']['주민등록_세대수']
    print(len(out), '곳', '| 비었거나 얇은 곳:', bad, '| 세대 통계 시·도:', hh_sido)
    assert len(out) == 72

if __name__ == '__main__': main()
