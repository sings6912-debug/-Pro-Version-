// Pro Cloud Finance V16.0 — Dashboard, Charts, Accounts, Goals, Budgets, Debts, Transfer/Exchange, Reports, Excel Sort/Filter & In-Place Table
Object.assign(ProApp, {
    // 🧭 SMOOTH TAB SWITCHING
    switchTab: function(tabId) {
        ProApp.vibrate(20);
        ProApp.closeAllExcelMenus();
        ['dashboard', 'entry', 'report'].forEach(t => {
            document.getElementById('view-' + t)?.classList.add('hidden');
            document.getElementById('nav-' + t)?.classList.remove('active');
        });
        const isDash = tabId === 'dashboard';
        document.getElementById('dashboardTopWrapper')?.classList.toggle('hidden', !isDash);
        const compactHdr = document.getElementById('compactSubHeader');
        if (compactHdr) {
            compactHdr.classList.toggle('hidden', isDash);
            const cTitle = document.getElementById('compactHeaderTitle');
            const cIcon = document.getElementById('compactHeaderIcon');
            const isEn = ProApp.state.language === 'en';
            if (tabId === 'entry') {
                if (cTitle) cTitle.textContent = isEn ? 'Transactions' : 'ប្រតិបត្តិការ';
                if (cIcon) cIcon.className = 'fa-solid fa-list-check text-sm';
            } else if (tabId === 'report') {
                if (cTitle) cTitle.textContent = isEn ? 'Financial Reports' : 'របាយការណ៍ហិរញ្ញវត្ថុ';
                if (cIcon) cIcon.className = 'fa-solid fa-chart-pie text-sm';
            }
        }
        const targetView = document.getElementById('view-' + tabId);
        const targetNav = document.getElementById('nav-' + tabId);
        if (targetView) {
            targetView.classList.remove('hidden', 'page-view');
            void targetView.offsetWidth;
            targetView.classList.add('page-view');
        }
        if (targetNav) targetNav.classList.add('active');
        if (tabId === 'report') { ProApp.renderReportAccountsFilter(); ProApp.renderReports(); }
        if (tabId === 'dashboard') ProApp.updateDashboard();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    // 🏠 DASHBOARD & CHARTS
    updateDashboard: function() {
        ProApp.generateInsights();
        let accBalances = {};
        if (ProApp.state && ProApp.state.accounts) { ProApp.state.accounts.forEach(acc => accBalances[acc] = {}); }
        if (ProApp.state && ProApp.state.transactions) {
            ProApp.state.transactions.forEach(tx => {
                if (!accBalances[tx.acc]) return;
                const cur = tx.cur || 'USD';
                if (!accBalances[tx.acc][cur]) accBalances[tx.acc][cur] = 0;
                accBalances[tx.acc][cur] += (tx.inc || 0) - (tx.exp || 0);
            });
        }
        let combinedNet = 0;
        if (!ProApp.state.hiddenAccounts) ProApp.state.hiddenAccounts = [];
        Object.keys(accBalances).forEach(key => {
            if (!ProApp.state.hiddenAccounts.includes(key)) {
                Object.keys(accBalances[key]).forEach(cur => {
                    combinedNet += ProApp.toUSD(accBalances[key][cur], cur);
                });
            }
        });
        const netFormatted = ProApp.formatMoney(combinedNet, 'USD');
        const netWorthEl = document.getElementById('globalNetWorth');
        const compactNetEl = document.getElementById('compactNetWorth');
        if (netWorthEl) netWorthEl.textContent = netFormatted;
        if (compactNetEl) compactNetEl.textContent = netFormatted;

        // Update Active Debt Strip & True Net Worth
        let totalOweUSD = 0, totalLentUSD = 0, totalShareUSD = 0;
        (ProApp.state.debts || []).forEach(d => {
            if (d.hidden) return;
            const rem = Math.max(0, (Number(d.amount) || 0) - (Number(d.paid) || 0));
            if (rem <= 0) return;
            const remU = ProApp.toUSD(rem, d.cur);
            if (d.type === 'SHARE') totalShareUSD += remU;
            else if (d.type === 'LENT') totalLentUSD += remU;
            else totalOweUSD += remU;
        });
        const safeInfo = ProApp.computeSafeToSpend(accBalances, combinedNet);
        const safeValEl = document.getElementById('heroSafeSpendVal');
        if (safeValEl) {
            safeValEl.textContent = ProApp.formatMoney(safeInfo.safeUSD, 'USD');
            safeValEl.className = `font-mono font-black ${safeInfo.safeUSD < 0 ? 'text-rose-300' : 'text-emerald-300'}`;
        }
        const debtStrip = document.getElementById('heroDebtStrip');
        if (debtStrip) {
            const hasActiveDebt = totalOweUSD > 0 || totalLentUSD > 0 || totalShareUSD > 0;
            debtStrip.classList.toggle('hidden', !hasActiveDebt);
            if (hasActiveDebt) {
                const trueNet = combinedNet + totalLentUSD + totalShareUSD - totalOweUSD;
                const elOwe = document.getElementById('heroDebtOwe');
                const elLent = document.getElementById('heroDebtLent');
                const elShareWrap = document.getElementById('heroDebtShareWrap');
                const elShare = document.getElementById('heroDebtShare');
                const elTrue = document.getElementById('heroTrueNet');
                if (elOwe) elOwe.textContent = ProApp.formatMoney(totalOweUSD, 'USD');
                if (elLent) elLent.textContent = ProApp.formatMoney(totalLentUSD, 'USD');
                if (elShareWrap) elShareWrap.classList.toggle('hidden', !(totalShareUSD > 0));
                if (elShare) elShare.textContent = ProApp.formatMoney(totalShareUSD, 'USD');
                if (elTrue) elTrue.textContent = ProApp.formatMoney(trueNet, 'USD');
            }
        }

        // Populate Monthly Mini Summary Strip in Header (real income/expense, excluding transfers/exchanges)
        const curM = ProApp.getLocalMonthStr(0);
        let mInc = 0, mExp = 0;
        if (ProApp.state && ProApp.state.transactions) {
            ProApp.state.transactions.forEach(tx => {
                if (!tx.date || tx.date.substring(0, 7) !== curM) return;
                if (ProApp.state.hiddenAccounts.includes(tx.acc)) return;
                if (ProApp.isInternalMovement(tx)) return;
                mInc += ProApp.toUSD(tx.inc, tx.cur);
                mExp += ProApp.toUSD(tx.exp, tx.cur);
            });
        }
        const elMInc = document.getElementById('heroMonthInc');
        const elMExp = document.getElementById('heroMonthExp');
        const elMNet = document.getElementById('heroMonthNet');
        if (elMInc) elMInc.textContent = ProApp.formatMoney(mInc, 'USD');
        if (elMExp) elMExp.textContent = ProApp.formatMoney(mExp, 'USD');
        if (elMNet) {
            const mNet = mInc - mExp;
            elMNet.textContent = (mNet >= 0 ? '+' : '') + ProApp.formatMoney(mNet, 'USD');
            elMNet.className = `text-xs sm:text-sm font-black font-mono mt-0.5 ${mNet < 0 ? 'text-rose-300' : 'text-amber-300'}`;
        }

        const cardGrid = document.getElementById('dashboardCards');
        if (cardGrid) {
            const isDark = document.body.classList.contains('dark');
            const textMain = isDark ? 'text-slate-100' : 'text-slate-900';
            const curM = ProApp.getLocalMonthStr(0);
            let cardsHtml = '';
            Object.keys(accBalances).forEach((key, accIdx) => {
                if (ProApp.state.hiddenAccounts.includes(key)) return;
                const bObj = accBalances[key]; let cardContent = ''; let hasData = false; let netUSD = 0;
                let mIn = 0, mOut = 0, txCnt = 0;
                (ProApp.state.transactions || []).forEach(tx => {
                    if (tx.acc !== key) return;
                    txCnt++;
                    if (tx.date && tx.date.startsWith(curM) && !ProApp.isInternalMovement(tx)) {
                        mIn += ProApp.toUSD(tx.inc, tx.cur);
                        mOut += ProApp.toUSD(tx.exp, tx.cur);
                    }
                });
                Object.keys(bObj).forEach(c => {
                    if (bObj[c] !== 0) {
                        hasData = true;
                        cardContent += `<div class="flex justify-between items-center text-[11px] font-bold border-t border-gray-200/50 dark:border-white/5 pt-1.5 mt-1.5 first:border-0 first:pt-0 first:mt-0"><span class="text-slate-500 dark:text-slate-400">លុយ ${c}:</span><span class="${bObj[c] < 0 ? 'text-red-500 font-bold' : textMain}">${ProApp.formatMoney(bObj[c], c)}</span></div>`;
                    }
                    netUSD += ProApp.toUSD(bObj[c], c);
                });
                if (!hasData) cardContent = `<div class="text-[11px] font-medium text-slate-400 text-center">គ្មានទិន្នន័យ</div>`;
                cardsHtml += `
                    <div class="bank-card-scene ${!hasData ? 'opacity-85' : ''}">
                        <div class="bank-card-inner">
                            <div class="bank-card-face glass-panel p-4 rounded-3xl flex flex-col justify-between h-full relative overflow-hidden">
                                <div class="orb-rings-deco"><span></span><span></span><span></span></div>
                                <div class="flex items-center justify-between mb-3 relative z-10">
                                    <div class="flex items-center gap-2 min-w-0"><div class="w-8 h-8 theme-icon-chip rounded-xl flex items-center justify-center text-xs font-bold shrink-0"><i class="fa-solid fa-building-columns"></i></div><span class="font-black ${textMain} text-[13px] truncate">${ProApp.escapeHtml(key)}</span></div>
                                    <div class="flex items-center gap-1 shrink-0">
                                        ${ProApp.isFeatureEnabled('reconcile') ? `<button type="button" onclick="ProApp.vibrate(12); ProApp.openReconcileModal('${ProApp.escapeJsStr(key)}')" class="text-slate-400 hover:text-emerald-500 w-7 h-7 bg-gray-50 dark:bg-white/5 rounded-full transition flex items-center justify-center cursor-pointer active:scale-90" title="⚖️ ផ្ទៀងសមតុល្យពិត"><i class="fa-solid fa-scale-balanced text-[10px]"></i></button>` : ''}
                                        <button type="button" onclick="ProApp.vibrate(12); this.closest('.bank-card-scene')?.classList.toggle('is-flipped')" class="text-slate-400 hover:text-amber-500 w-7 h-7 bg-gray-50 dark:bg-white/5 rounded-full transition flex items-center justify-center cursor-pointer active:scale-90" title="បង្វិលកាត 3D"><i class="fa-solid fa-rotate text-[10px]"></i></button>
                                        <button type="button" onclick="ProApp.filterByAccountFromCard('${ProApp.escapeJsStr(key)}')" class="text-slate-400 hover:text-blue-600 w-7 h-7 bg-gray-50 dark:bg-white/5 rounded-full transition flex items-center justify-center cursor-pointer active:scale-90" title="មើលប្រតិបត្តិការ"><i class="fa-solid fa-list-ul text-[10px]"></i></button>
                                    </div>
                                </div>
                                <div class="mb-3 relative z-10">
                                    <div class="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">សរុបរួម (Net Balance)</div>
                                    <div class="text-xl font-black font-mono ${netUSD < 0 ? 'text-rose-500' : 'text-emerald-600 dark:text-emerald-400'}">${ProApp.formatMoney(netUSD, 'USD')}</div>
                                </div>
                                <div class="bg-slate-50/70 dark:bg-black/25 p-2.5 rounded-2xl border border-gray-100 dark:border-white/5 relative z-10">${cardContent}</div>
                            </div>
                            <div class="bank-card-face bank-card-back p-4 rounded-3xl flex flex-col justify-between shadow-xl overflow-hidden">
                                <div class="flex items-center justify-between gap-2">
                                    <div class="w-9 h-6 rounded-md bg-gradient-to-br from-yellow-200 via-amber-400 to-amber-700 border border-white/50 shadow"></div>
                                    <span class="text-[10px] font-black tracking-widest uppercase text-white/80 truncate">${ProApp.escapeHtml(key)}</span>
                                    <button type="button" onclick="ProApp.vibrate(12); this.closest('.bank-card-scene')?.classList.toggle('is-flipped')" class="w-7 h-7 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer active:scale-90"><i class="fa-solid fa-rotate-left text-[10px]"></i></button>
                                </div>
                                <div class="font-mono text-xs tracking-[0.18em] text-white/75 my-2">•••• •••• •••• ${String(1000 + accIdx * 137).slice(-4)}</div>
                                <div class="grid grid-cols-2 gap-2 bg-black/25 rounded-2xl p-2 border border-white/15 text-[10px] font-mono">
                                    <div><span class="block text-emerald-200/80 text-[8.5px]">ចំណូលខែនេះ</span><strong class="text-emerald-300">+${ProApp.formatMoney(mIn, 'USD')}</strong></div>
                                    <div><span class="block text-rose-200/80 text-[8.5px]">ចំណាយខែនេះ</span><strong class="text-rose-300">-${ProApp.formatMoney(mOut, 'USD')}</strong></div>
                                </div>
                                <div class="flex items-center justify-between text-[9.5px] font-bold text-white/70 mt-1">
                                    <span>${txCnt} ជួរ</span>
                                    <span class="flex items-center gap-1"><span class="w-3.5 h-3.5 rounded-full bg-rose-500/90 inline-block"></span><span class="w-3.5 h-3.5 rounded-full bg-amber-400/90 -ml-2 inline-block"></span></span>
                                </div>
                            </div>
                        </div>
                    </div>`;
            });
            cardGrid.innerHTML = cardsHtml;
        }
        ProApp.renderBudgetWidget();
        ProApp.renderSavingsGoals(accBalances);
        ProApp.renderDebtsWidget();
        ProApp.checkDebtDueAlerts();
        ProApp.updateXpAndStreakUI();
        ProApp.drawCharts();
        ProApp.renderInteractiveSlideGraph();
    },
    drawCharts: function() {
        if (typeof Chart !== 'function') return;
        const isDark = document.body.classList.contains('dark');
        const textColor = isDark ? '#e2e8f0' : '#475569';
        const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';
        const now = new Date();
        const currentMonth = ProApp.getLocalMonthStr(0, now);
        const hidden = ProApp.state.hiddenAccounts || [];
        let rawCatNet = {}, catExpenses = {}, monthTrend = {};
        for (let i = 5; i >= 0; i--) {
            monthTrend[ProApp.getLocalMonthStr(-i, now)] = { inc: 0, exp: 0 };
        }
        ProApp.state.transactions.forEach(tx => {
            if (!tx.date || hidden.includes(tx.acc) || ProApp.isInternalMovement(tx)) return;
            const mKey = tx.date.substring(0, 7);
            const expConverted = ProApp.toUSD(tx.exp, tx.cur);
            const incConverted = ProApp.toUSD(tx.inc, tx.cur);
            if (mKey === currentMonth && (expConverted > 0 || incConverted > 0)) {
                const canonCat = ProApp.resolveCanonicalCat(tx.cat);
                rawCatNet[canonCat] = (rawCatNet[canonCat] || 0) + expConverted - incConverted;
            }
            if (monthTrend[mKey]) { monthTrend[mKey].inc += incConverted; monthTrend[mKey].exp += expConverted; }
        });
        Object.keys(rawCatNet).forEach(k => {
            const netVal = Math.round(rawCatNet[k] * 100) / 100;
            if (netVal > 0) catExpenses[k] = netVal;
        });
        if (ProApp.charts.expense) ProApp.charts.expense.destroy();
        if (ProApp.charts.trend) ProApp.charts.trend.destroy();
        const expCanvas = document.getElementById('expenseChart');
        if (expCanvas) {
            ProApp.charts.expense = new Chart(expCanvas.getContext('2d'), {
                type: 'doughnut',
                data: {
                    labels: Object.keys(catExpenses).length ? Object.keys(catExpenses) : [ProApp.state.language === 'en' ? 'No expenses' : 'គ្មានចំណាយ'],
                    datasets: [{ data: Object.keys(catExpenses).length ? Object.values(catExpenses) : [1], backgroundColor: ['#ef4444', '#f97316', '#f59e0b', '#84cc16', '#10b981', '#06b6d4', '#3b82f6', '#8b5cf6', '#d946ef', '#f43f5e'], borderWidth: 0, hoverOffset: 4 }]
                },
                options: { responsive: true, maintainAspectRatio: false, cutout: '75%', plugins: { legend: { position: 'right', labels: { color: textColor, font: { family: "'Kantumruy Pro'", size: 10, weight: 'bold' } } } } }
            });
        }
        const trendCanvas = document.getElementById('trendChart');
        if (trendCanvas) {
            ProApp.charts.trend = new Chart(trendCanvas.getContext('2d'), {
                type: 'bar',
                data: {
                    labels: Object.keys(monthTrend).map(m => m.split('-')[1] + '/' + m.split('-')[0].substring(2)),
                    datasets: [
                        { label: ProApp.state.language === 'en' ? 'Income' : 'ចំណូល', data: Object.values(monthTrend).map(m => m.inc), backgroundColor: '#10b981', borderRadius: 4 },
                        { label: ProApp.state.language === 'en' ? 'Expense' : 'ចំណាយ', data: Object.values(monthTrend).map(m => m.exp), backgroundColor: '#ef4444', borderRadius: 4 }
                    ]
                },
                options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: textColor, font: { family: "'Kantumruy Pro'", size: 10, weight: 'bold' } } } }, scales: { x: { ticks: { color: textColor, font: { size: 10 } }, grid: { display: false } }, y: { beginAtZero: true, border: { display: false }, ticks: { color: textColor, font: { size: 10 } }, grid: { color: gridColor } } } }
            });
        }
    },
    updateExchangeRate: function() {
        const r = parseFloat(document.getElementById('exchangeRate').value) || 4100;
        ProApp.state.exchangeRate = r;
        if (!ProApp.state.currencyRates) ProApp.state.currencyRates = { USD: 1 };
        ProApp.state.currencyRates['KHR'] = r;
        ProApp.state.hasSavedExchangeRate = true;
        ProApp.saveLocalCache();
        ProApp.saveUiConfigToCloud();
        ProApp.renderTable(); ProApp.updateDashboard();
    },
    fetchLiveExchangeRate: async function(isSilent = false) {
        if (isSilent && ProApp.state.hasSavedExchangeRate) return;
        const rateSpin = document.getElementById('rateSyncSpin'); if (rateSpin) rateSpin.classList.add('animate-spin');
        try {
            const response = await fetch('https://open.er-api.com/v6/latest/USD');
            const data = await response.json();
            if (data && data.rates && data.rates.KHR) {
                const liveRate = Math.round(data.rates.KHR);
                ProApp.state.exchangeRate = liveRate;
                if (!ProApp.state.currencyRates) ProApp.state.currencyRates = { USD: 1 };
                ProApp.state.currencyRates['KHR'] = liveRate;
                (ProApp.state.currencies || []).forEach(c => {
                    const code = String(c).toUpperCase();
                    if (code !== 'USD' && code !== 'KHR' && data.rates[code]) {
                        ProApp.state.currencyRates[c] = Math.round(data.rates[code] * 100) / 100;
                    }
                });
                const rEl = document.getElementById('exchangeRate');
                if (rEl) rEl.value = liveRate;
                ProApp.renderTable();
                ProApp.updateDashboard();
                if (!isSilent) {
                    ProApp.state.hasSavedExchangeRate = true;
                    ProApp.saveLocalCache();
                    ProApp.saveUiConfigToCloud();
                    ProApp.showToast(`អត្រាប្តូរប្រាក់៖ 1$ = ${liveRate.toLocaleString()} ៛`, 'success');
                }
            }
        } catch (err) {
            if (!isSilent) ProApp.showToast('មិនអាចទាញយកអត្រាប្តូរប្រាក់បានទេ', 'error');
        } finally { if (rateSpin) rateSpin.classList.remove('animate-spin'); }
    },

    // ✨ MOBILE ACTION SHEET & EDIT MODAL
    openMobileActionSheet: function(id) {
        ProApp.vibrate(20);
        const tx = ProApp.state.transactions.find(t => t.id === id); if (!tx) return;
        ProApp.currentEditMobileId = id;
        document.getElementById('maTitle').textContent = tx.cat;
        document.getElementById('maSubtitle').textContent = `${tx.desc || '-'} • ${ProApp.formatMoney(tx.inc > 0 ? tx.inc : tx.exp, tx.cur)}`;
        const bs = document.getElementById('mobileActionSheet');
        bs.classList.remove('hidden');

        document.getElementById('maBtnDelete').onclick = () => { ProApp.closeMobileActionSheet(); ProApp.confirmDelete(id); };
        document.getElementById('maBtnCopy').onclick = () => { ProApp.closeMobileActionSheet(); ProApp.duplicateRow(id); };
        document.getElementById('maBtnSplit').onclick = () => { ProApp.closeMobileActionSheet(); ProApp.openSplitBill(id); };
        document.getElementById('maBtnReceipt').onclick = () => { ProApp.closeMobileActionSheet(); ProApp.previewReceipt(id); };
        document.getElementById('maBtnEdit').onclick = () => { ProApp.closeMobileActionSheet(); ProApp.openMobileEditModal(id); };
        const photoBtn = document.getElementById('maBtnPhoto');
        const photoBox = document.getElementById('maPhotoIconBox');
        const photoLbl = document.getElementById('maPhotoLabel');
        const hasReceiptPhoto = !!(tx.hasReceipt || tx.receiptImg);
        if (photoBox) {
            photoBox.className = hasReceiptPhoto
                ? 'w-11 h-11 rounded-[14px] bg-emerald-500 text-white flex items-center justify-center text-lg shadow-sm'
                : 'w-11 h-11 rounded-[14px] bg-sky-50 dark:bg-sky-900/20 text-sky-600 flex items-center justify-center text-lg shadow-sm border border-sky-200/70 dark:border-sky-800/50';
        }
        if (photoLbl) photoLbl.textContent = hasReceiptPhoto ? 'មើលរូប' : 'ភ្ជាប់រូប';
        if (photoBtn) photoBtn.onclick = () => { ProApp.closeMobileActionSheet(); ProApp.openPhotoViewer(id); };
    },
    closeMobileActionSheet: function() {
        document.getElementById('mobileActionSheet')?.classList.add('hidden');
        ProApp.currentEditMobileId = null;
    },
    openMobileEditModal: function(id) {
        const tx = ProApp.state.transactions.find(t => t.id === id); if (!tx) return;
        ProApp.currentEditMobileId = id;
        const cats = ProApp.state.categories.includes(tx.cat) ? ProApp.state.categories : [...ProApp.state.categories, tx.cat].filter(Boolean);
        const accs = ProApp.state.accounts.includes(tx.acc) ? ProApp.state.accounts : [...ProApp.state.accounts, tx.acc].filter(Boolean);
        const curs = ProApp.state.currencies.includes(tx.cur) ? ProApp.state.currencies : [...ProApp.state.currencies, tx.cur].filter(Boolean);
        document.getElementById('meCat').innerHTML = cats.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        document.getElementById('meAcc').innerHTML = accs.map(a => `<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}</option>`).join('');
        document.getElementById('meCur').innerHTML = curs.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        document.getElementById('meDate').value = ProApp.formatForDateTimeInput(tx.date);
        document.getElementById('meCat').value = tx.cat;
        document.getElementById('meAcc').value = tx.acc;
        document.getElementById('meCur').value = tx.cur;
        document.getElementById('meDesc').value = tx.desc || '';
        document.getElementById('meInc').value = tx.inc || 0;
        document.getElementById('meExp').value = tx.exp || 0;
        const pStatus = document.getElementById('mePhotoStatus');
        const pViewBtn = document.getElementById('meBtnViewPhoto');
        const hasReceiptPhoto = !!(tx.hasReceipt || tx.receiptImg);
        if (pStatus) pStatus.textContent = hasReceiptPhoto ? '✅ មានរូបវិក្កយបត្រភ្ជាប់រួច' : 'គ្មានរូបវិក្កយបត្រភ្ជាប់';
        if (pViewBtn) pViewBtn.classList.toggle('hidden', !hasReceiptPhoto);
        document.getElementById('mobileEditModal').classList.remove('hidden');
    },
    closeMobileEditModal: function() { document.getElementById('mobileEditModal')?.classList.add('hidden'); },
    // 📷 REAL RECEIPT PHOTO ATTACH & VIEWER
    triggerReceiptPhotoUpload: function(txId) {
        if (!txId) return;
        ProApp.photoUploadTxId = txId;
        const inp = document.getElementById('receiptPhotoInput');
        if (inp) { inp.value = ''; inp.click(); }
    },
    handleReceiptPhotoUpload: function(event) {
        const file = event.target.files[0];
        const txId = ProApp.photoUploadTxId;
        if (!file || !txId) return;
        const tx = ProApp.state.transactions.find(t => t.id === txId);
        if (!tx) return;
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = new Image();
            img.onload = async function() {
                const maxDim = 800;
                let w = img.width, h = img.height;
                if (w > maxDim || h > maxDim) {
                    const ratio = Math.min(maxDim / w, maxDim / h);
                    w = Math.round(w * ratio); h = Math.round(h * ratio);
                }
                const canvas = document.createElement('canvas');
                canvas.width = w; canvas.height = h;
                canvas.getContext('2d').drawImage(img, 0, 0, w, h);
                const compressedUrl = canvas.toDataURL('image/jpeg', 0.65);
                await ProApp.saveReceiptToDB(txId, compressedUrl);
                delete tx.receiptImg;
                tx.hasReceipt = true;
                ProApp.syncTxWrite(tx, false).then(() => {
                    ProApp.showToast('📷 បានភ្ជាប់រូបវិក្កយបត្រជោគជ័យ (IndexedDB)!', 'success');
                    if (ProApp.currentEditMobileId === txId) {
                        const ps = document.getElementById('mePhotoStatus');
                        const pv = document.getElementById('meBtnViewPhoto');
                        if (ps) ps.textContent = '✅ មានរូបវិក្កយបត្រភ្ជាប់រួច';
                        if (pv) pv.classList.remove('hidden');
                    }
                    if (ProApp.photoViewerTxId === txId) {
                        const imgEl = document.getElementById('photoViewerImg');
                        if (imgEl) imgEl.src = compressedUrl;
                    }
                });
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    },
    openPhotoViewer: async function(txId) {
        const tx = ProApp.state.transactions.find(t => t.id === txId);
        if (!tx) return;
        let dataUrl = tx.receiptImg || '';
        if (!dataUrl && tx.hasReceipt) {
            dataUrl = await ProApp.getReceiptFromDB(txId);
        }
        if (!dataUrl) {
            ProApp.triggerReceiptPhotoUpload(txId);
            return;
        }
        ProApp.photoViewerTxId = txId;
        const imgEl = document.getElementById('photoViewerImg');
        if (imgEl) imgEl.src = dataUrl;
        document.getElementById('photoLightboxModal')?.classList.remove('hidden');
    },
    closePhotoViewer: function() {
        document.getElementById('photoLightboxModal')?.classList.add('hidden');
        ProApp.photoViewerTxId = null;
    },
    removeReceiptPhoto: async function(txId) {
        const tx = ProApp.state.transactions.find(t => t.id === txId);
        if (!tx) return;
        delete tx.receiptImg;
        delete tx.hasReceipt;
        await ProApp.deleteReceiptFromDB(txId);
        ProApp.syncTxWrite(tx, false);
        ProApp.closePhotoViewer();
        if (ProApp.currentEditMobileId === txId) {
            const ps = document.getElementById('mePhotoStatus');
            const pv = document.getElementById('meBtnViewPhoto');
            if (ps) ps.textContent = 'គ្មានរូបវិក្កយបត្រភ្ជាប់';
            if (pv) pv.classList.add('hidden');
        }
        ProApp.showToast('បានលុបរូបវិក្កយបត្រ', 'info');
    },
    saveMobileEdit: function() {
        const id = ProApp.currentEditMobileId;
        const tx = ProApp.state.transactions.find(t => t.id === id); if (!tx) return;
        tx.date = document.getElementById('meDate').value;
        tx.cat = document.getElementById('meCat').value;
        tx.acc = document.getElementById('meAcc').value;
        tx.cur = document.getElementById('meCur').value;
        tx.desc = document.getElementById('meDesc').value;
        const prevDebtPay = (tx.debtId && !tx.debtInit) ? (Number(tx.debtPayAmt) || Number(tx.inc) || Number(tx.exp) || 0) : 0;
        const incParsed = ProApp.parseSmartAmount(document.getElementById('meInc').value);
        const expParsed = ProApp.parseSmartAmount(document.getElementById('meExp').value);
        tx.inc = incParsed.amount; tx.exp = expParsed.amount;
        if (tx.debtId && !tx.debtInit) {
            const nextDebtPay = tx.inc > 0 ? tx.inc : tx.exp;
            const diff = Math.round((nextDebtPay - prevDebtPay) * 100) / 100;
            tx.debtPayAmt = nextDebtPay;
            if (diff !== 0) ProApp.adjustDebtPaidById(tx.debtId, diff);
        }
        if (incParsed.hasCurrencyStr) tx.cur = incParsed.isUSD ? 'USD' : 'KHR';
        else if (expParsed.hasCurrencyStr) tx.cur = expParsed.isUSD ? 'USD' : 'KHR';
        // 🔗 Sync paired Transfer/Exchange transaction on mobile edits too!
        if (tx.pairId) {
            const partner = ProApp.state.transactions.find(t => t.pairId === tx.pairId && t.id !== tx.id);
            if (partner) {
                partner.date = tx.date;
                if (tx.pairType === 'transfer') {
                    const amt = tx.inc > 0 ? tx.inc : tx.exp;
                    partner.cur = tx.cur;
                    if (partner.pairRole === 'in') { partner.inc = amt; partner.exp = 0; }
                    else { partner.exp = amt; partner.inc = 0; }
                }
                ProApp.syncTxWrite(partner, false);
            }
        }
        ProApp.syncTxWrite(tx, false).then(() => {
            ProApp.showToast('បានកែប្រែដោយជោគជ័យ!', 'success');
        });
        ProApp.closeMobileEditModal();
        if (!document.getElementById('calendarModal')?.classList.contains('hidden')) ProApp.renderCalendarHeatmap();
    },

    // 💳 ACCOUNTS MANAGEMENT
    openAccountsModal: function() {
        let isModified = false;
        if (ProApp.state.transactions) {
            ProApp.state.transactions.forEach(tx => {
                if (tx.acc && !ProApp.state.accounts.includes(tx.acc)) { ProApp.state.accounts.push(tx.acc); isModified = true; }
            });
            if (isModified) ProApp.saveAccountsToCloud();
        }
        ProApp.renderAccountsList();
        document.getElementById('accountsModal').classList.remove('hidden');
    },
    closeAccountsModal: function() { document.getElementById('accountsModal').classList.add('hidden'); },
    moveAccount: function(i, dir) {
        const n = i + dir; if (n < 0 || n >= ProApp.state.accounts.length) return;
        [ProApp.state.accounts[i], ProApp.state.accounts[n]] = [ProApp.state.accounts[n], ProApp.state.accounts[i]];
        ProApp.saveAccountsToCloud(); ProApp.renderAccountsList();
    },
    renderAccountsList: function() {
        const c = document.getElementById('accountsListContainer'); if (!c) return;
        if (!ProApp.state.hiddenAccounts) ProApp.state.hiddenAccounts = [];
        let html = '';
        ProApp.state.accounts.forEach((acc, i) => {
            const isHidden = ProApp.state.hiddenAccounts.includes(acc);
            const safeAcc = ProApp.escapeJsStr(acc);
            html += `
                <div class="flex items-center p-2 mb-2 glass-input rounded-xl gap-2">
                    <div class="flex flex-col gap-1">
                        <button onclick="ProApp.moveAccount(${i}, -1)" ${i === 0 ? 'disabled class="opacity-30 p-1"' : 'class="bg-blue-100 dark:bg-blue-900/40 text-blue-600 p-1 rounded"'}><i class="fa-solid fa-arrow-up text-[10px]"></i></button>
                        <button onclick="ProApp.moveAccount(${i}, 1)" ${i === ProApp.state.accounts.length - 1 ? 'disabled class="opacity-30 p-1"' : 'class="bg-blue-100 dark:bg-blue-900/40 text-blue-600 p-1 rounded"'}><i class="fa-solid fa-arrow-down text-[10px]"></i></button>
                    </div>
                    <button onclick="ProApp.toggleAccountVisibility('${safeAcc}')" class="w-9 h-9 shrink-0 rounded-lg transition flex items-center justify-center border ${isHidden ? 'bg-slate-100 text-slate-400 border-slate-200 dark:bg-slate-800 dark:border-slate-700' : 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-900/30 dark:border-blue-800'}">
                        <i class="fa-solid ${isHidden ? 'fa-eye-slash' : 'fa-eye'} text-sm"></i>
                    </button>
                    <input type="text" value="${ProApp.escapeHtml(acc)}" onchange="ProApp.editAccountName(${i}, this.value)" class="flex-1 min-w-0 bg-transparent outline-none text-sm font-bold px-2 py-1.5 border border-gray-200/60 dark:border-white/10 rounded-lg">
                    <button onclick="ProApp.deleteAccount(${i})" class="bg-rose-500 text-white w-9 h-9 shrink-0 rounded-lg flex items-center justify-center"><i class="fa-solid fa-trash-can text-xs"></i></button>
                </div>`;
        });
        c.innerHTML = html;
    },
    toggleAccountVisibility: function(accName) {
        if (!ProApp.state.hiddenAccounts) ProApp.state.hiddenAccounts = [];
        if (ProApp.state.hiddenAccounts.includes(accName)) {
            ProApp.state.hiddenAccounts = ProApp.state.hiddenAccounts.filter(a => a !== accName);
            ProApp.showToast(`បានបង្ហាញ៖ ${accName}`, 'success');
        } else {
            ProApp.state.hiddenAccounts.push(accName);
            ProApp.showToast(`បានលាក់៖ ${accName}`, 'info');
        }
        ProApp.saveUiConfigToCloud(); ProApp.renderAccountsList(); ProApp.renderReportAccountsFilter(); ProApp.updateDashboard();
    },
    addNewAccount: function() {
        const name = document.getElementById('newAccountName').value.trim();
        if (!name || ProApp.state.accounts.includes(name)) return;
        ProApp.state.accounts.push(name);
        ProApp.saveAccountsToCloud(); ProApp.renderAccountsList();
        document.getElementById('newAccountName').value = '';
        ProApp.showToast('បានបន្ថែមគណនីថ្មី', 'success');
    },
    editAccountName: function(i, val) {
        val = val.trim(); const oldVal = ProApp.state.accounts[i];
        if (!val || val === oldVal) return;
        ProApp.state.accounts[i] = val;
        (ProApp.state.transactions || []).forEach(tx => { if (tx.acc === oldVal) tx.acc = val; });
        (ProApp.state.budgets || []).forEach(b => { if (b.linkedAcc === oldVal) b.linkedAcc = val; });
        (ProApp.state.goals || []).forEach(g => { if (g.linkedAcc === oldVal) g.linkedAcc = val; });
        (ProApp.state.shortcuts || []).forEach(s => { if (s.acc === oldVal) s.acc = val; });
        (ProApp.state.recurrings || []).forEach(r => { if (r.acc === oldVal) r.acc = val; });
        (ProApp.state.debts || []).forEach(d => { if (d.acc === oldVal) d.acc = val; });
        if (Array.isArray(ProApp.state.hiddenAccounts)) {
            ProApp.state.hiddenAccounts = ProApp.state.hiddenAccounts.map(a => a === oldVal ? val : a);
        }
        const txMap = {};
        (ProApp.state.transactions || []).forEach(t => { if (t && t.id) txMap[t.id] = ProApp.sanitizeForCloud(t); });
        ProApp.writeCloudNode('transactions', txMap);
        ProApp.writeCloudNode('budgets', ProApp.state.budgets || []);
        ProApp.writeCloudNode('goals', ProApp.state.goals || []);
        ProApp.writeCloudNode('shortcuts', ProApp.state.shortcuts || []);
        ProApp.writeCloudNode('recurrings', ProApp.state.recurrings || []);
        ProApp.writeCloudNode('debts', ProApp.state.debts || []);
        ProApp.saveAccountsToCloud(); ProApp.renderAccountsList();
        ProApp.showToast(`បានប្តូរឈ្មោះគណនីទៅ «${val}» ទាំងអស់!`, 'success');
    },
    deleteAccount: function(i) {
        const removed = ProApp.state.accounts[i];
        if (removed === undefined) return;
        if (ProApp.state.accounts.length <= 1) {
            ProApp.showToast('⚠️ ត្រូវមានគណនីយ៉ាងតិច ១ ក្នុងប្រព័ន្ធ (មិនអាចលុបគណនីចុងក្រោយបានទេ)', 'error');
            return;
        }
        const linkedTxs = (ProApp.state.transactions || []).filter(tx => tx.acc === removed);
        const fallbackAcc = ProApp.state.accounts.find((a, idx) => idx !== i) || ProApp.state.accounts[0];
        let movedTxIds = [];
        if (linkedTxs.length > 0) {
            const isEn = ProApp.state.language === 'en';
            const ok = confirm(isEn
                ? `Account "${removed}" has ${linkedTxs.length} transactions.\nMove them to "${fallbackAcc}" and delete this account?\n(Tip: Cancel and tap the 👁️ Eye icon to hide it instead.)`
                : `គណនី «${removed}» មានប្រតិបត្តិការចំនួន ${linkedTxs.length}។\nចុច OK ដើម្បីផ្ទេរប្រតិបត្តិការទាំងនោះទៅ «${fallbackAcc}» រួចលុបគណនីនេះ។\n(បើគ្រាន់តែចង់លាក់ សូមចុច Cancel រួចចុចរូបភ្នែក 👁️ ជំនួស)`);
            if (!ok) return;
            const nowTs = Date.now();
            linkedTxs.forEach(tx => {
                movedTxIds.push(tx.id);
                tx.acc = fallbackAcc;
                tx.updatedAt = nowTs;
            });
            const txMap = {};
            ProApp.state.transactions.forEach(t => { if (t && t.id) txMap[t.id] = ProApp.sanitizeForCloud(t); });
            ProApp.writeCloudNode('transactions', txMap);
        }
        const movedBudgetIds = [], movedGoalIds = [], movedShortcutIds = [], movedRecIds = [], movedDebtIds = [];
        (ProApp.state.budgets || []).forEach(b => { if (b.linkedAcc === removed) { b.linkedAcc = fallbackAcc; movedBudgetIds.push(b.id); } });
        (ProApp.state.goals || []).forEach(g => { if (g.linkedAcc === removed) { g.linkedAcc = fallbackAcc; movedGoalIds.push(g.id); } });
        (ProApp.state.shortcuts || []).forEach(s => { if (s.acc === removed) { s.acc = fallbackAcc; movedShortcutIds.push(s.id); } });
        (ProApp.state.recurrings || []).forEach(r => { if (r.acc === removed) { r.acc = fallbackAcc; movedRecIds.push(r.id); } });
        (ProApp.state.debts || []).forEach(d => { if (d.acc === removed) { d.acc = fallbackAcc; movedDebtIds.push(d.id); } });

        ProApp.state.accounts.splice(i, 1);
        if (Array.isArray(ProApp.state.hiddenAccounts)) {
            ProApp.state.hiddenAccounts = ProApp.state.hiddenAccounts.filter(a => a !== removed);
        }
        if (movedBudgetIds.length) { ProApp.writeCloudNode('budgets', ProApp.state.budgets); ProApp.renderBudgetList(); }
        if (movedGoalIds.length) { ProApp.writeCloudNode('goals', ProApp.state.goals); ProApp.renderGoalList(); }
        if (movedShortcutIds.length) { ProApp.writeCloudNode('shortcuts', ProApp.state.shortcuts); ProApp.renderShortcuts(); ProApp.renderShortcutList(); }
        if (movedRecIds.length) { ProApp.writeCloudNode('recurrings', ProApp.state.recurrings); ProApp.renderRecurringList(); }
        if (movedDebtIds.length) { ProApp.writeCloudNode('debts', ProApp.state.debts); ProApp.renderDebtList(); }
        ProApp.saveAccountsToCloud(); ProApp.renderAccountsList();
        ProApp.showToast(`🗑️ បានលុបគណនី «${removed}»`, 'info', '↩️ ត្រឡប់វិញ', () => {
            ProApp.state.accounts.splice(Math.min(i, ProApp.state.accounts.length), 0, removed);
            if (movedTxIds.length > 0) {
                const restoreSet = new Set(movedTxIds);
                const nowTs = Date.now();
                ProApp.state.transactions.forEach(tx => {
                    if (restoreSet.has(tx.id)) { tx.acc = removed; tx.updatedAt = nowTs; }
                });
                const txMap = {};
                ProApp.state.transactions.forEach(t => { if (t && t.id) txMap[t.id] = ProApp.sanitizeForCloud(t); });
                ProApp.writeCloudNode('transactions', txMap);
            }
            if (movedBudgetIds.length) { const s = new Set(movedBudgetIds); (ProApp.state.budgets || []).forEach(b => { if (s.has(b.id)) b.linkedAcc = removed; }); ProApp.writeCloudNode('budgets', ProApp.state.budgets); ProApp.renderBudgetList(); }
            if (movedGoalIds.length) { const s = new Set(movedGoalIds); (ProApp.state.goals || []).forEach(g => { if (s.has(g.id)) g.linkedAcc = removed; }); ProApp.writeCloudNode('goals', ProApp.state.goals); ProApp.renderGoalList(); }
            if (movedShortcutIds.length) { const s = new Set(movedShortcutIds); (ProApp.state.shortcuts || []).forEach(sc => { if (s.has(sc.id)) sc.acc = removed; }); ProApp.writeCloudNode('shortcuts', ProApp.state.shortcuts); ProApp.renderShortcuts(); ProApp.renderShortcutList(); }
            if (movedRecIds.length) { const s = new Set(movedRecIds); (ProApp.state.recurrings || []).forEach(r => { if (s.has(r.id)) r.acc = removed; }); ProApp.writeCloudNode('recurrings', ProApp.state.recurrings); ProApp.renderRecurringList(); }
            if (movedDebtIds.length) { const s = new Set(movedDebtIds); (ProApp.state.debts || []).forEach(d => { if (s.has(d.id)) d.acc = removed; }); ProApp.writeCloudNode('debts', ProApp.state.debts); ProApp.renderDebtList(); }
            ProApp.saveAccountsToCloud(); ProApp.renderAccountsList();
        }, 6000);
    },
    saveAccountsToCloud: function() {
        ProApp.renderFilterAccounts(); ProApp.renderTable(); ProApp.updateDashboard();
        ProApp.writeCloudNode('accounts', ProApp.state.accounts);
    },
    renderFilterAccounts: function() {
        const sel = document.getElementById('filterAccount');
        if (sel) {
            const currentVal = sel.value || 'ALL';
            sel.innerHTML = `<option value="ALL">គ្រប់គណនី</option>` + ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}</option>`).join('');
            sel.value = ProApp.state.accounts.includes(currentVal) ? currentVal : 'ALL';
        }
        ProApp.renderReportAccountsFilter();
    },
    renderReportAccountsFilter: function() {
        const rSel = document.getElementById('reportAccountFilter'); if (!rSel) return;
        const prevVal = rSel.value || 'ALL';
        const hidden = ProApp.state.hiddenAccounts || [];
        const opts = [`<option value="ALL">🏦 គ្រប់គណនី</option>`];
        (ProApp.state.accounts || []).forEach(a => {
            const isH = hidden.includes(a);
            opts.push(`<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}${isH ? ' (🙈 លាក់)' : ''}</option>`);
        });
        rSel.innerHTML = opts.join('');
        rSel.value = (prevVal === 'ALL' || (ProApp.state.accounts || []).includes(prevVal)) ? prevVal : 'ALL';
        const wrap = document.getElementById('reportIncludeHiddenWrap');
        if (wrap) wrap.classList.toggle('opacity-50', rSel.value !== 'ALL');
    },
    onReportAccountChange: function() {
        const rSel = document.getElementById('reportAccountFilter');
        const wrap = document.getElementById('reportIncludeHiddenWrap');
        if (wrap && rSel) wrap.classList.toggle('opacity-50', rSel.value !== 'ALL');
        ProApp.renderReports();
    },

    // ⛽ CURRENCIES MANAGEMENT
    openCurrenciesModal: function() { ProApp.renderCurrenciesList(); document.getElementById('currenciesModal').classList.remove('hidden'); },
    closeCurrenciesModal: function() { document.getElementById('currenciesModal').classList.add('hidden'); },
    moveCurrency: function(i, dir) {
        const n = i + dir; if (n < 0 || n >= ProApp.state.currencies.length) return;
        [ProApp.state.currencies[i], ProApp.state.currencies[n]] = [ProApp.state.currencies[n], ProApp.state.currencies[i]];
        ProApp.saveCurrenciesToCloud(); ProApp.renderCurrenciesList();
    },
    updateCurrencyRate: function(cur, val) {
        const num = parseFloat(val);
        if (!ProApp.state.currencyRates) ProApp.state.currencyRates = { USD: 1 };
        if (isNaN(num) || num <= 0) {
            delete ProApp.state.currencyRates[cur];
        } else {
            ProApp.state.currencyRates[cur] = num;
            if (String(cur).toUpperCase() === 'KHR') {
                ProApp.state.exchangeRate = num;
                const rEl = document.getElementById('exchangeRate');
                if (rEl) rEl.value = num;
            }
        }
        ProApp.saveUiConfigToCloud();
        ProApp.updateDashboard();
        ProApp.showToast(`បានកំណត់ 1 USD = ${num || 0} ${cur}`, 'success');
    },
    renderCurrenciesList: function() {
        const c = document.getElementById('currenciesListContainer'); if (!c) return;
        c.innerHTML = ProApp.state.currencies.map((cur, i) => {
            const isUSD = String(cur).toUpperCase() === 'USD';
            const rateVal = ProApp.getRateToUSD(cur) || '';
            return `
            <div class="flex items-center p-2 mb-2 glass-input rounded-xl gap-2">
                <div class="flex flex-col gap-1 shrink-0">
                    <button onclick="ProApp.moveCurrency(${i}, -1)" ${i === 0 ? 'disabled class="opacity-30 p-1"' : 'class="bg-blue-100 dark:bg-blue-900/40 text-blue-600 p-1 rounded"'}><i class="fa-solid fa-arrow-up text-[10px]"></i></button>
                    <button onclick="ProApp.moveCurrency(${i}, 1)" ${i === ProApp.state.currencies.length - 1 ? 'disabled class="opacity-30 p-1"' : 'class="bg-blue-100 dark:bg-blue-900/40 text-blue-600 p-1 rounded"'}><i class="fa-solid fa-arrow-down text-[10px]"></i></button>
                </div>
                <input type="text" value="${ProApp.escapeHtml(cur)}" onchange="ProApp.editCurrencyName(${i}, this.value)" class="flex-1 min-w-0 bg-transparent outline-none text-sm font-bold px-2 py-1.5 border border-gray-200/60 dark:border-white/10 rounded-lg">
                ${isUSD ? '<span class="text-[10px] font-mono text-slate-400 px-2 shrink-0">Base (1$)</span>' : `<input type="number" step="any" value="${rateVal}" placeholder="Rate/1$" onchange="ProApp.updateCurrencyRate('${ProApp.escapeJsStr(cur)}', this.value)" class="w-20 bg-transparent outline-none text-xs font-mono font-bold text-amber-600 dark:text-amber-400 text-center px-1.5 py-1.5 border border-gray-200/60 dark:border-white/10 rounded-lg shrink-0" title="អត្រាធៀបនឹង 1 USD">`}
                <button onclick="ProApp.deleteCurrency(${i})" class="bg-rose-500 text-white w-9 h-9 shrink-0 rounded-lg flex items-center justify-center"><i class="fa-solid fa-trash-can text-xs"></i></button>
            </div>`;
        }).join('');
    },
    addNewCurrency: function() {
        const name = document.getElementById('newCurrencyName').value.trim();
        if (!name || ProApp.state.currencies.includes(name)) return;
        ProApp.state.currencies.push(name); ProApp.saveCurrenciesToCloud(); ProApp.renderCurrenciesList();
        document.getElementById('newCurrencyName').value = ''; ProApp.showToast('បានបន្ថែមខ្នាតថ្មី', 'success');
    },
    editCurrencyName: function(i, val) {
        val = val.trim(); const oldVal = ProApp.state.currencies[i];
        if (!val || val === oldVal) return;
        ProApp.state.currencies[i] = val;
        (ProApp.state.transactions || []).forEach(tx => { if (tx.cur === oldVal) tx.cur = val; });
        (ProApp.state.budgets || []).forEach(b => { if (b.cur === oldVal) b.cur = val; });
        (ProApp.state.shortcuts || []).forEach(s => { if (s.cur === oldVal) s.cur = val; });
        (ProApp.state.recurrings || []).forEach(r => { if (r.cur === oldVal) r.cur = val; });
        (ProApp.state.debts || []).forEach(d => { if (d.cur === oldVal) d.cur = val; });
        (ProApp.state.goals || []).forEach(g => { if ((g.cur || 'USD') === oldVal) g.cur = val; });
        if (ProApp.state.currencyRates && ProApp.state.currencyRates[oldVal] !== undefined) {
            ProApp.state.currencyRates[val] = ProApp.state.currencyRates[oldVal];
            delete ProApp.state.currencyRates[oldVal];
        }
        const txMap = {};
        (ProApp.state.transactions || []).forEach(t => { if (t && t.id) txMap[t.id] = ProApp.sanitizeForCloud(t); });
        ProApp.writeCloudNode('transactions', txMap);
        ProApp.writeCloudNode('budgets', ProApp.state.budgets || []);
        ProApp.writeCloudNode('goals', ProApp.state.goals || []);
        ProApp.writeCloudNode('shortcuts', ProApp.state.shortcuts || []);
        ProApp.writeCloudNode('recurrings', ProApp.state.recurrings || []);
        ProApp.writeCloudNode('debts', ProApp.state.debts || []);
        ProApp.saveCurrenciesToCloud(); ProApp.renderCurrenciesList();
        ProApp.showToast(`បានប្តូរឈ្មោះខ្នាតទៅ «${val}» ទាំងអស់!`, 'success');
    },
    deleteCurrency: function(i) {
        const removed = ProApp.state.currencies[i];
        if (removed === undefined) return;
        if (ProApp.state.currencies.length <= 1) {
            ProApp.showToast('⚠️ ត្រូវមានខ្នាតយ៉ាងតិច ១ ក្នុងប្រព័ន្ធ (មិនអាចលុបខ្នាតចុងក្រោយបានទេ)', 'error');
            return;
        }
        ProApp.state.currencies.splice(i, 1);
        ProApp.saveCurrenciesToCloud(); ProApp.renderCurrenciesList();
        ProApp.showToast(`🗑️ បានលុបខ្នាត «${removed}»`, 'info', '↩️ ត្រឡប់វិញ', () => {
            ProApp.state.currencies.splice(Math.min(i, ProApp.state.currencies.length), 0, removed);
            ProApp.saveCurrenciesToCloud(); ProApp.renderCurrenciesList();
        }, 5000);
    },
    saveCurrenciesToCloud: function() {
        ProApp.renderTable(); ProApp.updateDashboard();
        ProApp.writeCloudNode('currencies', ProApp.state.currencies);
    },

    // 📁 CATEGORIES MANAGEMENT
    openCategoriesModal: function() { ProApp.renderCategoriesList(); document.getElementById('categoriesModal').classList.remove('hidden'); },
    closeCategoriesModal: function() { document.getElementById('categoriesModal').classList.add('hidden'); },
    moveCategory: function(i, dir) {
        const n = i + dir; if (n < 0 || n >= ProApp.state.categories.length) return;
        [ProApp.state.categories[i], ProApp.state.categories[n]] = [ProApp.state.categories[n], ProApp.state.categories[i]];
        ProApp.saveCategoriesToCloud(); ProApp.renderCategoriesList();
    },
    renderCategoriesList: function() {
        const c = document.getElementById('categoriesListContainer'); if (!c) return;
        c.innerHTML = ProApp.state.categories.map((cat, i) => `
            <div class="flex items-center p-2 mb-2 glass-input rounded-xl gap-2">
                <div class="flex flex-col gap-1">
                    <button onclick="ProApp.moveCategory(${i}, -1)" ${i === 0 ? 'disabled class="opacity-30 p-1"' : 'class="bg-blue-100 dark:bg-blue-900/40 text-blue-600 p-1 rounded"'}><i class="fa-solid fa-arrow-up text-[10px]"></i></button>
                    <button onclick="ProApp.moveCategory(${i}, 1)" ${i === ProApp.state.categories.length - 1 ? 'disabled class="opacity-30 p-1"' : 'class="bg-blue-100 dark:bg-blue-900/40 text-blue-600 p-1 rounded"'}><i class="fa-solid fa-arrow-down text-[10px]"></i></button>
                </div>
                <input type="text" value="${ProApp.escapeHtml(cat)}" onchange="ProApp.editCategoryName(${i}, this.value)" class="flex-1 min-w-0 bg-transparent outline-none text-sm font-bold px-2 py-1.5 border border-gray-200/60 dark:border-white/10 rounded-lg">
                <button onclick="ProApp.deleteCategory(${i})" class="bg-rose-500 text-white w-9 h-9 shrink-0 rounded-lg flex items-center justify-center"><i class="fa-solid fa-trash-can text-xs"></i></button>
            </div>`).join('');
    },
    addNewCategory: function() {
        const name = document.getElementById('newCategoryName').value.trim();
        if (!name || ProApp.state.categories.includes(name)) return;
        ProApp.state.categories.push(name); ProApp.saveCategoriesToCloud(); ProApp.renderCategoriesList();
        document.getElementById('newCategoryName').value = ''; ProApp.showToast('បានបន្ថែមប្រភេទថ្មី', 'success');
    },
    editCategoryName: function(i, val) {
        val = val.trim(); const oldVal = ProApp.state.categories[i];
        if (!val || val === oldVal) return;
        ProApp.state.categories[i] = val;
        (ProApp.state.transactions || []).forEach(tx => { if (tx.cat === oldVal) tx.cat = val; });
        (ProApp.state.budgets || []).forEach(b => { if (b.cat === oldVal) b.cat = val; });
        (ProApp.state.shortcuts || []).forEach(s => { if (s.cat === oldVal) s.cat = val; });
        (ProApp.state.recurrings || []).forEach(r => { if (r.cat === oldVal) r.cat = val; });
        const txMap = {};
        (ProApp.state.transactions || []).forEach(t => { if (t && t.id) txMap[t.id] = ProApp.sanitizeForCloud(t); });
        ProApp.writeCloudNode('transactions', txMap);
        ProApp.writeCloudNode('budgets', ProApp.state.budgets || []);
        ProApp.writeCloudNode('shortcuts', ProApp.state.shortcuts || []);
        ProApp.writeCloudNode('recurrings', ProApp.state.recurrings || []);
        ProApp.saveCategoriesToCloud(); ProApp.renderCategoriesList();
        ProApp.showToast(`បានប្តូរឈ្មោះប្រភេទទៅ «${val}» ទាំងអស់!`, 'success');
    },
    deleteCategory: function(i) {
        const removed = ProApp.state.categories[i];
        if (removed === undefined) return;
        if (ProApp.state.categories.length <= 1) {
            ProApp.showToast('⚠️ ត្រូវមានប្រភេទយ៉ាងតិច ១ ក្នុងប្រព័ន្ធ (មិនអាចលុបប្រភេទចុងក្រោយបានទេ)', 'error');
            return;
        }
        ProApp.state.categories.splice(i, 1);
        ProApp.saveCategoriesToCloud(); ProApp.renderCategoriesList();
        ProApp.showToast(`🗑️ បានលុបប្រភេទ «${removed}»`, 'info', '↩️ ត្រឡប់វិញ', () => {
            ProApp.state.categories.splice(Math.min(i, ProApp.state.categories.length), 0, removed);
            ProApp.saveCategoriesToCloud(); ProApp.renderCategoriesList();
        }, 5000);
    },
    saveCategoriesToCloud: function() {
        ProApp.renderTable(); ProApp.updateDashboard();
        ProApp.writeCloudNode('categories', ProApp.state.categories);
    },

    // ⚡ SHORTCUTS MANAGEMENT
    renderShortcuts: function() {
        const container = document.getElementById('shortcutsContainer'); if (!container) return;
        container.innerHTML = ProApp.state.shortcuts.map(sc => `
            <button onclick="ProApp.vibrate(); ProApp.executeShortcut('${sc.id}')" class="px-3 py-1.5 bg-blue-50 dark:bg-zinc-800 hover:bg-blue-100 text-blue-700 dark:text-amber-300 border border-blue-200 dark:border-zinc-700 text-xs font-bold rounded-xl transition whitespace-nowrap flex items-center gap-1 shadow-sm active:scale-95">
                ⚡ ${ProApp.escapeHtml(sc.name)}
            </button>`).join('');
    },
    executeShortcut: function(shortcutId) {
        ProApp.playChimeSound();
        const sc = ProApp.state.shortcuts.find(s => s.id === shortcutId); if (!sc) return;
        const now = new Date();
        const nowIso = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 19);
        const newTx = { id: ProApp.generateId(), date: nowIso, cat: sc.cat, desc: sc.desc || sc.name, acc: sc.acc, cur: sc.cur, inc: sc.inc || 0, exp: sc.exp || 0 };
        if (ProApp.shouldBlockDuplicateTx(newTx)) return;
        ProApp.syncTxWrite(newTx, true).then(() => {
            ProApp.showToast(`បានកត់ត្រា ${sc.name} រួចរាល់!`, 'success');
        });
    },
    openShortcutModal: function(editId = null) {
        const catSel = document.getElementById('newScCat'), accSel = document.getElementById('newScAcc'), curSel = document.getElementById('newScCur'), typeSel = document.getElementById('newScType'), saveBtn = document.getElementById('scSaveBtn');
        if (catSel) catSel.innerHTML = ProApp.state.categories.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        if (accSel) accSel.innerHTML = ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}</option>`).join('');
        if (curSel) curSel.innerHTML = ProApp.state.currencies.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        if (editId) {
            const sc = ProApp.state.shortcuts.find(s => s.id === editId);
            if (sc) {
                document.getElementById('newScName').value = sc.name;
                if (catSel) catSel.value = sc.cat; if (accSel) accSel.value = sc.acc; if (curSel) curSel.value = sc.cur;
                if (typeSel) typeSel.value = sc.inc > 0 ? 'inc' : 'exp';
                document.getElementById('newScAmount').value = sc.inc > 0 ? sc.inc : sc.exp;
                document.getElementById('shortcutModal').setAttribute('data-edit-id', editId);
                if (saveBtn) saveBtn.textContent = '✏️ រក្សាទុកការកែប្រែ';
            }
        } else {
            document.getElementById('newScName').value = ''; document.getElementById('newScAmount').value = '';
            if (typeSel) typeSel.value = 'exp';
            document.getElementById('shortcutModal').removeAttribute('data-edit-id');
            if (saveBtn) saveBtn.textContent = 'បន្ថែមប៊ូតុងថ្មី';
        }
        ProApp.renderShortcutList();
        document.getElementById('shortcutModal').classList.remove('hidden');
    },
    closeShortcutModal: function() {
        document.getElementById('shortcutModal').classList.add('hidden');
        document.getElementById('shortcutModal').removeAttribute('data-edit-id');
    },
    moveShortcut: function(index, dir) {
        const n = index + dir; if (n < 0 || n >= ProApp.state.shortcuts.length) return;
        [ProApp.state.shortcuts[index], ProApp.state.shortcuts[n]] = [ProApp.state.shortcuts[n], ProApp.state.shortcuts[index]];
        ProApp.saveShortcutsToCloud(); ProApp.renderShortcutList(); ProApp.renderShortcuts();
    },
    addNewShortcut: function() {
        const name = document.getElementById('newScName').value.trim();
        const cat = document.getElementById('newScCat').value;
        const acc = document.getElementById('newScAcc').value;
        const cur = document.getElementById('newScCur').value;
        const type = document.getElementById('newScType').value;
        const parsedAmt = ProApp.parseSmartAmount(document.getElementById('newScAmount').value);
        const amount = parsedAmt.amount;
        const editId = document.getElementById('shortcutModal').getAttribute('data-edit-id');
        if (!name || amount <= 0) { ProApp.showToast('សូមបញ្ចូលឈ្មោះ និងចំនួនទឹកប្រាក់!', 'error'); return; }
        const incVal = type === 'inc' ? amount : 0;
        const expVal = type === 'exp' ? amount : 0;
        if (editId) {
            const sc = ProApp.state.shortcuts.find(s => s.id === editId);
            if (sc) { sc.name = name; sc.cat = cat; sc.acc = acc; sc.cur = cur; sc.inc = incVal; sc.exp = expVal; sc.desc = name; }
            ProApp.showToast('បានកែប្រែប៊ូតុងរហ័ស', 'success');
        } else {
            ProApp.state.shortcuts.push({ id: ProApp.generateId(), name, cat, acc, cur, inc: incVal, exp: expVal, desc: name });
            ProApp.showToast('បានបន្ថែមប៊ូតុងរហ័សថ្មី', 'success');
        }
        ProApp.saveShortcutsToCloud(); ProApp.renderShortcutList();
        document.getElementById('shortcutModal').removeAttribute('data-edit-id');
        const saveBtn = document.getElementById('scSaveBtn'); if (saveBtn) saveBtn.textContent = 'បន្ថែមប៊ូតុងថ្មី';
        document.getElementById('newScName').value = ''; document.getElementById('newScAmount').value = '';
    },
    deleteShortcut: function(id) {
        const idx = ProApp.state.shortcuts.findIndex(s => s.id === id);
        if (idx < 0) return;
        const removed = ProApp.state.shortcuts[idx];
        ProApp.state.shortcuts.splice(idx, 1);
        const modalEl = document.getElementById('shortcutModal');
        if (modalEl && modalEl.getAttribute('data-edit-id') === id) {
            modalEl.removeAttribute('data-edit-id');
            const sb = document.getElementById('scSaveBtn'); if (sb) sb.textContent = 'បន្ថែមប៊ូតុងថ្មី';
            document.getElementById('newScName').value = ''; document.getElementById('newScAmount').value = '';
        }
        ProApp.saveShortcutsToCloud(); ProApp.renderShortcutList();
        ProApp.showToast(`🗑️ បានលុប «${removed.name}»`, 'info', '↩️ ត្រឡប់វិញ', () => {
            ProApp.state.shortcuts.splice(Math.min(idx, ProApp.state.shortcuts.length), 0, removed);
            ProApp.saveShortcutsToCloud(); ProApp.renderShortcutList();
        }, 5000);
    },
    saveShortcutsToCloud: function() {
        ProApp.renderShortcuts();
        ProApp.writeCloudNode('shortcuts', ProApp.state.shortcuts);
    },
    renderShortcutList: function() {
        const container = document.getElementById('shortcutListContainer'); if (!container) return;
        container.innerHTML = ProApp.state.shortcuts.map((sc, idx) => {
            const isInc = sc.inc > 0;
            return `
                <div class="flex items-center justify-between p-2.5 mb-2 glass-input rounded-xl">
                    <div class="flex items-center gap-2">
                        <div class="flex flex-col gap-1">
                            <button onclick="ProApp.moveShortcut(${idx}, -1)" ${idx === 0 ? 'disabled class="opacity-30 p-0.5"' : 'class="text-blue-600 p-0.5"'}><i class="fa-solid fa-arrow-up text-[10px]"></i></button>
                            <button onclick="ProApp.moveShortcut(${idx}, 1)" ${idx === ProApp.state.shortcuts.length - 1 ? 'disabled class="opacity-30 p-0.5"' : 'class="text-blue-600 p-0.5"'}><i class="fa-solid fa-arrow-down text-[10px]"></i></button>
                        </div>
                        <div>
                            <div class="font-bold text-xs">${ProApp.escapeHtml(sc.name)}</div>
                            <div class="text-[10px] text-gray-500">${isInc ? '+' : '-'} ${ProApp.formatMoney(isInc ? sc.inc : sc.exp, sc.cur)} (${ProApp.escapeHtml(sc.acc)})</div>
                        </div>
                    </div>
                    <div class="flex gap-2 text-xs">
                        <button onclick="ProApp.openShortcutModal('${sc.id}')" class="text-blue-500 font-bold">កែ</button>
                        <button onclick="ProApp.deleteShortcut('${sc.id}')" class="text-rose-500 font-bold">លុប</button>
                    </div>
                </div>`;
        }).join('');
    },

    // ⏰ RECURRING TRANSACTIONS MODAL (With Full Edit Support)
    openRecurringModal: function(editId = null) {
        const modalEl = document.getElementById('recurringModal');
        const catSel = document.getElementById('recCat');
        const accSel = document.getElementById('recAcc');
        const curSel = document.getElementById('recCur');
        const typeSel = document.getElementById('recType');
        const saveBtn = document.getElementById('recSaveBtn');
        if (catSel) catSel.innerHTML = ProApp.state.categories.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        if (accSel) accSel.innerHTML = ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}</option>`).join('');
        if (curSel) curSel.innerHTML = ProApp.state.currencies.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        if (editId) {
            const r = (ProApp.state.recurrings || []).find(x => x.id === editId);
            if (r) {
                document.getElementById('recDesc').value = r.desc || '';
                if (catSel) catSel.value = r.cat;
                if (accSel) accSel.value = r.acc;
                if (curSel && ProApp.state.currencies.includes(r.cur)) curSel.value = r.cur;
                if (typeSel) typeSel.value = r.inc > 0 ? 'inc' : 'exp';
                document.getElementById('recAmount').value = r.inc > 0 ? r.inc : r.exp;
                document.getElementById('recDay').value = r.day || 1;
                const isInst = (Number(r.totalTerms) || 0) > 0;
                const instChk = document.getElementById('recIsInstallment');
                if (instChk) instChk.checked = isInst;
                if (document.getElementById('recTotalTerms')) document.getElementById('recTotalTerms').value = isInst ? r.totalTerms : 12;
                if (document.getElementById('recPaidTerms')) document.getElementById('recPaidTerms').value = isInst ? (r.paidTerms || 0) : 0;
                modalEl?.setAttribute('data-edit-id', editId);
                if (saveBtn) saveBtn.textContent = '✏️ រក្សាទុកការកែប្រែ';
            }
        } else {
            document.getElementById('recDesc').value = '';
            document.getElementById('recAmount').value = '';
            document.getElementById('recDay').value = '1';
            if (document.getElementById('recIsInstallment')) document.getElementById('recIsInstallment').checked = false;
            if (document.getElementById('recTotalTerms')) document.getElementById('recTotalTerms').value = '12';
            if (document.getElementById('recPaidTerms')) document.getElementById('recPaidTerms').value = '0';
            if (curSel && ProApp.state.currencies.length) curSel.value = ProApp.state.currencies[0];
            if (typeSel) typeSel.value = 'exp';
            modalEl?.removeAttribute('data-edit-id');
            if (saveBtn) saveBtn.textContent = 'បន្ថែមការកំណត់ស្វ័យប្រវត្តិ';
        }
        ProApp.toggleRecInstallmentFields();
        ProApp.renderRecurringList();
        modalEl?.classList.remove('hidden');
    },
    closeRecurringModal: function() {
        const m = document.getElementById('recurringModal');
        m?.classList.add('hidden');
        m?.removeAttribute('data-edit-id');
    },
    saveRecurring: function() {
        const desc = document.getElementById('recDesc').value.trim();
        const cat = document.getElementById('recCat').value;
        const acc = document.getElementById('recAcc').value;
        const type = document.getElementById('recType').value;
        const parsed = ProApp.parseSmartAmount(document.getElementById('recAmount').value);
        const day = Math.min(31, Math.max(1, parseInt(document.getElementById('recDay').value) || 1));
        if (!desc || parsed.amount <= 0) { ProApp.showToast('សូមបំពេញការពិពណ៌នា និងចំនួនទឹកប្រាក់!', 'error'); return; }
        let cur = document.getElementById('recCur')?.value || 'USD';
        if (parsed.hasCurrencyStr) {
            const det = parsed.isUSD ? 'USD' : 'KHR';
            if (ProApp.state.currencies.includes(det)) cur = det;
        }
        const modalEl = document.getElementById('recurringModal');
        const editId = modalEl?.getAttribute('data-edit-id');
        const isInst = !!document.getElementById('recIsInstallment')?.checked;
        const totalTerms = isInst ? Math.max(1, parseInt(document.getElementById('recTotalTerms')?.value, 10) || 12) : 0;
        const paidTerms = isInst ? Math.min(totalTerms, Math.max(0, parseInt(document.getElementById('recPaidTerms')?.value, 10) || 0)) : 0;
        if (editId) {
            const r = (ProApp.state.recurrings || []).find(x => x.id === editId);
            if (r) {
                r.desc = desc; r.cat = cat; r.acc = acc; r.cur = cur; r.day = day;
                r.inc = type === 'inc' ? parsed.amount : 0;
                r.exp = type === 'exp' ? parsed.amount : 0;
                if (isInst) { r.totalTerms = totalTerms; r.paidTerms = paidTerms; }
                else { delete r.totalTerms; delete r.paidTerms; }
            }
            modalEl?.removeAttribute('data-edit-id');
            const sb = document.getElementById('recSaveBtn');
            if (sb) sb.textContent = 'បន្ថែមការកំណត់ស្វ័យប្រវត្តិ';
            ProApp.showToast('✏️ បានកែប្រែការកត់ត្រាស្វ័យប្រវត្តិ!', 'success');
        } else {
            const newRec = { id: ProApp.generateId(), desc, cat, acc, cur, day, inc: type === 'inc' ? parsed.amount : 0, exp: type === 'exp' ? parsed.amount : 0 };
            if (isInst) { newRec.totalTerms = totalTerms; newRec.paidTerms = paidTerms; }
            ProApp.state.recurrings.push(newRec);
            ProApp.showToast(isInst ? `📆 បានបន្ថែមការបង់រំលស់ (${paidTerms}/${totalTerms} ខែ)!` : 'បានបន្ថែមប្រតិបត្តិការស្វ័យប្រវត្តិ!', 'success');
        }
        ProApp.saveRecurringsToCloud(); ProApp.renderRecurringList();
        document.getElementById('recDesc').value = ''; document.getElementById('recAmount').value = '';
        ProApp.checkRecurringTransactions();
    },
    deleteRecurring: function(id) {
        const idx = ProApp.state.recurrings.findIndex(r => r.id === id);
        if (idx < 0) return;
        const removed = ProApp.state.recurrings[idx];
        ProApp.state.recurrings.splice(idx, 1);
        const modalEl = document.getElementById('recurringModal');
        if (modalEl && modalEl.getAttribute('data-edit-id') === id) {
            modalEl.removeAttribute('data-edit-id');
            const sb = document.getElementById('recSaveBtn'); if (sb) sb.textContent = 'បន្ថែមការកំណត់ស្វ័យប្រវត្តិ';
            document.getElementById('recDesc').value = ''; document.getElementById('recAmount').value = '';
        }
        ProApp.saveRecurringsToCloud(); ProApp.renderRecurringList();
        ProApp.showToast(`🗑️ បានលុប «${removed.desc}»`, 'info', '↩️ ត្រឡប់វិញ', () => {
            ProApp.state.recurrings.splice(Math.min(idx, ProApp.state.recurrings.length), 0, removed);
            ProApp.saveRecurringsToCloud(); ProApp.renderRecurringList();
        }, 5000);
    },
    saveRecurringsToCloud: function() {
        ProApp.writeCloudNode('recurrings', ProApp.state.recurrings);
    },
    moveRecurring: function(idx, dir) {
        const n = idx + dir;
        if (n < 0 || n >= ProApp.state.recurrings.length) return;
        [ProApp.state.recurrings[idx], ProApp.state.recurrings[n]] = [ProApp.state.recurrings[n], ProApp.state.recurrings[idx]];
        ProApp.saveRecurringsToCloud();
        ProApp.renderRecurringList();
    },
    renderRecurringList: function() {
        const c = document.getElementById('recurringListContainer'); if (!c) return;
        const badge = document.getElementById('recBadge');
        const isEmpty = !ProApp.state.recurrings || ProApp.state.recurrings.length === 0;
        if (badge) badge.classList.toggle('hidden', isEmpty);
        if (isEmpty) {
            c.innerHTML = `<div class="text-center py-6 text-xs text-slate-400">មិនទាន់មានកត់ត្រាស្វ័យប្រវត្តិទេ</div>`;
            return;
        }
        c.innerHTML = ProApp.state.recurrings.map((r, idx) => {
            const isInc = r.inc > 0;
            return `
                <div class="flex items-center justify-between p-2.5 mb-2 glass-input rounded-xl text-xs gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <div class="flex flex-col gap-0.5 shrink-0">
                            <button type="button" onclick="ProApp.vibrate(); ProApp.moveRecurring(${idx}, -1)" ${idx === 0 ? 'disabled class="opacity-25 text-slate-400 px-1 py-0.5 leading-none"' : 'class="text-blue-600 dark:text-amber-400 hover:bg-blue-50 dark:hover:bg-white/10 rounded px-1 py-0.5 leading-none cursor-pointer"'} title="រំកិលឡើងលើ"><i class="fa-solid fa-chevron-up text-[9px]"></i></button>
                            <button type="button" onclick="ProApp.vibrate(); ProApp.moveRecurring(${idx}, 1)" ${idx === ProApp.state.recurrings.length - 1 ? 'disabled class="opacity-25 text-slate-400 px-1 py-0.5 leading-none"' : 'class="text-blue-600 dark:text-amber-400 hover:bg-blue-50 dark:hover:bg-white/10 rounded px-1 py-0.5 leading-none cursor-pointer"'} title="រំកិលចុះក្រោម"><i class="fa-solid fa-chevron-down text-[9px]"></i></button>
                        </div>
                        <div class="min-w-0 flex-1">
                            <div class="font-bold truncate flex items-center gap-1 flex-wrap">
                                <span>${ProApp.escapeHtml(r.desc)} (ថ្ងៃទី ${r.day})</span>
                                ${(Number(r.totalTerms) || 0) > 0 ? `<span class="text-[9px] px-1.5 py-0.5 rounded ${(Number(r.paidTerms) || 0) >= Number(r.totalTerms) ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300' : 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300'} font-black">📆 ${r.paidTerms || 0}/${r.totalTerms} ខែ${(Number(r.paidTerms) || 0) >= Number(r.totalTerms) ? ' ✅' : ''}</span>` : ''}
                            </div>
                            <div class="text-[10px] text-gray-500 truncate">${ProApp.escapeHtml(r.cat)} • ${ProApp.escapeHtml(r.acc)} • ${ProApp.formatMoney(isInc ? r.inc : r.exp, r.cur)}${(Number(r.totalTerms) || 0) > 0 && (Number(r.paidTerms) || 0) < Number(r.totalTerms) ? ` • សល់ ${ProApp.formatMoney((isInc ? r.inc : r.exp) * (Number(r.totalTerms) - (Number(r.paidTerms) || 0)), r.cur)}` : ''}</div>
                        </div>
                    </div>
                    <div class="flex gap-1 shrink-0">
                        ${(Number(r.totalTerms) || 0) > 0 && (Number(r.paidTerms) || 0) < Number(r.totalTerms) ? `<button type="button" onclick="ProApp.vibrate(); ProApp.payNextInstallmentTerm('${r.id}')" class="px-2 py-1 rounded-lg bg-emerald-600 text-white font-bold cursor-pointer active:scale-95" title="កត់បង់ ១ ខែឥឡូវ">+1ខែ</button>` : ''}
                        <button type="button" onclick="ProApp.openRecurringModal('${r.id}')" class="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 font-bold cursor-pointer hover:bg-blue-100">កែ</button>
                        <button type="button" onclick="ProApp.deleteRecurring('${r.id}')" class="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-900/30 text-rose-600 font-bold cursor-pointer hover:bg-rose-100"><i class="fa-solid fa-trash-can"></i></button>
                    </div>
                </div>`;
        }).join('');
    },

    // 🐖 SAVINGS GOALS (Auto-Slim when empty + Inline Edit)
    renderSavingsGoals: function(accBalances = {}) {
        const container = document.getElementById('goalsContainer'); if (!container) return;
        const secEl = document.getElementById('sec-goals');
        const hdrEl = document.getElementById('goalsHeaderRow');
        const emptyHint = document.getElementById('goalsEmptyInlineHint');
        const allGoals = ProApp.state.goals || [];
        const visibleGoals = allGoals.filter(g => !g.hidden);
        const isEmpty = visibleGoals.length === 0;
        const isCollapsed = !!(ProApp.state.collapsedSections && ProApp.state.collapsedSections['sec-goals']);

        if (secEl) { secEl.classList.toggle('p-3.5', isEmpty); secEl.classList.toggle('p-5', !isEmpty); }
        if (hdrEl) { hdrEl.classList.toggle('mb-0', isEmpty || isCollapsed); hdrEl.classList.toggle('mb-4', !isEmpty && !isCollapsed); }
        if (emptyHint) {
            emptyHint.textContent = allGoals.length > 0 ? `• បានលាក់ទាំងអស់ (${allGoals.length})` : '• មិនទាន់មានគោលដៅ';
            emptyHint.classList.toggle('hidden', !isEmpty);
        }

        if (isEmpty) {
            container.innerHTML = '';
            return;
        }
        container.innerHTML = visibleGoals.map(g => {
            const gCur = g.cur || 'USD';
            let currentVal = g.current || 0, isLinked = false;
            if (g.linkedAcc && g.linkedAcc !== 'NONE' && accBalances[g.linkedAcc]) {
                isLinked = true;
                const bObj = accBalances[g.linkedAcc];
                const targetRate = ProApp.getRateToUSD(gCur);
                if (targetRate > 0) {
                    let totalUSD = 0;
                    Object.keys(bObj).forEach(c => { totalUSD += ProApp.toUSD(bObj[c], c); });
                    currentVal = Math.max(0, Math.round(totalUSD * targetRate * 100) / 100);
                } else {
                    currentVal = Math.max(0, Number(bObj[gCur]) || 0);
                }
            }
            const pct = g.target > 0 ? Math.min(Math.round((currentVal / g.target) * 100), 100) : 0;
            const cardClick = isLinked ? `onclick="ProApp.vibrate(); ProApp.filterByAccountFromCard('${ProApp.escapeJsStr(g.linkedAcc)}')"` : `onclick="ProApp.vibrate(); ProApp.openGoalModal('${g.id}')"`;
            return `
                <div ${cardClick} class="glass-input p-3.5 rounded-2xl cursor-pointer hover:border-emerald-400 dark:hover:border-emerald-500/60 transition group">
                    <div class="flex justify-between items-center mb-1.5 text-xs font-bold gap-2">
                        <span class="flex items-center gap-1.5 min-w-0">
                            <span class="truncate">${ProApp.escapeHtml(g.name)} ${pct >= 100 ? '🏆' : ''}</span>
                            ${isLinked ? `<span class="text-[9px] bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 px-1.5 py-0.5 rounded shrink-0">🔗 ${ProApp.escapeHtml(g.linkedAcc)}</span>` : ''}
                        </span>
                        <span class="flex items-center gap-1.5 shrink-0">
                            <span class="text-emerald-600 dark:text-emerald-400 font-mono">${ProApp.formatMoney(currentVal, gCur)} / ${ProApp.formatMoney(g.target, gCur)} (${pct}%)</span>
                            <button type="button" onclick="event.stopPropagation(); ProApp.vibrate(); ProApp.openGoalModal('${g.id}')" class="w-6 h-6 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-500 hover:text-blue-600 flex items-center justify-center cursor-pointer" title="កែប្រែគោលដៅ"><i class="fa-solid fa-pen text-[10px]"></i></button>
                        </span>
                    </div>
                    <div class="w-full bg-gray-200 dark:bg-zinc-700 rounded-full h-2.5 overflow-hidden">
                        <div class="bg-emerald-500 h-2.5 rounded-full transition-all duration-300" style="width: ${pct}%"></div>
                    </div>
                </div>`;
        }).join('');
    },
    openGoalModal: function(editId = null) {
        const modalEl = document.getElementById('goalModal'); if (!modalEl) return;
        const sel = document.getElementById('glLinkedAcc'), curSel = document.getElementById('glCur'), saveBtn = document.getElementById('glSaveBtn');
        const glName = document.getElementById('glName'), glTarget = document.getElementById('glTarget'), glCurrent = document.getElementById('glCurrent');
        if (sel) sel.innerHTML = `<option value="NONE">គ្មាន (កំណត់ចំនួនដោយដៃ)</option>` + ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">🔗 ភ្ជាប់កុង ${ProApp.escapeHtml(a)}</option>`).join('');
        if (curSel) curSel.innerHTML = ProApp.state.currencies.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        if (editId) {
            const goal = ProApp.state.goals.find(g => g.id === editId);
            if (goal) {
                if (glName) glName.value = goal.name; if (sel) sel.value = goal.linkedAcc || 'NONE';
                if (curSel && ProApp.state.currencies.includes(goal.cur || 'USD')) curSel.value = goal.cur || 'USD';
                if (glTarget) glTarget.value = goal.target; if (glCurrent) glCurrent.value = goal.current || 0;
                modalEl.setAttribute('data-edit-id', editId);
                if (saveBtn) saveBtn.textContent = '✏️ រក្សាទុកការកែប្រែ';
            }
        } else {
            if (glName) glName.value = ''; if (glTarget) glTarget.value = ''; if (glCurrent) glCurrent.value = '';
            if (sel) sel.value = 'NONE';
            if (curSel && ProApp.state.currencies.length) curSel.value = ProApp.state.currencies[0];
            modalEl.removeAttribute('data-edit-id');
            if (saveBtn) saveBtn.textContent = 'រក្សាទុក';
        }
        ProApp.toggleGoalCurrentInput(); ProApp.renderGoalList(); modalEl.classList.remove('hidden');
    },
    toggleGoalCurrentInput: function() {
        const linkedVal = document.getElementById('glLinkedAcc')?.value;
        document.getElementById('glCurrentWrapper')?.classList.toggle('hidden', linkedVal && linkedVal !== 'NONE');
    },
    closeGoalModal: function() {
        const m = document.getElementById('goalModal');
        m?.classList.add('hidden');
        m?.removeAttribute('data-edit-id');
    },
    toggleGoalVisibility: function(id) {
        const g = (ProApp.state.goals || []).find(x => x.id === id); if (!g) return;
        g.hidden = !g.hidden;
        ProApp.saveGoalsToCloud(); ProApp.renderGoalList();
        ProApp.showToast(g.hidden ? `🙈 បានលាក់ «${g.name}» ពី Dashboard` : `👁️ បានបង្ហាញ «${g.name}» វិញ`, g.hidden ? 'info' : 'success');
    },
    showAllGoals: function() {
        (ProApp.state.goals || []).forEach(g => { g.hidden = false; });
        ProApp.saveGoalsToCloud(); ProApp.renderGoalList();
        ProApp.showToast('👁️ បានបង្ហាញគោលដៅទាំងអស់វិញ', 'success');
    },
    saveSavingsGoal: function() {
        const name = document.getElementById('glName').value.trim();
        const linkedAcc = document.getElementById('glLinkedAcc').value;
        const parsedTarget = ProApp.parseSmartAmount(document.getElementById('glTarget').value);
        const target = parsedTarget.amount;
        const current = ProApp.parseSmartAmount(document.getElementById('glCurrent').value).amount;
        let cur = document.getElementById('glCur')?.value || 'USD';
        if (parsedTarget.hasCurrencyStr) {
            const det = parsedTarget.isUSD ? 'USD' : 'KHR';
            if (ProApp.state.currencies.includes(det)) cur = det;
        }
        const editId = document.getElementById('goalModal').getAttribute('data-edit-id');
        if (!name || target <= 0) { ProApp.showToast('សូមបញ្ចូលឈ្មោះ និងចំនួនដៅសរុប!', 'error'); return; }
        if (current >= target) ProApp.fireConfetti();
        if (editId) {
            const goal = ProApp.state.goals.find(g => g.id === editId);
            if (goal) { goal.name = name; goal.linkedAcc = linkedAcc; goal.cur = cur; goal.target = target; goal.current = current; }
            ProApp.showToast('បានកែប្រែគោលដៅសន្សំប្រាក់', 'success');
        } else {
            ProApp.state.goals.push({ id: ProApp.generateId(), name, linkedAcc, cur, target, current });
            ProApp.showToast('បានបន្ថែមគោលដៅសន្សំប្រាក់ថ្មី', 'success');
        }
        ProApp.saveGoalsToCloud(); ProApp.renderGoalList();
        document.getElementById('goalModal').removeAttribute('data-edit-id');
        if (document.getElementById('glSaveBtn')) document.getElementById('glSaveBtn').textContent = 'រក្សាទុក';
        document.getElementById('glName').value = ''; document.getElementById('glTarget').value = ''; document.getElementById('glCurrent').value = '';
    },
    deleteGoal: function(id) {
        const idx = (ProApp.state.goals || []).findIndex(g => g.id === id);
        if (idx < 0) return;
        const removed = ProApp.state.goals[idx];
        ProApp.state.goals.splice(idx, 1);
        const modalEl = document.getElementById('goalModal');
        if (modalEl && modalEl.getAttribute('data-edit-id') === id) {
            modalEl.removeAttribute('data-edit-id');
            const sb = document.getElementById('glSaveBtn'); if (sb) sb.textContent = 'រក្សាទុក';
            document.getElementById('glName').value = ''; document.getElementById('glTarget').value = ''; document.getElementById('glCurrent').value = '';
        }
        ProApp.saveGoalsToCloud(); ProApp.renderGoalList();
        ProApp.showToast(`🗑️ បានលុប «${removed.name}»`, 'info', '↩️ ត្រឡប់វិញ', () => {
            ProApp.state.goals.splice(Math.min(idx, ProApp.state.goals.length), 0, removed);
            ProApp.saveGoalsToCloud(); ProApp.renderGoalList();
        }, 5000);
    },
    saveGoalsToCloud: function() {
        ProApp.updateDashboard();
        ProApp.writeCloudNode('goals', ProApp.state.goals);
    },
    moveGoal: function(idx, dir) {
        const n = idx + dir;
        if (n < 0 || n >= ProApp.state.goals.length) return;
        [ProApp.state.goals[idx], ProApp.state.goals[n]] = [ProApp.state.goals[n], ProApp.state.goals[idx]];
        ProApp.saveGoalsToCloud();
        ProApp.renderGoalList();
    },
    renderGoalList: function() {
        const container = document.getElementById('goalListContainer'); if (!container) return;
        if (!ProApp.state.goals || ProApp.state.goals.length === 0) {
            container.innerHTML = `<div class="text-center py-6 text-xs text-slate-400">មិនទាន់មានគោលដៅសន្សំទេ</div>`;
            return;
        }
        container.innerHTML = ProApp.state.goals.map((g, idx) => {
            const isHidden = !!g.hidden;
            const linkLabel = (g.linkedAcc && g.linkedAcc !== 'NONE') ? ` 🔗 (${ProApp.escapeHtml(g.linkedAcc)})` : '';
            const hiddenBadge = isHidden ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-zinc-700 text-slate-500 dark:text-slate-300 font-bold ml-1">បានលាក់</span>` : '';
            return `
                <div class="flex items-center justify-between p-2.5 mb-2 glass-input rounded-xl text-xs gap-2 ${isHidden ? 'opacity-60' : ''}">
                    <div class="flex items-center gap-2 min-w-0">
                        <div class="flex flex-col gap-0.5 shrink-0">
                            <button type="button" onclick="ProApp.vibrate(); ProApp.moveGoal(${idx}, -1)" ${idx === 0 ? 'disabled class="opacity-25 text-slate-400 px-1 py-0.5 leading-none"' : 'class="text-emerald-600 dark:text-amber-400 hover:bg-emerald-50 dark:hover:bg-white/10 rounded px-1 py-0.5 leading-none cursor-pointer"'} title="រំកិលឡើងលើ"><i class="fa-solid fa-chevron-up text-[9px]"></i></button>
                            <button type="button" onclick="ProApp.vibrate(); ProApp.moveGoal(${idx}, 1)" ${idx === ProApp.state.goals.length - 1 ? 'disabled class="opacity-25 text-slate-400 px-1 py-0.5 leading-none"' : 'class="text-emerald-600 dark:text-amber-400 hover:bg-emerald-50 dark:hover:bg-white/10 rounded px-1 py-0.5 leading-none cursor-pointer"'} title="រំកិលចុះក្រោម"><i class="fa-solid fa-chevron-down text-[9px]"></i></button>
                        </div>
                        <button type="button" onclick="ProApp.vibrate(); ProApp.toggleGoalVisibility('${g.id}')" class="w-8 h-8 shrink-0 rounded-lg transition flex items-center justify-center border cursor-pointer ${isHidden ? 'bg-slate-100 text-slate-400 border-slate-200 dark:bg-slate-800 dark:border-slate-700' : 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-900/30 dark:border-emerald-800'}" title="${isHidden ? 'បង្ហាញលើ Dashboard' : 'លាក់ពី Dashboard'}">
                            <i class="fa-solid ${isHidden ? 'fa-eye-slash' : 'fa-eye'} text-xs"></i>
                        </button>
                        <div class="min-w-0">
                            <div class="font-bold truncate">${ProApp.escapeHtml(g.name)}${linkLabel}</div>
                            <div class="text-[11px] font-mono font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center flex-wrap gap-1 mt-0.5">${ProApp.formatMoney(g.target, g.cur || 'USD')}${hiddenBadge}</div>
                        </div>
                    </div>
                    <div class="flex gap-1.5 shrink-0">
                        <button type="button" onclick="ProApp.openGoalModal('${g.id}')" class="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 font-bold cursor-pointer hover:bg-blue-100">កែ</button>
                        <button type="button" onclick="ProApp.deleteGoal('${g.id}')" class="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300 font-bold cursor-pointer hover:bg-rose-100">លុប</button>
                    </div>
                </div>`;
        }).join('');
    },

    // 🎯 BUDGETS (V15.6 Smart Period + Frequency Daily/Per-Time Quota + Net Refunds + Auto-Rate)
    parseLocalYMD: function(ymdStr) {
        const m = String(ymdStr || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
        if (!m) return null;
        return new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10));
    },
    diffLocalDays: function(startYmd, endYmd) {
        const a = ProApp.parseLocalYMD(startYmd);
        const b = ProApp.parseLocalYMD(endYmd);
        if (!a || !b) return 0;
        return Math.round((b.getTime() - a.getTime()) / 86400000);
    },
    getBudgetScheduleInfo: function(b) {
        const now = new Date();
        const todayStr = ProApp.getLocalDateStr(now);
        const periodMode = b.periodMode || 'monthly';
        let startStr, endStr, periodBadgeKm, periodBadgeEn;

        if (periodMode === 'weekly') {
            const dow = now.getDay();
            const diffToMon = dow === 0 ? -6 : (1 - dow);
            const mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMon);
            const sun = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + 6);
            startStr = ProApp.getLocalDateStr(mon);
            endStr = ProApp.getLocalDateStr(sun);
            periodBadgeKm = '១ អាទិត្យ';
            periodBadgeEn = 'Weekly';
        } else if (periodMode === 'custom' && b.startDate && b.endDate) {
            startStr = b.startDate <= b.endDate ? b.startDate : b.endDate;
            endStr = b.startDate <= b.endDate ? b.endDate : b.startDate;
            const fmtShort = s => `${s.slice(8, 10)}/${s.slice(5, 7)}`;
            periodBadgeKm = `${fmtShort(startStr)}–${fmtShort(endStr)}`;
            periodBadgeEn = periodBadgeKm;
        } else {
            const y = now.getFullYear(), m = now.getMonth();
            const lastDay = new Date(y, m + 1, 0).getDate();
            startStr = `${y}-${String(m + 1).padStart(2, '0')}-01`;
            endStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
            periodBadgeKm = 'ប្រចាំខែ';
            periodBadgeEn = 'Monthly';
        }

        const totalDays = Math.max(1, ProApp.diffLocalDays(startStr, endStr) + 1);
        let status = 'active';
        let daysLeft = 0;
        if (todayStr > endStr) {
            status = 'expired';
            daysLeft = 0;
        } else if (todayStr < startStr) {
            status = 'upcoming';
            daysLeft = totalDays;
        } else {
            daysLeft = Math.max(1, ProApp.diffLocalDays(todayStr, endStr) + 1);
        }

        const freqTimes = Math.max(1, Number(b.freqTimes) || 1);
        const freqDays = Math.max(1, Number(b.freqDays) || 1);
        const isDaily = (freqTimes === 1 && freqDays === 1);

        let freqLabelKm = 'រាល់ថ្ងៃ', freqLabelEn = 'Daily';
        if (!isDaily) {
            if (freqTimes === 1 && freqDays === 7) { freqLabelKm = '១ អាទិត្យម្តង'; freqLabelEn = '1×/wk'; }
            else if (freqTimes === 1) { freqLabelKm = `${freqDays} ថ្ងៃម្តង`; freqLabelEn = `Every ${freqDays}d`; }
            else if (freqDays % 7 === 0) {
                const wks = freqDays / 7;
                freqLabelKm = wks === 1 ? `${freqTimes} ដង/អាទិត្យ` : `${freqTimes} ដង/${wks} អាទិត្យ`;
                freqLabelEn = wks === 1 ? `${freqTimes}×/wk` : `${freqTimes}×/${wks}wk`;
            } else {
                freqLabelKm = `${freqTimes} ដង/${freqDays} ថ្ងៃ`;
                freqLabelEn = `${freqTimes}×/${freqDays}d`;
            }
        }

        const totalTimes = Math.max(1, Math.ceil((totalDays * freqTimes / freqDays) - 1e-6));
        const remTimesByTime = status === 'expired' ? 0 : Math.max(1, Math.ceil((daysLeft * freqTimes / freqDays) - 1e-6));

        return {
            periodMode, startStr, endStr, todayStr,
            totalDays, daysLeft, status,
            freqTimes, freqDays, isDaily,
            totalTimes, remTimesByTime,
            periodBadgeKm, periodBadgeEn,
            freqLabelKm, freqLabelEn
        };
    },
    readBudgetFormSchedule: function() {
        const periodMode = document.getElementById('bgPeriodMode')?.value || 'monthly';
        const startDate = document.getElementById('bgStartDate')?.value || ProApp.getLocalDateStr();
        const endDate = document.getElementById('bgEndDate')?.value || startDate;
        const freqPreset = document.getElementById('bgFreqPreset')?.value || '1/1';
        let freqTimes = 1, freqDays = 1;
        if (freqPreset === 'custom') {
            freqTimes = Math.max(1, parseInt(document.getElementById('bgFreqTimes')?.value, 10) || 1);
            const span = Math.max(1, parseInt(document.getElementById('bgFreqSpan')?.value, 10) || 1);
            const unit = document.getElementById('bgFreqUnit')?.value || 'days';
            freqDays = unit === 'weeks' ? (span * 7) : span;
        } else {
            const parts = freqPreset.split('/');
            freqTimes = Math.max(1, parseInt(parts[0], 10) || 1);
            freqDays = Math.max(1, parseInt(parts[1], 10) || 1);
        }
        return { periodMode, startDate: periodMode === 'custom' ? startDate : '', endDate: periodMode === 'custom' ? endDate : '', freqTimes, freqDays };
    },
    onBudgetPeriodModeChange: function() {
        const mode = document.getElementById('bgPeriodMode')?.value || 'monthly';
        const wrap = document.getElementById('bgCustomDateWrap');
        if (wrap) wrap.classList.toggle('hidden', mode !== 'custom');
        if (mode === 'custom') {
            const sEl = document.getElementById('bgStartDate');
            const eEl = document.getElementById('bgEndDate');
            if (sEl && !sEl.value) sEl.value = ProApp.getLocalDateStr();
            if (eEl && !eEl.value) {
                const base = ProApp.parseLocalYMD(sEl?.value) || new Date();
                const end = new Date(base.getFullYear(), base.getMonth(), base.getDate() + 6);
                eEl.value = ProApp.getLocalDateStr(end);
            }
        }
        ProApp.updateBudgetPlanPreview();
    },
    applyBudgetQuickSpan: function(span) {
        const sEl = document.getElementById('bgStartDate');
        const eEl = document.getElementById('bgEndDate');
        if (!sEl || !eEl) return;
        const base = ProApp.parseLocalYMD(sEl.value) || new Date();
        if (!sEl.value) sEl.value = ProApp.getLocalDateStr(base);
        if (span === 'EOM') {
            const eom = new Date(base.getFullYear(), base.getMonth() + 1, 0);
            eEl.value = ProApp.getLocalDateStr(eom);
        } else {
            const days = Math.max(1, parseInt(span, 10) || 7);
            const end = new Date(base.getFullYear(), base.getMonth(), base.getDate() + days - 1);
            eEl.value = ProApp.getLocalDateStr(end);
        }
        ProApp.updateBudgetPlanPreview();
    },
    onBudgetFreqPresetChange: function() {
        const preset = document.getElementById('bgFreqPreset')?.value || '1/1';
        const wrap = document.getElementById('bgCustomFreqWrap');
        if (wrap) wrap.classList.toggle('hidden', preset !== 'custom');
        ProApp.updateBudgetPlanPreview();
    },
    updateBudgetPlanPreview: function() {
        const el = document.getElementById('bgPlanPreview'); if (!el) return;
        const isEn = ProApp.state.language === 'en';
        const parsedLimit = ProApp.parseSmartAmount(document.getElementById('bgLimit')?.value || '');
        const limit = parsedLimit.amount;
        let cur = document.getElementById('bgCurrency')?.value || 'USD';
        if (parsedLimit.hasCurrencyStr) {
            const det = parsedLimit.isUSD ? 'USD' : 'KHR';
            if (ProApp.state.currencies.includes(det)) cur = det;
        }
        const schedCfg = ProApp.readBudgetFormSchedule();
        const info = ProApp.getBudgetScheduleInfo(schedCfg);
        if (!(limit > 0)) {
            el.textContent = isEn
                ? `💡 Period: ${info.totalDays} days (${info.freqLabelEn}) — enter budget to preview allowance`
                : `💡 រយៈពេល ${info.totalDays} ថ្ងៃ (${info.freqLabelKm}) — បញ្ចូលថវិកាដើម្បីមើលកូតាចាយ`;
            return;
        }
        if (info.isDaily) {
            const perDay = Math.round((limit / info.totalDays) * 100) / 100;
            el.textContent = isEn
                ? `💡 Plan: ${ProApp.formatMoney(perDay, cur)} / day (${info.totalDays} days)`
                : `💡 គម្រោងចាយ៖ ${ProApp.formatMoney(perDay, cur)} / ថ្ងៃ (សរុប ${info.totalDays} ថ្ងៃ)`;
        } else {
            const perTime = Math.round((limit / info.totalTimes) * 100) / 100;
            el.textContent = isEn
                ? `💡 Plan: ${ProApp.formatMoney(perTime, cur)} / time (~${info.totalTimes} times in ${info.totalDays}d • ${info.freqLabelEn})`
                : `💡 គម្រោងចាយ៖ ${ProApp.formatMoney(perTime, cur)} / ដង (ប្រហែល ${info.totalTimes} ដង ក្នុង ${info.totalDays} ថ្ងៃ • ${info.freqLabelKm})`;
        }
    },
    openBudgetTransactions: function(budgetId) {
        const b = ProApp.state.budgets.find(x => x.id === budgetId); if (!b) return;
        const info = ProApp.getBudgetScheduleInfo(b);
        ProApp.switchTab('entry');
        const periodSel = document.getElementById('filterDatePeriod');
        const dtWrap = document.getElementById('filterDateTimeContainer');
        const startEl = document.getElementById('filterStartDateTime');
        const endEl = document.getElementById('filterEndDateTime');
        const accSel = document.getElementById('filterAccount');
        const typeSel = document.getElementById('filterTxType');
        const searchEl = document.getElementById('searchInput');
        if (info.periodMode === 'monthly') {
            if (periodSel) periodSel.value = 'THIS_MONTH';
            dtWrap?.classList.add('hidden');
        } else {
            if (periodSel) periodSel.value = 'CUSTOM_DATETIME';
            dtWrap?.classList.remove('hidden');
            if (startEl) startEl.value = `${info.startStr}T00:00:00`;
            if (endEl) endEl.value = `${info.endStr}T23:59:59`;
        }
        if (accSel) accSel.value = (b.linkedAcc && b.linkedAcc !== 'ALL' && ProApp.state.accounts.includes(b.linkedAcc)) ? b.linkedAcc : 'ALL';
        if (typeSel) typeSel.value = 'ALL';
        if (searchEl) searchEl.value = '';
        const targetNorm = ProApp.normalizeCatName(b.cat);
        const matchedCats = new Set([b.cat]);
        (ProApp.state.transactions || []).forEach(tx => {
            if (tx && tx.cat && ProApp.normalizeCatName(tx.cat) === targetNorm) matchedCats.add(tx.cat);
        });
        ProApp.excelColumnFilters = {
            cat: { values: matchedCats, min: null, max: null }
        };
        ProApp.renderTable();
        const rangeLbl = info.periodMode === 'monthly' ? 'ក្នុងខែនេះ' : (info.periodMode === 'weekly' ? 'ក្នុងអាទិត្យនេះ' : `(${info.periodBadgeKm})`);
        ProApp.showToast(`🔍 បង្ហាញប្រតិបត្តិការ «${b.cat}» ${rangeLbl}`, 'info');
    },
    openQuickBudgetExpModal: function(budgetId) {
        const b = ProApp.state.budgets.find(x => x.id === budgetId); if (!b) return;
        ProApp.quickBudgetTargetId = budgetId;
        document.getElementById('qbeTitle').textContent = `កត់ចំណាយ៖ ${b.cat}`;
        document.getElementById('qbeSubtitle').textContent = (b.linkedAcc && b.linkedAcc !== 'ALL') ? `🔗 ${b.linkedAcc} • ថវិកា ${ProApp.formatMoney(b.limit, b.cur)}` : `ថវិកា ${ProApp.formatMoney(b.limit, b.cur)}`;
        const curSel = document.getElementById('qbeCur');
        const accSel = document.getElementById('qbeAcc');
        if (curSel) {
            curSel.innerHTML = ProApp.state.currencies.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
            if (ProApp.state.currencies.includes(b.cur)) curSel.value = b.cur;
        }
        if (accSel) {
            accSel.innerHTML = ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}</option>`).join('');
            if (b.linkedAcc && b.linkedAcc !== 'ALL' && ProApp.state.accounts.includes(b.linkedAcc)) accSel.value = b.linkedAcc;
        }
        document.getElementById('qbeAmount').value = '';
        document.getElementById('qbeDesc').value = '';
        document.getElementById('quickBudgetExpModal')?.classList.remove('hidden');
        setTimeout(() => document.getElementById('qbeAmount')?.focus(), 180);
    },
    closeQuickBudgetExpModal: function() {
        document.getElementById('quickBudgetExpModal')?.classList.add('hidden');
        ProApp.quickBudgetTargetId = null;
    },
    submitQuickBudgetExpense: function() {
        const b = ProApp.state.budgets.find(x => x.id === ProApp.quickBudgetTargetId); if (!b) return;
        const rawAmt = document.getElementById('qbeAmount')?.value;
        const parsed = ProApp.parseSmartAmount(rawAmt);
        if (parsed.amount <= 0) { ProApp.showToast('សូមបញ្ចូលចំនួនចំណាយ!', 'error'); return; }
        let cur = document.getElementById('qbeCur')?.value || b.cur || 'USD';
        if (parsed.hasCurrencyStr) cur = parsed.isUSD ? 'USD' : 'KHR';
        const acc = document.getElementById('qbeAcc')?.value || ProApp.state.accounts[0] || '🏦 ABA';
        const desc = (document.getElementById('qbeDesc')?.value || '').trim() || b.cat;
        const newTx = {
            id: ProApp.generateId(),
            date: ProApp.getLocalDateTimeISO(),
            cat: b.cat,
            desc: desc,
            acc: acc,
            cur: cur,
            inc: 0,
            exp: parsed.amount
        };
        if (ProApp.shouldBlockDuplicateTx(newTx)) return;
        ProApp.playChimeSound();
        ProApp.syncTxWrite(newTx, true).then(() => {
            ProApp.showToast(`✅ បានកត់ចំណាយ ${ProApp.formatMoney(parsed.amount, cur)} ក្នុង «${b.cat}»!`, 'success');
        });
        ProApp.closeQuickBudgetExpModal();
    },
    renderBudgetWidget: function() {
        const container = document.getElementById('budgetProgressContainer'); if (!container) return;
        const secEl = document.getElementById('sec-budgets');
        const hdrEl = document.getElementById('budgetsHeaderRow');
        const emptyHint = document.getElementById('budgetsEmptyInlineHint');
        const pillEl = document.getElementById('budgetSummaryPill');
        const allBudgets = ProApp.state.budgets || [];
        const visibleBudgets = allBudgets.filter(b => !b.hidden);
        const isEmpty = visibleBudgets.length === 0;
        const isCollapsed = !!(ProApp.state.collapsedSections && ProApp.state.collapsedSections['sec-budgets']);

        if (secEl) { secEl.classList.toggle('p-3.5', isEmpty); secEl.classList.toggle('p-5', !isEmpty); }
        if (hdrEl) { hdrEl.classList.toggle('mb-0', isEmpty || isCollapsed); hdrEl.classList.toggle('mb-4', !isEmpty && !isCollapsed); }
        if (emptyHint) {
            emptyHint.textContent = allBudgets.length > 0 ? `• បានលាក់ទាំងអស់ (${allBudgets.length})` : '• មិនទាន់បានកំណត់';
            emptyHint.classList.toggle('hidden', !isEmpty);
        }

        if (isEmpty) {
            if (pillEl) pillEl.classList.add('hidden');
            container.innerHTML = '';
            return;
        }
        const isEn = ProApp.state.language === 'en';
        let totalSpentUSD = 0, totalLimitUSD = 0;

        container.innerHTML = visibleBudgets.map(b => {
            const autoConvert = b.autoConvert !== false;
            const targetCatNorm = ProApp.normalizeCatName(b.cat);
            const info = ProApp.getBudgetScheduleInfo(b);
            const bCur = b.cur || 'USD';
            let grossExp = 0;
            let refundedInc = 0;
            let todayExpNet = 0;
            const spentDaysSet = new Set();

            ProApp.state.transactions.forEach(tx => {
                const matchAcc = (!b.linkedAcc || b.linkedAcc === 'ALL' || tx.acc === b.linkedAcc);
                if (!tx.date || !matchAcc || ProApp.isInternalMovement(tx)) return;
                const txDay = tx.date.substring(0, 10);
                if (txDay < info.startStr || txDay > info.endStr) return;
                if (ProApp.normalizeCatName(tx.cat) !== targetCatNorm) return;
                const txExp = Number(tx.exp) || 0;
                const txInc = Number(tx.inc) || 0;
                if (txExp <= 0 && txInc <= 0) return;
                let factor = 0;
                if (tx.cur === bCur) {
                    factor = 1;
                } else if (autoConvert) {
                    const txRate = ProApp.getRateToUSD(tx.cur);
                    const targetRate = ProApp.getRateToUSD(bCur);
                    if (txRate > 0 && targetRate > 0) factor = targetRate / txRate;
                }
                if (factor > 0) {
                    if (txExp > 0) {
                        grossExp += txExp * factor;
                        spentDaysSet.add(txDay);
                        if (txDay === info.todayStr) todayExpNet += txExp * factor;
                    }
                    if (txInc > 0) {
                        refundedInc += txInc * factor;
                        if (txDay === info.todayStr) todayExpNet -= txInc * factor;
                    }
                }
            });
            const refundedRounded = Math.round(refundedInc * 100) / 100;
            const spent = Math.max(0, Math.round((grossExp - refundedInc) * 100) / 100);
            const spentToday = Math.max(0, Math.round(todayExpNet * 100) / 100);
            totalSpentUSD += ProApp.toUSD(spent, bCur);
            totalLimitUSD += ProApp.toUSD(b.limit, bCur);

            const rawPct = b.limit > 0 ? Math.round((spent / b.limit) * 100) : 0;
            const pct = Math.min(rawPct, 100);
            const remaining = Math.round(((b.limit || 0) - spent) * 100) / 100;
            const isOver = remaining < 0;
            const remainPct = Math.max(0, 100 - rawPct);

            let colorClass = "bg-emerald-500", textClass = "text-emerald-600 dark:text-emerald-400";
            if (pct >= 80 && pct < 100) { colorClass = "bg-amber-500"; textClass = "text-amber-600 dark:text-amber-400"; }
            if (pct >= 100) { colorClass = "bg-red-500"; textClass = "text-red-600 dark:text-rose-400"; }

            const remainLabel = isOver
                ? (isEn ? `⚠️ Over budget:` : `⚠️ លើសថវិកា៖`)
                : (isEn ? `Remaining:` : `នៅសល់៖`);
            const remainAmtStr = ProApp.formatMoney(Math.abs(remaining), bCur);
            const remainRightStr = isOver
                ? (isEn ? `+${Math.max(1, rawPct - 100)}% over` : `លើស ${Math.max(1, rawPct - 100)}%`)
                : (isEn ? `${remainPct}% left` : `នៅសល់ ${remainPct}%`);
            const remainColorClass = isOver
                ? 'text-rose-600 dark:text-rose-400'
                : (pct >= 80 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400');

            // 📅 Smart Pacing & Daily / Per-Time Allowance Calculation
            const remTimesByQuota = Math.max(1, info.totalTimes - spentDaysSet.size);
            const remTimes = info.status === 'expired'
                ? 0
                : (info.isDaily ? info.daysLeft : Math.max(1, Math.min(info.remTimesByTime, remTimesByQuota)));

            let pacingLeftHtml = '', pacingRightHtml = '', pacingTone = 'text-sky-600 dark:text-sky-300';
            if (info.status === 'expired') {
                pacingTone = 'text-amber-600 dark:text-amber-300';
                pacingLeftHtml = isEn ? `⏰ Ended ${info.endStr}` : `⏰ ផុតកំណត់ ${info.endStr}`;
                pacingRightHtml = isEn ? 'Tap ✏️ to renew' : 'ចុច ✏️ ប្តូរថ្ងៃ';
            } else if (remaining <= 0) {
                pacingTone = 'text-rose-600 dark:text-rose-400';
                pacingLeftHtml = isEn ? `📅 ${info.daysLeft}d left` : `📅 សល់ ${info.daysLeft} ថ្ងៃ`;
                pacingRightHtml = isEn ? '🚫 Budget reached' : '🚫 អស់កូតាហើយ';
            } else if (info.isDaily) {
                const perDay = Math.round((remaining / Math.max(1, info.daysLeft)) * 100) / 100;
                pacingLeftHtml = info.status === 'upcoming'
                    ? (isEn ? `⏳ Starts ${info.startStr} (${info.totalDays}d)` : `⏳ ចាប់ផ្តើម ${info.startStr} (${info.totalDays} ថ្ងៃ)`)
                    : (isEn ? `📅 ${info.daysLeft}d left` : `📅 សល់ ${info.daysLeft} ថ្ងៃ`);
                const todayBadge = spentToday > 0
                    ? ` <span class="text-[9.5px] opacity-80">(${isEn ? 'Today' : 'ថ្ងៃនេះ'} -${ProApp.formatMoney(spentToday, bCur)})</span>`
                    : '';
                pacingRightHtml = (isEn ? `💡 <span class="font-mono font-black">${ProApp.formatMoney(perDay, bCur)}</span>/day` : `💡 ១ ថ្ងៃចាយបាន <span class="font-mono font-black">${ProApp.formatMoney(perDay, bCur)}</span>`) + todayBadge;
            } else {
                const perTime = Math.round((remaining / Math.max(1, remTimes)) * 100) / 100;
                pacingLeftHtml = info.status === 'upcoming'
                    ? (isEn ? `⏳ ${info.totalDays}d • ~${info.totalTimes}×` : `⏳ ${info.totalDays} ថ្ងៃ • ~${info.totalTimes} ដង`)
                    : (isEn ? `📅 ${info.daysLeft}d • ~${remTimes}× left` : `📅 សល់ ${info.daysLeft} ថ្ងៃ • ~${remTimes} ដង`);
                pacingRightHtml = isEn
                    ? `💡 <span class="font-mono font-black">${ProApp.formatMoney(perTime, bCur)}</span>/time`
                    : `💡 ១ ដងចាយបាន <span class="font-mono font-black">${ProApp.formatMoney(perTime, bCur)}</span>`;
            }

            const isLinked = b.linkedAcc && b.linkedAcc !== 'ALL';
            const showPeriodPill = info.periodMode !== 'monthly';
            const showFreqPill = !info.isDaily;
            const periodPillText = isEn ? info.periodBadgeEn : info.periodBadgeKm;
            const freqPillText = isEn ? info.freqLabelEn : info.freqLabelKm;

            return `
                <div onclick="ProApp.vibrate(); ProApp.openBudgetTransactions('${b.id}')" class="glass-input p-3.5 rounded-2xl cursor-pointer hover:border-indigo-400 dark:hover:border-amber-400/60 transition group" title="ចុចដើម្បីមើលបញ្ជីប្រតិបត្តិការប្រភេទនេះ">
                    <div class="flex justify-between items-center mb-1.5 text-xs font-bold gap-2">
                        <span class="flex items-center flex-wrap gap-1 min-w-0">
                            <span class="truncate">${ProApp.escapeHtml(b.cat)} (${ProApp.escapeHtml(bCur)})</span>
                            ${isLinked ? `<span class="text-[9px] bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 px-1.5 py-0.5 rounded shrink-0">🔗 ${ProApp.escapeHtml(b.linkedAcc)}</span>` : ''}
                            ${showPeriodPill ? `<span class="text-[9px] bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 px-1.5 py-0.5 rounded shrink-0">📅 ${ProApp.escapeHtml(periodPillText)}</span>` : ''}
                            ${showFreqPill ? `<span class="text-[9px] bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 px-1.5 py-0.5 rounded shrink-0">🔄 ${ProApp.escapeHtml(freqPillText)}</span>` : ''}
                        </span>
                        <span class="flex items-center gap-1 shrink-0">
                            ${(remaining > 0 && ProApp.isFeatureEnabled('budgetRollover')) ? `<button type="button" onclick="event.stopPropagation(); ProApp.vibrate(); ProApp.openBudgetRolloverModal('${b.id}', ${remaining})" class="w-6 h-6 rounded-lg bg-emerald-50 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500 hover:text-white flex items-center justify-center transition cursor-pointer text-[11px]" title="បង្វិលលុយសល់ចូលគោលដៅសន្សំ ឬយោងទៅរយៈពេលថ្មី">🐖</button>` : ''}
                            <button type="button" onclick="event.stopPropagation(); ProApp.vibrate(); ProApp.openQuickBudgetExpModal('${b.id}')" class="w-6 h-6 rounded-lg bg-rose-50 dark:bg-rose-900/40 text-rose-600 dark:text-rose-300 hover:bg-rose-500 hover:text-white flex items-center justify-center transition cursor-pointer" title="កត់ចំណាយរហ័ស"><i class="fa-solid fa-plus text-[10px]"></i></button>
                            <button type="button" onclick="event.stopPropagation(); ProApp.vibrate(); ProApp.openBudgetModal('${b.id}')" class="w-6 h-6 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-500 hover:text-indigo-600 dark:hover:text-amber-400 flex items-center justify-center transition cursor-pointer" title="កែប្រែថវិកា"><i class="fa-solid fa-pen text-[10px]"></i></button>
                        </span>
                    </div>
                    <div class="flex justify-between items-center text-[11px] font-bold mb-1.5 gap-1">
                        <span class="${textClass} font-mono flex items-center flex-wrap gap-1">
                            <span>${ProApp.formatMoney(spent, bCur)} / ${ProApp.formatMoney(b.limit, bCur)}</span>
                            ${refundedRounded > 0 ? `<span class="text-[9.5px] px-1.5 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 font-bold" title="${isEn ? 'Refunds/Income deducted' : 'បានដកចំណូល/លុយសងវិញចេញ'}">↩️ -${ProApp.formatMoney(refundedRounded, bCur)}</span>` : ''}
                        </span>
                        <span class="${textClass} font-mono shrink-0">${rawPct}%</span>
                    </div>
                    <div class="w-full bg-gray-200 dark:bg-zinc-700 rounded-full h-2.5 overflow-hidden">
                        <div class="${colorClass} h-2.5 rounded-full transition-all duration-300" style="width: ${pct}%"></div>
                    </div>
                    <div class="flex justify-between items-center mt-2 text-[11px] font-bold">
                        <span class="${remainColorClass}">${remainLabel} <span class="font-mono">${remainAmtStr}</span></span>
                        <span class="text-[10px] text-slate-400 dark:text-slate-400">${remainRightStr}</span>
                    </div>
                    <div class="flex flex-wrap justify-between items-center gap-1 mt-2 pt-2 border-t border-slate-200/60 dark:border-white/10 text-[10.5px] font-bold">
                        <span class="text-slate-500 dark:text-slate-300">${pacingLeftHtml}</span>
                        <span class="${pacingTone}">${pacingRightHtml}</span>
                    </div>
                </div>`;
        }).join('');

        if (pillEl) {
            if (totalLimitUSD > 0) {
                const overallPct = Math.round((totalSpentUSD / totalLimitUSD) * 100);
                pillEl.classList.remove('hidden');
                pillEl.textContent = `${isEn ? 'Used' : 'ប្រើអស់'} ${ProApp.formatMoney(totalSpentUSD, 'USD')} / ${ProApp.formatMoney(totalLimitUSD, 'USD')} • ${overallPct}%`;
                if (overallPct >= 100) {
                    pillEl.className = 'px-2.5 py-1 rounded-full text-[10px] font-extrabold font-mono bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300 border border-rose-200/70 dark:border-rose-700/40';
                } else if (overallPct >= 80) {
                    pillEl.className = 'px-2.5 py-1 rounded-full text-[10px] font-extrabold font-mono bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200/70 dark:border-amber-700/40';
                } else {
                    pillEl.className = 'px-2.5 py-1 rounded-full text-[10px] font-extrabold font-mono bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-700/40';
                }
            } else {
                pillEl.classList.add('hidden');
            }
        }
    },
    openBudgetModal: function(editId = null) {
        const catSel = document.getElementById('bgCategory'), curSel = document.getElementById('bgCurrency'), accSel = document.getElementById('bgLinkedAcc'), saveBtn = document.getElementById('bgSaveBtn'), autoChk = document.getElementById('bgAutoConvert');
        const pModeEl = document.getElementById('bgPeriodMode'), sDateEl = document.getElementById('bgStartDate'), eDateEl = document.getElementById('bgEndDate');
        const fPreEl = document.getElementById('bgFreqPreset'), fTimesEl = document.getElementById('bgFreqTimes'), fSpanEl = document.getElementById('bgFreqSpan'), fUnitEl = document.getElementById('bgFreqUnit');
        const knownPresets = ['1/1', '1/2', '1/3', '2/7', '3/14', '1/7'];

        if (catSel) catSel.innerHTML = ProApp.state.categories.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        if (curSel) curSel.innerHTML = ProApp.state.currencies.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        if (accSel) accSel.innerHTML = `<option value="ALL">គ្រប់គណនីទាំងអស់ (ALL)</option>` + ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">🔗 ភ្ជាប់កុង ${ProApp.escapeHtml(a)}</option>`).join('');

        if (editId) {
            const budget = ProApp.state.budgets.find(b => b.id === editId);
            if (budget) {
                if (catSel) catSel.value = budget.cat; if (curSel) curSel.value = budget.cur; if (accSel) accSel.value = budget.linkedAcc || 'ALL';
                document.getElementById('bgLimit').value = budget.limit;
                if (autoChk) autoChk.checked = budget.autoConvert !== false;
                if (pModeEl) pModeEl.value = budget.periodMode || 'monthly';
                if (sDateEl) sDateEl.value = budget.startDate || ProApp.getLocalDateStr();
                if (eDateEl) eDateEl.value = budget.endDate || ProApp.getLocalDateStr();
                const fT = Math.max(1, Number(budget.freqTimes) || 1);
                const fD = Math.max(1, Number(budget.freqDays) || 1);
                const fKey = `${fT}/${fD}`;
                if (fPreEl) fPreEl.value = knownPresets.includes(fKey) ? fKey : 'custom';
                if (fTimesEl) fTimesEl.value = fT;
                if (fSpanEl && fUnitEl) {
                    if (fD % 7 === 0 && fD >= 7) { fUnitEl.value = 'weeks'; fSpanEl.value = fD / 7; }
                    else { fUnitEl.value = 'days'; fSpanEl.value = fD; }
                }
                document.getElementById('budgetModal').setAttribute('data-edit-id', editId);
                if (saveBtn) saveBtn.textContent = '✏️ រក្សាទុកការកែប្រែ';
            }
        } else {
            document.getElementById('bgLimit').value = ''; if (accSel) accSel.value = 'ALL';
            if (autoChk) autoChk.checked = true;
            if (pModeEl) pModeEl.value = 'monthly';
            if (sDateEl) sDateEl.value = ProApp.getLocalDateStr();
            if (eDateEl) {
                const dEnd = new Date(); dEnd.setDate(dEnd.getDate() + 6);
                eDateEl.value = ProApp.getLocalDateStr(dEnd);
            }
            if (fPreEl) fPreEl.value = '1/1';
            if (fTimesEl) fTimesEl.value = 2;
            if (fSpanEl) fSpanEl.value = 7;
            if (fUnitEl) fUnitEl.value = 'days';
            document.getElementById('budgetModal').removeAttribute('data-edit-id');
            if (saveBtn) saveBtn.textContent = 'រក្សាទុក';
        }
        ProApp.onBudgetPeriodModeChange();
        ProApp.onBudgetFreqPresetChange();
        ProApp.renderBudgetList();
        document.getElementById('budgetModal').classList.remove('hidden');
    },
    closeBudgetModal: function() {
        const m = document.getElementById('budgetModal');
        m?.classList.add('hidden');
        m?.removeAttribute('data-edit-id');
    },
    toggleBudgetVisibility: function(id) {
        const b = (ProApp.state.budgets || []).find(x => x.id === id); if (!b) return;
        b.hidden = !b.hidden;
        ProApp.saveBudgetsToCloud(); ProApp.renderBudgetList();
        ProApp.showToast(b.hidden ? `🙈 បានលាក់ថវិកា «${b.cat}» ពី Dashboard` : `👁️ បានបង្ហាញថវិកា «${b.cat}» វិញ`, b.hidden ? 'info' : 'success');
    },
    showAllBudgets: function() {
        (ProApp.state.budgets || []).forEach(b => { b.hidden = false; });
        ProApp.saveBudgetsToCloud(); ProApp.renderBudgetList();
        ProApp.showToast('👁️ បានបង្ហាញថវិកាទាំងអស់វិញ', 'success');
    },
    saveBudgetLimit: function() {
        const cat = document.getElementById('bgCategory').value;
        const parsedLimit = ProApp.parseSmartAmount(document.getElementById('bgLimit').value);
        const limit = parsedLimit.amount;
        let cur = document.getElementById('bgCurrency').value;
        if (parsedLimit.hasCurrencyStr) {
            const detectedCur = parsedLimit.isUSD ? 'USD' : 'KHR';
            if (ProApp.state.currencies.includes(detectedCur)) cur = detectedCur;
        }
        const linkedAcc = document.getElementById('bgLinkedAcc')?.value || 'ALL';
        const autoConvert = document.getElementById('bgAutoConvert')?.checked !== false;
        const sched = ProApp.readBudgetFormSchedule();
        if (sched.periodMode === 'custom' && (!sched.startDate || !sched.endDate)) {
            ProApp.showToast('សូមជ្រើសថ្ងៃចាប់ផ្តើម និងថ្ងៃបញ្ចប់!', 'error'); return;
        }
        if (sched.periodMode === 'custom' && sched.endDate < sched.startDate) {
            const tmp = sched.startDate; sched.startDate = sched.endDate; sched.endDate = tmp;
        }
        const editId = document.getElementById('budgetModal').getAttribute('data-edit-id');
        if (limit <= 0) { ProApp.showToast('សូមបញ្ចូលចំនួនថវិកា!', 'error'); return; }
        if (editId) {
            const budget = ProApp.state.budgets.find(b => b.id === editId);
            if (budget) {
                budget.cat = cat; budget.limit = limit; budget.cur = cur; budget.linkedAcc = linkedAcc; budget.autoConvert = autoConvert;
                budget.periodMode = sched.periodMode; budget.startDate = sched.startDate; budget.endDate = sched.endDate;
                budget.freqTimes = sched.freqTimes; budget.freqDays = sched.freqDays;
            }
            ProApp.showToast('បានកែប្រែថវិកា', 'success');
        } else {
            const existing = ProApp.state.budgets.find(b => b.cat === cat && b.cur === cur && (b.linkedAcc || 'ALL') === linkedAcc);
            if (existing) {
                existing.limit = limit; existing.autoConvert = autoConvert;
                existing.periodMode = sched.periodMode; existing.startDate = sched.startDate; existing.endDate = sched.endDate;
                existing.freqTimes = sched.freqTimes; existing.freqDays = sched.freqDays;
            } else {
                ProApp.state.budgets.push({
                    id: ProApp.generateId(), cat, limit, cur, linkedAcc, autoConvert,
                    periodMode: sched.periodMode, startDate: sched.startDate, endDate: sched.endDate,
                    freqTimes: sched.freqTimes, freqDays: sched.freqDays
                });
            }
            ProApp.showToast('បានរក្សាទុកថវិកា', 'success');
        }
        ProApp.saveBudgetsToCloud(); ProApp.renderBudgetList();
        document.getElementById('budgetModal').removeAttribute('data-edit-id');
        if (document.getElementById('bgSaveBtn')) document.getElementById('bgSaveBtn').textContent = 'រក្សាទុក';
        document.getElementById('bgLimit').value = '';
        ProApp.updateBudgetPlanPreview();
    },
    deleteBudget: function(id) {
        const idx = (ProApp.state.budgets || []).findIndex(b => b.id === id);
        if (idx < 0) return;
        const removed = ProApp.state.budgets[idx];
        ProApp.state.budgets.splice(idx, 1);
        const modalEl = document.getElementById('budgetModal');
        if (modalEl && modalEl.getAttribute('data-edit-id') === id) {
            modalEl.removeAttribute('data-edit-id');
            const sb = document.getElementById('bgSaveBtn'); if (sb) sb.textContent = 'រក្សាទុក';
            document.getElementById('bgLimit').value = '';
        }
        ProApp.saveBudgetsToCloud(); ProApp.renderBudgetList();
        ProApp.showToast(`🗑️ បានលុបថវិកា «${removed.cat}»`, 'info', '↩️ ត្រឡប់វិញ', () => {
            ProApp.state.budgets.splice(Math.min(idx, ProApp.state.budgets.length), 0, removed);
            ProApp.saveBudgetsToCloud(); ProApp.renderBudgetList();
        }, 5000);
    },
    saveBudgetsToCloud: function() {
        ProApp.updateDashboard();
        ProApp.writeCloudNode('budgets', ProApp.state.budgets);
    },
    moveBudget: function(idx, dir) {
        const n = idx + dir;
        if (n < 0 || n >= ProApp.state.budgets.length) return;
        [ProApp.state.budgets[idx], ProApp.state.budgets[n]] = [ProApp.state.budgets[n], ProApp.state.budgets[idx]];
        ProApp.saveBudgetsToCloud();
        ProApp.renderBudgetList();
    },
    renderBudgetList: function() {
        const container = document.getElementById('budgetListContainer'); if (!container) return;
        if (!ProApp.state.budgets || ProApp.state.budgets.length === 0) {
            container.innerHTML = `<div class="text-center py-6 text-xs text-slate-400">មិនទាន់មានថវិកាទេ</div>`;
            return;
        }
        const isEn = ProApp.state.language === 'en';
        container.innerHTML = ProApp.state.budgets.map((b, idx) => {
            const isHidden = !!b.hidden;
            const info = ProApp.getBudgetScheduleInfo(b);
            const accLabel = (b.linkedAcc && b.linkedAcc !== 'ALL') ? ` 🔗 (${ProApp.escapeHtml(b.linkedAcc)})` : '';
            const periodBadge = `<span class="text-[9px] px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-bold">📅 ${ProApp.escapeHtml(isEn ? info.periodBadgeEn : info.periodBadgeKm)}</span>`;
            const freqBadge = `<span class="text-[9px] px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 font-bold">🔄 ${ProApp.escapeHtml(isEn ? info.freqLabelEn : info.freqLabelKm)}</span>`;
            const convBadge = b.autoConvert !== false ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 font-bold">Auto-Rate</span>` : '';
            const hiddenBadge = isHidden ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-zinc-700 text-slate-500 dark:text-slate-300 font-bold">បានលាក់</span>` : '';
            return `
                <div class="flex items-center justify-between p-2.5 mb-2 glass-input rounded-xl text-xs gap-2 ${isHidden ? 'opacity-60' : ''}">
                    <div class="flex items-center gap-2 min-w-0">
                        <div class="flex flex-col gap-0.5 shrink-0">
                            <button type="button" onclick="ProApp.vibrate(); ProApp.moveBudget(${idx}, -1)" ${idx === 0 ? 'disabled class="opacity-25 text-slate-400 px-1 py-0.5 leading-none"' : 'class="text-indigo-600 dark:text-amber-400 hover:bg-indigo-50 dark:hover:bg-white/10 rounded px-1 py-0.5 leading-none cursor-pointer"'} title="រំកិលឡើងលើ"><i class="fa-solid fa-chevron-up text-[9px]"></i></button>
                            <button type="button" onclick="ProApp.vibrate(); ProApp.moveBudget(${idx}, 1)" ${idx === ProApp.state.budgets.length - 1 ? 'disabled class="opacity-25 text-slate-400 px-1 py-0.5 leading-none"' : 'class="text-indigo-600 dark:text-amber-400 hover:bg-indigo-50 dark:hover:bg-white/10 rounded px-1 py-0.5 leading-none cursor-pointer"'} title="រំកិលចុះក្រោម"><i class="fa-solid fa-chevron-down text-[9px]"></i></button>
                        </div>
                        <button type="button" onclick="ProApp.vibrate(); ProApp.toggleBudgetVisibility('${b.id}')" class="w-8 h-8 shrink-0 rounded-lg transition flex items-center justify-center border cursor-pointer ${isHidden ? 'bg-slate-100 text-slate-400 border-slate-200 dark:bg-slate-800 dark:border-slate-700' : 'bg-indigo-50 text-indigo-600 border-indigo-200 dark:bg-indigo-900/30 dark:border-indigo-800'}" title="${isHidden ? 'បង្ហាញលើ Dashboard' : 'លាក់ពី Dashboard'}">
                            <i class="fa-solid ${isHidden ? 'fa-eye-slash' : 'fa-eye'} text-xs"></i>
                        </button>
                        <div class="min-w-0">
                            <div class="font-bold truncate">${ProApp.escapeHtml(b.cat)}${accLabel}</div>
                            <div class="text-[11px] font-mono font-extrabold text-indigo-600 dark:text-indigo-400 flex items-center flex-wrap gap-1 mt-0.5">${ProApp.formatMoney(b.limit, b.cur)} ${periodBadge} ${freqBadge} ${convBadge} ${hiddenBadge}</div>
                        </div>
                    </div>
                    <div class="flex gap-1.5 shrink-0">
                        <button type="button" onclick="ProApp.openBudgetModal('${b.id}')" class="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 font-bold cursor-pointer hover:bg-blue-100">កែ</button>
                        <button type="button" onclick="ProApp.deleteBudget('${b.id}')" class="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300 font-bold cursor-pointer hover:bg-rose-100">លុប</button>
                    </div>
                </div>`;
        }).join('');
    },

    // 💸 DEBT & LOAN TRACKING ENGINE (ខ្ចីគេ / គេជំពាក់ + សងរំលស់)
    renderDebtsWidget: function() {
        const container = document.getElementById('debtsContainer'); if (!container) return;
        const secEl = document.getElementById('sec-debts');
        const hdrEl = document.getElementById('debtsHeaderRow');
        const emptyHint = document.getElementById('debtsEmptyInlineHint');
        const pillEl = document.getElementById('debtSummaryPill');
        const badgeEl = document.getElementById('debtBadge');
        const allDebts = ProApp.state.debts || [];
        const debts = allDebts.filter(d => !d.hidden);
        const isEmpty = debts.length === 0;
        const isCollapsed = !!(ProApp.state.collapsedSections && ProApp.state.collapsedSections['sec-debts']);

        if (secEl) { secEl.classList.toggle('p-3.5', isEmpty); secEl.classList.toggle('p-5', !isEmpty); }
        if (hdrEl) { hdrEl.classList.toggle('mb-0', isEmpty || isCollapsed); hdrEl.classList.toggle('mb-4', !isEmpty && !isCollapsed); }
        if (emptyHint) {
            emptyHint.textContent = allDebts.length > 0 ? `• បានលាក់ទាំងអស់ (${allDebts.length})` : '• គ្មានបំណុល';
            emptyHint.classList.toggle('hidden', !isEmpty);
        }

        let oweUSD = 0, lentUSD = 0, shareUSD = 0, activeCnt = 0;
        debts.forEach(d => {
            const rem = Math.max(0, (Number(d.amount) || 0) - (Number(d.paid) || 0));
            if (rem > 0) {
                activeCnt++;
                if (d.type === 'SHARE') shareUSD += ProApp.toUSD(rem, d.cur);
                else if (d.type === 'LENT') lentUSD += ProApp.toUSD(rem, d.cur);
                else oweUSD += ProApp.toUSD(rem, d.cur);
            }
        });
        if (badgeEl) badgeEl.classList.toggle('hidden', activeCnt === 0);

        if (isEmpty) {
            if (pillEl) pillEl.classList.add('hidden');
            container.innerHTML = '';
            return;
        }
        if (pillEl) {
            pillEl.classList.remove('hidden');
            const parts = [];
            if (oweUSD > 0 || (lentUSD === 0 && shareUSD === 0)) parts.push(`🔴 ជំពាក់ ${ProApp.formatMoney(oweUSD, 'USD')}`);
            if (lentUSD > 0 || (oweUSD > 0 && shareUSD === 0)) parts.push(`🟢 គេជំពាក់ ${ProApp.formatMoney(lentUSD, 'USD')}`);
            if (shareUSD > 0) parts.push(`🤝 ចែកគ្នាចេញ ${ProApp.formatMoney(shareUSD, 'USD')}`);
            pillEl.textContent = parts.join(' • ');
        }

        container.innerHTML = debts.map(d => {
            const amt = Number(d.amount) || 0;
            const paid = Number(d.paid) || 0;
            const rem = Math.max(0, Math.round((amt - paid) * 100) / 100);
            const pct = amt > 0 ? Math.min(100, Math.round((paid / amt) * 100)) : 100;
            const isSettled = rem <= 0;
            const isShare = d.type === 'SHARE';
            const isLent = d.type === 'LENT';
            const typeTag = isShare
                ? '<span class="text-[9px] px-1.5 py-0.5 rounded bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300 font-bold shrink-0">🤝 ចែកគ្នាចេញ</span>'
                : (isLent
                    ? '<span class="text-[9px] px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 font-bold shrink-0">🟢 គេជំពាក់</span>'
                    : '<span class="text-[9px] px-1.5 py-0.5 rounded bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 font-bold shrink-0">🔴 ជំពាក់គេ</span>');
            const catPill = (isShare && d.sourceCat) ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-bold shrink-0">${ProApp.escapeHtml(d.sourceCat)}</span>` : '';
            const barColor = isSettled ? 'bg-emerald-500' : (isShare ? 'bg-sky-500' : (isLent ? 'bg-blue-500' : 'bg-rose-500'));
            const actionBtnTxt = isShare ? 'ទទួលលុយ' : (isLent ? 'ទទួលសង' : 'សងប្រាក់');
            const settledTxt = isShare ? 'ទទួលរួច ✅' : 'សងរួច ✅';
            const progressLbl = isShare ? 'បានទទួល៖' : 'សងបាន៖';
            const remColor = isSettled ? 'text-emerald-600' : (isShare ? 'text-sky-600 dark:text-sky-400' : 'text-rose-600 dark:text-rose-400');
            return `
                <div class="glass-input p-3.5 rounded-2xl ${isSettled ? 'opacity-70' : ''}">
                    <div class="flex justify-between items-center mb-1.5 text-xs font-bold gap-2">
                        <span class="flex items-center flex-wrap gap-1 min-w-0">
                            <span class="truncate">${ProApp.escapeHtml(d.person)}</span>
                            ${typeTag}${catPill}
                        </span>
                        <span class="flex items-center gap-1 shrink-0">
                            ${!isSettled ? `<button type="button" onclick="ProApp.vibrate(); ProApp.openDebtPayModal('${d.id}')" class="px-2 py-1 rounded-lg ${isShare ? 'bg-sky-600 hover:bg-sky-700' : 'bg-emerald-600 hover:bg-emerald-700'} text-white text-[10px] font-extrabold cursor-pointer active:scale-95">${actionBtnTxt}</button>` : `<span class="text-[10px] text-emerald-600 font-black">${settledTxt}</span>`}
                            <button type="button" onclick="ProApp.vibrate(); ProApp.openDebtModal('${d.id}')" class="w-6 h-6 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-500 hover:text-blue-600 flex items-center justify-center cursor-pointer" title="កែប្រែ"><i class="fa-solid fa-pen text-[10px]"></i></button>
                        </span>
                    </div>
                    <div class="flex justify-between items-center text-[11px] font-bold mb-1.5">
                        <span class="text-slate-500 dark:text-slate-400">${progressLbl} <span class="font-mono text-emerald-600 dark:text-emerald-400">${ProApp.formatMoney(paid, d.cur)}</span> / <span class="font-mono">${ProApp.formatMoney(amt, d.cur)}</span></span>
                        <span class="font-mono ${isSettled ? 'text-emerald-600' : (isShare ? 'text-sky-600 dark:text-sky-400' : (isLent ? 'text-blue-600 dark:text-sky-400' : 'text-rose-600 dark:text-rose-400'))}">${pct}%</span>
                    </div>
                    <div class="w-full bg-gray-200 dark:bg-zinc-700 rounded-full h-2 overflow-hidden">
                        <div class="${barColor} h-2 rounded-full transition-all duration-300" style="width: ${pct}%"></div>
                    </div>
                    <div class="flex justify-between items-center mt-2 text-[10px] font-bold text-slate-500 dark:text-slate-400">
                        <span>នៅសល់៖ <span class="font-mono ${remColor}">${ProApp.formatMoney(rem, d.cur)}</span></span>
                        <span class="truncate max-w-[55%]">${d.dueDate ? '📅 ' + ProApp.escapeHtml(d.dueDate) : ProApp.escapeHtml(d.note || '')}</span>
                    </div>
                </div>`;
        }).join('');
    },
    onDebtTypeChange: function() {
        const type = document.getElementById('dbType')?.value || 'OWE';
        const isShare = type === 'SHARE';
        const catWrap = document.getElementById('dbSourceCatWrap');
        const autoWrap = document.getElementById('dbAutoPostWrap');
        const autoChk = document.getElementById('dbAutoPost');
        const modalEl = document.getElementById('debtModal');
        const isEdit = !!(modalEl && modalEl.getAttribute('data-edit-id'));
        if (catWrap) catWrap.classList.toggle('hidden', !isShare);
        if (!isEdit && autoWrap) {
            autoWrap.classList.toggle('hidden', isShare);
            if (autoChk) autoChk.checked = !isShare;
        }
    },
    openDebtModal: function(editId = null) {
        const modalEl = document.getElementById('debtModal'); if (!modalEl) return;
        const accSel = document.getElementById('dbAcc');
        const curSel = document.getElementById('dbCur');
        const srcCatSel = document.getElementById('dbSourceCat');
        const saveBtn = document.getElementById('dbSaveBtn');
        const autoWrap = document.getElementById('dbAutoPostWrap');
        if (accSel) accSel.innerHTML = ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}</option>`).join('');
        if (curSel) curSel.innerHTML = ProApp.state.currencies.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        if (srcCatSel) srcCatSel.innerHTML = ProApp.state.categories.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        if (editId) {
            const d = (ProApp.state.debts || []).find(x => x.id === editId);
            if (d) {
                document.getElementById('dbPerson').value = d.person || '';
                document.getElementById('dbType').value = d.type || 'OWE';
                if (accSel && ProApp.state.accounts.includes(d.acc)) accSel.value = d.acc;
                if (curSel && ProApp.state.currencies.includes(d.cur)) curSel.value = d.cur;
                if (srcCatSel && d.sourceCat && ProApp.state.categories.includes(d.sourceCat)) srcCatSel.value = d.sourceCat;
                document.getElementById('dbAmount').value = d.amount || '';
                document.getElementById('dbDueDate').value = d.dueDate || '';
                document.getElementById('dbNote').value = d.note || '';
                autoWrap?.classList.add('hidden');
                modalEl.setAttribute('data-edit-id', editId);
                if (saveBtn) saveBtn.textContent = '✏️ រក្សាទុកការកែប្រែ';
            }
        } else {
            document.getElementById('dbPerson').value = '';
            document.getElementById('dbType').value = 'OWE';
            document.getElementById('dbAmount').value = '';
            document.getElementById('dbDueDate').value = '';
            document.getElementById('dbNote').value = '';
            document.getElementById('dbAutoPost').checked = true;
            autoWrap?.classList.remove('hidden');
            modalEl.removeAttribute('data-edit-id');
            if (saveBtn) saveBtn.textContent = 'រក្សាទុកបំណុល';
        }
        ProApp.onDebtTypeChange();
        ProApp.renderDebtList();
        modalEl.classList.remove('hidden');
    },
    closeDebtModal: function() {
        const m = document.getElementById('debtModal');
        m?.classList.add('hidden');
        m?.removeAttribute('data-edit-id');
    },
    saveDebt: function() {
        const person = (document.getElementById('dbPerson').value || '').trim();
        const type = document.getElementById('dbType').value || 'OWE';
        const acc = document.getElementById('dbAcc').value || ProApp.state.accounts[0] || '🏦 ABA';
        const sourceCat = type === 'SHARE' ? (document.getElementById('dbSourceCat')?.value || ProApp.state.categories[0] || 'ផ្សេងៗ') : '';
        const parsed = ProApp.parseSmartAmount(document.getElementById('dbAmount').value);
        let cur = document.getElementById('dbCur').value || 'USD';
        if (parsed.hasCurrencyStr) cur = parsed.isUSD ? 'USD' : 'KHR';
        const dueDate = document.getElementById('dbDueDate').value || '';
        const note = (document.getElementById('dbNote').value || '').trim();
        const autoPost = type === 'SHARE' ? false : !!document.getElementById('dbAutoPost')?.checked;
        if (!person || parsed.amount <= 0) { ProApp.showToast('សូមបញ្ចូលឈ្មោះ និងទឹកប្រាក់!', 'error'); return; }

        const modalEl = document.getElementById('debtModal');
        const editId = modalEl?.getAttribute('data-edit-id');
        if (!Array.isArray(ProApp.state.debts)) ProApp.state.debts = [];

        if (editId) {
            const d = ProApp.state.debts.find(x => x.id === editId);
            if (d) {
                d.person = person; d.type = type; d.acc = acc; d.cur = cur; d.amount = parsed.amount; d.dueDate = dueDate; d.note = note;
                if (type === 'SHARE') d.sourceCat = sourceCat; else delete d.sourceCat;
            }
            modalEl.removeAttribute('data-edit-id');
            document.getElementById('dbSaveBtn').textContent = 'រក្សាទុកបំណុល';
            document.getElementById('dbAutoPostWrap')?.classList.remove('hidden');
            ProApp.showToast('✏️ បានកែប្រែកំណត់ត្រារួចរាល់!', 'success');
        } else {
            const debtId = ProApp.generateId();
            const newDebt = { id: debtId, person, type, acc, cur, amount: parsed.amount, paid: 0, dueDate, note, createdAt: ProApp.getLocalDateStr() };
            if (type === 'SHARE') newDebt.sourceCat = sourceCat;
            ProApp.state.debts.push(newDebt);
            if (autoPost) {
                const isOwe = type === 'OWE';
                const tx = {
                    id: ProApp.generateId(),
                    date: ProApp.getLocalDateTimeISO(),
                    cat: '💸 បំណុល',
                    desc: isOwe ? `ខ្ចីលុយ ${person}${note ? ' (' + note + ')' : ''}` : `ឱ្យ ${person} ខ្ចី${note ? ' (' + note + ')' : ''}`,
                    acc: acc,
                    cur: cur,
                    inc: isOwe ? parsed.amount : 0,
                    exp: isOwe ? 0 : parsed.amount,
                    isDebt: true,
                    debtId: debtId,
                    debtInit: true
                };
                ProApp.syncTxWrite(tx, false);
            }
            ProApp.playChimeSound();
            ProApp.showToast(type === 'SHARE' ? `🤝 បានកត់ចំណែកចែកគ្នាចេញ «${person}»!` : `💸 បានកត់ត្រាបំណុល «${person}»!`, 'success');
        }
        ProApp.saveDebtsToCloud();
        ProApp.renderDebtList();
        document.getElementById('dbPerson').value = '';
        document.getElementById('dbAmount').value = '';
        document.getElementById('dbNote').value = '';
        ProApp.onDebtTypeChange();
    },
    openDebtPayModal: function(debtId) {
        const d = (ProApp.state.debts || []).find(x => x.id === debtId); if (!d) return;
        ProApp.payDebtTargetId = debtId;
        const isShare = d.type === 'SHARE';
        const isLent = d.type === 'LENT';
        const rem = Math.max(0, Math.round(((Number(d.amount) || 0) - (Number(d.paid) || 0)) * 100) / 100);
        document.getElementById('dpTitle').textContent = isShare
            ? `🤝 ទទួលចំណែកជួយចេញពី៖ ${d.person}`
            : (isLent ? `ទទួលសងពី៖ ${d.person}` : `សងបំណុលទៅ៖ ${d.person}`);
        document.getElementById('dpSubtitle').textContent = `នៅសល់៖ ${ProApp.formatMoney(rem, d.cur)} (សរុប ${ProApp.formatMoney(d.amount, d.cur)})`;
        const amtLbl = document.getElementById('dpAmtLabel');
        const fullBtn = document.getElementById('dpFullBtn');
        const subBtn = document.getElementById('dpSubmitBtn');
        if (amtLbl) amtLbl.textContent = isShare ? 'ចំនួនទឹកប្រាក់ទទួល (ឬចុច «ទទួលគ្រប់»)៖' : 'ចំនួនទឹកប្រាក់សង (ឬចុច «សងផ្តាច់»)៖';
        if (fullBtn) fullBtn.textContent = isShare ? 'ទទួលគ្រប់' : 'សងផ្តាច់';
        if (subBtn) subBtn.textContent = isShare ? 'បញ្ជាក់ការទទួល' : 'បញ្ជាក់ការសង';
        const accSel = document.getElementById('dpAcc');
        if (accSel) {
            accSel.innerHTML = ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}</option>`).join('');
            if (ProApp.state.accounts.includes(d.acc)) accSel.value = d.acc;
        }
        document.getElementById('dpAmount').value = isShare ? rem : '';
        document.getElementById('dpNote').value = '';
        document.getElementById('dpAutoPost').checked = true;
        document.getElementById('debtPayModal')?.classList.remove('hidden');
        setTimeout(() => document.getElementById('dpAmount')?.focus(), 160);
    },
    closeDebtPayModal: function() {
        document.getElementById('debtPayModal')?.classList.add('hidden');
        ProApp.payDebtTargetId = null;
    },
    fillFullDebtPay: function() {
        const d = (ProApp.state.debts || []).find(x => x.id === ProApp.payDebtTargetId); if (!d) return;
        const rem = Math.max(0, Math.round(((Number(d.amount) || 0) - (Number(d.paid) || 0)) * 100) / 100);
        document.getElementById('dpAmount').value = rem;
    },
    submitDebtPayment: function() {
        const d = (ProApp.state.debts || []).find(x => x.id === ProApp.payDebtTargetId); if (!d) return;
        const parsed = ProApp.parseSmartAmount(document.getElementById('dpAmount').value);
        if (parsed.amount <= 0) { ProApp.showToast('សូមបញ្ចូលចំនួនទឹកប្រាក់!', 'error'); return; }
        const acc = document.getElementById('dpAcc').value || d.acc || ProApp.state.accounts[0];
        const note = (document.getElementById('dpNote').value || '').trim();
        const autoPost = document.getElementById('dpAutoPost')?.checked;
        const isShare = d.type === 'SHARE';
        const isLent = d.type === 'LENT';
        d.paid = Math.round(((Number(d.paid) || 0) + parsed.amount) * 100) / 100;
        if (d.paid >= d.amount) ProApp.fireConfetti();
        if (autoPost) {
            if (isShare) {
                const shareCat = d.sourceCat || (ProApp.state.categories[0] || 'ផ្សេងៗ');
                const extraNote = note || d.note || '';
                const tx = {
                    id: ProApp.generateId(),
                    date: ProApp.getLocalDateTimeISO(),
                    cat: shareCat,
                    desc: `🤝 ${d.person} ជួយចេញ${extraNote ? ' • ' + extraNote : ''}`,
                    acc: acc,
                    cur: d.cur,
                    inc: parsed.amount,
                    exp: 0,
                    debtId: d.id,
                    debtPayAmt: parsed.amount
                };
                ProApp.syncTxWrite(tx, true);
            } else {
                const tx = {
                    id: ProApp.generateId(),
                    date: ProApp.getLocalDateTimeISO(),
                    cat: '💸 បំណុល',
                    desc: isLent ? `ទទួលសងពី ${d.person}${note ? ' (' + note + ')' : ''}` : `សងបំណុល ${d.person}${note ? ' (' + note + ')' : ''}`,
                    acc: acc,
                    cur: d.cur,
                    inc: isLent ? parsed.amount : 0,
                    exp: isLent ? 0 : parsed.amount,
                    isDebt: true,
                    debtId: d.id,
                    debtPayAmt: parsed.amount
                };
                ProApp.syncTxWrite(tx, false);
            }
        }
        ProApp.playChimeSound();
        ProApp.saveDebtsToCloud();
        ProApp.renderDebtList();
        ProApp.closeDebtPayModal();
        ProApp.showToast(isShare ? `🤝 បានទទួលចំណែកជួយចេញ +${ProApp.formatMoney(parsed.amount, d.cur)}!` : `✅ បានកត់ត្រាការសង ${ProApp.formatMoney(parsed.amount, d.cur)}!`, 'success');
    },
    moveDebt: function(idx, dir) {
        const n = idx + dir;
        if (n < 0 || n >= ProApp.state.debts.length) return;
        [ProApp.state.debts[idx], ProApp.state.debts[n]] = [ProApp.state.debts[n], ProApp.state.debts[idx]];
        ProApp.saveDebtsToCloud();
        ProApp.renderDebtList();
    },
    toggleDebtVisibility: function(id) {
        const d = (ProApp.state.debts || []).find(x => x.id === id); if (!d) return;
        d.hidden = !d.hidden;
        ProApp.saveDebtsToCloud(); ProApp.renderDebtList();
        ProApp.showToast(d.hidden ? `🙈 បានលាក់បំណុល «${d.person}» ពី Dashboard` : `👁️ បានបង្ហាញបំណុល «${d.person}» វិញ`, d.hidden ? 'info' : 'success');
    },
    showAllDebts: function() {
        (ProApp.state.debts || []).forEach(d => { d.hidden = false; });
        ProApp.saveDebtsToCloud(); ProApp.renderDebtList();
        ProApp.showToast('👁️ បានបង្ហាញបំណុលទាំងអស់វិញ', 'success');
    },
    adjustDebtPaidById: function(debtId, delta) {
        if (!debtId || !delta || !Array.isArray(ProApp.state.debts)) return;
        const d = ProApp.state.debts.find(x => x.id === debtId);
        if (!d) return;
        d.paid = Math.max(0, Math.round(((Number(d.paid) || 0) + delta) * 100) / 100);
        ProApp.saveDebtsToCloud();
        ProApp.renderDebtList();
    },
    reconcileDebtOnTxChange: function(txList, direction) {
        // direction = -1 when deleting repayment txs, +1 when undoing delete
        if (!Array.isArray(txList) || !Array.isArray(ProApp.state.debts)) return;
        let changed = false;
        txList.forEach(tx => {
            if (!tx || !tx.debtId || tx.debtInit) return;
            const payVal = Number(tx.debtPayAmt) || Number(tx.inc) || Number(tx.exp) || 0;
            if (payVal <= 0) return;
            const d = ProApp.state.debts.find(x => x.id === tx.debtId);
            if (d) {
                const nextPaid = Math.max(0, Math.round(((Number(d.paid) || 0) + (direction * payVal)) * 100) / 100);
                if (nextPaid !== d.paid) { d.paid = nextPaid; changed = true; }
            }
        });
        if (changed) {
            ProApp.saveDebtsToCloud();
            ProApp.renderDebtList();
        }
    },
    deleteDebt: function(id) {
        const idx = (ProApp.state.debts || []).findIndex(d => d.id === id);
        if (idx < 0) return;
        const removed = ProApp.state.debts[idx];
        const linkedTxs = (ProApp.state.transactions || []).filter(t => t.debtId === id);
        ProApp.state.debts.splice(idx, 1);
        const modalEl = document.getElementById('debtModal');
        if (modalEl && modalEl.getAttribute('data-edit-id') === id) {
            modalEl.removeAttribute('data-edit-id');
            const sb = document.getElementById('dbSaveBtn'); if (sb) sb.textContent = 'រក្សាទុកបំណុល';
            document.getElementById('dbAutoPostWrap')?.classList.remove('hidden');
        }
        let deletedLinked = false;
        if (linkedTxs.length > 0 && confirm(`បំណុលនេះមានប្រតិបត្តិការភ្ជាប់ចំនួន ${linkedTxs.length} ជួរ។ តើអ្នកចង់លុបប្រតិបត្តិការភ្ជាប់ទាំងនោះចេញពីបញ្ជីសាច់ប្រាក់ផងដែរឬទេ?`)) {
            deletedLinked = true;
            linkedTxs.forEach(tx => ProApp.syncTxDelete(tx.id));
        }
        ProApp.saveDebtsToCloud();
        ProApp.renderDebtList();
        ProApp.showToast(`🗑️ បានលុបបំណុល «${removed.person}»`, 'info', deletedLinked ? '' : '↩️ ត្រឡប់វិញ', deletedLinked ? null : () => {
            ProApp.state.debts.splice(Math.min(idx, ProApp.state.debts.length), 0, removed);
            ProApp.saveDebtsToCloud(); ProApp.renderDebtList();
        }, 5000);
    },
    saveDebtsToCloud: function() {
        ProApp.updateDashboard();
        ProApp.writeCloudNode('debts', ProApp.state.debts || []);
    },
    renderDebtList: function() {
        const c = document.getElementById('debtListContainer'); if (!c) return;
        const debts = ProApp.state.debts || [];
        if (debts.length === 0) {
            c.innerHTML = `<div class="text-center py-6 text-xs text-slate-400">មិនទាន់មានកំណត់ត្រាបំណុលទេ</div>`;
            return;
        }
        c.innerHTML = debts.map((d, idx) => {
            const isHidden = !!d.hidden;
            const rem = Math.max(0, Math.round(((Number(d.amount) || 0) - (Number(d.paid) || 0)) * 100) / 100);
            const isShare = d.type === 'SHARE';
            const isLent = d.type === 'LENT';
            const hiddenBadge = isHidden ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-zinc-700 text-slate-500 dark:text-slate-300 font-bold ml-1">បានលាក់</span>` : '';
            return `
                <div class="flex items-center justify-between p-2.5 mb-2 glass-input rounded-xl text-xs gap-2 ${isHidden ? 'opacity-60' : ''}">
                    <div class="flex items-center gap-2 min-w-0">
                        <div class="flex flex-col gap-0.5 shrink-0">
                            <button type="button" onclick="ProApp.vibrate(); ProApp.moveDebt(${idx}, -1)" ${idx === 0 ? 'disabled class="opacity-25 text-slate-400 px-1 py-0.5 leading-none"' : 'class="text-rose-600 dark:text-amber-400 hover:bg-rose-50 dark:hover:bg-white/10 rounded px-1 py-0.5 leading-none cursor-pointer"'}><i class="fa-solid fa-chevron-up text-[9px]"></i></button>
                            <button type="button" onclick="ProApp.vibrate(); ProApp.moveDebt(${idx}, 1)" ${idx === debts.length - 1 ? 'disabled class="opacity-25 text-slate-400 px-1 py-0.5 leading-none"' : 'class="text-rose-600 dark:text-amber-400 hover:bg-rose-50 dark:hover:bg-white/10 rounded px-1 py-0.5 leading-none cursor-pointer"'}><i class="fa-solid fa-chevron-down text-[9px]"></i></button>
                        </div>
                        <button type="button" onclick="ProApp.vibrate(); ProApp.toggleDebtVisibility('${d.id}')" class="w-8 h-8 shrink-0 rounded-lg transition flex items-center justify-center border cursor-pointer ${isHidden ? 'bg-slate-100 text-slate-400 border-slate-200 dark:bg-slate-800 dark:border-slate-700' : 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-900/30 dark:border-rose-800'}" title="${isHidden ? 'បង្ហាញលើ Dashboard' : 'លាក់ពី Dashboard'}">
                            <i class="fa-solid ${isHidden ? 'fa-eye-slash' : 'fa-eye'} text-xs"></i>
                        </button>
                        <div class="min-w-0">
                            <div class="font-bold truncate">${isShare ? '🤝' : (isLent ? '🟢' : '🔴')} ${ProApp.escapeHtml(d.person)} ${rem <= 0 ? '✅' : ''}${hiddenBadge}</div>
                            <div class="text-[10px] text-slate-500 truncate">នៅសល់ <strong class="font-mono ${rem <= 0 ? 'text-emerald-600' : (isShare ? 'text-sky-500' : 'text-rose-500')}">${ProApp.formatMoney(rem, d.cur)}</strong> / ${ProApp.formatMoney(d.amount, d.cur)}</div>
                        </div>
                    </div>
                    <div class="flex gap-1.5 shrink-0">
                        ${rem > 0 ? `<button type="button" onclick="ProApp.openDebtPayModal('${d.id}')" class="px-2.5 py-1 rounded-lg ${isShare ? 'bg-sky-600' : 'bg-emerald-600'} text-white font-bold cursor-pointer">${isShare ? 'ទទួល' : 'សង'}</button>` : ''}
                        <button type="button" onclick="ProApp.openDebtModal('${d.id}')" class="px-2 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 font-bold cursor-pointer">កែ</button>
                        <button type="button" onclick="ProApp.deleteDebt('${d.id}')" class="px-2 py-1 rounded-lg bg-rose-50 dark:bg-rose-900/30 text-rose-600 font-bold cursor-pointer">លុប</button>
                    </div>
                </div>`;
        }).join('');
    },

    // 🔄 TRANSFER & 💱 EXCHANGE (Paired with pairId so both sides stay synchronized!)
    openTransferModal: function() {
        document.getElementById('transferFromAcc').innerHTML = ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}</option>`).join('');
        document.getElementById('transferToAcc').innerHTML = ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}</option>`).join('');
        if (ProApp.state.accounts.length > 1) document.getElementById('transferToAcc').selectedIndex = 1;
        document.getElementById('transferCurrency').innerHTML = ProApp.state.currencies.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        document.getElementById('transferAmount').value = '';
        document.getElementById('transferModal').classList.remove('hidden');
    },
    closeTransferModal: function() { document.getElementById('transferModal').classList.add('hidden'); },
    executeTransfer: function() {
        ProApp.playChimeSound();
        const fromAcc = document.getElementById('transferFromAcc').value;
        const toAcc = document.getElementById('transferToAcc').value;
        const parsed = ProApp.parseSmartAmount(document.getElementById('transferAmount').value);
        const amount = parsed.amount;
        let cur = document.getElementById('transferCurrency').value;
        if (parsed.hasCurrencyStr) cur = parsed.isUSD ? 'USD' : 'KHR';
        const desc = document.getElementById('transferDesc').value || 'ផ្ទេរប្រាក់រវាងគណនី';
        if (fromAcc === toAcc || amount <= 0) { ProApp.showToast('សូមជ្រើសរើសគណនីខុសគ្នា និងបញ្ចូលចំនួនទឹកប្រាក់!', 'error'); return; }
        const now = new Date();
        const nowIso = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 19);
        const pairId = 'TRF_' + ProApp.generateId();
        const outTx = { id: ProApp.generateId(), date: nowIso, cat: 'ផ្ទេរប្រាក់', desc: `${desc} -> ទៅ ${toAcc}`, acc: fromAcc, cur, inc: 0, exp: amount, pairId, pairType: 'transfer', pairRole: 'out' };
        const inTx = { id: ProApp.generateId(), date: nowIso, cat: 'ផ្ទេរប្រាក់', desc: `${desc} <- ពី ${fromAcc}`, acc: toAcc, cur, inc: amount, exp: 0, pairId, pairType: 'transfer', pairRole: 'in' };
        Promise.all([ProApp.syncTxWrite(outTx, false), ProApp.syncTxWrite(inTx, false)]).then(() => {
            ProApp.closeTransferModal();
            ProApp.showToast(`បានផ្ទេរប្រាក់ពី ${fromAcc} ទៅ ${toAcc}`, 'success');
        });
    },
    openExchangeModal: function() {
        document.getElementById('exAccount').innerHTML = ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}</option>`).join('');
        document.getElementById('exFromCur').innerHTML = ProApp.state.currencies.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        document.getElementById('exToCur').innerHTML = ProApp.state.currencies.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
        if (ProApp.state.currencies.length > 1) document.getElementById('exToCur').selectedIndex = 1;
        document.getElementById('exFromAmount').value = '';
        document.getElementById('exToAmount').value = '';
        ProApp.onExchangeCurrencyChange();
        document.getElementById('exchangeModal').classList.remove('hidden');
    },
    closeExchangeModal: function() { document.getElementById('exchangeModal').classList.add('hidden'); },
    onExchangeCurrencyChange: function() {
        const fromCur = document.getElementById('exFromCur')?.value || 'USD';
        const toCur = document.getElementById('exToCur')?.value || 'KHR';
        const rFrom = ProApp.getRateToUSD(fromCur) || 1;
        const rTo = ProApp.getRateToUSD(toCur) || 1;
        const rateInput = document.getElementById('exRate');
        if (rateInput) {
            if (fromCur === toCur) rateInput.value = 1;
            else {
                const suggested = rFrom > rTo ? (rFrom / rTo) : (rTo / rFrom);
                rateInput.value = suggested >= 100 ? Math.round(suggested) : (Math.round(suggested * 100) / 100);
            }
        }
        ProApp.calculateExchange();
    },
    calculateExchange: function() {
        const amount = ProApp.parseSmartAmount(document.getElementById('exFromAmount').value).amount;
        const rate = parseFloat(document.getElementById('exRate').value) || 0;
        const fromCur = document.getElementById('exFromCur').value;
        const toCur = document.getElementById('exToCur').value;
        const rFrom = ProApp.getRateToUSD(fromCur) || 1;
        const rTo = ProApp.getRateToUSD(toCur) || 1;
        const shouldDivide = (fromCur !== toCur) && (rFrom > rTo);
        const hintEl = document.getElementById('exRateHint');
        if (hintEl) {
            hintEl.textContent = fromCur === toCur ? '(1:1)' : (shouldDivide ? `(÷ 1 ${toCur} = ${rate || '?'} ${fromCur})` : `(× 1 ${fromCur} = ${rate || '?'} ${toCur})`);
        }
        let result = 0;
        if (amount > 0 && rate > 0) {
            if (fromCur === toCur) result = amount;
            else if (shouldDivide) result = amount / rate;
            else result = amount * rate;
        }
        document.getElementById('exToAmount').value = result > 0 ? (toCur === 'KHR' ? Math.round(result) : result.toFixed(2)) : '';
    },
    executeExchange: function() {
        ProApp.playChimeSound();
        const acc = document.getElementById('exAccount').value;
        const fromCur = document.getElementById('exFromCur').value;
        const toCur = document.getElementById('exToCur').value;
        const fromAmt = ProApp.parseSmartAmount(document.getElementById('exFromAmount').value).amount;
        const toAmt = parseFloat(document.getElementById('exToAmount').value) || 0;
        const rate = parseFloat(document.getElementById('exRate').value) || 4100;
        if (fromCur === toCur || fromAmt <= 0 || toAmt <= 0) { ProApp.showToast('សូមពិនិត្យមើលរូបិយប័ណ្ណ និងចំនួនទឹកប្រាក់!', 'error'); return; }
        const now = new Date();
        const nowIso = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 19);
        const pairId = 'EXC_' + ProApp.generateId();
        const outTx = { id: ProApp.generateId(), date: nowIso, cat: 'ប្តូរប្រាក់', desc: `ប្តូរចេញទៅ ${toCur} (Rate: ${rate})`, acc, cur: fromCur, inc: 0, exp: fromAmt, pairId, pairType: 'exchange', pairRole: 'out' };
        const inTx = { id: ProApp.generateId(), date: nowIso, cat: 'ប្តូរប្រាក់', desc: `ប្តូរចូលពី ${fromCur} (Rate: ${rate})`, acc, cur: toCur, inc: toAmt, exp: 0, pairId, pairType: 'exchange', pairRole: 'in' };
        Promise.all([ProApp.syncTxWrite(outTx, false), ProApp.syncTxWrite(inTx, false)]).then(() => {
            ProApp.closeExchangeModal();
            ProApp.showToast(`បានប្តូរប្រាក់ក្នុងគណនី ${acc} ជោគជ័យ`, 'success');
        });
    },

    // 📑 REPORTS & EXPORT/IMPORT
    toggleCustomPeriod: function() {
        const periodType = document.getElementById('reportPeriod').value;
        document.getElementById('customPeriodContainer')?.classList.toggle('hidden', periodType !== 'custom');
        ProApp.renderReports();
    },
    getPeriodKey: function(dateStr, period) {
        if (!dateStr) return 'គ្មានកាលបរិច្ឆេទ';
        const mIso = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})/);
        let year, month, day;
        if (mIso) {
            year = parseInt(mIso[1], 10);
            month = parseInt(mIso[2], 10) - 1;
            day = parseInt(mIso[3], 10);
        } else {
            const d = new Date(dateStr);
            if (isNaN(d.getTime())) return dateStr;
            year = d.getFullYear(); month = d.getMonth(); day = d.getDate();
        }
        switch (period) {
            case 'daily': case 'custom': return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            case 'weekly': {
                const u = new Date(Date.UTC(year, month, day));
                u.setUTCDate(u.getUTCDate() + 4 - (u.getUTCDay() || 7));
                const isoYear = u.getUTCFullYear();
                const w = Math.ceil((((u - new Date(Date.UTC(isoYear, 0, 1))) / 86400000) + 1) / 7);
                return `${isoYear} សប្តាហ៍ទី ${String(w).padStart(2, '0')}`;
            }
            case 'monthly': return `${year}-${String(month + 1).padStart(2, '0')}`;
            case 'quarterly': return `${year} ត្រីមាសទី ${Math.floor(month / 3) + 1}`;
            case 'yearly': return `${year}`;
            default: return dateStr.split('T')[0];
        }
    },
    renderReports: function() {
        const periodType = document.getElementById('reportPeriod')?.value || 'monthly';
        const startDT = document.getElementById('customStartDate')?.value || '';
        const endDT = document.getElementById('customEndDate')?.value || '';
        const accFilter = document.getElementById('reportAccountFilter')?.value || 'ALL';
        const includeHidden = !!document.getElementById('reportIncludeHidden')?.checked;
        const hiddenAccs = ProApp.state.hiddenAccounts || [];
        let pData = {}, cData = {};
        if (ProApp.state && ProApp.state.transactions) {
            ProApp.state.transactions.forEach(r => {
                if (!r.date && r.inc === 0 && r.exp === 0) return;
                if (accFilter !== 'ALL') {
                    if (r.acc !== accFilter) return;
                } else if (!includeHidden && hiddenAccs.includes(r.acc)) {
                    return;
                }
                if (periodType === 'custom') {
                    const fullDT = r.date.length === 10 ? r.date + 'T00:00:00' : r.date;
                    if (startDT && fullDT < startDT) return;
                    if (endDT && fullDT > endDT) return;
                }
                const pKey = ProApp.getPeriodKey(r.date, periodType);
                const cat = ProApp.resolveCanonicalCat(r.cat), cur = r.cur || 'USD';
                if (!ProApp.isInternalMovement(r)) {
                    if (!pData[pKey]) pData[pKey] = {};
                    if (!pData[pKey][cur]) pData[pKey][cur] = { in: 0, out: 0 };
                    pData[pKey][cur].in += (Number(r.inc) || 0); pData[pKey][cur].out += (Number(r.exp) || 0);

                    if (!cData[cat]) cData[cat] = {};
                    if (!cData[cat][cur]) cData[cat][cur] = { in: 0, out: 0 };
                    cData[cat][cur].in += (Number(r.inc) || 0); cData[cat][cur].out += (Number(r.exp) || 0);
                }
            });
        }
        function buildRows(dataObj, showBal = true) {
            let html = '';
            Object.keys(dataObj).sort().reverse().forEach(key => {
                const d = dataObj[key];
                Object.keys(d).forEach(cur => {
                    if (d[cur].in > 0 || d[cur].out > 0) {
                        const bal = d[cur].in - d[cur].out;
                        html += `
                        <tr class="hover:bg-slate-50/50 dark:hover:bg-white/5 border-b border-gray-100/50 dark:border-white/5">
                            <td class="px-4 py-2.5 text-xs font-bold">${ProApp.escapeHtml(key)}</td>
                            <td class="px-4 py-2.5 text-xs text-right font-medium">${ProApp.escapeHtml(cur)}</td>
                            <td class="px-4 py-2.5 text-xs text-right font-bold text-green-600 dark:text-emerald-400">${ProApp.formatMoney(d[cur].in, cur)}</td>
                            <td class="px-4 py-2.5 text-xs text-right font-bold text-red-500 dark:text-rose-400">${ProApp.formatMoney(d[cur].out, cur)}</td>
                            ${showBal ? `<td class="px-4 py-2.5 text-xs text-right font-black ${bal < 0 ? 'text-red-500' : 'text-blue-500'}">${ProApp.formatMoney(bal, cur)}</td>` : ''}
                        </tr>`;
                    }
                });
            });
            return html || `<tr><td colspan="${showBal ? 5 : 4}" class="text-center py-4 text-xs text-gray-400">គ្មានទិន្នន័យ</td></tr>`;
        }
        const pBody = document.getElementById('repPeriodBody'), cBody = document.getElementById('repCatBody');
        if (pBody) pBody.innerHTML = buildRows(pData, true);
        if (cBody) cBody.innerHTML = buildRows(cData, false);
    },
    exportToPDF: async function() {
        const element = document.getElementById('reportPrintArea');
        if (!element) return;
        const ok = await ProApp.ensureLib('html2pdf');
        if (!ok) return;
        ProApp.showToast('កំពុងទាញយកឯកសារ PDF...', 'info');
        element.classList.add('pdf-export-light');
        window.html2pdf().set({
            margin: 0.4,
            filename: `Report_${ProApp.getLocalDateStr()}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, backgroundColor: '#ffffff' },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'landscape' }
        }).from(element).save().then(() => {
            element.classList.remove('pdf-export-light');
        }).catch(() => {
            element.classList.remove('pdf-export-light');
        });
    },
    exportToJSON: function() {
        const cleanState = ProApp.sanitizeForCloud(ProApp.state);
        cleanState.enteredPin = '';
        cleanState.customSongs = (cleanState.customSongs || []).filter(s => s && s.url && !String(s.url).startsWith('blob:'));
        const customMenuIcons = ProApp.getCustomMenuIconsMap();
        const myKhqrImg = localStorage.getItem('finance_my_khqr_img') || '';
        const backupObj = Object.assign({}, cleanState, {
            _backupMeta: {
                app: 'Pro Cloud Finance',
                version: 'v15.9',
                exportedAt: ProApp.getLocalDateTimeISO(),
                counts: {
                    transactions: (cleanState.transactions || []).length,
                    budgets: (cleanState.budgets || []).length,
                    goals: (cleanState.goals || []).length,
                    debts: (cleanState.debts || []).length,
                    recurrings: (cleanState.recurrings || []).length,
                    tontines: (cleanState.tontines || []).length,
                    shoppingList: (cleanState.shoppingList || []).length
                }
            },
            _localAssets: {
                customMenuIcons: customMenuIcons,
                myKhqrImg: myKhqrImg,
                language: ProApp.state.language || localStorage.getItem('finance_language') || 'km',
                servicesGridMode: ProApp.state.servicesGridMode || localStorage.getItem('finance_services_grid_mode') || 'full'
            }
        });
        const blob = new Blob([JSON.stringify(backupObj, null, 2)], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ProCloud_FullBackup_${ProApp.getLocalDateStr()}.json`;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        const stamp = `${ProApp.getLocalDateStr()} ${new Date().toLocaleTimeString('km-KH', { hour: '2-digit', minute: '2-digit' })}`;
        ProApp.safeLocalSet('finance_last_backup_at', stamp);
        ProApp.updateSyncUI();
        ProApp.playChimeSound();
        ProApp.showToast('📦 បានទាញយក Full Backup ១០០% (ទិន្នន័យ + Theme + មុខងារ + រូបភាព)!', 'success', '', null, 4500);
    },
    importFromJSON: function(event) {
        const file = event.target.files[0]; if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const rawImported = JSON.parse(e.target.result);
                if (rawImported && typeof rawImported === 'object') {
                    const localAssets = (rawImported._localAssets && typeof rawImported._localAssets === 'object') ? rawImported._localAssets : null;
                    const imported = Object.assign({}, rawImported);
                    delete imported._backupMeta;
                    delete imported._localAssets;

                    // 🛡️ Preserve active License session so restoring on a new device/license never breaks Cloud auth
                    const activeLicenseKey = ProApp.state.licenseKey;
                    const activeLicenseInfo = ProApp.state.licenseInfo;
                    const mergedVis = Object.assign(
                        { 'smartInsightContainer': true, 'servicesGridCard': true, 'sec-accounts': true, 'sec-goals': true, 'sec-budgets': true, 'sec-debts': true, 'sec-charts': true },
                        ProApp.state.visibleSections || {},
                        imported.visibleSections || {}
                    );
                    const mergedCol = Object.assign(
                        { 'sec-accounts': false, 'sec-goals': false, 'sec-budgets': false, 'sec-debts': false, 'sec-charts': false },
                        ProApp.state.collapsedSections || {},
                        imported.collapsedSections || {}
                    );
                    const mergedRates = Object.assign(
                        { USD: 1, KHR: Number(imported.exchangeRate) || ProApp.state.exchangeRate || 4100 },
                        ProApp.state.currencyRates || {},
                        imported.currencyRates || {}
                    );
                    const mergedFeats = Object.assign(
                        ProApp.getDefaultFeatures(),
                        (imported.enabledFeatures && typeof imported.enabledFeatures === 'object') ? imported.enabledFeatures : {}
                    );

                    Object.assign(ProApp.state, imported);
                    ProApp.state.licenseKey = activeLicenseKey;
                    ProApp.state.licenseInfo = activeLicenseInfo;
                    ProApp.state.enteredPin = '';
                    ProApp.state.visibleSections = mergedVis;
                    ProApp.state.collapsedSections = mergedCol;
                    ProApp.state.currencyRates = mergedRates;
                    ProApp.state.enabledFeatures = mergedFeats;

                    if (!Array.isArray(ProApp.state.transactions)) ProApp.state.transactions = [];
                    if (!Array.isArray(ProApp.state.accounts) || !ProApp.state.accounts.length) ProApp.state.accounts = ['🏦 ABA', '👛 សាច់ប្រាក់'];
                    if (!Array.isArray(ProApp.state.currencies) || !ProApp.state.currencies.length) ProApp.state.currencies = ['USD', 'KHR'];
                    if (!Array.isArray(ProApp.state.categories) || !ProApp.state.categories.length) ProApp.state.categories = ['🍔 អាហារ', 'ផ្សេងៗ'];
                    if (!Array.isArray(ProApp.state.budgets)) ProApp.state.budgets = [];
                    if (!Array.isArray(ProApp.state.goals)) ProApp.state.goals = [];
                    if (!Array.isArray(ProApp.state.shortcuts)) ProApp.state.shortcuts = [];
                    if (!Array.isArray(ProApp.state.recurrings)) ProApp.state.recurrings = [];
                    if (!Array.isArray(ProApp.state.debts)) ProApp.state.debts = [];
                    if (!Array.isArray(ProApp.state.tontines)) ProApp.state.tontines = [];
                    if (!Array.isArray(ProApp.state.shoppingList)) ProApp.state.shoppingList = [];
                    if (!Array.isArray(ProApp.state.paydayRules)) ProApp.state.paydayRules = [];
                    if (!Array.isArray(ProApp.state.hiddenAccounts)) ProApp.state.hiddenAccounts = [];
                    if (!Array.isArray(ProApp.state.dashboardOrder) || !ProApp.state.dashboardOrder.length) {
                        ProApp.state.dashboardOrder = ['sec-accounts', 'sec-goals', 'sec-budgets', 'sec-debts', 'sec-charts'];
                    }
                    if (!Array.isArray(ProApp.state.customSongs)) ProApp.state.customSongs = [];
                    ProApp.state.customSongs = ProApp.state.customSongs.filter(s => s && s.url && !String(s.url).startsWith('blob:'));
                    ProApp.state.deletedTxIds = ProApp.pruneDeletedTxIds(ProApp.state.deletedTxIds || {});
                    ProApp.state.uiUpdatedAt = Date.now();

                    // 📦 Restore local-only assets (Custom Menu Icons, Real KHQR, Language, Grid Mode)
                    if (localAssets) {
                        if (localAssets.customMenuIcons && typeof localAssets.customMenuIcons === 'object') {
                            ProApp.saveCustomMenuIconsMap(localAssets.customMenuIcons);
                        }
                        if (typeof localAssets.myKhqrImg === 'string') {
                            if (localAssets.myKhqrImg.startsWith('data:image/')) {
                                ProApp.safeLocalSet('finance_my_khqr_img', localAssets.myKhqrImg);
                            } else {
                                localStorage.removeItem('finance_my_khqr_img');
                            }
                        }
                        if (localAssets.language === 'en' || localAssets.language === 'km') {
                            ProApp.state.language = localAssets.language;
                        }
                        if (localAssets.servicesGridMode === '1row' || localAssets.servicesGridMode === 'full') {
                            ProApp.state.servicesGridMode = localAssets.servicesGridMode;
                        }
                    }

                    // 💾 Persist EVERYTHING to localStorage so refresh/reopen keeps 100% of restored setup!
                    ProApp.safeLocalSet('finance_language', ProApp.state.language === 'en' ? 'en' : 'km');
                    ProApp.safeLocalSet('finance_services_grid_mode', ProApp.state.servicesGridMode === '1row' ? '1row' : 'full');
                    ProApp.safeLocalSet('finance_setup_done', '1');
                    ProApp.saveAppearanceToLocal();
                    ProApp.saveLocalCache();

                    // 🎨 Apply ALL visuals, language, theme, studio styles, icons, KHQR & lists immediately!
                    const rateEl = document.getElementById('exchangeRate');
                    if (rateEl) rateEl.value = ProApp.state.exchangeRate || 4100;
                    ProApp.applyLanguage();
                    ProApp.applyServicesGridMode();
                    ProApp.applyUiConfig();
                    ProApp.applyV13StudioStyles();
                    ProApp.applyThemeMenuIcons(ProApp.state.themeStyle || 'default');
                    ProApp.renderCustomKhqrPreview();
                    ProApp.renderAccountsList();
                    ProApp.renderCurrenciesList();
                    ProApp.renderCategoriesList();
                    ProApp.renderFilterAccounts();
                    ProApp.renderShortcuts();
                    ProApp.renderBudgetList();
                    ProApp.renderGoalList();
                    ProApp.renderDebtList();
                    ProApp.renderRecurringList();
                    ProApp.renderTontineList();
                    ProApp.renderShoppingList();
                    ProApp.renderTable();
                    ProApp.updateDashboard();
                    ProApp.syncSettingsModalFields();
                    ProApp.updateSyncUI();

                    // ☁️ Push restored data & config to Cloud so all devices stay synced
                    ProApp.manualCloudSync('push', true);
                    ProApp.playChimeSound();
                    ProApp.fireConfetti();
                    ProApp.showToast(`✅ Restore ១០០% ជោគជ័យ! (${ProApp.state.transactions.length} ប្រតិបត្តិការ + Theme + រូបរាង + មុខងារ)`, 'success', '', null, 5000);
                }
            } catch (err) {
                console.error('importFromJSON error:', err);
                ProApp.showToast('ឯកសារ JSON មិនត្រឹមត្រូវ!', 'error');
            }
            event.target.value = '';
        };
        reader.readAsText(file);
    },
    exportToExcel: async function() {
        const ok = await ProApp.ensureLib('xlsx');
        if (!ok) return;
        const isEn = ProApp.state.language === 'en';
        const expData = ProApp.state.transactions.map(t => isEn
            ? ({ 'Date': t.date, 'Category': t.cat, 'Description': t.desc, 'Account': t.acc, 'Currency': t.cur, 'Income': t.inc, 'Expense': t.exp })
            : ({ 'កាលបរិច្ឆេទ': t.date, 'ផ្នែក/ប្រភេទ': t.cat, 'ការពិពណ៌នា': t.desc, 'គណនី': t.acc, 'រូបិយប័ណ្ណ': t.cur, 'ចំណូល': t.inc, 'ចំណាយ': t.exp })
        );
        const ws = window.XLSX.utils.json_to_sheet(expData); const wb = window.XLSX.utils.book_new();
        window.XLSX.utils.book_append_sheet(wb, ws, isEn ? "Transactions" : "ទិន្នន័យ");
        window.XLSX.writeFile(wb, isEn ? `ProCloud_Transactions_${ProApp.getLocalDateStr()}.xlsx` : `បញ្ជីចំណូលចំណាយ_${ProApp.getLocalDateStr()}.xlsx`);
        ProApp.showToast(isEn ? 'Excel file exported!' : 'បានទាញយកឯកសារ Excel', 'success');
    },
    parseExcelDateCell: function(val) {
        if (!val) return ProApp.getLocalDateTimeISO();
        if (typeof val === 'number' && val > 20000 && val < 90000) {
            // Convert Excel serial date (days since 1899-12-30) cleanly
            const utcMs = Math.round((val - 25569) * 86400 * 1000);
            const d = new Date(utcMs);
            const y = d.getUTCFullYear();
            const m = String(d.getUTCMonth() + 1).padStart(2, '0');
            const day = String(d.getUTCDate()).padStart(2, '0');
            const hh = String(d.getUTCHours()).padStart(2, '0');
            const mm = String(d.getUTCMinutes()).padStart(2, '0');
            const ss = String(d.getUTCSeconds()).padStart(2, '0');
            return `${y}-${m}-${day}T${hh}:${mm}:${ss}`;
        }
        const s = String(val).trim();
        if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s + 'T00:00:00';
        if (/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}/.test(s)) return s.replace(' ', 'T').slice(0, 19);
        const parsed = new Date(s);
        return isNaN(parsed.getTime()) ? ProApp.getLocalDateTimeISO() : ProApp.getLocalDateTimeISO(parsed);
    },
    importData: async function(event) {
        const file = event.target.files[0]; if (!file) return;
        const ok = await ProApp.ensureLib('xlsx');
        if (!ok) { event.target.value = ''; return; }
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = window.XLSX.read(data, { type: 'array' });
                const rows = window.XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], { header: 1 });
                let start = (rows.length > 0 && isNaN(parseFloat(rows[0][5])) && isNaN(parseFloat(rows[0][6]))) ? 1 : 0;
                let importedCount = 0;
                const importTs = Date.now();
                for (let i = start; i < rows.length; i++) {
                    const r = rows[i]; if (!r || r.length === 0 || r.every(c => c === '' || c === null || c === undefined)) continue;
                    const cat = ProApp.resolveCanonicalCat(String(r[1] || 'ផ្សេងៗ').trim());
                    const acc = ProApp.resolveCanonicalAcc(String(r[3] || ProApp.state.accounts[0] || '🏦 ABA').trim());
                    const cur = String(r[4] || 'USD').trim() || 'USD';
                    if (cat && !ProApp.state.categories.includes(cat)) ProApp.state.categories.push(cat);
                    if (acc && !ProApp.state.accounts.includes(acc)) ProApp.state.accounts.push(acc);
                    if (cur && !ProApp.state.currencies.includes(cur)) ProApp.state.currencies.push(cur);
                    const newTx = {
                        id: ProApp.generateId(),
                        date: ProApp.parseExcelDateCell(r[0]),
                        cat: cat,
                        desc: String(r[2] || '').trim(),
                        acc: acc,
                        cur: cur,
                        inc: ProApp.parseSmartAmount(r[5]).amount || 0,
                        exp: ProApp.parseSmartAmount(r[6]).amount || 0,
                        updatedAt: importTs
                    };
                    ProApp.state.transactions.push(newTx);
                    importedCount++;
                }
                event.target.value = '';
                ProApp.saveLocalCache();
                ProApp.renderFilterAccounts(); ProApp.renderTable(); ProApp.updateDashboard();
                if (importedCount > 0) {
                    ProApp.manualCloudSync('push', true);
                    ProApp.showToast(`✅ បាននាំចូល ${importedCount} ជួរពី Excel & Sync ឡើង Cloud រួចរាល់!`, 'success');
                } else {
                    ProApp.showToast('រកមិនឃើញទិន្នន័យក្នុងឯកសារ Excel ទេ', 'info');
                }
            } catch (err) {
                console.error('Excel Import Error:', err);
                ProApp.showToast('❌ មានបញ្ហាក្នុងការអានឯកសារ Excel', 'error');
            }
        };
        reader.readAsArrayBuffer(file);
    },

    // 👆 ATTACH SWIPE-TO-ACTION GESTURES ON MOBILE CARD
    attachSwipeHandlers: function(cardEl, txId) {
        let startX = 0, startY = 0, currentX = 0, isDragging = false, didSwipe = false, isHorizontalLocked = false;
        cardEl.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            currentX = 0; isDragging = true; didSwipe = false; isHorizontalLocked = false;
            cardEl.classList.add('swiping');
        }, { passive: true });

        cardEl.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            const diffX = e.touches[0].clientX - startX;
            const diffY = e.touches[0].clientY - startY;
            if (!isHorizontalLocked) {
                if (Math.abs(diffY) > Math.abs(diffX) && Math.abs(diffY) > 10) {
                    isDragging = false;
                    cardEl.classList.remove('swiping');
                    cardEl.style.transform = 'translateX(0px)';
                    return;
                }
                if (Math.abs(diffX) > 15 && Math.abs(diffX) > Math.abs(diffY)) {
                    isHorizontalLocked = true;
                }
            }
            if (isHorizontalLocked) {
                didSwipe = true;
                currentX = Math.max(-110, Math.min(110, diffX));
                cardEl.style.transform = `translateX(${currentX}px)`;
            }
        }, { passive: true });

        cardEl.addEventListener('touchend', () => {
            if (!isDragging) return;
            isDragging = false;
            cardEl.classList.remove('swiping');
            cardEl.style.transform = 'translateX(0px)';
            if (currentX > 75) {
                ProApp.vibrate(25);
                ProApp.openMobileEditModal(txId);
            } else if (currentX < -75) {
                ProApp.vibrate(25);
                ProApp.confirmDelete(txId);
            }
        });

        cardEl.addEventListener('click', (e) => {
            if (didSwipe) { e.preventDefault(); e.stopPropagation(); didSwipe = false; return; }
            ProApp.openMobileActionSheet(txId);
        });
    },

    // 📊 EXCEL-STYLE SORT & FILTER ENGINE
    excelColumnsMeta: {
        date: { label: 'កាលបរិច្ឆេទ', type: 'date', ascLabel: 'ចាស់ → ថ្មី (Oldest to Newest)', descLabel: 'ថ្មី → ចាស់ (Newest to Oldest)' },
        cat:  { label: 'ប្រភេទ', type: 'text', ascLabel: 'Sort A to Z (ក → អ)', descLabel: 'Sort Z to A (អ → ក)' },
        desc: { label: 'ការពិពណ៌នា', type: 'text', ascLabel: 'Sort A to Z (ក → អ)', descLabel: 'Sort Z to A (អ → ក)' },
        acc:  { label: 'គណនី', type: 'text', ascLabel: 'Sort A to Z (ក → អ)', descLabel: 'Sort Z to A (អ → ក)' },
        cur:  { label: 'ខ្នាត', type: 'text', ascLabel: 'Sort A to Z', descLabel: 'Sort Z to A' },
        inc:  { label: 'ចំណូល', type: 'number', ascLabel: 'តូច → ធំ (Smallest to Largest)', descLabel: 'ធំ → តូច (Largest to Smallest)' },
        exp:  { label: 'ចំណាយ', type: 'number', ascLabel: 'តូច → ធំ (Smallest to Largest)', descLabel: 'ធំ → តូច (Largest to Smallest)' }
    },
    escapeHtml: function(str) {
        return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    },
    getTxColValue: function(tx, col) {
        if (!tx) return '';
        if (col === 'date') return (tx.date || '').split('T')[0] || '';
        if (col === 'inc') return Number(tx.inc) || 0;
        if (col === 'exp') return Number(tx.exp) || 0;
        return String(tx[col] ?? '').trim();
    },
    getTxColDisplay: function(tx, col) {
        if (col === 'inc' || col === 'exp') {
            const num = Number(tx[col]) || 0;
            return num === 0 ? '0' : ProApp.formatMoney(num, tx.cur);
        }
        const v = ProApp.getTxColValue(tx, col);
        return v === '' ? '(ទទេ / Blanks)' : v;
    },
    getBaseFilteredTransactions: function() {
        const searchQ = (document.getElementById('searchInput')?.value || '').toLowerCase();
        const filterAcc = document.getElementById('filterAccount')?.value || 'ALL';
        const filterDate = document.getElementById('filterDatePeriod')?.value || 'TODAY';
        const filterType = document.getElementById('filterTxType')?.value || 'ALL';

        const now = new Date();
        const todayStr = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().split('T')[0];
        const yesterday = new Date(now); yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = new Date(yesterday.getTime() - yesterday.getTimezoneOffset() * 60000).toISOString().split('T')[0];
        const startOfWeek = new Date(now); startOfWeek.setDate(now.getDate() - now.getDay());
        const startOfWeekStr = new Date(startOfWeek.getTime() - startOfWeek.getTimezoneOffset() * 60000).toISOString().split('T')[0];
        const startOfMonthStr = todayStr.substring(0, 7);
        const startDTVal = document.getElementById('filterStartDateTime')?.value || '';
        const endDTVal = document.getElementById('filterEndDateTime')?.value || '';

        return (ProApp.state.transactions || []).filter(tx => {
            if (!tx || !tx.date) return false;
            const txDateOnly = tx.date.split('T')[0];
            const txFullDT = tx.date.length === 10 ? tx.date + 'T00:00:00' : tx.date;
            if (filterAcc !== 'ALL' && tx.acc !== filterAcc) return false;
            if (filterType === 'INC' && !(tx.inc > 0)) return false;
            if (filterType === 'EXP' && !(tx.exp > 0)) return false;
            if (filterDate === 'TODAY' && txDateOnly !== todayStr) return false;
            if (filterDate === 'YESTERDAY' && txDateOnly !== yesterdayStr) return false;
            if (filterDate === 'THIS_WEEK' && txDateOnly < startOfWeekStr) return false;
            if (filterDate === 'THIS_MONTH' && !txDateOnly.startsWith(startOfMonthStr)) return false;
            if (filterDate === 'CUSTOM_DATETIME') {
                if (startDTVal && txFullDT < startDTVal) return false;
                if (endDTVal && txFullDT > endDTVal) return false;
            }
            const matchStr = `${tx.cat || ''} ${tx.desc || ''} ${tx.acc || ''} ${tx.cur || ''}`.toLowerCase();
            if (searchQ && !matchStr.includes(searchQ)) return false;
            return true;
        });
    },
    matchesExcelColumnFilters: function(tx, ignoreCol = null) {
        const filters = ProApp.excelColumnFilters || {};
        for (const col of Object.keys(filters)) {
            if (col === ignoreCol) continue;
            const f = filters[col];
            if (!f) continue;
            const rawVal = ProApp.getTxColValue(tx, col);
            if (f.values instanceof Set) {
                if (!f.values.has(String(rawVal))) return false;
            }
            if (col === 'inc' || col === 'exp') {
                const num = Number(rawVal) || 0;
                if (f.min !== null && f.min !== undefined && num < f.min) return false;
                if (f.max !== null && f.max !== undefined && num > f.max) return false;
            }
        }
        return true;
    },
    compareTxByLevels: function(a, b) {
        const levels = (ProApp.excelSortLevels && ProApp.excelSortLevels.length) ? ProApp.excelSortLevels : [{ col: 'date', dir: 'desc' }];
        for (const lvl of levels) {
            const col = lvl.col;
            const dirMul = lvl.dir === 'asc' ? 1 : -1;
            let cmp = 0;
            if (col === 'inc' || col === 'exp') {
                cmp = (Number(a[col]) || 0) - (Number(b[col]) || 0);
            } else if (col === 'date') {
                cmp = String(a.date || '').localeCompare(String(b.date || ''));
            } else {
                cmp = String(a[col] || '').localeCompare(String(b[col] || ''), 'km', { numeric: true, sensitivity: 'base' });
            }
            if (cmp !== 0) return cmp * dirMul;
        }
        return 0;
    },
    closeAllExcelMenus: function() {
        document.getElementById('excelToolbarMenu')?.classList.add('hidden');
        document.getElementById('excelFilterPopover')?.classList.add('hidden');
        document.getElementById('dataToolsMenu')?.classList.add('hidden');
    },
    toggleDataToolsMenu: function(e) {
        if (e) e.stopPropagation();
        const menu = document.getElementById('dataToolsMenu');
        const btn = document.getElementById('dataToolsBtn');
        if (!menu || !btn) return;
        const isOpen = !menu.classList.contains('hidden');
        ProApp.closeAllExcelMenus();
        if (isOpen) return;
        const rect = btn.getBoundingClientRect();
        menu.classList.remove('hidden');
        const mw = menu.offsetWidth || 224;
        const mh = menu.offsetHeight || 220;
        const left = Math.max(8, Math.min(rect.right - mw, window.innerWidth - mw - 8));
        const top = (rect.bottom + mh + 8 > window.innerHeight) ? Math.max(8, rect.top - mh - 6) : rect.bottom + 6;
        menu.style.left = left + 'px';
        menu.style.top = top + 'px';
    },
    toggleExcelToolbarMenu: function(e) {
        if (e) e.stopPropagation();
        const menu = document.getElementById('excelToolbarMenu');
        const btn = document.getElementById('excelSortFilterBtn');
        if (!menu || !btn) return;
        const isOpen = !menu.classList.contains('hidden');
        ProApp.closeAllExcelMenus();
        if (isOpen) return;

        const primarySort = (ProApp.excelSortLevels && ProApp.excelSortLevels[0]) ? ProApp.excelSortLevels[0] : { col: 'date', dir: 'desc' };
        const colMeta = ProApp.excelColumnsMeta[primarySort.col] || ProApp.excelColumnsMeta.date;
        const lbl = document.getElementById('excelMenuColLabel');
        if (lbl) lbl.textContent = colMeta.label;

        const hasAnyFilter = ProApp.getActiveExcelFilterCount() > 0;
        const clearBtn = document.getElementById('btnExcelMenuClear');
        if (clearBtn) clearBtn.disabled = !hasAnyFilter;

        const chk = document.getElementById('excelFilterToggleCheck');
        if (chk) chk.classList.toggle('hidden', !ProApp.excelFilterEnabled);

        const rect = btn.getBoundingClientRect();
        menu.classList.remove('hidden');
        const mw = menu.offsetWidth || 240;
        const mh = menu.offsetHeight || 260;
        const left = Math.max(8, Math.min(rect.left, window.innerWidth - mw - 8));
        const top = (rect.bottom + mh + 8 > window.innerHeight) ? Math.max(8, rect.top - mh - 6) : rect.bottom + 6;
        menu.style.left = left + 'px';
        menu.style.top = top + 'px';
    },
    excelQuickSort: function(dir) {
        const col = (ProApp.excelSortLevels && ProApp.excelSortLevels[0]) ? ProApp.excelSortLevels[0].col : 'date';
        ProApp.excelSortLevels = [{ col: col, dir: dir }];
        ProApp.closeAllExcelMenus();
        ProApp.renderTable();
        const meta = ProApp.excelColumnsMeta[col] || { label: col };
        ProApp.showToast(`📊 បានតម្រៀប «${meta.label}» (${dir === 'asc' ? 'A → Z' : 'Z → A'})`, 'success');
    },
    toggleColumnSort: function(col) {
        ProApp.vibrate(10);
        const cur = ProApp.excelSortLevels && ProApp.excelSortLevels[0];
        const nextDir = (cur && cur.col === col && cur.dir === 'asc') ? 'desc' : 'asc';
        ProApp.excelSortLevels = [{ col: col, dir: nextDir }];
        ProApp.renderTable();
    },
    toggleExcelFilterButtons: function() {
        ProApp.excelFilterEnabled = !ProApp.excelFilterEnabled;
        const tbl = document.getElementById('mainTable');
        if (tbl) tbl.classList.toggle('excel-filters-hidden', !ProApp.excelFilterEnabled);
        if (!ProApp.excelFilterEnabled) {
            ProApp.excelColumnFilters = {};
            ProApp.renderTable();
            ProApp.showToast('បានបិទតម្រងជួរឈរ (Filter Off)', 'info');
        } else {
            ProApp.showToast('បានបើកតម្រងជួរឈរ (Filter On)', 'success');
        }
        ProApp.closeAllExcelMenus();
    },
    reapplyExcelFilters: function() {
        ProApp.closeAllExcelMenus();
        ProApp.renderTable();
        ProApp.showToast('🔄 បានអនុវត្តតម្រៀប & តម្រងឡើងវិញ!', 'success');
    },
    getActiveExcelFilterCount: function() {
        let cnt = Object.keys(ProApp.excelColumnFilters || {}).length;
        const isCustomSort = ProApp.excelSortLevels.length > 1 || (ProApp.excelSortLevels[0] && (ProApp.excelSortLevels[0].col !== 'date' || ProApp.excelSortLevels[0].dir !== 'desc'));
        if (isCustomSort) cnt += 1;
        return cnt;
    },
    clearAllExcelFilters: function() {
        ProApp.excelColumnFilters = {};
        ProApp.excelSortLevels = [{ col: 'date', dir: 'desc' }];
        ProApp.renderTable();
        ProApp.showToast('🧹 បានសម្អាតតម្រង & លំដាប់តម្រៀបទាំងអស់!', 'info');
    },
    removeColumnFilter: function(col) {
        delete ProApp.excelColumnFilters[col];
        ProApp.renderTable();
    },
    openColumnFilterMenu: function(e, col) {
        if (e) e.stopPropagation();
        const pop = document.getElementById('excelFilterPopover');
        if (!pop) return;
        const isSameOpen = !pop.classList.contains('hidden') && ProApp.excelActiveCol === col;
        ProApp.closeAllExcelMenus();
        if (isSameOpen) return;

        ProApp.excelActiveCol = col;
        const meta = ProApp.excelColumnsMeta[col] || { label: col, type: 'text', ascLabel: 'Sort A to Z', descLabel: 'Sort Z to A' };
        document.getElementById('efpTitle').textContent = `តម្រង៖ ${meta.label}`;
        document.getElementById('efpSortAscLabel').textContent = meta.ascLabel;
        document.getElementById('efpSortDescLabel').textContent = meta.descLabel;
        document.getElementById('efpClearColLabel').textContent = `សម្អាតតម្រង «${meta.label}»`;

        const existingFilter = ProApp.excelColumnFilters[col];
        const clearBtn = document.getElementById('efpClearColBtn');
        if (clearBtn) clearBtn.disabled = !existingFilter;

        // Show/hide Number Filter box
        const numBox = document.getElementById('efpNumFilterBox');
        const minInp = document.getElementById('efpNumMin');
        const maxInp = document.getElementById('efpNumMax');
        if (meta.type === 'number') {
            numBox?.classList.remove('hidden');
            if (minInp) minInp.value = (existingFilter && existingFilter.min !== null && existingFilter.min !== undefined) ? existingFilter.min : '';
            if (maxInp) maxInp.value = (existingFilter && existingFilter.max !== null && existingFilter.max !== undefined) ? existingFilter.max : '';
        } else {
            numBox?.classList.add('hidden');
        }

        // Collect unique values from base-filtered rows (ignoring this column's own filter, like Excel!)
        const baseRows = ProApp.getBaseFilteredTransactions().filter(tx => ProApp.matchesExcelColumnFilters(tx, col));
        const counts = new Map();
        const displayMap = new Map();
        baseRows.forEach(tx => {
            const rawKey = String(ProApp.getTxColValue(tx, col));
            counts.set(rawKey, (counts.get(rawKey) || 0) + 1);
            if (!displayMap.has(rawKey)) displayMap.set(rawKey, ProApp.getTxColDisplay(tx, col));
        });

        const sortedKeys = Array.from(counts.keys()).sort((a, b) => {
            if (meta.type === 'number') return (parseFloat(a) || 0) - (parseFloat(b) || 0);
            if (meta.type === 'date') return b.localeCompare(a);
            return a.localeCompare(b, 'km', { numeric: true, sensitivity: 'base' });
        });

        const listEl = document.getElementById('efpValuesList');
        const searchInp = document.getElementById('efpSearchInput');
        if (searchInp) searchInp.value = '';

        if (sortedKeys.length === 0) {
            listEl.innerHTML = `<div class="text-center py-3 text-[11px] text-slate-400">គ្មានទិន្នន័យ</div>`;
        } else {
            listEl.innerHTML = sortedKeys.map(k => {
                const isChecked = !(existingFilter && existingFilter.values instanceof Set) || existingFilter.values.has(k);
                const disp = ProApp.escapeHtml(displayMap.get(k));
                const safeKey = ProApp.escapeHtml(k);
                return `
                    <label class="efp-val-row flex items-center justify-between gap-2 px-1.5 py-1 rounded-lg hover:bg-white/70 dark:hover:bg-white/5 cursor-pointer text-xs" data-search="${disp.toLowerCase()} ${safeKey.toLowerCase()}">
                        <span class="flex items-center gap-2 min-w-0">
                            <input type="checkbox" class="efp-val-chk w-3.5 h-3.5 rounded accent-blue-600 shrink-0" value="${safeKey}" ${isChecked ? 'checked' : ''} onchange="ProApp.syncSelectAllCheckbox()">
                            <span class="truncate font-medium">${disp}</span>
                        </span>
                        <span class="text-[10px] text-slate-400 font-mono shrink-0">(${counts.get(k)})</span>
                    </label>`;
            }).join('');
        }
        ProApp.syncSelectAllCheckbox();

        // Position popover anchored cleanly under the clicked button
        const targetRect = e.currentTarget.getBoundingClientRect();
        pop.classList.remove('hidden');
        const pw = pop.offsetWidth || 288;
        const ph = pop.offsetHeight || 360;
        const left = Math.max(8, Math.min(targetRect.right - pw, window.innerWidth - pw - 8));
        const top = (targetRect.bottom + ph + 8 > window.innerHeight) ? Math.max(8, targetRect.top - ph - 6) : targetRect.bottom + 6;
        pop.style.left = left + 'px';
        pop.style.top = top + 'px';
    },
    closeColumnFilterMenu: function() {
        document.getElementById('excelFilterPopover')?.classList.add('hidden');
        ProApp.excelActiveCol = null;
    },
    filterPopoverChecklist: function() {
        const q = (document.getElementById('efpSearchInput')?.value || '').toLowerCase().trim();
        document.querySelectorAll('#efpValuesList .efp-val-row').forEach(row => {
            const hay = row.getAttribute('data-search') || '';
            row.classList.toggle('hidden', !!q && !hay.includes(q));
        });
        ProApp.syncSelectAllCheckbox();
    },
    toggleSelectAllPopover: function(checked) {
        document.querySelectorAll('#efpValuesList .efp-val-row:not(.hidden) .efp-val-chk').forEach(chk => {
            chk.checked = checked;
        });
    },
    syncSelectAllCheckbox: function() {
        const allChks = Array.from(document.querySelectorAll('#efpValuesList .efp-val-row:not(.hidden) .efp-val-chk'));
        const selAll = document.getElementById('efpSelectAll');
        if (!selAll) return;
        if (allChks.length === 0) { selAll.checked = false; selAll.indeterminate = false; return; }
        const checkedCnt = allChks.filter(c => c.checked).length;
        selAll.checked = checkedCnt === allChks.length;
        selAll.indeterminate = checkedCnt > 0 && checkedCnt < allChks.length;
    },
    setNumFilterGreaterZero: function() {
        const minInp = document.getElementById('efpNumMin');
        const maxInp = document.getElementById('efpNumMax');
        if (minInp) minInp.value = '0.01';
        if (maxInp) maxInp.value = '';
    },
    applyColumnSortFromMenu: function(dir) {
        const col = ProApp.excelActiveCol; if (!col) return;
        ProApp.excelSortLevels = [{ col: col, dir: dir }];
        ProApp.closeColumnFilterMenu();
        ProApp.renderTable();
    },
    clearSingleColumnFilter: function() {
        const col = ProApp.excelActiveCol; if (!col) return;
        delete ProApp.excelColumnFilters[col];
        ProApp.closeColumnFilterMenu();
        ProApp.renderTable();
    },
    applyColumnFilterMenu: function() {
        const col = ProApp.excelActiveCol; if (!col) return;
        const meta = ProApp.excelColumnsMeta[col] || { type: 'text' };
        const allChks = Array.from(document.querySelectorAll('#efpValuesList .efp-val-chk'));
        const checkedVals = new Set(allChks.filter(c => c.checked).map(c => c.value));
        const isAllSelected = checkedVals.size === allChks.length;

        let minVal = null, maxVal = null;
        if (meta.type === 'number') {
            const rawMin = document.getElementById('efpNumMin')?.value;
            const rawMax = document.getElementById('efpNumMax')?.value;
            if (rawMin !== '' && rawMin !== undefined) minVal = parseFloat(rawMin);
            if (rawMax !== '' && rawMax !== undefined) maxVal = parseFloat(rawMax);
        }

        if (isAllSelected && minVal === null && maxVal === null) {
            delete ProApp.excelColumnFilters[col];
        } else {
            ProApp.excelColumnFilters[col] = {
                values: isAllSelected ? null : checkedVals,
                min: minVal,
                max: maxVal
            };
        }
        ProApp.closeColumnFilterMenu();
        ProApp.renderTable();
    },

    // 📊 EXCEL CUSTOM SORT MODAL (MULTI-LEVEL)
    openCustomSortModal: function() {
        ProApp.closeAllExcelMenus();
        ProApp.excelDraftSortLevels = (ProApp.excelSortLevels && ProApp.excelSortLevels.length)
            ? ProApp.excelSortLevels.map(l => ({ ...l }))
            : [{ col: 'date', dir: 'desc' }];
        ProApp.renderCustomSortLevels();
        document.getElementById('customSortModal')?.classList.remove('hidden');
    },
    closeCustomSortModal: function() {
        document.getElementById('customSortModal')?.classList.add('hidden');
    },
    addCustomSortLevel: function() {
        const used = new Set(ProApp.excelDraftSortLevels.map(l => l.col));
        const allCols = Object.keys(ProApp.excelColumnsMeta);
        const nextCol = allCols.find(c => !used.has(c)) || 'cat';
        ProApp.excelDraftSortLevels.push({ col: nextCol, dir: 'asc' });
        ProApp.renderCustomSortLevels();
    },
    removeCustomSortLevel: function(idx) {
        if (ProApp.excelDraftSortLevels.length <= 1) return;
        ProApp.excelDraftSortLevels.splice(idx, 1);
        ProApp.renderCustomSortLevels();
    },
    updateCustomSortLevel: function(idx, key, val) {
        if (ProApp.excelDraftSortLevels[idx]) {
            ProApp.excelDraftSortLevels[idx][key] = val;
            if (key === 'col') ProApp.renderCustomSortLevels();
        }
    },
    renderCustomSortLevels: function() {
        const c = document.getElementById('customSortLevelsContainer'); if (!c) return;
        const cols = Object.keys(ProApp.excelColumnsMeta);
        c.innerHTML = ProApp.excelDraftSortLevels.map((lvl, i) => {
            const meta = ProApp.excelColumnsMeta[lvl.col] || ProApp.excelColumnsMeta.date;
            const colOpts = cols.map(ck => `<option value="${ck}" ${lvl.col === ck ? 'selected' : ''}>${ProApp.excelColumnsMeta[ck].label}</option>`).join('');
            return `
                <div class="flex items-center gap-2 p-2.5 glass-input rounded-xl">
                    <span class="text-[10px] font-black text-slate-400 w-14 shrink-0">${i === 0 ? 'Sort by' : 'Then by'}</span>
                    <select onchange="ProApp.updateCustomSortLevel(${i}, 'col', this.value)" class="flex-1 min-w-0 bg-transparent text-xs font-bold outline-none cursor-pointer">${colOpts}</select>
                    <select onchange="ProApp.updateCustomSortLevel(${i}, 'dir', this.value)" class="w-32 bg-transparent text-[11px] font-bold text-blue-600 dark:text-amber-400 outline-none cursor-pointer">
                        <option value="asc" ${lvl.dir === 'asc' ? 'selected' : ''}>${meta.type === 'number' ? 'តូច → ធំ' : (meta.type === 'date' ? 'ចាស់ → ថ្មី' : 'A → Z')}</option>
                        <option value="desc" ${lvl.dir === 'desc' ? 'selected' : ''}>${meta.type === 'number' ? 'ធំ → តូច' : (meta.type === 'date' ? 'ថ្មី → ចាស់' : 'Z → A')}</option>
                    </select>
                    <button type="button" onclick="ProApp.removeCustomSortLevel(${i})" ${ProApp.excelDraftSortLevels.length <= 1 ? 'disabled class="opacity-25 text-slate-400 p-1"' : 'class="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"'}><i class="fa-solid fa-xmark text-xs"></i></button>
                </div>`;
        }).join('');
    },
    resetCustomSort: function() {
        ProApp.excelSortLevels = [{ col: 'date', dir: 'desc' }];
        ProApp.closeCustomSortModal();
        ProApp.renderTable();
        ProApp.showToast('បានត្រឡប់ទៅលំដាប់លំនាំដើម', 'info');
    },
    applyCustomSort: function() {
        ProApp.excelSortLevels = ProApp.excelDraftSortLevels.length ? ProApp.excelDraftSortLevels.map(l => ({ ...l })) : [{ col: 'date', dir: 'desc' }];
        ProApp.closeCustomSortModal();
        ProApp.renderTable();
        ProApp.showToast('📊 បានតម្រៀបទិន្នន័យតាមជម្រើសជោគជ័យ!', 'success');
    },
    updateExcelHeaderIndicators: function(renderedCount, totalBaseCount) {
        const cols = Object.keys(ProApp.excelColumnsMeta);
        const primarySort = ProApp.excelSortLevels && ProApp.excelSortLevels[0];

        cols.forEach(col => {
            const icon = document.getElementById('sortIcon-' + col);
            const fbtn = document.getElementById('filterBtn-' + col);
            if (icon) {
                if (primarySort && primarySort.col === col) {
                    icon.className = `fa-solid ${primarySort.dir === 'asc' ? 'fa-arrow-up' : 'fa-arrow-down'} text-[9px] text-blue-600 dark:text-amber-400`;
                } else {
                    icon.className = 'fa-solid text-[9px] hidden';
                }
            }
            if (fbtn) {
                const isFiltered = !!ProApp.excelColumnFilters[col];
                fbtn.classList.toggle('active', isFiltered);
                fbtn.innerHTML = isFiltered ? '<i class="fa-solid fa-filter"></i>' : '<i class="fa-solid fa-caret-down"></i>';
            }
        });

        const activeCnt = ProApp.getActiveExcelFilterCount();
        const badge = document.getElementById('excelActiveFilterCount');
        if (badge) {
            badge.textContent = activeCnt;
            badge.classList.toggle('hidden', activeCnt === 0);
        }

        const bar = document.getElementById('excelActiveFilterBar');
        const chipsEl = document.getElementById('excelFilterChips');
        const rowInfo = document.getElementById('excelRowCountInfo');
        if (bar && chipsEl) {
            if (activeCnt === 0) {
                bar.classList.add('hidden');
            } else {
                bar.classList.remove('hidden');
                let chipsHtml = '';
                const isCustomSort = ProApp.excelSortLevels.length > 1 || (primarySort && (primarySort.col !== 'date' || primarySort.dir !== 'desc'));
                if (isCustomSort) {
                    const sortText = ProApp.excelSortLevels.map(l => `${ProApp.excelColumnsMeta[l.col]?.label || l.col} (${l.dir === 'asc' ? '↑' : '↓'})`).join(' → ');
                    chipsHtml += `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-[10px] font-bold"><i class="fa-solid fa-arrow-up-wide-short"></i> ${ProApp.escapeHtml(sortText)}</span>`;
                }
                Object.keys(ProApp.excelColumnFilters).forEach(col => {
                    const f = ProApp.excelColumnFilters[col];
                    const meta = ProApp.excelColumnsMeta[col] || { label: col };
                    let detail = '';
                    if (f.values instanceof Set) detail = `${f.values.size} ជម្រើស`;
                    if (f.min !== null && f.min !== undefined) detail += (detail ? ', ' : '') + `≥${f.min}`;
                    if (f.max !== null && f.max !== undefined) detail += (detail ? ', ' : '') + `≤${f.max}`;
                    chipsHtml += `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-[10px] font-bold"><i class="fa-solid fa-filter text-[9px]"></i> ${meta.label}: ${ProApp.escapeHtml(detail)} <button type="button" onclick="ProApp.removeColumnFilter('${col}')" class="hover:text-rose-500 ml-0.5 cursor-pointer">&times;</button></span>`;
                });
                chipsEl.innerHTML = chipsHtml;
                if (rowInfo) rowInfo.textContent = `${renderedCount} / ${totalBaseCount} ជួរ`;
            }
        }
    },

    // ☑️ BULK SELECT & BULK ACTIONS
    toggleMobileBulkMode: function() {
        ProApp.mobileBulkMode = !ProApp.mobileBulkMode;
        if (!ProApp.mobileBulkMode) ProApp.selectedTxIds.clear();
        const btn = document.getElementById('btnMobileBulkToggle');
        if (btn) {
            btn.classList.toggle('bg-blue-600', ProApp.mobileBulkMode);
            btn.classList.toggle('text-white', ProApp.mobileBulkMode);
        }
        ProApp.updateBulkBarUI();
        ProApp.renderTable();
    },
    toggleBulkSelectRow: function(txId, checked) {
        if (checked) ProApp.selectedTxIds.add(txId);
        else ProApp.selectedTxIds.delete(txId);
        ProApp.updateBulkBarUI();
    },
    toggleBulkSelectAll: function(checked) {
        document.querySelectorAll('.bulk-row-chk').forEach(chk => {
            chk.checked = checked;
            const id = chk.getAttribute('data-tx-id');
            if (id) {
                if (checked) ProApp.selectedTxIds.add(id);
                else ProApp.selectedTxIds.delete(id);
            }
        });
        ProApp.updateBulkBarUI();
    },
    clearBulkSelection: function() {
        ProApp.selectedTxIds.clear();
        ProApp.mobileBulkMode = false;
        const btn = document.getElementById('btnMobileBulkToggle');
        if (btn) btn.classList.remove('bg-blue-600', 'text-white');
        const allChk = document.getElementById('bulkSelectAllChk');
        if (allChk) allChk.checked = false;
        ProApp.updateBulkBarUI();
        ProApp.renderTable();
    },
    updateBulkBarUI: function() {
        const bar = document.getElementById('bulkActionBar');
        const cntEl = document.getElementById('bulkSelectedCount');
        const cnt = ProApp.selectedTxIds.size;
        if (bar) bar.classList.toggle('hidden', cnt === 0);
        if (cntEl) cntEl.textContent = `${cnt} ជួរ`;
        if (cnt > 0) {
            const catSel = document.getElementById('bulkCatSelect');
            const accSel = document.getElementById('bulkAccSelect');
            if (catSel && catSel.options.length !== ProApp.state.categories.length) {
                catSel.innerHTML = ProApp.state.categories.map(c => `<option value="${ProApp.escapeHtml(c)}">${ProApp.escapeHtml(c)}</option>`).join('');
            }
            if (accSel && accSel.options.length !== ProApp.state.accounts.length) {
                accSel.innerHTML = ProApp.state.accounts.map(a => `<option value="${ProApp.escapeHtml(a)}">${ProApp.escapeHtml(a)}</option>`).join('');
            }
        }
    },
    applyBulkCategory: function() {
        const newCat = document.getElementById('bulkCatSelect')?.value;
        if (!newCat || ProApp.selectedTxIds.size === 0) return;
        let count = 0;
        ProApp.state.transactions.forEach(tx => {
            if (ProApp.selectedTxIds.has(tx.id)) { tx.cat = newCat; count++; }
        });
        ProApp.saveLocalCache();
        ProApp.manualCloudSync('push', true);
        ProApp.clearBulkSelection();
        ProApp.showToast(`✅ បានប្តូរប្រភេទ ${count} ជួរទៅ «${newCat}»!`, 'success');
    },
    applyBulkAccount: function() {
        const newAcc = document.getElementById('bulkAccSelect')?.value;
        if (!newAcc || ProApp.selectedTxIds.size === 0) return;
        let count = 0;
        ProApp.state.transactions.forEach(tx => {
            if (ProApp.selectedTxIds.has(tx.id)) { tx.acc = newAcc; count++; }
        });
        ProApp.saveLocalCache();
        ProApp.manualCloudSync('push', true);
        ProApp.clearBulkSelection();
        ProApp.showToast(`✅ បានប្តូរគណនី ${count} ជួរទៅ «${newAcc}»!`, 'success');
    },
    executeBulkDelete: function() {
        if (ProApp.selectedTxIds.size === 0) return;
        const toDeleteIds = new Set(ProApp.selectedTxIds);
        // Also include paired transfer/exchange rows cleanly
        ProApp.state.transactions.forEach(tx => {
            if (toDeleteIds.has(tx.id) && tx.pairId) {
                ProApp.state.transactions.forEach(p => { if (p.pairId === tx.pairId) toDeleteIds.add(p.id); });
            }
        });
        const deletedRows = ProApp.state.transactions.filter(tx => toDeleteIds.has(tx.id));
        ProApp.lastDeletedBatch = deletedRows;
        ProApp.recordDeletedTxIds(Array.from(toDeleteIds));
        ProApp.reconcileDebtOnTxChange(deletedRows, -1);
        ProApp.state.transactions = ProApp.state.transactions.filter(tx => !toDeleteIds.has(tx.id));
        ProApp.saveLocalCache();
        const lKey = ProApp.state.licenseKey || localStorage.getItem('finance_client_license_key');
        if (lKey && window.firebaseDb && window.firebaseRef && window.firebaseRemove) {
            const ops = Array.from(toDeleteIds).map(id => window.firebaseRemove(window.firebaseRef(window.firebaseDb, ProApp.getCloudPath('transactions/' + id))));
            if (window.firebaseSet) ops.push(window.firebaseSet(window.firebaseRef(window.firebaseDb, ProApp.getCloudPath('deletedTxIds')), ProApp.state.deletedTxIds));
            Promise.all(ops).then(() => ProApp.clearPendingSync()).catch(() => ProApp.markPendingSync());
        } else { ProApp.markPendingSync(); }
        ProApp.clearBulkSelection();
        ProApp.updateDashboard();
        ProApp.showToast(`🗑️ បានលុប ${deletedRows.length} ជួរ`, 'info', '↩️ ត្រឡប់វិញ', () => ProApp.undoLastDelete(), 6000);
    },
    undoLastDelete: function() {
        if (!Array.isArray(ProApp.lastDeletedBatch) || ProApp.lastDeletedBatch.length === 0) return;
        const batch = [...ProApp.lastDeletedBatch];
        ProApp.lastDeletedBatch = null;
        batch.forEach(tx => {
            if (ProApp.state.deletedTxIds && ProApp.state.deletedTxIds[tx.id]) {
                delete ProApp.state.deletedTxIds[tx.id];
            }
            if (!ProApp.state.transactions.some(t => t.id === tx.id)) {
                ProApp.state.transactions.push(tx);
            }
        });
        ProApp.reconcileDebtOnTxChange(batch, 1);
        ProApp.saveLocalCache();
        ProApp.renderTable();
        ProApp.updateDashboard();
        const restoreOps = batch.map(tx => ProApp.writeCloudNode('transactions/' + tx.id, tx));
        restoreOps.push(ProApp.writeCloudNode('deletedTxIds', ProApp.state.deletedTxIds || {}));
        Promise.all(restoreOps).then(() => {
            ProApp.showToast(`↩️ បានស្តារទិន្នន័យ ${batch.length} ជួរត្រឡប់មកវិញ!`, 'success');
        });
    },
    loadMoreRows: function(addCount) {
        ProApp.displayLimit = Math.min(999999, (ProApp.displayLimit || 60) + addCount);
        ProApp.renderTable();
    },

    // ➕ MAIN TABLE & MOBILE SWIPE CARDS RENDERING (DocumentFragment + Smart Pagination + Bulk Select + Photo Icon)
    renderTable: function() {
        const tbody = document.getElementById('tableBody');
        const mobileContainer = document.getElementById('mobileCardsContainer');
        if (!tbody || !mobileContainer) return;

        const deskFrag = document.createDocumentFragment();
        const mobFrag = document.createDocumentFragment();

        let totals = {};
        ProApp.state.currencies.forEach(c => totals[c] = { in: 0, out: 0 });

        let summaryIncUSD = 0, summaryExpUSD = 0;
        ProApp.renderTxTagsBar();
        const baseRows = ProApp.getBaseFilteredTransactions();
        const tagRows = ProApp.activeTxTag
            ? baseRows.filter(tx => ProApp.extractTags((tx.desc || '') + ' ' + (tx.cat || '')).includes(ProApp.activeTxTag))
            : baseRows;
        const filteredRows = tagRows.filter(tx => ProApp.matchesExcelColumnFilters(tx, null));
        const sortedTx = [...filteredRows].sort((a, b) => ProApp.compareTxByLevels(a, b));

        // Totals ALWAYS compute across 100% of filtered rows (even paginated ones!)
        sortedTx.forEach(tx => {
            if (!ProApp.isInternalMovement(tx)) {
                summaryIncUSD += ProApp.toUSD(tx.inc, tx.cur);
                summaryExpUSD += ProApp.toUSD(tx.exp, tx.cur);
            }
            const curKey = tx.cur || 'USD';
            if (!totals[curKey]) totals[curKey] = { in: 0, out: 0 };
            totals[curKey].in += (tx.inc || 0); totals[curKey].out += (tx.exp || 0);
        });

        const limit = ProApp.displayLimit || 60;
        const visibleTx = sortedTx.slice(0, limit);
        let rowCount = 1;

        if (visibleTx.length > 0) {
            visibleTx.forEach(tx => {
                const txDateOnly = (tx.date || '').split('T')[0];
                const isInc = tx.inc > 0;
                const displayAmt = isInc ? tx.inc : tx.exp;
                const isChecked = ProApp.selectedTxIds.has(tx.id);
                const hasPhoto = !!(tx.hasReceipt || tx.receiptImg);
                const pairBadge = tx.pairId ? ' <span class="text-[9px] text-purple-500" title="ភ្ជាប់គូផ្ទេរ/ប្តូរប្រាក់">🔗</span>' : '';

                // 📱 MOBILE SWIPEABLE CARD
                let catIcon = 'fa-tag text-blue-500';
                if ((tx.cat || '').includes('បាយ') || (tx.cat || '').includes('អាហារ')) catIcon = 'fa-utensils text-orange-500';
                else if ((tx.cat || '').includes('កាហ្វេ')) catIcon = 'fa-mug-hot text-amber-600';
                else if ((tx.cat || '').includes('សាំង')) catIcon = 'fa-gas-pump text-rose-500';
                else if ((tx.cat || '').includes('ផ្ទេរ')) catIcon = 'fa-money-bill-transfer text-emerald-500';
                else if ((tx.cat || '').includes('បំណុល')) catIcon = 'fa-hand-holding-dollar text-rose-500';

                const wrapper = document.createElement('div');
                wrapper.className = 'swipe-wrapper shadow-sm';
                wrapper.innerHTML = `<div class="swipe-bg bg-gradient-to-r from-blue-600 via-slate-400 to-rose-600"><span><i class="fa-solid fa-pen mr-1"></i> កែប្រែ</span><span>លុប <i class="fa-solid fa-trash-can ml-1"></i></span></div>`;

                const card = document.createElement('div');
                card.className = `swipe-card glass-panel p-3.5 rounded-2xl flex justify-between items-center clickable-card cursor-pointer border-l-4 ${isChecked ? 'ring-2 ring-blue-500' : ''}`;
                card.style.borderLeftColor = isInc ? '#10b981' : '#f43f5e';
                card.innerHTML = `
                    <div class="flex items-center gap-3 overflow-hidden">
                        ${ProApp.mobileBulkMode ? `<input type="checkbox" class="bulk-row-chk w-4 h-4 rounded accent-blue-600 shrink-0" data-tx-id="${tx.id}" ${isChecked ? 'checked' : ''} onclick="event.stopPropagation()" onchange="ProApp.toggleBulkSelectRow('${tx.id}', this.checked)">` : ''}
                        <div class="w-10 h-10 rounded-xl bg-gray-50 dark:bg-white/5 flex items-center justify-center shrink-0 border border-gray-100 dark:border-white/5 shadow-sm"><i class="fa-solid ${catIcon}"></i></div>
                        <div class="min-w-0">
                            <h4 class="font-bold text-[13px] text-slate-900 dark:text-white truncate">${ProApp.escapeHtml(tx.cat)}${pairBadge}${hasPhoto ? ' <i class="fa-solid fa-camera text-[10px] text-emerald-500 ml-1"></i>' : ''}</h4>
                            <p class="text-[11px] text-gray-500 dark:text-gray-400 truncate mt-0.5">${ProApp.escapeHtml(tx.desc || '-')} • <span class="font-bold text-blue-500">${ProApp.escapeHtml(tx.acc)}</span></p>
                        </div>
                    </div>
                    <div class="text-right shrink-0 ml-2">
                        <div class="font-black text-[14px] ${isInc ? 'text-emerald-500' : 'text-slate-800 dark:text-white'}">${isInc ? '+' : '-'} ${ProApp.formatMoney(displayAmt, tx.cur)}</div>
                        <div class="text-[10px] text-gray-400 font-medium mt-0.5">${ProApp.escapeHtml(txDateOnly)}</div>
                    </div>`;
                if (ProApp.mobileBulkMode) {
                    card.addEventListener('click', () => {
                        const next = !ProApp.selectedTxIds.has(tx.id);
                        ProApp.toggleBulkSelectRow(tx.id, next);
                        ProApp.renderTable();
                    });
                } else {
                    ProApp.attachSwipeHandlers(card, tx.id);
                }
                wrapper.appendChild(card);
                mobFrag.appendChild(wrapper);

                // 💻 DESKTOP TABLE ROW
                const accList = (tx.acc && !ProApp.state.accounts.includes(tx.acc)) ? [...ProApp.state.accounts, tx.acc] : ProApp.state.accounts;
                const curList = (tx.cur && !ProApp.state.currencies.includes(tx.cur)) ? [...ProApp.state.currencies, tx.cur] : ProApp.state.currencies;
                const catList = (tx.cat && !ProApp.state.categories.includes(tx.cat)) ? [...ProApp.state.categories, tx.cat] : ProApp.state.categories;
                const accOptsHtml = accList.map(a => `<option value="${ProApp.escapeHtml(a)}" ${tx.acc === a ? 'selected' : ''}>${ProApp.escapeHtml(a)}</option>`).join('');
                const curOptsHtml = curList.map(c => `<option value="${ProApp.escapeHtml(c)}" ${tx.cur === c ? 'selected' : ''}>${ProApp.escapeHtml(c)}</option>`).join('');
                const catOptsHtml = catList.map(c => `<option value="${ProApp.escapeHtml(c)}" ${tx.cat === c ? 'selected' : ''}>${ProApp.escapeHtml(c)}</option>`).join('');

                const tr = document.createElement('tr');
                tr.className = `hover:bg-blue-50/50 dark:hover:bg-white/5 transition-colors group ${isChecked ? 'bg-blue-50/60 dark:bg-blue-900/20' : ''}`;
                tr.innerHTML = `
                    <td class="px-2.5 py-2 text-center"><input type="checkbox" class="bulk-row-chk w-4 h-4 rounded accent-blue-600 cursor-pointer" data-tx-id="${tx.id}" ${isChecked ? 'checked' : ''} onchange="ProApp.toggleBulkSelectRow('${tx.id}', this.checked)"></td>
                    <td class="px-2 py-2 text-[13px] text-gray-500 dark:text-gray-400 text-center">${rowCount++}${pairBadge}</td>
                    <td class="px-2 py-2"><input type="datetime-local" step="1" value="${ProApp.formatForDateTimeInput(tx.date)}" onchange="ProApp.updateTx('${tx.id}', 'date', this.value)" class="editable-input text-[11px] font-mono p-1.5 cursor-pointer"></td>
                    <td class="px-2 py-2"><select onchange="ProApp.updateTx('${tx.id}', 'cat', this.value)" class="editable-input text-[13px] font-medium p-1.5 cursor-pointer">${catOptsHtml}</select></td>
                    <td class="px-2 py-2"><input type="text" value="${ProApp.escapeHtml(tx.desc || '')}" onchange="ProApp.updateTx('${tx.id}', 'desc', this.value)" class="editable-input text-[13px] p-1.5"></td>
                    <td class="px-2 py-2"><select onchange="ProApp.updateTx('${tx.id}', 'acc', this.value)" class="editable-input text-[13px] font-medium p-1.5 cursor-pointer">${accOptsHtml}</select></td>
                    <td class="px-2 py-2"><select onchange="ProApp.updateTx('${tx.id}', 'cur', this.value)" class="editable-input text-[13px] font-bold text-amber-600 dark:text-amber-400 p-1.5 cursor-pointer">${curOptsHtml}</select></td>
                    <td class="px-2 py-2"><input type="text" value="${ProApp.state.hideAmounts ? '••••••' : (tx.inc || '')}" placeholder="0" onchange="ProApp.updateTx('${tx.id}', 'inc', this.value)" class="editable-input text-sm font-semibold text-green-600 dark:text-emerald-400 text-right p-1.5 bg-green-50/30 dark:bg-transparent"></td>
                    <td class="px-2 py-2"><input type="text" value="${ProApp.state.hideAmounts ? '••••••' : (tx.exp || '')}" placeholder="0" onchange="ProApp.updateTx('${tx.id}', 'exp', this.value)" class="editable-input text-sm font-semibold text-red-500 dark:text-rose-400 text-right p-1.5 bg-red-50/30 dark:bg-transparent"></td>
                    <td class="px-2 py-2 text-center flex items-center justify-center gap-1">
                        <button onclick="ProApp.openPhotoViewer('${tx.id}')" class="${hasPhoto ? 'text-white bg-emerald-500 hover:bg-emerald-600' : 'text-slate-500 hover:text-white bg-slate-100 dark:bg-white/10 hover:bg-sky-500'} w-7 h-7 rounded border border-transparent transition shadow-sm cursor-pointer" title="${hasPhoto ? 'មើលរូបវិក្កយបត្រភ្ជាប់' : 'ភ្ជាប់រូបវិក្កយបត្រ'}"><i class="fa-solid fa-camera text-[11px]"></i></button>
                        <button onclick="ProApp.openSplitBill('${tx.id}')" class="text-orange-500 hover:text-white bg-orange-50 dark:bg-white/10 hover:bg-orange-500 w-7 h-7 rounded border border-transparent transition shadow-sm cursor-pointer" title="ចែកលុយ"><i class="fa-solid fa-pizza-slice text-[11px]"></i></button>
                        <button onclick="ProApp.previewReceipt('${tx.id}')" class="text-emerald-500 hover:text-white bg-emerald-50 dark:bg-white/10 hover:bg-emerald-500 w-7 h-7 rounded border border-transparent transition shadow-sm cursor-pointer" title="វិក្កយបត្រ"><i class="fa-solid fa-receipt text-[11px]"></i></button>
                        <button onclick="ProApp.duplicateRow('${tx.id}')" class="text-blue-500 hover:text-white bg-blue-50 dark:bg-white/10 hover:bg-blue-500 w-7 h-7 rounded border border-transparent transition shadow-sm cursor-pointer" title="ចម្លង"><i class="fa-solid fa-copy text-[11px]"></i></button>
                        <button onclick="ProApp.confirmDelete('${tx.id}')" class="text-rose-500 hover:text-white bg-rose-50 dark:bg-white/10 hover:bg-rose-500 w-7 h-7 rounded border border-transparent transition shadow-sm cursor-pointer" title="លុប"><i class="fa-solid fa-trash-can text-[11px]"></i></button>
                    </td>`;
                deskFrag.appendChild(tr);
            });
        }

        tbody.innerHTML = '';
        mobileContainer.innerHTML = '';
        if (sortedTx.length === 0) {
            tbody.innerHTML = `<tr><td colspan="10" class="text-center py-10 text-gray-400 font-bold text-xs">មិនមានទិន្នន័យត្រូវនឹងតម្រងទេ (សាកល្បងសម្អាតតម្រង ឬប្តូរកាលបរិច្ឆេទ)</td></tr>`;
            mobileContainer.innerHTML = `
                <div class="text-center p-7 glass-panel rounded-2xl space-y-3">
                    <div class="text-2xl opacity-75">📭</div>
                    <div class="text-xs font-bold text-slate-500 dark:text-slate-400">មិនទាន់មានប្រតិបត្តិការក្នុងតម្រងនេះទេ</div>
                    <div class="flex items-center justify-center gap-2">
                        <button type="button" onclick="ProApp.vibrate(); ProApp.openSmartAddModal()" class="px-3.5 py-2 rounded-xl theme-btn-primary text-[11px] font-extrabold cursor-pointer active:scale-95">⚡ កត់ត្រាថ្មី</button>
                        <button type="button" onclick="ProApp.vibrate(); const p=document.getElementById('filterDatePeriod'); if(p){p.value='ALL'; ProApp.toggleCustomDateTimeFilter();}" class="px-3.5 py-2 rounded-xl glass-input text-[11px] font-bold cursor-pointer active:scale-95">📅 មើលគ្រប់ពេល</button>
                    </div>
                </div>`;
        } else {
            tbody.appendChild(deskFrag);
            mobileContainer.appendChild(mobFrag);
        }

        // Update Pagination Bar
        const loadBar = document.getElementById('tableLoadMoreBar');
        const pageInfo = document.getElementById('tablePageInfo');
        if (loadBar) {
            const hasMore = sortedTx.length > visibleTx.length;
            loadBar.classList.toggle('hidden', !hasMore);
            if (hasMore && pageInfo) {
                pageInfo.textContent = `កំពុងបង្ហាញ ${visibleTx.length} / ${sortedTx.length} ជួរ (នៅសល់ ${sortedTx.length - visibleTx.length} ជួរ)`;
            }
        }

        // ☑️ Auto-sync header Select-All checkbox with currently visible rows & prune deleted IDs
        const existingIdSet = new Set((ProApp.state.transactions || []).map(t => t.id));
        Array.from(ProApp.selectedTxIds).forEach(id => { if (!existingIdSet.has(id)) ProApp.selectedTxIds.delete(id); });
        const allChk = document.getElementById('bulkSelectAllChk');
        if (allChk) {
            const selInView = visibleTx.filter(tx => ProApp.selectedTxIds.has(tx.id)).length;
            allChk.checked = visibleTx.length > 0 && selInView === visibleTx.length;
            allChk.indeterminate = selInView > 0 && selInView < visibleTx.length;
        }
        ProApp.updateBulkBarUI();

        ProApp.updateExcelHeaderIndicators(sortedTx.length, baseRows.length);

        const todayIncEl = document.getElementById('todayIncText');
        const todayExpEl = document.getElementById('todayExpText');
        const todaySavingsEl = document.getElementById('todaySavingsRate');
        if (todayIncEl) todayIncEl.textContent = ProApp.formatMoney(summaryIncUSD, 'USD');
        if (todayExpEl) todayExpEl.textContent = ProApp.formatMoney(summaryExpUSD, 'USD');
        if (todaySavingsEl) {
            const savingsPct = summaryIncUSD > 0 ? Math.max(0, Math.round(((summaryIncUSD - summaryExpUSD) / summaryIncUSD) * 100)) : 0;
            todaySavingsEl.textContent = savingsPct + '%';
        }

        let incText = '', expText = '';
        Object.keys(totals).forEach(c => {
            if (totals[c].in > 0) incText += `<div class="font-bold text-green-600 dark:text-emerald-400">${ProApp.formatMoney(totals[c].in, c)}</div>`;
            if (totals[c].out > 0) expText += `<div class="font-bold text-red-500 dark:text-rose-400">${ProApp.formatMoney(totals[c].out, c)}</div>`;
        });
        const totIncCell = document.getElementById('totIncCell');
        const totExpCell = document.getElementById('totExpCell');
        if (totIncCell) totIncCell.innerHTML = incText || `<div class="font-bold text-green-600 dark:text-emerald-400">$ 0.00</div>`;
        if (totExpCell) totExpCell.innerHTML = expText || `<div class="font-bold text-red-500 dark:text-rose-400">$ 0.00</div>`;
    },

    updateTableTotalsOnly: function() {
        const baseRows = ProApp.getBaseFilteredTransactions();
        const tagRows = ProApp.activeTxTag
            ? baseRows.filter(tx => ProApp.extractTags((tx.desc || '') + ' ' + (tx.cat || '')).includes(ProApp.activeTxTag))
            : baseRows;
        const filteredRows = tagRows.filter(tx => ProApp.matchesExcelColumnFilters(tx, null));
        let totals = {};
        ProApp.state.currencies.forEach(c => totals[c] = { in: 0, out: 0 });
        let summaryIncUSD = 0, summaryExpUSD = 0;
        filteredRows.forEach(tx => {
            if (!ProApp.isInternalMovement(tx)) {
                summaryIncUSD += ProApp.toUSD(tx.inc, tx.cur);
                summaryExpUSD += ProApp.toUSD(tx.exp, tx.cur);
            }
            const curKey = tx.cur || 'USD';
            if (!totals[curKey]) totals[curKey] = { in: 0, out: 0 };
            totals[curKey].in += (tx.inc || 0); totals[curKey].out += (tx.exp || 0);
        });
        const todayIncEl = document.getElementById('todayIncText');
        const todayExpEl = document.getElementById('todayExpText');
        const todaySavingsEl = document.getElementById('todaySavingsRate');
        if (todayIncEl) todayIncEl.textContent = ProApp.formatMoney(summaryIncUSD, 'USD');
        if (todayExpEl) todayExpEl.textContent = ProApp.formatMoney(summaryExpUSD, 'USD');
        if (todaySavingsEl) {
            const savingsPct = summaryIncUSD > 0 ? Math.max(0, Math.round(((summaryIncUSD - summaryExpUSD) / summaryIncUSD) * 100)) : 0;
            todaySavingsEl.textContent = savingsPct + '%';
        }
        let incText = '', expText = '';
        Object.keys(totals).forEach(c => {
            if (totals[c].in > 0) incText += `<div class="font-bold text-green-600 dark:text-emerald-400">${ProApp.formatMoney(totals[c].in, c)}</div>`;
            if (totals[c].out > 0) expText += `<div class="font-bold text-red-500 dark:text-rose-400">${ProApp.formatMoney(totals[c].out, c)}</div>`;
        });
        const totIncCell = document.getElementById('totIncCell');
        const totExpCell = document.getElementById('totExpCell');
        if (totIncCell) totIncCell.innerHTML = incText || `<div class="font-bold text-green-600 dark:text-emerald-400">$ 0.00</div>`;
        if (totExpCell) totExpCell.innerHTML = expText || `<div class="font-bold text-red-500 dark:text-rose-400">$ 0.00</div>`;
    },
    updateTx: function(id, field, val) {
        const tx = ProApp.state.transactions.find(t => t.id === id);
        if (tx) {
            let needFullRender = (field === 'date');
            if (field === 'inc' || field === 'exp') {
                if (String(val).includes('•')) return;
                const prevDebtPay = (tx.debtId && !tx.debtInit) ? (Number(tx.debtPayAmt) || Number(tx.inc) || Number(tx.exp) || 0) : 0;
                const parsed = ProApp.parseSmartAmount(val);
                tx[field] = parsed.amount;
                if (parsed.hasCurrencyStr) {
                    tx.cur = parsed.isUSD ? 'USD' : 'KHR';
                    needFullRender = true;
                }
                if (tx.debtId && !tx.debtInit) {
                    const nextDebtPay = tx.inc > 0 ? tx.inc : tx.exp;
                    const diff = Math.round((nextDebtPay - prevDebtPay) * 100) / 100;
                    tx.debtPayAmt = nextDebtPay;
                    if (diff !== 0) ProApp.adjustDebtPaidById(tx.debtId, diff);
                }
            } else { tx[field] = val; }

            // 🔗 Sync paired Transfer/Exchange row automatically!
            if (tx.pairId) {
                const partner = ProApp.state.transactions.find(t => t.pairId === tx.pairId && t.id !== tx.id);
                if (partner) {
                    if (field === 'date') { partner.date = tx.date; ProApp.syncTxWrite(partner, false); }
                    else if (tx.pairType === 'transfer' && (field === 'inc' || field === 'exp' || field === 'cur')) {
                        const amt = tx.inc > 0 ? tx.inc : tx.exp;
                        partner.cur = tx.cur;
                        if (partner.pairRole === 'in') { partner.inc = amt; partner.exp = 0; }
                        else { partner.exp = amt; partner.inc = 0; }
                        needFullRender = true;
                        ProApp.syncTxWrite(partner, false);
                    }
                }
            }
            if (!needFullRender) {
                ProApp.syncTxWrite({ ...tx, _skipFullTableRender: true }, false);
                ProApp.updateTableTotalsOnly();
                ProApp.renderTxTagsBar();
            } else {
                ProApp.syncTxWrite(tx, false);
            }
        }
    },
    confirmDelete: function(id) {
        ProApp.vibrate(15); ProApp.deleteTargetId = id; ProApp.isClearAll = false;
        const tx = ProApp.state.transactions.find(t => t.id === id);
        document.getElementById('modalTitle').textContent = "លុបប្រតិបត្តិការ";
        const descEl = document.getElementById('modalDesc');
        if (descEl) {
            descEl.textContent = (tx && tx.pairId)
                ? "🔗 ប្រតិបត្តិការនេះមានគូភ្ជាប់ (ផ្ទេរ/ប្តូរប្រាក់) — ការលុបនឹងលុបទាំង ២ ជួរព្រមគ្នា។ អ្នកអាចចុច «ត្រឡប់វិញ» បានក្នុង ៦ វិនាទី។"
                : "តើអ្នកពិតជាចង់លុបទិន្នន័យនេះមែនទេ? អ្នកអាចចុច «ត្រឡប់វិញ» បានក្នុង ៦ វិនាទី។";
        }
        document.getElementById('confirmModal').classList.remove('hidden');
    },
    confirmClearData: function() {
        ProApp.vibrate(15); ProApp.isClearAll = true;
        document.getElementById('modalTitle').textContent = "លុបទិន្នន័យទាំងអស់";
        const descEl = document.getElementById('modalDesc');
        if (descEl) descEl.textContent = "តើអ្នកពិតជាចង់លុបប្រតិបត្តិការទាំងអស់មែនទេ? អ្នកអាចចុច «ត្រឡប់វិញ» បានក្នុង ៦ វិនាទី។";
        document.getElementById('confirmModal').classList.remove('hidden');
    },
    executeDelete: function() {
        if (ProApp.isClearAll) {
            const backupAll = [...(ProApp.state.transactions || [])];
            ProApp.lastDeletedBatch = backupAll;
            ProApp.syncTxDelete('ALL').then(() => {
                ProApp.closeModal();
                ProApp.showToast(`🗑️ បានលុបទាំងអស់ (${backupAll.length} ជួរ)`, 'info', '↩️ ត្រឡប់វិញ', () => ProApp.undoLastDelete(), 6000);
            });
        } else if (ProApp.deleteTargetId) {
            const target = ProApp.state.transactions.find(t => t.id === ProApp.deleteTargetId);
            const idsToRemove = [ProApp.deleteTargetId];
            if (target && target.pairId) {
                ProApp.state.transactions.forEach(p => { if (p.pairId === target.pairId && p.id !== target.id) idsToRemove.push(p.id); });
            }
            const removedList = ProApp.state.transactions.filter(t => idsToRemove.includes(t.id));
            ProApp.lastDeletedBatch = removedList;
            ProApp.reconcileDebtOnTxChange(removedList, -1);
            Promise.all(idsToRemove.map(id => ProApp.syncTxDelete(id))).then(() => {
                ProApp.closeModal();
                ProApp.showToast(idsToRemove.length > 1 ? '🗑️ បានលុបគូផ្ទេរ/ប្តូរប្រាក់ទាំង ២ ជួរ' : '🗑️ បានលុបប្រតិបត្តិការ', 'info', '↩️ ត្រឡប់វិញ', () => ProApp.undoLastDelete(), 6000);
            });
        }
    },
    closeModal: function() { document.getElementById('confirmModal').classList.add('hidden'); ProApp.deleteTargetId = null; },
    duplicateRow: function(id) {
        ProApp.playChimeSound();
        const original = ProApp.state.transactions.find(t => t.id === id); if (!original) return;
        const now = new Date();
        const nowIso = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 19);
        const duplicatedTx = { ...original, id: ProApp.generateId(), date: nowIso, desc: (original.desc || '') + ' (ចម្លង)' };
        delete duplicatedTx.pairId; delete duplicatedTx.pairType; delete duplicatedTx.pairRole;
        ProApp.syncTxWrite(duplicatedTx, false).then(() => {
            ProApp.showToast('បានចម្លង!', 'success');
        });
    },
    addRow: function() {
        if (window.innerWidth < 768) {
            ProApp.openSmartAddModal('form');
            return;
        }
        ProApp.playChimeSound();
        const now = new Date();
        const nowIso = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 19);
        const newTx = { id: ProApp.generateId(), date: nowIso, cat: ProApp.state.categories[0] || 'ផ្សេងៗ', desc: ProApp.state.language === 'en' ? 'New' : 'ថ្មី', acc: ProApp.state.accounts[0] || '🏦 ABA', cur: 'USD', inc: 0, exp: 0 };
        ProApp.syncTxWrite(newTx, false);
    },

    // 💻 DESKTOP TABLE DRAG-TO-SCROLL & COLUMN RESIZERS
    initDesktopDragScroll: function() {
        const container = document.getElementById('tableScrollContainer'); if (!container) return;
        let isDown = false, startX = 0, scrollLeft = 0;
        container.addEventListener('mousedown', (e) => {
            if (['INPUT', 'SELECT', 'BUTTON', 'A', 'I', 'OPTION'].includes(e.target.tagName) || e.target.classList.contains('resizer') || e.target.closest('.excel-filter-btn, .excel-th-label')) return;
            isDown = true; container.classList.add('cursor-grabbing');
            startX = e.pageX - container.offsetLeft; scrollLeft = container.scrollLeft;
        });
        container.addEventListener('mouseleave', () => { isDown = false; container.classList.remove('cursor-grabbing'); });
        container.addEventListener('mouseup', () => { isDown = false; container.classList.remove('cursor-grabbing'); });
        container.addEventListener('mousemove', (e) => {
            if (!isDown) return; e.preventDefault();
            const x = e.pageX - container.offsetLeft;
            container.scrollLeft = scrollLeft - (x - startX) * 1.5;
        });
    },
    initResizers: function() {
        const table = document.getElementById('mainTable'); if (!table) return;
        table.querySelectorAll('th').forEach(col => {
            const resizer = col.querySelector('.resizer');
            if (!resizer || resizer.dataset.initialized) return;
            resizer.dataset.initialized = 'true';
            let x = 0, w = 0;
            const mouseMoveHandler = (e) => {
                const newWidth = Math.max(50, w + (e.clientX - x));
                col.style.width = `${newWidth}px`; col.style.minWidth = `${newWidth}px`;
            };
            const mouseUpHandler = () => {
                document.removeEventListener('mousemove', mouseMoveHandler);
                document.removeEventListener('mouseup', mouseUpHandler);
                resizer.classList.remove('resizing'); document.body.style.cursor = '';
            };
            resizer.addEventListener('mousedown', (e) => {
                e.preventDefault(); e.stopPropagation();
                x = e.clientX; w = parseInt(window.getComputedStyle(col).width, 10);
                document.addEventListener('mousemove', mouseMoveHandler);
                document.addEventListener('mouseup', mouseUpHandler);
                resizer.classList.add('resizing'); document.body.style.cursor = 'col-resize';
            });
        });
    },
});
