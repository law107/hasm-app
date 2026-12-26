// ==================== STATE & DEFAULT DATA ====================
    const STORAGE_KEY = 'hasm_mobile_prototype_v1';

    const DEFAULT_LOGS = [
      {
        id: 'l1',
        type: 'compare',
        title: 'مراجعة العرض التقديمي قبل الراحة',
        detail: 'تفوّق على التأجيل بنسبة 68% مقابل 32%',
        time: 'اليوم · 10:20 ص',
        isToday: true,
        rating: 'good'
      },
      {
        id: 'l2',
        type: 'spark',
        title: 'كسر خمول: ترتيب المكتب',
        detail: 'أنجزت 3 خطوات مصغّرة خلال 2 د',
        time: 'اليوم · 09:05 ص',
        isToday: true,
        rating: null
      },
      {
        id: 'l3',
        type: 'wheel',
        title: 'قرعة الغداء: شاورما',
        detail: 'من بين 5 خيارات',
        time: 'أمس · 02:15 م',
        isToday: false,
        rating: 'good'
      },
      {
        id: 'l4',
        type: 'coin',
        title: 'اختبار الحدس: المشي 20 دقيقة',
        detail: 'أظهر شعورك أنك تميل فعلاً للخروج',
        time: 'أمس · 06:40 م',
        isToday: false,
        rating: null
      }
    ];

    const ENERGY_SUGGESTIONS = {
      high: [
        { title: 'ابدأ أصعب مهمة مؤجلة', desc: 'طاقتك ممتازة الآن — استثمرها لـ 10 دقائق فقط في المهمة الأهم.', task: 'شغل متراكم', sec: 600, label: '10 د' },
        { title: 'حسم قرار كنت تؤجّله', desc: 'صفاء ذهنك الآن مثالي للمقارنة بين خيارين مهمين.', task: 'مراجعة قرار مهم', sec: 300, label: '5 د' }
      ],
      mid: [
        { title: 'رتّب خطوتك القادمة بهدوء', desc: 'اختر مهمة بسيطة من قائمتك وامنحها 5 دقائق بدون تشتيت.', task: 'ترتيب الغرفة', sec: 300, label: '5 د' },
        { title: 'أنهِ رسالة أو أمراً معلقاً', desc: 'إنجاز أمر صغير متأخر يعيد لك الشعور بالسيطرة فوراً.', task: 'رد على رسالة', sec: 120, label: '2 د' }
      ],
      low: [
        { title: 'اشرب كوب ماء ومدّد كتفيك', desc: 'لا تضغط على نفسك اليوم. 30 ثانية حركة لطيفة تكفي للبداية.', task: 'تمرين خفيف', sec: 30, label: '30 ث' },
        { title: 'افتح المهمة واقرأ أول سطر فقط', desc: 'بدون إلزام بالتكملة — مجرد فتحها يكسر حاجز المقاومة.', task: 'المذاكرة', sec: 120, label: '2 د' }
      ]
    };

    const COMPARE_PRESETS = {
      work: {
        a: 'أنجز المهمة الآن',
        b: 'أرتاح وأؤجلها',
        scores: { benefit: [5, 2], ease: [2, 5], mood: [3, 4], regret: [5, 2] }
      },
      food: {
        a: 'أطبخ وجبة بالبيت',
        b: 'أطلب من مطعم',
        scores: { benefit: [5, 2], ease: [2, 5], mood: [3, 4], regret: [4, 3] }
      },
      buy: {
        a: 'أشتريه الآن',
        b: 'أنتظر أسبوعاً وأوفّر',
        scores: { benefit: [3, 4], ease: [4, 3], mood: [5, 3], regret: [2, 5] }
      },
      out: {
        a: 'أطلع مع الأصدقاء',
        b: 'أبقى أرتاح بالبيت',
        scores: { benefit: [4, 3], ease: [3, 5], mood: [4, 4], regret: [4, 3] }
      }
    };

    const CRITERIA_META = [
      { key: 'benefit', label: 'الأهمية والفائدة لاحقاً' },
      { key: 'ease', label: 'السهولة وقلة الجهد' },
      { key: 'mood', label: 'المتعة والراحة الآن' },
      { key: 'regret', label: 'أقل ندماً بعد أسبوع' }
    ];

    const WHEEL_PRESETS = {
      food: ['كبسة', 'شاورما', 'برغر', 'باستا', 'سلطة'],
      free: ['مشي قصير', 'قراءة 10 ص', 'مكالمة صديق', 'قهوة هادئة', 'فيلم قصير'],
      focus: ['إغلاق الإشعارات', 'كتابة 3 مهام', 'ترتيب المكتب', 'شرب ماء', 'بدء مؤقت 2د']
    };

    const TASK_BREAKDOWNS = {
      'ترتيب الغرفة': ['التقط 3 أشياء من الأرض وضعها في مكانها', 'عدّل الغطاء والوسادة فقط', 'خذ نفساً وقرّر إن كنت تبي تكمل'],
      'المذاكرة': ['افتح الكتاب أو الملف على الصفحة المطلوبة', 'اقرأ العناوين الرئيسية فقط لدقيقتين', 'لخّص فكرة واحدة في سطر'],
      'تمرين خفيف': ['البس الحذاء أو قف في مساحة واسعة', 'حرك كتفيك ورقبتك 30 ثانية', 'نفّذ 5 حركات بسيطة بدون سرعة'],
      'رد على رسالة': ['افتح المحادثة واقرأها بهدوء', 'اكتب مسودة قصيرة من جملة واحدة', 'اضغط إرسال وأغلق الهاتف'],
      'شغل متراكم': ['اختر ملفاً واحداً صغيراً فقط', 'افتحه وحدد أول تعديل بسيط', 'نفّذ التعديل وتوقف لو أردت']
    };

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.logs)) return parsed;
        }
      } catch (e) {}
      return {
        energy: 'mid',
        streak: 4,
        suggestionIdx: 0,
        logs: JSON.parse(JSON.stringify(DEFAULT_LOGS)),
        wheelOptions: [...WHEEL_PRESETS.food],
        weeklyBars: [2, 1, 3, 2, 1, 2, 2]
      };
    }

    let state = loadState();
    let activeScreen = 'home';
    let decideMode = 'compare';
    let activeLogFilter = 'all';

    // Compare scores
    let scores = {
      benefit: [5, 2],
      ease: [2, 5],
      mood: [3, 4],
      regret: [5, 2]
    };

    // Wheel state
    let wheelRotation = 0;
    let isSpinning = false;
    let lastWheelWinner = null;

    // Coin state
    let coinRotation = 0;
    let coinResultSide = null; // 'a' | 'b'
    let gutPicked = null;

    // Timer state
    let timerDuration = 120;
    let timerRemaining = 120;
    let timerInterval = null;
    let isTimerRunning = false;

    // Breathing state
    let breathInterval = null;
    let breathRunning = false;

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
    }

    // ==================== UTILITIES ====================
    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.remove('hidden');
      t.classList.remove('toast-anim');
      void t.offsetWidth;
      t.classList.add('toast-anim');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => {
        t.classList.add('hidden');
      }, 2200);
    }

    function updateClock() {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      document.getElementById('status-clock').textContent = `${h}:${m}`;

      const hour = now.getHours();
      const g = hour < 12 ? 'صباح الخير والوضوح' : hour < 18 ? 'مساء النشاط' : 'مساء هادئ';
      document.getElementById('greeting-text').textContent = g;
    }

    function formatTimeNow() {
      const now = new Date();
      let h = now.getHours();
      const m = String(now.getMinutes()).padStart(2, '0');
      const suffix = h < 12 ? 'ص' : 'م';
      h = h % 12 || 12;
      return `اليوم · ${h}:${m} ${suffix}`;
    }

    function addLogEntry(type, title, detail) {
      state.logs.unshift({
        id: 'l' + Date.now(),
        type,
        title,
        detail,
        time: formatTimeNow(),
        isToday: true,
        rating: null
      });
      state.weeklyBars[6] = (state.weeklyBars[6] || 0) + 1;
      saveState();
      renderHomeStats();
      renderLog();
    }

    function fireMiniConfetti(containerEl) {
      const rect = containerEl.getBoundingClientRect();
      const colors = ['#06b6d4', '#f97316', '#10b981', '#f43f5e', '#fbbf24', '#2563eb'];
      for (let i = 0; i < 14; i++) {
        const dot = document.createElement('span');
        dot.className = 'confetti-dot';
        const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.3;
        const dist = 48 + Math.random() * 52;
        dot.style.left = (rect.width / 2) + 'px';
        dot.style.top = (rect.height / 2) + 'px';
        dot.style.background = colors[i % colors.length];
        dot.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
        dot.style.setProperty('--ty', `${Math.sin(angle) * dist - 14}px`);
        containerEl.appendChild(dot);
        setTimeout(() => dot.remove(), 800);
      }
    }

    // ==================== NAVIGATION ====================
    function switchScreen(name) {
      activeScreen = name;
      ['home', 'decide', 'alarm', 'spark', 'log'].forEach(s => {
        const el = document.getElementById(`screen-${s}`);
        if (!el) return;
        if (s === name) {
          el.classList.remove('hidden');
          el.classList.remove('screen-enter');
          void el.offsetWidth;
          el.classList.add('screen-enter');
        } else {
          el.classList.add('hidden');
        }
      });

      // Bottom nav highlight
      document.querySelectorAll('.bottom-nav-btn').forEach(btn => {
        const active = btn.dataset.nav === name;
        btn.classList.toggle('text-[var(--primary)]', active);
        btn.classList.toggle('tint-primary', active);
        btn.classList.toggle('text-[var(--muted-foreground)]', !active);
      });

      // Desktop nav highlight
      document.querySelectorAll('.desk-nav-btn').forEach(btn => {
        const active = btn.dataset.nav === name;
        btn.classList.toggle('bg-[var(--card)]', active);
        btn.classList.toggle('border-[var(--border)]', active);
        btn.classList.toggle('border-transparent', !active);
        const icon = btn.querySelector('.desk-icon');
        if (icon) {
          icon.classList.toggle('bg-[var(--primary)]', active);
          icon.classList.toggle('text-[var(--primary-foreground)]', active);
          icon.classList.toggle('bg-[var(--secondary)]', !active);
          icon.classList.toggle('text-[var(--foreground)]', !active);
        }
      });

      document.getElementById('app-viewport').scrollTop = 0;

      if (name === 'log') renderLog();
      if (name === 'home') { renderHomeStats(); renderDailyChallenge(); }
      if (name === 'alarm') renderAlarms();
    }

    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => switchScreen(btn.dataset.nav));
    });

    document.querySelectorAll('.quick-action').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.goto;
        if (target === 'decide' && btn.dataset.decideMode) {
          setDecideMode(btn.dataset.decideMode);
        }
        switchScreen(target);
      });
    });

    document.getElementById('home-streak-pill').addEventListener('click', () => switchScreen('log'));

    // ==================== SCREEN 1: HOME ====================
    function renderEnergyUI() {
      const labels = { high: 'مناسب لطاقة عالية', mid: 'مناسب لطاقة متوسطة', low: 'لطيف على طاقة منخفضة' };
      document.querySelectorAll('.energy-btn').forEach(btn => {
        const active = btn.dataset.energy === state.energy;
        btn.classList.toggle('border-[var(--primary)]', active);
        btn.classList.toggle('tint-primary', active);
        btn.classList.toggle('text-[var(--primary)]', active);
        btn.classList.toggle('bg-[var(--background)]', !active);
        btn.classList.toggle('border-[var(--border)]', !active);
      });

      const list = ENERGY_SUGGESTIONS[state.energy] || ENERGY_SUGGESTIONS.mid;
      const item = list[state.suggestionIdx % list.length];
      document.getElementById('hero-badge').textContent = labels[state.energy];
      document.getElementById('hero-duration').textContent = item.label;
      document.getElementById('hero-title').textContent = item.title;
      document.getElementById('hero-desc').textContent = item.desc;
    }

    function renderHomeStats() {
      document.getElementById('home-streak-num').textContent = state.streak;
      const decisionsToday = state.logs.filter(l => l.isToday && l.type !== 'spark').length;
      const winsToday = state.logs.filter(l => l.isToday && l.type === 'spark').length;
      document.getElementById('stat-decisions-today').textContent = decisionsToday;
      document.getElementById('stat-wins-today').textContent = winsToday;
      document.getElementById('stat-total-logged').textContent = state.logs.length;
    }

    document.querySelectorAll('.energy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.energy = btn.dataset.energy;
        state.suggestionIdx = 0;
        saveState();
        renderEnergyUI();
      });
    });

    document.getElementById('hero-shuffle-btn').addEventListener('click', () => {
      state.suggestionIdx = (state.suggestionIdx + 1) % 2;
      renderEnergyUI();
    });

    document.getElementById('hero-start-btn').addEventListener('click', () => {
      const list = ENERGY_SUGGESTIONS[state.energy] || ENERGY_SUGGESTIONS.mid;
      const item = list[state.suggestionIdx % list.length];
      document.getElementById('spark-task-input').value = item.task;
      renderMicroSteps(item.task);
      setTimerDuration(item.sec);
      switchScreen('spark');
      showToast('تم تجهيز خطوتك الصغيرة');
    });

    // ==================== SCREEN 2: DECIDE ====================
    function setDecideMode(mode) {
      decideMode = mode;
      document.querySelectorAll('.dmode-tab').forEach(btn => {
        const active = btn.dataset.dmode === mode;
        btn.classList.toggle('bg-[var(--card)]', active);
        btn.classList.toggle('text-[var(--foreground)]', active);
        btn.classList.toggle('shadow-sm', active);
        btn.classList.toggle('text-[var(--muted-foreground)]', !active);
      });
      document.getElementById('decide-compare').classList.toggle('hidden', mode !== 'compare');
      document.getElementById('decide-wheel').classList.toggle('hidden', mode !== 'wheel');
      document.getElementById('decide-coin').classList.toggle('hidden', mode !== 'coin');

      if (mode === 'wheel') renderWheel();
      if (mode === 'coin') syncCoinFaces();
    }

    document.querySelectorAll('.dmode-tab').forEach(btn => {
      btn.addEventListener('click', () => setDecideMode(btn.dataset.dmode));
    });

    // --- 2A: Compare ---
    function renderCriteria() {
      const container = document.getElementById('criteria-container');
      container.innerHTML = CRITERIA_META.map(c => `
        <div class="space-y-1.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-semibold">${c.label}</span>
            <span class="text-[var(--muted-foreground)] tabular-nums">أ: ${scores[c.key][0]} · ب: ${scores[c.key][1]}</span>
          </div>
          <div class="grid grid-cols-2 gap-3 items-center">
            <div class="flex items-center gap-1.5">
              <span class="text-xs font-bold text-[var(--primary)] w-3">أ</span>
              <input data-key="${c.key}" data-side="0" type="range" min="1" max="5" value="${scores[c.key][0]}" class="app-slider w-full" />
            </div>
            <div class="flex items-center gap-1.5">
              <span class="text-xs font-bold text-[var(--muted-foreground)] w-3">ب</span>
              <input data-key="${c.key}" data-side="1" type="range" min="1" max="5" value="${scores[c.key][1]}" class="app-slider w-full" style="accent-color: var(--muted-foreground);" />
            </div>
          </div>
        </div>
      `).join('');

      container.querySelectorAll('input[type="range"]').forEach(sl => {
        sl.addEventListener('input', () => {
          const key = sl.dataset.key;
          const side = Number(sl.dataset.side);
          scores[key][side] = Number(sl.value);
          const readout = sl.closest('.space-y-1\\.5').querySelector('.tabular-nums');
          readout.textContent = `أ: ${scores[key][0]} · ب: ${scores[key][1]}`;
          updateCompareResult();
        });
      });
    }

    function updateCompareResult() {
      const optA = document.getElementById('opt-a-input').value.trim() || 'الخيار الأول';
      const optB = document.getElementById('opt-b-input').value.trim() || 'الخيار الثاني';

      let totalA = 0;
      let totalB = 0;
      let bestFactor = '';
      let bestDiff = 0;

      CRITERIA_META.forEach(c => {
        totalA += scores[c.key][0];
        totalB += scores[c.key][1];
        const diff = Math.abs(scores[c.key][0] - scores[c.key][1]);
        if (diff > bestDiff) {
          bestDiff = diff;
          bestFactor = c.label;
        }
      });

      const sum = totalA + totalB || 1;
      const pctA = Math.round((totalA / sum) * 100);
      const pctB = 100 - pctA;

      document.getElementById('compare-bar-a').style.width = `${pctA}%`;
      document.getElementById('compare-pct-a').textContent = `أ: ${pctA}%`;
      document.getElementById('compare-pct-b').textContent = `ب: ${pctB}%`;

      const badge = document.getElementById('compare-winner-badge');
      const winnerName = document.getElementById('compare-winner-name');
      const reason = document.getElementById('compare-reason');

      if (totalA === totalB) {
        badge.textContent = 'متعادلان!';
        winnerName.textContent = 'النتيجة متقاربة جداً';
        reason.textContent = 'جرّب «اختبار الحدس» أو القرعة الفورية لحسم التعادل خلال ثوانٍ.';
      } else if (totalA > totalB) {
        badge.textContent = 'خيار (أ) يتقدّم';
        winnerName.textContent = optA;
        reason.textContent = `أبرز نقطة تفوّق: «${bestFactor}».`;
      } else {
        badge.textContent = 'خيار (ب) يتقدّم';
        winnerName.textContent = optB;
        reason.textContent = `أبرز نقطة تفوّق: «${bestFactor}».`;
      }
    }

    document.getElementById('opt-a-input').addEventListener('input', updateCompareResult);
    document.getElementById('opt-b-input').addEventListener('input', updateCompareResult);

    document.querySelectorAll('.compare-preset').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = COMPARE_PRESETS[btn.dataset.preset];
        document.getElementById('opt-a-input').value = p.a;
        document.getElementById('opt-b-input').value = p.b;
        scores = JSON.parse(JSON.stringify(p.scores));
        renderCriteria();
        updateCompareResult();
      });
    });

    document.getElementById('save-compare-btn').addEventListener('click', () => {
      const optA = document.getElementById('opt-a-input').value.trim() || 'الخيار الأول';
      const optB = document.getElementById('opt-b-input').value.trim() || 'الخيار الثاني';
      let totalA = 0, totalB = 0;
      CRITERIA_META.forEach(c => { totalA += scores[c.key][0]; totalB += scores[c.key][1]; });
      const sum = totalA + totalB || 1;
      const pctA = Math.round((totalA / sum) * 100);
      const pctB = 100 - pctA;
      const winner = totalA >= totalB ? optA : optB;
      const detail = totalA === totalB ? `تعادل بين «${optA}» و«${optB}»` : `تفوّق بنسبة ${Math.max(pctA, pctB)}% مقابل ${Math.min(pctA, pctB)}%`;
      addLogEntry('compare', winner, detail);
      fireMiniConfetti(document.getElementById('compare-result-card'));
      showToast('تم حفظ قرارك في السجل ✓');
    });

    // --- 2B: Spinning Wheel ---
    const WHEEL_PALETTE = [
      '#06b6d4',
      '#f97316',
      '#10b981',
      '#f43f5e',
      '#f59e0b',
      '#2563eb',
      '#ec4899',
      '#14b8a6'
    ];

    function renderWheel() {
      const opts = state.wheelOptions;
      document.getElementById('wheel-count').textContent = opts.length;

      // Render SVG slices
      const rotor = document.getElementById('wheel-rotor');
      const cx = 120, cy = 120, r = 112;
      const n = opts.length;
      const angleStep = 360 / n;

      let markup = '';
      opts.forEach((label, i) => {
        const startAngle = (i * angleStep - 90) * Math.PI / 180;
        const endAngle = ((i + 1) * angleStep - 90) * Math.PI / 180;
        const x1 = cx + r * Math.cos(startAngle);
        const y1 = cy + r * Math.sin(startAngle);
        const x2 = cx + r * Math.cos(endAngle);
        const y2 = cy + r * Math.sin(endAngle);
        const largeArc = angleStep > 180 ? 1 : 0;

        const d = `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
        const fill = WHEEL_PALETTE[i % WHEEL_PALETTE.length];

        const midAngle = i * angleStep + angleStep / 2 - 90;
        const textR = r * 0.63;
        const tx = cx + textR * Math.cos(midAngle * Math.PI / 180);
        const ty = cy + textR * Math.sin(midAngle * Math.PI / 180);
        const shortLabel = label.length > 10 ? label.slice(0, 9) + '…' : label;

        markup += `<path d="${d}" fill="${fill}" stroke="var(--card)" stroke-width="2.5" />`;
        markup += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="#ffffff" stroke="rgba(0,0,0,0.32)" stroke-width="2.5" paint-order="stroke" font-size="12" font-weight="700" text-anchor="middle" dominant-baseline="central" transform="rotate(${midAngle + 90}, ${tx.toFixed(1)}, ${ty.toFixed(1)})">${shortLabel}</text>`;
      });

      rotor.innerHTML = markup;
      rotor.style.transform = `rotate(${wheelRotation}deg)`;

      // Chips
      const chipsEl = document.getElementById('wheel-chips');
      chipsEl.innerHTML = opts.map((label, i) => `
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--card)] border border-[var(--border)] text-xs font-medium">
          ${label}
          ${opts.length > 2 ? `<button data-wdel="${i}" class="text-[var(--muted-foreground)] hover:text-[var(--error)] font-bold cursor-pointer leading-none">×</button>` : ''}
        </span>
      `).join('');

      chipsEl.querySelectorAll('[data-wdel]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (state.wheelOptions.length <= 2) return;
          state.wheelOptions.splice(Number(btn.dataset.wdel), 1);
          saveState();
          renderWheel();
        });
      });
    }

    function spinWheel() {
      if (isSpinning || state.wheelOptions.length < 2) return;
      isSpinning = true;
      document.getElementById('wheel-result-box').classList.add('hidden');
      const spinBtn = document.getElementById('spin-btn');
      spinBtn.disabled = true;
      spinBtn.textContent = 'جاري الاختيار...';

      const n = state.wheelOptions.length;
      const winIndex = Math.floor(Math.random() * n);
      const sliceAngle = 360 / n;
      // Target angle so winning slice center aligns under top pointer (-90deg / 0deg relative)
      const sliceCenter = winIndex * sliceAngle + sliceAngle / 2;
      const currentMod = ((wheelRotation % 360) + 360) % 360;
      const targetMod = (360 - sliceCenter) % 360;
      const delta = (targetMod - currentMod + 360) % 360;
      const extraSpins = 360 * (4 + Math.floor(Math.random() * 2));
      wheelRotation += extraSpins + delta;

      const rotor = document.getElementById('wheel-rotor');
      rotor.style.transform = `rotate(${wheelRotation}deg)`;

      setTimeout(() => {
        isSpinning = false;
        lastWheelWinner = state.wheelOptions[winIndex];
        spinBtn.disabled = false;
        spinBtn.textContent = 'أدر العجلة مجدداً';
        document.getElementById('wheel-winner-text').textContent = lastWheelWinner;
        const box = document.getElementById('wheel-result-box');
        box.classList.remove('hidden');
        fireMiniConfetti(box);
      }, 4100);
    }

    document.getElementById('spin-btn').addEventListener('click', spinWheel);
    document.getElementById('wheel-respin-btn').addEventListener('click', spinWheel);

    document.getElementById('wheel-save-btn').addEventListener('click', () => {
      if (!lastWheelWinner) return;
      addLogEntry('wheel', `قرعة: ${lastWheelWinner}`, `من بين ${state.wheelOptions.length} خيارات`);
      showToast('تم اعتماد نتيجة القرعة ✓');
    });

    document.getElementById('wheel-add-btn').addEventListener('click', () => {
      const inp = document.getElementById('wheel-new-opt');
      const val = inp.value.trim();
      if (!val) return;
      if (state.wheelOptions.length >= 8) {
        showToast('الحد الأقصى 8 خيارات');
        return;
      }
      state.wheelOptions.push(val);
      inp.value = '';
      saveState();
      renderWheel();
    });

    document.getElementById('wheel-new-opt').addEventListener('keydown', e => {
      if (e.key === 'Enter') document.getElementById('wheel-add-btn').click();
    });

    document.querySelectorAll('.wheel-preset').forEach(btn => {
      btn.addEventListener('click', () => {
        state.wheelOptions = [...WHEEL_PRESETS[btn.dataset.wpreset]];
        document.getElementById('wheel-result-box').classList.add('hidden');
        saveState();
        renderWheel();
      });
    });

    // --- 2C: Coin Flip + Gut Check ---
    function syncCoinFaces() {
      const a = document.getElementById('coin-opt-a').value.trim() || 'الخيار أ';
      const b = document.getElementById('coin-opt-b').value.trim() || 'الخيار ب';
      document.getElementById('coin-face-a').textContent = a;
      document.getElementById('coin-face-b').textContent = b;
    }

    document.getElementById('coin-opt-a').addEventListener('input', syncCoinFaces);
    document.getElementById('coin-opt-b').addEventListener('input', syncCoinFaces);

    function flipCoin() {
      syncCoinFaces();
      const box = document.getElementById('gut-check-box');
      const finalMsg = document.getElementById('gut-final-msg');
      box.classList.add('hidden');
      finalMsg.classList.add('hidden');

      const winSide = Math.random() < 0.5 ? 'a' : 'b';
      coinResultSide = winSide;
      const baseSpins = 1080; // 3 full turns
      const nextMod = winSide === 'a' ? 0 : 180;
      const currentMod = coinRotation % 360;
      coinRotation += baseSpins + ((nextMod - currentMod + 360) % 360);

      document.getElementById('coin-body').style.transform = `rotateY(${coinRotation}deg)`;

      setTimeout(() => {
        const a = document.getElementById('coin-opt-a').value.trim() || 'الخيار أ';
        const b = document.getElementById('coin-opt-b').value.trim() || 'الخيار ب';
        document.getElementById('coin-result-label').textContent = winSide === 'a' ? a : b;
        box.classList.remove('hidden');
      }, 1150);
    }

    document.getElementById('flip-coin-btn').addEventListener('click', flipCoin);
    document.getElementById('coin-body').addEventListener('click', flipCoin);

    document.getElementById('gut-relief-btn').addEventListener('click', () => {
      const a = document.getElementById('coin-opt-a').value.trim() || 'الخيار أ';
      const b = document.getElementById('coin-opt-b').value.trim() || 'الخيار ب';
      gutPicked = coinResultSide === 'a' ? a : b;
      document.getElementById('gut-final-text').textContent = `ممتاز! شعور الراحة يؤكد أن «${gutPicked}» هو ما تريده فعلاً.`;
      document.getElementById('gut-final-msg').classList.remove('hidden');
    });

    document.getElementById('gut-disappoint-btn').addEventListener('click', () => {
      const a = document.getElementById('coin-opt-a').value.trim() || 'الخيار أ';
      const b = document.getElementById('coin-opt-b').value.trim() || 'الخيار ب';
      gutPicked = coinResultSide === 'a' ? b : a;
      document.getElementById('gut-final-text').textContent = `رائع إنك انتبهت! قلبك كان يتمناك تختار «${gutPicked}» من البداية.`;
      document.getElementById('gut-final-msg').classList.remove('hidden');
    });

    document.getElementById('gut-save-btn').addEventListener('click', () => {
      if (!gutPicked) return;
      addLogEntry('coin', `حدسك اختار: ${gutPicked}`, 'عن طريق اختبار العملة والشعور اللحظي');
      showToast('تم حفظ قرار حدسك ✓');
    });

    // ==================== SCREEN 3: SPARK (OVERCOME LAZINESS) ====================
    let microDone = [false, false, false];

    function renderMicroSteps(taskName) {
      const steps = TASK_BREAKDOWNS[taskName] || [
        `جهّز مكان أو أداة «${taskName}» فقط`,
        `نفّذ أصغر جزء ممكن لمدة دقيقتين`,
        `توقف لحظة وقِس إن كنت مستعداً للمتابعة`
      ];
      microDone = [false, false, false];
      const list = document.getElementById('micro-steps-list');
      list.innerHTML = steps.map((txt, i) => `
        <button data-mstep="${i}" class="micro-step-btn w-full flex items-center gap-2.5 p-2.5 rounded-xl bg-[var(--card)] border border-[var(--border)] text-right cursor-pointer transition active:scale-[0.99]">
          <span class="check-box w-5 h-5 rounded-md border border-[var(--border)] flex items-center justify-center shrink-0 text-[var(--primary-foreground)] transition"></span>
          <span class="step-txt text-xs font-medium leading-snug flex-1">${txt}</span>
        </button>
      `).join('');
      updateMicroProgress();

      list.querySelectorAll('.micro-step-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.mstep);
          microDone[idx] = !microDone[idx];
          const box = btn.querySelector('.check-box');
          const txt = btn.querySelector('.step-txt');
          if (microDone[idx]) {
            box.classList.add('bg-[var(--success)]', 'border-[var(--success)]');
            box.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
            txt.classList.add('line-through', 'text-[var(--muted-foreground)]');
          } else {
            box.classList.remove('bg-[var(--success)]', 'border-[var(--success)]');
            box.innerHTML = '';
            txt.classList.remove('line-through', 'text-[var(--muted-foreground)]');
          }
          updateMicroProgress();
        });
      });
    }

    function updateMicroProgress() {
      const doneCount = microDone.filter(Boolean).length;
      document.getElementById('micro-progress-label').textContent = `${doneCount}/3`;
    }

    document.getElementById('spark-break-btn').addEventListener('click', () => {
      const task = document.getElementById('spark-task-input').value.trim() || 'المهمة الحالية';
      renderMicroSteps(task);
      showToast('تم تفكيك المهمة لخطوات صغيرة');
    });

    document.querySelectorAll('.spark-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const task = btn.dataset.stask;
        document.getElementById('spark-task-input').value = task;
        renderMicroSteps(task);
      });
    });

    // Timer
    const RING_CIRCUMFERENCE = 2 * Math.PI * 76; // 477.52

    function renderTimer() {
      const m = String(Math.floor(timerRemaining / 60)).padStart(2, '0');
      const s = String(timerRemaining % 60).padStart(2, '0');
      document.getElementById('timer-display').textContent = `${m}:${s}`;
      const progress = 1 - (timerRemaining / timerDuration);
      const offset = RING_CIRCUMFERENCE * progress;
      document.getElementById('timer-ring').style.strokeDashoffset = offset.toFixed(2);

      document.querySelectorAll('.dur-btn').forEach(btn => {
        const active = Number(btn.dataset.sec) === timerDuration;
        btn.classList.toggle('bg-[var(--primary)]', active);
        btn.classList.toggle('text-[var(--primary-foreground)]', active);
        btn.classList.toggle('bg-[var(--secondary)]', !active);
        btn.classList.toggle('text-[var(--foreground)]', !active);
      });
    }

    function setTimerDuration(sec) {
      stopTimer();
      timerDuration = sec;
      timerRemaining = sec;
      document.getElementById('timer-status').textContent = 'جاهز للبداية';
      document.getElementById('timer-encouragement').textContent = 'البداية الصغيرة هي السر.. اضغط وابدأ بهدوء.';
      document.getElementById('timer-ring').style.stroke = 'var(--primary)';
      renderTimer();
    }

    function stopTimer() {
      clearInterval(timerInterval);
      isTimerRunning = false;
      document.getElementById('timer-toggle-btn').textContent = 'ابدأ المؤقت';
    }

    function completeSparkWin() {
      stopTimer();
      timerRemaining = 0;
      document.getElementById('timer-ring').style.stroke = 'var(--success)';
      document.getElementById('timer-status').textContent = 'تم الإنجاز!';
      document.getElementById('timer-encouragement').textContent = 'أحسنت! كسرت حاجز البداية بنجاح.';
      renderTimer();

      const task = document.getElementById('spark-task-input').value.trim() || 'خطوة مصغّرة';
      const durLabel = timerDuration < 60 ? `${timerDuration} ث` : `${Math.round(timerDuration / 60)} د`;
      const doneSteps = microDone.filter(Boolean).length;
      addLogEntry('spark', `كسر خمول: ${task}`, `مؤقت ${durLabel} · ${doneSteps}/3 خطوات مصغّرة`);
      fireMiniConfetti(document.getElementById('timer-card'));
      showToast('أحسنت! تم تسجيل إنجازك 🎉');
    }

    document.getElementById('timer-toggle-btn').addEventListener('click', () => {
      if (isTimerRunning) {
        stopTimer();
        document.getElementById('timer-status').textContent = 'متوقف مؤقتاً';
        return;
      }
      if (timerRemaining <= 0) timerRemaining = timerDuration;
      isTimerRunning = true;
      document.getElementById('timer-toggle-btn').textContent = 'إيقاف مؤقت';
      document.getElementById('timer-status').textContent = 'جاري التركيز';
      document.getElementById('timer-encouragement').textContent = 'ممتاز، البداية هي أصعب جزء.. وأنت بدأت فعلاً!';

      timerInterval = setInterval(() => {
        timerRemaining--;
        if (timerRemaining === Math.floor(timerDuration / 2)) {
          document.getElementById('timer-encouragement').textContent = 'وصلت للمنتصف! استمر بهدوء.';
        }
        if (timerRemaining <= 0) {
          completeSparkWin();
        } else {
          renderTimer();
        }
      }, 1000);
    });

    document.getElementById('timer-done-btn').addEventListener('click', completeSparkWin);

    document.getElementById('timer-reset-btn').addEventListener('click', () => {
      setTimerDuration(timerDuration);
    });

    document.querySelectorAll('.dur-btn').forEach(btn => {
      btn.addEventListener('click', () => setTimerDuration(Number(btn.dataset.sec)));
    });

    // Breathing Modal
    function stopBreathing() {
      clearInterval(breathInterval);
      breathRunning = false;
      const ring = document.getElementById('breath-ring');
      ring.style.transform = 'scale(1)';
      document.getElementById('breath-label').textContent = 'اضغط للبدء';
      document.getElementById('breath-start-btn').textContent = 'ابدأ التنفس';
    }

    document.getElementById('open-breath-btn').addEventListener('click', () => {
      document.getElementById('breath-modal').classList.remove('hidden');
    });

    document.getElementById('breath-close-btn').addEventListener('click', () => {
      stopBreathing();
      document.getElementById('breath-modal').classList.add('hidden');
    });

    document.getElementById('breath-start-btn').addEventListener('click', () => {
      if (breathRunning) {
        stopBreathing();
        return;
      }
      breathRunning = true;
      document.getElementById('breath-start-btn').textContent = 'إيقاف';
      const ring = document.getElementById('breath-ring');
      const label = document.getElementById('breath-label');

      const cycle = () => {
        label.textContent = 'شهيق...';
        ring.style.transform = 'scale(1.38)';
        setTimeout(() => {
          if (!breathRunning) return;
          label.textContent = 'اثبت...';
        }, 4000);
        setTimeout(() => {
          if (!breathRunning) return;
          label.textContent = 'زفير...';
          ring.style.transform = 'scale(0.92)';
        }, 6000);
      };
      cycle();
      breathInterval = setInterval(cycle, 10000);
    });

    // ==================== SCREEN 4: LOG ====================
    const TYPE_META = {
      compare: { label: 'مقارنة', bg: 'tint-sky', text: 'text-v-sky' },
      spark: { label: 'كسر خمول', bg: 'tint-success', text: 'text-[var(--success)]' },
      wheel: { label: 'قرعة', bg: 'tint-rose', text: 'text-v-rose' },
      coin: { label: 'حدس', bg: 'tint-primary', text: 'text-[var(--primary)]' },
      challenge: { label: 'تحدي اليوم', bg: 'tint-warning', text: 'text-[var(--warning)]' },
      alarm: { label: 'منبه', bg: 'tint-coral', text: 'text-v-coral' }
    };

    function renderLog() {
      document.getElementById('log-streak-badge').textContent = `${state.streak} أيام متتالية`;
      renderLevelsAndInsights();

      // Weekly bars (vibrant multi-hue rhythm)
      const days = ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'];
      const barColors = ['#38bdf8', '#34d399', '#fbbf24', '#fb7185', '#2dd4bf', '#fb923c', 'var(--v-hero-grad)'];
      const maxVal = Math.max(3, ...state.weeklyBars);
      const total = state.weeklyBars.reduce((a, b) => a + b, 0);
      document.getElementById('log-week-total').textContent = `${total} خطوة · ${state.points || 0} نقطة`;

      document.getElementById('weekly-chart').innerHTML = state.weeklyBars.map((val, i) => {
        const hPct = Math.max(20, Math.round((val / maxVal) * 100));
        const isTodayCol = i === 6;
        return `
          <div class="flex flex-col items-center justify-end gap-1.5 h-full">
            <div class="w-full rounded-lg transition-all duration-300 ${isTodayCol ? 'shadow-sm' : 'opacity-80'}" style="height: ${hPct}%; background: ${barColors[i]};"></div>
            <span class="text-xs font-semibold ${isTodayCol ? 'text-[var(--primary)]' : 'text-[var(--muted-foreground)]'}">${days[i]}</span>
          </div>
        `;
      }).join('');

      // Filters
      document.querySelectorAll('.log-filter-btn').forEach(btn => {
        const active = btn.dataset.filter === activeLogFilter;
        btn.classList.toggle('bg-[var(--primary)]', active);
        btn.classList.toggle('text-[var(--primary-foreground)]', active);
        btn.classList.toggle('bg-[var(--secondary)]', !active);
        btn.classList.toggle('text-[var(--foreground)]', !active);
      });

      const filtered = activeLogFilter === 'all'
        ? state.logs
        : state.logs.filter(l => l.type === activeLogFilter);

      const listEl = document.getElementById('log-list');
      if (filtered.length === 0) {
        listEl.innerHTML = `<div class="rounded-2xl bg-[var(--background)] border border-[var(--border)] p-6 text-center text-xs text-[var(--muted-foreground)]">لا توجد عناصر في هذا التصنيف بعد.</div>`;
        return;
      }

      listEl.innerHTML = filtered.map(item => {
        const meta = TYPE_META[item.type] || TYPE_META.compare;
        return `
          <div class="rounded-2xl bg-[var(--background)] border border-[var(--border)] p-3.5 space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div class="space-y-0.5 min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="px-2 py-0.5 rounded-full text-xs font-bold ${meta.bg} ${meta.text}">${meta.label}</span>
                  <span class="text-xs text-[var(--muted-foreground)]">${item.time}</span>
                </div>
                <div class="text-sm font-bold leading-snug pt-0.5">${item.title}</div>
                <div class="text-xs text-[var(--muted-foreground)]">${item.detail}</div>
              </div>
              <button data-del-log="${item.id}" class="text-[var(--muted-foreground)] hover:text-[var(--error)] text-sm font-bold px-1.5 cursor-pointer" title="حذف">×</button>
            </div>
            <div class="flex items-center gap-2 pt-1 border-t border-[var(--border)]">
              <button data-rate-id="${item.id}" data-rate="good" class="rate-btn flex-1 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition ${item.rating === 'good' ? 'tint-success text-[var(--success)]' : 'bg-[var(--card)] text-[var(--muted-foreground)]'}">قرار موفق</button>
              <button data-rate-id="${item.id}" data-rate="learn" class="rate-btn flex-1 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition ${item.rating === 'learn' ? 'tint-warning text-[var(--warning)]' : 'bg-[var(--card)] text-[var(--muted-foreground)]'}">درس مفيد</button>
            </div>
          </div>
        `;
      }).join('');

      listEl.querySelectorAll('[data-del-log]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.logs = state.logs.filter(l => l.id !== btn.dataset.delLog);
          saveState();
          renderLog();
          renderHomeStats();
        });
      });

      listEl.querySelectorAll('.rate-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = state.logs.find(l => l.id === btn.dataset.rateId);
          if (!item) return;
          item.rating = item.rating === btn.dataset.rate ? null : btn.dataset.rate;
          saveState();
          renderLog();
        });
      });
    }

    document.querySelectorAll('.log-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeLogFilter = btn.dataset.filter;
        renderLog();
      });
    });

    // ==================== DAILY CHALLENGE ====================
    const DAILY_CHALLENGES = [
      { title: 'قرّر وجبة اليوم خلال 10 ثوانٍ فقط', desc: 'درّب عضلة الحسم: لا تقلّب الخيارات كثيراً في القرارات البسيطة.', pts: 15, tag: 'حسم سريع' },
      { title: 'أنهِ أول 3 دقائق من مهمة تؤجّلها', desc: 'بدون شرط إنهاء المهمة كاملة — فقط اكسر حاجز البداية اليوم.', pts: 20, tag: 'كسر خمول' },
      { title: 'امشِ 10 دقائق بدون هاتف أو سماعات', desc: 'صفِّ ذهنك قليلاً لتتخذ قراراتك اليوم بهدوء ووضوح أكبر.', pts: 20, tag: 'صفاء ذهن' },
      { title: 'احسم قراراً معلقاً منذ أكثر من 3 أيام', desc: 'اكتبه في شاشة المقارنة، اختَر، وأغلقه من تفكيرك اليوم.', pts: 25, tag: 'إنجاز' },
      { title: 'أرسل رسالة شكر أو سؤال لشخص تحبه', desc: 'خطوة صغيرة تمنحك طاقة إيجابية وتنهي التسويف الاجتماعي.', pts: 15, tag: 'تواصل' },
      { title: 'رتّب زاوية واحدة في غرفتك لـ 3 دقائق', desc: 'ترتيب المكان يقلل التشتت ويجعل بدء مهامك أسهل فوراً.', pts: 15, tag: 'بيئة نظيفة' },
      { title: 'تجنّب تصفّح الهاتف أول 15 دقيقة بعد الاستيقاظ', desc: 'ابدأ يومك بقراراتك أنت وليس بما تقترحه الخوارزميات.', pts: 25, tag: 'تركيز' },
      { title: 'اشرب كوب ماء قبل أي قرار أو مهمة متعبة', desc: 'كثير من الخمول سببه الجفاف البسيط — جرّبها اليوم.', pts: 10, tag: 'طاقة' },
      { title: 'اكتب 3 أشياء لن تفعلها اليوم', desc: 'الوضوح لا يعني فعل المزيد، بل اختيار الأهم وترك الباقي.', pts: 20, tag: 'أولوية' },
      { title: 'تدرّب على «القبول بدون مثالية» في عمل واحد', desc: 'أرسل أو أنجز نسخة جيّدة بدلاً من الانتظار للكمال.', pts: 20, tag: 'انطلاق' }
    ];

    function getTodayKey() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function getDayOfYear() {
      const now = new Date();
      const start = new Date(now.getFullYear(), 0, 0);
      return Math.floor((now - start) / 86400000);
    }

    function ensureDailyChallengeState() {
      const todayKey = getTodayKey();
      if (!state.dailyChallenge || state.dailyChallenge.date !== todayKey) {
        state.dailyChallenge = {
          date: todayKey,
          index: getDayOfYear() % DAILY_CHALLENGES.length,
          completed: false
        };
        saveState();
      }
      if (typeof state.points !== 'number') state.points = 60;
    }

    function renderDailyChallenge() {
      ensureDailyChallengeState();
      const ch = DAILY_CHALLENGES[state.dailyChallenge.index % DAILY_CHALLENGES.length];
      document.getElementById('dc-tag').textContent = ch.tag;
      document.getElementById('dc-points').textContent = `+${ch.pts} نقطة`;
      document.getElementById('dc-title').textContent = ch.title;
      document.getElementById('dc-desc').textContent = ch.desc;

      const doneBtn = document.getElementById('dc-done-btn');
      const swapBtn = document.getElementById('dc-swap-btn');
      const card = document.getElementById('daily-challenge-card');
      const totalPtsEl = document.getElementById('dc-total-pts');
      if (totalPtsEl) totalPtsEl.textContent = `${state.points} نقطة`;

      if (state.dailyChallenge.completed) {
        doneBtn.textContent = 'تم الإنجاز ✓';
        doneBtn.disabled = true;
        doneBtn.className = 'flex-1 py-2 px-3 rounded-xl tint-success text-[var(--success)] text-xs font-bold cursor-default';
        swapBtn.classList.add('opacity-50');
        card.classList.add('border-[var(--success)]');
        card.classList.remove('border-[var(--border)]');
      } else {
        doneBtn.textContent = 'أنجزت التحدي!';
        doneBtn.disabled = false;
        doneBtn.className = 'flex-1 py-2 px-3 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-bold cursor-pointer active:scale-[0.97] transition';
        swapBtn.classList.remove('opacity-50');
        card.classList.remove('border-[var(--success)]');
        card.classList.add('border-[var(--border)]');
      }
    }

    document.getElementById('dc-done-btn').addEventListener('click', () => {
      ensureDailyChallengeState();
      if (state.dailyChallenge.completed) return;
      const ch = DAILY_CHALLENGES[state.dailyChallenge.index % DAILY_CHALLENGES.length];
      state.dailyChallenge.completed = true;
      state.points = (state.points || 0) + ch.pts;
      addLogEntry('challenge', `تحدي اليوم: ${ch.title}`, `حصلت على +${ch.pts} نقطة · ${ch.tag}`);
      renderDailyChallenge();
      fireMiniConfetti(document.getElementById('daily-challenge-card'));
      showToast(`رائع! +${ch.pts} نقطة 🎉`);
    });

    document.getElementById('dc-swap-btn').addEventListener('click', () => {
      ensureDailyChallengeState();
      if (state.dailyChallenge.completed) {
        showToast('أنجزت تحدي اليوم — تحدٍ جديد غداً!');
        return;
      }
      state.dailyChallenge.index = (state.dailyChallenge.index + 1) % DAILY_CHALLENGES.length;
      saveState();
      renderDailyChallenge();
      showToast('تم تبديل تحدي اليوم');
    });

    // ==================== SCREEN 5: CUSTOM ALARMS & RINGTONES ====================
    const RINGTONES = [
      {
        id: 'breeze',
        name: 'نسيم الصباح',
        desc: 'نغمة هادئة متصاعدة',
        notes: [
          { f: 523.25, t: 0, d: 0.35, type: 'sine', g: 0.16 },
          { f: 659.25, t: 0.22, d: 0.38, type: 'sine', g: 0.16 },
          { f: 783.99, t: 0.44, d: 0.48, type: 'sine', g: 0.18 },
          { f: 1046.5, t: 0.72, d: 0.65, type: 'sine', g: 0.14 }
        ],
        period: 1900
      },
      {
        id: 'pulse',
        name: 'نبض هادئ',
        desc: 'أجراس دافئة ناعمة',
        notes: [
          { f: 440, t: 0, d: 0.5, type: 'triangle', g: 0.18 },
          { f: 554.37, t: 0.45, d: 0.5, type: 'triangle', g: 0.16 },
          { f: 440, t: 0.9, d: 0.6, type: 'triangle', g: 0.14 }
        ],
        period: 1850
      },
      {
        id: 'energy',
        name: 'إيقاع النشاط',
        desc: 'نشطة ومناسبة للاستيقاظ',
        notes: [
          { f: 587.33, t: 0, d: 0.16, type: 'triangle', g: 0.2 },
          { f: 739.99, t: 0.16, d: 0.16, type: 'triangle', g: 0.2 },
          { f: 880.0, t: 0.32, d: 0.2, type: 'triangle', g: 0.22 },
          { f: 1174.66, t: 0.52, d: 0.32, type: 'sine', g: 0.2 }
        ],
        period: 1200
      },
      {
        id: 'rain',
        name: 'قطرات المطر',
        desc: 'رنّات عالية ولطيفة',
        notes: [
          { f: 987.77, t: 0, d: 0.22, type: 'sine', g: 0.13 },
          { f: 880.0, t: 0.18, d: 0.22, type: 'sine', g: 0.12 },
          { f: 1174.66, t: 0.38, d: 0.3, type: 'sine', g: 0.14 },
          { f: 1318.51, t: 0.62, d: 0.38, type: 'sine', g: 0.12 }
        ],
        period: 1600
      },
      {
        id: 'classic',
        name: 'جرس كلاسيكي',
        desc: 'تنبيه واضح وقوي',
        notes: [
          { f: 880, t: 0, d: 0.14, type: 'square', g: 0.08 },
          { f: 880, t: 0.2, d: 0.14, type: 'square', g: 0.08 },
          { f: 880, t: 0.4, d: 0.14, type: 'square', g: 0.08 },
          { f: 1046.5, t: 0.72, d: 0.22, type: 'square', g: 0.09 }
        ],
        period: 1400
      }
    ];

    const DEFAULT_ALARMS = [
      {
        id: 'al1',
        time: '07:00',
        title: 'انهض وابدأ بأول خطوة صغيرة',
        tone: 'breeze',
        repeat: 'daily',
        enabled: true,
        openSparkAfter: true,
        requireMath: true
      },
      {
        id: 'al2',
        time: '15:30',
        title: 'كسر خمول العصر — 5 دقائق حركة',
        tone: 'pulse',
        repeat: 'weekdays',
        enabled: false,
        openSparkAfter: false,
        requireMath: false
      }
    ];

    const REPEAT_LABELS = {
      daily: 'كل يوم',
      weekdays: 'أيام العمل',
      once: 'مرة واحدة'
    };

    const ALARM_TITLE_SUGGESTIONS = [
      'انهض واشرب كوب ماء',
      'ابدأ أهم مهمة لـ 10 دقائق',
      'وقت التمرين الخفيف',
      'مراجعة قرار اليوم'
    ];

    let audioCtx = null;
    let ringLoopTimer = null;
    let activeRingingAlarm = null;
    let editingAlarmId = null;
    let selectedModalTone = 'breeze';
    let selectedModalRepeat = 'daily';
    let lastTriggeredKey = '';
    let activeMathAnswer = null;
    let mathSolved = false;

    function getAudioCtx() {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }

    function playSimpleBeep(freq = 660, dur = 0.09, type = 'sine', vol = 0.14) {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.03);
    }

    function playRingtoneOnce(toneId) {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const tone = RINGTONES.find(r => r.id === toneId) || RINGTONES[0];
      const now = ctx.currentTime;
      tone.notes.forEach(n => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = n.type;
        osc.frequency.setValueAtTime(n.f, now + n.t);
        gain.gain.setValueAtTime(0.0001, now + n.t);
        gain.gain.exponentialRampToValueAtTime(n.g, now + n.t + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.d);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + n.t);
        osc.stop(now + n.t + n.d + 0.04);
      });
    }

    function stopRingLoop() {
      clearInterval(ringLoopTimer);
      ringLoopTimer = null;
    }

    function ensureAlarmsState() {
      if (!Array.isArray(state.alarms)) {
        state.alarms = JSON.parse(JSON.stringify(DEFAULT_ALARMS));
        saveState();
      }
    }

    function formatAlarmTimeDisplay(hhmm) {
      const [hStr, mStr] = (hhmm || '07:00').split(':');
      let h = Number(hStr);
      const period = h < 12 ? 'ص' : 'م';
      h = h % 12 || 12;
      return { time: `${String(h).padStart(2, '0')}:${mStr}`, period };
    }

    function renderAlarms() {
      ensureAlarmsState();
      const list = document.getElementById('alarms-list');
      const countEl = document.getElementById('alarms-active-count');
      const activeCount = state.alarms.filter(a => a.enabled).length;
      if (countEl) countEl.textContent = `${activeCount} مفعّل`;

      if (state.alarms.length === 0) {
        list.innerHTML = `<div class="rounded-2xl bg-[var(--background)] border border-[var(--border)] p-6 text-center text-xs text-[var(--muted-foreground)]">لا توجد منبهات بعد. اضغط «منبه جديد» لإضافة أول منبه مخصّص.</div>`;
        return;
      }

      const sorted = [...state.alarms].sort((a, b) => a.time.localeCompare(b.time));
      list.innerHTML = sorted.map(al => {
        const disp = formatAlarmTimeDisplay(al.time);
        const toneObj = RINGTONES.find(r => r.id === al.tone) || RINGTONES[0];
        return `
          <div class="rounded-2xl bg-[var(--background)] border border-[var(--border)] p-4 space-y-3 transition ${al.enabled ? '' : 'opacity-70'}">
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0 flex-1 space-y-1">
                <div class="flex items-baseline gap-1.5">
                  <span class="text-2xl font-bold tabular-nums tracking-tight">${disp.time}</span>
                  <span class="text-xs font-semibold text-[var(--muted-foreground)]">${disp.period}</span>
                </div>
                <div class="text-sm font-bold leading-snug break-words">${al.title || 'منبه بدون عنوان'}</div>
                <div class="flex items-center gap-1.5 flex-wrap pt-0.5">
                  <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-xs font-medium text-[var(--muted-foreground)]">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
                    ${toneObj.name}
                  </span>
                  <span class="px-2 py-0.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-xs font-medium text-[var(--muted-foreground)]">${REPEAT_LABELS[al.repeat] || 'كل يوم'}</span>
                  ${al.requireMath ? `<span class="px-2 py-0.5 rounded-full tint-warning text-[var(--warning)] text-xs font-semibold">قفل حسابي</span>` : ''}
                  ${al.openSparkAfter ? `<span class="px-2 py-0.5 rounded-full tint-success text-[var(--success)] text-xs font-semibold">+ كسر خمول</span>` : ''}
                </div>
              </div>
              <button data-toggle-alarm="${al.id}" role="switch" aria-checked="${al.enabled}" class="alarm-switch shrink-0 mt-1 cursor-pointer ${al.enabled ? 'is-on' : ''}" title="${al.enabled ? 'إيقاف' : 'تفعيل'}">
                <span class="alarm-switch-knob"></span>
              </button>
            </div>
            <div class="flex items-center gap-2 pt-2 border-t border-[var(--border)]">
              <button data-edit-alarm="${al.id}" class="flex-1 py-1.5 rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs font-semibold cursor-pointer active:scale-[0.98] transition">تعديل العنوان والنغمة</button>
              <button data-preview-alarm="${al.id}" class="py-1.5 px-3 rounded-xl tint-primary text-[var(--primary)] text-xs font-bold cursor-pointer active:scale-[0.98] transition">تجربة الرنين</button>
            </div>
          </div>
        `;
      }).join('');

      list.querySelectorAll('[data-toggle-alarm]').forEach(btn => {
        btn.addEventListener('click', () => {
          const al = state.alarms.find(x => x.id === btn.dataset.toggleAlarm);
          if (!al) return;
          al.enabled = !al.enabled;
          saveState();
          renderAlarms();
          showToast(al.enabled ? `تم تفعيل المنبه (${al.time})` : 'تم إيقاف المنبه');
        });
      });

      list.querySelectorAll('[data-edit-alarm]').forEach(btn => {
        btn.addEventListener('click', () => openAlarmModal(btn.dataset.editAlarm));
      });

      list.querySelectorAll('[data-preview-alarm]').forEach(btn => {
        btn.addEventListener('click', () => {
          const al = state.alarms.find(x => x.id === btn.dataset.previewAlarm);
          if (al) triggerAlarmRing(al, true);
        });
      });
    }

    function renderModalTones() {
      const container = document.getElementById('alarm-tone-list');
      container.innerHTML = RINGTONES.map(r => {
        const selected = r.id === selectedModalTone;
        return `
          <div data-pick-tone="${r.id}" class="tone-option flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer transition ${selected ? 'border-[var(--primary)] tint-primary' : 'border-[var(--border)] bg-[var(--card)]'}">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${selected ? 'border-[var(--primary)]' : 'border-[var(--muted-foreground)]'}">
                ${selected ? '<span class="w-2 h-2 rounded-full bg-[var(--primary)]"></span>' : ''}
              </span>
              <span class="min-w-0">
                <span class="block text-xs font-bold leading-tight">${r.name}</span>
                <span class="block text-xs text-[var(--muted-foreground)]">${r.desc}</span>
              </span>
            </div>
            <button type="button" data-play-tone="${r.id}" class="px-2.5 py-1 rounded-lg bg-[var(--secondary)] text-xs font-semibold shrink-0 cursor-pointer active:scale-95 transition">تشغيل</button>
          </div>
        `;
      }).join('');

      container.querySelectorAll('[data-pick-tone]').forEach(row => {
        row.addEventListener('click', e => {
          if (e.target.closest('[data-play-tone]')) return;
          selectedModalTone = row.dataset.pickTone;
          renderModalTones();
          playRingtoneOnce(selectedModalTone);
        });
      });

      container.querySelectorAll('[data-play-tone]').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          selectedModalTone = btn.dataset.playTone;
          renderModalTones();
          playRingtoneOnce(btn.dataset.playTone);
          showToast('تشغيل معاينة النغمة ♫');
        });
      });
    }

    function renderModalRepeats() {
      document.querySelectorAll('.alarm-repeat-btn').forEach(btn => {
        const active = btn.dataset.repeat === selectedModalRepeat;
        btn.classList.toggle('bg-[var(--primary)]', active);
        btn.classList.toggle('text-[var(--primary-foreground)]', active);
        btn.classList.toggle('bg-[var(--secondary)]', !active);
        btn.classList.toggle('text-[var(--foreground)]', !active);
      });
    }

    function openAlarmModal(alarmId = null, prefillTitle = '') {
      ensureAlarmsState();
      editingAlarmId = alarmId;
      const modal = document.getElementById('alarm-modal');
      const heading = document.getElementById('alarm-modal-heading');
      const delBtn = document.getElementById('alarm-delete-btn');

      if (alarmId) {
        const al = state.alarms.find(x => x.id === alarmId);
        if (!al) return;
        heading.textContent = 'تعديل المنبه';
        document.getElementById('alarm-time-input').value = al.time;
        document.getElementById('alarm-title-input').value = al.title;
        document.getElementById('alarm-spark-check').checked = !!al.openSparkAfter;
        document.getElementById('alarm-math-check').checked = !!al.requireMath;
        selectedModalTone = al.tone || 'breeze';
        selectedModalRepeat = al.repeat || 'daily';
        delBtn.classList.remove('hidden');
      } else {
        heading.textContent = 'منبه جديد مخصّص';
        document.getElementById('alarm-time-input').value = prefillTitle ? '07:30' : (() => {
          const d = new Date(Date.now() + 60 * 60 * 1000);
          return `${String(d.getHours()).padStart(2, '0')}:00`;
        })();
        document.getElementById('alarm-title-input').value = prefillTitle || '';
        document.getElementById('alarm-spark-check').checked = true;
        document.getElementById('alarm-math-check').checked = true;
        selectedModalTone = 'breeze';
        selectedModalRepeat = 'daily';
        delBtn.classList.add('hidden');
      }

      renderModalTones();
      renderModalRepeats();
      modal.classList.remove('hidden');
    }

    function closeAlarmModal() {
      document.getElementById('alarm-modal').classList.add('hidden');
      editingAlarmId = null;
    }

    document.getElementById('add-alarm-btn').addEventListener('click', () => openAlarmModal(null));
    document.getElementById('alarm-modal-close').addEventListener('click', closeAlarmModal);

    document.querySelectorAll('.alarm-title-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('alarm-title-input').value = btn.dataset.atitle;
      });
    });

    document.querySelectorAll('.alarm-repeat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedModalRepeat = btn.dataset.repeat;
        renderModalRepeats();
      });
    });

    document.getElementById('alarm-save-btn').addEventListener('click', () => {
      ensureAlarmsState();
      const time = document.getElementById('alarm-time-input').value || '07:00';
      const title = document.getElementById('alarm-title-input').value.trim() || 'منبه مخصّص';
      const openSparkAfter = document.getElementById('alarm-spark-check').checked;
      const requireMath = document.getElementById('alarm-math-check').checked;

      if (editingAlarmId) {
        const al = state.alarms.find(x => x.id === editingAlarmId);
        if (al) {
          al.time = time;
          al.title = title;
          al.tone = selectedModalTone;
          al.repeat = selectedModalRepeat;
          al.openSparkAfter = openSparkAfter;
          al.requireMath = requireMath;
        }
        showToast('تم تحديث المنبه ✓');
      } else {
        state.alarms.push({
          id: 'al' + Date.now(),
          time,
          title,
          tone: selectedModalTone,
          repeat: selectedModalRepeat,
          enabled: true,
          openSparkAfter,
          requireMath
        });
        showToast('تمت إضافة المنبه الجديد ✓');
      }

      saveState();
      renderAlarms();
      closeAlarmModal();
    });

    document.getElementById('alarm-delete-btn').addEventListener('click', () => {
      if (!editingAlarmId) return;
      state.alarms = state.alarms.filter(x => x.id !== editingAlarmId);
      saveState();
      renderAlarms();
      closeAlarmModal();
      showToast('تم حذف المنبه');
    });

    function setupAlarmMathChallenge() {
      const a = 6 + Math.floor(Math.random() * 14);
      const b = 4 + Math.floor(Math.random() * 11);
      activeMathAnswer = a + b;
      mathSolved = false;

      document.getElementById('ring-math-q').textContent = `${a} + ${b} = ؟`;
      document.getElementById('ring-math-feedback').textContent = '';

      const distractors = new Set([activeMathAnswer]);
      while (distractors.size < 3) {
        const offset = (Math.floor(Math.random() * 5) + 1) * (Math.random() < 0.5 ? 1 : -1);
        const candidate = Math.max(2, activeMathAnswer + offset);
        distractors.add(candidate);
      }
      const choices = [...distractors].sort(() => Math.random() - 0.5);

      const optsEl = document.getElementById('ring-math-options');
      optsEl.innerHTML = choices.map(val => `
        <button type="button" data-math-val="${val}" class="ring-math-btn py-2.5 rounded-xl bg-[var(--card)] border border-[var(--border)] text-sm font-bold tabular-nums cursor-pointer active:scale-95 transition hover:border-[var(--primary)]">${val}</button>
      `).join('');

      optsEl.querySelectorAll('.ring-math-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = Number(btn.dataset.mathVal);
          if (picked === activeMathAnswer) {
            mathSolved = true;
            playSimpleBeep(880, 0.14, 'sine', 0.15);
            btn.className = 'ring-math-btn py-2.5 rounded-xl tint-success border border-[var(--success)] text-[var(--success)] text-sm font-bold tabular-nums';
            document.getElementById('ring-math-feedback').textContent = 'إجابة صحيحة! تم فتح زر الإيقاف ✓';
            const stopBtn = document.getElementById('ring-stop-btn');
            stopBtn.disabled = false;
            stopBtn.classList.remove('opacity-45', 'cursor-not-allowed');
            stopBtn.textContent = 'أوقف المنبه وابدأ الآن';
          } else {
            playSimpleBeep(220, 0.16, 'triangle', 0.16);
            btn.classList.add('border-[var(--error)]');
            document.getElementById('ring-math-feedback').textContent = 'حاول مرة ثانية.. ركّز شوي!';
          }
        });
      });
    }

    function triggerAlarmRing(alarm, isPreview = false) {
      activeRingingAlarm = alarm;
      const disp = formatAlarmTimeDisplay(alarm.time);
      const toneObj = RINGTONES.find(r => r.id === alarm.tone) || RINGTONES[0];

      document.getElementById('ring-badge').textContent = isPreview ? 'معاينة الرنين' : 'حان الوقت الآن';
      document.getElementById('ring-time').textContent = `${disp.time} ${disp.period}`;
      document.getElementById('ring-title').textContent = alarm.title || 'منبه بدون عنوان';
      document.getElementById('ring-tone-name').textContent = `النغمة: ${toneObj.name}`;

      const mathBox = document.getElementById('ring-math-box');
      const stopBtn = document.getElementById('ring-stop-btn');
      if (alarm.requireMath) {
        mathBox.classList.remove('hidden');
        setupAlarmMathChallenge();
        stopBtn.disabled = true;
        stopBtn.classList.add('opacity-45', 'cursor-not-allowed');
        stopBtn.textContent = 'حلّ المسألة لإيقاف المنبه';
      } else {
        mathBox.classList.add('hidden');
        mathSolved = true;
        stopBtn.disabled = false;
        stopBtn.classList.remove('opacity-45', 'cursor-not-allowed');
        stopBtn.textContent = 'أوقف المنبه وابدأ الآن';
      }

      document.getElementById('alarm-ring-overlay').classList.remove('hidden');

      stopRingLoop();
      playRingtoneOnce(toneObj.id);
      ringLoopTimer = setInterval(() => playRingtoneOnce(toneObj.id), toneObj.period);
    }

    function dismissAlarmRing(startSpark = false) {
      stopRingLoop();
      document.getElementById('alarm-ring-overlay').classList.add('hidden');
      if (activeRingingAlarm) {
        const al = activeRingingAlarm;
        state.points = (state.points || 0) + (al.requireMath ? 10 : 5);
        addLogEntry('alarm', `منبه: ${al.title}`, `الساعة ${al.time} · نغمة ${(RINGTONES.find(r => r.id === al.tone) || RINGTONES[0]).name}${al.requireMath ? ' · حُلّ التحدي الحسابي (+10)' : ''}`);
        if (al.repeat === 'once') {
          const stored = state.alarms.find(x => x.id === al.id);
          if (stored) {
            stored.enabled = false;
            saveState();
            renderAlarms();
          }
        }
        activeRingingAlarm = null;
        renderDailyChallenge();
        if (startSpark && al.openSparkAfter) {
          document.getElementById('spark-task-input').value = al.title;
          renderMicroSteps(al.title);
          setTimerDuration(120);
          switchScreen('spark');
          showToast('هيا نبدأ دقيقتين فقط!');
        } else {
          showToast('تم إيقاف المنبه — يومك سعيد!');
        }
      }
    }

    document.getElementById('ring-stop-btn').addEventListener('click', () => {
      if (activeRingingAlarm && activeRingingAlarm.requireMath && !mathSolved) {
        showToast('حلّ المسألة البسيطة أولاً!');
        return;
      }
      dismissAlarmRing(true);
    });
    document.getElementById('ring-snooze-btn').addEventListener('click', () => {
      stopRingLoop();
      document.getElementById('alarm-ring-overlay').classList.add('hidden');
      activeRingingAlarm = null;
      showToast('تمت الغفوة 5 دقائق (نموذج)');
    });

    function checkLiveAlarms() {
      ensureAlarmsState();
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const triggerKey = `${getTodayKey()} ${hhmm}`;
      if (triggerKey === lastTriggeredKey) return;
      const match = state.alarms.find(a => a.enabled && a.time === hhmm);
      if (match && !activeRingingAlarm) {
        lastTriggeredKey = triggerKey;
        triggerAlarmRing(match, false);
      }
    }

    // ==================== 5-SECOND RULE LAUNCHER ====================
    let fiveSecTimer = null;
    const FIVE_SEC_PROMPTS = [
      'قم الآن وافتح المهمة التي تؤجّلها فقط!',
      'اشرب رشفة ماء وابدأ بأول خطوة واحدة!',
      'ضع الهاتف جانباً وامشِ خطوتين باتجاه عملك!',
      'لا تفكّر كثيراً.. ابدأ لمدة دقيقتين فقط!'
    ];

    function stopFiveSec() {
      clearInterval(fiveSecTimer);
      fiveSecTimer = null;
    }

    function openFiveSecRule() {
      stopFiveSec();
      const overlay = document.getElementById('five-sec-overlay');
      const numEl = document.getElementById('five-sec-num');
      const msgEl = document.getElementById('five-sec-msg');
      const goBtn = document.getElementById('five-sec-go-btn');
      let count = 5;

      numEl.textContent = count;
      msgEl.textContent = 'توقّف عن التفكير.. استعد للانطلاق';
      goBtn.classList.add('hidden');
      overlay.classList.remove('hidden');
      playSimpleBeep(520, 0.08, 'sine', 0.14);

      fiveSecTimer = setInterval(() => {
        count--;
        if (count > 0) {
          numEl.textContent = count;
          playSimpleBeep(520 + (5 - count) * 65, 0.08, 'sine', 0.15);
        } else {
          stopFiveSec();
          numEl.textContent = 'انطلق!';
          msgEl.textContent = FIVE_SEC_PROMPTS[Math.floor(Math.random() * FIVE_SEC_PROMPTS.length)];
          goBtn.classList.remove('hidden');
          playSimpleBeep(987, 0.22, 'triangle', 0.18);
          fireMiniConfetti(overlay);
        }
      }, 950);
    }

    document.getElementById('open-five-sec-btn').addEventListener('click', openFiveSecRule);
    document.getElementById('five-sec-close-btn').addEventListener('click', () => {
      stopFiveSec();
      document.getElementById('five-sec-overlay').classList.add('hidden');
    });
    document.getElementById('five-sec-go-btn').addEventListener('click', () => {
      stopFiveSec();
      document.getElementById('five-sec-overlay').classList.add('hidden');
      state.points = (state.points || 0) + 10;
      addLogEntry('spark', 'انطلاق بقاعدة 5 ثواني', 'تجاوزت التردّد وبدأت فوراً (+10 نقاط)');
      renderDailyChallenge();
      setTimerDuration(120);
      switchScreen('spark');
      showToast('كفو! +10 نقاط 🚀');
    });

    // ==================== NIGHTLY TOMORROW PRIORITY ====================
    function renderTomorrowPriority() {
      const inp = document.getElementById('tomorrow-priority-input');
      const savedMsg = document.getElementById('tomorrow-saved-label');
      if (!inp || !savedMsg) return;
      if (state.tomorrowPriority) {
        inp.value = state.tomorrowPriority;
        savedMsg.textContent = `أولويتك المحفوظة: «${state.tomorrowPriority}»`;
        savedMsg.classList.remove('hidden');
      } else {
        savedMsg.classList.add('hidden');
      }
    }

    document.getElementById('save-tomorrow-btn').addEventListener('click', () => {
      const val = document.getElementById('tomorrow-priority-input').value.trim();
      if (!val) {
        showToast('اكتب أولوية واحدة لبكرا أولاً');
        return;
      }
      state.tomorrowPriority = val;
      saveState();
      renderTomorrowPriority();
      showToast('تم حفظ أولوية بكرا بهدوء ✓');
    });

    document.getElementById('tomorrow-to-alarm-btn').addEventListener('click', () => {
      const val = document.getElementById('tomorrow-priority-input').value.trim() || state.tomorrowPriority || 'أولوية اليوم';
      switchScreen('alarm');
      openAlarmModal(null, val);
    });

    // ==================== SAVED COMPARE TEMPLATES & SHARE ====================
    function renderCustomTemplates() {
      const row = document.getElementById('custom-templates-row');
      if (!row) return;
      const list = Array.isArray(state.customTemplates) ? state.customTemplates : [];
      if (list.length === 0) {
        row.innerHTML = '';
        return;
      }
      row.innerHTML = list.map((t, i) => `
        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full tint-primary text-[var(--primary)] text-xs font-semibold shrink-0">
          <button type="button" data-ctpl="${i}" class="cursor-pointer">${t.label}</button>
          <button type="button" data-cdel="${i}" class="opacity-70 hover:opacity-100 font-bold cursor-pointer leading-none">×</button>
        </span>
      `).join('');

      row.querySelectorAll('[data-ctpl]').forEach(btn => {
        btn.addEventListener('click', () => {
          const tpl = state.customTemplates[Number(btn.dataset.ctpl)];
          if (!tpl) return;
          document.getElementById('opt-a-input').value = tpl.a;
          document.getElementById('opt-b-input').value = tpl.b;
          scores = JSON.parse(JSON.stringify(tpl.scores));
          renderCriteria();
          updateCompareResult();
          showToast(`تم تحميل قالب «${tpl.label}»`);
        });
      });

      row.querySelectorAll('[data-cdel]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.customTemplates.splice(Number(btn.dataset.cdel), 1);
          saveState();
          renderCustomTemplates();
        });
      });
    }

    document.getElementById('save-template-btn').addEventListener('click', () => {
      const a = document.getElementById('opt-a-input').value.trim() || 'الخيار أ';
      const b = document.getElementById('opt-b-input').value.trim() || 'الخيار ب';
      if (!Array.isArray(state.customTemplates)) state.customTemplates = [];
      const shortA = a.split(' ').slice(0, 2).join(' ');
      const shortB = b.split(' ').slice(0, 2).join(' ');
      const label = `${shortA} / ${shortB}`;
      state.customTemplates.unshift({ label, a, b, scores: JSON.parse(JSON.stringify(scores)) });
      if (state.customTemplates.length > 5) state.customTemplates.pop();
      saveState();
      renderCustomTemplates();
      showToast('تم حفظ القالب لاستخدامه بسرعة ✓');
    });

    document.getElementById('share-compare-btn').addEventListener('click', () => {
      const optA = document.getElementById('opt-a-input').value.trim() || 'الخيار الأول';
      const optB = document.getElementById('opt-b-input').value.trim() || 'الخيار الثاني';
      let totalA = 0, totalB = 0;
      CRITERIA_META.forEach(c => { totalA += scores[c.key][0]; totalB += scores[c.key][1]; });
      const sum = totalA + totalB || 1;
      const pctA = Math.round((totalA / sum) * 100);
      const pctB = 100 - pctA;
      const text = `مقارنة من تطبيق حَسْم:\n• (أ) ${optA}: ${pctA}%\n• (ب) ${optB}: ${pctB}%\nوش رايك أختار؟`;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          showToast('تم نسخ المقارنة — شاركها مع صديقك!');
        }).catch(() => {
          showToast('تم تجهيز المقارنة للمشاركة ✓');
        });
      } else {
        showToast('تم تجهيز المقارنة للمشاركة ✓');
      }
    });

    // ==================== LEVELS, BADGES & INSIGHTS ====================
    function getLevelInfo(pts) {
      if (pts >= 350) return { name: 'صانع قرار', min: 350, next: 500 };
      if (pts >= 200) return { name: 'حاسم', min: 200, next: 350 };
      if (pts >= 100) return { name: 'مبادر', min: 100, next: 200 };
      return { name: 'مبتدئ', min: 0, next: 100 };
    }

    function renderLevelsAndInsights() {
      const pts = state.points || 0;
      const lv = getLevelInfo(pts);
      const pct = Math.min(100, Math.round(((pts - lv.min) / (lv.next - lv.min)) * 100));

      const lvNameEl = document.getElementById('lv-name');
      const lvPtsEl = document.getElementById('lv-pts');
      const lvBarEl = document.getElementById('lv-bar');
      const lvNextEl = document.getElementById('lv-next-label');
      if (lvNameEl) lvNameEl.textContent = lv.name;
      if (lvPtsEl) lvPtsEl.textContent = `${pts} نقطة`;
      if (lvBarEl) lvBarEl.style.width = `${Math.max(8, pct)}%`;
      if (lvNextEl) lvNextEl.textContent = pts >= 350 ? 'أعلى مستوى متاح — استمر!' : `باقي ${lv.next - pts} نقطة للمستوى القادم`;

      const badges = [
        { name: 'أول قرار', unlocked: state.logs.some(l => ['compare', 'wheel', 'coin'].includes(l.type)) },
        { name: 'كاسر الخمول', unlocked: state.logs.some(l => l.type === 'spark') },
        { name: 'ملتزم 3 أيام', unlocked: state.streak >= 3 },
        { name: 'بطل التحدي', unlocked: state.logs.some(l => l.type === 'challenge') || (state.dailyChallenge && state.dailyChallenge.completed) },
        { name: 'صاحي بكير', unlocked: state.logs.some(l => l.type === 'alarm') },
        { name: 'صانع القرار', unlocked: pts >= 150 }
      ];
      const badgesGrid = document.getElementById('badges-grid');
      if (badgesGrid) {
        badgesGrid.innerHTML = badges.map(b => `
          <div class="p-2 rounded-xl border text-center ${b.unlocked ? 'tint-primary border-[var(--primary)] text-[var(--primary)]' : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted-foreground)] opacity-60'}">
            <div class="text-xs font-bold leading-tight">${b.unlocked ? '★ ' : '○ '}${b.name}</div>
          </div>
        `).join('');
      }

      // Smart Insights
      const insightsEl = document.getElementById('smart-insights-text');
      if (insightsEl) {
        const rated = state.logs.filter(l => l.rating);
        const goodCount = rated.filter(l => l.rating === 'good').length;
        const ratePct = rated.length > 0 ? Math.round((goodCount / rated.length) * 100) : 0;

        const counts = {};
        state.logs.forEach(l => { counts[l.type] = (counts[l.type] || 0) + 1; });
        const topType = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
        const topLabel = topType && TYPE_META[topType[0]] ? TYPE_META[topType[0]].label : 'المقارنة';

        insightsEl.textContent = rated.length > 0
          ? `نسبة قراراتك الموفقة ${ratePct}% · أكثر أداة تساعدك حالياً هي «${topLabel}».`
          : `أكثر أداة تستخدمها هي «${topLabel}» — قيّم قراراتك بـ «موفق» لتحصل على نسبة دقتك!`;
      }
    }

    // ==================== VIBRANT PALETTE SWITCHER ====================
    const PALETTES = ['teal', 'coral', 'sky', 'emerald'];
    const PALETTE_NAMES = {
      teal: 'فيروزي مشرق',
      coral: 'مرجاني دافئ',
      sky: 'أزرق سماوي',
      emerald: 'زمردي حيوي'
    };

    function applyPalette(name) {
      const valid = PALETTES.includes(name) ? name : 'teal';
      PALETTES.forEach(p => document.body.classList.remove(`hasm-palette-${p}`));
      document.body.classList.add(`hasm-palette-${valid}`);
      state.palette = valid;
      document.querySelectorAll('.palette-dot').forEach(btn => {
        const active = btn.dataset.palette === valid;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    document.querySelectorAll('.palette-dot').forEach(btn => {
      btn.addEventListener('click', () => {
        applyPalette(btn.dataset.palette);
        saveState();
        showToast(`ثيم الألوان: ${PALETTE_NAMES[btn.dataset.palette]}`);
      });
    });

    // Reset Demo Data
    document.getElementById('reset-demo-btn').addEventListener('click', () => {
      stopRingLoop();
      stopFiveSec();
      localStorage.removeItem(STORAGE_KEY);
      state = loadState();
      ensureDailyChallengeState();
      ensureAlarmsState();
      applyPalette(state.palette || 'teal');
      renderEnergyUI();
      renderDailyChallenge();
      renderTomorrowPriority();
      renderCustomTemplates();
      renderHomeStats();
      renderWheel();
      renderAlarms();
      renderLog();
      renderLevelsAndInsights();
      showToast('تمت إعادة ضبط بيانات النموذج');
    });

    // ==================== INIT ====================
    ensureDailyChallengeState();
    ensureAlarmsState();
    applyPalette(state.palette || 'teal');
    updateClock();
    setInterval(updateClock, 30000);
    setInterval(checkLiveAlarms, 10000);
    renderEnergyUI();
    renderDailyChallenge();
    renderTomorrowPriority();
    renderCustomTemplates();
    renderHomeStats();
    renderCriteria();
    updateCompareResult();
    renderWheel();
    syncCoinFaces();
    renderAlarms();
    renderMicroSteps('ترتيب الغرفة');
    renderTimer();
    renderLevelsAndInsights();
    setDecideMode('compare');
    switchScreen('home');

    // ==================== STANDALONE PWA FEATURES ====================
    // 1) Sync meta theme-color with active palette
    const PALETTE_THEME_HEX = {
      teal: '#0891b2',
      coral: '#ea580c',
      sky: '#2563eb',
      emerald: '#059669'
    };

    const origApplyPalette = applyPalette;
    applyPalette = function(name) {
      origApplyPalette(name);
      const meta = document.getElementById('meta-theme-color');
      if (meta) meta.setAttribute('content', PALETTE_THEME_HEX[state.palette] || '#0891b2');
    };
    applyPalette(state.palette || 'teal');

    // 2) Light / Dark mode toggle
    const MOON_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    const SUN_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';

    function applyColorMode(mode) {
      const isDark = mode === 'dark';
      document.documentElement.classList.toggle('dark', isDark);
      document.documentElement.classList.toggle('light', !isDark);
      state.colorMode = mode;
      const ic = document.getElementById('theme-toggle-icon');
      const lb = document.getElementById('theme-toggle-label');
      if (ic) ic.innerHTML = isDark ? SUN_SVG : MOON_SVG;
      if (lb) lb.textContent = isDark ? 'الوضع الفاتح' : 'الوضع الداكن';
    }

    const initialMode = state.colorMode || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyColorMode(initialMode);

    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const next = state.colorMode === 'dark' ? 'light' : 'dark';
        applyColorMode(next);
        saveState();
      });
    }

    // 3) Register Service Worker for Offline PWA
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }

    // 4) Install Prompt (Android/Chrome/Desktop + iOS Safari hint)
    let deferredInstallPrompt = null;
    const installBanner = document.getElementById('install-banner');
    const installBtn = document.getElementById('install-btn');
    const installHint = document.getElementById('install-hint');
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (installBanner && !isStandalone) {
        installBanner.classList.remove('hidden');
      }
    });

    if (installBanner && isIOS && !isStandalone) {
      installBanner.classList.remove('hidden');
      if (installHint) installHint.textContent = 'اضغط مشاركة ⇧ ثم إضافة للشاشة الرئيسية';
      if (installBtn) installBtn.textContent = 'فهمت';
    }

    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          const res = await deferredInstallPrompt.userChoice;
          deferredInstallPrompt = null;
          if (res && res.outcome === 'accepted') {
            installBanner.classList.add('hidden');
            showToast('تم تثبيت تطبيق حَسْم بنجاح!');
          }
        } else {
          installBanner.classList.add('hidden');
        }
      });
    }

    window.addEventListener('appinstalled', () => {
      if (installBanner) installBanner.classList.add('hidden');
      showToast('تم تثبيت التطبيق على جهازك ✓');
    });

    // 5) Optional Browser Notification for Alarms
    const notifBtn = document.getElementById('enable-notif-btn');
    function updateNotifBtn() {
      if (!notifBtn || !('Notification' in window)) return;
      notifBtn.classList.toggle('hidden', Notification.permission !== 'default');
    }
    updateNotifBtn();
    if (notifBtn) {
      notifBtn.addEventListener('click', async () => {
        try {
          const perm = await Notification.requestPermission();
          updateNotifBtn();
          showToast(perm === 'granted' ? 'تم تفعيل إشعارات المنبه ✓' : 'لم يتم منح إذن الإشعارات');
        } catch (e) {}
      });
    }

    const origTriggerAlarm = triggerAlarmRing;
    triggerAlarmRing = function(alarm, isPreview = false) {
      origTriggerAlarm(alarm, isPreview);
      if (!isPreview && 'Notification' in window && Notification.permission === 'granted') {
        try {
          new Notification('منبّه حَسْم', {
            body: alarm.title || 'حان الوقت!',
            icon: './icons/icon-192.png'
          });
        } catch (e) {}
      }
    };
