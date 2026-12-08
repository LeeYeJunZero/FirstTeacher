# 퍼스트티쳐 — 수학·영어·코딩 1:1 과외 (목업)

> 이 사이트는 목업 사이트 입니다. 모든 기능은 예시이며 실제로 작동하지 않습니다.
> 상담 폼·접속 기록·텔레그램 전송 등 개인정보를 수집하는 기능은 모두 삭제했습니다.

- 사이트: https://firstteacher.co.kr (GitHub Pages 정적 사이트)

## 구조

```
src/defaults.js          콘텐츠 (과목·과정·선생님 등)
src/render.js            페이지 렌더러
public/assets            base.css + material.css, site.js (메뉴·학교 찾기·화면 효과)
scripts/build-static.js  GitHub Pages 정적 빌드 → dist/
```

```bash
npm run build   # dist/ 생성
npm test
```

## 배포 — GitHub Pages

`main` 에 push 하면 [.github/workflows/pages.yml](.github/workflows/pages.yml) 이 빌드·배포합니다.

## firstteacher.co.kr 연결 — GitHub Pages (현재 방식, 서버 불필요)

1. **가비아 DNS**: My가비아 → 도메인 `firstteacher.co.kr` → **DNS 관리** → 기존 `@`·`www` 레코드(주차 페이지 등) 삭제 후 추가

   | 타입 | 호스트 | 값 | TTL |
   |---|---|---|---|
   | A | `@` | `185.199.108.153` | 600 |
   | A | `@` | `185.199.109.153` | 600 |
   | A | `@` | `185.199.110.153` | 600 |
   | A | `@` | `185.199.111.153` | 600 |
   | CNAME | `www` | `leeyejunzero.github.io.` | 600 |

   네임서버가 가비아 기본(`ns.gabia.co.kr` 등)이어야 위 레코드가 적용됩니다.
2. **GitHub**: 저장소 Settings → Pages → Custom domain 에 `firstteacher.co.kr` 입력 → Save → (DNS 확인 후) **Enforce HTTPS** 체크
3. 빌드 시 `dist/CNAME` 이 자동 생성되며 canonical 주소도 `https://firstteacher.co.kr/` 로 설정됩니다 ([pages.config.json](pages.config.json) 의 `customDomain`).

