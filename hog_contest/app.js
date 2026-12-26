(function () {
  const GOAL = 50;
  let dpData = null;
  let activeMode = 'dice'; // 'dice' | 'winrate'
  let pinnedCell = { row: 0, col: 0 };
  let hoverCell = null;

  // Language switcher
  const langButtons = document.querySelectorAll('.lang-btn');
  function setLang(lang) {
    document.body.dataset.lang = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hant';
    langButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.setLang === lang));
    try { localStorage.setItem('site_lang', lang); } catch (_) {}
    if (dpData) updateLegend();
  }
  langButtons.forEach(btn => btn.addEventListener('click', () => setLang(btn.dataset.setLang)));
  try {
    const saved = localStorage.getItem('site_lang');
    if (saved && ['both', 'zh', 'en'].includes(saved)) setLang(saved);
  } catch (_) {}

  // Hog helpers for inspector
  function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) {
      if (n % i === 0) return false;
    }
    return true;
  }

  function numFactors(n) {
    let c = 0;
    for (let i = 1; i * i <= n; i++) {
      if (n % i === 0) c += (i * i === n) ? 1 : 2;
    }
    return c;
  }

  function susPoints(score) {
    if (numFactors(score) === 3 || numFactors(score) === 4) {
      let p = score + 1;
      while (!isPrime(p)) p++;
      return p;
    }
    return score;
  }

  function boarBrawl(me, opp) {
    return Math.max(1, 3 * Math.abs((Math.floor(opp / 10) % 10) - (me % 10)));
  }

  // Color ramps matching Google Sheets description
  function lerp(a, b, t) {
    return Math.round(a + (b - a) * t);
  }

  function rampRGB(stops, t) {
    const clamped = Math.max(0, Math.min(1, t));
    const scaled = clamped * (stops.length - 1);
    const idx = Math.min(Math.floor(scaled), stops.length - 2);
    const frac = scaled - idx;
    const c1 = stops[idx];
    const c2 = stops[idx + 1];
    return `rgb(${lerp(c1[0], c2[0], frac)}, ${lerp(c1[1], c2[1], frac)}, ${lerp(c1[2], c2[2], frac)})`;
  }

  // Blue -> Yellow -> Red for dice (0..10)
  const DICE_STOPS = [
    [59, 130, 246],   // blue (#3b82f6)
    [250, 204, 21],   // yellow (#facc15)
    [220, 38, 38]     // red (#dc2626)
  ];

  // Red -> Yellow -> Green for win rate (0..100%)
  const WR_STOPS = [
    [220, 38, 38],    // red (#dc2626)
    [250, 204, 21],   // yellow (#facc15)
    [22, 163, 74]     // green (#16a34a)
  ];

  const canvas = document.getElementById('heatmap-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const tabDice = document.getElementById('tab-dice');
  const tabWinrate = document.getElementById('tab-winrate');
  const legendGrad = document.getElementById('legend-gradient');
  const legendMin = document.getElementById('legend-min');
  const legendMid = document.getElementById('legend-mid');
  const legendMax = document.getElementById('legend-max');
  const axisXLabel = document.getElementById('axis-x-label');
  const axisYLabel = document.getElementById('axis-y-label');

  function updateLegend() {
    if (activeMode === 'dice') {
      legendGrad.style.background = 'linear-gradient(90deg, rgb(59,130,246), rgb(250,204,21), rgb(220,38,38))';
      legendMin.textContent = '0 (Boar Brawl)';
      legendMid.textContent = '5';
      legendMax.textContent = '10 dice';
      axisYLabel.textContent = 'Y: My Score (0–49)';
      axisXLabel.textContent = 'X: Opponent Score (0–49)';
    } else {
      legendGrad.style.background = 'linear-gradient(90deg, rgb(220,38,38), rgb(250,204,21), rgb(22,163,74))';
      legendMin.textContent = '0.0%';
      legendMid.textContent = '50.0%';
      legendMax.textContent = '100.0%';
      axisYLabel.textContent = 'Y: Opponent Score (0–49)';
      axisXLabel.textContent = 'X: My Score (0–49)';
    }
  }

  function renderHeatmap() {
    if (!dpData || !ctx) return;
    const size = canvas.width;
    const cell = size / GOAL;

    ctx.clearRect(0, 0, size, size);

    for (let r = 0; r < GOAL; r++) {
      for (let c = 0; c < GOAL; c++) {
        if (activeMode === 'dice') {
          const val = dpData.my_turn_dice[r][c];
          ctx.fillStyle = rampRGB(DICE_STOPS, val / 10);
        } else {
          const wr = dpData.opp_turn_wr[r][c];
          ctx.fillStyle = rampRGB(WR_STOPS, wr / 100);
        }
        ctx.fillRect(Math.floor(c * cell), Math.floor(r * cell), Math.ceil(cell), Math.ceil(cell));
      }
    }

    // Highlight pinned/hover cell
    const target = hoverCell || pinnedCell;
    if (target) {
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 2;
      ctx.strokeRect(target.col * cell + 1, target.row * cell + 1, cell - 2, cell - 2);
    }
  }

  function updateInspector(cell) {
    if (!dpData || !cell) return;
    const elState = document.getElementById('insp-state');
    const elDice = document.getElementById('insp-dice');
    const elWr = document.getElementById('insp-wr');
    const elBoar = document.getElementById('insp-boar');
    const elSus = document.getElementById('insp-sus');

    let me, opp;
    if (activeMode === 'dice') {
      me = cell.row;
      opp = cell.col;
    } else {
      opp = cell.row;
      me = cell.col;
    }

    const optDice = dpData.my_turn_dice[me][opp];
    const oppTurnWr = dpData.opp_turn_wr[opp][me];
    const bb = boarBrawl(me, opp);
    const afterBb = susPoints(me + bb);
    const sowScore = susPoints(me + 1);

    elState.textContent = `(${me}, ${opp})`;
    elDice.textContent = optDice === 0 ? '0 (Boar Brawl)' : `${optDice} dice`;
    elWr.textContent = `${oppTurnWr.toFixed(2)}%`;
    elBoar.textContent = `+${bb} → ${me + bb}` + (afterBb !== me + bb ? ` (Sus → ${afterBb})` : '');
    elSus.textContent = sowScore !== me + 1 ? `${me + 1} → ${sowScore}` : `${me + 1} (no jump)`;
  }

  function getCellFromEvent(e) {
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const col = Math.max(0, Math.min(GOAL - 1, Math.floor(x * GOAL)));
    const row = Math.max(0, Math.min(GOAL - 1, Math.floor(y * GOAL)));
    return { row, col };
  }

  if (canvas) {
    canvas.addEventListener('mousemove', (e) => {
      hoverCell = getCellFromEvent(e);
      updateInspector(hoverCell);
      renderHeatmap();
    });
    canvas.addEventListener('mouseleave', () => {
      hoverCell = null;
      updateInspector(pinnedCell);
      renderHeatmap();
    });
    canvas.addEventListener('click', (e) => {
      pinnedCell = getCellFromEvent(e);
      updateInspector(pinnedCell);
      renderHeatmap();
    });
  }

  if (tabDice && tabWinrate) {
    tabDice.addEventListener('click', () => {
      activeMode = 'dice';
      tabDice.classList.add('active');
      tabWinrate.classList.remove('active');
      updateLegend();
      updateInspector(pinnedCell);
      renderHeatmap();
    });
    tabWinrate.addEventListener('click', () => {
      activeMode = 'winrate';
      tabWinrate.classList.add('active');
      tabDice.classList.remove('active');
      updateLegend();
      updateInspector(pinnedCell);
      renderHeatmap();
    });
  }

  // Toggle embedded Google Sheet preview
  const toggleSheetBtn = document.getElementById('btn-toggle-sheet');
  const sheetEmbed = document.getElementById('sheet-embed-wrap');
  if (toggleSheetBtn && sheetEmbed) {
    toggleSheetBtn.addEventListener('click', () => {
      const isHidden = sheetEmbed.classList.contains('hidden');
      if (isHidden) {
        sheetEmbed.classList.remove('hidden');
        const iframe = sheetEmbed.querySelector('iframe');
        if (iframe && !iframe.src) {
          iframe.src = iframe.dataset.src;
        }
      } else {
        sheetEmbed.classList.add('hidden');
      }
    });
  }

  // Fetch exact 50x50 DP data
  fetch('./dp_data.json')
    .then(r => {
      if (!r.ok) throw new Error('Failed to load dp_data.json');
      return r.json();
    })
    .then(data => {
      dpData = data;
      updateLegend();
      updateInspector(pinnedCell);
      renderHeatmap();
    })
    .catch(err => {
      console.error(err);
      const hint = document.getElementById('inspector-hint');
      if (hint) hint.textContent = '無法載入 dp_data.json，請確認透過 HTTP 伺服器開啟頁面。';
    });
})();
