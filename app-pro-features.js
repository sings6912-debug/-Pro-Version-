// Pro Cloud Finance V16.2 — V13 UI Studio, V15.7/V15.8 Pro Features & App Bootstrap
Object.assign(ProApp, {
    // =========================================================
    // 🌟 V13 ULTIMATE UI STUDIO ENGINES
    // =========================================================
    openSidebarDrawer: function() {
        const bd = document.getElementById('v13SidebarBackdrop');
        if (!bd) return;
        const nameEl = document.getElementById('sidebarAppName');
        if (nameEl) nameEl.textContent = ProApp.state.appTitle || 'Pro Cloud Finance';
        ProApp.updateDayNightScenicUI();
        bd.classList.remove('hidden');
        requestAnimationFrame(() => {
            bd.classList.remove('opacity-0');
            bd.classList.add('open');
        });
    },
    closeSidebarDrawer: function() {
        const bd = document.getElementById('v13SidebarBackdrop');
        if (!bd || bd.classList.contains('hidden')) return;
        bd.classList.remove('open');
        bd.classList.add('opacity-0');
        setTimeout(() => bd.classList.add('hidden'), 280);
    },
    updateDayNightScenicUI: function() {
        const isDark = document.body.classList.contains('dark');
        document.getElementById('scenicDayNightCard')?.classList.toggle('is-night', isDark);
        document.getElementById('cuteSunMoonSwitch')?.classList.toggle('is-night', isDark);
        const ic = document.getElementById('cuteSunMoonIcon');
        if (ic) ic.textContent = isDark ? '🌙' : '☀️';
        const lbl = document.getElementById('scenicDnLabel');
        if (lbl) lbl.textContent = isDark
            ? (ProApp.state.language === 'en' ? '🌙 Night (Dark)' : '🌙 យប់ (Dark)')
            : (ProApp.state.language === 'en' ? '☀️ Day (Light)' : '☀️ ថ្ងៃ (Light)');
    },
    quickToggleDayNight: function() {
        const isDark = document.body.classList.contains('dark');
        ProApp.setThemeStyle(isDark ? 'v13-day-night' : 'aba-dark');
        ProApp.updateDayNightScenicUI();
    },
    setCustomHueColor: function(hex) {
        ProApp.state.customHueColor = hex || '';
        const root = document.documentElement;
        if (ProApp.state.customHueColor) {
            ProApp.applyCustomHueOverride();
        } else {
            const t = ProApp.getThemeMeta(ProApp.state.themeStyle || 'default');
            root.style.setProperty('--t-accent', t.accent);
            root.style.setProperty('--t-accent-soft', t.accentSoft);
            root.style.setProperty('--t-fab-bg', t.fabBg);
            ProApp.updateHueDotsUI();
        }
        ProApp.saveAppearanceToLocal();
        ProApp.playThemeSound('tap');
    },
    updateHueDotsUI: function() {
        const activeHex = (ProApp.state.customHueColor || '').trim().toLowerCase();
        document.querySelectorAll('.hue-dot-btn[data-hue]').forEach(btn => {
            const isSel = activeHex && (btn.getAttribute('data-hue') || '').toLowerCase() === activeHex;
            btn.innerHTML = isSel ? '<i class="fa-solid fa-check drop-shadow"></i>' : '';
            btn.style.transform = isSel ? 'scale(1.18)' : '';
            btn.style.boxShadow = isSel ? `0 0 0 2.5px #ffffff, 0 0 0 5px ${activeHex}, 0 4px 12px ${activeHex}88` : '';
        });
        document.querySelectorAll('[data-hue-reset="1"]').forEach(btn => {
            if (!activeHex) {
                btn.style.background = 'var(--t-accent-soft)';
                btn.style.fontWeight = '900';
            } else {
                btn.style.background = 'transparent';
                btn.style.fontWeight = '700';
            }
        });
    },
    applyCustomHueOverride: function() {
        const hex = (ProApp.state.customHueColor || '').trim();
        if (hex) {
            const root = document.documentElement;
            root.style.setProperty('--t-accent', hex);
            root.style.setProperty('--t-accent-soft', hex + '36');
            root.style.setProperty('--t-fab-bg', `linear-gradient(135deg, ${hex}, ${hex}cc)`);
        }
        ProApp.updateHueDotsUI();
    },
    setNavStyle: function(style) {
        ProApp.state.navStyle = ['classic', 'liquid', 'slant'].includes(style) ? style : 'classic';
        ProApp.applyV13StudioStyles();
        ProApp.saveAppearanceToLocal();
    },
    setSwitchStyle: function(style) {
        ProApp.state.switchStyle = ['ios', 'rocker-v', 'rocker-h', 'neon'].includes(style) ? style : 'ios';
        ProApp.applyV13StudioStyles();
        ProApp.saveAppearanceToLocal();
    },
    setLoaderStyle: function(style) {
        ProApp.state.loaderStyle = ['bounce', 'blob', 'ring3d'].includes(style) ? style : 'bounce';
        ProApp.applyV13StudioStyles();
        ProApp.showGlobalLoader(ProApp.state.language === 'en' ? 'Loader Preview...' : 'សាកល្បងចលនា Loading...', 1400);
        ProApp.saveAppearanceToLocal();
    },
    toggleFlipClock: function(enabled) {
        ProApp.state.showFlipClock = !!enabled;
        ProApp.applyV13StudioStyles();
        ProApp.saveAppearanceToLocal();
    },
    setUiMode: function(mode) {
        const nextMode = mode === 'simple' ? 'simple' : 'pro';
        ProApp.state.uiMode = nextMode;
        ProApp.applyV13StudioStyles();
        ProApp.saveAppearanceToLocal();
        ProApp.playThemeSound('tap');
        const isEn = ProApp.state.language === 'en';
        ProApp.showToast(
            nextMode === 'simple'
                ? (isEn ? '🌿 Simple Mode Active — Clean & Minimal!' : '🌿 បានប្តូរទៅម៉ូដសាមញ្ញ (Simple Mode) — ស្រឡះស្អាត!')
                : (isEn ? '🚀 Pro Mode Active — All Features Unlocked!' : '🚀 បានប្តូរទៅម៉ូដពេញ (Pro Mode) — បង្ហាញមុខងារទាំងអស់!'),
            'success'
        );
    },
    applyV13StudioStyles: function() {
        const body = document.body;
        body.classList.remove('nav-style-classic', 'nav-style-liquid', 'nav-style-slant', 'switch-style-ios', 'switch-style-rocker-v', 'switch-style-rocker-h', 'switch-style-neon');
        const navS = ProApp.state.navStyle || 'classic';
        const swS = ProApp.state.switchStyle || 'ios';
        const ldS = ProApp.state.loaderStyle || 'bounce';
        const isSimple = ProApp.state.uiMode === 'simple';
        body.classList.add('nav-style-' + navS, 'switch-style-' + swS);
        body.classList.toggle('ui-simple-mode', isSimple);
        ProApp.applyEnabledFeaturesUI();

        const activeCls = 'px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-white dark:bg-zinc-700 text-blue-600 dark:text-amber-400 shadow-sm cursor-pointer transition';
        const inactCls = 'px-2.5 py-1 rounded-lg text-[11px] font-bold text-slate-500 cursor-pointer transition';
        const cfgS = document.getElementById('cfgModeSimpleBtn');
        const cfgP = document.getElementById('cfgModeProBtn');
        if (cfgS) cfgS.className = isSimple ? activeCls : inactCls;
        if (cfgP) cfgP.className = !isSimple ? activeCls : inactCls;

        const sbActiveCls = 'py-1.5 rounded-lg text-[10.5px] font-extrabold bg-white dark:bg-zinc-700 text-blue-600 dark:text-amber-400 shadow-sm cursor-pointer transition';
        const sbInactCls = 'py-1.5 rounded-lg text-[10.5px] font-bold text-slate-500 cursor-pointer transition';
        const sbS = document.getElementById('sbModeSimpleBtn');
        const sbP = document.getElementById('sbModeProBtn');
        if (sbS) sbS.className = isSimple ? sbActiveCls : sbInactCls;
        if (sbP) sbP.className = !isSimple ? sbActiveCls : sbInactCls;
        const sbBadge = document.getElementById('sbUiModeBadge');
        if (sbBadge) sbBadge.textContent = isSimple ? 'Simple Mode' : 'Pro Mode';

        const dashAct = 'px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-white dark:bg-zinc-700 text-blue-600 dark:text-amber-400 shadow-sm cursor-pointer transition';
        const dashInact = 'px-2.5 py-1 rounded-full text-[10px] font-bold text-slate-500 dark:text-slate-400 cursor-pointer transition';
        const dS = document.getElementById('dashModeSimpleBtn');
        const dP = document.getElementById('dashModeProBtn');
        if (dS) dS.className = isSimple ? dashAct : dashInact;
        if (dP) dP.className = !isSimple ? dashAct : dashInact;

        ['classic', 'liquid', 'slant'].forEach(k => document.getElementById('cfgNav-' + k)?.classList.toggle('is-selected', k === navS));
        ['ios', 'rocker-v', 'rocker-h', 'neon'].forEach(k => document.getElementById('cfgSw-' + k)?.classList.toggle('is-selected', k === swS));
        ['bounce', 'blob', 'ring3d'].forEach(k => document.getElementById('cfgLd-' + k)?.classList.toggle('is-selected', k === ldS));

        const showClock = !!ProApp.state.showFlipClock || ProApp.state.themeStyle === 'v13-amber-flip';
        document.getElementById('v13FlipClockCard')?.classList.toggle('hidden', !showClock);
        const chkClock = document.getElementById('chkFlipClock');
        if (chkClock) chkClock.checked = showClock;
        if (showClock) ProApp.updateFlipClockNow(true);

        ProApp.applyCustomHueOverride();
        ProApp.updateDayNightScenicUI();
    },
    loaderHideTimer: null,
    renderLoaderHtml: function(style) {
        const s = style || ProApp.state.loaderStyle || 'bounce';
        if (s === 'blob') {
            return '<div class="v13-loader-blob"><span></span><span></span><span></span></div>';
        }
        if (s === 'ring3d') {
            const pins = Array.from({ length: 10 }, (_, i) =>
                `<span style="transform: rotate(${i * 36}deg); animation-delay:${(i * 0.1).toFixed(2)}s"></span>`
            ).join('');
            return `<div class="v13-loader-ring3d">${pins}</div>`;
        }
        return '<div class="v13-loader-bounce"><span></span><span></span><span></span></div>';
    },
    showGlobalLoader: function(label = 'កំពុង Sync...', autoHideMs = 0) {
        const bar = document.getElementById('v13GlobalLoaderBar');
        const vis = document.getElementById('v13LoaderVisual');
        const txt = document.getElementById('v13LoaderLabel');
        if (!bar) return;
        if (vis) vis.innerHTML = ProApp.renderLoaderHtml();
        if (txt) txt.textContent = ProApp.state.language === 'en' ? ProApp.translateKmToEnString(label) : label;
        bar.classList.remove('hidden');
        if (ProApp.loaderHideTimer) clearTimeout(ProApp.loaderHideTimer);
        if (autoHideMs > 0) {
            ProApp.loaderHideTimer = setTimeout(() => ProApp.hideGlobalLoader(), autoHideMs);
        }
    },
    hideGlobalLoader: function() {
        document.getElementById('v13GlobalLoaderBar')?.classList.add('hidden');
    },
    toggleLicenseLamp: function() {
        const wrap = document.getElementById('licenseLampWrap');
        const cord = document.getElementById('licenseLampCord');
        if (cord) {
            cord.classList.remove('cord-pulling');
            void cord.offsetWidth;
            cord.classList.add('cord-pulling');
        }
        wrap?.classList.toggle('lamp-off');
        ProApp.playThemeSound('tap');
    },
    flipClockTimer: null,
    flipClockPrev: '',
    updateFlipClockNow: function(forceAll = false) {
        const card = document.getElementById('v13FlipClockCard');
        if (!card || card.classList.contains('hidden')) return;
        const now = new Date();
        const str = String(now.getHours()).padStart(2, '0') + String(now.getMinutes()).padStart(2, '0') + String(now.getSeconds()).padStart(2, '0');
        const ids = ['fc-h1', 'fc-h2', 'fc-m1', 'fc-m2', 'fc-s1', 'fc-s2'];
        for (let i = 0; i < 6; i++) {
            if (forceAll || ProApp.flipClockPrev[i] !== str[i]) {
                const box = document.getElementById(ids[i]);
                if (box) {
                    box.innerHTML = `<span>${str[i]}</span>`;
                    if (!forceAll) {
                        box.classList.remove('is-flipping');
                        void box.offsetWidth;
                        box.classList.add('is-flipping');
                    }
                }
            }
        }
        ProApp.flipClockPrev = str;
        const dLbl = document.getElementById('v13FlipDateLabel');
        if (dLbl) {
            const locale = ProApp.state.language === 'en' ? 'en-US' : 'km-KH';
            dLbl.textContent = now.toLocaleDateString(locale, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
        }
    },
    startFlipClock: function() {
        if (ProApp.flipClockTimer) {
            ProApp.updateFlipClockNow(true);
            return;
        }
        ProApp.updateFlipClockNow(true);
        ProApp.flipClockTimer = setInterval(() => ProApp.updateFlipClockNow(false), 1000);
    },
    slideGraphPoints: [],
    renderInteractiveSlideGraph: function() {
        const svg = document.getElementById('v13SlideGraphSvg');
        const wrap = document.getElementById('v13SlideGraphWrap');
        if (!svg || !wrap) return;
        const hidden = ProApp.state.hiddenAccounts || [];
        const days = [];
        for (let i = 13; i >= 0; i--) {
            const d = new Date(); d.setDate(d.getDate() - i);
            days.push({ ds: ProApp.getLocalDateStr(d), label: `${d.getDate()}/${d.getMonth() + 1}`, inc: 0, exp: 0 });
        }
        const dayMap = {};
        days.forEach(x => { dayMap[x.ds] = x; });
        let totInc = 0, totExp = 0;
        (ProApp.state.transactions || []).forEach(tx => {
            if (!tx || !tx.date || hidden.includes(tx.acc) || ProApp.isInternalMovement(tx)) return;
            const ds = tx.date.split('T')[0];
            if (!dayMap[ds]) return;
            const incU = ProApp.toUSD(tx.inc, tx.cur);
            const expU = ProApp.toUSD(tx.exp, tx.cur);
            dayMap[ds].inc += incU; dayMap[ds].exp += expU;
            totInc += incU; totExp += expU;
        });

        const setStat = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = ProApp.formatMoney(v, 'USD'); };
        setStat('sgStatInc', totInc);
        setStat('sgStatExp', totExp);
        setStat('sgStatNet', totInc - totExp);
        setStat('sgStatAvg', totExp / 14);

        const W = 560, H = 152, padX = 16, padTop = 18;
        const maxVal = Math.max(10, ...days.map(d => d.exp));
        const pts = days.map((d, idx) => {
            const x = padX + (idx / (days.length - 1)) * (W - padX * 2);
            const y = padTop + (1 - (d.exp / maxVal)) * (H - padTop - 8);
            return { ...d, x, y };
        });
        ProApp.slideGraphPoints = pts;

        let lineD = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
        for (let i = 1; i < pts.length; i++) {
            const p0 = pts[i - 1], p1 = pts[i];
            const cx = ((p0.x + p1.x) / 2).toFixed(1);
            lineD += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
        }
        const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${H} L ${pts[0].x.toFixed(1)} ${H} Z`;
        const gridLines = [0.25, 0.5, 0.75, 1].map(r => {
            const gy = (padTop + r * (H - padTop - 8)).toFixed(1);
            return `<line x1="${padX}" y1="${gy}" x2="${W - padX}" y2="${gy}" stroke="currentColor" stroke-opacity="0.09" stroke-dasharray="3 4"/>`;
        }).join('');
        const xLabels = pts.filter((_, i) => i % 3 === 0 || i === pts.length - 1).map(p =>
            `<text x="${p.x.toFixed(1)}" y="${H + 14}" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.55" font-weight="700">${p.label}</text>`
        ).join('');

        svg.innerHTML = `
            <defs>
                <linearGradient id="v13AreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--t-accent)" stop-opacity="0.38"/>
                    <stop offset="100%" stop-color="var(--t-accent)" stop-opacity="0.02"/>
                </linearGradient>
            </defs>
            ${gridLines}
            <path d="${areaD}" fill="url(#v13AreaGrad)"/>
            <path d="${lineD}" fill="none" stroke="var(--t-accent)" stroke-width="3" stroke-linecap="round"/>
            ${xLabels}
        `;

        if (!wrap.dataset.boundSlide) {
            wrap.dataset.boundSlide = '1';
            const updateAtClientX = (clientX) => {
                const list = ProApp.slideGraphPoints;
                if (!list.length) return;
                const rect = wrap.getBoundingClientRect();
                const relX = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
                const idx = Math.round(relX * (list.length - 1));
                const pt = list[idx];
                const mk = document.getElementById('v13SlideMarker');
                const tt = document.getElementById('v13SlideTooltip');
                const px = (pt.x / 560) * rect.width;
                const py = (pt.y / 170) * rect.height;
                if (mk) {
                    mk.classList.remove('hidden');
                    mk.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`;
                }
                if (tt) {
                    tt.classList.remove('hidden');
                    const clampedX = Math.max(48, Math.min(rect.width - 48, px));
                    tt.style.transform = `translate(${clampedX.toFixed(1)}px, ${Math.max(28, py).toFixed(1)}px) translate(-50%, -100%) rotate(-3deg)`;
                    tt.textContent = `${pt.label} • -${ProApp.formatMoney(pt.exp, 'USD')}`;
                }
            };
            wrap.addEventListener('pointermove', (e) => updateAtClientX(e.clientX));
            wrap.addEventListener('pointerdown', (e) => updateAtClientX(e.clientX));
            wrap.addEventListener('pointerleave', () => {
                document.getElementById('v13SlideMarker')?.classList.add('hidden');
                document.getElementById('v13SlideTooltip')?.classList.add('hidden');
            });
        }
    },
    tiltFlexCard: function(e) {
        const card = document.getElementById('flexCardExportArea');
        if (!card) return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const y = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        card.style.transform = `perspective(900px) rotateY(${(x * 16).toFixed(1)}deg) rotateX(${(-y * 16).toFixed(1)}deg)`;
        const sheen = document.getElementById('flexCardHoloSheen');
        if (sheen) sheen.style.opacity = '0.38';
    },
    resetFlexCardTilt: function() {
        const card = document.getElementById('flexCardExportArea');
        if (card) card.style.transform = '';
        const sheen = document.getElementById('flexCardHoloSheen');
        if (sheen) sheen.style.opacity = '0.20';
    },
    typewriterTimer: null,
    runTypewriterText: function(elId, fullText) {
        const el = document.getElementById(elId);
        if (!el) return;
        if (ProApp.typewriterTimer) clearInterval(ProApp.typewriterTimer);
        const chars = Array.from(String(fullText || ''));
        el.classList.add('v13-typewriter');
        el.textContent = '';
        let i = 0;
        ProApp.typewriterTimer = setInterval(() => {
            i += 2;
            el.textContent = chars.slice(0, i).join('');
            if (i >= chars.length) {
                clearInterval(ProApp.typewriterTimer);
                ProApp.typewriterTimer = null;
                setTimeout(() => el.classList.remove('v13-typewriter'), 1200);
            }
        }, 28);
    },
    // 💎 V15.7 SAFE-TO-SPEND ENGINE
    computeSafeToSpend: function(accBalancesOverride = null, combinedNetOverride = null) {
        const hidden = ProApp.state.hiddenAccounts || [];
        let accBalances = accBalancesOverride;
        let combinedNet = combinedNetOverride;
        if (!accBalances || combinedNet === null) {
            accBalances = {};
            (ProApp.state.accounts || []).forEach(a => { accBalances[a] = {}; });
            (ProApp.state.transactions || []).forEach(tx => {
                if (!accBalances[tx.acc]) return;
                const c = tx.cur || 'USD';
                accBalances[tx.acc][c] = (accBalances[tx.acc][c] || 0) + (Number(tx.inc) || 0) - (Number(tx.exp) || 0);
            });
            combinedNet = 0;
            Object.keys(accBalances).forEach(acc => {
                if (hidden.includes(acc)) return;
                Object.keys(accBalances[acc]).forEach(cur => {
                    combinedNet += ProApp.toUSD(accBalances[acc][cur], cur);
                });
            });
        }

        // 1. Debts I owe (OWE) vs Receivable (LENT + SHARE)
        let oweUSD = 0, lentUSD = 0, shareUSD = 0;
        (ProApp.state.debts || []).forEach(d => {
            if (d.hidden) return;
            const rem = Math.max(0, (Number(d.amount) || 0) - (Number(d.paid) || 0));
            if (rem <= 0) return;
            const u = ProApp.toUSD(rem, d.cur);
            if (d.type === 'SHARE') shareUSD += u;
            else if (d.type === 'LENT') lentUSD += u;
            else oweUSD += u;
        });

        // 2. Upcoming unposted recurring expenses for THIS month
        const curM = ProApp.getLocalMonthStr(0);
        let upcomingRecUSD = 0;
        const upcomingRecItems = [];
        (ProApp.state.recurrings || []).forEach(rec => {
            if (!rec || !(Number(rec.exp) > 0)) return;
            if ((Number(rec.totalTerms) || 0) > 0 && (Number(rec.paidTerms) || 0) >= Number(rec.totalTerms)) return;
            if (hidden.includes(rec.acc)) return;
            const expectedId = `REC_${rec.id}_${curM}`;
            if (rec.lastPostedMonth === curM) return;
            if (ProApp.state.deletedTxIds && ProApp.state.deletedTxIds[expectedId]) return;
            if ((ProApp.state.transactions || []).some(t => t.id === expectedId)) return;
            const recAmt = Number(rec.exp) || 0;
            const u = ProApp.toUSD(recAmt, rec.cur || 'USD');
            if (u > 0) {
                upcomingRecUSD += u;
                upcomingRecItems.push({ desc: rec.desc || rec.cat, amt: recAmt, cur: rec.cur || 'USD', day: rec.day || 1, usd: u });
            }
        });

        // 3. Reserved Savings Goals (avoid double counting accounts)
        let reservedGoalsUSD = 0;
        const usedGoalAccs = new Set();
        (ProApp.state.goals || []).forEach(g => {
            if (g.hidden) return;
            const gCur = g.cur || 'USD';
            if (g.linkedAcc && g.linkedAcc !== 'NONE') {
                if (hidden.includes(g.linkedAcc) || usedGoalAccs.has(g.linkedAcc)) return;
                usedGoalAccs.add(g.linkedAcc);
                const bObj = accBalances[g.linkedAcc] || {};
                let accU = 0;
                Object.keys(bObj).forEach(c => { accU += ProApp.toUSD(bObj[c], c); });
                const targetU = ProApp.toUSD(g.target, gCur);
                if (accU > 0) reservedGoalsUSD += (targetU > 0 ? Math.min(accU, targetU) : accU);
            } else {
                const curU = ProApp.toUSD(g.current, gCur);
                if (curU > 0) reservedGoalsUSD += curU;
            }
        });

        const safeUSD = Math.round((combinedNet - oweUSD - upcomingRecUSD - reservedGoalsUSD) * 100) / 100;
        const now = new Date();
        const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
        const daysLeftMonth = Math.max(1, lastDay - now.getDate() + 1);
        return {
            combinedNet: Math.round(combinedNet * 100) / 100,
            oweUSD: Math.round(oweUSD * 100) / 100,
            lentUSD: Math.round(lentUSD * 100) / 100,
            shareUSD: Math.round(shareUSD * 100) / 100,
            upcomingRecUSD: Math.round(upcomingRecUSD * 100) / 100,
            upcomingRecItems,
            reservedGoalsUSD: Math.round(reservedGoalsUSD * 100) / 100,
            safeUSD,
            daysLeftMonth,
            dailySafeUSD: safeUSD > 0 ? Math.round((safeUSD / daysLeftMonth) * 100) / 100 : 0
        };
    },
    openSafeToSpendModal: function() {
        const box = document.getElementById('safeToSpendBody'); if (!box) return;
        const s = ProApp.computeSafeToSpend();
        const isEn = ProApp.state.language === 'en';
        const fmt = v => ProApp.formatMoney(v, 'USD');
        const recListHtml = s.upcomingRecItems.length
            ? `<div class="mt-1.5 pl-3 space-y-1 border-l-2 border-amber-400/50">${s.upcomingRecItems.map(r => `<div class="flex justify-between text-[10px] text-slate-500 dark:text-slate-400"><span>• ${ProApp.escapeHtml(r.desc)} (${isEn ? 'Day' : 'ថ្ងៃ'} ${r.day})</span><span class="font-mono font-bold text-amber-600 dark:text-amber-400">-${ProApp.formatMoney(r.amt, r.cur)}</span></div>`).join('')}</div>`
            : '';

        box.innerHTML = `
            <div class="p-4 rounded-2xl text-white text-center shadow-md" style="background: var(--t-hero-bg); border: 1.5px solid var(--t-hero-border);">
                <div class="text-[10px] font-bold uppercase tracking-wider text-white/75">${isEn ? 'REAL SAFE-TO-SPEND' : 'លុយសេរីដែលអាចចាយបានពិតប្រាកដ'}</div>
                <div class="text-3xl font-black font-mono mt-1 ${s.safeUSD < 0 ? 'text-rose-300' : 'text-emerald-300'}">${fmt(s.safeUSD)}</div>
                <div class="text-[11px] font-bold text-white/85 mt-1.5">${s.safeUSD > 0 ? (isEn ? `💡 ${fmt(s.dailySafeUSD)} / day for ${s.daysLeftMonth} days left` : `💡 គិតជាមធ្យម ${fmt(s.dailySafeUSD)} / ថ្ងៃ (សល់ ${s.daysLeftMonth} ថ្ងៃដល់ចុងខែ)`) : (isEn ? '⚠️ Committed obligations exceed cash balance' : '⚠️ កាតព្វកិច្ច និងសន្សំច្រើនជាងសាច់ប្រាក់បច្ចុប្បន្ន')}</div>
            </div>
            <div class="settings-card space-y-2.5 text-xs">
                <div class="flex justify-between items-center font-bold">
                    <span class="text-slate-600 dark:text-slate-300">🏦 ${isEn ? 'Total Active Balance' : 'សមតុល្យគណនីសរុប'}</span>
                    <span class="font-mono font-black">${fmt(s.combinedNet)}</span>
                </div>
                <div class="flex justify-between items-center font-bold text-rose-600 dark:text-rose-400">
                    <span>🔴 ${isEn ? 'Debts You Owe' : 'ដក៖ បំណុលត្រូវសងគេ'}</span>
                    <span class="font-mono">-${fmt(s.oweUSD)}</span>
                </div>
                <div>
                    <div class="flex justify-between items-center font-bold text-amber-600 dark:text-amber-400">
                        <span>⏰ ${isEn ? 'Upcoming Auto-Bills (This Month)' : 'ដក៖ ចំណាយស្វ័យប្រវត្តិមិនទាន់កាត់'}</span>
                        <span class="font-mono">-${fmt(s.upcomingRecUSD)}</span>
                    </div>
                    ${recListHtml}
                </div>
                <div class="flex justify-between items-center font-bold text-indigo-600 dark:text-indigo-400">
                    <span>🐖 ${isEn ? 'Reserved for Savings Goals' : 'ដក៖ លុយបម្រុងក្នុងគោលដៅសន្សំ'}</span>
                    <span class="font-mono">-${fmt(s.reservedGoalsUSD)}</span>
                </div>
                <div class="pt-2 border-t border-slate-200/80 dark:border-white/10 flex justify-between items-center font-black text-sm">
                    <span>💎 ${isEn ? 'Safe-to-Spend' : 'សល់ចាយបានពិត'}</span>
                    <span class="font-mono ${s.safeUSD < 0 ? 'text-rose-500' : 'text-emerald-600 dark:text-emerald-400'}">${fmt(s.safeUSD)}</span>
                </div>
            </div>
            ${(s.lentUSD > 0 || s.shareUSD > 0) ? `
            <div class="p-3 rounded-2xl bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200/70 dark:border-sky-800/40 text-[11px] font-bold text-sky-700 dark:text-sky-300 flex flex-wrap justify-between gap-2">
                <span>📌 ${isEn ? 'Incoming (not yet in cash):' : 'ប្រាក់រង់ចាំទទួល (មិនទាន់រាប់បញ្ចូល)៖'}</span>
                <span class="font-mono font-black">+${fmt(s.lentUSD + s.shareUSD)}</span>
            </div>` : ''}`;
        document.getElementById('safeToSpendModal')?.classList.remove('hidden');
    },
    closeSafeToSpendModal: function() { document.getElementById('safeToSpendModal')?.classList.add('hidden'); },

    // 🐖 V15.7 BUDGET ROLLOVER & SWEEP TO GOAL ENGINE
    rolloverBudgetId: null,
    openBudgetRolloverModal: function(budgetId, remainingAmt) {
        const b = (ProApp.state.budgets || []).find(x => x.id === budgetId); if (!b) return;
        ProApp.rolloverBudgetId = budgetId;
        const info = ProApp.getBudgetScheduleInfo(b);
        const amt = Math.max(0, Math.round((Number(remainingAmt) || 0) * 100) / 100);
        document.getElementById('broTitle').textContent = `បង្វិលលុយសល់៖ ${b.cat}`;
        document.getElementById('broSubtitle').textContent = `នៅសល់ ${ProApp.formatMoney(amt, b.cur)} / ថវិកា ${ProApp.formatMoney(b.limit, b.cur)}`;
        document.getElementById('broAmount').value = amt;
        const trimEl = document.getElementById('broTrimLimit');
        if (trimEl) trimEl.checked = true;
        const gSel = document.getElementById('broGoalSelect');
        if (gSel) {
            const goals = ProApp.state.goals || [];
            gSel.innerHTML = goals.map(g => `<option value="${g.id}">🐖 ${ProApp.escapeHtml(g.name)} (${ProApp.escapeHtml(g.cur || 'USD')}${g.linkedAcc && g.linkedAcc !== 'NONE' ? ' 🔗 ' + ProApp.escapeHtml(g.linkedAcc) : ''})</option>`).join('')
                + `<option value="__NEW__">➕ បង្កើតគោលដៅសន្សំថ្មី («សន្សំពីថវិកា»)</option>`;
        }
        const hintEl = document.getElementById('broRolloverHint');
        if (hintEl) {
            hintEl.textContent = info.periodMode === 'custom'
                ? `បូកលុយសល់ +${ProApp.formatMoney(amt, b.cur)} ហើយរំកិលថ្ងៃចាយទៅ ${info.totalDays} ថ្ងៃបន្ទាប់អូតូ`
                : `បូកលុយសល់ +${ProApp.formatMoney(amt, b.cur)} ថែមលើថវិកាដើម (ក្លាយជា ${ProApp.formatMoney(Math.round((b.limit + amt) * 100) / 100, b.cur)})`;
        }
        document.getElementById('budgetRolloverModal')?.classList.remove('hidden');
    },
    closeBudgetRolloverModal: function() {
        document.getElementById('budgetRolloverModal')?.classList.add('hidden');
        ProApp.rolloverBudgetId = null;
    },
    executeBudgetSweepToGoal: function() {
        const b = (ProApp.state.budgets || []).find(x => x.id === ProApp.rolloverBudgetId); if (!b) return;
        const parsed = ProApp.parseSmartAmount(document.getElementById('broAmount')?.value || '');
        const amt = parsed.amount;
        if (!(amt > 0)) { ProApp.showToast('សូមបញ្ចូលចំនួនទឹកប្រាក់!', 'error'); return; }
        const goalVal = document.getElementById('broGoalSelect')?.value || '__NEW__';
        const trimLimit = !!document.getElementById('broTrimLimit')?.checked;
        let goal = null;
        if (goalVal === '__NEW__') {
            goal = { id: ProApp.generateId(), name: '🐖 សន្សំពីថវិកាសល់', target: Math.max(amt * 5, 100), current: 0, cur: b.cur || 'USD', linkedAcc: 'NONE' };
            if (!Array.isArray(ProApp.state.goals)) ProApp.state.goals = [];
            ProApp.state.goals.push(goal);
        } else {
            goal = (ProApp.state.goals || []).find(g => g.id === goalVal);
        }
        if (!goal) return;

        const bCur = b.cur || 'USD';
        const gCur = goal.cur || 'USD';
        let addInGoalCur = amt;
        if (bCur !== gCur) {
            const usdVal = ProApp.toUSD(amt, bCur);
            const gRate = ProApp.getRateToUSD(gCur);
            if (usdVal > 0 && gRate > 0) addInGoalCur = Math.round(usdVal * gRate * 100) / 100;
        }

        if (goal.linkedAcc && goal.linkedAcc !== 'NONE') {
            const srcAcc = (b.linkedAcc && b.linkedAcc !== 'ALL' && ProApp.state.accounts.includes(b.linkedAcc))
                ? b.linkedAcc
                : (ProApp.state.accounts.find(a => a !== goal.linkedAcc) || ProApp.state.accounts[0]);
            if (srcAcc && srcAcc !== goal.linkedAcc) {
                const nowIso = ProApp.getLocalDateTimeISO();
                const pairId = 'TRF_' + ProApp.generateId();
                const outTx = { id: ProApp.generateId(), date: nowIso, cat: 'ផ្ទេរប្រាក់', desc: `🐖 បង្វិលសល់ពី ${b.cat} -> ${goal.name}`, acc: srcAcc, cur: bCur, inc: 0, exp: amt, pairId, pairType: 'transfer', pairRole: 'out' };
                const inTx = { id: ProApp.generateId(), date: nowIso, cat: 'ផ្ទេរប្រាក់', desc: `🐖 បង្វិលសល់ពី ${b.cat} <- ${srcAcc}`, acc: goal.linkedAcc, cur: bCur, inc: amt, exp: 0, pairId, pairType: 'transfer', pairRole: 'in' };
                ProApp.syncTxWrite(outTx, false);
                ProApp.syncTxWrite(inTx, false);
            } else {
                goal.current = Math.round(((Number(goal.current) || 0) + addInGoalCur) * 100) / 100;
            }
        } else {
            goal.current = Math.round(((Number(goal.current) || 0) + addInGoalCur) * 100) / 100;
        }

        if (trimLimit) {
            b.limit = Math.max(0.01, Math.round(((Number(b.limit) || 0) - amt) * 100) / 100);
            ProApp.saveBudgetsToCloud();
            ProApp.renderBudgetList();
        }
        ProApp.saveGoalsToCloud();
        ProApp.renderGoalList();
        ProApp.fireConfetti();
        ProApp.playChimeSound();
        ProApp.closeBudgetRolloverModal();
        ProApp.showToast(`🐖 បានបង្វិល ${ProApp.formatMoney(amt, bCur)} ចូល «${goal.name}» ជោគជ័យ!`, 'success');
    },
    executeBudgetRolloverNext: function() {
        const b = (ProApp.state.budgets || []).find(x => x.id === ProApp.rolloverBudgetId); if (!b) return;
        const parsed = ProApp.parseSmartAmount(document.getElementById('broAmount')?.value || '');
        const amt = parsed.amount;
        if (!(amt > 0)) { ProApp.showToast('សូមបញ្ចូលចំនួនទឹកប្រាក់!', 'error'); return; }
        const info = ProApp.getBudgetScheduleInfo(b);
        b.limit = Math.round(((Number(b.limit) || 0) + amt) * 100) / 100;
        if (info.periodMode === 'custom' && info.endStr) {
            const prevEnd = ProApp.parseLocalYMD(info.endStr);
            if (prevEnd) {
                const nextStart = new Date(prevEnd.getFullYear(), prevEnd.getMonth(), prevEnd.getDate() + 1);
                const nextEnd = new Date(nextStart.getFullYear(), nextStart.getMonth(), nextStart.getDate() + info.totalDays - 1);
                b.startDate = ProApp.getLocalDateStr(nextStart);
                b.endDate = ProApp.getLocalDateStr(nextEnd);
            }
        }
        ProApp.saveBudgetsToCloud();
        ProApp.renderBudgetList();
        ProApp.playChimeSound();
        ProApp.closeBudgetRolloverModal();
        ProApp.showToast(`⏭️ បានយោង +${ProApp.formatMoney(amt, b.cur)} ទៅថវិកា «${b.cat}» (${ProApp.formatMoney(b.limit, b.cur)})!`, 'success');
    },

    // ⚖️ V15.7 SAME-DAY PACE COMPARISON ENGINE (THIS MONTH VS LAST MONTH)
    openPaceCompareModal: function() {
        const box = document.getElementById('paceCompareBody'); if (!box) return;
        const isEn = ProApp.state.language === 'en';
        const now = new Date();
        const dayNum = now.getDate();
        const curM = ProApp.getLocalMonthStr(0, now);
        const prevM = ProApp.getLocalMonthStr(-1, now);
        const prevDateAnchor = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const prevLastDay = new Date(prevDateAnchor.getFullYear(), prevDateAnchor.getMonth() + 1, 0).getDate();
        const prevCapDay = Math.min(dayNum, prevLastDay);

        const subEl = document.getElementById('paceCompareSub');
        if (subEl) {
            subEl.textContent = isEn
                ? `${curM} (Day 1–${dayNum}) vs ${prevM} (Day 1–${prevCapDay})`
                : `ខែ ${curM} (ថ្ងៃ 1–${dayNum}) ធៀបនឹងខែ ${prevM} (ថ្ងៃ 1–${prevCapDay})`;
        }

        const hidden = ProApp.state.hiddenAccounts || [];
        const curMap = {}, prevMap = {};
        (ProApp.state.transactions || []).forEach(tx => {
            if (!tx || !tx.date || hidden.includes(tx.acc) || ProApp.isInternalMovement(tx)) return;
            const ym = tx.date.substring(0, 7);
            const d = parseInt(tx.date.substring(8, 10), 10) || 1;
            const eU = ProApp.toUSD(tx.exp, tx.cur);
            const iU = ProApp.toUSD(tx.inc, tx.cur);
            if (eU <= 0 && iU <= 0) return;
            const cat = ProApp.resolveCanonicalCat(tx.cat);
            if (ym === curM && d <= dayNum) curMap[cat] = (curMap[cat] || 0) + eU - iU;
            else if (ym === prevM && d <= prevCapDay) prevMap[cat] = (prevMap[cat] || 0) + eU - iU;
        });

        const allCats = [...new Set([...Object.keys(curMap), ...Object.keys(prevMap)])];
        const rows = [];
        let totCur = 0, totPrev = 0;
        allCats.forEach(cat => {
            const cVal = Math.max(0, Math.round((curMap[cat] || 0) * 100) / 100);
            const pVal = Math.max(0, Math.round((prevMap[cat] || 0) * 100) / 100);
            if (cVal <= 0 && pVal <= 0) return;
            totCur += cVal; totPrev += pVal;
            rows.push({ cat, cVal, pVal, diff: Math.round((cVal - pVal) * 100) / 100 });
        });
        rows.sort((a, b) => Math.max(b.cVal, b.pVal) - Math.max(a.cVal, a.pVal));
        totCur = Math.round(totCur * 100) / 100;
        totPrev = Math.round(totPrev * 100) / 100;
        const totDiff = Math.round((totCur - totPrev) * 100) / 100;
        const totPct = totPrev > 0 ? Math.round(((totCur - totPrev) / totPrev) * 100) : (totCur > 0 ? 100 : 0);
        const isBetter = totDiff <= 0;

        const fmt = v => ProApp.formatMoney(v, 'USD');
        const heroStatus = totPrev === 0 && totCur === 0
            ? (isEn ? 'No expenses yet to compare' : 'មិនទាន់មានទិន្នន័យចំណាយសម្រាប់ប្រៀបធៀបទេ')
            : (isBetter
                ? (isEn ? `🎉 ${Math.abs(totPct)}% slower (${fmt(Math.abs(totDiff))} saved!)` : `🎉 សន្សំបានល្អជាងខែមុន ${Math.abs(totPct)}% (ថយអស់ ${fmt(Math.abs(totDiff))})`)
                : (isEn ? `⚠️ ${totPct}% faster (+${fmt(totDiff)} more)` : `⚠️ ចាយលឿនជាងខែមុន ${totPct}% (លើស ${fmt(totDiff)})`));

        const rowsHtml = rows.length ? rows.map(r => {
            const maxV = Math.max(r.cVal, r.pVal, 0.01);
            const cW = Math.round((r.cVal / maxV) * 100);
            const pW = Math.round((r.pVal / maxV) * 100);
            const pctBadge = r.pVal > 0
                ? (r.diff <= 0
                    ? `<span class="text-[10px] px-1.5 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 font-black">📉 ${Math.round((r.diff / r.pVal) * 100)}%</span>`
                    : `<span class="text-[10px] px-1.5 py-0.5 rounded-md bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-300 font-black">📈 +${Math.round((r.diff / r.pVal) * 100)}%</span>`)
                : `<span class="text-[10px] px-1.5 py-0.5 rounded-md bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-300 font-black">${isEn ? 'New' : 'ថ្មី'}</span>`;
            return `
                <div class="p-3 rounded-2xl glass-input space-y-1.5">
                    <div class="flex items-center justify-between gap-2 text-xs font-bold">
                        <span class="truncate">${ProApp.escapeHtml(r.cat)}</span>
                        ${pctBadge}
                    </div>
                    <div class="space-y-1 text-[10.5px] font-mono">
                        <div class="flex items-center gap-2">
                            <span class="w-12 text-slate-500 font-sans font-bold shrink-0">${isEn ? 'Now' : 'ខែនេះ'}</span>
                            <div class="flex-1 h-2 bg-slate-200 dark:bg-zinc-700 rounded-full overflow-hidden"><div class="h-full rounded-full ${r.diff > 0 ? 'bg-rose-500' : 'bg-emerald-500'}" style="width:${cW}%"></div></div>
                            <span class="w-16 text-right font-black">${fmt(r.cVal)}</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="w-12 text-slate-400 font-sans font-bold shrink-0">${isEn ? 'Prev' : 'ខែមុន'}</span>
                            <div class="flex-1 h-2 bg-slate-200 dark:bg-zinc-700 rounded-full overflow-hidden"><div class="h-full rounded-full bg-slate-400 dark:bg-slate-500" style="width:${pW}%"></div></div>
                            <span class="w-16 text-right text-slate-500 dark:text-slate-400 font-bold">${fmt(r.pVal)}</span>
                        </div>
                    </div>
                </div>`;
        }).join('') : `<div class="text-center py-6 text-xs text-slate-400 font-bold">${isEn ? 'No category expenses yet' : 'មិនទាន់មានចំណាយតាមប្រភេទទេ'}</div>`;

        box.innerHTML = `
            <div class="p-4 rounded-2xl text-white text-center space-y-2 shadow-md" style="background: var(--t-hero-bg); border: 1.5px solid var(--t-hero-border);">
                <div class="grid grid-cols-2 gap-2">
                    <div class="p-2.5 rounded-xl bg-black/25">
                        <div class="text-[9.5px] text-white/75 font-bold">${isEn ? `This Month (1–${dayNum})` : `ខែនេះ (ថ្ងៃ 1–${dayNum})`}</div>
                        <div class="text-lg font-black font-mono text-amber-300 mt-0.5">${fmt(totCur)}</div>
                    </div>
                    <div class="p-2.5 rounded-xl bg-black/25">
                        <div class="text-[9.5px] text-white/75 font-bold">${isEn ? `Last Month (1–${prevCapDay})` : `ខែមុន (ថ្ងៃ 1–${prevCapDay})`}</div>
                        <div class="text-lg font-black font-mono text-white/90 mt-0.5">${fmt(totPrev)}</div>
                    </div>
                </div>
                <div class="text-xs font-black ${isBetter ? 'text-emerald-300' : 'text-rose-300'}">${heroStatus}</div>
            </div>
            <div class="space-y-2">${rowsHtml}</div>`;
        document.getElementById('paceCompareModal')?.classList.remove('hidden');
    },
    closePaceCompareModal: function() { document.getElementById('paceCompareModal')?.classList.add('hidden'); },

    // 💰 V15.7 PAYDAY AUTO-SPLIT PLANNER ENGINE
    ensureDefaultPaydayRules: function() {
        if (Array.isArray(ProApp.state.paydayRules) && ProApp.state.paydayRules.length > 0) return;
        const rules = [];
        (ProApp.state.budgets || []).slice(0, 3).forEach(b => {
            rules.push({ id: ProApp.generateId(), type: 'budget', target: b.cat, mode: 'fixed', value: Number(b.limit) || 50 });
        });
        (ProApp.state.goals || []).slice(0, 1).forEach(g => {
            rules.push({ id: ProApp.generateId(), type: 'goal', target: g.id, mode: 'pct', value: 20 });
        });
        if (rules.length === 0) {
            const cat0 = (ProApp.state.categories && ProApp.state.categories[0]) || '🍔 អាហារ';
            rules.push({ id: ProApp.generateId(), type: 'budget', target: cat0, mode: 'pct', value: 30 });
        }
        ProApp.state.paydayRules = rules;
    },
    openPaydaySplitModal: function() {
        ProApp.ensureDefaultPaydayRules();
        const curSel = document.getElementById('pdCur');
        const accSel = document.getElementById('pdAcc');
        if (curSel) curSel.innerHTML = ProApp.state.currencies.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        if (accSel) accSel.innerHTML = ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}</option>`).join('');
        const amtEl = document.getElementById('pdAmount');
        if (amtEl && !amtEl.value) amtEl.value = '';
        ProApp.renderPaydayRulesList();
        document.getElementById('paydaySplitModal')?.classList.remove('hidden');
        setTimeout(() => amtEl?.focus(), 160);
    },
    closePaydaySplitModal: function() { document.getElementById('paydaySplitModal')?.classList.add('hidden'); },
    savePaydayRules: function() {
        ProApp.saveUiConfigToCloud();
    },
    addPaydayRule: function() {
        if (!Array.isArray(ProApp.state.paydayRules)) ProApp.state.paydayRules = [];
        const cat0 = (ProApp.state.categories && ProApp.state.categories[0]) || '🍔 អាហារ';
        ProApp.state.paydayRules.push({ id: ProApp.generateId(), type: 'budget', target: cat0, mode: 'pct', value: 10 });
        ProApp.savePaydayRules();
        ProApp.renderPaydayRulesList();
    },
    removePaydayRule: function(idx) {
        if (!Array.isArray(ProApp.state.paydayRules)) return;
        ProApp.state.paydayRules.splice(idx, 1);
        ProApp.savePaydayRules();
        ProApp.renderPaydayRulesList();
    },
    updatePaydayRule: function(idx, field, val) {
        const r = (ProApp.state.paydayRules || [])[idx]; if (!r) return;
        if (field === 'type') {
            r.type = val;
            if (val === 'budget') r.target = (ProApp.state.categories && ProApp.state.categories[0]) || '🍔 អាហារ';
            else if (val === 'goal') r.target = (ProApp.state.goals && ProApp.state.goals[0]?.id) || '';
            else r.target = (ProApp.state.accounts && (ProApp.state.accounts[1] || ProApp.state.accounts[0])) || '🏦 ABA';
        } else if (field === 'value') {
            r.value = Math.max(0, parseFloat(val) || 0);
        } else {
            r[field] = val;
        }
        ProApp.savePaydayRules();
        ProApp.renderPaydayRulesList();
    },
    renderPaydayRulesList: function() {
        const box = document.getElementById('paydayRulesContainer');
        const sumBox = document.getElementById('paydaySummaryBox');
        if (!box) return;
        const parsed = ProApp.parseSmartAmount(document.getElementById('pdAmount')?.value || '');
        const totalAmt = parsed.amount || 0;
        let cur = document.getElementById('pdCur')?.value || 'USD';
        if (parsed.hasCurrencyStr) {
            const det = parsed.isUSD ? 'USD' : 'KHR';
            if (ProApp.state.currencies.includes(det)) cur = det;
        }
        const rules = ProApp.state.paydayRules || [];
        let allocated = 0;

        if (!rules.length) {
            box.innerHTML = `<div class="text-center py-4 text-xs text-slate-400 font-bold">ចុច «+ បន្ថែមជួរ» ដើម្បីបង្កើតគម្រោងបែងចែកប្រាក់ខែ</div>`;
        } else {
            box.innerHTML = rules.map((r, idx) => {
                const calcAmt = r.mode === 'pct'
                    ? Math.round((totalAmt * (Number(r.value) || 0) / 100) * 100) / 100
                    : (Number(r.value) || 0);
                allocated += calcAmt;

                let targetOpts = '';
                if (r.type === 'budget') {
                    targetOpts = (ProApp.state.categories || []).map(c => `<option value="${ProApp.escapeHtml(c)}" ${r.target === c ? 'selected' : ''}>${ProApp.escapeHtml(c)}</option>`).join('');
                } else if (r.type === 'goal') {
                    const gs = ProApp.state.goals || [];
                    targetOpts = gs.length
                        ? gs.map(g => `<option value="${g.id}" ${r.target === g.id ? 'selected' : ''}>🐖 ${ProApp.escapeHtml(g.name)}</option>`).join('')
                        : `<option value="">(មិនទាន់មានគោលដៅ)</option>`;
                } else {
                    targetOpts = (ProApp.state.accounts || []).map(a => `<option value="${ProApp.escapeHtml(a)}" ${r.target === a ? 'selected' : ''}>${ProApp.escapeHtml(a)}</option>`).join('');
                }

                return `
                    <div class="p-2.5 rounded-2xl glass-input space-y-2">
                        <div class="grid grid-cols-12 gap-1.5 items-center">
                            <select onchange="ProApp.updatePaydayRule(${idx}, 'type', this.value)" class="col-span-5 glass-input p-1.5 rounded-lg text-[11px] font-bold outline-none">
                                <option value="budget" ${r.type === 'budget' ? 'selected' : ''}>🎯 កំណត់ថវិកា</option>
                                <option value="goal" ${r.type === 'goal' ? 'selected' : ''}>🐖 បន្ថែមសន្សំ</option>
                                <option value="transfer" ${r.type === 'transfer' ? 'selected' : ''}>🔄 ផ្ទេរទៅកុង</option>
                            </select>
                            <select onchange="ProApp.updatePaydayRule(${idx}, 'target', this.value)" class="col-span-6 glass-input p-1.5 rounded-lg text-[11px] font-bold outline-none">${targetOpts}</select>
                            <button type="button" onclick="ProApp.vibrate(); ProApp.removePaydayRule(${idx})" class="col-span-1 h-7 rounded-lg bg-rose-500/15 text-rose-500 flex items-center justify-center text-xs cursor-pointer" title="លុប">&times;</button>
                        </div>
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-1.5">
                                <input type="number" step="any" min="0" value="${r.value}" onchange="ProApp.updatePaydayRule(${idx}, 'value', this.value)" class="glass-input w-20 px-2 py-1 rounded-lg text-xs font-mono font-black text-center outline-none">
                                <select onchange="ProApp.updatePaydayRule(${idx}, 'mode', this.value)" class="glass-input px-2 py-1 rounded-lg text-[11px] font-bold outline-none">
                                    <option value="pct" ${r.mode === 'pct' ? 'selected' : ''}>%</option>
                                    <option value="fixed" ${r.mode === 'fixed' ? 'selected' : ''}>${ProApp.escapeHtml(cur)}</option>
                                </select>
                            </div>
                            <span class="text-xs font-mono font-black text-indigo-600 dark:text-amber-300">${ProApp.formatMoney(calcAmt, cur)}</span>
                        </div>
                    </div>`;
            }).join('');
        }

        if (sumBox) {
            const left = Math.round((totalAmt - allocated) * 100) / 100;
            const over = totalAmt > 0 && left < 0;
            sumBox.innerHTML = `
                <span>បានចែក៖ <strong class="font-mono text-indigo-600 dark:text-amber-300">${ProApp.formatMoney(allocated, cur)}</strong></span>
                <span>${over ? '⚠️ លើស៖' : 'សល់សេរី៖'} <strong class="font-mono ${over ? 'text-rose-500' : 'text-emerald-600 dark:text-emerald-400'}">${ProApp.formatMoney(Math.abs(left), cur)}</strong></span>`;
        }
    },
    executePaydaySplit: function() {
        const parsed = ProApp.parseSmartAmount(document.getElementById('pdAmount')?.value || '');
        const totalAmt = parsed.amount;
        let cur = document.getElementById('pdCur')?.value || 'USD';
        if (parsed.hasCurrencyStr) {
            const det = parsed.isUSD ? 'USD' : 'KHR';
            if (ProApp.state.currencies.includes(det)) cur = det;
        }
        const acc = document.getElementById('pdAcc')?.value || ProApp.state.accounts[0] || '🏦 ABA';
        const logInc = !!document.getElementById('pdLogIncome')?.checked;
        if (!(totalAmt > 0)) { ProApp.showToast('សូមបញ្ចូលចំនួនប្រាក់ខែ!', 'error'); return; }

        const rules = ProApp.state.paydayRules || [];
        const nowIso = ProApp.getLocalDateTimeISO();
        let budgetUpdated = 0, goalUpdated = 0, trfCount = 0;

        if (logInc) {
            const salaryCat = (ProApp.state.categories || []).find(c => /ប្រាក់ខែ|salary/i.test(c)) || ProApp.state.categories[0] || '💰 ប្រាក់ខែ';
            ProApp.syncTxWrite({
                id: ProApp.generateId(),
                date: nowIso,
                cat: salaryCat,
                desc: '💰 បើកប្រាក់ខែ (Payday Auto-Split)',
                acc, cur, inc: totalAmt, exp: 0
            }, true);
        }

        const convertAmt = (val, fromC, toC) => {
            if (fromC === toC) return Math.round(val * 100) / 100;
            const u = ProApp.toUSD(val, fromC);
            const r = ProApp.getRateToUSD(toC);
            return (u > 0 && r > 0) ? Math.round(u * r * 100) / 100 : val;
        };

        rules.forEach(r => {
            const rawAmt = r.mode === 'pct'
                ? Math.round((totalAmt * (Number(r.value) || 0) / 100) * 100) / 100
                : (Number(r.value) || 0);
            if (!(rawAmt > 0)) return;

            if (r.type === 'budget' && r.target) {
                const existing = (ProApp.state.budgets || []).find(b => ProApp.normalizeCatName(b.cat) === ProApp.normalizeCatName(r.target));
                if (existing) {
                    existing.limit = convertAmt(rawAmt, cur, existing.cur || cur);
                } else {
                    if (!Array.isArray(ProApp.state.budgets)) ProApp.state.budgets = [];
                    ProApp.state.budgets.push({ id: ProApp.generateId(), cat: r.target, limit: rawAmt, cur, linkedAcc: acc, autoConvert: true, periodMode: 'monthly', freqTimes: 1, freqDays: 1 });
                }
                budgetUpdated++;
            } else if (r.type === 'goal' && r.target) {
                const g = (ProApp.state.goals || []).find(x => x.id === r.target);
                if (g) {
                    if (g.linkedAcc && g.linkedAcc !== 'NONE' && g.linkedAcc !== acc) {
                        const pairId = 'TRF_' + ProApp.generateId();
                        ProApp.syncTxWrite({ id: ProApp.generateId(), date: nowIso, cat: 'ផ្ទេរប្រាក់', desc: `💰 បែងចែកសន្សំ -> ${g.name}`, acc, cur, inc: 0, exp: rawAmt, pairId, pairType: 'transfer', pairRole: 'out' }, false);
                        ProApp.syncTxWrite({ id: ProApp.generateId(), date: nowIso, cat: 'ផ្ទេរប្រាក់', desc: `💰 បែងចែកសន្សំ <- ${acc}`, acc: g.linkedAcc, cur, inc: rawAmt, exp: 0, pairId, pairType: 'transfer', pairRole: 'in' }, false);
                    } else {
                        g.current = Math.round(((Number(g.current) || 0) + convertAmt(rawAmt, cur, g.cur || 'USD')) * 100) / 100;
                    }
                    goalUpdated++;
                }
            } else if (r.type === 'transfer' && r.target && r.target !== acc) {
                const pairId = 'TRF_' + ProApp.generateId();
                ProApp.syncTxWrite({ id: ProApp.generateId(), date: nowIso, cat: 'ផ្ទេរប្រាក់', desc: `💰 បែងចែកប្រាក់ខែ -> ${r.target}`, acc, cur, inc: 0, exp: rawAmt, pairId, pairType: 'transfer', pairRole: 'out' }, false);
                ProApp.syncTxWrite({ id: ProApp.generateId(), date: nowIso, cat: 'ផ្ទេរប្រាក់', desc: `💰 បែងចែកប្រាក់ខែ <- ${acc}`, acc: r.target, cur, inc: rawAmt, exp: 0, pairId, pairType: 'transfer', pairRole: 'in' }, false);
                trfCount++;
            }
        });

        if (budgetUpdated > 0) { ProApp.saveBudgetsToCloud(); ProApp.renderBudgetList(); }
        if (goalUpdated > 0) { ProApp.saveGoalsToCloud(); ProApp.renderGoalList(); }
        ProApp.fireConfetti();
        ProApp.playChimeSound();
        ProApp.closePaydaySplitModal();
        ProApp.showToast(`🚀 បានបែងចែកប្រាក់ខែជោគជ័យ! (ថវិកា ${budgetUpdated} • សន្សំ ${goalUpdated} • ផ្ទេរ ${trfCount})`, 'success', '', null, 4500);
    },

    // 🎛️ V15.8 MODULAR FEATURE MANAGER ENGINE
    getDefaultFeatures: function() {
        return {
            reconcile: true,
            installments: true,
            splitCategory: true,
            shoppingList: true,
            dupGuard: true,
            safeToSpend: true,
            budgetRollover: true,
            paceCompare: true,
            paydaySplit: true
        };
    },
    getEnabledFeatures: function() {
        const defs = ProApp.getDefaultFeatures();
        const cur = (ProApp.state && ProApp.state.enabledFeatures && typeof ProApp.state.enabledFeatures === 'object') ? ProApp.state.enabledFeatures : {};
        return Object.assign({}, defs, cur);
    },
    isFeatureEnabled: function(key) {
        const map = ProApp.getEnabledFeatures();
        return map[key] !== false;
    },
    applyEnabledFeaturesUI: function() {
        const map = ProApp.getEnabledFeatures();
        document.querySelectorAll('[data-feat]').forEach(el => {
            const k = el.getAttribute('data-feat');
            if (k) el.classList.toggle('hidden', map[k] === false);
        });
        const sumEl = document.getElementById('cfgEnabledFeatSummary');
        if (sumEl) {
            const keys = Object.keys(ProApp.getDefaultFeatures());
            const activeCnt = keys.filter(k => map[k] !== false).length;
            sumEl.textContent = ProApp.state.language === 'en'
                ? `${activeCnt} / ${keys.length} smart features active`
                : `កំពុងបើកប្រើ ${activeCnt} / ${keys.length} មុខងារ`;
        }
    },
    openFeatureManagerModal: function() {
        ProApp.renderFeatureManagerList();
        document.getElementById('featureManagerModal')?.classList.remove('hidden');
    },
    closeFeatureManagerModal: function() {
        document.getElementById('featureManagerModal')?.classList.add('hidden');
    },
    toggleFeatureFlag: function(key, enabled) {
        if (!ProApp.state.enabledFeatures || typeof ProApp.state.enabledFeatures !== 'object') {
            ProApp.state.enabledFeatures = ProApp.getDefaultFeatures();
        }
        ProApp.state.enabledFeatures[key] = !!enabled;
        ProApp.applyEnabledFeaturesUI();
        ProApp.updateDashboard();
        ProApp.saveAppearanceToLocal();
        ProApp.saveUiConfigToCloud();
    },
    setFeaturePreset: function(mode) {
        const defs = ProApp.getDefaultFeatures();
        const next = {};
        Object.keys(defs).forEach(k => { next[k] = (mode === 'all'); });
        ProApp.state.enabledFeatures = next;
        ProApp.applyEnabledFeaturesUI();
        ProApp.renderFeatureManagerList();
        ProApp.updateDashboard();
        ProApp.saveAppearanceToLocal();
        ProApp.saveUiConfigToCloud();
        ProApp.showToast(mode === 'all' ? '✨ បានបើកមុខងារទាំងអស់!' : '🌿 បានបិទមុខងារបន្ថែមទាំងអស់!', 'success');
    },
    renderFeatureManagerList: function() {
        const box = document.getElementById('featureManagerList'); if (!box) return;
        const map = ProApp.getEnabledFeatures();
        const isEn = ProApp.state.language === 'en';
        const catalog = [
            { key: 'reconcile', icon: '⚖️', km: 'ផ្ទៀងសមតុល្យពិត ១ ចុច', en: '1-Tap Account Reconcile', descKm: 'ប៊ូតុង ⚖️ លើកាតគណនីសម្រាប់កែលេខឱ្យត្រូវលុយពិត', descEn: 'Adjust account balance to real cash/bank' },
            { key: 'installments', icon: '📆', km: 'បង់រំលស់ & តុងទីន', en: 'Installments & Tontine', descKm: 'រាប់ខែបង់រំលស់អូតូ និងតាមដានក្បាល/ជើងតុងទីន', descEn: 'Track installment months & tontine hands' },
            { key: 'splitCategory', icon: '🧾', km: 'បំបែកវិក្កយបត្រច្រើនប្រភេទ', en: 'Split Receipt Categories', descKm: 'បំបែកចំណាយ ១ វិក្កយបត្រចូលច្រើនប្រភេទក្នុងម្តង', descEn: 'Split one bill into multiple categories' },
            { key: 'shoppingList', icon: '🛒', km: 'បញ្ជីរបស់ត្រូវទិញភ្ជាប់ថវិកា', en: 'Budget Shopping List', descKm: 'កត់របស់ត្រូវទិញ ធៀបថវិកា រួចធីក ១ ដងកត់ចំណាយ', descEn: 'Plan purchases against budget & 1-tap log' },
            { key: 'dupGuard', icon: '🛡️', km: 'ការពារកត់ស្ទួន & លុយធ្លាយ', en: 'Duplicate Guard & Money Leak', descKm: 'ដាស់តឿនពេលកត់ស្ទួន និងវិភាគចំណាយតូចៗប្រចាំឆ្នាំ', descEn: 'Prevent double logs & spot small leaks' },
            { key: 'safeToSpend', icon: '💎', km: 'លុយចាយបានពិតប្រាកដ', en: 'Safe-to-Spend Balance', descKm: 'បង្ហាញលុយសេរីក្រោយដកបំណុល ចំណាយកំណត់ និងសន្សំ', descEn: 'Real free cash after obligations' },
            { key: 'budgetRollover', icon: '🐖', km: 'បង្វិលលុយសល់ពីថវិកា', en: 'Budget Surplus Rollover', descKm: 'ប៊ូតុង 🐖 លើកាតថវិកាដើម្បីបង្វិលចូលសន្សំឬយោង', descEn: 'Sweep leftover budget to goals or next cycle' },
            { key: 'paceCompare', icon: '⚖️', km: 'ធៀបល្បឿនចាយខែមុន', en: 'Same-Day Pace Compare', descKm: 'ប្រៀបធៀបចំណាយខែនេះ vs ខែមុនត្រឹមថ្ងៃស្មើគ្នា', descEn: 'Compare month-to-date vs last month' },
            { key: 'paydaySplit', icon: '💰', km: 'បែងចែកប្រាក់ខែអូតូ', en: 'Payday Auto-Split', descKm: 'គំរូចែកប្រាក់ខែ ១ ចុចចូលថវិកា សន្សំ និងគណនី', descEn: '1-tap salary allocation template' }
        ];
        box.innerHTML = catalog.map(f => {
            const checked = map[f.key] !== false;
            return `
                <label class="flex items-center justify-between gap-3 p-3 rounded-2xl glass-input cursor-pointer hover:border-indigo-400 transition">
                    <div class="flex items-center gap-2.5 min-w-0">
                        <div class="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/10 flex items-center justify-center text-base shrink-0">${f.icon}</div>
                        <div class="min-w-0">
                            <div class="text-xs font-black truncate">${ProApp.escapeHtml(isEn ? f.en : f.km)}</div>
                            <div class="text-[10px] text-slate-500 dark:text-slate-400 truncate">${ProApp.escapeHtml(isEn ? f.descEn : f.descKm)}</div>
                        </div>
                    </div>
                    <span class="ios-switch"><input type="checkbox" ${checked ? 'checked' : ''} onchange="ProApp.vibrate(); ProApp.toggleFeatureFlag('${f.key}', this.checked)"><span class="ios-slider"></span></span>
                </label>`;
        }).join('');
    },

    // ⚖️ V15.8 QUICK ACCOUNT RECONCILE ENGINE
    reconcileTargetAcc: '',
    getAccountCurrencyBalance: function(acc, cur) {
        let bal = 0;
        (ProApp.state.transactions || []).forEach(tx => {
            if (tx.acc === acc && (tx.cur || 'USD') === cur) {
                bal += (Number(tx.inc) || 0) - (Number(tx.exp) || 0);
            }
        });
        return Math.round(bal * 100) / 100;
    },
    openReconcileModal: function(accName) {
        ProApp.reconcileTargetAcc = accName;
        document.getElementById('recAccTitle').textContent = `ផ្ទៀងសមតុល្យ៖ ${accName}`;
        const curSel = document.getElementById('rcnCur');
        const catSel = document.getElementById('rcnCat');
        if (curSel) {
            curSel.innerHTML = (ProApp.state.currencies || ['USD', 'KHR']).map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
            const firstActiveCur = (ProApp.state.currencies || []).find(c => ProApp.getAccountCurrencyBalance(accName, c) !== 0);
            if (firstActiveCur) curSel.value = firstActiveCur;
        }
        if (catSel) {
            const cats = ProApp.state.categories || ['ផ្សេងៗ'];
            catSel.innerHTML = cats.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
            const otherCat = cats.find(c => /ផ្សេង|other/i.test(c)) || cats[cats.length - 1];
            if (otherCat) catSel.value = otherCat;
        }
        const actEl = document.getElementById('rcnActualVal');
        if (actEl) actEl.value = '';
        ProApp.updateReconcilePreview();
        document.getElementById('reconcileModal')?.classList.remove('hidden');
        setTimeout(() => actEl?.focus(), 160);
    },
    closeReconcileModal: function() {
        document.getElementById('reconcileModal')?.classList.add('hidden');
        ProApp.reconcileTargetAcc = '';
    },
    updateReconcilePreview: function() {
        const acc = ProApp.reconcileTargetAcc; if (!acc) return;
        const cur = document.getElementById('rcnCur')?.value || 'USD';
        const curBal = ProApp.getAccountCurrencyBalance(acc, cur);
        const curEl = document.getElementById('rcnCurrentVal');
        if (curEl) curEl.textContent = ProApp.formatMoney(curBal, cur);
        const rawVal = (document.getElementById('rcnActualVal')?.value || '').trim();
        const preview = document.getElementById('rcnDiffPreview');
        if (!preview) return;
        if (rawVal === '') {
            preview.textContent = 'បញ្ចូលសមតុល្យពិតដើម្បីគណនាប្រាក់ខុសគ្នា';
            preview.className = 'p-2.5 rounded-xl bg-slate-100 dark:bg-black/30 border border-slate-200/70 dark:border-white/10 text-xs font-extrabold text-center';
            return;
        }
        const parsed = ProApp.parseSmartAmount(rawVal);
        const actualBal = parsed.amount;
        const diff = Math.round((actualBal - curBal) * 100) / 100;
        if (Math.abs(diff) < 0.005) {
            preview.textContent = '✅ សមតុល្យត្រូវគ្នា ១០០%! មិនបាច់កែតម្រូវទេ';
            preview.className = 'p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300/60 text-emerald-700 dark:text-emerald-300 text-xs font-black text-center';
        } else if (diff < 0) {
            preview.textContent = `🔴 ខ្វះ ${ProApp.formatMoney(Math.abs(diff), cur)} → នឹងកត់ជា «ចំណាយកែតម្រូវ»`;
            preview.className = 'p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300/60 text-rose-600 dark:text-rose-300 text-xs font-black text-center';
        } else {
            preview.textContent = `🟢 លើស +${ProApp.formatMoney(diff, cur)} → នឹងកត់ជា «ចំណូលកែតម្រូវ»`;
            preview.className = 'p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300/60 text-emerald-700 dark:text-emerald-300 text-xs font-black text-center';
        }
    },
    submitReconcile: function() {
        const acc = ProApp.reconcileTargetAcc; if (!acc) return;
        const cur = document.getElementById('rcnCur')?.value || 'USD';
        const rawVal = (document.getElementById('rcnActualVal')?.value || '').trim();
        if (rawVal === '') { ProApp.showToast('សូមបញ្ចូលសមតុល្យពិត!', 'error'); return; }
        const curBal = ProApp.getAccountCurrencyBalance(acc, cur);
        const actualBal = ProApp.parseSmartAmount(rawVal).amount;
        const diff = Math.round((actualBal - curBal) * 100) / 100;
        if (Math.abs(diff) < 0.005) {
            ProApp.showToast('✅ សមតុល្យត្រូវគ្នារួចហើយ!', 'success');
            ProApp.closeReconcileModal();
            return;
        }
        const cat = document.getElementById('rcnCat')?.value || 'ផ្សេងៗ';
        const newTx = {
            id: ProApp.generateId(),
            date: ProApp.getLocalDateTimeISO(),
            cat: cat,
            desc: `⚖️ ផ្ទៀងសមតុល្យពិត (${ProApp.formatMoney(curBal, cur)} → ${ProApp.formatMoney(actualBal, cur)})`,
            acc: acc,
            cur: cur,
            inc: diff > 0 ? diff : 0,
            exp: diff < 0 ? Math.abs(diff) : 0
        };
        ProApp.playChimeSound();
        ProApp.syncTxWrite(newTx, false).then(() => {
            ProApp.showToast(`⚖️ បានផ្ទៀងសមតុល្យ «${acc}» ត្រូវគ្នា ១០០%!`, 'success');
        });
        ProApp.closeReconcileModal();
    },

    // 📆 V15.8 INSTALLMENTS & 🎲 TONTINE ENGINE
    toggleRecInstallmentFields: function() {
        const on = !!document.getElementById('recIsInstallment')?.checked;
        document.getElementById('recInstallmentWrap')?.classList.toggle('hidden', !on);
    },
    payNextInstallmentTerm: function(recId) {
        const r = (ProApp.state.recurrings || []).find(x => x.id === recId); if (!r) return;
        const tot = Number(r.totalTerms) || 0;
        const paid = Number(r.paidTerms) || 0;
        if (tot <= 0 || paid >= tot) return;
        const nextNum = paid + 1;
        const newTx = {
            id: ProApp.generateId(),
            date: ProApp.getLocalDateTimeISO(),
            cat: r.cat,
            desc: `${r.desc} (ខែ ${nextNum}/${tot})`,
            acc: r.acc,
            cur: r.cur || 'USD',
            inc: Number(r.inc) || 0,
            exp: Number(r.exp) || 0
        };
        r.paidTerms = nextNum;
        r.lastPostedMonth = ProApp.getLocalMonthStr(0);
        if (nextNum >= tot) ProApp.fireConfetti();
        ProApp.playChimeSound();
        ProApp.syncTxWrite(newTx, true);
        ProApp.saveRecurringsToCloud();
        ProApp.renderRecurringList();
        ProApp.showToast(`📆 បានកត់បង់រំលស់ «${r.desc}» ខែ ${nextNum}/${tot}!`, 'success');
    },
    openTontineModal: function(editId = null) {
        const modalEl = document.getElementById('tontineModal'); if (!modalEl) return;
        const curSel = document.getElementById('tnCur');
        const accSel = document.getElementById('tnAcc');
        const saveBtn = document.getElementById('tnSaveBtn');
        if (curSel) curSel.innerHTML = ProApp.state.currencies.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        if (accSel) accSel.innerHTML = ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}</option>`).join('');
        if (editId) {
            const t = (ProApp.state.tontines || []).find(x => x.id === editId);
            if (t) {
                document.getElementById('tnName').value = t.name || '';
                document.getElementById('tnHandAmt').value = t.handAmount || '';
                if (curSel && ProApp.state.currencies.includes(t.cur)) curSel.value = t.cur;
                if (accSel && ProApp.state.accounts.includes(t.acc)) accSel.value = t.acc;
                document.getElementById('tnTotalHands').value = t.totalHands || 12;
                document.getElementById('tnPaidHands').value = t.paidHands || 0;
                document.getElementById('tnStatus').value = t.status || 'ALIVE';
                document.getElementById('tnCycle').value = t.cycle || '';
                modalEl.setAttribute('data-edit-id', editId);
                if (saveBtn) saveBtn.textContent = '✏️ រក្សាទុកការកែប្រែ';
            }
        } else {
            document.getElementById('tnName').value = '';
            document.getElementById('tnHandAmt').value = '';
            document.getElementById('tnTotalHands').value = '12';
            document.getElementById('tnPaidHands').value = '0';
            document.getElementById('tnStatus').value = 'ALIVE';
            document.getElementById('tnCycle').value = '';
            modalEl.removeAttribute('data-edit-id');
            if (saveBtn) saveBtn.textContent = 'រក្សាទុកតុងទីន';
        }
        ProApp.renderTontineList();
        modalEl.classList.remove('hidden');
    },
    closeTontineModal: function() {
        const m = document.getElementById('tontineModal');
        m?.classList.add('hidden');
        m?.removeAttribute('data-edit-id');
    },
    saveTontine: function() {
        const name = (document.getElementById('tnName')?.value || '').trim();
        const parsed = ProApp.parseSmartAmount(document.getElementById('tnHandAmt')?.value || '');
        const handAmount = parsed.amount;
        let cur = document.getElementById('tnCur')?.value || 'USD';
        if (parsed.hasCurrencyStr) cur = parsed.isUSD ? 'USD' : 'KHR';
        const acc = document.getElementById('tnAcc')?.value || ProApp.state.accounts[0] || '🏦 ABA';
        const totalHands = Math.max(2, parseInt(document.getElementById('tnTotalHands')?.value, 10) || 12);
        const paidHands = Math.min(totalHands, Math.max(0, parseInt(document.getElementById('tnPaidHands')?.value, 10) || 0));
        const status = document.getElementById('tnStatus')?.value || 'ALIVE';
        const cycle = (document.getElementById('tnCycle')?.value || '').trim();
        if (!name || handAmount <= 0) { ProApp.showToast('សូមបញ្ចូលឈ្មោះ និងទឹកប្រាក់ ១ ក្បាល!', 'error'); return; }
        if (!Array.isArray(ProApp.state.tontines)) ProApp.state.tontines = [];
        const modalEl = document.getElementById('tontineModal');
        const editId = modalEl?.getAttribute('data-edit-id');
        if (editId) {
            const t = ProApp.state.tontines.find(x => x.id === editId);
            if (t) Object.assign(t, { name, handAmount, cur, acc, totalHands, paidHands, status, cycle });
            modalEl.removeAttribute('data-edit-id');
            if (document.getElementById('tnSaveBtn')) document.getElementById('tnSaveBtn').textContent = 'រក្សាទុកតុងទីន';
            ProApp.showToast('✏️ បានកែប្រែតុងទីន!', 'success');
        } else {
            ProApp.state.tontines.push({ id: ProApp.generateId(), name, handAmount, cur, acc, totalHands, paidHands, totalPaidAmt: 0, wonAmount: 0, status, cycle });
            ProApp.showToast(`🎲 បានបន្ថែមតុងទីន «${name}»!`, 'success');
        }
        ProApp.saveTontinesToCloud();
        ProApp.renderTontineList();
        document.getElementById('tnName').value = '';
        document.getElementById('tnHandAmt').value = '';
    },
    payTontineHand: function(id) {
        const t = (ProApp.state.tontines || []).find(x => x.id === id); if (!t) return;
        const nextHand = (Number(t.paidHands) || 0) + 1;
        const defVal = String(t.handAmount || '');
        const raw = prompt(`បង់តុងទីន «${t.name}» ជើងទី ${nextHand}/${t.totalHands}
វាយចំនួនទឹកប្រាក់បង់ជាក់ស្តែង (${t.cur})៖`, defVal);
        if (raw === null) return;
        const parsed = ProApp.parseSmartAmount(raw);
        if (!(parsed.amount > 0)) { ProApp.showToast('ចំនួនទឹកប្រាក់មិនត្រឹមត្រូវ!', 'error'); return; }
        t.paidHands = Math.min(t.totalHands, nextHand);
        t.totalPaidAmt = Math.round(((Number(t.totalPaidAmt) || 0) + parsed.amount) * 100) / 100;
        const tx = {
            id: ProApp.generateId(),
            date: ProApp.getLocalDateTimeISO(),
            cat: '🎲 តុងទីន',
            desc: `🎲 បង់តុងទីន ${t.name} (ជើងទី ${t.paidHands}/${t.totalHands})`,
            acc: t.acc || ProApp.state.accounts[0],
            cur: t.cur || 'USD',
            inc: 0,
            exp: parsed.amount
        };
        if (!ProApp.state.categories.includes('🎲 តុងទីន')) ProApp.state.categories.push('🎲 តុងទីន');
        ProApp.playChimeSound();
        ProApp.syncTxWrite(tx, true);
        ProApp.saveTontinesToCloud();
        ProApp.renderTontineList();
        ProApp.showToast(`✅ បានបង់តុងទីនជើងទី ${t.paidHands}/${t.totalHands} (${ProApp.formatMoney(parsed.amount, t.cur)})!`, 'success');
    },
    winTontineBid: function(id) {
        const t = (ProApp.state.tontines || []).find(x => x.id === id); if (!t) return;
        const estPayout = Math.round((t.handAmount || 0) * Math.max(1, (t.totalHands || 1) - 1));
        const raw = prompt(`🎉 ដេញបានតុងទីន «${t.name}»!
វាយចំនួនទឹកប្រាក់ដែលទទួលបានសរុប (${t.cur})៖`, String(estPayout));
        if (raw === null) return;
        const parsed = ProApp.parseSmartAmount(raw);
        if (!(parsed.amount > 0)) return;
        t.status = 'DEAD';
        t.wonAmount = Math.round(((Number(t.wonAmount) || 0) + parsed.amount) * 100) / 100;
        const tx = {
            id: ProApp.generateId(),
            date: ProApp.getLocalDateTimeISO(),
            cat: '🎲 តុងទីន',
            desc: `🎉 ដេញបានតុងទីន ${t.name}`,
            acc: t.acc || ProApp.state.accounts[0],
            cur: t.cur || 'USD',
            inc: parsed.amount,
            exp: 0
        };
        if (!ProApp.state.categories.includes('🎲 តុងទីន')) ProApp.state.categories.push('🎲 តុងទីន');
        ProApp.fireConfetti();
        ProApp.playChimeSound();
        ProApp.syncTxWrite(tx, true);
        ProApp.saveTontinesToCloud();
        ProApp.renderTontineList();
        ProApp.showToast(`🎉 បានទទួលប្រាក់ដេញតុងទីន +${ProApp.formatMoney(parsed.amount, t.cur)}!`, 'success');
    },
    deleteTontine: function(id) {
        const idx = (ProApp.state.tontines || []).findIndex(x => x.id === id); if (idx < 0) return;
        const removed = ProApp.state.tontines.splice(idx, 1)[0];
        ProApp.saveTontinesToCloud();
        ProApp.renderTontineList();
        ProApp.showToast(`🗑️ បានលុបតុងទីន «${removed.name}»`, 'info', '↩️ ត្រឡប់វិញ', () => {
            ProApp.state.tontines.splice(Math.min(idx, ProApp.state.tontines.length), 0, removed);
            ProApp.saveTontinesToCloud(); ProApp.renderTontineList();
        }, 5000);
    },
    saveTontinesToCloud: function() {
        ProApp.writeCloudNode('tontines', ProApp.state.tontines || []);
    },
    renderTontineList: function() {
        const box = document.getElementById('tontineListContainer'); if (!box) return;
        const list = ProApp.state.tontines || [];
        if (!list.length) {
            box.innerHTML = `<div class="text-center py-8 text-xs text-slate-400 font-bold">មិនទាន់មានកំណត់ត្រាតុងទីនទេ</div>`;
            return;
        }
        box.innerHTML = list.map(t => {
            const tot = Math.max(1, Number(t.totalHands) || 1);
            const paid = Math.min(tot, Number(t.paidHands) || 0);
            const pct = Math.round((paid / tot) * 100);
            const isDead = t.status === 'DEAD';
            const done = paid >= tot;
            return `
                <div class="p-3 rounded-2xl glass-input space-y-2 ${done ? 'opacity-75' : ''}">
                    <div class="flex items-center justify-between gap-2">
                        <div class="min-w-0">
                            <div class="text-xs font-black truncate flex items-center gap-1.5 flex-wrap">
                                <span>${ProApp.escapeHtml(t.name)}</span>
                                <span class="text-[9px] px-1.5 py-0.5 rounded font-black ${isDead ? 'bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-300' : 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300'}">${isDead ? '🔴 ងាប់ (ដេញរួច)' : '🟢 រស់'}</span>
                            </div>
                            <div class="text-[10px] text-slate-500 font-bold mt-0.5">ក្បាល ${ProApp.formatMoney(t.handAmount, t.cur)} • បង់ ${paid}/${tot} ជើង${t.cycle ? ' • ' + ProApp.escapeHtml(t.cycle) : ''}</div>
                        </div>
                        <div class="flex items-center gap-1 shrink-0">
                            ${!done ? `<button type="button" onclick="ProApp.vibrate(); ProApp.payTontineHand('${t.id}')" class="px-2 py-1 rounded-lg bg-blue-600 text-white text-[10px] font-extrabold cursor-pointer active:scale-95">បង់ ១ ជើង</button>` : '<span class="text-[10px] text-emerald-600 font-black">ចប់ ✅</span>'}
                            ${!isDead ? `<button type="button" onclick="ProApp.vibrate(); ProApp.winTontineBid('${t.id}')" class="px-2 py-1 rounded-lg bg-amber-500 text-slate-950 text-[10px] font-black cursor-pointer active:scale-95">🎉 ដេញ</button>` : ''}
                        </div>
                    </div>
                    <div class="w-full h-1.5 bg-slate-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                        <div class="h-full rounded-full ${done ? 'bg-emerald-500' : (isDead ? 'bg-rose-500' : 'bg-indigo-500')}" style="width:${pct}%"></div>
                    </div>
                    <div class="flex items-center justify-between text-[10px] font-bold text-slate-500">
                        <span>បានបង់សរុប៖ <strong class="font-mono text-rose-500">${ProApp.formatMoney(t.totalPaidAmt || 0, t.cur)}</strong>${t.wonAmount > 0 ? ` • ដេញបាន <strong class="font-mono text-emerald-500">${ProApp.formatMoney(t.wonAmount, t.cur)}</strong>` : ''}</span>
                        <span class="flex items-center gap-1.5">
                            <button type="button" onclick="ProApp.openTontineModal('${t.id}')" class="text-blue-500 hover:underline cursor-pointer">កែ</button>
                            <button type="button" onclick="ProApp.deleteTontine('${t.id}')" class="text-rose-500 hover:underline cursor-pointer">លុប</button>
                        </span>
                    </div>
                </div>`;
        }).join('');
    },

    // 🧾 V15.8 SPLIT CATEGORY RECEIPT ENGINE (INSIDE smartAddModal)
    splitCatRows: [],
    initSplitCatForm: function() {
        const curSel = document.getElementById('scCur');
        const accSel = document.getElementById('scAcc');
        const dateEl = document.getElementById('scDate');
        if (curSel) curSel.innerHTML = ProApp.state.currencies.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        if (accSel) accSel.innerHTML = ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}</option>`).join('');
        if (dateEl && !dateEl.value) dateEl.value = ProApp.getLocalDateTimeISO();
        const cats = ProApp.state.categories || ['🍔 អាហារ', 'ផ្សេងៗ'];
        if (!ProApp.splitCatRows || ProApp.splitCatRows.length < 2) {
            ProApp.splitCatRows = [
                { cat: cats[0] || '🍔 អាហារ', amount: '', note: '' },
                { cat: cats[1] || cats[0] || 'ផ្សេងៗ', amount: '', note: '' }
            ];
        }
        ProApp.renderSplitCatRows();
    },
    addSplitCatRow: function() {
        const cats = ProApp.state.categories || ['ផ្សេងៗ'];
        const pick = cats[ProApp.splitCatRows.length % cats.length] || cats[0];
        ProApp.splitCatRows.push({ cat: pick, amount: '', note: '' });
        ProApp.renderSplitCatRows();
    },
    removeSplitCatRow: function(idx) {
        if (ProApp.splitCatRows.length <= 1) return;
        ProApp.splitCatRows.splice(idx, 1);
        ProApp.renderSplitCatRows();
    },
    updateSplitCatRow: function(idx, field, val) {
        if (!ProApp.splitCatRows[idx]) return;
        ProApp.splitCatRows[idx][field] = val;
        ProApp.updateSplitCatSummary();
    },
    renderSplitCatRows: function() {
        const wrap = document.getElementById('splitCatRowsWrap'); if (!wrap) return;
        const cats = ProApp.state.categories || ['ផ្សេងៗ'];
        wrap.innerHTML = ProApp.splitCatRows.map((r, idx) => `
            <div class="grid grid-cols-12 gap-1.5 items-center">
                <select onchange="ProApp.updateSplitCatRow(${idx}, 'cat', this.value)" class="col-span-5 glass-input p-2 rounded-xl text-[11px] font-bold outline-none">${cats.map(c => `<option value="${ProApp.escapeHtml(c)}" ${r.cat === c ? 'selected' : ''}>${ProApp.escapeHtml(c)}</option>`).join('')}</select>
                <input type="text" value="${ProApp.escapeHtml(r.amount)}" placeholder="ចំនួន" oninput="ProApp.updateSplitCatRow(${idx}, 'amount', this.value)" class="col-span-3 glass-input p-2 rounded-xl text-xs font-mono font-black text-rose-600 dark:text-rose-400 outline-none">
                <input type="text" value="${ProApp.escapeHtml(r.note)}" placeholder="ចំណាំ" oninput="ProApp.updateSplitCatRow(${idx}, 'note', this.value)" class="col-span-3 glass-input p-2 rounded-xl text-[11px] outline-none">
                <button type="button" onclick="ProApp.removeSplitCatRow(${idx})" class="col-span-1 h-8 rounded-lg bg-rose-500/15 text-rose-500 text-xs font-bold cursor-pointer">&times;</button>
            </div>`).join('');
        ProApp.updateSplitCatSummary();
    },
    updateSplitCatSummary: function() {
        const bar = document.getElementById('splitCatSummaryBar'); if (!bar) return;
        const cur = document.getElementById('scCur')?.value || 'USD';
        const totalBill = ProApp.parseSmartAmount(document.getElementById('scTotalBill')?.value || '').amount || 0;
        let sumParts = 0;
        (ProApp.splitCatRows || []).forEach(r => { sumParts += ProApp.parseSmartAmount(r.amount).amount || 0; });
        sumParts = Math.round(sumParts * 100) / 100;
        if (totalBill > 0) {
            const diff = Math.round((totalBill - sumParts) * 100) / 100;
            const diffStr = Math.abs(diff) < 0.005
                ? '<span class="text-emerald-600 dark:text-emerald-400">✅ គ្រប់ចំនួន!</span>'
                : (diff > 0 ? `<span class="text-amber-600 dark:text-amber-400">សល់ ${ProApp.formatMoney(diff, cur)}</span>` : `<span class="text-rose-500">លើស ${ProApp.formatMoney(Math.abs(diff), cur)}</span>`);
            bar.innerHTML = `<span>សរុបបំបែក៖ <strong class="font-mono">${ProApp.formatMoney(sumParts, cur)}</strong></span>${diffStr}`;
        } else {
            bar.innerHTML = `<span>សរុបទាំងអស់៖</span><strong class="font-mono text-rose-600 dark:text-rose-400">${ProApp.formatMoney(sumParts, cur)}</strong>`;
        }
    },
    submitSplitCatForm: function() {
        const cur = document.getElementById('scCur')?.value || 'USD';
        const acc = document.getElementById('scAcc')?.value || ProApp.state.accounts[0] || '🏦 ABA';
        const chosenDate = (document.getElementById('scDate')?.value || '').trim();
        const dateIso = chosenDate ? (chosenDate.length === 16 ? chosenDate + ':00' : chosenDate) : ProApp.getLocalDateTimeISO();
        const commonDesc = (document.getElementById('scCommonDesc')?.value || '').trim();
        const validRows = (ProApp.splitCatRows || []).map(r => ({
            cat: r.cat || 'ផ្សេងៗ',
            amt: ProApp.parseSmartAmount(r.amount).amount || 0,
            note: (r.note || '').trim()
        })).filter(r => r.amt > 0);
        if (!validRows.length) { ProApp.showToast('សូមបញ្ចូលចំនួនទឹកប្រាក់យ៉ាងតិច ១ ប្រភេទ!', 'error'); return; }
        const grpId = 'SPL_' + ProApp.generateId();
        let grandTotal = 0;
        validRows.forEach(r => {
            grandTotal += r.amt;
            const dText = [commonDesc, r.note].filter(Boolean).join(' • ') || r.cat;
            ProApp.syncTxWrite({
                id: ProApp.generateId(),
                date: dateIso,
                cat: r.cat,
                desc: `🧾 ${dText}`,
                acc, cur, inc: 0, exp: r.amt,
                splitGroupId: grpId
            }, false);
        });
        ProApp.splitCatRows = [];
        if (document.getElementById('scTotalBill')) document.getElementById('scTotalBill').value = '';
        if (document.getElementById('scCommonDesc')) document.getElementById('scCommonDesc').value = '';
        ProApp.playChimeSound();
        ProApp.closeSmartAddModal();
        ProApp.showToast(`🧾 បានកត់បំបែក ${validRows.length} ប្រភេទ (${ProApp.formatMoney(grandTotal, cur)})!`, 'success');
    },

    // 🛒 V15.8 SMART SHOPPING / WISHLIST LINKED TO BUDGET ENGINE
    openShoppingListModal: function() {
        const curSel = document.getElementById('shCur');
        const catSel = document.getElementById('shCat');
        const accSel = document.getElementById('shAcc');
        if (curSel) curSel.innerHTML = ProApp.state.currencies.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        if (catSel) catSel.innerHTML = ProApp.state.categories.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        if (accSel) accSel.innerHTML = ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}</option>`).join('');
        ProApp.renderShoppingList();
        document.getElementById('shoppingListModal')?.classList.remove('hidden');
    },
    closeShoppingListModal: function() { document.getElementById('shoppingListModal')?.classList.add('hidden'); },
    addShoppingItem: function() {
        const name = (document.getElementById('shName')?.value || '').trim();
        const parsed = ProApp.parseSmartAmount(document.getElementById('shPrice')?.value || '');
        const price = parsed.amount;
        let cur = document.getElementById('shCur')?.value || 'USD';
        if (parsed.hasCurrencyStr) cur = parsed.isUSD ? 'USD' : 'KHR';
        const cat = document.getElementById('shCat')?.value || ProApp.state.categories[0] || 'ផ្សេងៗ';
        const acc = document.getElementById('shAcc')?.value || ProApp.state.accounts[0] || '🏦 ABA';
        if (!name) { ProApp.showToast('សូមបញ្ចូលឈ្មោះរបស់ត្រូវទិញ!', 'error'); return; }
        if (!Array.isArray(ProApp.state.shoppingList)) ProApp.state.shoppingList = [];
        ProApp.state.shoppingList.unshift({ id: ProApp.generateId(), name, price, cur, cat, acc, bought: false, createdAt: ProApp.getLocalDateStr() });
        document.getElementById('shName').value = '';
        document.getElementById('shPrice').value = '';
        ProApp.saveShoppingListToCloud();
        ProApp.renderShoppingList();
        ProApp.showToast(`🛒 បានបន្ថែម «${name}» ចូលបញ្ជី!`, 'success');
    },
    buyShoppingItem: function(id) {
        const item = (ProApp.state.shoppingList || []).find(x => x.id === id); if (!item) return;
        const raw = prompt(`🛒 កត់ចំណាយទិញ «${item.name}»
វាយតម្លៃពិត (${item.cur})៖`, String(item.price || ''));
        if (raw === null) return;
        const parsed = ProApp.parseSmartAmount(raw);
        if (!(parsed.amount > 0)) { ProApp.showToast('សូមបញ្ចូលតម្លៃទិញ!', 'error'); return; }
        const cur = parsed.hasCurrencyStr ? (parsed.isUSD ? 'USD' : 'KHR') : (item.cur || 'USD');
        item.bought = true;
        item.boughtPrice = parsed.amount;
        const newTx = {
            id: ProApp.generateId(),
            date: ProApp.getLocalDateTimeISO(),
            cat: item.cat || 'ផ្សេងៗ',
            desc: `🛒 ${item.name}`,
            acc: item.acc || ProApp.state.accounts[0],
            cur: cur,
            inc: 0,
            exp: parsed.amount
        };
        ProApp.playChimeSound();
        ProApp.syncTxWrite(newTx, true);
        ProApp.saveShoppingListToCloud();
        ProApp.renderShoppingList();
        ProApp.showToast(`✅ បានទិញ «${item.name}» និងកត់ចំណាយ -${ProApp.formatMoney(parsed.amount, cur)}!`, 'success');
    },
    deleteShoppingItem: function(id) {
        const idx = (ProApp.state.shoppingList || []).findIndex(x => x.id === id); if (idx < 0) return;
        ProApp.state.shoppingList.splice(idx, 1);
        ProApp.saveShoppingListToCloud();
        ProApp.renderShoppingList();
    },
    saveShoppingListToCloud: function() {
        ProApp.writeCloudNode('shoppingList', ProApp.state.shoppingList || []);
    },
    getBudgetRemainingForCat: function(catName) {
        const norm = ProApp.normalizeCatName(catName);
        const b = (ProApp.state.budgets || []).find(x => !x.hidden && ProApp.normalizeCatName(x.cat) === norm);
        if (!b) return null;
        const info = ProApp.getBudgetScheduleInfo(b);
        const bCur = b.cur || 'USD';
        let netExp = 0;
        (ProApp.state.transactions || []).forEach(tx => {
            const matchAcc = (!b.linkedAcc || b.linkedAcc === 'ALL' || tx.acc === b.linkedAcc);
            if (!tx.date || !matchAcc || ProApp.isInternalMovement(tx)) return;
            const d = tx.date.substring(0, 10);
            if (d < info.startStr || d > info.endStr) return;
            if (ProApp.normalizeCatName(tx.cat) !== norm) return;
            let f = tx.cur === bCur ? 1 : (b.autoConvert !== false ? (ProApp.getRateToUSD(bCur) / (ProApp.getRateToUSD(tx.cur) || 1)) : 0);
            if (f > 0) netExp += ((Number(tx.exp) || 0) - (Number(tx.inc) || 0)) * f;
        });
        const rem = Math.round(((Number(b.limit) || 0) - Math.max(0, netExp)) * 100) / 100;
        return { rem, cur: bCur, remUSD: ProApp.toUSD(rem, bCur) };
    },
    renderShoppingList: function() {
        const box = document.getElementById('shoppingListContainer');
        const foot = document.getElementById('shopFooterTotal');
        const sub = document.getElementById('shopSummarySub');
        if (!box) return;
        const list = ProApp.state.shoppingList || [];
        let pendingUSD = 0, pendingCnt = 0;
        list.forEach(i => { if (!i.bought) { pendingCnt++; pendingUSD += ProApp.toUSD(i.price, i.cur); } });
        const safeInfo = ProApp.computeSafeToSpend();
        if (foot) foot.textContent = `សរុបត្រូវទិញ (${pendingCnt})៖ ${ProApp.formatMoney(pendingUSD, 'USD')}`;
        if (sub) {
            sub.textContent = pendingUSD > 0
                ? (pendingUSD <= safeInfo.safeUSD ? `✅ លុយចាយបានពិត (${ProApp.formatMoney(safeInfo.safeUSD, 'USD')}) គ្រប់គ្រាន់` : `⚠️ លើសលុយចាយបានពិត (${ProApp.formatMoney(safeInfo.safeUSD, 'USD')})`)
                : 'ពិនិត្យថវិកាមុនទិញ • ធីក ១ ដងកត់ចំណាយអូតូ';
        }
        if (!list.length) {
            box.innerHTML = `<div class="text-center py-8 text-xs text-slate-400 font-bold">មិនទាន់មានរបស់ត្រូវទិញទេ • បន្ថែមខាងលើ!</div>`;
            return;
        }
        box.innerHTML = list.map(i => {
            const bgInfo = !i.bought ? ProApp.getBudgetRemainingForCat(i.cat) : null;
            let bgBadge = '';
            if (bgInfo && i.price > 0) {
                const itemU = ProApp.toUSD(i.price, i.cur);
                bgBadge = itemU <= bgInfo.remUSD
                    ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 font-bold">✅ គ្រប់ថវិកា</span>`
                    : `<span class="text-[9px] px-1.5 py-0.5 rounded bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-300 font-bold">⚠️ លើសថវិកា</span>`;
            }
            return `
                <div class="p-3 rounded-2xl glass-input flex items-center justify-between gap-2 ${i.bought ? 'opacity-60' : ''}">
                    <div class="min-w-0 flex-1">
                        <div class="text-xs font-black truncate ${i.bought ? 'line-through text-slate-400' : ''}">${ProApp.escapeHtml(i.name)} ${bgBadge}</div>
                        <div class="text-[10px] text-slate-500 font-bold truncate mt-0.5">${ProApp.escapeHtml(i.cat)} • ${ProApp.escapeHtml(i.acc)} • <strong class="font-mono text-rose-500">${ProApp.formatMoney(i.bought ? (i.boughtPrice || i.price) : i.price, i.cur)}</strong></div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        ${!i.bought ? `<button type="button" onclick="ProApp.vibrate(); ProApp.buyShoppingItem('${i.id}')" class="px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[10.5px] font-extrabold cursor-pointer active:scale-95">🛒 ទិញរួច</button>` : '<span class="text-[10px] text-emerald-600 font-black">ទិញរួច ✅</span>'}
                        <button type="button" onclick="ProApp.vibrate(); ProApp.deleteShoppingItem('${i.id}')" class="w-7 h-7 rounded-lg bg-rose-500/15 text-rose-500 flex items-center justify-center text-xs cursor-pointer">&times;</button>
                    </div>
                </div>`;
        }).join('');
    },

    // 🛡️ V15.8 DUPLICATE GUARD & 🔍 MONEY LEAK ENGINE
    shouldBlockDuplicateTx: function(candidateTx) {
        if (!ProApp.isFeatureEnabled('dupGuard')) return false;
        const nowMs = Date.now();
        const candInc = Number(candidateTx.inc) || 0;
        const candExp = Number(candidateTx.exp) || 0;
        const recentDup = (ProApp.state.transactions || []).find(t => {
            if (!t) return false;
            const ts = Number(t.updatedAt) || (t.date ? new Date(t.date).getTime() : 0);
            if (!ts || Math.abs(nowMs - ts) > 120000) return false;
            return t.acc === candidateTx.acc
                && (t.cur || 'USD') === (candidateTx.cur || 'USD')
                && ProApp.normalizeCatName(t.cat) === ProApp.normalizeCatName(candidateTx.cat)
                && (Number(t.inc) || 0) === candInc
                && (Number(t.exp) || 0) === candExp;
        });
        if (!recentDup) return false;
        const amt = candExp > 0 ? candExp : candInc;
        const ok = confirm(`🛡️ ប្រព័ន្ធការពារកត់ស្ទួន!
ប្រតិបត្តិការ «${candidateTx.cat}» (${ProApp.formatMoney(amt, candidateTx.cur)}) ទើបតែត្រូវបានកត់ក្នុងរយៈពេល ២ នាទីមុននេះ។
តើអ្នកពិតជាចង់កត់ត្រាម្តងទៀតមែនទេ?`);
        return !ok;
    },
    openMoneyLeakModal: function() {
        const box = document.getElementById('moneyLeakBody'); if (!box) return;
        const isEn = ProApp.state.language === 'en';
        const hidden = ProApp.state.hiddenAccounts || [];
        const cutoff = new Date(); cutoff.setDate(cutoff.getDate() - 30);
        const cutoffStr = ProApp.getLocalDateStr(cutoff);

        const leakMap = {};
        const dupBuckets = {};
        let totalSmall30d = 0;

        (ProApp.state.transactions || []).forEach(tx => {
            if (!tx || !tx.date || hidden.includes(tx.acc) || ProApp.isInternalMovement(tx)) return;
            const dayStr = tx.date.substring(0, 10);
            const eU = ProApp.toUSD(tx.exp, tx.cur);
            if (eU > 0 && dayStr >= cutoffStr) {
                // Bucket for potential same-day duplicates
                const dKey = `${dayStr}|${tx.acc}|${tx.cur}|${tx.exp}|${ProApp.normalizeCatName(tx.cat)}`;
                if (!dupBuckets[dKey]) dupBuckets[dKey] = [];
                dupBuckets[dKey].push(tx);

                // Small frequent leaks (<= $15 per transaction)
                if (eU <= 15) {
                    totalSmall30d += eU;
                    const label = (tx.desc && tx.desc.trim().length >= 2) ? tx.desc.trim() : ProApp.resolveCanonicalCat(tx.cat);
                    const key = label.toLowerCase();
                    if (!leakMap[key]) leakMap[key] = { label, cat: ProApp.resolveCanonicalCat(tx.cat), count: 0, totalUSD: 0 };
                    leakMap[key].count++;
                    leakMap[key].totalUSD += eU;
                }
            }
        });

        const leaks = Object.values(leakMap)
            .filter(x => x.count >= 2)
            .sort((a, b) => b.totalUSD - a.totalUSD)
            .slice(0, 8);
        const dupGroups = Object.values(dupBuckets).filter(arr => arr.length >= 2);
        const fmt = v => ProApp.formatMoney(v, 'USD');

        const leaksHtml = leaks.length ? leaks.map(l => {
            const yearly = Math.round(l.totalUSD * 12 * 100) / 100;
            return `
                <div class="p-3 rounded-2xl glass-input flex items-center justify-between gap-2">
                    <div class="min-w-0">
                        <div class="text-xs font-black truncate">${ProApp.escapeHtml(l.label)} <span class="text-[10px] font-bold text-slate-400">(${l.count} ${isEn ? 'times' : 'ដង'})</span></div>
                        <div class="text-[10px] text-slate-500 font-bold">${ProApp.escapeHtml(l.cat)} • ៣០ ថ្ងៃ៖ <strong class="font-mono text-rose-500">${fmt(l.totalUSD)}</strong></div>
                    </div>
                    <div class="text-right shrink-0">
                        <div class="text-[9.5px] text-amber-600 dark:text-amber-300 font-bold">${isEn ? 'Projected / Year' : 'គិតក្នុង ១ ឆ្នាំ'}</div>
                        <div class="text-xs font-mono font-black text-rose-600 dark:text-rose-400">${fmt(yearly)}</div>
                    </div>
                </div>`;
        }).join('') : `<div class="text-center py-4 text-xs text-emerald-600 dark:text-emerald-400 font-bold">✅ ល្អណាស់! មិនទាន់ឃើញចំណាយតូចៗកើតឡើងញឹកញាប់ទេ</div>`;

        const dupHtml = dupGroups.length ? dupGroups.slice(0, 6).map(grp => {
            const sample = grp[0];
            const extraId = grp[grp.length - 1].id;
            return `
                <div class="p-2.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-800/40 flex items-center justify-between gap-2 text-xs">
                    <div class="min-w-0">
                        <div class="font-black truncate text-rose-600 dark:text-rose-300">${ProApp.escapeHtml(sample.cat)} • ${ProApp.formatMoney(sample.exp, sample.cur)} (×${grp.length})</div>
                        <div class="text-[10px] text-slate-500 truncate">${sample.date.substring(0, 10)} • ${ProApp.escapeHtml(sample.acc)} ${sample.desc ? '• ' + ProApp.escapeHtml(sample.desc) : ''}</div>
                    </div>
                    <button type="button" onclick="ProApp.vibrate(); ProApp.deleteDuplicateRowFromLeak('${extraId}')" class="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[10px] font-extrabold cursor-pointer shrink-0 active:scale-95">លុប ១ ជួរ</button>
                </div>`;
        }).join('') : `<div class="text-center py-3 text-xs text-emerald-600 dark:text-emerald-400 font-bold">🛡️ ស្អាត ១០០%! គ្មានប្រតិបត្តិការកត់ស្ទួនក្នុង ៣០ ថ្ងៃចុងក្រោយទេ</div>`;

        box.innerHTML = `
            <div class="p-4 rounded-2xl text-white text-center shadow-md" style="background: var(--t-hero-bg); border: 1.5px solid var(--t-hero-border);">
                <div class="text-[10px] font-bold uppercase tracking-wider text-white/75">${isEn ? 'SMALL EXPENSES (<= $15) IN 30 DAYS' : 'ចំណាយតូចៗ (≤ 15$) ក្នុង ៣០ ថ្ងៃចុងក្រោយ'}</div>
                <div class="text-2xl font-black font-mono text-amber-300 mt-0.5">${fmt(totalSmall30d)}</div>
                <div class="text-[11px] font-bold text-rose-200 mt-1">${isEn ? `≈ ${fmt(totalSmall30d * 12)} / year if unchanged` : `≈ ${fmt(totalSmall30d * 12)} / ឆ្នាំ បើរក្សាល្បឿនចាយដដែល`}</div>
            </div>
            <div class="space-y-2">
                <div class="text-[11px] font-black text-slate-600 dark:text-slate-300">💧 លុយធ្លាយញឹកញាប់ជាងគេ (≥ ២ ដង/ខែ)៖</div>
                ${leaksHtml}
            </div>
            <div class="space-y-2 pt-2 border-t border-slate-200/70 dark:border-white/10">
                <div class="text-[11px] font-black text-slate-600 dark:text-slate-300">🛡️ ពិនិត្យជួរសង្ស័យកត់ស្ទួន (${dupGroups.length})៖</div>
                ${dupHtml}
            </div>`;
        document.getElementById('moneyLeakModal')?.classList.remove('hidden');
    },
    closeMoneyLeakModal: function() { document.getElementById('moneyLeakModal')?.classList.add('hidden'); },
    deleteDuplicateRowFromLeak: function(txId) {
        const target = (ProApp.state.transactions || []).find(t => t.id === txId);
        if (!target) return;
        ProApp.lastDeletedBatch = [target];
        ProApp.syncTxDelete(txId).then(() => {
            ProApp.openMoneyLeakModal();
            ProApp.showToast('🗑️ បានលុបជួរស្ទួន ១ ចេញ!', 'info', '↩️ ត្រឡប់វិញ', () => {
                ProApp.undoLastDelete();
                setTimeout(() => ProApp.openMoneyLeakModal(), 200);
            }, 5000);
        });
    },

    openBentoModal: function() {
        const box = document.getElementById('bentoGridContent');
        if (!box) return;
        const curM = ProApp.getLocalMonthStr(0);
        const hidden = ProApp.state.hiddenAccounts || [];
        let netW = 0, mInc = 0, mExp = 0;
        const activeAccSet = new Set(ProApp.state.accounts || []);
        const catMap = {};
        (ProApp.state.transactions || []).forEach(tx => {
            if (hidden.includes(tx.acc)) return;
            const incU = ProApp.toUSD(tx.inc, tx.cur), expU = ProApp.toUSD(tx.exp, tx.cur);
            if (activeAccSet.has(tx.acc)) netW += (incU - expU);
            if (tx.date && tx.date.startsWith(curM) && !ProApp.isInternalMovement(tx)) {
                mInc += incU; mExp += expU;
                if (expU > 0 || incU > 0) {
                    const canonCat = ProApp.resolveCanonicalCat(tx.cat);
                    catMap[canonCat] = (catMap[canonCat] || 0) + expU - incU;
                }
            }
        });
        const saveRate = mInc > 0 ? Math.round(((mInc - mExp) / mInc) * 100) : 0;
        const topCat = Object.entries(catMap).filter(([, v]) => v > 0.005).sort((a, b) => b[1] - a[1])[0];
        const streak = ProApp.computeDailyStreak();
        const xp = ProApp.computeTotalXp();
        const rank = ProApp.getRankProfile(xp, ProApp.state.themeStyle || 'default');
        const goalsCnt = (ProApp.state.goals || []).filter(g => !g.hidden).length;
        const debtsCnt = (ProApp.state.debts || []).filter(d => !d.hidden && ((Number(d.amount) || 0) - (Number(d.paid) || 0)) > 0.001).length;

        box.innerHTML = `
            <div class="bento-tile col-span-2 sm:col-span-4 p-4 text-white relative overflow-hidden" style="background: var(--t-hero-bg); border: 1px solid var(--t-hero-border);">
                <div class="text-[10px] font-bold uppercase opacity-75">សរុបរួម (NET WORTH)</div>
                <div class="text-2xl sm:text-3xl font-black font-mono mt-1">${ProApp.formatMoney(netW, 'USD')}</div>
                <div class="text-[10.5px] font-bold text-white/80 mt-2">ចំណូលខែនេះ ${ProApp.formatMoney(mInc, 'USD')} • ចំណាយខែនេះ ${ProApp.formatMoney(mExp, 'USD')}</div>
            </div>
            <div class="bento-tile col-span-1 sm:col-span-2 p-4 glass-input flex flex-col justify-between">
                <div class="text-[10px] font-bold text-slate-400">អត្រាសន្សំខែនេះ</div>
                <div class="text-2xl font-black font-mono ${saveRate >= 0 ? 'text-emerald-500' : 'text-rose-500'}">${saveRate}%</div>
                <div class="text-[10px] font-bold text-slate-400">🔥 ${streak} ថ្ងៃ</div>
            </div>
            <div class="bento-tile col-span-1 sm:col-span-2 p-4 glass-input flex flex-col justify-between cursor-pointer" onclick="ProApp.closeBentoModal(); ProApp.openQuestsModal();">
                <div class="text-[10px] font-bold text-slate-400">កម្រិត &amp; XP</div>
                <div class="text-sm font-black theme-accent-text truncate">${ProApp.escapeHtml(rank.title)}</div>
                <div class="text-[10px] font-mono font-bold text-amber-500">Lv.${rank.lv} • ${xp} XP</div>
            </div>
            <div class="bento-tile col-span-2 sm:col-span-2 p-4 glass-input flex flex-col justify-between">
                <div class="text-[10px] font-bold text-slate-400">ចាយច្រើនជាងគេខែនេះ</div>
                <div class="text-sm font-black truncate mt-1">${topCat ? ProApp.escapeHtml(topCat[0]) : 'គ្មានចំណាយ'}</div>
                <div class="text-xs font-mono font-black text-rose-500">${topCat ? ProApp.formatMoney(topCat[1], 'USD') : '$0.00'}</div>
            </div>
            <div class="bento-tile col-span-2 sm:col-span-2 p-4 glass-input grid grid-cols-2 gap-2 text-center">
                <button type="button" onclick="ProApp.closeBentoModal(); ProApp.openGoalModal();" class="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 cursor-pointer"><div class="text-lg font-black font-mono">${goalsCnt}</div><div class="text-[9.5px] font-bold">គោលដៅ</div></button>
                <button type="button" onclick="ProApp.closeBentoModal(); ProApp.openDebtModal();" class="p-2 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 cursor-pointer"><div class="text-lg font-black font-mono">${debtsCnt}</div><div class="text-[9.5px] font-bold">បំណុល</div></button>
            </div>
        `;
        document.getElementById('bentoModal')?.classList.remove('hidden');
    },
    closeBentoModal: function() { document.getElementById('bentoModal')?.classList.add('hidden'); },
    openHierarchyModal: function() {
        const box = document.getElementById('hierarchyTreeContent');
        if (!box) return;
        const hidden = ProApp.state.hiddenAccounts || [];
        const curM = ProApp.getLocalMonthStr(0);
        const activeAccSet = new Set(ProApp.state.accounts || []);
        const accMap = {}, catMap = {};
        let netW = 0;
        (ProApp.state.transactions || []).forEach(tx => {
            if (hidden.includes(tx.acc)) return;
            const incU = ProApp.toUSD(tx.inc, tx.cur), expU = ProApp.toUSD(tx.exp, tx.cur);
            if (activeAccSet.has(tx.acc)) {
                netW += (incU - expU);
                accMap[tx.acc] = (accMap[tx.acc] || 0) + (incU - expU);
            }
            if (tx.date && tx.date.startsWith(curM) && !ProApp.isInternalMovement(tx) && (expU > 0 || incU > 0)) {
                const canonCat = ProApp.resolveCanonicalCat(tx.cat);
                catMap[canonCat] = (catMap[canonCat] || 0) + expU - incU;
            }
        });
        const topAccs = Object.entries(accMap).sort((a, b) => b[1] - a[1]).slice(0, 4);
        const topCats = Object.entries(catMap).filter(([, v]) => v > 0.005).sort((a, b) => b[1] - a[1]).slice(0, 4);

        box.innerHTML = `
            <div class="flex flex-col items-center">
                <div class="px-5 py-3 rounded-2xl text-white text-center shadow-lg min-w-[200px]" style="background: var(--t-hero-bg); border: 1.5px solid var(--t-hero-border);">
                    <div class="text-[9px] font-black tracking-widest uppercase text-amber-300">LEVEL 1 • NET WORTH</div>
                    <div class="text-xl font-black font-mono mt-0.5">${ProApp.formatMoney(netW, 'USD')}</div>
                </div>
                <div class="w-0.5 h-6" style="background: var(--t-accent);"></div>
                <div class="w-3/4 h-0.5" style="background: var(--t-accent);"></div>
            </div>
            <div>
                <div class="text-[10px] font-black uppercase tracking-wider theme-accent-text text-center mb-2">LEVEL 2 • គណនីសំខាន់ៗ</div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    ${topAccs.length ? topAccs.map(([name, val]) => `
                        <div class="p-3 rounded-2xl glass-input text-center border-t-2" style="border-top-color: var(--t-accent);">
                            <div class="text-xs font-black truncate">${ProApp.escapeHtml(name)}</div>
                            <div class="text-xs font-mono font-black mt-1 ${val < 0 ? 'text-rose-500' : 'text-emerald-500'}">${ProApp.formatMoney(val, 'USD')}</div>
                        </div>`).join('') : '<div class="col-span-full text-center text-xs text-slate-400">គ្មានទិន្នន័យ</div>'}
                </div>
            </div>
            <div class="flex flex-col items-center">
                <div class="w-0.5 h-5" style="background: var(--t-accent);"></div>
            </div>
            <div>
                <div class="text-[10px] font-black uppercase tracking-wider text-rose-500 text-center mb-2">LEVEL 3 • ចំណាយធំជាងគេខែនេះ</div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    ${topCats.length ? topCats.map(([cat, val]) => `
                        <div class="p-3 rounded-2xl glass-input text-center border-t-2 border-t-rose-500">
                            <div class="text-xs font-black truncate">${ProApp.escapeHtml(cat)}</div>
                            <div class="text-xs font-mono font-black text-rose-500 mt-1">-${ProApp.formatMoney(val, 'USD')}</div>
                        </div>`).join('') : '<div class="col-span-full text-center text-xs text-slate-400">គ្មានចំណាយ</div>'}
                </div>
            </div>
        `;
        document.getElementById('hierarchyModal')?.classList.remove('hidden');
    },
    closeHierarchyModal: function() { document.getElementById('hierarchyModal')?.classList.add('hidden'); },
});

// 🚀 BOOT SYNCHRONOUSLY BEFORE FIREBASE MODULE RUNS (Eliminates Cloud/Local Race Condition!)
(function bootProApp() {
    // ⌨️ Register PIN & Welcome Keyboard Listener FIRST (Capture Phase on window — guaranteed 100% responsive!)
    window.addEventListener('keydown', (e) => {
        try {
            const licEl = document.getElementById('licenseModalOverlay');
            const pinEl = document.getElementById('pinLockOverlay');
            const licLocked = licEl && !licEl.classList.contains('hidden');
            const pinLocked = pinEl && !pinEl.classList.contains('hidden');
            if (licLocked) return;

            if (pinLocked) {
                if (e.ctrlKey || e.metaKey || e.altKey) return;
                const k = e.key || '';
                const c = e.code || '';
                let digit = null;
                if (/^[0-9]$/.test(k)) {
                    digit = k;
                } else if (/^[០-៩]$/.test(k)) {
                    digit = String('០១២៣៤៥៦៧៨៩'.indexOf(k));
                } else if (/^(?:Digit|Numpad)([0-9])$/.test(c)) {
                    digit = c.slice(-1);
                } else if (e.keyCode >= 48 && e.keyCode <= 57) {
                    digit = String(e.keyCode - 48);
                } else if (e.keyCode >= 96 && e.keyCode <= 105) {
                    digit = String(e.keyCode - 96);
                }
                if (digit !== null) {
                    e.preventDefault();
                    const inp = document.getElementById('pinKeyboardInput');
                    if (inp) inp.value = '';
                    ProApp.flashPinKey(digit);
                    ProApp.pressPin(digit);
                    return;
                }
                if (k === 'Backspace' || e.keyCode === 8) {
                    e.preventDefault();
                    ProApp.flashPinKey('back');
                    ProApp.clearPin();
                    return;
                }
                if (k === 'Escape' || k === 'Delete' || e.keyCode === 27 || e.keyCode === 46) {
                    e.preventDefault();
                    ProApp.flashPinKey('back');
                    ProApp.state.enteredPin = '';
                    ProApp.updatePinDots();
                    return;
                }
                return;
            }

            const welcomeEl = document.getElementById('welcomeIntroOverlay');
            if (welcomeEl && !welcomeEl.classList.contains('hidden') && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                ProApp.dismissWelcomeIntro(true);
            }
        } catch (err) { console.error('PIN keydown error:', err); }
    }, true);

    const savedGridMode = localStorage.getItem('finance_services_grid_mode');
    if (savedGridMode === '1row' || savedGridMode === 'full') ProApp.state.servicesGridMode = savedGridMode;

    const savedLang = localStorage.getItem('finance_language');
    if (savedLang === 'en' || savedLang === 'km') ProApp.state.language = savedLang;

    const savedUi = localStorage.getItem('finance_ui_config');
    if (savedUi) {
        try {
            const parsed = JSON.parse(savedUi);
            ProApp.state.appTitle = parsed.appTitle || ProApp.state.appTitle;
            ProApp.state.appSubtitle = parsed.appSubtitle || ProApp.state.appSubtitle;
            ProApp.state.themeStyle = parsed.themeStyle || ProApp.state.themeStyle;
            if (parsed.themeFxEnabled !== undefined) ProApp.state.themeFxEnabled = parsed.themeFxEnabled !== false;
            if (parsed.themeSoundEnabled !== undefined) ProApp.state.themeSoundEnabled = parsed.themeSoundEnabled !== false;
            if (parsed.appAvatar !== undefined) ProApp.state.appAvatar = parsed.appAvatar || '';
            if (parsed.appAvatarShape) ProApp.state.appAvatarShape = parsed.appAvatarShape;
            if (parsed.navStyle) ProApp.state.navStyle = parsed.navStyle;
            if (parsed.switchStyle) ProApp.state.switchStyle = parsed.switchStyle;
            if (parsed.loaderStyle) ProApp.state.loaderStyle = parsed.loaderStyle;
            if (parsed.showFlipClock !== undefined) ProApp.state.showFlipClock = !!parsed.showFlipClock;
            if (parsed.customHueColor !== undefined) ProApp.state.customHueColor = parsed.customHueColor || '';
            if (parsed.uiMode === 'simple' || parsed.uiMode === 'pro') ProApp.state.uiMode = parsed.uiMode;
            if (['cartoon', 'auto', 'classic'].includes(parsed.menuIconPack)) ProApp.state.menuIconPack = parsed.menuIconPack;
            if (localStorage.getItem('finance_v142_icon_auto_migrated') !== '1') {
                ProApp.safeLocalSet('finance_v142_icon_auto_migrated', '1');
                if (ProApp.state.menuIconPack === 'cartoon' && Object.keys(ProApp.getCustomMenuIconsMap()).length === 0) {
                    ProApp.state.menuIconPack = 'auto';
                }
            }
            if (parsed.uiUpdatedAt) ProApp.state.uiUpdatedAt = Number(parsed.uiUpdatedAt) || 0;
            if (parsed.welcomeName !== undefined) ProApp.state.welcomeName = parsed.welcomeName || '';
            if (parsed.welcomeEnabled !== undefined) ProApp.state.welcomeEnabled = parsed.welcomeEnabled !== false;
            if (parsed.autoMatchMusic !== undefined) ProApp.state.autoMatchMusic = parsed.autoMatchMusic !== false;
            if (parsed.bonusXp !== undefined) ProApp.state.bonusXp = Number(parsed.bonusXp) || 0;
            if (parsed.claimedQuests && typeof parsed.claimedQuests === 'object') ProApp.state.claimedQuests = parsed.claimedQuests;
            if (Array.isArray(parsed.customSongs)) ProApp.state.customSongs = parsed.customSongs.filter(s => s && s.url && !String(s.url).startsWith('blob:'));
            if (Array.isArray(parsed.paydayRules)) ProApp.state.paydayRules = parsed.paydayRules;
            if (parsed.enabledFeatures && typeof parsed.enabledFeatures === 'object') ProApp.state.enabledFeatures = Object.assign(ProApp.getDefaultFeatures(), parsed.enabledFeatures);
            ProApp.state.bgImageUrl = parsed.bgImageUrl || '';
            ProApp.state.hideAmounts = !!parsed.hideAmounts;
            ProApp.state.hiddenAccounts = parsed.hiddenAccounts || [];
            if (parsed.visibleSections) ProApp.state.visibleSections = Object.assign({ 'smartInsightContainer': true, 'servicesGridCard': true, 'sec-accounts': true, 'sec-goals': true, 'sec-budgets': true, 'sec-debts': true, 'sec-charts': true }, parsed.visibleSections);
            if (parsed.currencyRates && typeof parsed.currencyRates === 'object') ProApp.state.currencyRates = Object.assign({ USD: 1, KHR: ProApp.state.exchangeRate || 4100 }, parsed.currencyRates);
            if (Array.isArray(parsed.dashboardOrder) && parsed.dashboardOrder.length) ProApp.state.dashboardOrder = parsed.dashboardOrder;
            if (parsed.collapsedSections && typeof parsed.collapsedSections === 'object') ProApp.state.collapsedSections = parsed.collapsedSections;
            ProApp.state.titleColor = parsed.titleColor || '#ffffff';
            ProApp.state.subtitleColor = parsed.subtitleColor || '#bfdbfe';
            ProApp.state.pinCode = parsed.pinCode || '';
            if (parsed.exchangeRate) {
                ProApp.state.exchangeRate = parseFloat(parsed.exchangeRate) || 4100;
                ProApp.state.hasSavedExchangeRate = true;
                const rEl = document.getElementById('exchangeRate');
                if (rEl) rEl.value = ProApp.state.exchangeRate;
            }
            ProApp.state.tgBotToken = parsed.tgBotToken || '';
            ProApp.state.tgChatId = parsed.tgChatId || '';
            ProApp.state.tgAutoNotify = !!parsed.tgAutoNotify;
        } catch (e) {}
    }

    const cachedKey = localStorage.getItem('finance_client_license_key');
    if (cachedKey) {
        ProApp.state.licenseKey = cachedKey;
        ProApp.loadLocalCache(cachedKey);
        if (ProApp.state.exchangeRate && ProApp.state.exchangeRate !== 4100) ProApp.state.hasSavedExchangeRate = true;
        if (ProApp.state.licenseInfo && ProApp.checkLicenseValidity(ProApp.state.licenseInfo).valid) {
            document.getElementById('licenseModalOverlay')?.classList.add('hidden');
        }
    } else {
        setTimeout(() => document.getElementById('licenseKeyInput')?.focus(), 120);
    }

    window.addEventListener('beforeunload', (e) => {
        if (ProApp.pendingSync || ProApp.isSyncingNow) {
            e.preventDefault();
            e.returnValue = '';
        }
    });
    window.addEventListener('online', () => {
        ProApp.setCloudConnectionState(true);
    });
    window.addEventListener('offline', () => {
        ProApp.setCloudConnectionState(false);
        ProApp.showToast('📶 បាត់អ៊ីនធឺណិត! បានប្តូរទៅ Offline Mode ស្វ័យប្រវត្តិ', 'info');
    });
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
            ProApp.lastHiddenAt = Date.now();
            if (ProApp.musicState && ProApp.musicState.playing && ProApp.musicState.mode === 'synth') {
                ProApp.musicState.pausedByBg = true;
                if (ProApp.musicState.stepTimer) {
                    clearInterval(ProApp.musicState.stepTimer);
                    ProApp.musicState.stepTimer = null;
                }
            }
        } else if (document.visibilityState === 'visible') {
            const awayMs = ProApp.lastHiddenAt ? (Date.now() - ProApp.lastHiddenAt) : 0;
            ProApp.lastHiddenAt = 0;
            if (ProApp.hasPinEnabled() && awayMs >= 180000) {
                const pinEl = document.getElementById('pinLockOverlay');
                const licEl = document.getElementById('licenseModalOverlay');
                const licOpen = licEl && !licEl.classList.contains('hidden');
                if (pinEl && pinEl.classList.contains('hidden') && !licOpen) {
                    ProApp.state.enteredPin = '';
                    ProApp.bioAutoPrompted = false;
                    ProApp.checkPinLock();
                }
            }
            if (ProApp.musicState && ProApp.musicState.pausedByBg && ProApp.musicState.playing && ProApp.musicState.mode === 'synth') {
                ProApp.musicState.pausedByBg = false;
                ProApp.playSynthTrack(ProApp.musicState.synthIdx);
            }
            if (ProApp.pwaSwReg && ProApp.pwaSwReg.update && navigator.onLine && (Date.now() - (ProApp.lastSwUpdateCheck || 0) > 300000)) {
                ProApp.lastSwUpdateCheck = Date.now();
                ProApp.pwaSwReg.update().catch(() => {});
            }
            if (ProApp.state.licenseKey && ProApp.pendingSync && navigator.onLine) {
                ProApp.manualCloudSync('auto', true);
            }
        }
    });

    ProApp.applyServicesGridMode();
    ProApp.initServicesDragScroll();
    ProApp.applyLanguage();
    ProApp.checkPinLock();
    ProApp.applyUiConfig();
    ProApp.startFlipClock();
    ProApp.renderFilterAccounts();
    ProApp.renderShortcuts();
    ProApp.renderTable();
    ProApp.updateDashboard();
    if (ProApp.state.language === 'en') ProApp.applyFullDomTranslation(document.body);
    ProApp.fetchLiveExchangeRate(true);
    ProApp.initShakeDetection();
    ProApp.initPWA();
    ProApp.checkInAppBrowserBanner();
    try {
        const sp = new URLSearchParams(window.location.search);
        const tParam = sp.get('tab');
        if (tParam === 'entry' || tParam === 'report' || tParam === 'dashboard') ProApp.switchTab(tParam);
        if (sp.get('action') === 'quickadd') setTimeout(() => ProApp.openSmartAddModal(), 260);
    } catch (e) {}
    try { if (sessionStorage.getItem('procloud_insight_hidden') === '1') document.getElementById('smartInsightContainer')?.classList.add('hidden'); } catch (e) {}
    if (window.innerWidth > 768) { ProApp.initResizers(); ProApp.initDesktopDragScroll(); }
    ProApp.loadLocalMp3sFromDB();
    // Migrate any legacy Base64 receiptImg from local cache into IndexedDB
    (ProApp.state.transactions || []).forEach(tx => {
        if (tx && tx.receiptImg) {
            ProApp.saveReceiptToDB(tx.id, tx.receiptImg);
            tx.hasReceipt = true;
            delete tx.receiptImg;
        }
    });
    if (ProApp.state.licenseKey && !ProApp.hasPinEnabled()) {
        if (localStorage.getItem('finance_setup_done') === '1' || (ProApp.state.transactions || []).length > 0) {
            ProApp.safeLocalSet('finance_setup_done', '1');
            if (ProApp.state.welcomeEnabled !== false) setTimeout(() => ProApp.showWelcomeIntro(false), 120);
        } else if (!navigator.onLine) {
            setTimeout(() => ProApp.maybePromptSetupWizard(false), 260);
        }
    }

    // Close popovers when clicking outside or pressing Escape
    document.addEventListener('click', (e) => {
        if (!e.target.closest('#excelFilterPopover, #excelToolbarMenu, #excelSortFilterBtn, #dataToolsMenu, #dataToolsBtn, .excel-filter-btn')) {
            ProApp.closeAllExcelMenus();
        }
    });
    document.addEventListener('keydown', (e) => {
        const licLocked = !document.getElementById('licenseModalOverlay')?.classList.contains('hidden');
        const pinLocked = !document.getElementById('pinLockOverlay')?.classList.contains('hidden');
        if (licLocked || pinLocked) return;

        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            ProApp.switchTab('entry');
            setTimeout(() => document.getElementById('searchInput')?.focus(), 80);
            return;
        }
        if (e.altKey && e.key.toLowerCase() === 'n') {
            e.preventDefault();
            ProApp.openSmartAddModal();
            return;
        }
        if (e.key === 'Escape') {
            ProApp.closeAllExcelMenus();
            ProApp.closeCustomSortModal();
            ProApp.closeQuickBudgetExpModal();
            ProApp.closeBudgetModal();
            ProApp.closeGoalModal();
            ProApp.closeDebtModal();
            ProApp.closeDebtPayModal();
            ProApp.closeShortcutModal();
            ProApp.closeRecurringModal();
            ProApp.closeAccountsModal();
            ProApp.closeCategoriesModal();
            ProApp.closeCurrenciesModal();
            ProApp.closeTransferModal();
            ProApp.closeExchangeModal();
            ProApp.closeMobileEditModal();
            ProApp.closeMobileActionSheet();
            ProApp.closePhotoViewer();
            ProApp.closeReceiptModal();
            ProApp.closeSplitBillModal();
            ProApp.closeModal();
            ProApp.closeCustomizeModal();
            ProApp.closeSmartAddModal();
            ProApp.closeMusicModal();
            ProApp.closeQuestsModal();
            ProApp.closeCalendarModal();
            ProApp.closeAffordModal();
            ProApp.closeFlexCardModal();
            ProApp.closeThemeStudioModal();
            ProApp.closeAvatarCropperModal();
            ProApp.closeSetupWizardModal(false);
            ProApp.closeSidebarDrawer();
            ProApp.closeBentoModal();
            ProApp.closeHierarchyModal();
            ProApp.dismissWelcomeIntro(false);
        }
    });
    document.getElementById('tableScrollContainer')?.addEventListener('scroll', () => {
        ProApp.closeAllExcelMenus();
    });
})();
