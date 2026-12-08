// 요구사항 명세서(REQUIREMENTS.md)의 각 항목을 정적 빌드 결과로 검증합니다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
import { execFileSync } from 'node:child_process';

test('R-14 정적 빌드: dist/index.html 통합 페이지 + 기존 과목 주소 리다이렉트', () => {
  execFileSync(process.execPath, ['scripts/build-static.js'], { cwd: root, env: { ...process.env, STATIC_SCHOOL_REGIONS: 'jeju' } });
  const html = fs.readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');
  assert.ok(html.includes('퍼스트티쳐'));
  assert.match(html, /href="assets\/css\/material\.css\?v=[0-9a-f]{8}"/);
  for (const s of ['math', 'english', 'coding']) {
    assert.ok(fs.readFileSync(path.join(root, 'dist', s, 'index.html'), 'utf8').includes(`url=../#subject-${s}`));
  }
  assert.ok(fs.existsSync(path.join(root, 'dist', 'assets', 'js', 'site.js')));

  // 전국 학교 페이지: schools.json 의 모든 학교가 지역 페이지에 한 번씩 포함
  const schools = JSON.parse(fs.readFileSync(path.join(root, 'src', 'schools.json'), 'utf8'));
  let listed = 0;
  const walk = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p); else if (e.name === 'index.html') listed += (fs.readFileSync(p, 'utf8').match(/data-name="/g) || []).length;
  } };
  walk(path.join(root, 'dist', 'schools'));
  assert.equal(listed, schools.length);
  assert.ok(html.includes('href="schools/seoul/"'), '메인 푸터에 지역 링크');
  assert.ok(html.includes('<a href="schools/">학교별 과외</a>'), '메인 메뉴에 학교별 과외');
  assert.ok(fs.readFileSync(path.join(root, 'dist', 'schools', 'seoul', '강남구', 'index.html'), 'utf8').includes('대치중학교'));
  assert.ok(!html.includes('대치중학교'), '메인 페이지에는 학교 목록을 넣지 않음');
  const gangnam = fs.readFileSync(path.join(root, 'dist', 'schools', 'seoul', '강남구', 'index.html'), 'utf8');
  // 학교 상세 페이지: 학교 특징·과목별 공부법·전과목 키워드
  const jeju = schools.find((s) => s[0] === '제주제일고등학교');
  const detail = fs.readFileSync(path.join(root, 'dist', 'schools', 'jeju', jeju[3], jeju[4], 'index.html'), 'utf8');
  for (const t of ['학교 특징', '과목별 공부법', '내신 대비 순서', '제주제일고 국어 과외', '제주제일고 영어 과외', '제주제일고 수학 과외', '제주제일고 사회 과외', '제주제일고 과학 과외', '제주제일고 한국사 과외', '제주제일고 물리 과외', '제주제일고 화학 과외', '제주제일고 생물 과외']) assert.ok(detail.includes(t), t);
  assert.ok(detail.includes('school=' + encodeURIComponent('제주제일고등학교')), '신청 링크에 학교 이름');
  assert.ok(detail.includes('data-subject-name="영어"'), '공부법 카드');
  assert.ok(fs.readFileSync(path.join(root, 'dist', 'schools', 'jeju', jeju[3], 'index.html'), 'utf8').includes(`href="${jeju[4]}/"`), '카드가 상세 페이지로 연결');
  assert.ok(gangnam.includes('강남 단국대부속고 국어') && !gangnam.includes('강남 고 국어'), '부속학교 줄임말');
});

test('R-15 검색엔진: robots·sitemap·canonical·소유확인 메타', async () => {
  // 소유확인 메타 + JSON-LD 의 </script> 탈출 방지
  const { renderSite } = await import('../src/render.js');
  const { DEFAULT_SITE } = await import('../src/defaults.js');
  const out = renderSite({ key: 'x', ...DEFAULT_SITE.data, heroSub: '</script><script>alert(1)</script>' },
    { canonical: 'https://a.test/', verify: { google: 'G-CODE', naver: 'N-CODE', bing: 'B-CODE' } });
  assert.ok(out.includes('<meta name="google-site-verification" content="G-CODE">'));
  assert.ok(out.includes('<meta name="naver-site-verification" content="N-CODE">'));
  assert.ok(out.includes('<meta name="msvalidate.01" content="B-CODE">'));
  assert.ok(!out.includes('</script><script>alert(1)'));
  // 정적 빌드
  execFileSync(process.execPath, ['scripts/build-static.js'], { cwd: root });
  const dist = (f) => fs.readFileSync(path.join(root, 'dist', f), 'utf8');
  assert.match(dist('robots.txt'), /Sitemap: https:\/\/firstteacher\.co\.kr\/sitemap\.xml/);
  assert.match(dist('sitemap.xml'), /<loc>https:\/\/firstteacher\.co\.kr\/<\/loc>/);
  assert.equal(dist('CNAME').trim(), 'firstteacher.co.kr');
  assert.ok(dist('index.html').includes('<link rel="canonical" href="https://firstteacher.co.kr/">'));
  assert.ok(dist('math/index.html').includes('noindex'));
  assert.ok(fs.existsSync(path.join(root, 'dist', 'assets', 'og.png')));
});

test('R-18 겨울방학 특강: 카드는 과정별 페이지로, 모두 8주, 주마다 다른 단원', async () => {
  const { renderSite, renderWinterProgram } = await import('../src/render.js');
  const { DEFAULT_SITE, WINTER_CURRICULUM } = await import('../src/defaults.js');
  const site = { key: 'x', ...DEFAULT_SITE.data };
  const home = renderSite(site, {});
  for (const p of site.winterPrograms) {
    assert.ok(WINTER_CURRICULUM[p.slug], p.slug);
    assert.ok(home.includes(`href="winter/${p.slug}/"`), p.slug);
    const page = renderWinterProgram(site, p, {});
    const c = WINTER_CURRICULUM[p.slug];
    // 트랙: 과목 → 학년(subjects) · 학년(tracks) · 단일(weeks) 세 가지 모양
    const tracks = c.subjects ? c.subjects.flatMap((s) => s.tracks) : c.tracks || [{ weeks: c.weeks }];
    assert.equal((page.match(/class="cw-week"/g) || []).length, tracks.reduce((n, t) => n + t.weeks.length, 0));
    for (const t of tracks) {
      assert.equal(t.weeks.length, 8, `${p.slug} ${t.name || ''}: 8주`);
      assert.equal(new Set(t.weeks.map((w) => w[1])).size, 8, `${p.slug} ${t.name || ''}: 같은 주제 반복`);
    }
    if (c.tracks) assert.equal((page.match(/<input type="radio" name="lv"/g) || []).length, c.tracks.length, `${p.slug}: 학년 고르기 버튼`);
    if (c.subjects) {
      assert.equal((page.match(/<input type="radio" name="lv"/g) || []).length, c.subjects.length, `${p.slug}: 과목 고르기 버튼`);
      assert.equal((page.match(/<input type="radio" name="lv-\d+-g"/g) || []).length, tracks.length, `${p.slug}: 학년 고르기 버튼`);
    }
    assert.ok(page.includes('href="../../#apply"'));
  }
  // 커리큘럼이 없는 과정은 하단 안내로
  assert.ok(renderSite({ ...site, winterPrograms: [{ icon: 'x', title: '새 특강', target: 't', desc: 'd' }] }, {}).includes('href="#apply"><span class="winter-icon"'));
});

test('R-19 목업: 모든 페이지에 목업 안내, 상담 폼·개인정보 수집·외부 전송 없음', () => {
  execFileSync(process.execPath, ['scripts/build-static.js'], { cwd: root, env: { ...process.env, STATIC_SCHOOL_REGIONS: 'jeju' } });
  const files = [];
  const walk = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p); else if (/\.(html|js)$/.test(e.name)) files.push(p);
  } };
  walk(path.join(root, 'dist'));
  for (const f of files) {
    const s = fs.readFileSync(f, 'utf8');
    assert.ok(!/<form|<input(?! type="(search|radio)")|<textarea|leadDialog|\/api\/|workers\.dev|telegram|localStorage|tel:|sms:|010-?[0-9]{4}-?[0-9]{4}/i.test(s), f);
    if (f.endsWith('.html') && !/http-equiv="refresh"/.test(s)) assert.ok(s.includes('해당 사이트는 운영하지 않습니다. 해당 사이트는 목업 및 개인 포트폴리오 입니다. 상담 진행은 하지 않으며 수집되는 개인정보는 없습니다.'), f);
  }
  assert.ok(!fs.existsSync(path.join(root, 'dist', 'assets', 'lead-dialog.html')));
});
