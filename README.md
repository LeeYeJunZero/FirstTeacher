# 퍼스트티쳐 (FirstTeacher) — 수학·영어·코딩 1:1 과외 소개 사이트 (목업)

> 포트폴리오용 목업 사이트입니다. 실제 운영하지 않으며, 상담 신청·개인정보 수집 기능은 없습니다.
> 모든 페이지 맨 위에 "목업·포트폴리오" 안내 띠가 표시됩니다.

- 주소: https://firstteacher.co.kr (GitHub Pages 정적 사이트)

![첫 화면](docs/images/hero.png)

> 스크린샷은 `npm run build`로 만든 `dist/`를 로컬에서 띄우고 헤드리스 Chrome(1280×800)으로 찍었습니다.

## 사이트 기능

### 메인 페이지

| 섹션 | 내용 |
|---|---|
| 겨울방학 특강 | 특강 6개를 카드로 보여 주고, 카드를 누르면 과정별 상세 페이지로 갑니다 |
| 이런 고민 있으신가요 | 학부모·학생의 흔한 고민과 그 해결 방법 |
| 겨울방학 공부법 | 방학 첫 주 → 1–3주 → 3–6주 → 개학 전 2주, 기간별 계획 |
| 무료 학습 30분 | 첫 수업을 어떻게 진행하는지 단계별 안내 |
| 시험 대비 | 중등 내신 · 고등 내신 · 모의고사/수능 |
| 과목 | 수학 · 영어 · 코딩 소개 |
| 특징 | 수업 방식의 장점 |
| 과정 | 학년·목표별 수업 과정 |
| 선생님 | 선생님 소개 카드 |
| 자주 묻는 질문 | 펼쳐 보는 질문·답변 |
| 신청 안내 | 연락처·수업 지역·상담 시간 안내만 있습니다. 온라인 신청 폼은 없습니다 |

| 고민 섹션 | 무료 학습 30분 |
|---|---|
| ![고민 섹션](docs/images/worries.png) | ![무료 학습 30분](docs/images/trial.png) |

### 겨울방학 특강 상세 (`/winter/<과정>/`)

과정 6개(예비 초·중·고 선행, 국어, 개념 총정리, 예비 고3 수능 윈터스쿨, 영어, 코딩)마다 상세 페이지가 있습니다. 각 페이지에는 다음 내용이 들어갑니다.

- 수업 대상과 목표
- 8주 주차별 커리큘럼 (한 주에 단원 하나)
- 학년·과정이 나뉘는 특강은 탭으로 골라 봅니다. 예: 예비 초6 / 중1 / 고1

![겨울 특강 학년 탭: 중등을 고른 화면](docs/images/winter-tabs.png)

### 전국 학교별 맞춤 수업 페이지 (`/schools/`)

나이스(NEIS) 공개 자료를 바탕으로 전국 초·중·고 약 12,700곳의 페이지를 만듭니다.

- **전국 → 시·도 → 시·군·구 → 학교** 순서로 들어갑니다.
- **학교 찾기**:
  - 학교 이름을 입력하면 바로 걸러집니다.
  - 초·중·고 칩으로 학교급을 고를 수 있습니다.
  - 전국·시·도 페이지에서는 처음 검색할 때 학교 목록(`search.json`)을 내려받습니다.
- **학교 상세 페이지**:
  - 학교 기본 정보: 학교급, 설립 구분, 남녀공학, 주소, 교육지원청
  - 학교급·유형에 맞춘 일반 공부법
  - 공개된 편성표가 있는 학교는 학년·학기별 과목표를 보여 줍니다.
  - 확인할 수 없는 학교별 정보(시험 난이도·출제 경향 등)는 쓰지 않습니다.

| 학교 찾기 — "가곡" 검색 | 학교 상세 — 학기별 과목 |
|---|---|
| ![학교 찾기](docs/images/school-search.png) | ![학교 상세](docs/images/school-detail.png) |

### 화면 효과

- 모바일 메뉴
- 스크롤 진행 표시줄, 지금 보고 있는 섹션을 메뉴에 표시
- 첫 화면:
  - 제목 글자가 차례로 올라옵니다.
  - 문구가 타자기처럼 지워지고 다시 써집니다.
  - 겨울에는 눈이 내리는 배경이 나옵니다.
- 스크롤하면 카드가 차례로 나타나고, 마우스를 따라 움직이는 효과와 카드 빛 번짐 효과가 있습니다.
- 기기에서 **동작 줄이기**를 켠 방문자에게는 움직이는 효과를 끕니다.

| 모바일 (390px) |
|---|
| <img src="docs/images/mobile.png" width="260" alt="모바일 첫 화면"> |

### 기타

- **점검 모드**: 콘텐츠의 `status`를 `maintenance`로 바꾸면 메인 화면이 점검 안내로 바뀝니다.
- **검색 노출**: `robots.txt`, `sitemap.xml`(학교 페이지 포함), 구글·네이버 사이트 인증을 자동으로 만듭니다.
- **예전 주소 이동**: `/math/` `/english/` `/coding/` 같은 예전 주소로 들어오면 메인 페이지의 해당 과목으로 옮겨 줍니다.
- **404 페이지**가 있습니다.

## 구현 상세

프레임워크 없이 만들었습니다.

- 페이지: Node 스크립트가 템플릿 문자열로 HTML을 미리 다 만들어 둡니다(정적 생성).
- 화면 동작: [public/assets/js/site.js](public/assets/js/site.js) 하나(약 340줄, 바닐라 JS)가 맡습니다.
- 디자인: [public/assets/css/material.css](public/assets/css/material.css)의 Material 3 스타일입니다.

아래 코드는 모두 저장소에 있는 실제 코드에서 뽑았습니다(일부 줄임).

### 1. 정적 사이트 만들기 — 템플릿 문자열 렌더러

[src/render.js](src/render.js)의 `renderSite()`는 [src/defaults.js](src/defaults.js)의 내용 데이터를 받아 HTML 문자열을 돌려줍니다.

- 데이터에 항목이 없으면 그 섹션은 통째로 빠집니다.
- 넣는 값은 모두 `esc()`로 이스케이프합니다.

```js
// src/render.js — '무료 학습 30분' 섹션
${steps.length ? `<section id="trial" class="section trial">
  ...
  <div class="trial-ring" aria-hidden="true">
    <svg viewBox="0 0 120 120"><circle class="ring-track" .../><circle class="ring-fill" .../></svg>
    <b data-count="30">30</b><span>분 무료</span>
  </div>
  <ol class="steps">
    ${steps.map((x, i) => `<li class="card step"><span class="step-no">${i + 1}</span><h3>${esc(x.title)}</h3>...`).join('')}
  </ol>
</section>` : ''}
```

[scripts/build-static.js](scripts/build-static.js)는 이 렌더러들을 불러 `dist/`에 파일을 씁니다.

- 메인 페이지
- 특강 상세 페이지 6개
- 학교 페이지 1만여 개
- `robots.txt`, `sitemap.xml`, `CNAME`, 404 페이지

CSS·JS 주소에는 파일 해시를 붙입니다. 배포 뒤 브라우저에 남은 예전 파일이 새 페이지에 쓰이지 않게 하기 위해서입니다.

```js
// scripts/build-static.js
const assetV = crypto.createHash('sha1')
  .update(['css/base.css', 'css/material.css', 'js/site.js'].map((f) => fs.readFileSync(path.join(root, 'public/assets', f))).join(''))
  .digest('hex').slice(0, 8);   // → site.js?v=1a2b3c4d
```

### 2. 전국 학교 페이지 — 1만 2천 곳을 미리 만들기

[src/schools.json](src/schools.json)은 NEIS 공개 자료입니다(학교명, 학교급, 시·도, 시·군·구, 학교코드, 주소 등).

빌드 스크립트가 이 자료로 **시·도 → 시·군·구 → 학교** 폴더를 만듭니다. 동시에 검색용 작은 목록 `search.json`을 함께 만듭니다. 지역 이름은 한 번만 저장하고 번호로 가리키게 해서 파일 크기를 줄였습니다.

```js
// scripts/build-static.js
// c = [시·도 slug, 표시 지역, 폴더], s = [학교명, 학교급 번호, c 번호, 학교코드]
const searchIndex = { c: [], s: [] };
for (const r of schoolRegions) for (const c of r.cities) {
  const ci = searchIndex.c.push([r.slug, c.label, c.path]) - 1;
  for (const s of c.schools) {
    searchIndex.s.push([s[0], kindIndex[schoolKindKey(s[1])], ci, s[4]]);
    fs.writeFileSync(path.join(dir, c.path, s[4], 'index.html'), renderSchoolDetail(site, r, c, s, opts));
  }
}
```

학교 상세 페이지는 다음 두 가지만 씁니다.

- 공개 자료에 있는 값
- 학교급·유형별 일반 공부법([src/school-guide.js](src/school-guide.js))

과목 편성표가 등록된 학교([src/school-curriculum.js](src/school-curriculum.js))는 학기별 과목을 `<details>`로 접고 펼칠 수 있게 보여 줍니다. 첫 학기는 처음부터 펼쳐져 있습니다.

```js
// src/render.js — renderSchoolCurriculum()
curriculum.semesters.map(([grade, semester, year, subjects], i) => `<details class="card note-card"${i === 0 ? ' open' : ''}>
  <summary><strong>${grade}학년 ${semester}학기</strong> · ${year}학년도</summary>
  <ul class="major-list">${subjects.split('|').map((subject) => `<li>${esc(subject)}</li>`).join('')}</ul>
</details>`)
```

### 3. 학교 찾기 — 두 가지 검색 방식

[site.js:33-130](public/assets/js/site.js#L33-L130)

- **시·군·구 페이지**: 학교 카드가 이미 화면에 있으므로, 카드를 숨기거나 보이게만 합니다(`filterLocal`).
- **전국·시·도 페이지**: 입력칸을 처음 누를 때 `search.json`을 한 번만 내려받아 검색합니다(`filterRemote`). 결과는 최대 60개까지 보여 줍니다.

입력 중에는 110ms 동안 입력이 멈출 때까지 기다렸다가 검색합니다(디바운스). 불러오는 사이에 검색어가 바뀌면 그 결과는 버립니다.

```js
// site.js
const loadIndex = () => (indexLoading ||= fetch(finder.dataset.json).then((r) => r.json()).then((j) => { index = j; }).catch(() => { indexLoading = null; }));
input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(apply, 110); });
if (!sections.length) input.addEventListener('focus', loadIndex, { once: true });
// filterRemote 안
if (norm(input.value) !== q) return; // 불러오는 사이 검색어가 바뀜
```

검색어와 맞는 부분은 `<mark>`로 칠합니다. `innerHTML`을 쓰지 않고 텍스트 노드로 나눠 넣어서, 학교 이름에 특수문자가 있어도 안전합니다.

```js
const paintName = (el, name, q) => {
  const i = q ? name.toLowerCase().indexOf(q) : -1;
  el.textContent = '';
  if (i < 0) { el.textContent = name; return; }
  const m = document.createElement('mark');
  m.textContent = name.slice(i, i + q.length);
  el.append(name.slice(0, i), m, name.slice(i + q.length));
};
```

**검색 결과 연출**

| 효과 | 구현 |
|---|---|
| 초·중·고 칩 아래 알약이 미끄러짐 | 고른 칩의 `offsetLeft`·`offsetWidth`로 `.kind-pill`의 `translateX`·`width`를 바꿉니다(`movePill`) |
| 거른 카드가 차례로 튀어나옴 | 카드마다 `--d`(24ms 간격)를 주고 CSS `pop-in` 애니메이션의 지연으로 씁니다 |
| 개수 배지가 튐 | 숫자가 바뀌면 `.bump` 클래스를 뗐다 붙입니다. 중간의 `void badge.offsetWidth`가 애니메이션을 다시 시작시킵니다 |

```css
/* material.css */
@keyframes pop-in { from { opacity: 0; transform: translateY(18px) scale(.94); } }
@keyframes bump { 40% { transform: scale(1.3); } }
.school-card.pop-in { animation: pop-in .45s cubic-bezier(.16, 1, .3, 1) var(--d, 0ms) backwards; }
.count-badge.bump { animation: bump .35s ease-out; }
```

### 4. 겨울 특강 학년 탭 — 자바스크립트 없이

특강 상세 페이지의 "학년을 고르세요" 탭은 **라디오 버튼 + CSS 형제 선택자**만으로 만들었습니다.

- 숨긴 `<input type="radio">`가 고른 탭을 기억합니다.
- n번째 라디오가 체크되면 n번째 패널이 보입니다.
- 과목 → 학년처럼 두 단계로 고르는 탭은 `picker()`를 겹쳐 씁니다.

```js
// src/render.js — renderWinterProgram()
const picker = (id, label, hint, items, panel) => `<div class="lv">
  <p class="lv-label">${esc(label)}</p>
  ${items.map((t, i) => `<input type="radio" name="${id}" id="${id}-${i}"${i ? '' : ' checked'}><label for="${id}-${i}">${esc(t.tab)}</label>`).join('')}
  ${items.map((t, i) => `<div class="lv-panel">${panel(t, i)}</div>`).join('')}
</div>`;
```

```css
/* material.css */
.lv > input { position: absolute; opacity: 0; width: 1px; height: 1px; }   /* 키보드 선택은 유지 */
.lv > input:checked + label { background: var(--primary); color: #fff; }
.lv-panel { display: none; }
.lv > input:nth-of-type(1):checked ~ .lv-panel:nth-of-type(1),
.lv > input:nth-of-type(2):checked ~ .lv-panel:nth-of-type(2) /* … 6번째까지 */ { display: block; }
```

### 5. 화면 효과 (UI 효과)

모든 효과에 공통으로 적용한 원칙이 있습니다.

- **스크롤 이벤트**: `requestAnimationFrame`으로 한 프레임에 한 번만 그립니다.
- **화면에 보이는지 확인**: `IntersectionObserver`를 씁니다.
- **동작 줄이기**: `prefers-reduced-motion: reduce`인 방문자에게는 JS 효과를 아예 켜지 않습니다(`motionOK`). CSS 애니메이션도 끕니다.

```js
// site.js
const motionOK = matchMedia('(prefers-reduced-motion: no-preference)').matches;
```
```css
/* base.css */
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; animation: none !important; } }
```

| # | 효과 | 어디서 보이나 | 구현 위치 |
|---|---|---|---|
| 1 | 앱바 그림자 | 스크롤을 8px 넘게 내리면 상단 메뉴에 그림자 | [site.js:17](public/assets/js/site.js#L17) |
| 2 | 머티리얼 리플 | 버튼을 누른 자리에서 물결이 퍼짐 | [site.js:21-31](public/assets/js/site.js#L21-L31) |
| 3 | 스크롤 진행 표시줄 | 화면 맨 위 3px 막대 | [site.js:134-142](public/assets/js/site.js#L134-L142) |
| 4 | 메뉴에 지금 섹션 표시 | 상단 메뉴 | [site.js:145-151](public/assets/js/site.js#L145-L151) |
| 5 | 제목 글자 올라오기 + 그라데이션 흐름 | 첫 화면 제목 | [site.js:156-182](public/assets/js/site.js#L156-L182) |
| 6 | 내리는 눈 | 첫 화면 배경 캔버스 | [site.js:185-222](public/assets/js/site.js#L185-L222) |
| 7 | 스크롤 등장 + 숫자 세기 | 모든 섹션의 제목·카드 | [site.js:225-252](public/assets/js/site.js#L225-L252) |
| 8 | 섹션 뒤 큰 글자 시차 이동 | 고민(`?`)·시험(`A+`)·특징(`1:1`) | [site.js:255-262](public/assets/js/site.js#L255-L262) |
| 9 | 스크롤 연동 | 첫 화면 카드 펼침, 단계 진행선 | [site.js:265-293](public/assets/js/site.js#L265-L293) |
| 10 | 타자기 문구 | 첫 화면 "1:1로 함께 잡습니다 · ○○○" | [site.js:296-307](public/assets/js/site.js#L296-L307) |
| 11 | 카드 3D 기울기 | 마우스를 올린 카드 | [site.js:319-326](public/assets/js/site.js#L319-L326) |
| 12 | 카드 위 빛 번짐 | 마우스 위치를 따라가는 빛 | [site.js:329-333](public/assets/js/site.js#L329-L333) |
| 13 | 자석 버튼 | 신청 버튼이 마우스 쪽으로 끌려옴 | [site.js:336-342](public/assets/js/site.js#L336-L342) |
| 14 | CSS만 쓴 효과 | 흐르는 띠, 원형 게이지, 버튼 반짝임, 떠다니는 카드, 배경 빛 | [material.css](public/assets/css/material.css) |

#### ① 머티리얼 리플

누른 버튼 안에 원(`span.ripple`)을 하나 넣습니다.

- 원의 크기는 버튼의 긴 변에 맞추고, 누른 좌표를 원의 중심으로 둡니다.
- CSS로 4배까지 키우면서 투명하게 만든 뒤, 600ms 뒤에 지웁니다.

```js
document.addEventListener('pointerdown', (e) => {
  const btn = e.target.closest('.btn, .fab, .tab');
  if (!btn) return;
  const r = btn.getBoundingClientRect(), size = Math.max(r.width, r.height);
  const s = document.createElement('span');
  s.className = 'ripple';
  s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
  btn.appendChild(s);
  setTimeout(() => s.remove(), 600);
});
```
```css
.ripple { position: absolute; border-radius: 50%; background: currentColor; opacity: .25; transform: scale(0); animation: ripple .55s ease-out forwards; }
@keyframes ripple { to { transform: scale(4); opacity: 0; } }
```

#### ② 스크롤 진행 표시줄

`width`를 바꾸지 않고 `transform: scaleX()`만 바꿉니다. 레이아웃 계산이 다시 일어나지 않게 하기 위해서입니다. 스크롤 이벤트는 `barTick` 깃발로 프레임당 한 번만 처리합니다.

```js
const paintBar = () => {
  barTick = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
};
window.addEventListener('scroll', () => { if (!barTick) { barTick = true; requestAnimationFrame(paintBar); } }, { passive: true });
```

#### ③ 메뉴에 지금 섹션 표시 (스크롤 스파이)

`rootMargin: '-45% 0px -50% 0px'`으로 화면 세로 가운데에 얇은 띠를 만듭니다. 그 띠에 걸린 섹션의 메뉴 링크에 `.active`를 붙입니다.

```js
const spy = new IntersectionObserver((entries) => {
  for (const e of entries) links.get(e.target.id)?.classList.toggle('active', e.isIntersecting);
}, { rootMargin: '-45% 0px -50% 0px' });
```

#### ④ 첫 화면 제목 — 글자가 하나씩 올라오기

![페이지를 연 지 0.45초: 글자가 아직 올라오는 중이고, 마지막 줄은 아래에서 올라오며, 과목 카드도 떠오르는 중](docs/images/hero-anim.png)

위는 페이지를 연 지 0.45초 뒤의 모습입니다. 맨 위 [첫 화면](docs/images/hero.png)이 애니메이션이 끝난 모습입니다.

JS가 제목을 글자마다 `<span class="ch">`로 쪼개고, 각 글자에 순번 `--n`을 붙입니다.

- CSS는 `--n × 38ms`만큼 늦게 시작해서, 글자가 차례로 올라오는 것처럼 보입니다.
- 마지막 줄은 글자 대신 그라데이션 글씨(`background-clip: text`)로 만들고, 배경 위치를 7초마다 옮겨 색이 흐르게 합니다.
- 화면 읽기 프로그램에는 원래 문장을 `aria-label`로 주고, 쪼갠 글자는 `aria-hidden`으로 숨깁니다.

```js
h1.setAttribute('aria-label', lines.join(' '));
for (const ch of w) {
  const c = document.createElement('span');
  c.className = 'ch'; c.textContent = ch; c.style.setProperty('--n', n++);
  word.appendChild(c);
}
```
```css
@keyframes ch-up { from { opacity: 0; transform: translateY(70%) rotate(8deg); } }
.hero h1 .ch { display: inline-block; animation: ch-up .6s cubic-bezier(.16, 1, .3, 1) calc(var(--n) * 38ms + .1s) backwards; }
.hero h1 .grad { color: transparent; background: linear-gradient(90deg, var(--primary), #00897b, #1565c0, var(--primary));
  background-size: 300% 100%; background-clip: text; animation: mask-up .9s .55s backwards, grad 7s linear infinite; }
```

#### ⑤ 내리는 눈 (Canvas 2D)

눈송이는 데스크톱 110개, 모바일 45개입니다. 각 눈송이에는 다음 값이 있습니다.

- 위치 `x`·`y` (0~1 비율)
- 깊이 `z`: 크기·속도·투명도를 정합니다.
- 흔들림 위상 `p`

프레임마다 하는 일은 다음과 같습니다.

- `y`를 조금씩 내리고, `sin()`으로 좌우로 흔듭니다.
- 마우스의 가로 위치 `mx`만큼 반대로 밀어서 깊이감(패럴랙스)을 줍니다.
- 12%는 `❄` 글자로, 나머지는 원으로 그립니다. 밝은 배경에서도 보이도록 옅은 테두리를 둡니다.

성능을 위해 다음과 같이 했습니다.

- 고해상도 화면은 `devicePixelRatio`를 최대 2까지만 반영합니다.
- 캔버스가 화면 밖으로 나가면 `IntersectionObserver`로 애니메이션을 멈춥니다.

```js
const draw = (t) => {
  ctx.clearRect(0, 0, w, h);
  for (const f of flakes) {
    f.y += 0.0007 * f.z; if (f.y > 1.04) { f.y = -0.04; f.x = Math.random(); }
    const x = f.x * w + Math.sin(t / 1400 + f.p) * 22 * f.z - mx * 30 * f.z;
    ctx.globalAlpha = 0.35 + f.z * 0.55;
    if (f.star) { ctx.font = `${Math.round(12 + f.z * 16)}px system-ui`; ctx.fillText('❄', x, f.y * h); }
    else { ctx.beginPath(); ctx.arc(x, f.y * h, 1.2 + f.z * 2.6, 0, 6.29); ctx.fill(); ctx.stroke(); }
  }
  if (on) raf = requestAnimationFrame(draw);
};
new IntersectionObserver(([e]) => { /* 보이면 다시 시작, 안 보이면 cancelAnimationFrame */ }).observe(canvas);
```

#### ⑥ 스크롤 등장 — 좌우에서 번갈아, 순서대로

[고민 섹션 스크린샷](docs/images/worries.png)을 보면 카드는 이미 나왔습니다. 하지만 아래 답변 줄은 아직 왼쪽부터 닦이듯 나타나는 중입니다(`wipe`). 오른쪽 뒤의 큰 `?`는 ⑦에서 설명하는 섹션 뒤 큰 글자입니다.

섹션 제목·카드·단계 목록에 `.reveal`을 붙여 감춰 둡니다. 화면에 12% 이상 들어오면 `.in`을 붙여 등장시킵니다.

- 같은 줄의 카드는 형제 순서대로 `--d`를 90ms씩 늘려서 차례로 나옵니다.
- 격자 카드는 짝·홀에 따라 `--x`를 ±60px로 주어 좌우에서 번갈아 들어옵니다.
- 등장하는 요소 안에 `data-count`가 있으면 숫자를 0부터 셉니다. 1.5초 동안 세며, 끝으로 갈수록 느려집니다(ease-out cubic).

```js
const reveal = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) {
    e.target.classList.add('in'); reveal.unobserve(e.target);
    const num = e.target.querySelector?.('[data-count]');
    if (num) countUp(num);
  }
}, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
el.style.setProperty('--d', `${Math.min(idx, 5) * 90}ms`);
if (el.matches('.grid > .card, .grid > li > .card')) el.style.setProperty('--x', idx % 2 ? '60px' : '-60px');

const countUp = (el) => {                       // 숫자 세기
  const end = +el.dataset.count, t0 = performance.now();
  const step = (t) => {
    const p = Math.min((t - t0) / 1500, 1);
    el.textContent = Math.round(end * (1 - (1 - p) ** 3));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
```
```css
@keyframes card-in { from { opacity: 0; transform: perspective(900px) translate3d(var(--x, 0), 56px, 0) rotateX(-20deg) scale(.93); } }
@keyframes title-in { from { opacity: 0; clip-path: inset(0 0 100% 0); transform: translateY(44px) scale(1.06); } }
.reveal.in { animation: card-in .85s cubic-bezier(.16, 1, .3, 1) var(--d, 0ms) backwards; }
.section-title.reveal.in { animation: title-in .9s cubic-bezier(.16, 1, .3, 1) backwards; }
/* '무료 학습 30분' 원형 게이지: 둘레(2πr = 339.3) 만큼 선을 비웠다가 채움 */
@keyframes ring-fill { from { stroke-dashoffset: 339.3; } }
.trial-ring.in .ring-fill { animation: ring-fill 1.5s cubic-bezier(.3, .7, .2, 1) backwards; }
/* '고민' 카드의 해결책 줄은 카드가 나온 뒤 왼쪽부터 닦아내듯 등장 */
@keyframes wipe { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
.worry.in .worry-a { animation: wipe .75s ease-out calc(var(--d, 0ms) + .7s) backwards; }
```

학교 페이지는 카드가 아주 많습니다. 그래서 기준을 `threshold 0.01`, `rootMargin 아래 +14%`로 바꿔, 화면에 들어오기 조금 전에 미리 보이게 합니다. 카드 지연도 4칸 주기(35ms)로 짧게 줄였습니다.

#### ⑦ 스크롤 연동 효과 (패럴랙스)

[무료 학습 30분 스크린샷](docs/images/trial.png)에서 볼 수 있는 것은 다음과 같습니다.

- 단계 카드 위의 가로선이 끝까지 찼습니다(`--prog = 1`).
- 네 단계 번호가 모두 켜졌습니다(`.lit`).
- 위쪽 원형 게이지도 다 찼습니다.

`paintFx()` 하나가 스크롤 위치를 보고 세 가지를 함께 처리합니다.

| 대상 | 동작 |
|---|---|
| 첫 화면 문구 | 첫 화면 높이만큼 내리는 동안 80px 내려가며 85%까지 흐려짐 |
| 첫 화면 과목 카드(수학·영어·코딩) | `--sp` 값(0→1)으로 카드가 부채꼴로 펼쳐짐 |
| 단계 진행선 | `--prog` 값만큼 가로선이 차오르고, 선이 지나간 단계 번호에 `.lit`(색·확대·빛) |
| 섹션 뒤 큰 글자 | 섹션 중심과 화면 중심의 거리 × 속도(±0.2)만큼 위아래로 움직이며 살짝 회전 |

```js
const p = Math.min(scrollY / heroHeight, 1);
heroText.style.transform = `translateY(${(p * 80).toFixed(1)}px)`;
heroText.style.opacity = (1 - p * 0.85).toFixed(3);
heroStack.style.setProperty('--sp', p.toFixed(3));

const prog = Math.max(0, Math.min((vh * 0.9 - top) / (vh * 0.55), 1));
stepsEl.style.setProperty('--prog', prog.toFixed(3));
stepItems.forEach((s, i) => s.classList.toggle('lit', prog >= (i + 0.4) / stepItems.length));
```
```css
.stack-card { transform: rotate(calc((var(--i) - 1) * (7deg + var(--sp, 0) * 26deg)))
                         translate(calc((var(--i) - 1) * var(--sp, 0) * 130px), calc(var(--sp, 0) * -46px)); }
.steps.in::before { transform: scaleX(var(--prog, 0)); }
.step.lit .step-no { background: var(--primary); transform: scale(1.14); animation: glow .8s ease-out; }
```

JS는 0~1 사이 값 하나(CSS 변수)만 넘기고, 실제 모양은 CSS의 `calc()`가 계산합니다. 그래서 효과를 바꿀 때 CSS만 고치면 됩니다.

#### ⑧ 타자기 문구

`data-rotate="겨울방학 특강|예비 고1 선행|개념 총정리|…"`의 단어들을 차례로 보여 줍니다. 글자를 45ms 간격으로 지우고, 85ms 간격으로 다시 씁니다. 다 쓴 단어는 1.7초 동안 멈춰 있습니다.

```js
const type = () => {
  rotor.textContent = words[w].slice(0, c);
  if (erasing) {
    if (c > 0) { c--; setTimeout(type, 45); } else { erasing = false; w = (w + 1) % words.length; setTimeout(type, 180); }
  } else if (c < words[w].length) { c++; setTimeout(type, 85); } else { erasing = true; setTimeout(type, 1700); }
};
```

#### ⑨ 마우스를 따라 움직이는 효과

![마우스를 올린 첫 카드: 살짝 기울고 떠오르며, 마우스 자리에 빛이 번짐](docs/images/card-hover.png)

이 효과들은 `(hover: hover) and (pointer: fine)`인 기기, 즉 마우스가 있는 기기에서만 켭니다. 터치 기기에서는 켜지 않습니다.

- **3D 기울기**: 카드 안에서 마우스 위치(-0.5~0.5)에 따라 X·Y축으로 최대 ±2.5° 기울이고 4px 띄웁니다.
- **빛 번짐**: 마우스 좌표를 CSS 변수 `--mx`·`--my`에 넣으면, 카드의 `::before`에 있는 원형 그라데이션 중심이 따라옵니다.
- **자석 버튼**: 버튼 중심에서 마우스까지 거리의 22%(가로)·32%(세로)만큼 버튼을 끌어당기고 1.05배 키웁니다.
- **첫 화면 카드 묶음**: 마우스 위치에 따라 최대 ±11px 움직입니다.

```js
el.style.transform = `perspective(800px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
el.style.setProperty('--mx', `${e.clientX - r.left}px`);
b.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.32).toFixed(1)}px) scale(1.05)`;
```
```css
.card::before { content: ""; position: absolute; inset: 0; border-radius: inherit;
  background: radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--primary) 16%, transparent), transparent 70%);
  opacity: 0; transition: opacity .25s; }
```

#### ⑩ CSS만 쓴 상시 효과

| 효과 | 구현 |
|---|---|
| 흐르는 띠 | 같은 문구 묶음을 두 번 이어 붙이고 30초 동안 `translateX(-50%)` 합니다. 끝과 처음이 맞물려 끊김 없이 돕니다 |
| 버튼 반짝임 | 신청 버튼의 `::after`에 비스듬한 흰 띠를 두고 3.6초마다 가로질러 지나가게 합니다(`shine`) |
| 떠다니는 과목 카드 | `float` 5초 무한 반복. 카드마다 시작 시점(`var(--i) * -1.6s`)을 다르게 줍니다 |
| 배경 빛 | 첫 화면 `::before`의 큰 원형 그라데이션이 11초 주기로 떠돕니다(`drift`) |

```css
@keyframes marquee { to { transform: translateX(-50%); } }
.marquee-track { animation: marquee 30s linear infinite; }
@keyframes shine { 0%, 62% { transform: translateX(-130%) skewX(-20deg); } 100% { transform: translateX(260%) skewX(-20deg); } }
@keyframes float { 50% { translate: 0 -14px; } }
.stack-card { animation: rise .8s calc(.25s + var(--i) * .14s) backwards, float 5s calc(var(--i) * -1.6s) ease-in-out infinite; }
```

### 6. 목업 표시와 개인정보

- 모든 페이지(404 포함) 맨 위에 `MOCK` 안내 띠를 넣습니다([src/render.js:124](src/render.js#L124)).
- 신청 섹션에는 입력 폼이 없고 "온라인 신청 기능은 운영하지 않습니다"라는 안내 카드만 있습니다.
- 접속 기록이나 외부 전송 코드는 없습니다.

## 구조

```
src/defaults.js           사이트 내용 (고민·과정·선생님·질문·겨울 특강 커리큘럼)
src/render.js             페이지 만들기 (메인·특강·학교·점검·이동)
src/schools.json          전국 학교 목록 (NEIS 공개 자료)
src/school-guide.js       학교급·유형별 공부법
src/school-curriculum.js  학교별 과목 편성표
public/assets             CSS, site.js (메뉴·학교 찾기·화면 효과)
scripts/build-static.js   정적 빌드 → dist/
pages.config.json         사용자 도메인, 검색 사이트 인증값
```

## 빌드·배포

```bash
npm run build   # dist/ 생성 (Node 22.13 이상)
npm test
```

- `main`에 push하면 [.github/workflows/pages.yml](.github/workflows/pages.yml)이 빌드해서 GitHub Pages에 배포합니다.
- 사용자 도메인 연결:
  1. 가비아 DNS에 `@` A 레코드 4개(`185.199.108–111.153`)와 `www` CNAME(`leeyejunzero.github.io.`)를 넣습니다.
  2. GitHub 저장소 Settings → Pages → Custom domain에 `firstteacher.co.kr`를 넣고, **Enforce HTTPS**를 켭니다.
- 빌드할 때 `dist/CNAME`과 canonical 주소가 자동으로 정해집니다.
