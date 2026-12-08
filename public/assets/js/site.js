(() => {
  const body = document.body;
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  const motionOK = matchMedia('(prefers-reduced-motion: no-preference)').matches;

  // 모바일 메뉴
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('open'); toggle?.setAttribute('aria-expanded', 'false');
  }));

  // 스크롤 시 앱바 그림자
  const onScroll = () => nav?.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Material 리플
  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('.btn, .fab, .tab');
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height);
    const s = document.createElement('span');
    s.className = 'ripple';
    s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    btn.appendChild(s);
    setTimeout(() => s.remove(), 600);
  });

  // 학교별 과외: 학교 찾기 (시·군·구 페이지는 화면의 카드를 거르고, 전국·시·도 페이지는 목록을 내려받아 검색)
  const finder = document.querySelector('.school-finder');
  if (finder) {
    const input = finder.querySelector('input');
    const chips = [...finder.querySelectorAll('[data-kind]')];
    const pill = finder.querySelector('.kind-pill');
    const emptyNote = document.querySelector('.school-empty');
    const sections = [...document.querySelectorAll('.school-section')];
    const defaultBox = document.querySelector('[data-finder-default]');
    const resultsArea = document.querySelector('.school-results-area');
    const resultsGrid = document.querySelector('[data-finder-results]');
    const resultNote = document.querySelector('.school-result-note');
    const MAX_RESULTS = 60;
    let kind = 'all', timer, index = null, indexLoading = null;

    const norm = (s) => s.replace(/\s+/g, '').toLowerCase();
    const paintName = (el, name, q) => {
      const i = q ? name.toLowerCase().indexOf(q) : -1;
      el.textContent = '';
      if (i < 0) { el.textContent = name; return; }
      const m = document.createElement('mark');
      m.textContent = name.slice(i, i + q.length);
      el.append(name.slice(0, i), m, name.slice(i + q.length));
    };
    const movePill = () => {
      const on = chips.find((c) => c.dataset.kind === kind);
      pill.style.width = `${on.offsetWidth}px`;
      pill.style.transform = `translateX(${on.offsetLeft}px)`;
    };

    const filterLocal = (q) => {
      let shown = 0;
      for (const sec of sections) {
        let n = 0;
        for (const card of sec.querySelectorAll('.school-card')) {
          const name = card.dataset.name;
          const ok = (kind === 'all' || card.dataset.kind === kind) && (!q || name.toLowerCase().includes(q) || card.dataset.short.toLowerCase().includes(q));
          card.parentElement.hidden = !ok; // 카드를 감싼 li 를 숨겨야 빈 칸이 남지 않음
          if (ok) {
            card.style.setProperty('--d', `${Math.min(n, 8) * 24}ms`); // 필터 후 카드가 빠르게 차례로 등장
            n++;
            paintName(card.querySelector('.school-name'), name, q);
          }
        }
        sec.hidden = !n;
        shown += n;
        const badge = sec.querySelector('.count-badge');
        if (n && badge.textContent !== `${n}곳`) {
          badge.textContent = `${n}곳`;
          badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump');
        }
      }
      emptyNote.hidden = shown > 0;
    };

    const loadIndex = () => (indexLoading ||= fetch(finder.dataset.json).then((r) => r.json()).then((j) => { index = j; }).catch(() => { indexLoading = null; }));
    const KIND_LABEL = ['고등학교', '중학교', '초등학교', 'etc'];
    const filterRemote = async (q) => {
      if (!q && kind === 'all') { resultsArea.hidden = true; defaultBox.hidden = false; emptyNote.hidden = true; return; }
      if (!index) await loadIndex();
      if (!index) { defaultBox.hidden = true; resultsArea.hidden = true; emptyNote.textContent = '학교 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'; emptyNote.hidden = false; return; }
      if (norm(input.value) !== q) return; // 불러오는 사이 검색어가 바뀜
      const region = finder.dataset.region || '';
      const rows = index.s.filter(([name, k, c]) => (kind === 'all' || KIND_LABEL[k] === kind) && (!region || index.c[c][0] === region) && (!q || name.toLowerCase().includes(q)));
      resultsGrid.textContent = '';
      rows.slice(0, MAX_RESULTS).forEach(([name, k, c, code], i) => {
        const a = document.createElement('a');
        a.className = 'card school-card pop-in';
        a.href = `${finder.dataset.root}schools/${index.c[c][0]}/${encodeURI(index.c[c][2])}/${encodeURIComponent(code)}/`;
        a.style.setProperty('--d', `${Math.min(i, 12) * 28}ms`);
        const b = document.createElement('b'); b.className = 'school-name'; paintName(b, name, q);
        const s = document.createElement('span'); s.textContent = `${index.c[c][1]} · ${k === 3 ? '기타 학교' : KIND_LABEL[k]}`;
        a.append(b, s);
        const li = document.createElement('li'); li.append(a);
        resultsGrid.appendChild(li);
      });
      defaultBox.hidden = true;
      resultsArea.hidden = !rows.length;
      emptyNote.hidden = rows.length > 0;
      resultNote.textContent = rows.length > MAX_RESULTS ? `${rows.length.toLocaleString('ko-KR')}곳 중 ${MAX_RESULTS}곳을 보여드립니다. 이름을 더 입력해 주세요.` : `${rows.length.toLocaleString('ko-KR')}곳을 찾았습니다.`;
    };

    const apply = () => {
      const q = norm(input.value);
      if (sections.length) filterLocal(q); else filterRemote(q);
    };
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(apply, 110); });
    if (!sections.length) input.addEventListener('focus', loadIndex, { once: true });
    chips.forEach((c) => c.addEventListener('click', () => {
      kind = c.dataset.kind;
      chips.forEach((x) => { const on = x === c; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
      movePill();
      apply();
    }));
    movePill();
    window.addEventListener('resize', movePill, { passive: true });
    document.fonts?.ready.then(movePill);
  }

  // ───── 시선 유도 효과 ─────
  // 스크롤 진행 표시줄
  const bar = document.querySelector('.scroll-bar');
  let barTick = false;
  const paintBar = () => {
    barTick = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
  };
  window.addEventListener('scroll', () => { if (!barTick) { barTick = true; requestAnimationFrame(paintBar); } }, { passive: true });
  paintBar();

  // 현재 보고 있는 섹션을 메뉴에 표시
  if ('IntersectionObserver' in window) {
    const links = new Map([...document.querySelectorAll('.nav-links a[href^="#"]:not(.btn)')].map((a) => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver((entries) => {
      for (const e of entries) links.get(e.target.id)?.classList.toggle('active', e.isIntersecting);
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  }

  // 아래 효과는 '동작 줄이기' 설정 방문자에게는 적용하지 않음
  if (motionOK) {
    // 첫 화면 제목: 글자가 차례로 올라오고 마지막 줄은 색이 흐름
    const h1 = document.querySelector('.hero h1');
    if (h1) {
      const lines = [...h1.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent);
      h1.setAttribute('aria-label', lines.join(' '));
      h1.textContent = '';
      let n = 0;
      lines.forEach((line, li) => {
        if (li) h1.appendChild(document.createElement('br'));
        if (li === lines.length - 1 && lines.length > 1) {
          const mask = document.createElement('span'), inner = document.createElement('span');
          mask.className = 'grad-mask'; inner.className = 'grad'; inner.textContent = line;
          mask.setAttribute('aria-hidden', 'true'); mask.appendChild(inner); h1.appendChild(mask);
          return;
        }
        line.split(' ').forEach((w, wi) => {
          if (wi) h1.appendChild(document.createTextNode(' '));
          const word = document.createElement('span');
          word.className = 'word'; word.setAttribute('aria-hidden', 'true');
          for (const ch of w) {
            const c = document.createElement('span');
            c.className = 'ch'; c.textContent = ch; c.style.setProperty('--n', n++);
            word.appendChild(c);
          }
          h1.appendChild(word);
        });
      });
    }

    // 첫 화면 배경: 내리는 눈 (겨울 시즌, 화면에 보일 때만 동작)
    const canvas = document.querySelector('.hero-canvas');
    const ctx = canvas?.getContext('2d');
    if (ctx) {
      const small = innerWidth < 720;
      let w = 0, h = 0, on = true, raf = 0, mx = 0;
      const flakes = Array.from({ length: small ? 45 : 110 }, () => ({
        x: Math.random(), y: Math.random(), z: 0.35 + Math.random() * 0.65, p: Math.random() * 6.28, star: Math.random() < 0.12
      }));
      const size = () => {
        const dpr = Math.min(devicePixelRatio || 1, 2), r = canvas.getBoundingClientRect();
        w = r.width; h = r.height; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      const draw = (t) => {
        ctx.clearRect(0, 0, w, h);
        ctx.textAlign = 'center';
        for (const f of flakes) {
          f.y += 0.0007 * f.z; if (f.y > 1.04) { f.y = -0.04; f.x = Math.random(); }
          const x = f.x * w + Math.sin(t / 1400 + f.p) * 22 * f.z - mx * 30 * f.z;
          const y = f.y * h;
          ctx.globalAlpha = 0.35 + f.z * 0.55;
          if (f.star) { // 큰 눈송이 모양
            ctx.fillStyle = '#9cc3ec'; ctx.font = `${Math.round(12 + f.z * 16)}px system-ui, sans-serif`; ctx.fillText('❄', x, y);
          } else {
            ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 1.2 + f.z * 2.6, 0, 6.29); ctx.fill();
            ctx.strokeStyle = 'rgba(120,160,210,.35)'; ctx.lineWidth = 0.6; ctx.stroke(); // 밝은 배경에서도 보이게 옅은 테두리
          }
        }
        if (on) raf = requestAnimationFrame(draw);
      };
      size();
      window.addEventListener('resize', size, { passive: true });
      window.addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; }, { passive: true });
      new IntersectionObserver(([e]) => {
        const vis = e.isIntersecting;
        if (vis && !on) { on = true; raf = requestAnimationFrame(draw); } else if (!vis) { on = false; cancelAnimationFrame(raf); }
      }).observe(canvas);
      raf = requestAnimationFrame(draw);
    }

    // 스크롤 등장: 좌우에서 번갈아, 같은 줄의 카드는 순서대로
    const countUp = (el) => {
      const end = +el.dataset.count, t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / 1500, 1);
        el.textContent = Math.round(end * (1 - (1 - p) ** 3));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      const isSchoolPage = body.classList.contains('school-page'); // 카드가 많아 화면에 들어오기 전에 미리 표시
      const reveal = new IntersectionObserver((entries) => {
        for (const e of entries) if (e.isIntersecting) {
          e.target.classList.add('in'); reveal.unobserve(e.target);
          const num = e.target.querySelector?.('[data-count]');
          if (num) countUp(num);
        }
      }, { threshold: isSchoolPage ? 0.01 : 0.12, rootMargin: isSchoolPage ? '0px 0px 14% 0px' : '0px 0px -6% 0px' });
      document.querySelectorAll('main .section-title, main .section-sub, main .trial-badge, main .trial-ring, main .trial-cta, main .card:not(.apply-form), main .steps, main .school-section-head').forEach((el) => {
        const item = el.parentElement.tagName === 'LI' ? el.parentElement : el; // 목록 카드는 li 순서 기준
        const idx = [...item.parentElement.children].indexOf(item);
        el.style.setProperty('--d', `${Math.min(idx, 5) * 90}ms`);
        if (el.matches('.school-card')) el.style.setProperty('--d', `${(idx % 4) * 35}ms`);
        if (el.matches('.grid > .card, .grid > li > .card')) el.style.setProperty('--x', idx % 2 ? '60px' : '-60px');
        el.classList.add('reveal');
        reveal.observe(el);
      });
    }

    // 섹션 뒤의 큰 글자
    const decos = [['#worries', '?', 0.22], ['#exams', 'A+', -0.18], ['#features', '1:1', 0.2]].flatMap(([sel, text, speed]) => {
      const sec = document.querySelector(sel);
      if (!sec) return [];
      const d = document.createElement('span');
      d.className = 'deco'; d.textContent = text; d.setAttribute('aria-hidden', 'true');
      sec.classList.add('has-deco'); sec.prepend(d);
      return [{ sec, d, speed }];
    });

    // 스크롤에 연동: 첫 화면 카드 펼침, 단계 진행선, 큰 글자 이동
    const heroEl = document.querySelector('.hero');
    const heroText = document.querySelector('.hero-text');
    const heroStack = document.querySelector('.hero-stack');
    const stepsEl = document.querySelector('.steps');
    const stepItems = stepsEl ? [...stepsEl.children] : [];
    let fxTick = false;
    const paintFx = () => {
      fxTick = false;
      const vh = innerHeight, y = scrollY;
      const hh = heroEl?.offsetHeight || 1;
      if (y < hh * 1.2) {
        const p = Math.min(y / hh, 1);
        if (heroText) { heroText.style.transform = `translateY(${(p * 80).toFixed(1)}px)`; heroText.style.opacity = (1 - p * 0.85).toFixed(3); }
        heroStack?.style.setProperty('--sp', p.toFixed(3));
      }
      if (stepsEl) {
        const top = stepsEl.getBoundingClientRect().top;
        const prog = Math.max(0, Math.min((vh * 0.9 - top) / (vh * 0.55), 1));
        stepsEl.style.setProperty('--prog', prog.toFixed(3));
        stepItems.forEach((s, i) => s.classList.toggle('lit', prog >= (i + 0.4) / stepItems.length));
      }
      for (const { sec, d, speed } of decos) {
        const r = sec.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) d.style.transform = `translateY(${((r.top + r.height / 2 - vh / 2) * speed).toFixed(1)}px) rotate(${((r.top / vh) * 12).toFixed(2)}deg)`;
      }
    };
    window.addEventListener('scroll', () => { if (!fxTick) { fxTick = true; requestAnimationFrame(paintFx); } }, { passive: true });
    window.addEventListener('resize', paintFx, { passive: true });
    paintFx();

    // 첫 화면 문구: 타자기처럼 지우고 다시 입력
    const rotor = document.querySelector('[data-rotate]');
    const words = rotor?.dataset.rotate.split('|') || [];
    if (words.length > 1) {
      let w = 0, c = words[0].length, erasing = true;
      const type = () => {
        rotor.textContent = words[w].slice(0, c);
        if (erasing) {
          if (c > 0) { c--; setTimeout(type, 45); } else { erasing = false; w = (w + 1) % words.length; setTimeout(type, 180); }
        } else if (c < words[w].length) { c++; setTimeout(type, 85); } else { erasing = true; setTimeout(type, 1700); }
      };
      setTimeout(type, 1900);
    }

    // 마우스를 따라 움직이는 효과 (터치 기기 제외)
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const hero = document.querySelector('.hero');
      const stack = document.querySelector('.hero-stack');
      hero?.addEventListener('pointermove', (e) => {
        if (!stack) return;
        const r = hero.getBoundingClientRect();
        stack.style.setProperty('--px', `${((e.clientX - r.left) / r.width - 0.5) * 22}px`);
        stack.style.setProperty('--py', `${((e.clientY - r.top) / r.height - 0.5) * 22}px`);
      });
      document.querySelectorAll('.subject-card, .worry, .exam, .step, .school-card, .study-card, .fact-card').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = `perspective(800px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
        });
        el.addEventListener('pointerleave', () => { el.style.transform = ''; });
      });

      // 카드 위 빛 번짐
      document.querySelectorAll('main .card').forEach((el) => el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      }));

      // 신청 버튼이 마우스 쪽으로 끌려옴
      document.querySelectorAll('.hero-actions .btn-primary, .trial-cta .btn-primary').forEach((b) => {
        b.addEventListener('pointermove', (e) => {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.32).toFixed(1)}px) scale(1.05)`;
        });
        b.addEventListener('pointerleave', () => { b.style.transform = ''; });
      });
    }
  }
})();
