(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  const isLight = () => root.getAttribute('data-theme') === 'light';
  const palette = () => isLight()
    ? {
        ink: '#0f172a',
        muted: '#475569',
        grid: 'rgba(15, 23, 42, 0.10)',
        cyan: '#0284c7',
        cyanFill: 'rgba(2, 132, 199, 0.18)',
        emerald: '#059669',
        amber: '#d97706',
        indigo: '#4f46e5',
        cardBg: '#ffffff',
      }
    : {
        ink: '#ecf2f9',
        muted: '#93a4bd',
        grid: 'rgba(148, 163, 184, 0.16)',
        cyan: '#22d3ee',
        cyanFill: 'rgba(34, 211, 238, 0.20)',
        emerald: '#10b981',
        amber: '#f59e0b',
        indigo: '#818cf8',
        cardBg: '#0d1424',
      };

  // ---------- Theme Toggle ----------
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = themeToggle.querySelector('.theme-label');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    if (theme === 'light') {
      themeIcon.textContent = '☾';
      themeLabel.textContent = 'Dark';
    } else {
      themeIcon.textContent = '☀';
      themeLabel.textContent = 'Light';
    }
    redrawAllCharts(true);
  };

  const savedTheme = localStorage.getItem('ayush-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const next = isLight() ? 'dark' : 'light';
    localStorage.setItem('ayush-theme', next);
    applyTheme(next);
  });

  // ---------- Mobile Menu ----------
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

  // ---------- Scroll Progress & Active Nav ----------
  const progressBar = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);

  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';

    let current = sections[0]?.id;
    for (const sec of sections) {
      if (window.scrollY + 140 >= sec.offsetTop) current = sec.id;
    }
    navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
  }, { passive: true });

  // ---------- Typed Role Subtitle ----------
  const roles = [
    'Senior Business Data Analyst | Credit & Risk Analytics',
    'Bureau Data Intelligence · Commercial, Consumer & MFI',
    'PySpark · SQL · Python · SAS E-Miner · Power BI · Tableau',
    'Fraud Analytics · NPA/DPD · ECL · RBI & FCRA Compliance'
  ];
  const typedEl = document.getElementById('typedRole');
  let rIdx = 0, cIdx = 0, deleting = false;

  const typeTick = () => {
    if (prefersReducedMotion) {
      typedEl.textContent = roles[0];
      return;
    }
    const word = roles[rIdx];
    typedEl.textContent = word.slice(0, cIdx);
    if (!deleting && cIdx < word.length) {
      cIdx++;
      setTimeout(typeTick, 36);
    } else if (!deleting && cIdx === word.length) {
      deleting = true;
      setTimeout(typeTick, 1900);
    } else if (deleting && cIdx > 0) {
      cIdx--;
      setTimeout(typeTick, 18);
    } else {
      deleting = false;
      rIdx = (rIdx + 1) % roles.length;
      setTimeout(typeTick, 320);
    }
  };
  typeTick();

  // ---------- Ambient Particle Network Background ----------
  const bgCanvas = document.getElementById('bgCanvas');
  const bgCtx = bgCanvas.getContext('2d');
  let nodes = [];

  const resizeBg = () => {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
    const count = Math.min(54, Math.max(22, Math.floor(window.innerWidth / 28)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 1
    }));
  };
  resizeBg();
  window.addEventListener('resize', resizeBg);

  const drawBg = () => {
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    const col = isLight() ? '2, 132, 199' : '34, 211, 238';
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (!prefersReducedMotion) {
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > bgCanvas.width) a.vx *= -1;
        if (a.y < 0 || a.y > bgCanvas.height) a.vy *= -1;
      }
      bgCtx.beginPath();
      bgCtx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      bgCtx.fillStyle = `rgba(${col}, 0.55)`;
      bgCtx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 135) {
          bgCtx.beginPath();
          bgCtx.moveTo(a.x, a.y);
          bgCtx.lineTo(b.x, b.y);
          bgCtx.strokeStyle = `rgba(${col}, ${(1 - dist / 135) * 0.18})`;
          bgCtx.lineWidth = 1;
          bgCtx.stroke();
        }
      }
    }
    if (!prefersReducedMotion) requestAnimationFrame(drawBg);
  };
  drawBg();

  // ---------- Hero Momentum Animated SVG ----------
  const renderHeroSvg = () => {
    const svg = document.getElementById('heroMomentumSvg');
    const pts = [
      { x: 18, y: 90, lbl: '19' },
      { x: 74, y: 74, lbl: '20' },
      { x: 130, y: 62, lbl: '21' },
      { x: 186, y: 48, lbl: '22' },
      { x: 242, y: 36, lbl: '23' },
      { x: 298, y: 24, lbl: '24' },
      { x: 344, y: 14, lbl: '26' },
    ];
    const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
    const areaD = `${lineD} L344,98 L18,98 Z`;
    svg.innerHTML = `
      <defs>
        <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="M12,98 L350,98 M12,68 L350,68 M12,38 L350,38" stroke="rgba(148,163,184,0.18)" stroke-dasharray="3,4"/>
      <path d="${areaD}" fill="url(#heroGrad)"/>
      <path id="heroLine" d="${lineD}" fill="none" stroke="#22d3ee" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      ${pts.map(p => `
        <circle cx="${p.x}" cy="${p.y}" r="3.8" fill="#10b981" stroke="#070c17" stroke-width="1.5"/>
        <text x="${p.x}" y="109" text-anchor="middle" fill="#93a4bd" font-size="9" font-family="JetBrains Mono, monospace">${p.lbl}</text>
      `).join('')}
    `;
    const line = svg.querySelector('#heroLine');
    if (line && !prefersReducedMotion) {
      const len = line.getTotalLength();
      line.style.strokeDasharray = len;
      line.style.strokeDashoffset = len;
      requestAnimationFrame(() => {
        line.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(0.22,1,0.36,1)';
        line.style.strokeDashoffset = '0';
      });
    }
  };
  renderHeroSvg();

  // ---------- Sparklines ----------
  document.querySelectorAll('.sparkline').forEach((svg) => {
    const color = svg.dataset.color || '#22d3ee';
    const vals = svg.dataset.points.split(',').map(Number);
    const max = Math.max(...vals);
    const step = 176 / (vals.length - 1);
    const coords = vals.map((v, i) => [2 + i * step, 34 - (v / max) * 26]);
    const d = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ');
    const area = `${d} L178,36 L2,36 Z`;
    svg.innerHTML = `
      <path d="${area}" fill="${color}" fill-opacity="0.14"/>
      <path class="spark-path" d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="${coords[coords.length - 1][0]}" cy="${coords[coords.length - 1][1]}" r="3" fill="${color}"/>
    `;
    const path = svg.querySelector('.spark-path');
    if (path && !prefersReducedMotion) {
      const len = path.getTotalLength();
      path.style.strokeDasharray = len;
      path.style.strokeDashoffset = len;
      svg.dataset.len = len;
    }
  });

  // ---------- Counters ----------
  const animateCounter = (el) => {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    const target = Number(el.dataset.target);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    if (prefersReducedMotion) {
      el.textContent = `${prefix}${target}${suffix}`;
      return;
    }
    const start = performance.now();
    const dur = 1100;
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // ---------- Floating Tooltip ----------
  const tooltip = document.getElementById('tooltip');
  const showTip = (e, html) => {
    tooltip.innerHTML = html;
    tooltip.hidden = false;
    tooltip.style.left = Math.min(window.innerWidth - 260, e.clientX + 14) + 'px';
    tooltip.style.top = Math.max(12, e.clientY - 12) + 'px';
  };
  const hideTip = () => { tooltip.hidden = true; };

  // ---------- Chart 1: Animated Radar Chart ----------
  const radarData = [
    { label: 'Credit & Bureau', value: 94 },
    { label: 'SQL / PySpark', value: 88 },
    { label: 'Power BI / Tableau', value: 92 },
    { label: 'Fraud Analytics', value: 86 },
    { label: 'RBI / ECL / Risk', value: 90 },
    { label: 'SAS & Modeling', value: 80 },
  ];

  const drawRadar = (instant = false) => {
    const canvas = document.getElementById('radarChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const c = palette();
    const W = canvas.width, H = canvas.height;
    const cx = W / 2, cy = H / 2 + 6, radius = 108;
    const n = radarData.length;

    const renderFrame = (progress) => {
      ctx.clearRect(0, 0, W, H);
      // Grid rings
      for (let ring = 1; ring <= 4; ring++) {
        const r = (radius / 4) * ring;
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
          const x = cx + Math.cos(ang) * r;
          const y = cy + Math.sin(ang) * r;
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = c.grid;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      // Spokes & Labels
      ctx.font = '600 12px Inter, sans-serif';
      for (let i = 0; i < n; i++) {
        const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
        const x = cx + Math.cos(ang) * radius;
        const y = cy + Math.sin(ang) * radius;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = c.grid;
        ctx.stroke();

        const lx = cx + Math.cos(ang) * (radius + 22);
        const ly = cy + Math.sin(ang) * (radius + 20);
        ctx.fillStyle = c.muted;
        ctx.textAlign = Math.cos(ang) > 0.2 ? 'left' : Math.cos(ang) < -0.2 ? 'right' : 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(radarData[i].label, lx, ly);
      }

      // Data polygon
      ctx.beginPath();
      radarData.forEach((d, i) => {
        const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
        const r = (d.value / 100) * radius * progress;
        const x = cx + Math.cos(ang) * r;
        const y = cy + Math.sin(ang) * r;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = c.cyanFill;
      ctx.fill();
      ctx.strokeStyle = c.cyan;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Points
      radarData.forEach((d, i) => {
        const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
        const r = (d.value / 100) * radius * progress;
        const x = cx + Math.cos(ang) * r;
        const y = cy + Math.sin(ang) * r;
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = c.emerald;
        ctx.fill();
        ctx.strokeStyle = c.cardBg;
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    };

    if (instant || prefersReducedMotion) {
      renderFrame(1);
    } else {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 950);
        renderFrame(1 - Math.pow(1 - t, 3));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    document.getElementById('radarLegend').innerHTML = radarData
      .map(d => `<span><strong style="color:${c.cyan}">${d.value}</strong> ${d.label}</span>`)
      .join('');
  };

  // ---------- Chart 2: Reported Business Impact Grouped Bars ----------
  const impactData = [
    { label: 'Card Acquisition\nConversion', base: 100, post: 112, tag: '+12% YoY', color: 'emerald' },
    { label: 'SME/MSME Risk\nMonitoring', base: 100, post: 110, tag: '+10% Lift', color: 'cyan' },
    { label: 'Reporting Cycle\nThroughput', base: 100, post: 132, tag: '10+ hrs saved', color: 'amber' },
  ];

  const drawImpact = (instant = false) => {
    const canvas = document.getElementById('impactChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const c = palette();
    const W = canvas.width, H = canvas.height;
    const padL = 48, padR = 20, padT = 32, padB = 56;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const maxVal = 150;

    const renderFrame = (progress) => {
      ctx.clearRect(0, 0, W, H);
      ctx.font = '11px JetBrains Mono, monospace';
      // Horizontal grid
      [0, 50, 100, 150].forEach(v => {
        const y = padT + chartH - (v / maxVal) * chartH;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(W - padR, y);
        ctx.strokeStyle = c.grid;
        ctx.stroke();
        ctx.fillStyle = c.muted;
        ctx.textAlign = 'right';
        ctx.fillText(String(v), padL - 10, y + 4);
      });

      const groupW = chartW / impactData.length;
      impactData.forEach((d, idx) => {
        const gx = padL + idx * groupW + groupW / 2;
        const bw = 34;

        // Baseline bar
        const bh = (d.base / maxVal) * chartH * progress;
        ctx.fillStyle = isLight() ? 'rgba(71, 85, 105, 0.25)' : 'rgba(148, 163, 184, 0.28)';
        roundRect(ctx, gx - bw - 4, padT + chartH - bh, bw, bh, 6);

        // Post-analytics bar
        const ph = (d.post / maxVal) * chartH * progress;
        ctx.fillStyle = c[d.color];
        roundRect(ctx, gx + 4, padT + chartH - ph, bw, ph, 6);

        // Label badge
        if (progress > 0.7) {
          ctx.fillStyle = c[d.color];
          ctx.textAlign = 'center';
          ctx.font = '700 11px JetBrains Mono, monospace';
          ctx.fillText(d.tag, gx + 4 + bw / 2, padT + chartH - ph - 8);
        }

        // X-axis label
        ctx.fillStyle = c.muted;
        ctx.font = '600 11.5px Inter, sans-serif';
        ctx.textAlign = 'center';
        d.label.split('\n').forEach((line, li) => {
          ctx.fillText(line, gx, padT + chartH + 22 + li * 15);
        });
      });

      // Legend top
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = isLight() ? 'rgba(71,85,105,0.4)' : 'rgba(148,163,184,0.45)';
      ctx.fillRect(padL, 8, 10, 10);
      ctx.fillStyle = c.muted;
      ctx.fillText('Baseline Index (100)', padL + 16, 17);

      ctx.fillStyle = c.cyan;
      ctx.fillRect(padL + 150, 8, 10, 10);
      ctx.fillStyle = c.muted;
      ctx.fillText('Analytics-Driven Outcome (Illustrative)', padL + 166, 17);
    };

    if (instant || prefersReducedMotion) {
      renderFrame(1);
    } else {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 1000);
        renderFrame(1 - Math.pow(1 - t, 3));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  };

  function roundRect(ctx, x, y, w, h, r) {
    if (h <= 0) return;
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
    ctx.fill();
  }

  // ---------- Chart 3: Career Gantt Timeline ----------
  const ganttRows = [
    { co: 'TransUnion CIBIL', role: 'Manager, Data Science & Analytics', start: 2024.85, end: 2026.98, dur: '25+ mos', color: '#22d3ee', tip: 'Nov 2024 – Present · Bureau data, PySpark, OneTru, 10+ dashboards, RBI/FCRA' },
    { co: 'Axis Bank', role: 'Deputy Manager, BIU (Cards)', start: 2022.42, end: 2024.85, dur: '29 mos', color: '#10b981', tip: 'Jun 2022 – Nov 2024 · +12% YoY conversion, SAS E-Miner, ECL, fraud rules' },
    { co: 'ICICI Bank', role: 'Deputy Manager, Retail Banking', start: 2020.0, end: 2021.99, dur: '24 mos', color: '#f59e0b', tip: 'Jan 2020 – Dec 2021 · Cross-sell, Finacle/CRM, KYC/AML, Excel MIS' },
    { co: 'ICICI Manipal & MIT', role: 'PGDB & Certified Data Analyst', start: 2019.35, end: 2022.45, dur: 'Certs', color: '#818cf8', tip: 'PGDB (2019) · ICICI Internship (2019) · Certified Data Analyst (2022)' },
  ];
  const minY = 2019.0, maxY = 2027.0;

  const renderGantt = () => {
    const el = document.getElementById('ganttChart');
    if (!el) return;
    el.innerHTML = ganttRows.map(r => {
      const left = ((r.start - minY) / (maxY - minY)) * 100;
      const width = ((r.end - r.start) / (maxY - minY)) * 100;
      return `
        <div class="gantt-row">
          <div class="gantt-meta"><strong>${r.co}</strong><small>${r.role}</small></div>
          <div class="gantt-track">
            <div class="gantt-bar" data-tip="${r.tip}" style="left:${left}%; width:${width}%; background:${r.color};">${r.co}</div>
          </div>
          <div class="gantt-dur">${r.dur}</div>
        </div>
      `;
    }).join('') + `
      <div class="gantt-axis">
        <span>2019</span><span>2020</span><span>2021</span><span>2022</span><span>2023</span><span>2024</span><span>2025</span><span>2026</span><span>2027</span>
      </div>
    `;

    el.querySelectorAll('.gantt-bar').forEach(bar => {
      bar.addEventListener('mousemove', e => showTip(e, bar.dataset.tip));
      bar.addEventListener('mouseleave', hideTip);
    });
  };
  renderGantt();

  // ---------- Chart 4: Portfolio Donut ----------
  const donutData = [
    { label: 'Commercial & SME Bureau', pct: 28, color: '#22d3ee' },
    { label: 'Consumer Bureau & Cards', pct: 26, color: '#10b981' },
    { label: 'Credit Risk & Fraud', pct: 20, color: '#818cf8' },
    { label: 'MFI & Emerging NBFCs', pct: 14, color: '#f59e0b' },
    { label: 'Retail Banking (CASA/PL)', pct: 12, color: '#f43f5e' },
  ];

  const drawDonut = (instant = false) => {
    const canvas = document.getElementById('donutChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const c = palette();
    const W = canvas.width, H = canvas.height;
    const cx = W / 2, cy = H / 2, R = 112, r = 68;

    const renderFrame = (progress) => {
      ctx.clearRect(0, 0, W, H);
      let startAng = -Math.PI / 2;
      donutData.forEach(seg => {
        const slice = (seg.pct / 100) * Math.PI * 2 * progress;
        ctx.beginPath();
        ctx.arc(cx, cy, R, startAng, startAng + slice);
        ctx.arc(cx, cy, r, startAng + slice, startAng, true);
        ctx.closePath();
        ctx.fillStyle = seg.color;
        ctx.fill();
        startAng += slice;
      });
      // Center text
      ctx.fillStyle = c.ink;
      ctx.font = '800 26px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('100%', cx, cy - 8);
      ctx.fillStyle = c.muted;
      ctx.font = '500 11px Inter, sans-serif';
      ctx.fillText('BFSI Coverage', cx, cy + 16);
    };

    if (instant || prefersReducedMotion) {
      renderFrame(1);
    } else {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 900);
        renderFrame(1 - Math.pow(1 - t, 3));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    document.getElementById('donutLegend').innerHTML = donutData.map(d => `
      <div class="d-leg-row">
        <span class="d-leg-left"><i class="swatch" style="background:${d.color}"></i>${d.label}</span>
        <strong class="mono">${d.pct}%</strong>
      </div>
    `).join('');
  };

  // ---------- Chart 5: Automation Turnaround Curve ----------
  const drawAutomation = (instant = false) => {
    const canvas = document.getElementById('automationChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const c = palette();
    const W = canvas.width, H = canvas.height;
    const padL = 46, padR = 24, padT = 26, padB = 40;
    const cw = W - padL - padR, ch = H - padT - padB;
    const labels = ['Cycle 1', 'Cycle 2', 'Cycle 3', 'Cycle 4', 'Cycle 5', 'Cycle 6'];
    const manual = [16, 15.5, 16, 15.8, 16.2, 16];
    const auto = [14, 9.5, 6.2, 4.8, 4.2, 3.8];

    const renderFrame = (progress) => {
      ctx.clearRect(0, 0, W, H);
      [0, 5, 10, 15, 20].forEach(v => {
        const y = padT + ch - (v / 20) * ch;
        ctx.beginPath();
        ctx.moveTo(padL, y); ctx.lineTo(W - padR, y);
        ctx.strokeStyle = c.grid; ctx.stroke();
        ctx.fillStyle = c.muted;
        ctx.font = '11px JetBrains Mono, monospace';
        ctx.textAlign = 'right';
        ctx.fillText(v + 'h', padL - 8, y + 4);
      });

      const drawLine = (vals, color, dash = []) => {
        ctx.save();
        ctx.setLineDash(dash);
        ctx.beginPath();
        const maxIdx = (vals.length - 1) * progress;
        vals.forEach((v, i) => {
          if (i > Math.ceil(maxIdx)) return;
          const x = padL + (i / (vals.length - 1)) * cw;
          const y = padT + ch - (v / 20) * ch;
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        });
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.8;
        ctx.stroke();
        ctx.restore();
      };

      drawLine(manual, c.muted, [5, 5]);
      drawLine(auto, c.amber);

      ctx.fillStyle = c.muted;
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'center';
      labels.forEach((l, i) => {
        ctx.fillText(l, padL + (i / (labels.length - 1)) * cw, H - 14);
      });

      ctx.textAlign = 'left';
      ctx.fillStyle = c.muted;
      ctx.fillText('-- Manual (~16h)', padL, 14);
      ctx.fillStyle = c.amber;
      ctx.fillText('— PySpark/OneTru Automated (10+ hrs saved)', padL + 120, 14);
    };

    if (instant || prefersReducedMotion) {
      renderFrame(1);
    } else {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 1000);
        renderFrame(1 - Math.pow(1 - t, 3));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  };

  // ---------- Skill Bars ----------
  const skillsData = [
    { name: 'SQL & Hive Data Querying', pct: 95 },
    { name: 'Credit Bureau & Risk Analytics', pct: 94 },
    { name: 'Power BI & Tableau Dashboards', pct: 92 },
    { name: 'PySpark & Automated ETL Pipelines', pct: 88 },
    { name: 'Python & Analytics Automation', pct: 85 },
    { name: 'Fraud Analytics & Behavioral Signals', pct: 86 },
    { name: 'SAS Enterprise Guide & SAS E-Miner', pct: 82 },
    { name: 'BRD / FRD & Stakeholder Advisory', pct: 90 },
  ];

  const renderSkillBars = (instant = false) => {
    const el = document.getElementById('skillBars');
    if (!el) return;
    el.innerHTML = skillsData.map(s => `
      <div class="sbar-row">
        <div class="sbar-top"><span>${s.name}</span><span>${s.pct}%</span></div>
        <div class="sbar-track"><div class="sbar-fill" data-pct="${s.pct}"></div></div>
      </div>
    `).join('');
    el.querySelectorAll('.sbar-fill').forEach(bar => {
      if (instant || prefersReducedMotion) {
        bar.style.width = bar.dataset.pct + '%';
      } else {
        requestAnimationFrame(() => requestAnimationFrame(() => {
          bar.style.width = bar.dataset.pct + '%';
        }));
      }
    });
  };

  const redrawAllCharts = (instant = false) => {
    drawRadar(instant);
    drawImpact(instant);
    drawDonut(instant);
    drawAutomation(instant);
    renderSkillBars(instant);
  };

  // ---------- Dashboard Tabs ----------
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      tabPanels.forEach(p => p.classList.toggle('active', p.id === 'tab-' + target));
      if (target === 'overview') { drawRadar(false); drawImpact(false); }
      if (target === 'risk') { drawDonut(false); drawAutomation(false); }
      if (target === 'stack') { renderSkillBars(false); }
    });
  });

  // ---------- Experience Filter ----------
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('#experienceList .exp-item').forEach(item => {
        item.classList.toggle('hidden', f !== 'all' && item.dataset.company !== f);
      });
    });
  });

  // ---------- Case Study Modal ----------
  const caseDetails = {
    ensemblex: {
      kicker: 'CASE_01 · AXIS BANK · CREDIT UNDERWRITING',
      title: 'Credit Line Assignment — ENSEMBLEX Model',
      challenge: 'Optimize New-to-Bank (NTB) credit card credit line assignment to balance spend growth, risk-adjusted returns, and expected credit losses.',
      approach: 'Supported ensemble modeling combining Logistic Regression and Decision Trees using SAS E-Miner under the ENSEMBLEX framework, backed by Python and SQL feature preparation.',
      outcome: 'Enabled data-driven underwriting decisions, stronger risk-adjusted returns, and Expected Credit Loss (ECL) estimation through disciplined credit scoring analytics.',
      stack: 'SAS E-Miner · Python · SQL · Credit Scoring · ECL'
    },
    sme: {
      kicker: 'CASE_02 · TRANSUNION CIBIL · COMMERCIAL BUREAU',
      title: 'SME & MSME Credit Analysis — Bureau Data Insights',
      challenge: 'Partner lending institutions needed sharper visibility into commercial credit behavior, inquiry velocity, and delinquency patterns across SME/MSME segments.',
      approach: 'Analyzed large-scale commercial credit bureau datasets using PySpark and SQL, packaging benchmarks into interactive Power BI dashboards and market intelligence decks.',
      outcome: 'Delivered comprehensive SME/MSME insights that enabled a 10% improvement in risk monitoring for partner lenders while supporting portfolio expansion.',
      stack: 'PySpark · SQL · Power BI · Commercial Bureau · RBI/FCRA'
    },
    fraud: {
      kicker: 'CASE_03 · AXIS BANK · ACQUISITION & RISK',
      title: 'Customer Journey Analysis & Fraud Detection',
      challenge: 'Improve credit card acquisition conversion rates across digital segments while preventing fraudulent onboarding and suspicious card misuse.',
      approach: 'Combined end-to-end funnel analysis and behavioral segmentation with rule-based early-warning fraud checkpoints implemented across Python, SQL, SAS, and Tableau.',
      outcome: 'Achieved 12% YoY improvement in acquisition conversion rates while strengthening onboarding controls to curb fraudulent applications.',
      stack: 'Python · SQL · SAS · Tableau · Behavioral Fraud Rules'
    }
  };

  const modal = document.getElementById('projectModal');
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const openModal = (key) => {
    const d = caseDetails[key];
    if (!d) return;
    modalKicker.textContent = d.kicker;
    modalTitle.textContent = d.title;
    modalBody.innerHTML = `
      <div><h4>Business Challenge</h4><p>${d.challenge}</p></div>
      <div><h4>Analytics Approach</h4><p>${d.approach}</p></div>
      <div><h4>Measured Outcome</h4><p><strong>${d.outcome}</strong></p></div>
      <div><h4>Tools &amp; Domain</h4><p class="mono" style="font-size:12px;">${d.stack}</p></div>
    `;
    modal.hidden = false;
  };
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.project));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(card.dataset.project); } });
  });
  document.getElementById('modalClose').addEventListener('click', () => modal.hidden = true);
  modal.addEventListener('click', e => { if (e.target === modal) modal.hidden = true; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.hidden = true; });

  // ---------- Copy Email Toast ----------
  const copyBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    toast.hidden = false;
    setTimeout(() => { toast.hidden = true; }, 2400);
  });

  // ---------- Intersection Observer Reveal & Lazy Chart Trigger ----------
  let chartsDrawn = false;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('visible');

      el.querySelectorAll('.counter').forEach(animateCounter);
      el.querySelectorAll('.spark-path').forEach(p => {
        if (!prefersReducedMotion) {
          p.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(0.22,1,0.36,1)';
          p.style.strokeDashoffset = '0';
        }
      });
      el.querySelectorAll('.gantt-bar').forEach((b, idx) => {
        setTimeout(() => b.classList.add('animate'), idx * 120);
      });

      if (el.closest('#dashboard') && !chartsDrawn) {
        chartsDrawn = true;
        drawRadar(false);
        drawImpact(false);
      }
      io.unobserve(el);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Initial static render so canvas never looks blank before scroll
  drawRadar(true);
  drawImpact(true);
  drawDonut(true);
  drawAutomation(true);
  renderSkillBars(true);
})();
