// Pro Cloud Finance V16.2 — Core Engine (Zero-Eval Math, IndexedDB Receipts, Hardened PIN, Sync, i18n, Bank Parser)
const ProApp = {
    state: {
        licenseKey: '',
        licenseInfo: null,
        exchangeRate: 4100,
        hideAmounts: false,
        hiddenAccounts: [],
        visibleSections: {
            'smartInsightContainer': true,
            'servicesGridCard': true,
            'sec-accounts': true,
            'sec-goals': true,
            'sec-budgets': true,
            'sec-debts': true,
            'sec-charts': true
        },
        dashboardOrder: ['sec-accounts', 'sec-goals', 'sec-budgets', 'sec-debts', 'sec-charts'],
        collapsedSections: {
            'sec-accounts': false,
            'sec-goals': false,
            'sec-budgets': false,
            'sec-debts': false,
            'sec-charts': false
        },
        currencyRates: { USD: 1, KHR: 4100 },
        themeStyle: 'default',
        themeFxEnabled: true,
        themeSoundEnabled: true,
        appAvatar: '',
        appAvatarShape: 'rounded',
        navStyle: 'classic',
        switchStyle: 'ios',
        loaderStyle: 'bounce',
        showFlipClock: false,
        customHueColor: '',
        uiMode: 'simple',
        menuIconPack: 'auto',
        uiUpdatedAt: 0,
        welcomeName: '',
        welcomeEnabled: true,
        autoMatchMusic: true,
        bonusXp: 0,
        claimedQuests: {},
        customSongs: [],
        paydayRules: [],
        enabledFeatures: {
            reconcile: true,
            installments: true,
            splitCategory: true,
            shoppingList: true,
            dupGuard: true,
            safeToSpend: true,
            budgetRollover: true,
            paceCompare: true,
            paydaySplit: true
        },
        tontines: [],
        shoppingList: [],
        bgImageUrl: '',
        titleColor: '#ffffff',
        subtitleColor: '#bfdbfe',
        pinCode: '',
        enteredPin: '',
        language: 'km',
        appTitle: 'ប្រព័ន្ធគ្រប់គ្រងហិរញ្ញវត្ថុ Pro Cloud',
        appSubtitle: 'ទិន្នន័យ Sync ស្វ័យប្រវត្តិ ☁️',
        accounts: ['🏦 ABA', '👛 សាច់ប្រាក់'],
        currencies: ['USD', 'KHR'],
        categories: ['🍔 អាហារ', '☕ កាហ្វេ', '⛽ សាំង', '💰 ប្រាក់ខែ', 'ផ្ទេរប្រាក់', 'ប្តូរប្រាក់', 'ផ្សេងៗ'],
        budgets: [],
        goals: [],
        shortcuts: [],
        transactions: [],
        recurrings: [],
        debts: [],
        deletedTxIds: {},
        servicesGridMode: 'full',
        tgBotToken: '',
        tgChatId: '',
        tgAutoNotify: false
    },
    isCloudConnected: false,
    pendingSync: false,
    lastSyncedAt: '',
    isSyncingNow: false,
    uiWriteLockUntil: 0,
    uiCloudSyncTimer: null,
    serverTimeOffset: 0,
    getServerNowMs: function() {
        return Date.now() + (Number(ProApp.serverTimeOffset) || 0);
    },
    escapeAttr: function(str) {
        return String(str ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    },
    // 🗄️ V16.0 INDEXEDDB RECEIPT PHOTO STORE (Prevents Firebase RTDB Bloat!)
    openReceiptDB: function() {
        return new Promise((resolve) => {
            if (!window.indexedDB) { resolve(null); return; }
            try {
                const req = indexedDB.open('ProCloudReceiptDB', 1);
                req.onupgradeneeded = (e) => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains('receipts')) {
                        db.createObjectStore('receipts', { keyPath: 'id' });
                    }
                };
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => resolve(null);
            } catch (e) { resolve(null); }
        });
    },
    saveReceiptToDB: async function(txId, dataUrl) {
        if (!txId || !dataUrl) return false;
        const db = await ProApp.openReceiptDB();
        if (!db) return false;
        return new Promise((resolve) => {
            try {
                const tx = db.transaction('receipts', 'readwrite');
                tx.objectStore('receipts').put({ id: txId, dataUrl: dataUrl, updatedAt: Date.now() });
                tx.oncomplete = () => resolve(true);
                tx.onerror = () => resolve(false);
            } catch (e) { resolve(false); }
        });
    },
    getReceiptFromDB: async function(txId) {
        if (!txId) return '';
        const db = await ProApp.openReceiptDB();
        if (!db) return '';
        return new Promise((resolve) => {
            try {
                const tx = db.transaction('receipts', 'readonly');
                const req = tx.objectStore('receipts').get(txId);
                req.onsuccess = () => resolve((req.result && req.result.dataUrl) || '');
                req.onerror = () => resolve('');
            } catch (e) { resolve(''); }
        });
    },
    deleteReceiptFromDB: async function(txId) {
        if (!txId) return;
        const db = await ProApp.openReceiptDB();
        if (!db) return;
        try {
            const tx = db.transaction('receipts', 'readwrite');
            tx.objectStore('receipts').delete(txId);
        } catch (e) {}
    },
    clearAllReceiptsDB: async function() {
        const db = await ProApp.openReceiptDB();
        if (!db) return;
        try {
            const tx = db.transaction('receipts', 'readwrite');
            tx.objectStore('receipts').clear();
        } catch (e) {}
    },
    safeLocalSet: function(key, val) {
        try {
            localStorage.setItem(key, val);
            return true;
        } catch (e) {
            console.warn('localStorage.setItem failed for', key, e);
            return false;
        }
    },
    // ⚡ V13.9 ON-DEMAND LAZY CDN LOADER (Zero Startup Blocking on Slow 4G)
    lazyLibPromises: {},
    lazyLibCatalog: {
        xlsx:        { url: 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js', check: () => typeof window.XLSX !== 'undefined' },
        html2pdf:    { url: 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js', check: () => typeof window.html2pdf === 'function' },
        html2canvas: { url: 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', check: () => typeof window.html2canvas === 'function' },
        qrcode:      { url: 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js', check: () => typeof window.QRCode === 'function' },
        confetti:    { url: 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js', check: () => typeof window.confetti === 'function' }
    },
    ensureLib: function(key, silent = false) {
        const entry = ProApp.lazyLibCatalog[key];
        if (!entry) return Promise.resolve(false);
        if (entry.check()) return Promise.resolve(true);
        if (ProApp.lazyLibPromises[key]) return ProApp.lazyLibPromises[key];
        if (!silent) ProApp.showGlobalLoader(ProApp.state.language === 'en' ? 'Loading tool...' : 'កំពុងទាញឧបករណ៍...');
        const p = new Promise((resolve) => {
            const sc = document.createElement('script');
            sc.src = entry.url;
            sc.async = true;
            sc.onload = () => {
                if (!silent) ProApp.hideGlobalLoader();
                resolve(entry.check());
            };
            sc.onerror = () => {
                delete ProApp.lazyLibPromises[key];
                if (!silent) {
                    ProApp.hideGlobalLoader();
                    ProApp.showToast(ProApp.state.language === 'en' ? '⚠️ Internet required for first-time tool load' : '⚠️ ត្រូវការអ៊ីនធឺណិតដើម្បីទាញឧបករណ៍នេះលើកដំបូង!', 'error');
                }
                resolve(false);
            };
            document.head.appendChild(sc);
        });
        ProApp.lazyLibPromises[key] = p;
        return p;
    },
    // 🌐 V13.9 IN-APP BROWSER DETECTION (Telegram / Messenger / Facebook / LINE)
    checkInAppBrowserBanner: function() {
        try {
            if (sessionStorage.getItem('inapp_banner_dismissed') === '1') return;
            const ua = navigator.userAgent || '';
            const isInApp = /Telegram|FBAN|FBAV|Instagram|Line\/|MicroMessenger|BytedanceWebview|TikTok/i.test(ua);
            if (isInApp) {
                document.getElementById('inAppBrowserBanner')?.classList.remove('hidden');
            }
        } catch (e) {}
    },
    dismissInAppBanner: function() {
        document.getElementById('inAppBrowserBanner')?.classList.add('hidden');
        try { sessionStorage.setItem('inapp_banner_dismissed', '1'); } catch (e) {}
    },
    charts: { expense: null, trend: null },
    deleteTargetId: null,
    isClearAll: false,
    currentSplitObj: null,
    currentEditMobileId: null,
    quickBudgetTargetId: null,
    payDebtTargetId: null,
    photoUploadTxId: null,
    photoViewerTxId: null,
    selectedTxIds: new Set(),
    mobileBulkMode: false,
    displayLimit: 60,
    lastDeletedBatch: null,
    renderDebounceTimer: null,
    searchDebounceTimer: null,
    localQuotaWarned: false,
    deferredPrompt: null,
    excelFilterEnabled: true,
    excelSortLevels: [{ col: 'date', dir: 'desc' }],
    excelColumnFilters: {}, // { col: { values: Set|null, min: number|null, max: number|null } }
    excelActiveCol: null,
    excelDraftSortLevels: [],

    // 📅 LOCAL TIMEZONE DATE HELPERS (Fixes UTC offset & 31st-of-month rollover bugs)
    getLocalDateStr: function(d = new Date()) {
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    },
    getLocalMonthStr: function(monthOffset = 0, baseDate = new Date()) {
        // Anchor to day 1 so subtracting months on the 29th-31st never skips Feb/short months
        const d = new Date(baseDate.getFullYear(), baseDate.getMonth() + monthOffset, 1);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        return `${y}-${m}`;
    },
    getLocalDateTimeISO: function(d = new Date()) {
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const hh = String(d.getHours()).padStart(2, '0');
        const mm = String(d.getMinutes()).padStart(2, '0');
        const ss = String(d.getSeconds()).padStart(2, '0');
        return `${y}-${m}-${day}T${hh}:${mm}:${ss}`;
    },
    // 💱 FINANCIAL HELPERS (Excludes internal transfers/exchanges & non-money units from USD totals)
    escapeJsStr: function(str) {
        return String(str ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;').replace(/\n/g, ' ');
    },
    isInternalMovement: function(tx) {
        if (tx && tx.isDebt) return true;
        const cat = String(tx?.cat || '').trim();
        return cat === 'ផ្ទេរប្រាក់' || cat === 'ប្តូរប្រាក់' || cat === '💸 បំណុល' || cat.includes('ផ្ទេរប្រាក់') || cat.includes('ប្តូរប្រាក់');
    },
    normalizeCatName: function(cat) {
        const raw = String(cat || '').trim();
        const stripped = raw.replace(/[^\u1780-\u17FFa-zA-Z0-9]+/g, ' ').trim().toLowerCase();
        return stripped || raw.toLowerCase();
    },
    resolveCanonicalCat: function(cat) {
        const raw = String(cat || 'ផ្សេងៗ').trim() || 'ផ្សេងៗ';
        const norm = ProApp.normalizeCatName(raw);
        const match = (ProApp.state.categories || []).find(c => ProApp.normalizeCatName(c) === norm);
        return match || raw;
    },
    resolveCanonicalAcc: function(acc) {
        const raw = String(acc || '').trim();
        if (!raw) return (ProApp.state.accounts && ProApp.state.accounts[0]) || '🏦 ABA';
        const norm = ProApp.normalizeCatName(raw);
        const match = (ProApp.state.accounts || []).find(a => ProApp.normalizeCatName(a) === norm);
        return match || raw;
    },
    lastHiddenAt: 0,
    getRateToUSD: function(cur) {
        const c = String(cur || 'USD').toUpperCase();
        if (c === 'USD') return 1;
        if (c === 'KHR') return Number(ProApp.state.exchangeRate) || 4100;
        const rates = ProApp.state.currencyRates || {};
        const r = Number(rates[cur] ?? rates[c]);
        return (r && r > 0) ? r : 0;
    },
    toUSD: function(amount, cur) {
        const num = Number(amount) || 0;
        if (num === 0) return 0;
        const rate = ProApp.getRateToUSD(cur);
        return rate > 0 ? (num / rate) : 0;
    },
    scheduleRender: function(needDash = true, needTable = true) {
        if (ProApp.renderDebounceTimer) clearTimeout(ProApp.renderDebounceTimer);
        ProApp.renderDebounceTimer = setTimeout(() => {
            ProApp.renderDebounceTimer = null;
            if (needTable) ProApp.renderTable();
            if (needDash) ProApp.updateDashboard();
        }, 120);
    },
    onSearchInput: function() {
        if (ProApp.searchDebounceTimer) clearTimeout(ProApp.searchDebounceTimer);
        ProApp.searchDebounceTimer = setTimeout(() => {
            ProApp.displayLimit = 60;
            ProApp.renderTable();
        }, 160);
    },

    // ☁️ REAL-TIME CLOUD SYNC & OFFLINE-FIRST ENGINE (ZERO DATA LOSS)
    sanitizeForCloud: function(val) {
        try { return JSON.parse(JSON.stringify(val)); }
        catch (e) { return val; }
    },
    getCacheKey: function(lKey) {
        const key = lKey || ProApp.state.licenseKey || localStorage.getItem('finance_client_license_key') || 'GUEST';
        return `finance_tenant_cache_${key}`;
    },
    getPendingKey: function(lKey) {
        const key = lKey || ProApp.state.licenseKey || localStorage.getItem('finance_client_license_key') || 'GUEST';
        return `finance_pending_sync_${key}`;
    },
    // 🛡️ V16.2 NON-DESTRUCTIVE CLOUD SNAPSHOT MERGE (Prevents stale Cloud data from wiping newer local rows!)
    mergeCloudTransactionsSnapshot: function(cloudObj) {
        const deletedMap = ProApp.state.deletedTxIds || {};
        const txMap = new Map();
        const cloudIds = new Set();
        if (cloudObj && typeof cloudObj === 'object') {
            Object.keys(cloudObj).forEach(k => {
                if (deletedMap[k]) return;
                cloudIds.add(k);
                const row = { id: k, ...cloudObj[k] };
                if (row.receiptImg) {
                    ProApp.saveReceiptToDB(k, row.receiptImg);
                    row.hasReceipt = true;
                    delete row.receiptImg;
                }
                txMap.set(k, row);
            });
        }
        const localOnlyToPush = [];
        (ProApp.state.transactions || []).forEach(localTx => {
            if (!localTx || !localTx.id || deletedMap[localTx.id]) return;
            const cloudTx = txMap.get(localTx.id);
            if (!cloudTx) {
                txMap.set(localTx.id, localTx);
                localOnlyToPush.push(localTx);
            } else if ((Number(localTx.updatedAt) || 0) > (Number(cloudTx.updatedAt) || 0)) {
                txMap.set(localTx.id, localTx);
                localOnlyToPush.push(localTx);
            }
        });
        ProApp.state.transactions = Array.from(txMap.values());
        if (localOnlyToPush.length > 0 && window.firebaseDb && window.firebaseRef && window.firebaseSet && navigator.onLine) {
            localOnlyToPush.forEach(tx => {
                window.firebaseSet(
                    window.firebaseRef(window.firebaseDb, ProApp.getCloudPath('transactions/' + tx.id)),
                    ProApp.sanitizeForCloud(tx)
                ).catch(() => ProApp.markPendingSync());
            });
        }
    },
    mergeCloudArrayList: function(localArr, cloudRaw) {
        const cloudArr = cloudRaw ? (Array.isArray(cloudRaw) ? cloudRaw : Object.values(cloudRaw)) : [];
        return [...new Set([...(localArr || []), ...cloudArr])].filter(Boolean);
    },
    mergeCloudEntityList: function(localArr, cloudRaw) {
        const cloudArr = cloudRaw ? (Array.isArray(cloudRaw) ? cloudRaw : Object.values(cloudRaw)) : [];
        const map = new Map();
        cloudArr.forEach(item => { if (item && item.id) map.set(item.id, item); });
        (localArr || []).forEach(item => {
            if (!item || !item.id) return;
            const existing = map.get(item.id);
            if (!existing || (Number(item.updatedAt) || 0) >= (Number(existing.updatedAt) || 0)) {
                map.set(item.id, item);
            }
        });
        return Array.from(map.values());
    },
    restoreLatestDailySnapshot: function() {
        const lKey = ProApp.state.licenseKey || localStorage.getItem('finance_client_license_key');
        if (!lKey) return;
        const prefix = `finance_snap_${lKey}_`;
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && k.startsWith(prefix)) keys.push(k);
        }
        keys.sort().reverse();
        if (!keys.length) {
            ProApp.showToast('មិនមានទិន្នន័យបម្រុងប្រចាំថ្ងៃក្នុងម៉ាស៊ីននេះទេ', 'info');
            return;
        }
        try {
            const snap = JSON.parse(localStorage.getItem(keys[0]));
            if (snap && Array.isArray(snap.transactions)) {
                const dateLabel = keys[0].replace(prefix, '');
                if (!confirm(`ស្តារទិន្នន័យបម្រុងពីថ្ងៃ ${dateLabel} (${snap.transactions.length} ប្រតិបត្តិការ)?`)) return;
                ProApp.state.transactions = snap.transactions;
                if (Array.isArray(snap.accounts) && snap.accounts.length) ProApp.state.accounts = snap.accounts;
                if (Array.isArray(snap.categories) && snap.categories.length) ProApp.state.categories = snap.categories;
                if (Array.isArray(snap.budgets)) ProApp.state.budgets = snap.budgets;
                if (Array.isArray(snap.goals)) ProApp.state.goals = snap.goals;
                if (Array.isArray(snap.debts)) ProApp.state.debts = snap.debts;
                ProApp.saveLocalCache();
                ProApp.renderTable();
                ProApp.updateDashboard();
                ProApp.manualCloudSync('push', true);
                ProApp.showToast(`✅ បានស្តារទិន្នន័យបម្រុងថ្ងៃ ${dateLabel} ជោគជ័យ!`, 'success');
            }
        } catch (e) {
            ProApp.showToast('មានបញ្ហាក្នុងការអានទិន្នន័យបម្រុង', 'error');
        }
    },
    saveLocalCache: function() {
        try {
            const lKey = ProApp.state.licenseKey || localStorage.getItem('finance_client_license_key');
            if (!lKey) return;
            const payload = {
                licenseInfo: ProApp.state.licenseInfo,
                exchangeRate: ProApp.state.exchangeRate,
                accounts: ProApp.state.accounts,
                currencies: ProApp.state.currencies,
                categories: ProApp.state.categories,
                budgets: ProApp.state.budgets,
                goals: ProApp.state.goals,
                shortcuts: ProApp.state.shortcuts,
                transactions: ProApp.state.transactions,
                recurrings: ProApp.state.recurrings,
                debts: ProApp.state.debts || [],
                tontines: ProApp.state.tontines || [],
                shoppingList: ProApp.state.shoppingList || [],
                deletedTxIds: ProApp.pruneDeletedTxIds(ProApp.state.deletedTxIds),
                currencyRates: ProApp.state.currencyRates || { USD: 1, KHR: 4100 },
                lastSyncedAt: ProApp.lastSyncedAt
            };
            const serialized = JSON.stringify(payload);
            localStorage.setItem(ProApp.getCacheKey(lKey), serialized);
            // 🛡️ Keep a 3-day rolling daily snapshot so Cloud sync can never cause permanent loss
            try {
                const todaySnapKey = `finance_snap_${lKey}_${ProApp.getLocalDateStr()}`;
                const prevSnapRaw = localStorage.getItem(todaySnapKey);
                let prevCount = 0;
                if (prevSnapRaw) {
                    try { prevCount = (JSON.parse(prevSnapRaw).transactions || []).length; } catch (_) {}
                }
                if ((ProApp.state.transactions || []).length >= prevCount) {
                    localStorage.setItem(todaySnapKey, serialized);
                }
                const prefix = `finance_snap_${lKey}_`;
                const snapKeys = [];
                for (let i = 0; i < localStorage.length; i++) {
                    const k = localStorage.key(i);
                    if (k && k.startsWith(prefix)) snapKeys.push(k);
                }
                snapKeys.sort();
                while (snapKeys.length > 3) {
                    localStorage.removeItem(snapKeys.shift());
                }
            } catch (_) {}
        } catch (e) {
            // QuotaExceededError fallback: strip heavy Base64 receiptImg from localStorage only (still kept in memory & Firebase Cloud)
            try {
                const lKey = ProApp.state.licenseKey || localStorage.getItem('finance_client_license_key');
                const slimTxs = (ProApp.state.transactions || []).map(tx => {
                    if (!tx || !tx.receiptImg) return tx;
                    const copy = { ...tx }; delete copy.receiptImg; return copy;
                });
                const slimPayload = {
                    licenseInfo: ProApp.state.licenseInfo,
                    exchangeRate: ProApp.state.exchangeRate,
                    accounts: ProApp.state.accounts,
                    currencies: ProApp.state.currencies,
                    categories: ProApp.state.categories,
                    budgets: ProApp.state.budgets,
                    goals: ProApp.state.goals,
                    shortcuts: ProApp.state.shortcuts,
                    transactions: slimTxs,
                    recurrings: ProApp.state.recurrings,
                    debts: ProApp.state.debts || [],
                tontines: ProApp.state.tontines || [],
                shoppingList: ProApp.state.shoppingList || [],
                    deletedTxIds: ProApp.pruneDeletedTxIds(ProApp.state.deletedTxIds),
                    currencyRates: ProApp.state.currencyRates || { USD: 1, KHR: 4100 },
                    lastSyncedAt: ProApp.lastSyncedAt
                };
                localStorage.setItem(ProApp.getCacheKey(lKey), JSON.stringify(slimPayload));
                if (!ProApp.localQuotaWarned) {
                    ProApp.localQuotaWarned = true;
                    ProApp.showToast('💾 ម៉ាស៊ីនពេញ Cache រូបភាព — ទិន្នន័យតួលេខនៅរក្សាទុក Offline ធម្មតា ហើយរូបភាពរក្សាលើ Cloud!', 'info', '', null, 4500);
                }
            } catch (e2) { console.warn('Local cache slim fallback failed:', e2); }
        }
    },
    loadLocalCache: function(lKey) {
        try {
            const raw = localStorage.getItem(ProApp.getCacheKey(lKey));
            ProApp.pendingSync = localStorage.getItem(ProApp.getPendingKey(lKey)) === '1';
            if (!raw) return false;
            const data = JSON.parse(raw);
            if (data.licenseInfo) ProApp.state.licenseInfo = data.licenseInfo;
            if (data.exchangeRate) {
                ProApp.state.exchangeRate = data.exchangeRate;
                const rateEl = document.getElementById('exchangeRate');
                if (rateEl) rateEl.value = data.exchangeRate;
            }
            if (Array.isArray(data.accounts) && data.accounts.length) ProApp.state.accounts = data.accounts;
            if (Array.isArray(data.currencies) && data.currencies.length) ProApp.state.currencies = data.currencies;
            if (Array.isArray(data.categories) && data.categories.length) ProApp.state.categories = data.categories;
            if (Array.isArray(data.budgets)) ProApp.state.budgets = data.budgets;
            if (Array.isArray(data.goals)) ProApp.state.goals = data.goals;
            if (Array.isArray(data.shortcuts)) ProApp.state.shortcuts = data.shortcuts;
            if (Array.isArray(data.transactions)) ProApp.state.transactions = data.transactions;
            if (Array.isArray(data.recurrings)) ProApp.state.recurrings = data.recurrings;
            if (Array.isArray(data.debts)) ProApp.state.debts = data.debts;
            if (Array.isArray(data.tontines)) ProApp.state.tontines = data.tontines;
            if (Array.isArray(data.shoppingList)) ProApp.state.shoppingList = data.shoppingList;
            if (data.deletedTxIds && typeof data.deletedTxIds === 'object') ProApp.state.deletedTxIds = ProApp.pruneDeletedTxIds(data.deletedTxIds);
            if (data.currencyRates && typeof data.currencyRates === 'object') ProApp.state.currencyRates = Object.assign({ USD: 1, KHR: ProApp.state.exchangeRate || 4100 }, data.currencyRates);
            if (data.lastSyncedAt) ProApp.lastSyncedAt = data.lastSyncedAt;
            ProApp.renderFilterAccounts();
            ProApp.renderShortcuts();
            ProApp.renderTable();
            ProApp.updateDashboard();
            ProApp.updateSyncUI();
            return true;
        } catch (e) { return false; }
    },
    markPendingSync: function() {
        ProApp.pendingSync = true;
        const lKey = ProApp.state.licenseKey || localStorage.getItem('finance_client_license_key');
        if (lKey) ProApp.safeLocalSet(ProApp.getPendingKey(lKey), '1');
        ProApp.updateSyncUI();
    },
    clearPendingSync: function() {
        ProApp.pendingSync = false;
        ProApp.lastSyncedAt = new Date().toLocaleTimeString('km-KH', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const lKey = ProApp.state.licenseKey || localStorage.getItem('finance_client_license_key');
        if (lKey) localStorage.removeItem(ProApp.getPendingKey(lKey));
        ProApp.saveLocalCache();
        ProApp.updateSyncUI();
    },
    setCloudConnectionState: function(connected) {
        const wasOffline = !ProApp.isCloudConnected;
        ProApp.isCloudConnected = !!connected && navigator.onLine;
        ProApp.updateSyncUI();
        if (ProApp.isCloudConnected && ProApp.pendingSync && ProApp.state.licenseKey && !ProApp.isSyncingNow) {
            ProApp.manualCloudSync('auto', true);
        } else if (wasOffline && ProApp.isCloudConnected && ProApp.state.licenseKey) {
            ProApp.lastSyncedAt = new Date().toLocaleTimeString('km-KH', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            ProApp.updateSyncUI();
        }
    },
    updateSyncUI: function() {
        const dot = document.getElementById('cloudStatusDot');
        const txt = document.getElementById('cloudStatusText');
        const modalStatus = document.getElementById('syncModalStatus');
        const lastTimeEl = document.getElementById('syncLastTime');
        const pendingBadge = document.getElementById('syncPendingBadge');
        const headerPendingDot = document.getElementById('headerPendingDot');
        const headerIcon = document.getElementById('headerSyncIcon');
        const compactPendingDot = document.getElementById('compactPendingDot');
        const compactIcon = document.getElementById('compactSyncIcon');

        if (lastTimeEl) lastTimeEl.textContent = ProApp.lastSyncedAt || '--';
        const lastBkEl = document.getElementById('lastBackupTimeLbl');
        if (lastBkEl) lastBkEl.textContent = localStorage.getItem('finance_last_backup_at') || '--';
        if (pendingBadge) pendingBadge.classList.toggle('hidden', !ProApp.pendingSync);
        if (headerPendingDot) headerPendingDot.classList.toggle('hidden', !ProApp.pendingSync);
        if (compactPendingDot) compactPendingDot.classList.toggle('hidden', !ProApp.pendingSync);

        if (ProApp.isSyncingNow) {
            if (dot) dot.className = 'w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping';
            if (txt) txt.textContent = 'កំពុង Sync...';
            if (modalStatus) modalStatus.textContent = 'ស្ថានភាព៖ ⏳ កំពុង Sync ទិន្នន័យជាមួយ Cloud...';
            if (headerIcon) headerIcon.className = 'fa-solid fa-rotate fa-spin text-sm';
            if (compactIcon) compactIcon.className = 'fa-solid fa-rotate fa-spin text-xs';
            return;
        }

        if (headerIcon) headerIcon.className = ProApp.isCloudConnected ? 'fa-solid fa-cloud-arrow-up text-sm' : 'fa-solid fa-cloud-slash text-sm text-amber-300';
        if (compactIcon) compactIcon.className = ProApp.isCloudConnected ? 'fa-solid fa-cloud-arrow-up text-xs' : 'fa-solid fa-cloud-slash text-xs text-amber-500';

        if (ProApp.isCloudConnected) {
            if (dot) dot.className = 'w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_5px_#34d399]';
            if (txt) txt.textContent = ProApp.pendingSync ? 'Online (រង់ចាំ Sync)' : 'Cloud Synced';
            if (modalStatus) modalStatus.textContent = ProApp.pendingSync ? 'ស្ថានភាព៖ 🟡 មានទិន្នន័យថ្មីមិនទាន់ Sync' : 'ស្ថានភាព៖ 🟢 ភ្ជាប់ Cloud ជោគជ័យ (Real-Time)';
        } else {
            if (dot) dot.className = 'w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_5px_#fbbf24]';
            if (txt) txt.textContent = 'Offline Mode';
            if (modalStatus) modalStatus.textContent = 'ស្ថានភាព៖ 🟠 កំពុងប្រើ Offline (ទិន្នន័យរក្សាក្នុងម៉ាស៊ីន និង Sync អូតូពេលមានអ៊ីនធឺណិត)';
        }
    },
    // Unified safe writer for ALL cloud nodes (transactions, categories, accounts, budgets, goals, shortcuts, recurrings, uiConfig)
    writeCloudNode: function(subPath, rawData) {
        if (subPath !== 'uiConfig') ProApp.saveLocalCache();
        const lKey = ProApp.state.licenseKey || localStorage.getItem('finance_client_license_key');
        if (lKey && !ProApp.state.licenseKey) ProApp.state.licenseKey = lKey;
        if (!lKey || !window.firebaseDb || !window.firebaseRef || !window.firebaseSet) {
            ProApp.markPendingSync();
            return Promise.resolve(false);
        }
        const cleanData = ProApp.sanitizeForCloud(rawData);
        // Mark pending BEFORE network write starts so closing tab early never loses local data!
        if (subPath !== 'uiConfig') {
            ProApp.markPendingSync();
        }
        return window.firebaseSet(window.firebaseRef(window.firebaseDb, ProApp.getCloudPath(subPath)), cleanData)
            .then(() => {
                ProApp.clearPendingSync();
                return true;
            })
            .catch((err) => {
                console.error(`Cloud write failed (${subPath}):`, err);
                ProApp.markPendingSync();
                return false;
            });
    },
    buildLocalUiPayload: function() {
        return ProApp.sanitizeForCloud({
            appTitle: ProApp.state.appTitle || 'ប្រព័ន្ធគ្រប់គ្រងហិរញ្ញវត្ថុ Pro Cloud',
            appSubtitle: ProApp.state.appSubtitle || 'ទិន្នន័យ Sync ស្វ័យប្រវត្តិ ☁️',
            themeStyle: ProApp.state.themeStyle || 'default',
            themeFxEnabled: ProApp.state.themeFxEnabled !== false,
            themeSoundEnabled: ProApp.state.themeSoundEnabled !== false,
            appAvatar: ProApp.state.appAvatar || '',
            appAvatarShape: ProApp.state.appAvatarShape || 'rounded',
            navStyle: ProApp.state.navStyle || 'classic',
            switchStyle: ProApp.state.switchStyle || 'ios',
            loaderStyle: ProApp.state.loaderStyle || 'bounce',
            showFlipClock: !!ProApp.state.showFlipClock,
            customHueColor: ProApp.state.customHueColor || '',
            uiMode: ProApp.state.uiMode === 'simple' ? 'simple' : 'pro',
            menuIconPack: ['cartoon', 'auto', 'classic'].includes(ProApp.state.menuIconPack) ? ProApp.state.menuIconPack : 'auto',
            uiUpdatedAt: Number(ProApp.state.uiUpdatedAt) || 0,
            welcomeName: ProApp.state.welcomeName || '',
            welcomeEnabled: ProApp.state.welcomeEnabled !== false,
            autoMatchMusic: ProApp.state.autoMatchMusic !== false,
            bonusXp: Number(ProApp.state.bonusXp) || 0,
            claimedQuests: ProApp.state.claimedQuests || {},
            customSongs: (ProApp.state.customSongs || []).filter(s => s && s.url && !String(s.url).startsWith('blob:')),
            paydayRules: Array.isArray(ProApp.state.paydayRules) ? ProApp.state.paydayRules : [],
            enabledFeatures: ProApp.getEnabledFeatures(),
            bgImageUrl: ProApp.state.bgImageUrl || '',
            hideAmounts: !!ProApp.state.hideAmounts,
            hiddenAccounts: ProApp.state.hiddenAccounts || [],
            visibleSections: ProApp.state.visibleSections || { 'smartInsightContainer': true, 'servicesGridCard': true, 'sec-accounts': true, 'sec-goals': true, 'sec-budgets': true, 'sec-debts': true, 'sec-charts': true },
            dashboardOrder: ProApp.state.dashboardOrder || ['sec-accounts', 'sec-goals', 'sec-budgets', 'sec-debts', 'sec-charts'],
            currencyRates: ProApp.state.currencyRates || { USD: 1, KHR: ProApp.state.exchangeRate || 4100 },
            collapsedSections: ProApp.state.collapsedSections || {},
            pinCode: ProApp.state.pinCode || '',
            exchangeRate: ProApp.state.exchangeRate || 4100,
            language: ProApp.state.language || 'km',
            servicesGridMode: ProApp.state.servicesGridMode || 'full',
            tgBotToken: ProApp.state.tgBotToken || '',
            tgChatId: ProApp.state.tgChatId || '',
            tgAutoNotify: !!ProApp.state.tgAutoNotify
        });
    },
    buildUiConfigPayload: function() {
        // ☁️ V13.8 CLOUD DATA-ONLY CONFIG (Appearance/Theme/Wallpaper stay 100% local on phone!)
        return ProApp.sanitizeForCloud({
            appTitle: ProApp.state.appTitle || 'ប្រព័ន្ធគ្រប់គ្រងហិរញ្ញវត្ថុ Pro Cloud',
            appSubtitle: ProApp.state.appSubtitle || 'ទិន្នន័យ Sync ស្វ័យប្រវត្តិ ☁️',
            welcomeName: ProApp.state.welcomeName || '',
            exchangeRate: ProApp.state.exchangeRate || 4100,
            currencyRates: ProApp.state.currencyRates || { USD: 1, KHR: ProApp.state.exchangeRate || 4100 },
            hiddenAccounts: ProApp.state.hiddenAccounts || [],
            pinCode: ProApp.state.pinCode || '',
            tgChatId: ProApp.state.tgChatId || '',
            tgAutoNotify: !!ProApp.state.tgAutoNotify,
            bonusXp: Number(ProApp.state.bonusXp) || 0,
            claimedQuests: ProApp.state.claimedQuests || {},
            customSongs: (ProApp.state.customSongs || []).filter(s => s && s.url && !String(s.url).startsWith('blob:')),
            paydayRules: Array.isArray(ProApp.state.paydayRules) ? ProApp.state.paydayRules : [],
            enabledFeatures: ProApp.getEnabledFeatures(),
            uiUpdatedAt: Number(ProApp.state.uiUpdatedAt) || Date.now()
        });
    },
    syncTxWrite: function(tx, notifyTelegram = false) {
        const cleanObj = {
            id: tx.id || ProApp.generateId(),
            date: tx.date || ProApp.getLocalDateTimeISO(),
            cat: tx.cat || (ProApp.state.categories[0] || 'ផ្សេងៗ'),
            desc: tx.desc || '',
            acc: tx.acc || (ProApp.state.accounts[0] || '🏦 ABA'),
            cur: tx.cur || 'USD',
            inc: Number(tx.inc) || 0,
            exp: Number(tx.exp) || 0,
            updatedAt: Date.now()
        };
        if (tx.pairId) cleanObj.pairId = tx.pairId;
        if (tx.pairType) cleanObj.pairType = tx.pairType;
        if (tx.pairRole) cleanObj.pairRole = tx.pairRole;
        if (tx.isDebt) cleanObj.isDebt = true;
        if (tx.debtId) cleanObj.debtId = tx.debtId;
        if (tx.debtPayAmt > 0) cleanObj.debtPayAmt = Number(tx.debtPayAmt);
        if (tx.debtInit) cleanObj.debtInit = true;
        if (tx.receiptImg) {
            cleanObj.hasReceipt = true;
            ProApp.saveReceiptToDB(cleanObj.id, tx.receiptImg);
        } else if (tx.hasReceipt) {
            cleanObj.hasReceipt = true;
        }
        const cleanTx = ProApp.sanitizeForCloud(cleanObj);
        if (ProApp.state.deletedTxIds && ProApp.state.deletedTxIds[cleanTx.id]) {
            delete ProApp.state.deletedTxIds[cleanTx.id];
        }
        const idx = ProApp.state.transactions.findIndex(t => t.id === cleanTx.id);
        if (idx >= 0) ProApp.state.transactions[idx] = cleanTx;
        else ProApp.state.transactions.push(cleanTx);
        ProApp.saveLocalCache();
        if (!tx._skipFullTableRender) ProApp.renderTable();
        ProApp.updateDashboard();

        if (notifyTelegram && ProApp.state.tgAutoNotify && ProApp.state.tgBotToken && ProApp.state.tgChatId) {
            const isInc = cleanTx.inc > 0;
            const amt = isInc ? cleanTx.inc : cleanTx.exp;
            const msg = `${isInc ? '🟢 ចំណូលថ្មី' : '🔴 ចំណាយថ្មី'} (Pro Cloud)
━━━━━━━━━━━━━━
📁 ប្រភេទ៖ ${cleanTx.cat}
📝 ពិពណ៌នា៖ ${cleanTx.desc || '-'}
🏦 គណនី៖ ${cleanTx.acc}
💵 ទឹកប្រាក់៖ ${isInc ? '+' : '-'}${ProApp.formatMoney(amt, cleanTx.cur)}
📅 ពេលវេលា៖ ${(cleanTx.date || '').replace('T', ' ')}`;
            ProApp.sendTelegramMessage(msg, false);
        }

        return ProApp.writeCloudNode('transactions/' + cleanTx.id, cleanTx);
    },
    // 🪦 TOMBSTONE ENGINE (Prevents deleted rows from resurrecting after offline 2-way Sync)
    pruneDeletedTxIds: function(map) {
        const clean = {};
        if (!map || typeof map !== 'object') return clean;
        const cutoff = Date.now() - (30 * 24 * 60 * 60 * 1000); // Keep tombstones 30 days
        Object.keys(map).forEach(k => {
            const ts = Number(map[k]) || 0;
            if (ts >= cutoff) clean[k] = ts;
        });
        return clean;
    },
    recordDeletedTxIds: function(ids) {
        if (!ProApp.state.deletedTxIds || typeof ProApp.state.deletedTxIds !== 'object') ProApp.state.deletedTxIds = {};
        const nowTs = Date.now();
        (ids || []).forEach(id => { if (id) ProApp.state.deletedTxIds[id] = nowTs; });
        ProApp.state.deletedTxIds = ProApp.pruneDeletedTxIds(ProApp.state.deletedTxIds);
    },
    syncTxDelete: function(idOrAll) {
        if (idOrAll === 'ALL') {
            ProApp.recordDeletedTxIds((ProApp.state.transactions || []).map(t => t.id));
            ProApp.state.transactions = [];
            ProApp.clearAllReceiptsDB();
        } else {
            ProApp.recordDeletedTxIds([idOrAll]);
            ProApp.state.transactions = ProApp.state.transactions.filter(t => t.id !== idOrAll);
            ProApp.deleteReceiptFromDB(idOrAll);
        }
        ProApp.saveLocalCache();
        ProApp.renderTable();
        ProApp.updateDashboard();

        const lKey = ProApp.state.licenseKey || localStorage.getItem('finance_client_license_key');
        if (lKey && !ProApp.state.licenseKey) ProApp.state.licenseKey = lKey;
        if (lKey && window.firebaseDb && window.firebaseRef && window.firebaseRemove) {
            const targetPath = idOrAll === 'ALL' ? ProApp.getCloudPath('transactions') : ProApp.getCloudPath('transactions/' + idOrAll);
            const tombWrite = window.firebaseSet
                ? window.firebaseSet(window.firebaseRef(window.firebaseDb, ProApp.getCloudPath('deletedTxIds')), ProApp.state.deletedTxIds)
                : Promise.resolve();
            return Promise.all([
                window.firebaseRemove(window.firebaseRef(window.firebaseDb, targetPath)),
                tombWrite
            ]).then(() => { ProApp.clearPendingSync(); })
              .catch(() => { ProApp.markPendingSync(); });
        } else {
            ProApp.markPendingSync();
            return Promise.resolve();
        }
    },
    manualCloudSync: async function(mode = 'auto', isSilent = false) {
        const lKey = ProApp.state.licenseKey || localStorage.getItem('finance_client_license_key');
        if (lKey && !ProApp.state.licenseKey) ProApp.state.licenseKey = lKey;
        if (!ProApp.state.licenseKey) {
            if (!isSilent) ProApp.showToast('សូមបញ្ចូល License Key ជាមុនសិន!', 'error');
            return;
        }
        if (!navigator.onLine || !window.firebaseDb || !window.firebaseRef || !window.firebaseSet || !window.firebaseGet) {
            ProApp.setCloudConnectionState(false);
            if (!isSilent) ProApp.showToast('⚠️ គ្មានអ៊ីនធឺណិតទេ! ទិន្នន័យត្រូវបានរក្សាទុកក្នុងម៉ាស៊ីន ហើយនឹង Sync អូតូពេលភ្ជាប់វិញ។', 'error');
            return;
        }
        if (ProApp.isSyncingNow) return;
        ProApp.isSyncingNow = true;
        ProApp.updateSyncUI();
        if (!isSilent) ProApp.showGlobalLoader('កំពុង Sync...');

        const pushAllLocalToCloud = async () => {
            const txMap = {};
            (ProApp.state.transactions || []).forEach(tx => {
                if (tx && tx.id) txMap[tx.id] = ProApp.sanitizeForCloud(tx);
            });
            const fullTenantData = ProApp.sanitizeForCloud({
                transactions: txMap,
                accounts: ProApp.state.accounts || [],
                currencies: ProApp.state.currencies || [],
                categories: ProApp.state.categories || [],
                shortcuts: ProApp.state.shortcuts || [],
                goals: ProApp.state.goals || [],
                budgets: ProApp.state.budgets || [],
                recurrings: ProApp.state.recurrings || [],
                debts: ProApp.state.debts || [],
                tontines: ProApp.state.tontines || [],
                shoppingList: ProApp.state.shoppingList || [],
                deletedTxIds: ProApp.pruneDeletedTxIds(ProApp.state.deletedTxIds),
                uiConfig: ProApp.buildUiConfigPayload()
            });
            await window.firebaseSet(window.firebaseRef(window.firebaseDb, `tenant_data/${ProApp.state.licenseKey}`), fullTenantData);
        };

        try {
            if (mode === 'push') {
                // 🛡️ Guard: prevent an empty fresh browser/file from accidentally wiping Cloud data
                if (!isSilent && (ProApp.state.transactions || []).length === 0) {
                    const checkSnap = await window.firebaseGet(window.firebaseRef(window.firebaseDb, `tenant_data/${ProApp.state.licenseKey}/transactions`));
                    if (checkSnap.exists() && Object.keys(checkSnap.val() || {}).length > 0) {
                        const ok = confirm('⚠️ ម៉ាស៊ីននេះមិនទាន់មានប្រតិបត្តិការទេ ប៉ុន្តែលើ Cloud មានទិន្នន័យ! តើអ្នកពិតជាចង់រុញទិន្នន័យទទេជាន់លុបលើ Cloud មែនទេ? (បើចង់យកទិន្នន័យចាស់វិញ សូមចុច Cancel រួចចុច «ទាញចុះ»)');
                        if (!ok) return;
                    }
                }
                await pushAllLocalToCloud();
                ProApp.clearPendingSync();
                ProApp.playChimeSound();
                if (!isSilent) ProApp.showToast('☁️ បានរុញទិន្នន័យទាំងអស់ឡើង Cloud ជោគជ័យ ១០០%!', 'success');
                else ProApp.showToast('☁️ ភ្ជាប់អ៊ីនធឺណិតវិញហើយ! បាន Sync ទិន្នន័យទាំងអស់ឡើង Cloud រួចរាល់!', 'success');
            } else if (mode === 'pull') {
                const snap = await window.firebaseGet(window.firebaseRef(window.firebaseDb, `tenant_data/${ProApp.state.licenseKey}`));
                if (snap.exists()) {
                    const d = snap.val();
                    ProApp.state.transactions = [];
                    if (d.transactions) Object.keys(d.transactions).forEach(k => ProApp.state.transactions.push({ id: k, ...d.transactions[k] }));
                    if (d.accounts) ProApp.state.accounts = Array.isArray(d.accounts) ? d.accounts : Object.values(d.accounts);
                    if (d.currencies) ProApp.state.currencies = Array.isArray(d.currencies) ? d.currencies : Object.values(d.currencies);
                    if (d.categories) ProApp.state.categories = Array.isArray(d.categories) ? d.categories : Object.values(d.categories);
                    ProApp.state.shortcuts = d.shortcuts ? (Array.isArray(d.shortcuts) ? d.shortcuts : Object.values(d.shortcuts)) : [];
                    ProApp.state.goals = d.goals ? (Array.isArray(d.goals) ? d.goals : Object.values(d.goals)) : [];
                    ProApp.state.budgets = d.budgets ? (Array.isArray(d.budgets) ? d.budgets : Object.values(d.budgets)) : [];
                    ProApp.state.recurrings = d.recurrings ? (Array.isArray(d.recurrings) ? d.recurrings : Object.values(d.recurrings)) : [];
                    ProApp.state.debts = d.debts ? (Array.isArray(d.debts) ? d.debts : Object.values(d.debts)) : [];
                    ProApp.state.tontines = d.tontines ? (Array.isArray(d.tontines) ? d.tontines : Object.values(d.tontines)) : [];
                    ProApp.state.shoppingList = d.shoppingList ? (Array.isArray(d.shoppingList) ? d.shoppingList : Object.values(d.shoppingList)) : [];
                    ProApp.state.deletedTxIds = ProApp.pruneDeletedTxIds(d.deletedTxIds || {});
                    if (d.uiConfig) ProApp.applyCloudUiConfig(d.uiConfig);
                    ProApp.renderAccountsList(); ProApp.renderCurrenciesList(); ProApp.renderCategoriesList();
                    ProApp.renderFilterAccounts(); ProApp.renderShortcuts(); ProApp.renderTable(); ProApp.updateDashboard();
                }
                ProApp.clearPendingSync();
                ProApp.playChimeSound();
                if (!isSilent) ProApp.showToast('⬇️ បានទាញទិន្នន័យចុងក្រោយពី Cloud ជោគជ័យ!', 'success');
            } else {
                // 🔄 SMART TWO-WAY SYNC (Merge Cloud + Local INCLUDING uiConfig/Telegram so NOTHING is ever wiped!)
                const snap = await window.firebaseGet(window.firebaseRef(window.firebaseDb, `tenant_data/${ProApp.state.licenseKey}`));
                if (snap.exists()) {
                    const d = snap.val();
                    const mergeList = (localArr, cloudRaw) => {
                        const cloudArr = cloudRaw ? (Array.isArray(cloudRaw) ? cloudRaw : Object.values(cloudRaw)) : [];
                        return [...new Set([...(localArr || []), ...cloudArr])].filter(Boolean);
                    };
                    const mergeById = (localArr, cloudRaw) => {
                        const cloudArr = cloudRaw ? (Array.isArray(cloudRaw) ? cloudRaw : Object.values(cloudRaw)) : [];
                        const map = new Map();
                        cloudArr.forEach(item => { if (item && item.id) map.set(item.id, item); });
                        (localArr || []).forEach(item => {
                            if (!item || !item.id) return;
                            const existing = map.get(item.id);
                            if (!existing || (Number(item.updatedAt) || 0) >= (Number(existing.updatedAt) || 0)) {
                                map.set(item.id, item);
                            }
                        });
                        return Array.from(map.values());
                    };
                    // Merge tombstones from both Cloud and Local so deletions never resurrect
                    const mergedDeleted = ProApp.pruneDeletedTxIds(Object.assign({}, d.deletedTxIds || {}, ProApp.state.deletedTxIds || {}));
                    ProApp.state.deletedTxIds = mergedDeleted;

                    // Newest-Wins (updatedAt) 2-way transaction merge excluding tombstoned deletions
                    const txMap = new Map();
                    if (d.transactions) Object.keys(d.transactions).forEach(k => {
                        if (!mergedDeleted[k]) txMap.set(k, { id: k, ...d.transactions[k] });
                    });
                    (ProApp.state.transactions || []).forEach(tx => {
                        if (!tx || !tx.id || mergedDeleted[tx.id]) return;
                        const cloudTx = txMap.get(tx.id);
                        if (!cloudTx || (Number(tx.updatedAt) || 0) >= (Number(cloudTx.updatedAt) || 0)) {
                            txMap.set(tx.id, tx);
                        }
                    });
                    ProApp.state.transactions = Array.from(txMap.values());

                    ProApp.state.accounts = mergeList(ProApp.state.accounts, d.accounts);
                    ProApp.state.currencies = mergeList(ProApp.state.currencies, d.currencies);
                    ProApp.state.categories = mergeList(ProApp.state.categories, d.categories);
                    ProApp.state.shortcuts = mergeById(ProApp.state.shortcuts, d.shortcuts);
                    ProApp.state.goals = mergeById(ProApp.state.goals, d.goals);
                    ProApp.state.budgets = mergeById(ProApp.state.budgets, d.budgets);
                    ProApp.state.recurrings = mergeById(ProApp.state.recurrings, d.recurrings);
                    ProApp.state.debts = mergeById(ProApp.state.debts, d.debts);
                    ProApp.state.tontines = mergeById(ProApp.state.tontines, d.tontines);
                    ProApp.state.shoppingList = mergeById(ProApp.state.shoppingList, d.shoppingList);

                    // Merge uiConfig safely (preserve Cloud Telegram Token/ChatID/PIN/Theme/Title if local is empty/default)
                    if (d.uiConfig) {
                        const c = d.uiConfig;
                        const mergedQuests = {};
                        const qCloud = (c.claimedQuests && typeof c.claimedQuests === 'object') ? c.claimedQuests : {};
                        const qLocal = (ProApp.state.claimedQuests && typeof ProApp.state.claimedQuests === 'object') ? ProApp.state.claimedQuests : {};
                        const allQDays = [...new Set([...Object.keys(qCloud), ...Object.keys(qLocal)])].sort().slice(-7);
                        allQDays.forEach(day => { mergedQuests[day] = Object.assign({}, qCloud[day] || {}, qLocal[day] || {}); });

                        const cloudSongUrls = Array.isArray(c.customSongs) ? c.customSongs.filter(s => s && s.url && !String(s.url).startsWith('blob:')) : [];
                        const localSongsAll = Array.isArray(ProApp.state.customSongs) ? ProApp.state.customSongs : [];
                        const songMap = new Map();
                        cloudSongUrls.forEach(s => songMap.set(s.id || s.url, s));
                        localSongsAll.forEach(s => { if (s && s.url) songMap.set(s.id || s.url, s); });

                        const localUiTs = Number(ProApp.state.uiUpdatedAt) || 0;
                        const cloudUiTs = Number(c.uiUpdatedAt) || 0;
                        const localNewer = localUiTs >= cloudUiTs;
                        const baseUi = localNewer ? { ...c, ...ProApp.buildUiConfigPayload() } : { ...ProApp.buildUiConfigPayload(), ...c };
                        const mergedUi = {
                            ...baseUi,
                            uiUpdatedAt: Math.max(localUiTs, cloudUiTs, Date.now()),
                            bonusXp: Math.max(Number(ProApp.state.bonusXp) || 0, Number(c.bonusXp) || 0),
                            claimedQuests: mergedQuests,
                            customSongs: Array.from(songMap.values()),
                            pinCode: ProApp.state.pinCode || c.pinCode || '',
                            tgBotToken: ProApp.state.tgBotToken || c.tgBotToken || '',
                            tgChatId: ProApp.state.tgChatId || c.tgChatId || '',
                            tgAutoNotify: localNewer ? !!ProApp.state.tgAutoNotify : !!(c.tgAutoNotify || ProApp.state.tgAutoNotify),
                            hiddenAccounts: [...new Set([...(ProApp.state.hiddenAccounts || []), ...(c.hiddenAccounts || [])])]
                        };
                        ProApp.applyCloudUiConfig(mergedUi);
                    }
                }
                const cloudHadData = snap.exists() && snap.val() && snap.val().transactions && Object.keys(snap.val().transactions).length > 0;
                if (!cloudHadData && (ProApp.state.transactions || []).length === 0) {
                    // Nothing on either side yet; avoid pushing empty state
                } else {
                    await pushAllLocalToCloud();
                }
                ProApp.renderAccountsList(); ProApp.renderCurrenciesList(); ProApp.renderCategoriesList();
                ProApp.renderFilterAccounts(); ProApp.renderShortcuts(); ProApp.renderTable(); ProApp.updateDashboard();
                ProApp.clearPendingSync();
                ProApp.playChimeSound();
                if (!isSilent) ProApp.showToast('🔄 Sync ទ្វេទិសជោគជ័យ! ទិន្នន័យទាំងអស់ឡើង Cloud ១០០%!', 'success');
            }
        } catch (err) {
            console.error('Sync error:', err);
            if (!isSilent) ProApp.showToast('❌ Sync មានបញ្ហា សូមពិនិត្យអ៊ីនធឺណិត!', 'error');
        } finally {
            ProApp.isSyncingNow = false;
            ProApp.updateSyncUI();
            ProApp.hideGlobalLoader();
        }
    },
    applyCloudUiConfig: function(data) {
        if (!data) return;
        // ☁️ V13.8: Sync ONLY essential account & financial data from Cloud (NEVER overwrite phone Theme/UI/Wallpaper!)
        if (data.appTitle) ProApp.state.appTitle = data.appTitle;
        if (data.appSubtitle) ProApp.state.appSubtitle = data.appSubtitle;
        if (data.welcomeName !== undefined) ProApp.state.welcomeName = data.welcomeName || '';
        if (data.uiUpdatedAt) ProApp.state.uiUpdatedAt = Math.max(Number(ProApp.state.uiUpdatedAt) || 0, Number(data.uiUpdatedAt) || 0);
        if (data.bonusXp !== undefined) ProApp.state.bonusXp = Number(data.bonusXp) || 0;
        if (data.claimedQuests && typeof data.claimedQuests === 'object') ProApp.state.claimedQuests = data.claimedQuests;
        if (Array.isArray(data.customSongs)) {
            const localMp3s = (ProApp.state.customSongs || []).filter(s => s && (s.isLocal || String(s.url || '').startsWith('blob:')));
            const cloudSongs = data.customSongs.filter(s => s && s.url && !String(s.url).startsWith('blob:'));
            const seenIds = new Set(cloudSongs.map(s => s.id));
            ProApp.state.customSongs = [...cloudSongs, ...localMp3s.filter(s => !seenIds.has(s.id))];
            ProApp.renderMusicLists();
        }
        if (Array.isArray(data.paydayRules)) ProApp.state.paydayRules = data.paydayRules;
        if (data.enabledFeatures && typeof data.enabledFeatures === 'object') ProApp.state.enabledFeatures = Object.assign(ProApp.getDefaultFeatures(), data.enabledFeatures);
        if (data.pinCode !== undefined) ProApp.state.pinCode = data.pinCode;
        if (data.hiddenAccounts) ProApp.state.hiddenAccounts = data.hiddenAccounts;
        if (data.currencyRates && typeof data.currencyRates === 'object') ProApp.state.currencyRates = Object.assign({ USD: 1, KHR: ProApp.state.exchangeRate || 4100 }, data.currencyRates);
        if (data.exchangeRate) {
            ProApp.state.exchangeRate = parseFloat(data.exchangeRate) || 4100;
            ProApp.state.hasSavedExchangeRate = true;
            const rateEl = document.getElementById('exchangeRate');
            if (rateEl) rateEl.value = ProApp.state.exchangeRate;
        }
        if (data.tgBotToken !== undefined) ProApp.state.tgBotToken = data.tgBotToken;
        if (data.tgChatId !== undefined) ProApp.state.tgChatId = data.tgChatId;
        if (data.tgAutoNotify !== undefined) ProApp.state.tgAutoNotify = !!data.tgAutoNotify;
        ProApp.saveUiConfigToLocal();
        const titleEl = document.getElementById('displayAppTitle');
        const subTitleEl = document.getElementById('displayAppSubtitle');
        if (titleEl) titleEl.textContent = ProApp.state.appTitle;
        if (subTitleEl) subTitleEl.textContent = ProApp.state.appSubtitle;
        ProApp.updateXpAndStreakUI();
        ProApp.syncSettingsModalFields();
        ProApp.updateDashboard();
    },
    syncSettingsModalFields: function() {
        const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v ?? ''; };
        setVal('cfgAppTitle', ProApp.state.appTitle || '');
        setVal('cfgAppSubtitle', ProApp.state.appSubtitle || '');
        setVal('cfgWelcomeName', ProApp.state.welcomeName || '');
        const wChk = document.getElementById('cfgWelcomeEnabled'); if (wChk) wChk.checked = ProApp.state.welcomeEnabled !== false;
        setVal('cfgBgImageUrl', ProApp.state.bgImageUrl || '');
        setVal('cfgPinInput', ''); const pinInp = document.getElementById('cfgPinInput'); if (pinInp) pinInp.placeholder = ProApp.hasPinEnabled() ? '🔒 បានដាក់សោររួច' : '••••';
        setVal('cfgTgToken', ProApp.state.tgBotToken || '');
        setVal('cfgTgChatId', ProApp.state.tgChatId || '');
        const tgAutoEl = document.getElementById('cfgTgAuto');
        if (tgAutoEl) tgAutoEl.checked = !!ProApp.state.tgAutoNotify;
        const vis = ProApp.state.visibleSections || {};
        const chkSI = document.getElementById('chkSmartInsight');
        const chkSG = document.getElementById('chkServicesGrid');
        if (chkSI) chkSI.checked = vis['smartInsightContainer'] !== false;
        if (chkSG) chkSG.checked = vis['servicesGridCard'] !== false;
        ProApp.renderDashboardSectionsConfig();
    },

    // ✈️ TELEGRAM BOT NOTIFICATION & SUMMARY
    sendTelegramMessage: async function(text, showStatus = false) {
        const token = (ProApp.state.tgBotToken || '').trim();
        const chatId = (ProApp.state.tgChatId || '').trim();
        if (!token || !chatId) {
            if (showStatus) ProApp.showToast('សូមបញ្ចូល Telegram Bot Token និង Chat ID ជាមុនសិន!', 'error');
            return false;
        }
        try {
            const resp = await fetch(`https://api.telegram.org/bot${encodeURIComponent(token)}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chat_id: chatId, text: text })
            });
            const data = await resp.json();
            if (data && data.ok) {
                if (showStatus) ProApp.showToast('✈️ បានផ្ញើរបាយការណ៍ទៅ Telegram ជោគជ័យ!', 'success');
                return true;
            } else {
                if (showStatus) ProApp.showToast('❌ ផ្ញើមិនជោគជ័យ! សូមពិនិត្យ Token ឬ Chat ID', 'error');
                return false;
            }
        } catch (e) {
            if (showStatus) ProApp.showToast('❌ មិនអាចភ្ជាប់ទៅ Telegram បានទេ!', 'error');
            return false;
        }
    },
    sendTelegramSummary: function() {
        const tokenEl = document.getElementById('cfgTgToken');
        const chatEl = document.getElementById('cfgTgChatId');
        const autoEl = document.getElementById('cfgTgAuto');
        if (tokenEl) ProApp.state.tgBotToken = tokenEl.value.trim();
        if (chatEl) ProApp.state.tgChatId = chatEl.value.trim();
        if (autoEl) ProApp.state.tgAutoNotify = autoEl.checked;
        ProApp.saveUiConfigToCloud();

        const todayStr = ProApp.getLocalDateStr();
        const rate = ProApp.state.exchangeRate || 4100;
        const hidden = ProApp.state.hiddenAccounts || [];
        let tInc = 0, tExp = 0, totalNet = 0;
        (ProApp.state.transactions || []).forEach(tx => {
            if (hidden.includes(tx.acc)) return;
            const incU = ProApp.toUSD(tx.inc, tx.cur);
            const expU = ProApp.toUSD(tx.exp, tx.cur);
            totalNet += (incU - expU);
            if (tx.date && tx.date.split('T')[0] === todayStr && !ProApp.isInternalMovement(tx)) {
                tInc += incU; tExp += expU;
            }
        });
        const msg = `📊 របាយការណ៍សង្ខេបប្រចាំថ្ងៃ (${todayStr})
🏦 ${ProApp.state.appTitle}
━━━━━━━━━━━━━━
🟢 ចំណូលថ្ងៃនេះ៖ $${tInc.toFixed(2)}
🔴 ចំណាយថ្ងៃនេះ៖ $${tExp.toFixed(2)}
💎 សមតុល្យសរុប (Net Worth)៖ $${totalNet.toFixed(2)}
💱 អត្រាប្តូរប្រាក់៖ 1$ = ${rate.toLocaleString()} ៛`;
        ProApp.sendTelegramMessage(msg, true);
    },

    // 🌍 MULTI-LANGUAGE DICTIONARY (KHMER / ENGLISH)
    i18n: {
        km: {
            netWorth: 'សរុបរួម (NET WORTH)',
            mainServices: 'មុខងារសំខាន់ៗ',
            row1: '១ជួរ',
            fullGrid: 'ពេញ',
            srvLedger: 'បញ្ជី',
            srvTransfer: 'ផ្ទេរប្រាក់',
            srvExchange: 'ប្តូរប្រាក់',
            srvDebts: 'បំណុល',
            srvAuto: 'ស្វ័យប្រវត្តិ',
            srvAccounts: 'គណនី',
            srvCategories: 'ប្រភេទ',
            srvCurrencies: 'ខ្នាត',
            srvSettings: 'ការកំណត់',
            accBalances: 'សមតុល្យតាមគណនី',
            savingsGoals: '🐖 គោលដៅសន្សំ',
            btnAdd: 'បន្ថែម',
            monthlyBudgets: '🎯 ថវិកាចំណាយ',
            btnSet: 'កំណត់',
            chartsSectionTitle: 'ក្រាហ្វវិភាគ',
            chartExpCat: 'ចំណាយតាមផ្នែក (ខែនេះ)',
            chartTrend: 'ចំណូល vs ចំណាយ (៦ ខែ)',
            quickShortcuts: '⚡ កត់ត្រារហ័ស៖',
            summaryBanner: 'សង្ខេបចំណូលចំណាយ៖',
            incLabel: 'ចំណូល៖',
            expLabel: 'ចំណាយ៖',
            saveLabel: 'សន្សំ៖',
            btnAddRow: 'បន្ថែមជួរថ្មី',
            navHome: 'ទំព័រដើម',
            navEntry: 'ប្រតិបត្តិការ',
            navReport: 'របាយការណ៍',
            navQuickAdd: 'កត់ត្រា',
            settingsTitle: 'ការកំណត់ប្រព័ន្ធ',
            monthInc: 'ចំណូលខែនេះ',
            monthExp: 'ចំណាយខែនេះ',
            monthNet: 'សល់ខែនេះ',
            debtOweShort: '🔴 ជំពាក់គេ៖',
            debtLentShort: '🟢 គេជំពាក់៖', debtShareShort: '🤝 ចែកគ្នាចេញ៖', safeSpendShort: 'ចាយបានពិត៖',
            trueNetShort: '💎 សុទ្ធពិត៖',
            debtsSectionTitle: '💸 បំណុល (ខ្ចីគេ / គេជំពាក់)',
            btnManageDebt: 'គ្រប់គ្រង',
            searchPlaceholder: 'ស្វែងរកប្រតិបត្តិការ... (Ctrl+K)',
            btnDataTools: 'ទិន្នន័យ',
            tableTotalLabel: 'សរុប (រាយតាមខ្នាត):'
        },
        en: {
            netWorth: 'TOTAL NET WORTH',
            mainServices: 'Quick Services',
            row1: '1 Row',
            fullGrid: 'Full',
            srvLedger: 'Ledger',
            srvTransfer: 'Transfer',
            srvExchange: 'Exchange',
            srvDebts: 'Debts',
            srvAuto: 'Auto-Pay',
            srvAccounts: 'Accounts',
            srvCategories: 'Categories',
            srvCurrencies: 'Currencies',
            srvSettings: 'Settings',
            accBalances: 'Account Balances',
            savingsGoals: '🐖 Savings Goals',
            btnAdd: 'Add',
            monthlyBudgets: '🎯 Monthly Budgets',
            btnSet: 'Setup',
            chartsSectionTitle: 'Analytics Charts',
            chartExpCat: 'Expenses by Category (This Month)',
            chartTrend: 'Income vs Expense (6 Months)',
            quickShortcuts: '⚡ Quick Shortcuts:',
            summaryBanner: 'Period Summary:',
            incLabel: 'Income:',
            expLabel: 'Expense:',
            saveLabel: 'Saved:',
            btnAddRow: 'Add New Row',
            navHome: 'Home',
            navEntry: 'Activity',
            navReport: 'Reports',
            navQuickAdd: 'Quick Add',
            settingsTitle: 'System Settings',
            monthInc: 'Month In',
            monthExp: 'Month Out',
            monthNet: 'Month Net',
            debtOweShort: '🔴 Owe:',
            debtLentShort: '🟢 Lent:', debtShareShort: '🤝 Shared:', safeSpendShort: 'Safe-to-Spend:',
            trueNetShort: '💎 True Net:',
            debtsSectionTitle: '💸 Debts & Loans',
            btnManageDebt: 'Manage',
            searchPlaceholder: 'Search transactions... (Ctrl+K)',
            btnDataTools: 'Data',
            tableTotalLabel: 'Total (by currency):'
        }
    },

    // 🌍 V12.1 COMPLETE BILINGUAL ENGINE (100% STATIC + DYNAMIC ENGLISH TRANSLATION)
    i18nFullMap: {"បញ្ចូលកូដអាជ្ញាប័ណ្ណ (License)": "Enter License Key", "សូមបញ្ចូលកូដអាជ្ញាប័ណ្ណរបស់អ្នក ដើម្បីចូលប្រើប្រាស់ប្រព័ន្ធហិរញ្ញវត្ថុ Pro Cloud។": "Please enter your license key to access Pro Cloud Finance.", "ផ្ទៀងផ្ទាត់ & ចូលប្រើប្រាស់": "Verify & Sign In", "📞 ត្រូវការទិញ ឬបន្តសុពលភាព៖": "📞 Need to purchase or renew:", "បញ្ចូលលេខកូដ PIN ៤ ខ្ទង់": "Enter 4-Digit PIN", "សូមស្វាគមន៍!": "Welcome Back!", "រៀបចំហិរញ្ញវត្ថុរបស់អ្នកដោយភាពវៃឆ្លាត ✨": "Manage your finances smarter ✨", "ចូលប្រើកម្មវិធី": "Enter App", "ចុចត្រង់ណាក៏បាន ដើម្បីចូល និងបន្លឺសំឡេងស្វាគមន៍": "Tap anywhere to enter with welcome sound", "ប្រតិបត្តិការ": "Transactions", "ប្រព័ន្ធគ្រប់គ្រងហិរញ្ញវត្ថុ Pro Cloud": "Pro Cloud Finance System", "ទិន្នន័យ Sync ស្វ័យប្រវត្តិ ☁️": "Auto Cloud Sync ☁️", "កំពុងភ្ជាប់ Cloud...": "Connecting Cloud...", "សរុបរួម (NET WORTH)": "TOTAL NET WORTH", "🔴 ជំពាក់គេ៖": "🔴 I Owe:", "🟢 គេជំពាក់៖": "🟢 Owed to Me:", "💎 សុទ្ធពិត៖": "💎 True Net:", "ចំណូលខែនេះ": "Month Income", "ចំណាយខែនេះ": "Month Expense", "សល់ខែនេះ": "Month Net", "Rate ៛": "Rate ៛", "🔥 0 ថ្ងៃ": "🔥 0 days", "កំពុងវិភាគទិន្នន័យរបស់អ្នក... ✨": "Analyzing your finances... ✨", "មុខងារសំខាន់ៗ": "Quick Services", "១ជួរ": "1 Row", "ពេញ": "Full", "បញ្ជី": "Ledger", "ផ្ទេរប្រាក់": "Transfer", "ប្តូរប្រាក់": "Exchange", "បំណុល": "Debts", "ស្វ័យប្រវត្តិ": "Auto-Pay", "គណនី": "Accounts", "ប្រភេទ": "Categories", "ខ្នាត": "Currencies", "ការកំណត់": "Settings", "បេសកកម្ម & XP": "Quests & XP", "ប្រតិទិនចំណាយ": "Expense Calendar", "គួរទិញឬអត់?": "Can I Afford It?", "ភ្លេង 14 & MP3": "14 Music & MP3", "កាតសង្ខេបខែ": "Monthly Card", "អូសឆ្វេង-ស្ដាំ ↔️": "Swipe Left / Right ↔️", "សមតុល្យតាមគណនី": "Account Balances", "🐖 គោលដៅសន្សំ": "🐖 Savings Goals", "• មិនទាន់មានគោលដៅ": "• No goals yet", "បន្ថែម": "Add", "🎯 ថវិកាចំណាយ": "🎯 Monthly Budgets", "• មិនទាន់បានកំណត់": "• Not set yet", "កំណត់": "Setup", "💸 បំណុល (ខ្ចីគេ / គេជំពាក់)": "💸 Debts & Loans", "• គ្មានបំណុល": "• No debts", "គ្រប់គ្រង": "Manage", "ក្រាហ្វវិភាគ": "Analytics Charts", "ចំណាយតាមផ្នែក (ខែនេះ)": "Expenses by Category (This Month)", "ចំណូល vs ចំណាយ (៦ ខែ)": "Income vs Expense (6 Months)", "សរុបរួម (Net Balance)": "Net Balance", "គ្មានទិន្នន័យ": "No data", "គ្មានចំណាយ": "No expenses", "រហ័ស +": "Quick +", "📅 គ្រប់ពេល": "📅 All Time", "☀️ ថ្ងៃនេះ": "☀️ Today", "🌙 ម្សិលមិញ": "🌙 Yesterday", "🗓️ សប្តាហ៍នេះ": "🗓️ This Week", "📆 ខែនេះ": "📆 This Month", "🎯 ថ្ងៃ/ម៉ោង": "🎯 Custom Date", "📊 ទាំងអស់": "📊 All Types", "🟢 ចំណូល": "🟢 Income", "🔴 ចំណាយ": "🔴 Expense", "បន្ថែមជួរថ្មី": "Add New Row", "ទិន្នន័យ": "Data", "#Tag ព្រឹត្តិការណ៍ (ចុចដើម្បីបូកសរុប)": "#Event Tags (Tap to total)", "✕ លុបតម្រង Tag": "✕ Clear Tag", "សង្ខេបចំណូលចំណាយ៖": "Period Summary:", "ចំណូល៖": "Income:", "ចំណាយ៖": "Expense:", "សន្សំ៖": "Saved:", "សម្អាត": "Clear", "0 ជួរ": "0 rows", "បោះបង់": "Cancel", "ប្តូរប្រភេទ": "Set Category", "ប្តូរគណនី": "Set Account", "លុបទាំងអស់": "Delete All", "ល.រ": "#", "កាលបរិច្ឆេទ": "Date", "ការពិពណ៌នា": "Description", "ចំណូល (10k+5$)": "Income (10k+5$)", "ចំណាយ (10k+5$)": "Expense (10k+5$)", "សកម្មភាព": "Actions", "សរុប (រាយតាមខ្នាត):": "Total (by currency):", "បង្ហាញបន្ថែម (+60)": "Load More (+60)", "បង្ហាញទាំងអស់": "Show All", "របាយការណ៍ប្រចាំថ្ងៃ": "Daily Report", "របាយការណ៍ប្រចាំសប្តាហ៍": "Weekly Report", "របាយការណ៍ប្រចាំខែ": "Monthly Report", "របាយការណ៍ប្រចាំត្រីមាស": "Quarterly Report", "របាយការណ៍ប្រចាំឆ្នាំ": "Yearly Report", "កំណត់ផ្ទាល់ខ្លួន (Custom Range)": "Custom Date Range", "🏦 គ្រប់គណនី": "🏦 All Accounts", "រួមទាំងគណនីលាក់": "Include Hidden Accounts", "បោះពុម្ព": "Print", "របាយការណ៍តាមពេលវេលា": "Report by Period", "ចំណូល": "Income", "ចំណាយ": "Expense", "សមតុល្យ": "Balance", "របាយការណ៍តាមផ្នែក (សរុបរួម)": "Report by Category (Total)", "ផ្នែក / ប្រភេទ": "Category", "ទំព័រដើម": "Home", "កត់ត្រា": "Quick Add", "របាយការណ៍": "Reports", "កែប្រែ": "Edit", "ចម្លង": "Copy", "រូបភាព": "Photo", "ចែកលុយ": "Split Bill", "វិក្កយបត្រ": "Receipt", "លុបទិន្នន័យនេះ": "Delete Transaction", "ការកំណត់ប្រព័ន្ធ": "System Settings", "រចនាបថ • Cloud Sync • សុវត្ថិភាព": "Appearance • Cloud Sync • Security", "ទូទៅ": "General", "សុវត្ថិភាព": "Security", "ដំឡើងជា App (Install PWA)": "Install as App (PWA)", "ដាក់លើ Home Screen ប្រើដូច App ពិតៗ": "Add to Home Screen for native app feel", "ដំឡើង": "Install", "ភាសាប្រព័ន្ធ (Language)": "App Language", "🇰🇭 ខ្មែរ": "🇰🇭 Khmer", "ប្រភេទ Theme (28 ម៉ូដ Luxury & Anime)": "Themes (28 Luxury & Anime Styles)", "បើក Theme Studio ទាំង 28 ម៉ូដ": "Open 28-Theme Studio", "រូបកាបូប / Avatar (1:1 Cropper)": "Wallet Avatar (1:1 Cropper)", "កាត់រូបការ៉េ ៤ ជ្រុង • ស្រាលត្រឹម ~6 KB": "Square 1:1 crop • Ultra-light ~6 KB", "ដូររូប": "Change", "ឈ្មោះកម្មវិធី • ការរៀបរាប់ • ផ្ទាំងស្វាគមន៍៖": "App Title • Subtitle • Welcome Screen:", "បង្ហាញផ្ទាំងស្វាគមន៍ពេលចូល App": "Show Welcome Intro on App Launch", "រូបភាព Background៖": "Background Wallpaper:", "លុប": "Clear", "បង្ហាញ / លាក់ របារខាងលើ": "Show / Hide Top Widgets", "របារ Smart Insight": "Smart Insight Banner", "ប្រអប់មុខងារសំខាន់ៗ (Services)": "Quick Services Grid", "បង្ហាញ / លាក់ & រៀបលំដាប់ Dashboard": "Dashboard Visibility & Order", "ចុច ↑ ↓ ដើម្បីប្តូរទីតាំង": "Tap ↑ ↓ to reorder", "ប្រព័ន្ធ Cloud Sync & Offline": "Cloud Sync & Offline Engine", "ស្ថានភាព៖ កំពុងពិនិត្យ...": "Status: Checking...", "រង់ចាំ Sync": "Pending Sync", "ពេល Sync ចុងក្រោយ៖": "Last Synced:", "បញ្ចូលគ្នា": "Merge Both", "រុញឡើង": "Push Up", "ម៉ាស៊ីន → Cloud": "Device → Cloud", "ទាញចុះ": "Pull Down", "Cloud → ម៉ាស៊ីន": "Cloud → Device", "ជូនដំណឹង Telegram Bot": "Telegram Bot Alerts", "ផ្ញើរបាយការណ៍ & សារចំណូលចំណាយអូតូ": "Auto-send reports & new transaction alerts", "ផ្ញើសារអូតូពេលកត់ត្រាថ្មី": "Auto-notify on new transaction", "ផ្ញើរបាយការណ៍សង្ខេបថ្ងៃនេះទៅ Telegram": "Send Today Summary to Telegram", "សុវត្ថិភាព PIN ៤ ខ្ទង់ & ស្កេនមុខ": "4-Digit PIN & Biometric Lock", "ចាក់សោរកម្មវិធីពេលបើកប្រើប្រាស់": "Lock app automatically on open", "រក្សាទុក": "Save", "FaceID / ក្រយៅដៃ": "FaceID / Fingerprint", "មិនទាន់បានភ្ជាប់ទេ": "Not connected yet", "✅ បានភ្ជាប់ FaceID / ក្រយៅដៃរួចរាល់": "✅ Biometric Unlock Active", "ភ្ជាប់ឥឡូវ": "Connect", "ផ្តាច់ការភ្ជាប់": "Disconnect", "សុវត្ថិភាពកម្រិតខ្ពស់ (V9)": "Enhanced Security (V9+)", "លេខកូដ PIN ត្រូវបានការពារដោយ SHA-256 ហើយផ្ទាំងគ្រប់គ្រងអាជ្ញាប័ណ្ណត្រូវបានបំបែកទៅឯកសារ": "Your PIN is protected with SHA-256 hashing and license admin controls are isolated in", "ដាច់ដោយឡែក។": "separately.", "រក្សាទុកការកំណត់": "Save Settings", "ផ្ទេរប្រាក់រវាងគណនី": "Transfer Between Accounts", "ពីគណនី (ចេញ)៖": "From Account:", "ទៅគណនី (ចូល)៖": "To Account:", "ចំនួនទឹកប្រាក់ (10k+5$)៖": "Amount (supports 10k+5$):", "ខ្នាត/រូបិយប័ណ្ណ៖": "Currency / Unit:", "ការពិពណ៌នា៖": "Description:", "ផ្ទេរប្រាក់ឥឡូវនេះ": "Transfer Now", "ប្តូរប្រាក់ (Exchange)": "Currency Exchange", "ក្នុងគណនី៖": "Account:", "ប្តូរពី (ខ្នាត)៖": "From Currency:", "ទៅជា (ខ្នាត)៖": "To Currency:", "ចំនួនប្តូរចេញ៖": "Sell Amount:", "អត្រា": "Rate", "ចំនួនទទួលបាន៖": "Receive Amount:", "ប្តូរប្រាក់ឥឡូវនេះ": "Exchange Now", "បញ្ជាក់ការលុប": "Confirm Delete", "តើអ្នកពិតជាចង់លុបទិន្នន័យនេះមែនទេ? សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។": "Are you sure you want to delete this item? This action cannot be undone.", "យល់ព្រមលុប": "Confirm Delete", "ចែកលុយគ្នា (Split Bill)": "Split Bill Calculator", "គណនាចំណែកប្រាក់ និងបង្កើតកូដ KHQR។": "Split expenses evenly and generate a KHQR code.", "សរុប (Total)៖": "Total:", "ចំនួនមនុស្ស៖": "People:", "ម្នាក់ត្រូវចេញ (Per Person)": "Per Person", "Scan តាម KHQR": "Scan with KHQR", "បង្កើត QR Code": "Generate QR Code", "វិក្កយបត្រ / RECEIPT": "OFFICIAL RECEIPT", "កាលបរិច្ឆេទ:": "Date:", "លេខរៀង:": "Ref ID:", "គណនី:": "Account:", "សរុប (TOTAL)": "TOTAL", "🙏 សូមអរគុណ (Thank You!)": "🙏 Thank You!", "ទាញយករូបភាព (Save Image)": "Save Receipt Image (PNG)", "កត់ត្រារហ័សឆ្លាតវៃ & សម្លេង": "Smart Quick Add & Voice", "គ្រាន់តែវាយអត្ថបទ ឬនិយាយ ឧទាហរណ៍៖": "Type or speak naturally, e.g.:", "\"ចំណាយថ្លៃបាយ 20k ពីកុង ABA\"": "\"Lunch 20k from ABA\"", "ឬ": "or", "\"កាហ្វេ 2$+5000\"": "\"Coffee 2$+5000\"", "ចុចដើម្បីនិយាយ (Khmer)": "Tap to Speak (Voice)", "គ្រប់គ្រងគណនី": "Manage Accounts", "Emoji៖": "Emoji:", "👁️ បង្ហាញទាំងអស់": "👁️ Show All", "បិទ": "Close", "គ្រប់គ្រងខ្នាត": "Manage Currencies", "គ្រប់គ្រងប្រភេទ": "Manage Categories", "កែសម្រួលប៊ូតុងរហ័ស": "Edit Quick Shortcuts", "ឈ្មោះប៊ូតុង៖": "Shortcut Label:", "ប្រភេទ៖": "Category:", "គណនី៖": "Account:", "សកម្មភាព៖": "Type:", "ចំណាយ (-)": "Expense (-)", "ចំណូល (+)": "Income (+)", "ចំនួនទឹកប្រាក់៖": "Amount:", "ខ្នាត៖": "Currency:", "បន្ថែមប៊ូតុងថ្មី": "Add New Shortcut", "បញ្ជីប៊ូតុងមានស្រាប់ (ចុច ↑ ↓ ដើម្បីរៀបលំដាប់)៖": "Existing Shortcuts (Tap ↑ ↓ to reorder):", "គោលដៅសន្សំប្រាក់": "Savings Goals", "ឈ្មោះគោលដៅ៖": "Goal Name:", "🔗 ភ្ជាប់ជាមួយគណនី៖": "🔗 Linked Account:", "ចំនួនដៅសរុប៖": "Target Amount:", "សន្សំបានបច្ចុប្បន្ន៖": "Current Saved:", "បញ្ជីគោលដៅ (ចុច ↑ ↓ ដើម្បីរៀបលំដាប់)៖": "Savings Goals List (Tap ↑ ↓ to reorder):", "កំណត់ថវិកាចំណាយ": "Monthly Budget Setup", "ប្រភេទចំណាយ៖": "Expense Category:", "ថវិកាអតិបរមា៖": "Budget Limit:", "បូកគ្រប់រូបិយប័ណ្ណអូតូតាម Rate": "Auto-sum all currencies by rate", "បញ្ជីថវិកា (ចុច ↑ ↓ ដើម្បីរៀបលំដាប់)៖": "Budgets List (Tap ↑ ↓ to reorder):", "កត់ត្រាស្វ័យប្រវត្តិ": "Auto-Recurring Bills", "រៀងរាល់ថ្ងៃទី៖": "Day of Month:", "បន្ថែមការកំណត់ស្វ័យប្រវត្តិ": "Add Recurring Entry", "បញ្ជីកត់ត្រាស្វ័យប្រវត្តិ (ចុច ↑ ↓ ដើម្បីរៀបលំដាប់)៖": "Recurring List (Tap ↑ ↓ to reorder):", "កែប្រែប្រតិបត្តិការ": "Edit Transaction", "កាលបរិច្ឆេទ & ម៉ោង៖": "Date & Time:", "គ្មានរូបវិក្កយបត្រភ្ជាប់": "No receipt photo attached", "មើលរូប": "View Photo", "ភ្ជាប់រូប": "Attach Photo", "រក្សាទុកការកែប្រែ": "Save Changes", "កត់ចំណាយរហ័ស": "Quick Add Expense", "ចំនួនចំណាយ (ឧ. 5$ ឬ 20k)៖": "Expense Amount (e.g. 5$ or 20k):", "ការពិពណ៌នា (ស្រេចចិត្ត)៖": "Description (optional):", "កត់ចំណាយឥឡូវ": "Add Expense Now", "គ្រប់គ្រងបំណុល (ខ្ចីគេ / គេជំពាក់)": "Manage Debts & Loans", "ឈ្មោះបុគ្គល / ស្ថាប័ន៖": "Person / Institution:", "ប្រភេទបំណុល៖": "Debt Type:", "🔴 ខ្ញុំជំពាក់គេ (ខ្ចីគេ)": "🔴 I Owe (Borrowed)", "🟢 គេជំពាក់ខ្ញុំ (ឱ្យគេខ្ចី)": "🟢 Owed to Me (Lent)", "គណនីសាច់ប្រាក់៖": "Cash Account:", "ទឹកប្រាក់ដើម៖": "Principal Amount:", "ថ្ងៃកំណត់សង (ស្រេចចិត្ត)៖": "Due Date (optional):", "កំណត់ចំណាំ៖": "Notes:", "កត់ចូលសាច់ប្រាក់គណនីអូតូ (មិនរាប់ជាចំណូល/ចំណាយ)": "Auto-update account balance (excluded from P&L)", "រក្សាទុកបំណុល": "Save Debt", "បញ្ជីបំណុលទាំងអស់ (ចុច «សង» ដើម្បីកត់ត្រាការសងប្រាក់)៖": "All Debts (Tap \"Pay\" to record repayment):", "កត់ត្រាការសងបំណុល": "Record Debt Repayment", "ចំនួនទឹកប្រាក់សង (ឬចុច «សងផ្តាច់»)៖": "Payment Amount (or tap \"Pay Full\"):", "សងផ្តាច់": "Pay Full", "តាមគណនី៖": "Via Account:", "កត់ចូលសាច់ប្រាក់គណនីអូតូ": "Auto-update account balance", "បញ្ជាក់ការសង": "Confirm Repayment", "រូបភាពវិក្កយបត្រភ្ជាប់": "Attached Receipt Photo", "ប្តូររូបថ្មី": "Change Photo", "លុបរូប": "Remove Photo", "ដូររូបកាបូប & កាត់ការ៉េ ៤ ជ្រុង (1:1)": "Change Avatar & 1:1 Square Cropper", "បង្រួមអូតូ 160×160px • មិនស៊ីមេ Cloud ទេ": "Auto-compressed 160×160px • Ultra-light", "ចុចជ្រើសរូបភាពពីម៉ាស៊ីន": "Tap to Pick Image from Device", "អូសរំកិល & ពង្រីកក្នុងការ៉េ ៤ ជ្រុង": "Drag & zoom inside the square box", "ជ្រើសរូបថ្មី": "Pick Photo", "ពង្រីក / បង្រួម (Zoom)": "Zoom In / Out", "រូបរាងស៊ុម៖": "Frame Shape:", "⬜ ការ៉េជ្រុងមូល": "⬜ Rounded Square", "⚪ រង្វង់មូល": "⚪ Circle", "ឬជ្រើសរូប Icon ស្អាតៗមានស្រាប់ (0 KB)៖": "Or choose a built-in icon (0 KB):", "រូបដើម": "Reset", "កាត់ & រក្សាទុករូប": "Crop & Save Avatar", "Theme Studio — 28 ម៉ូដ + Live Effects": "Theme Studio — 28 Styles + Live FX", "កំពុងប្រើ៖ Classic Royal Blue": "Active: Classic Royal Blue", "✨ ទាំងអស់ (28)": "✨ All (28)", "👑 Luxury ងងឹត (7)": "👑 Dark Luxury (7)", "💎 Luxury ភ្លឺ (7)": "💎 Light Luxury (7)", "⛩️ Anime ល្បីៗ (14)": "⛩️ Famous Anime (14)", "Live Effects & ផ្ទុះពេលចុច": "Live FX & Tap Burst", "សំឡេង Effect តាម Theme": "Theme Sound Effects", "កំពុងមានរូប Background ផ្ទាល់ខ្លួនបាំងផ្ទៃ Theme": "Custom wallpaper is covering theme background", "ដករូបចេញ": "Remove BG", "ចៃដន្យ": "Random", "សាក Welcome": "Preview Intro", "រួចរាល់": "Done", "Music Studio — 14 ភ្លេង & ចម្រៀង MP3": "Music Studio — 14 Tracks & MP3 Songs", "មិនទាន់ចាក់ភ្លេងទេ • ចុចបទណាមួយដើម្បីស្តាប់": "Not playing • Tap any track to listen", "បានផ្អាក • ចុច Play ឬរើសបទដើម្បីស្តាប់": "Paused • Tap Play or select a track", "🎹 ១៤ ភ្លេងក្នុង App (0 KB)": "🎹 14 Built-in Tracks (0 KB)", "🎤 ចម្រៀង MP3 / URL": "🎤 Custom MP3 / URL Songs", "ដូរភ្លេងអូតូតាម Theme (Auto-Match)": "Auto-Match Music to Active Theme", "📁 ជ្រើសចម្រៀង MP3 ពីទូរស័ព្ទ/កុំព្យូទ័រ៖": "📁 Pick MP3 Songs from Device:", "+ ជ្រើស MP3": "+ Pick MP3", "ឬបន្ថែម Link ចម្រៀង (URL / ./music/song.mp3)៖": "Or add a Song URL / ./music/song.mp3:", "បេសកកម្មប្រចាំថ្ងៃ & កម្រិត XP": "Daily Quests & XP Rank", "បង្កើន Rank តាម Theme ដែលអ្នកប្រើ": "Level up your rank by active theme", "កម្រិតបច្ចុប្បន្ន (CURRENT RANK)": "CURRENT RANK", "🔥 0 ថ្ងៃជាប់គ្នា": "🔥 0-day streak", "សល់ 100 XP ទៀតឡើងកម្រិតបន្ទាប់!": "100 XP left to next level!", "ប្រតិទិនចំណូល-ចំណាយ (Heatmap)": "Expense Calendar Heatmap", "🔥 កត់ត្រាជាប់គ្នា 0 ថ្ងៃ": "🔥 0-day logging streak", "ខែ ១១ ឆ្នាំ ២០២៦": "Nov 2026", "អាទិត្យ": "Weeks", "ចន្ទ": "Mon", "អង្គារ": "Tue", "ពុធ": "Wed", "ព្រហ": "Thu", "សុក្រ": "Fri", "សៅរ៍": "Sat", "សល់លុយ": "Saved", "ចាយមធ្យម": "Medium Spend", "ចាយច្រើន": "High Spend", "ចុចលើថ្ងៃណាមួយក្នុងប្រតិទិន ដើម្បីមើលប្រតិបត្តិការថ្ងៃនោះ": "Tap any day on the calendar to view its transactions", "ម៉ាស៊ីនគិត «គួរទិញឬអត់?»": "\"Can I Afford It?\" Calculator", "វិភាគតាមសមតុល្យសុទ្ធ & ល្បឿនសន្សំពិតរបស់អ្នក": "Analyzed from your true balance & savings speed", "ឈ្មោះរបស់ដែលចង់ទិញ៖": "Item Name:", "តម្លៃ (ឧ. 350$ ឬ 1.2m)៖": "Price (e.g. 350$ or 1.2m):", "KHR (៛)": "KHR (៛)", "បញ្ចូលតម្លៃខាងលើ ដើម្បីឱ្យប្រព័ន្ធវិភាគភ្លាមៗ ✨": "Enter a price above for instant affordability analysis ✨", "🐖 បង្កើតជាគោលដៅសន្សំ": "🐖 Save as Savings Goal", "👁️ លាក់តួលេខលុយពិត (បង្ហាញតែ %)": "👁️ Hide Exact Amounts (Show % Only)", "អត្រាសន្សំខែនេះ": "Monthly Savings Rate", "កម្រិត & Streak": "Rank & Streak", "ចាយច្រើនជាងគេ៖": "Top Expense:", "ទាញយករូបភាពកាតសង្ខេប (Save PNG)": "Save Summary Card (PNG)", "គ្រប់គ្រងឯកសារ & ទិន្នន័យ": "Files & Data Management", "នាំចូល Excel (Import)": "Import Excel / CSV", "ទាញយក Excel (Export)": "Export Excel (.xlsx)", "រក្សាទុក Backup (JSON)": "Download Backup (JSON)", "ស្តារទិន្នន័យ Restore (JSON)": "Restore Backup (JSON)", "លុបប្រតិបត្តិការទាំងអស់": "Clear All Transactions", "Sort A to Z (តូច → ធំ)": "Sort A to Z (Low → High)", "Sort Z to A (ធំ → តូច)": "Sort Z to A (High → Low)", "Custom Sort... (តម្រៀបច្រើនជាន់)": "Custom Sort (Multi-Level)...", "Filter (បើក/បិទ ព្រួញតម្រង)": "Toggle Column Filter Arrows", "Clear (សម្អាតតម្រងទាំងអស់)": "Clear All Filters", "Reapply (អនុវត្តម្តងទៀត)": "Reapply Filters", "តម្រងជួរឈរ": "Column Filter", "🔢 ច្រោះតាមចំនួនទឹកប្រាក់ (Number Filter)": "🔢 Number Range Filter", "> 0 ប៉ុណ្ណោះ": "> 0 Only", "(ជ្រើសទាំងអស់ / Select All)": "(Select All)", "យល់ព្រម (OK)": "Apply (OK)", "Custom Sort (តម្រៀបច្រើនជាន់ដូច Excel)": "Custom Multi-Level Sort", "បន្ថែមលំដាប់តម្រៀបតាមជួរឈរ៖": "Add column sort priority:", "បន្ថែមជាន់ (Add Level)": "Add Level", "លំនាំដើម": "Reset", "យល់ព្រមតម្រៀប (OK)": "Apply Sort (OK)", "សាកសំឡេង": "Test Sound", "🔊 សាកសំឡេង": "🔊 Test Sound", "កំពុង Sync...": "Syncing...", "Online (រង់ចាំ Sync)": "Online (Pending Sync)", "ស្ថានភាព៖ ⏳ កំពុង Sync ទិន្នន័យជាមួយ Cloud...": "Status: ⏳ Syncing with Cloud...", "ស្ថានភាព៖ 🟡 មានទិន្នន័យថ្មីមិនទាន់ Sync": "Status: 🟡 Unsynced local changes", "ស្ថានភាព៖ 🟢 ភ្ជាប់ Cloud ជោគជ័យ (Real-Time)": "Status: 🟢 Connected to Cloud (Real-Time)", "ស្ថានភាព៖ 🟠 កំពុងប្រើ Offline (ទិន្នន័យរក្សាក្នុងម៉ាស៊ីន និង Sync អូតូពេលមានអ៊ីនធឺណិត)": "Status: 🟠 Offline Mode (Saved locally, auto-syncs online)", "ចូលពិនិត្យហិរញ្ញវត្ថុប្រចាំថ្ងៃ (Daily Check-in)": "Daily Finance Check-in", "កត់ត្រាយ៉ាងតិច ១ ប្រតិបត្តិការថ្ងៃនេះ": "Log at least 1 transaction today", "កត់ត្រាបាន ៣ ប្រតិបត្តិការឡើងទៅថ្ងៃនេះ": "Log 3 or more transactions today", "រក្សាចំណាយថ្ងៃនេះមិនឱ្យលើសមធ្យមភាគ": "Keep today spending under daily average", "បង្កើតគោលដៅសន្សំ ឬ ចាយតិចជាងមធ្យម": "Stay under daily average spending", "✓ ទទួលរួច": "✓ Claimed", "មិនទាន់គ្រប់": "In Progress", "ទិញបានដោយសុវត្ថិភាព!": "Safe to Buy!", "មិនទាន់គួរទិញទេ! (ខ្វះសាច់ប្រាក់)": "Not Recommended Yet! (Insufficient Cash)", "ប្រយ័ត្ន! ប៉ះពាល់ថវិកាខែនេះ": "Caution! Impacts Your Cash Buffer", "សាច់ប្រាក់សុទ្ធពិត": "True Available Cash", "តម្លៃរបស់ (USD)": "Item Cost (USD)", "មិនទាន់មានចម្រៀង MP3 ទេ • ចុច «+ ជ្រើស MP3» ខាងលើដើម្បីស្តាប់ចម្រៀងរបស់អ្នក 🎤": "No MP3 songs yet • Tap \"+ Pick MP3\" above to play your music 🎤", "📱 ពីម៉ាស៊ីន (Session)": "📱 From Device (Session)", "មិនទាន់មាន": "None yet", "មិនទាន់មានប្រតិបត្តិការទេ": "No transactions yet", "មិនទាន់មានគោលដៅសន្សំទេ": "No savings goals yet", "មិនទាន់មានថវិកាទេ": "No budgets set yet", "មិនទាន់មានកំណត់ត្រាបំណុលទេ": "No debts recorded yet", "មិនទាន់មានកត់ត្រាស្វ័យប្រវត្តិទេ": "No recurring bills set yet", "គ្មាន (កំណត់ចំនួនដោយដៃ)": "None (Manual amount)", "គ្រប់គណនី": "All Accounts", "គ្រប់គណនីទាំងអស់ (ALL)": "All Accounts (ALL)", "សង": "Pay", "សងរួច ✅": "Paid ✅", "🔴 ជំពាក់គេ": "🔴 I Owe", "🟢 គេជំពាក់": "🟢 Owed to Me", "បានលាក់": "Hidden", "សមតុល្យគណនី": "Account Balances", "ថវិកាចំណាយ": "Monthly Budgets", "បំណុល (ខ្ចី/ជំពាក់)": "Debts & Loans", "មិនមានទិន្នន័យត្រូវនឹងតម្រងទេ (សាកល្បងសម្អាតតម្រង ឬប្តូរកាលបរិច្ឆេទ)": "No matching transactions (try clearing filters or changing period)", "https://... ឬ ./music/a.mp3": "https://... or ./music/song.mp3", "ការរៀបរាប់...": "Subtitle / description...", "ចាប់ពី (Min)": "Min", "ឈ្មោះខ្នាតថ្មី...": "New currency code...", "ឈ្មោះគណនីថ្មី...": "New account name...", "ឈ្មោះចម្រៀង...": "Song title...", "ឈ្មោះប្រព័ន្ធ...": "App title...", "ឈ្មោះប្រភេទថ្មី...": "New category name...", "ឈ្មោះម្ចាស់គណនីលើផ្ទាំងស្វាគមន៍ (ស្រេចចិត្ត)...": "Owner name for Welcome Screen (optional)...", "ដល់ (Max)": "Max", "មូលហេតុ...": "Reason / note...", "វាយចំណាយនៅទីនេះ...": "Type expense here (e.g. Coffee 3$ ABA)...", "សងលើកទី...": "Installment note...", "ស្វែងរកក្នុងជួរឈរ...": "Search values...", "ស្វែងរកប្រតិបត្តិការ... (Ctrl+K)": "Search transactions... (Ctrl+K)", "ឧ. PRO-8888-9999": "e.g. PRO-8888-9999", "ឧ. ទិញម៉ូតូ...": "e.g. Buy Motorbike...", "ឧ. ទិញអាហារថ្ងៃត្រង់...": "e.g. Lunch...", "ឧ. ទូរស័ព្ទថ្មី, កង់, កុំព្យូទ័រ...": "e.g. New Phone, Laptop...", "ឧ. បង់ថ្លៃទឹកភ្លើង...": "e.g. Electricity / Rent...", "ឧ. សុផា, ធនាគារ...": "e.g. Alex, Bank...", "ឧ. ☕ កាហ្វេ": "e.g. ☕ Coffee", "ឬបិទភ្ជាប់ Link URL រូបភាព...": "Or paste image URL...", "🔒 បានដាក់សោររួច": "🔒 PIN Enabled", "ខ្មៅកាំម្ញី & មាស VIP": "Velvet Black & VIP Gold", "បៃតងមរកត & មាស Fintech": "Emerald Green & Fintech Gold", "ខៀវរាត្រី & Cyan ទំនើប": "Midnight Blue & Modern Cyan", "ស្វាយរាជវង្ស & Neon Orchid": "Royal Violet & Neon Orchid", "ស្រាក្រហមប្រណីត & Rose Gold": "Luxury Burgundy & Rose Gold", "កាហ្វេដុតងងឹត & ទង់ដែង": "Dark Espresso & Warm Copper", "ទីតានីញ៉ូម & ប្រាក់រលោង": "Brushed Titanium & Silver", "សស្អាត & ខៀវធនាគារ Pro": "Clean White & Pro Banking Blue", "ក្រែមភ្លុក & មាសសណ្ឋាគារ ៥★": "Ivory Cream & 5★ Hotel Gold", "បៃតងខ្ចី & មរកតសម័យថ្មី": "Soft Mint & Modern Emerald", "ស្វាយឡាវេនឌឺ & កញ្ចក់ថ្លា": "Frost Lavender & Clear Glass", "ផ្កាឈូកគុជ & ក្រហមប៊ឺរី": "Rose Pearl & Berry Blush", "ទឹកកកត្រជាក់ភ្នែក Minimal": "Cool Glacier Minimalist", "ថ្ងៃលិចមាស & Coral ថាមពល": "Golden Sunset & Vibrant Coral", "ដុតភ្លើងទេវតា • Azure Lotus Flame": "Heavenly Flame • Azure Lotus", "មានបំណុលដល់ថ្ងៃសង!": "Debt Due-Date Reminder!", "ចុចដើម្បីមើល និងកត់ត្រាការសង": "Tap to view & record repayment", "Music Studio • ចុចដើម្បីបើក": "Music Studio • Tap to open", "⚡ ទម្រង់ចុចរើស": "⚡ Fast Form", "🎤 វាយអត្ថបទ / សម្លេង": "🎤 Smart Text / Voice", "🔴 ចំណាយ (-)": "🔴 Expense (-)", "🟢 ចំណូល (+)": "🟢 Income (+)", "រូប": "Photo", "រក្សាទុកប្រតិបត្តិការ": "Save Transaction", "ការពិពណ៌នា (អាចដាក់ #Tag ឧ. #ដើរលេង)...": "Description (supports #Tag e.g. #trip)...", "ជំនួយការរៀបចំប្រព័ន្ធ (Setup Wizard)": "First-Time Setup Wizard", "បើកណែនាំ": "Launch", "រៀបចំប្រព័ន្ធ Pro Cloud": "Pro Cloud Setup Wizard", "ជំហានទី 1 / 3 • ជ្រើសរើសភាសា": "Step 1 / 3 • Choose Language", "សូមជ្រើសរើសភាសាប្រើប្រាស់ (Select Language)": "Choose Your Preferred Language", "ភាសាខ្មែរ": "Khmer", "ជ្រើសរើសម៉ូដ Theme ដែលអ្នកពេញចិត្ត": "Pick Your Favorite Theme", "អ្នកអាចប្តូរបានទាំង ២៨ ម៉ូដគ្រប់ពេល": "You can switch across all 28 themes anytime", "កំណត់ឈ្មោះស្វាគមន៍ & អត្រាប្តូរប្រាក់": "Welcome Name & Exchange Rate", "ឈ្មោះលើផ្ទាំងស្វាគមន៍ (ស្រេចចិត្ត)៖": "Welcome Screen Name (optional):", "អត្រាប្តូរប្រាក់ (1$ = ? ៛)៖": "Exchange Rate (1$ = ? KHR):", "ត្រឡប់ក្រោយ": "Back", "បន្ទាប់ →": "Next →", "🚀 ចាប់ផ្តើមប្រើប្រាស់": "🚀 Get Started", "📱 រក្សាក្នុងម៉ាស៊ីន (Offline)": "📱 Saved Offline (Device)", "បិទការរំលឹក": "Dismiss alert", "ផ្អាក / ចាក់": "Play / Pause", "បទបន្ទាប់": "Next track", "បិទភ្លេង": "Stop music", "ចាក់ចៃដន្យ (Shuffle)": "Shuffle", "ចាក់ឡើងវិញ (Loop 1)": "Loop Track", "ភ្ជាប់រូបវិក្កយបត្រ": "Attach receipt photo", "+ កត់ត្រាថ្ងៃនេះ": "+ Add Entry", "💡 ចុចទាញខ្សែអំពូល": "💡 Tap cord to toggle lamp", "☀️ ថ្ងៃ (Light)": "☀️ Day (Light)", "✨ ពណ៌ភ្លើង Accent (Hue)": "✨ Accent Glow (Hue)", "ផ្ទាំង Bento សង្ខេប": "Bento Overview", "ផែនទីលំហូរប្រាក់": "Money Hierarchy", "Theme Studio (36 ម៉ូដ)": "Theme Studio (36 Styles)", "ផ្ទាំង Bento": "Bento View", "ផែនទីប្រាក់": "Money Tree", "ក្រាហ្វអូសមើលលំហូរចំណាយ ១៤ ថ្ងៃចុងក្រោយ": "Interactive 14-Day Expense Curve", "អូសដៃលើក្រាហ្វដើម្បីមើលតួលេខតាមថ្ងៃ ↔️": "Slide across graph to inspect daily spend ↔️", "ចំណូល ១៤ ថ្ងៃ": "14-Day Income", "ចំណាយ ១៤ ថ្ងៃ": "14-Day Expense", "សុទ្ធ ១៤ ថ្ងៃ": "14-Day Net", "មធ្យមចាយ/ថ្ងៃ": "Daily Avg", "រូបរាងស៊ុម ៥ ម៉ូដ (Border Radius)៖": "5 Frame Shapes (Border Radius):", "🍃 ស្លឹក": "🍃 Leaf", "Theme Studio — 36 ម៉ូដ + 3D Studio": "Theme Studio — 36 Styles + 3D Studio", "✨ ទាំងអស់ (36)": "✨ All (36)", "⛩️ Anime (14)": "⛩️ Anime (14)", "ប្រភេទ Theme (36 ម៉ូដ Luxury, Anime & 3D)": "Themes (36 Luxury, Anime & 3D Styles)", "បើក Theme Studio ទាំង 36 ម៉ូដ": "Open 36-Theme Studio", "រចនាបថ UI Studio (V13)": "UI Controls Studio (V13)", "ម៉ូដរបារខាងក្រោម (Nav Bar)៖": "Bottom Nav Bar Style:", "ម៉ូដកុងតាក់បិទ/បើក (Switch Style)៖": "Toggle Switch Style:", "ចលនា Loading (Sync Loader)៖": "Sync Loader Animation:", "⚪ លោត": "⚪ Bounce", "បង្ហាញនាឡិកា Amber Flip Clock": "Show Live Amber Flip Clock", "ផ្ទាំង Bento សង្ខេបហិរញ្ញវត្ថុ": "Financial Bento Overview", "មើលទិន្នន័យសំខាន់ៗទាំងអស់ក្នុង ១ ផ្ទាំង": "All key financial metrics in one bento grid", "ផែនទីលំហូរប្រាក់ (Money Hierarchy)": "Money Flow Hierarchy Tree", "ទ្រព្យសរុប → គណនី → ប្រភេទចំណាយធំៗ": "Net Worth → Accounts → Top Expenses", "កញ្ចក់រាវ & ពពុះពន្លឺ Pastel": "Liquid Glass & Pastel Aura", "ខ្មៅ Matte & នាឡិកាពណ៌មាស": "Matte Obsidian & Amber Clock", "កញ្ចក់ 3D & រង្វង់រលកពណ៌ខៀវ": "3D Frosted Glass & Ripple Rings", "កាត Foil ឥន្ទធនូ 3D Tilt": "Rainbow Foil & 3D Tilt Card", "បៃតងព្រៃជ្រៅ & លង្ហិនមាស": "Deep Forest & Antique Brass", "អំពូលភ្លើងមាស & ខ្មៅកក់ក្តៅ": "Warm Golden Lamp & Obsidian", "Gothic ងងឹត & ប្រចៀវ Pixel": "Dark Gothic & Pixel Bat", "ផ្ទៃមេឃភ្លឺថ្លា & ភ្នំពណ៌ខៀវ": "Clear Sky & Blue Mountains", "ចុចទាញខ្សែអំពូលបើក/បិទភ្លើង": "Pull cord to toggle lamp light", "បើក Menu": "Open Menu", "បើក Menu ខាងឆ្វេង": "Open Sidebar Menu", "បង្វិលកាត 3D": "Flip Card 3D", "មើលប្រតិបត្តិការ": "View Transactions", "ចុចដើម្បី Backup JSON ភ្លាម": "Tap for instant JSON Backup", "ចាយច្រើនជាងគេខែនេះ": "Top Expense This Month", "គោលដៅ": "Goals", "LEVEL 2 • គណនីសំខាន់ៗ": "LEVEL 2 • TOP ACCOUNTS", "LEVEL 3 • ចំណាយធំជាងគេខែនេះ": "LEVEL 3 • TOP MONTHLY EXPENSES", "ទំព័រសំខាន់": "Main Pages", "ឧបករណ៍វិភាគ & កម្សាន្ត": "Analytics & Fun Tools", "រចនាបថ & ប្រព័ន្ធ": "Appearance & System", "UI Studio (Nav / Switch)": "UI Studio (Nav / Switch)", "ចាកចេញពីគណនី": "Sign Out", "បេសកកម្ម": "Quests", "ប្រតិទិន": "Calendar", "ភ្លេង": "Music", "ផ្សេងៗ": "More", "សោរ": "Lock", "✨ ពណ៌ភ្លើង Accent ផ្ទាល់ខ្លួន (Hue)៖": "✨ Custom Accent Glow (Hue):", "🎨 ប្តូរ Theme ទាំង 36 ម៉ូដ": "🎨 Switch 36 Themes", "អ្នកអាចប្តូរបានទាំង ៣៦ ម៉ូដគ្រប់ពេល": "You can switch across all 36 themes anytime", "កញ្ចក់រាវភ្លឺថ្លា — គ្រប់គ្រងហិរញ្ញវត្ថុយ៉ាងស្រាល និងរលូន!": "Crystal liquid glass — smooth & effortless finance control!", "គ្រប់វិនាទីមានតម្លៃ — តាមដានលំហូរប្រាក់ទាន់ពេលវេលា!": "Every second counts — track your cashflow in real time!", "ពន្លឺកញ្ចក់ 3D ត្រជាក់ភ្នែក — វិភាគទិន្នន័យច្បាស់គ្រប់ជ្រុង!": "Cool 3D frosted glass — clear analytics from every angle!", "ពន្លឺឥន្ទធនូ 3D Foil — កត់ត្រាហិរញ្ញវត្ថុបែបទំនើប!": "Rainbow 3D foil sheen — modern personal finance tracking!", "រឹងមាំដូចដើមឈើធំ — សន្សំ និងពង្រីកទ្រព្យរយៈពេលវែង!": "Strong as a forest — save & grow long-term wealth!", "ពន្លឺអំពូលមាសកក់ក្តៅ — រៀបចំផែនការហិរញ្ញវត្ថុដោយស្ងប់ចិត្ត!": "Warm golden lamp light — plan your finances with calm focus!", "Gothic Vault Online — ការពារសមតុល្យរបស់អ្នកគ្រប់ពេល!": "Gothic Vault Online — protecting your balance 24/7!", "ថ្ងៃថ្មីដ៏ភ្លឺថ្លា — ចាប់ផ្តើមគ្រប់គ្រងចំណូលចំណាយដោយវៃឆ្លាត!": "A bright new horizon — manage income & expenses smartly!", "បានទាញយក Backup JSON ស្អាត ១០០%!": "Clean JSON Backup Downloaded (100%)!", "✅ បានរក្សាទុកការកំណត់រួចរាល់!": "✅ Settings Saved Successfully!", "🚀 រៀបចំប្រព័ន្ធ Pro Cloud រួចរាល់!": "🚀 Pro Cloud Setup Complete!", "🧭 ម៉ូដបង្ហាញអេក្រង់": "🧭 Display Mode", "🌿 សាមញ្ញ": "🌿 Simple", "🚀 ពេញ (Pro)": "🚀 Full (Pro)", "ម៉ូដអេក្រង់ (Simple / Pro)": "Display Mode (Simple / Pro)", "សាមញ្ញស្រឡះភ្នែក ឬ បង្ហាញមុខងារពេញ": "Clean minimal view or full Pro tools", "🌿 បានប្តូរទៅម៉ូដសាមញ្ញ (Simple Mode) — ស្រឡះស្អាត!": "🌿 Simple Mode Active — Clean & Minimal!", "🚀 បានប្តូរទៅម៉ូដពេញ (Pro Mode) — បង្ហាញមុខងារទាំងអស់!": "🚀 Pro Mode Active — All Features Unlocked!", "☁️ ទិន្នន័យហិរញ្ញវត្ថុទាំងអស់រក្សាក្នុង Cloud អូតូ • 📱 រូបរាង (Theme/UI) រក្សាក្នុងទូរស័ព្ទផ្ទាល់ដើម្បីលឿន និងមិនជាន់គ្នា": "☁️ All financial data syncs to Cloud automatically • 📱 Appearance (Theme/UI) stays local on this device for instant speed", "✅ បានរក្សាទុករូប Background ក្នុងម៉ាស៊ីនរួចរាល់!": "✅ Background Wallpaper Saved Locally on Device!", "សូមចុច ⋮ ឬ ⋯ រួចជ្រើស «បើកក្នុង Chrome / Safari» ដើម្បីដំឡើង App & ស្កេនមុខ!": "Tap ⋮ or ⋯ then \"Open in Chrome / Safari\" for PWA Install & FaceID!", "គណនាចំណែកប្រាក់ & បង្ហាញ KHQR ពិត": "Calculate share & show your real KHQR", "ស្កេន KHQR បាញ់លុយផ្ទាល់": "Scan KHQR to Pay Directly", "ដាក់រូប KHQR ពិត (ABA/ACLEDA)": "Upload Real KHQR (ABA/ACLEDA)", "ប្តូររូប KHQR": "Change KHQR Image", "បង្កើត QR": "Generate QR", "រក្សាទុករូបផ្ញើមិត្ត": "Save Split Card", "បិទភ្ជាប់សារធនាគារអូតូ (ABA / ACLEDA)": "Auto-Paste Bank SMS (ABA / ACLEDA)", "✅ បានរក្សាទុករូប KHQR ពិតក្នុងទូរស័ព្ទរួចរាល់!": "✅ Real KHQR image saved locally on device!", "បានលុបរូប KHQR ផ្ទាល់ខ្លួន": "Custom KHQR removed", "កំពុងបង្កើតរូបភាពចែកលុយ...": "Creating Split Bill image...", "✅ បានទាញយករូបភាពចែកលុយរួចរាល់!": "✅ Split Bill image saved!", "សូមបិទភ្ជាប់សារធនាគារក្នុងប្រអប់ខាងក្រោម": "Please paste bank notification in the box below", "Clipboard ទទេ! សូម Copy សារធនាគារជាមុនសិន": "Clipboard is empty! Copy a bank alert first", "មិនរកឃើញចំនួនទឹកប្រាក់ក្នុងសារទេ — សូមពិនិត្យមើលឡើងវិញ": "No amount detected in message — please review", "សូមចុច Paste ក្នុងប្រអប់ខាងក្រោម": "Please tap Paste in the box below", "៛": "៛", "មិនទាន់មានប្រតិបត្តិការក្នុងតម្រងនេះទេ": "No transactions found for this filter", "⚡ កត់ត្រាថ្មី": "⚡ Quick Add", "📅 មើលគ្រប់ពេល": "📅 View All Time", "ប្តូររូប Menu (Cartoon / Upload)": "Menu Icons (Cartoon / Upload)", "រូប Icon លើ Menu (Cartoon SVG & Upload)": "Menu Icons (Cartoon SVG & Upload)", "🧸 Cartoon": "🧸 Cartoon", "🧸 Cartoon SVG": "🧸 Cartoon SVG", "✨ តាម Theme": "✨ Theme Match", "🔷 Classic": "🔷 Classic", "Upload / ដាក់ Link រូបពី Flaticon": "Upload / Paste Flaticon Icon URL", "14 Menu": "14 Icons", "Menu Icon Studio — Cartoon & Upload": "Menu Icon Studio — Cartoon & Upload", "រក្សាទុកក្នុងទូរស័ព្ទផ្ទាល់ • គាំទ្រ PNG/SVG ថ្លា & Flaticon": "Saved locally on device • Supports transparent PNG/SVG & Flaticon", "💡 ទាញយករូប PNG/SVG ពី Flaticon រួចចុច Upload ឬដាក់ Link": "💡 Download PNG/SVG from Flaticon then Upload or paste Link", "Flaticon ↗": "Flaticon ↗", "ស្តាររូបដើមទាំងអស់": "Reset All Icons", "✅ បានប្តូររូប Menu រក្សាទុកក្នុងទូរស័ព្ទរួចរាល់!": "✅ Custom menu icon saved locally on device!", "✅ បានដាក់ Link រូប Menu រួចរាល់!": "✅ Custom icon link applied!", "↩️ បានស្តាររូបដើមសម្រាប់ Menu នេះ": "↩️ Restored default icon", "↩️ បានស្តាររូប Menu ដើមទាំងអស់វិញ!": "↩️ All menu icons restored to default!", "⚠️ សូមបញ្ចូល Link រូបភាពត្រឹមត្រូវ (https://... ឬ ./icons/...)": "⚠️ Please enter a valid image URL (https://... or ./icons/...)", "⚠️ ម៉ាស៊ីនពេញ Cache រូបភាព — សូមលុបរូបចាស់ខ្លះសិន!": "⚠️ Local image storage full — please clear an old icon first!", "សំឡេង FX": "Sound FX", "រូបផ្ទាល់": "Custom", "ទាញទិន្នន័យ": "Extract", "រចនាបថ UI Studio": "UI Studio Style", "សុវត្ថិភាពកម្រិតខ្ពស់ (SHA-256)": "Advanced Security (SHA-256)", "សូមបិទភ្ជាប់ ឬវាយសារធនាគារជាមុនសិន": "Please paste or type a bank message first", "បិទភ្ជាប់ ឬវាយសារធនាគារនៅទីនេះ ឧ. Paid $4.50 to Brown Coffee from ABA...": "Paste or type bank alert here e.g. Paid $4.50 to Brown Coffee from ABA...", "គួរប្រើ Bot ផ្ទាល់ខ្លួនដាច់ដោយឡែកសម្រាប់ជូនដំណឹងហិរញ្ញវត្ថុប៉ុណ្ណោះ។": "Tip: Use a dedicated personal Bot Token for finance alerts only.", "⚠️ ត្រូវមានគណនីយ៉ាងតិច ១ ក្នុងប្រព័ន្ធ (មិនអាចលុបគណនីចុងក្រោយបានទេ)": "⚠️ At least 1 account is required (cannot delete the last account).", "⌨️ អាចចុចលេខ 0–9 លើ Keyboard ផ្ទាល់បាន (Backspace លុប • Esc សម្អាត)": "⌨️ Type 0–9 on your keyboard (Backspace to delete • Esc to clear)", "⌨️ អាចចុចលេខ 0–9 លើ Keyboard ផ្ទាល់បាន • v15.2": "⌨️ Type 0–9 on your keyboard • v15.2", "⌨️ អាចចុចលេខ 0–9 លើ Keyboard ផ្ទាល់បាន • v15.3": "⌨️ Type 0–9 on your keyboard • v15.3", "⌨️ អាចចុចលេខ 0–9 លើ Keyboard ផ្ទាល់បាន • v15.4": "⌨️ Type 0–9 on your keyboard • v15.4", "⚠️ ត្រូវមានខ្នាតយ៉ាងតិច ១ ក្នុងប្រព័ន្ធ (មិនអាចលុបខ្នាតចុងក្រោយបានទេ)": "⚠️ At least 1 currency is required (cannot delete the last currency).", "⚠️ ត្រូវមានប្រភេទយ៉ាងតិច ១ ក្នុងប្រព័ន្ធ (មិនអាចលុបប្រភេទចុងក្រោយបានទេ)": "⚠️ At least 1 category is required (cannot delete the last category).", "⌨️ អាចចុចលេខ 0–9 លើ Keyboard ផ្ទាល់បាន • v15.5": "⌨️ Type 0–9 on your keyboard • v15.5", "⌨️ អាចចុចលេខ 0–9 លើ Keyboard ផ្ទាល់បាន • v15.6": "⌨️ Type 0–9 on your keyboard • v15.6", "📅 រយៈពេលកំណត់ថវិកា៖": "📅 Budget Period:", "📆 ប្រចាំខែ (អូតូដល់ចុងខែ)": "📆 Monthly (Auto to month-end)", "🗓️ ប្រចាំ ១ អាទិត្យ (ចន្ទ – អាទិត្យ)": "🗓️ Weekly (Mon – Sun)", "🎯 កំណត់ថ្ងៃចាប់ផ្តើម – ដល់ថ្ងៃណា": "🎯 Custom Date Range", "ពីថ្ងៃទី៖": "Start Date:", "ដល់ថ្ងៃទី៖": "End Date:", "៧ ថ្ងៃ": "7 Days", "១៤ ថ្ងៃ": "14 Days", "៣០ ថ្ងៃ": "30 Days", "ចុងខែ": "Month-End", "🔄 ញឹកញាប់នៃការចាយ (គិតកូតាចាយ)៖": "🔄 Spending Frequency (Quota):", "☀️ រាល់ថ្ងៃ (១ ដង / ថ្ងៃ)": "☀️ Every Day (1× / day)", "🔁 ២ ថ្ងៃម្តង": "🔁 Every 2 Days", "🔁 ៣ ថ្ងៃម្តង": "🔁 Every 3 Days", "📅 ១ អាទិត្យ ២ ដង": "📅 2 Times / Week", "📆 ២ អាទិត្យ ៣ ដង": "📆 3 Times / 2 Weeks", "🗓️ ១ អាទិត្យម្តង": "🗓️ Once a Week", "✏️ កំណត់ចំនួនដងផ្ទាល់ខ្លួន...": "✏️ Custom frequency...", "ចំនួនដង៖": "Times:", "ក្នុងរយៈពេល៖": "Every:", "ឯកតា៖": "Unit:", "ថ្ងៃ": "Days", "💡 បញ្ចូលថវិកាដើម្បីមើលកូតាចាយប្រចាំថ្ងៃ / តាមដង": "💡 Enter budget amount to preview daily / per-time quota", "សូមជ្រើសថ្ងៃចាប់ផ្តើម និងថ្ងៃបញ្ចប់!": "Please select both start and end dates!", "⌨️ អាចចុចលេខ 0–9 លើ Keyboard ផ្ទាល់បាន • v15.7": "⌨️ Type 0–9 on your keyboard • v15.7", "លុយចាយបានពិត": "Safe-to-Spend", "ធៀបល្បឿនចាយខែមុន": "Month Pace Compare", "បែងចែកប្រាក់ខែអូតូ": "Payday Auto-Split", "ចាយបានពិត៖": "Safe-to-Spend:", "🤝 ចែកគ្នាចេញ៖": "🤝 Shared:", "ធៀបខែមុន": "vs Last Month", "ចែកប្រាក់ខែ": "Payday Split", "កត់ចំណែកជួយចេញ (ចែកគ្នាចេញ)": "Record Shared Contribution", "ទទួលរួច (កត់ចូល)": "Received (Log Now)", "រង់ចាំទទួល": "Pending Receive", "ប្រភេទកំណត់ត្រា៖": "Record Type:", "🤝 ចែកគ្នាចេញ / ជួយចេញ": "🤝 Shared Bill / Contribution", "📁 ប្រភេទចំណាយដើម (ដើម្បីកាត់ថវិកាពេលទទួលលុយ)៖": "📁 Original Expense Category (auto-adjusts budget):", "លុយចាយបានពិតប្រាកដ (Safe-to-Spend)": "Real Safe-to-Spend Balance", "ដកបំណុល ចំណាយកំណត់ទុក និងគោលដៅសន្សំចេញ": "After debts, upcoming auto-bills & savings", "💰 បែងចែកប្រាក់ខែ": "💰 Payday Split", "បង្វិលលុយសល់ពីថវិកា": "Rollover / Sweep Surplus", "ចំនួនលុយសល់ដែលចង់បង្វិល / យោង៖": "Surplus amount to sweep or rollover:", "ជម្រើសទី ១៖ បង្វិលចូលគោលដៅសន្សំ": "Option 1: Sweep into Savings Goal", "កាត់បន្ថយកូតាថវិកាបច្ចុប្បន្នចេញអូតូ": "Auto-trim current budget limit", "🐖 បង្វិលចូលគោលដៅសន្សំឥឡូវ": "🐖 Sweep to Savings Goal", "ជម្រើសទី ២៖ យោងបូកថែមទៅរយៈពេលបន្ទាប់": "Option 2: Rollover to Next Period", "បូកលុយសល់នេះបន្ថែមលើថវិកាដើមសម្រាប់រយៈពេលថ្មី": "Adds remaining surplus onto the next period budget", "⏭️ យោងបូកថែមរយៈពេលថ្មី": "⏭️ Rollover to Next Period", "ប្រៀបធៀបល្បឿនចាយ (ថ្ងៃស្មើគ្នា)": "Same-Day Spending Pace", "ខែនេះ vs ខែមុន ត្រឹមថ្ងៃដូចគ្នា": "This month vs last month on the same day", "បែងចែកប្រាក់ខែអូតូ (Payday Split)": "Payday Auto-Split Planner", "បញ្ចូលប្រាក់ខែ ១ ដង → ចែកចូលថវិកា សន្សំ និងគណនី": "Enter payday once -> split to budgets, savings & accounts", "ប្រាក់ខែ / ចំណូលសរុប (ឧ. 500$ ឬ 2m)៖": "Payday / Income Amount (e.g. 500$ or 2m):", "គណនីទទួលប្រាក់ខែ៖": "Receiving Account:", "កត់ចូលប្រតិបត្តិការ «ចំណូលប្រាក់ខែ» អូតូ": "Auto-log as Salary Income transaction", "📋 គម្រោងបែងចែក (រក្សាទុកអូតូ)៖": "📋 Split Rules (Auto-Saved):", "+ បន្ថែមជួរ": "+ Add Rule", "🚀 អនុវត្តការបែងចែកឥឡូវនេះ": "🚀 Apply Payday Split Now", "សូមបញ្ចូលចំនួនទឹកប្រាក់ជួយចេញ!": "Please enter the shared contribution amount!", "សូមបញ្ចូលឈ្មោះ និងទឹកប្រាក់!": "Please enter a name and amount!", "សូមបញ្ចូលចំនួនទឹកប្រាក់!": "Please enter an amount!", "សូមបញ្ចូលចំនួនប្រាក់ខែ!": "Please enter your payday amount!", "⌨️ អាចចុចលេខ 0–9 លើ Keyboard ផ្ទាល់បាន • v15.8": "⌨️ Type 0–9 on your keyboard • v15.8", "បញ្ជីរបស់ត្រូវទិញ": "Shopping List", "តុងទីន & បង់រំលស់": "Tontine & Installments", "លុយធ្លាយ & កត់ស្ទួន": "Money Leak & Duplicates", "ជ្រើសមុខងារប្រើប្រាស់": "Feature Manager", "លុយធ្លាយ": "Money Leak", "🎛️ ជ្រើសរើសមុខងារប្រើប្រាស់": "🎛️ Feature Manager", "បើក/បិទ មុខងារឆ្លាតវៃតាមតម្រូវការ": "Toggle smart features on or off", "⚡ ធម្មតា": "⚡ Standard", "🧾 បំបែកប្រភេទ": "🧾 Split Bill", "🎤 សម្លេង / AI": "🎤 Voice / AI", "សរុបលើវិក្កយបត្រ (ស្រេចចិត្ត)៖": "Total Receipt (optional):", "គណនីចំណាយ៖": "Expense Account:", "កាលបរិច្ឆេទ៖": "Date & Time:", "🧾 បំបែកតាមប្រភេទ៖": "🧾 Split by Category:", "+ បន្ថែមប្រភេទ": "+ Add Category", "រក្សាទុកការបំបែកប្រភេទ": "Save Split Categories", "កត់ត្រាស្វ័យប្រវត្តិ & បង់រំលស់": "Auto-Recurring & Installments", "🎲 តុងទីន": "🎲 Tontine", "📆 ជាការបង់រំលស់ (កំណត់ចំនួនខែ)": "📆 Installment Plan (Fixed Months)", "សរុបប៉ុន្មានខែ៖": "Total Months:", "បង់រួចហើយ (ខែ)៖": "Paid Months:", "ជ្រើសរើសមុខងារប្រើប្រាស់": "Feature Manager", "បើកតែមុខងារដែលអ្នកត្រូវការ ដើម្បីអេក្រង់ស្រឡះស្អាត": "Enable only the features you want", "✨ បើកទាំងអស់": "✨ Enable All", "🌿 បិទមុខងារបន្ថែម": "🌿 Minimal Only", "ផ្ទៀងសមតុល្យពិត": "Quick Reconcile", "វាយលុយពិតក្នុងដៃ/ធនាគារ ដើម្បីកែតម្រូវអូតូ": "Enter real cash/bank balance to auto-adjust", "លេខក្នុង App បច្ចុប្បន្ន៖": "Current App Balance:", "សមតុល្យពិតប្រាកដដែលអ្នកមាន (ឧ. 260$ ឬ 100k)៖": "Actual Real Balance (e.g. 260$ or 100k):", "បញ្ចូលសមតុល្យពិតដើម្បីគណនាប្រាក់ខុសគ្នា": "Enter actual balance to calculate difference", "ប្រភេទសម្រាប់ជួរកែតម្រូវ៖": "Category for Adjustment:", "⚖️ បញ្ជាក់ផ្ទៀង": "⚖️ Confirm Reconcile", "គ្រប់គ្រងតុងទីន (Tontine)": "Tontine Manager", "📆 បង់រំលស់": "📆 Installments", "ឈ្មោះក្រុមតុងទីន / មេតុងទីន៖": "Tontine Group / Leader:", "ទឹកប្រាក់ ១ ក្បាល៖": "Amount per Hand:", "សរុប (ដៃ)៖": "Total Hands:", "បង់រួច (ជើង)៖": "Paid Hands:", "ស្ថានភាព៖": "Status:", "🟢 រស់": "🟢 Alive", "🔴 ងាប់": "🔴 Dead (Won)", "គណនីបង់លុយ៖": "Payment Account:", "វដ្តបង់ (ឧ. ១៥ថ្ងៃ/ខែ)៖": "Cycle (e.g. 15d / monthly):", "រក្សាទុកតុងទីន": "Save Tontine", "បញ្ជីតុងទីនរបស់អ្នក (ចុច «បង់ ១ ជើង» ឬ «ដេញបាន»)៖": "Your Tontines (Tap Pay Hand or Won Bid):", "បញ្ជីរបស់ត្រូវទិញ (ភ្ជាប់ថវិកា)": "Smart Shopping List", "ពិនិត្យថវិកាមុនទិញ • ធីក ១ ដងកត់ចំណាយអូតូ": "Check budget before buying • 1-tap log", "+ បន្ថែម": "+ Add", "សរុបប៉ាន់ស្មាន៖ $0.00": "Estimated Total: $0.00", "របាយការណ៍ «លុយធ្លាយ» & កត់ស្ទួន": "Money Leak & Duplicate Report", "វិភាគចំណាយតូចៗញឹកញាប់ (៣០ ថ្ងៃ → ១ ឆ្នាំ) និងរកជួរស្ទួន": "Analyze frequent small expenses & detect duplicates", "⌨️ អាចចុចលេខ 0–9 លើ Keyboard ផ្ទាល់បាន • v15.9": "⌨️ Type 0–9 on your keyboard • v15.9", "Backup & Restore ពេញលេញ ១០០%": "100% Full Backup & Restore", "រួមទាំងទិន្នន័យ + Theme + រូបរាង + មុខងារ + KHQR + Icon": "Includes all data + Theme + UI + Features + KHQR + Icons", "ពេល Backup ចុងក្រោយ៖": "Last Backup:", "ទាញយក Backup": "Download Backup", "Restore ទាំងអស់": "Restore All"},
    i18nObserver: null,
    i18nObsTimer: null,
    translateKmToEnString: function(raw) {
        if (!raw || !/[\u1780-\u17FF]/.test(raw)) return raw;
        const trimmed = raw.trim();
        if (ProApp.i18nFullMap[trimmed]) {
            return raw.replace(trimmed, ProApp.i18nFullMap[trimmed]);
        }
        let s = raw;
        // Dynamic pattern translations (numbers, dates, statuses, toasts, theme studio, calendar, affordability)
        const rules = [
            [/កំពុងប្រើ៖\s*(.*?)\s*•\s*ចុចដើម្បីប្តូរភ្លាមៗ/g, 'Active: $1 • Tap to switch'],
            [/កំពុងប្រើ៖\s*/g, 'Active: '],
            [/🎤 កំពុងចាក់៖\s*/g, '🎤 Now Playing: '],
            [/🎵 កំពុងចាក់៖\s*/g, '🎵 Now Playing: '],
            [/🔥\s*កត់ត្រាជាប់គ្នា\s*(\d+)\s*ថ្ងៃ/g, '🔥 $1-day logging streak'],
            [/🔥\s*(\d+)\s*ថ្ងៃជាប់គ្នា/g, '🔥 $1-day streak'],
            [/🔥\s*(\d+)\s*ថ្ងៃ/g, '🔥 $1d'],
            [/សល់\s*(\d+)\s*XP\s*ទៀតឡើង\s*Lv\.(\d+)!/g, '$1 XP left to reach Lv.$2!'],
            [/ខែ\s*(\d+)\s*ឆ្នាំ\s*(\d+)/g, 'Month $1, $2'],
            [/📅\s*ថ្ងៃ\s*([0-9-]+)\s*មិនមានប្រតិបត្តិការទេ/g, '📅 No transactions on $1'],
            [/📅\s*([0-9-]+)\s*\((\d+)\s*ជួរ\)/g, '📅 $1 ($2 rows)'],
            [/កំពុងបង្ហាញ\s*(\d+)\s*\/\s*(\d+)\s*ជួរ\s*\(នៅសល់\s*(\d+)\s*ជួរ\)/g, 'Showing $1 / $2 rows ($3 more)'],
            [/(\d+)\s*\/\s*(\d+)\s*ជួរ/g, '$1 / $2 rows'],
            [/(\d+)\s*ជួរ/g, '$1 rows'],
            [/(\d+)\s*ជម្រើស/g, '$1 selected'],
            [/•\s*បានលាក់ទាំងអស់\s*\((\d+)\)/g, '• All hidden ($1)'],
            [/បានភ្ជាប់រូបវិក្កយបត្ររួចរាល់!/g, 'Receipt photo attached!'],
            [/\(សល់\s*(\d+)\s*ថ្ងៃ\)/g, '($1d left)'],
            [/លុយ\s+([^:]+):/g, '$1:'],
            [/🔗\s*ភ្ជាប់កុង\s+/g, '🔗 Linked: '],
            [/🔗\s*ភ្ជាប់៖\s*/g, '🔗 Linked: '],
            [/បេសកកម្មប្រចាំថ្ងៃ\s*\(([^)]+)\)/g, 'Daily Quests ($1)'],
            [/ប្តូរទៅ Theme:\s*/g, 'Switched Theme: '],
            [/កត់ចំណាយ៖\s*/g, 'Quick Expense: '],
            [/សងបាន៖\s*/g, 'Paid: '],
            [/នៅសល់\s*/g, 'Left: '],
            [/ប្រើអស់\s*/g, 'Used '],
            [/លើសថវិកា/g, 'Over Budget'],
            [/ក្រោយទិញ អ្នកនៅសល់សមតុល្យសុទ្ធ\s*([^\s(]+)\s*\(ប្រើអស់តែ\s*(\d+)%\s*នៃប្រាក់សុទ្ធ\)។/g, 'After buying, you will still have $1 true cash left (only $2% of your balance).'],
            [/ខ្វះ\s*([^!]+)!\s*តាមល្បឿនសន្សំខែនេះ អ្នកត្រូវសន្សំបន្ថែមប្រហែល\s*/g, 'Short by $1! At your current monthly saving pace, save for about '],
            [/តម្លៃនេះស្មើ\s*/g, 'This costs '],
            [/នៃសាច់ប្រាក់សុទ្ធរបស់អ្នក\s*\(សល់\s*([^)]+)\)។\s*ត្រូវចំណាយពេលប្រហែល\s*/g, 'of your true cash (leaving $1). It takes about '],
            [/ដើម្បីសន្សំបំពេញវិញ។/g, 'to save back.'],
            [/ទើបទិញបានស្រួល។/g, 'to afford comfortably.'],
            [/(\d+)\s*ថ្ងៃ/g, '$1 days'],
            [/ខែ\)/g, 'mo)'],
            [/WAKU WAKU!(.*?)🥜/g, 'WAKU WAKU!$1 🥜'],
            [/Operation Strix រួចរាល់ — គ្រប់គ្រងលុយឱ្យបានល្អ ទិញភីណាតឱ្យច្រើន!/g, 'Operation Strix Ready — Manage your money well for more peanuts!'],
            [/ភ្លើងទេវតាភ្ញាក់ឡើង(.*?)🪷/g, 'Heavenly Flame Awakened$1 🪷'],
            [/ថាមពលទ្រព្យសម្បត្តិកំពុងកើនឡើង — សូមស្វាគមន៍ការត្រឡប់មកវិញ!/g, 'Your wealth energy is rising — Welcome back!'],
            [/Shadow Monarch Dashboard Online — គ្រប់ប្រតិបត្តិការស្ថិតក្រោមការគ្រប់គ្រង!/g, 'Shadow Monarch Dashboard Online — All finances under control!'],
            [/Domain Expansion Opened — វិភាគហិរញ្ញវត្ថុច្បាស់គ្រប់ចំណុច!/g, 'Domain Expansion Opened — Full financial clarity!'],
            [/ដំណើរស្វែងរកកំណប់ Grand Line — សូមស្វាគមន៍កាពីទែន!/g, 'Grand Line Treasure Voyage — Welcome aboard, Captain!'],
            [/Kurama Sage Mode — សន្សំកម្លាំង និងទ្រព្យសម្បត្តិជារៀងរាល់ថ្ងៃ!/g, 'Kurama Sage Mode — Build your wealth every day!'],
            [/កាត់បន្ថយចំណាយមិនចាំបាច់ រក្សាទ្រព្យឱ្យរឹងមាំ!/g, 'Cut unnecessary expenses and keep your wealth strong!'],
            [/Neural Finance Synced — ទិន្នន័យរួចរាល់ ១០០%!/g, 'Neural Finance Synced — Systems 100% ready!'],
            [/កម្រិតថាមពលហិរញ្ញវត្ថុលើស 9000!/g, 'Financial power level is over 9000!'],
            [/Soul Finance Awakened — ស្វាគមន៍ការត្រឡប់មកវិញ!/g, 'Soul Finance Awakened — Welcome back!'],
            [/ថ្ងៃថ្មីដ៏ស្រស់ស្រាយ — កត់ត្រាហិរញ្ញវត្ថុដោយភាពស្ងប់ចិត្ត/g, 'A peaceful new day — Track your finances calmly'],
            [/គ្រប់ពេលវេលា និងគ្រប់កាក់សុទ្ធតែមានតម្លៃ!/g, 'Every moment and every coin counts!'],
            [/Obsidian Gold Private Vault — សុវត្ថិភាព និងប្រណីតភាព/g, 'Obsidian Gold Private Vault — Luxury & Security'],
            [/ទ្រព្យសម្បត្តិរីកចម្រើនប្រកបដោយស្ថិរភាព/g, 'Steady and sustainable wealth growth'],
            [/សូមស្វាគមន៍ការត្រឡប់មកវិញ!/g, 'Welcome Back!'],
            [/សូមស្វាគមន៍\s+/g, 'Welcome '],
            [/រួចរាល់សម្រាប់ថ្ងៃថ្មី ✨/g, 'Ready for a great day ✨'],
            [/🥜 Waku Waku! ខែនេះសល់លុយទិញភីណាតដល់\s*([^\s!]+)\s*ឯណោះ!/g, '🥜 Waku Waku! You saved $1 for peanuts this month!'],
            [/🥜 អូយ! ចំណាយលើសចំណូលហើយ ប្រយ័ត្នអត់លុយទិញភីណាតណា៎ ⚠️/g, '🥜 Uh-oh! Expenses exceeded income — save some for peanuts! ⚠️'],
            [/🥜 Waku Waku! ត្រៀមខ្លួនកត់ត្រាហិរញ្ញវត្ថុថ្ងៃនេះហើយឬនៅ\?/g, '🥜 Waku Waku! Ready to log your finances today?'],
            [/⚔️ \[ SYSTEM \] ថវិកាខែនេះល្អឥតខ្ចោះ — សល់\s*([^!]+)!/g, '⚔️ [ SYSTEM ] Monthly budget optimal — Saved $1!'],
            [/⚔️ \[ SYSTEM WARNING \] ចំណាយខែនេះលើសចំណូលហើយ! ⚠️/g, '⚔️ [ SYSTEM WARNING ] Monthly expenses exceeded income! ⚠️'],
            [/⚔️ \[ SYSTEM \] Daily Quest រួចរាល់ — កត់ត្រាដើម្បីឡើង Rank!/g, '⚔️ [ SYSTEM ] Daily Quests ready — Log transactions to Rank Up!'],
            [/🪷 ថាមពលទ្រព្យកំពុងកើនឡើង! ខែនេះសល់សន្សំ\s*(.+)/g, '🪷 Wealth energy rising! Saved $1 this month'],
            [/🪷 ប្រយ័ត្ន! ថាមពលចំណាយកំពុងលើសចំណូលខែនេះហើយ ⚠️/g, '🪷 Warning! Spending exceeded income this month ⚠️'],
            [/🪷 ភ្លើងទេវតាបំភ្លឺផ្លូវទ្រព្យ — សូមស្វាគមន៍មកកាន់ Pro Cloud!/g, '🪷 Heavenly Flame illuminates your wealth — Welcome!'],
            [/👒 កំណប់ទ្រព្យកើនឡើងហើយ! ខែនេះសល់\s*([^⛵]+)⛵/g, '👒 Treasure growing! Saved $1 this month ⛵'],
            [/🦊 Believe It! ខែនេះសន្សំបាន\s*([^អ]+)អស្ចារ្យណាស់!/g, '🦊 Believe It! Saved $1 this month!'],
            [/ខែនេះសល់លុយសន្សំ\s*([^អ]+)អស្ចារ្យ! 🎉/g, 'Great job! Saved $1 this month! 🎉'],
            [/ចំណាយខែនេះតិចជាងខែមុន! បន្តការសន្សំទៀតណា៎ 💪/g, 'Spending is lower than last month! Keep saving 💪'],
            [/ប្រយ័ត្ន! ចំណាយខែនេះលើសចំណូលហើយ ⚠️/g, 'Warning! Monthly expenses exceeded income ⚠️'],
            [/សូមស្វាគមន៍មកកាន់ប្រព័ន្ធ Pro Cloud Finance 🌟/g, 'Welcome to Pro Cloud Finance 🌟'],
            [/បានបើកសំឡេង & Effect!/g, 'Sound & Effects enabled!'],
            [/បានបិទសំឡេងទាំងអស់/g, 'All sound muted'],
            [/បានបើកសំឡេង Effect តាម Theme!/g, 'Theme Sound Effects ON!'],
            [/បានបិទសំឡេង Effect/g, 'Sound Effects OFF'],
            [/បានបើក Live Effects!/g, 'Live Effects ON!'],
            [/បានបិទ Live Effects \(សន្សំថ្ម\)/g, 'Live Effects OFF (Battery Saver)'],
            [/បានរក្សាទុកការកំណត់/g, 'Settings saved!'],
            [/ទទួលបាន \+(\d+) XP ជោគជ័យ!/g, 'Claimed +$1 XP!'],
            [/បានទាញយកកាតសង្ខេបជោគជ័យ!/g, 'Summary Card PNG saved!'],
            [/កំពុងបង្កើតរូបភាពកាតសង្ខេប\.\.\./g, 'Generating Summary Card...'],
            [/បានបង្កើតគោលដៅសន្សំ «([^»]+)» រួចរាល់!/g, 'Created savings goal "$1"!'],
            [/បានបន្ថែមចម្រៀង\s*(\d+)\s*បទ!/g, 'Added $1 MP3 song(s)!'],
            [/បានរក្សាទុកចម្រៀងចូល Playlist!/g, 'Saved song to playlist!'],
            [/បានកាត់ & រក្សាទុករូបកាបូប\s*\(([^)]+)\)!/g, 'Cropped & saved avatar ($1)!'],
            [/បានដូររូប Icon កាបូបជោគជ័យ!/g, 'Updated wallet icon!'],
            [/បានប្តូរមករូបកាបូបដើមវិញ/g, 'Reset to default wallet icon'],
            [/បានកត់ត្រា\s*([^ជ]+)ជោគជ័យ!/g, 'Logged $1 successfully!'],
            [/Sync ទ្វេទិសជោគជ័យ! ទិន្នន័យទាំងអស់ឡើង Cloud ១០០%!/g, 'Two-way Cloud Sync complete!'],
            [/បានរុញទិន្នន័យទាំងអស់ឡើង Cloud ជោគជ័យ ១០០%!/g, 'Pushed all data to Cloud!'],
            [/បានទាញទិន្នន័យចុងក្រោយពី Cloud ជោគជ័យ!/g, 'Pulled latest data from Cloud!'],
            [/អត្រាប្តូរប្រាក់៖/g, 'Exchange Rate:'],
            [/បានលុបទិន្នន័យ/g, 'Deleted'],
            [/បានបន្ថែមជួរថ្មី/g, 'Added new row'],
            [/បានបង្ហាញគណនីទាំងអស់វិញ/g, 'All accounts shown'],
            [/បានលុបរូបភាពផ្ទៃខាងក្រោយ/g, 'Background wallpaper cleared'],
            [/ស្វាគមន៍! បានដោះសោរដោយជោគជ័យ/g, 'Welcome! Unlocked successfully'],
            [/លេខកូដ PIN មិនត្រឹមត្រូវទេ!/g, 'Incorrect PIN code!'],
            [/បានរក្សាទុក PIN Code \(SHA-256\)!/g, 'PIN saved securely (SHA-256)!'],
            [/បានលុបសោរ PIN Code/g, 'PIN lock removed'],
            [/ផ្ទៀងផ្ទាត់ជោគជ័យ!/g, 'License verified!'],
            [/មិនរកឃើញ License នេះទេ!/g, 'License key not found!'],
            [/License បានផុតកំណត់!/g, 'License expired!'],
            [/License ត្រូវបិទដំណើរការ!/g, 'License disabled!'],
            [/សូមបញ្ចូល License Key!/g, 'Please enter your License Key!'],
            [/ថ្ងៃកំណត់៖/g, 'Due:'],
            [/ប្រចាំថ្ងៃទី/g, 'Every day'],
            [/តម្រៀបតាម/g, 'Sorted by']
        ];
        for (let i = 0; i < rules.length; i++) {
            s = s.replace(rules[i][0], rules[i][1]);
        }
        return s;
    },
    applyFullDomTranslation: function(rootEl = document.body) {
        if (!rootEl) return;
        const isEn = ProApp.state.language === 'en';
        // Translate text nodes safely while preserving original Khmer in node._origKm
        const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
            acceptNode: (node) => {
                const p = node.parentElement;
                if (!p) return NodeFilter.FILTER_REJECT;
                const tag = p.tagName;
                if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA' || tag === 'OPTION') return NodeFilter.FILTER_REJECT;
                if (p.closest('[data-no-i18n], #tableBody, #mobileCardsContainer, #dashboardCards, #goalsContainer, #budgetProgressContainer, #debtsContainer, #repPeriodBody, #repCatBody, #calDayDetailsBox')) {
                    return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        let cur;
        while ((cur = walker.nextNode())) {
            if (isEn) {
                if (/[\u1780-\u17FF]/.test(cur.nodeValue)) {
                    if (cur._origKm === undefined) cur._origKm = cur.nodeValue;
                    const tr = ProApp.translateKmToEnString(cur._origKm);
                    if (tr !== cur.nodeValue) cur.nodeValue = tr;
                }
            } else if (cur._origKm !== undefined) {
                if (cur.nodeValue !== cur._origKm) cur.nodeValue = cur._origKm;
            }
        }
        // Translate placeholders
        rootEl.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
            if (isEn) {
                if (/[\u1780-\u17FF]/.test(el.placeholder)) {
                    if (!el.dataset.origKmPh) el.dataset.origKmPh = el.placeholder;
                    el.placeholder = ProApp.translateKmToEnString(el.dataset.origKmPh);
                }
            } else if (el.dataset.origKmPh) {
                el.placeholder = el.dataset.origKmPh;
            }
        });
        // Translate tooltips (title attributes)
        rootEl.querySelectorAll('[title]').forEach(el => {
            const ttl = el.getAttribute('title') || '';
            if (isEn) {
                if (/[\u1780-\u17FF]/.test(ttl)) {
                    if (!el.dataset.origKmTtl) el.dataset.origKmTtl = ttl;
                    el.setAttribute('title', ProApp.translateKmToEnString(el.dataset.origKmTtl));
                }
            } else if (el.dataset.origKmTtl) {
                el.setAttribute('title', el.dataset.origKmTtl);
            }
        });
    },
    initI18nObserver: function() {
        if (ProApp.i18nObserver || typeof MutationObserver !== 'function') return;
        ProApp.i18nObserver = new MutationObserver(() => {
            if (ProApp.state.language !== 'en') return;
            clearTimeout(ProApp.i18nObsTimer);
            ProApp.i18nObsTimer = setTimeout(() => {
                if (ProApp.state.language === 'en') ProApp.applyFullDomTranslation(document.body);
            }, 30);
        });
        ProApp.i18nObserver.observe(document.body, { childList: true, subtree: true });
    },

    setLanguage: function(lang) {
        ProApp.vibrate();
        ProApp.state.language = lang === 'en' ? 'en' : 'km';
        ProApp.safeLocalSet('finance_language', ProApp.state.language);
        ProApp.applyLanguage();
        ProApp.updateDashboard();
        ProApp.renderTable();
        ProApp.renderReports();
        ProApp.saveAppearanceToLocal();
        ProApp.showToast(ProApp.state.language === 'en' ? '🌍 Switched to English' : '🌍 បានប្តូរមកភាសាខ្មែរ', 'success');
    },
    applyLanguage: function() {
        const lang = ProApp.state.language || 'km';
        const dict = ProApp.i18n[lang] || ProApp.i18n.km;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) el.textContent = dict[key];
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key]) el.setAttribute('placeholder', dict[key]);
        });
        const btnKm = document.getElementById('btnLangKm');
        const btnEn = document.getElementById('btnLangEn');
        const activeCls = ['bg-white', 'dark:bg-zinc-700', 'text-blue-600', 'dark:text-amber-400', 'shadow-sm'];
        const inactiveCls = ['text-slate-500'];
        if (btnKm && btnEn) {
            if (lang === 'km') {
                btnKm.classList.add(...activeCls); btnKm.classList.remove(...inactiveCls);
                btnEn.classList.remove(...activeCls); btnEn.classList.add(...inactiveCls);
            } else {
                btnEn.classList.add(...activeCls); btnEn.classList.remove(...inactiveCls);
                btnKm.classList.remove(...activeCls); btnKm.classList.add(...inactiveCls);
            }
        }
        ProApp.initI18nObserver();
        ProApp.applyFullDomTranslation(document.body);
    },

    // 🪪 BIOMETRIC FACEID / FINGERPRINT UNLOCK (WebAuthn API)
    updateBiometricUI: function() {
        const hasBio = !!localStorage.getItem('finance_bio_cred_id');
        const statusEl = document.getElementById('bioStatusText');
        const setupBtn = document.getElementById('btnBioSetup');
        const unlockBtn = document.getElementById('btnBioUnlock');
        const spacer = document.getElementById('pinEmptySpacer');

        if (statusEl) statusEl.textContent = hasBio ? '✅ បានភ្ជាប់ FaceID / ក្រយៅដៃរួចរាល់' : 'មិនទាន់បានភ្ជាប់ទេ';
        if (setupBtn) {
            setupBtn.textContent = hasBio ? 'ផ្តាច់ការភ្ជាប់' : 'ភ្ជាប់ឥឡូវ';
            setupBtn.className = hasBio
                ? 'px-3 py-1.5 bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-300 text-[11px] font-bold rounded-xl shadow cursor-pointer active:scale-95'
                : 'px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold rounded-xl shadow cursor-pointer active:scale-95';
        }
        if (unlockBtn && spacer) {
            if (hasBio) {
                unlockBtn.classList.remove('hidden');
                unlockBtn.classList.add('flex');
                spacer.classList.add('hidden');
            } else {
                unlockBtn.classList.add('hidden');
                unlockBtn.classList.remove('flex');
                spacer.classList.remove('hidden');
            }
        }
    },
    setupBiometric: async function() {
        ProApp.vibrate();
        if (localStorage.getItem('finance_bio_cred_id')) {
            localStorage.removeItem('finance_bio_cred_id');
            ProApp.updateBiometricUI();
            ProApp.showToast('បានផ្តាច់ FaceID / ក្រយៅដៃ', 'info');
            return;
        }
        if (!ProApp.hasPinEnabled()) {
            ProApp.showToast('សូមកំណត់លេខកូដ PIN ៤ ខ្ទង់ជាមុនសិន!', 'error');
            return;
        }
        if (!window.isSecureContext || !window.PublicKeyCredential || !navigator.credentials) {
            ProApp.showToast('មុខងារស្កេនមុខ/ក្រយៅដៃ ដំណើរការតែលើវេបសាយ HTTPS (ដូចជា GitHub Pages) ប៉ុណ្ណោះ!', 'error');
            return;
        }
        try {
            const challenge = new Uint8Array(32);
            window.crypto.getRandomValues(challenge);
            const userId = new Uint8Array(16);
            window.crypto.getRandomValues(userId);

            const cred = await navigator.credentials.create({
                publicKey: {
                    challenge: challenge,
                    rp: { name: 'Pro Cloud Finance', id: window.location.hostname || 'localhost' },
                    user: { id: userId, name: ProApp.state.licenseKey || 'user', displayName: 'Pro Cloud User' },
                    pubKeyCredParams: [{ alg: -7, type: 'public-key' }, { alg: -257, type: 'public-key' }],
                    authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required' },
                    timeout: 60000
                }
            });
            if (cred && cred.rawId) {
                const rawIdB64 = btoa(String.fromCharCode(...new Uint8Array(cred.rawId)));
                ProApp.safeLocalSet('finance_bio_cred_id', rawIdB64);
                ProApp.updateBiometricUI();
                ProApp.playChimeSound();
                ProApp.showToast('🪪 បានភ្ជាប់ FaceID / ក្រយៅដៃជោគជ័យ!', 'success');
            }
        } catch (err) {
            console.error('Biometric Setup Error:', err);
            ProApp.showToast('ការភ្ជាប់ Biometric ត្រូវបានបោះបង់ ឬមិនគាំទ្រលើ Domain នេះ', 'error');
        }
    },
    verifyBiometric: async function(isAuto = false) {
        if (!isAuto) ProApp.vibrate();
        const storedId = localStorage.getItem('finance_bio_cred_id');
        if (!storedId || !navigator.credentials) {
            if (!isAuto) ProApp.showToast('សូមបញ្ចូលលេខកូដ PIN ជំនួសវិញ', 'info');
            return;
        }
        try {
            const challenge = new Uint8Array(32);
            window.crypto.getRandomValues(challenge);
            const rawId = Uint8Array.from(atob(storedId), c => c.charCodeAt(0));

            const assertion = await navigator.credentials.get({
                publicKey: {
                    challenge: challenge,
                    rpId: window.location.hostname || 'localhost',
                    allowCredentials: [{ id: rawId, type: 'public-key' }],
                    userVerification: 'required',
                    timeout: 60000
                }
            });
            if (assertion) {
                ProApp.playChimeSound();
                ProApp.unlockAppAfterPin();
                if (ProApp.state.welcomeEnabled !== false) ProApp.showWelcomeIntro(true);
                else ProApp.showToast('🪪 ដោះសោរដោយ FaceID / ក្រយៅដៃជោគជ័យ!', 'success');
            }
        } catch (err) {
            if (!isAuto) {
                console.error('Biometric Verify Error:', err);
                ProApp.showToast('ស្កេនមិនជោគជ័យ សូមវាយលេខកូដ PIN!', 'error');
            }
        }
    },

    // 📱 INSTANT 1-ROW (SWIPEABLE LEFT/RIGHT) / FULL SERVICES GRID TOGGLE
    setServicesGridMode: function(mode) {
        ProApp.state.servicesGridMode = mode === '1row' ? '1row' : 'full';
        ProApp.safeLocalSet('finance_services_grid_mode', ProApp.state.servicesGridMode);
        ProApp.applyServicesGridMode();
        ProApp.saveAppearanceToLocal();
    },
    toggleServicesGridMode: function() {
        const nextMode = ProApp.state.servicesGridMode === '1row' ? 'full' : '1row';
        ProApp.setServicesGridMode(nextMode);
    },
    scrollServicesHorizontally: function(dir) {
        const container = document.getElementById('servicesGridContainer');
        if (!container) return;
        const scrollAmount = container.clientWidth * 0.85;
        container.scrollBy({ left: dir * scrollAmount, behavior: 'smooth' });
    },
    updateServicesScrollDots: function() {
        const container = document.getElementById('servicesGridContainer');
        const dot1 = document.getElementById('srvDot1');
        const dot2 = document.getElementById('srvDot2');
        if (!container || !dot1 || !dot2) return;
        const maxScroll = container.scrollWidth - container.clientWidth;
        const isSecondHalf = maxScroll > 10 && container.scrollLeft > maxScroll * 0.4;
        if (isSecondHalf) {
            dot1.className = 'w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-white/20 transition-all duration-300';
            dot2.className = 'w-4 h-1.5 rounded-full theme-accent-bg transition-all duration-300';
        } else {
            dot1.className = 'w-4 h-1.5 rounded-full theme-accent-bg transition-all duration-300';
            dot2.className = 'w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-white/20 transition-all duration-300';
        }
    },
    initServicesDragScroll: function() {
        const container = document.getElementById('servicesGridContainer');
        if (!container) return;
        let isDown = false, startX = 0, scrollLeft = 0;
        container.addEventListener('mousedown', (e) => {
            if (ProApp.state.servicesGridMode !== '1row') return;
            isDown = true;
            startX = e.pageX - container.offsetLeft;
            scrollLeft = container.scrollLeft;
        });
        container.addEventListener('mouseleave', () => { isDown = false; });
        container.addEventListener('mouseup', () => { isDown = false; });
        container.addEventListener('mousemove', (e) => {
            if (!isDown || ProApp.state.servicesGridMode !== '1row') return;
            e.preventDefault();
            const x = e.pageX - container.offsetLeft;
            const walk = (x - startX) * 1.5;
            container.scrollLeft = scrollLeft - walk;
        });
    },
    applyServicesGridMode: function() {
        const is1Row = ProApp.state.servicesGridMode === '1row';
        const container = document.getElementById('servicesGridContainer');
        const items = document.querySelectorAll('.service-item-btn');
        const swipeIndicator = document.getElementById('servicesSwipeIndicator');

        if (container) {
            if (is1Row) {
                container.className = 'flex flex-nowrap overflow-x-auto hide-scrollbar gap-2 py-1 relative z-40 transition-all duration-300 scroll-smooth snap-x snap-mandatory touch-pan-x';
            } else {
                container.className = 'grid grid-cols-4 md:grid-cols-9 gap-y-3 gap-x-2 relative transition-all duration-300 touch-pan-y';
            }
        }

        items.forEach((el, idx) => {
            const isDupSettings = idx === 8;
            if (is1Row) {
                el.classList.remove('hidden', 'md:flex');
                el.classList.add('flex', 'shrink-0', 'w-[22%]', 'min-w-[68px]', 'snap-start');
            } else {
                el.classList.remove('shrink-0', 'w-[22%]', 'min-w-[68px]', 'snap-start');
                if (isDupSettings) {
                    el.classList.remove('flex');
                    el.classList.add('hidden', 'md:flex');
                } else {
                    el.classList.remove('hidden');
                    el.classList.add('flex');
                }
            }
        });

        if (swipeIndicator) {
            if (is1Row) {
                swipeIndicator.classList.remove('hidden');
                swipeIndicator.classList.add('flex');
                ProApp.updateServicesScrollDots();
            } else {
                swipeIndicator.classList.add('hidden');
                swipeIndicator.classList.remove('flex');
            }
        }

        const btn1Row = document.getElementById('btnGrid1Row');
        const btnFull = document.getElementById('btnGridFull');

        const activeClasses = ['bg-white', 'dark:bg-white/15', 'theme-accent-text', 'shadow-sm'];
        const inactiveClasses = ['text-slate-500', 'dark:text-slate-400'];

        if (btn1Row && btnFull) {
            if (is1Row) {
                btn1Row.classList.add(...activeClasses);
                btn1Row.classList.remove(...inactiveClasses);
                btnFull.classList.remove(...activeClasses);
                btnFull.classList.add(...inactiveClasses);
            } else {
                btnFull.classList.add(...activeClasses);
                btnFull.classList.remove(...inactiveClasses);
                btn1Row.classList.remove(...activeClasses);
                btn1Row.classList.add(...inactiveClasses);
            }
        }
    },

    // 📲 TRUE OFFLINE PWA INSTALL & SERVICE WORKER REGISTRATION (Uses ./sw.js on HTTPS)
    pwaSwReg: null,
    pwaUpdateNotified: false,
    lastSwUpdateCheck: 0,
    promptPwaUpdate: function(waitingWorker = null) {
        if (ProApp.pwaUpdateNotified) return;
        ProApp.pwaUpdateNotified = true;
        const isEn = ProApp.state.language === 'en';
        const applyNow = () => {
            if (waitingWorker) {
                try { waitingWorker.postMessage({ type: 'SKIP_WAITING' }); } catch (e) {}
            }
            setTimeout(() => location.reload(), 180);
        };
        ProApp.showToast(
            isEn ? '✨ New Pro Cloud update ready!' : '✨ មានជំនាន់ថ្មី Pro Cloud រួចរាល់!',
            'success',
            isEn ? '🔄 Update' : '🔄 អាប់ដេត',
            applyNow,
            12000
        );
    },
    initPWA: function() {
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault(); ProApp.deferredPrompt = e;
        });
        try {
            if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
                const hadController = !!navigator.serviceWorker.controller;
                navigator.serviceWorker.addEventListener('controllerchange', () => {
                    if (hadController) ProApp.promptPwaUpdate(null);
                });
                // Clean up any legacy Service Workers (e.g. pwabuilder-sw.js) that conflict with ./sw.js
                if (navigator.serviceWorker.getRegistrations) {
                    navigator.serviceWorker.getRegistrations().then(regs => {
                        regs.forEach(r => {
                            const url = (r.active || r.waiting || r.installing)?.scriptURL || '';
                            if (url && !url.endsWith('/sw.js')) r.unregister().catch(() => {});
                        });
                    }).catch(() => {});
                }
                navigator.serviceWorker.register('./sw.js').then(reg => {
                    ProApp.pwaSwReg = reg;
                    ProApp.lastSwUpdateCheck = Date.now();
                    if (reg.waiting && hadController) ProApp.promptPwaUpdate(reg.waiting);
                    reg.addEventListener('updatefound', () => {
                        const nw = reg.installing;
                        if (!nw) return;
                        nw.addEventListener('statechange', () => {
                            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
                                ProApp.promptPwaUpdate(nw);
                            }
                        });
                    });
                    if (reg.update) reg.update().catch(() => {});
                }).catch(() => {});
            }
        } catch (e) {}
    },
    installPWA: function() {
        ProApp.vibrate();
        if (ProApp.deferredPrompt) {
            ProApp.deferredPrompt.prompt();
            ProApp.deferredPrompt.userChoice.then((choiceResult) => {
                if (choiceResult.outcome === 'accepted') { ProApp.showToast('កំពុងដំឡើង App...', 'success'); }
                ProApp.deferredPrompt = null;
            });
        } else {
            ProApp.showToast('ទូរស័ព្ទលោកអ្នកអាចដំឡើងបានតាមរយៈ "Add to Home Screen" នៅក្នុង Menu Browser ផ្ទាល់។', 'info');
        }
    },

    // 📳 SHAKE TO HIDE
    initShakeDetection: function() {
        let lastX = null, lastY = null, lastZ = null, lastUpdate = 0;
        const threshold = 18;
        window.addEventListener('devicemotion', (e) => {
            const now = Date.now();
            if ((now - lastUpdate) > 150) {
                const diffTime = (now - lastUpdate); lastUpdate = now;
                const acc = e.accelerationIncludingGravity;
                if (acc && lastX !== null) {
                    const speed = Math.abs(acc.x + acc.y + acc.z - lastX - lastY - lastZ) / diffTime * 10000;
                    if (speed > threshold * 100) { ProApp.vibrate(100); ProApp.toggleHideAmounts(); }
                }
                if (acc) { lastX = acc.x; lastY = acc.y; lastZ = acc.z; }
            }
        });
    },

    // 🎤 VOICE COMMAND
    startVoiceRecognition: function() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) { ProApp.showToast('ទូរស័ព្ទឬ Browser របស់អ្នកមិនគាំទ្រមុខងារសំឡេងទេ', 'error'); return; }
        const recognition = new SpeechRecognition();
        recognition.lang = ProApp.state.language === 'en' ? 'en-US' : 'km-KH';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        const micBtnContainer = document.getElementById('voiceBtnContainer');
        const micStatus = document.getElementById('micStatus');

        try {
            recognition.start();
        } catch (e) {
            ProApp.showToast('មីក្រូហ្វូនកំពុងដំណើរការរួចហើយ', 'info');
            return;
        }
        recognition.onstart = function() {
            micBtnContainer?.classList.add('listening');
            if (micStatus) { micStatus.textContent = 'កំពុងស្តាប់...'; micStatus.classList.add('text-rose-500'); }
        };
        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            const inp = document.getElementById('smartTextInput');
            if (inp) inp.value = transcript;
            if (micStatus) micStatus.textContent = 'កំពុងកត់ត្រា...';
            setTimeout(() => { ProApp.executeSmartText(); }, 400);
        };
        recognition.onspeechend = function() { recognition.stop(); };
        recognition.onerror = function() {
            micBtnContainer?.classList.remove('listening');
            if (micStatus) { micStatus.textContent = 'មិនច្បាស់ទេ ម្តងទៀត'; micStatus.classList.remove('text-rose-500'); }
            ProApp.showToast('ស្តាប់មិនសូវច្បាស់', 'error');
        };
        recognition.onend = function() {
            micBtnContainer?.classList.remove('listening');
            setTimeout(() => {
                if (micStatus) { micStatus.textContent = 'ចុចដើម្បីនិយាយ (Khmer)'; micStatus.classList.remove('text-rose-500'); }
            }, 2000);
        };
    },

    // 🍕 BILL SPLITTER
    renderCustomKhqrPreview: function() {
        const savedQr = localStorage.getItem('finance_my_khqr_img') || '';
        const wrap = document.getElementById('customKhqrWrap');
        const imgEl = document.getElementById('customKhqrImg');
        const rmBtn = document.getElementById('btnRemoveKhqr');
        const upLbl = document.getElementById('btnKhqrUploadLabel');
        const genBtn = document.getElementById('btnGenQR');
        const textQrBox = document.getElementById('qrContainer');
        if (savedQr && savedQr.startsWith('data:image/')) {
            if (imgEl) imgEl.src = savedQr;
            wrap?.classList.remove('hidden');
            rmBtn?.classList.remove('hidden');
            textQrBox?.classList.add('hidden');
            genBtn?.classList.add('hidden');
            if (upLbl) upLbl.textContent = ProApp.state.language === 'en' ? 'Change KHQR Image' : 'ប្តូររូប KHQR';
        } else {
            if (imgEl) imgEl.src = '';
            wrap?.classList.add('hidden');
            rmBtn?.classList.add('hidden');
            genBtn?.classList.remove('hidden');
            if (upLbl) upLbl.textContent = ProApp.state.language === 'en' ? 'Upload Real KHQR (ABA/ACLEDA)' : 'ដាក់រូប KHQR ពិត (ABA/ACLEDA)';
        }
    },
    handleCustomKhqrUpload: function(event) {
        const file = event.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const maxDim = 540;
                let w = img.width, h = img.height;
                if (w > maxDim || h > maxDim) {
                    const r = Math.min(maxDim / w, maxDim / h);
                    w = Math.round(w * r); h = Math.round(h * r);
                }
                const cv = document.createElement('canvas');
                cv.width = w; cv.height = h;
                cv.getContext('2d').drawImage(img, 0, 0, w, h);
                const dataUrl = cv.toDataURL('image/jpeg', 0.82);
                if (ProApp.safeLocalSet('finance_my_khqr_img', dataUrl)) {
                    ProApp.renderCustomKhqrPreview();
                    ProApp.showToast('✅ បានរក្សាទុករូប KHQR ពិតក្នុងទូរស័ព្ទរួចរាល់!', 'success');
                } else {
                    ProApp.showToast('⚠️ ម៉ាស៊ីនពេញ Cache មិនអាចរក្សាទុករូបបានទេ', 'error');
                }
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
        event.target.value = '';
    },
    removeCustomKhqr: function() {
        localStorage.removeItem('finance_my_khqr_img');
        ProApp.renderCustomKhqrPreview();
        ProApp.showToast('បានលុបរូប KHQR ផ្ទាល់ខ្លួន', 'info');
    },
    openSplitBill: function(id) {
        const tx = ProApp.state.transactions.find(t => t.id === id); if (!tx) return;
        const amount = (tx.exp > 0 ? tx.exp : tx.inc) || 0;
        ProApp.currentSplitObj = { id: tx.id, acc: tx.acc, cur: tx.cur, amount: amount, cat: tx.cat || (ProApp.state.categories[0] || 'ផ្សេងៗ'), desc: tx.desc || '' };
        document.getElementById('sbTotalAmount').textContent = ProApp.formatMoney(amount, tx.cur);
        document.getElementById('sbPeople').value = 2;
        const catBadge = document.getElementById('sbShareCatBadge');
        if (catBadge) catBadge.textContent = ProApp.currentSplitObj.cat;
        const nameEl = document.getElementById('sbShareName');
        if (nameEl) nameEl.value = '';
        document.getElementById('qrContainer').classList.add('hidden');
        ProApp.calculateSplit();
        ProApp.renderCustomKhqrPreview();
        document.getElementById('splitBillModal').classList.remove('hidden');
    },
    closeSplitBillModal: function() { document.getElementById('splitBillModal').classList.add('hidden'); },
    changeSplitPeople: function(dir) {
        const input = document.getElementById('sbPeople');
        let val = (parseInt(input.value) || 1) + dir;
        if (val < 1) val = 1;
        input.value = val;
        ProApp.calculateSplit();
    },
    calculateSplit: function() {
        if (!ProApp.currentSplitObj) return;
        const people = parseInt(document.getElementById('sbPeople').value) || 1;
        const perPerson = ProApp.currentSplitObj.amount / people;
        document.getElementById('sbPerPerson').textContent = ProApp.formatMoney(perPerson, ProApp.currentSplitObj.cur);
        const shareEl = document.getElementById('sbShareAmount');
        if (shareEl) {
            const othersShare = people > 1 ? (perPerson * (people - 1)) : ProApp.currentSplitObj.amount;
            shareEl.value = ProApp.currentSplitObj.cur === 'KHR' ? Math.round(othersShare) : (Math.round(othersShare * 100) / 100);
        }
    },
    recordSplitShare: function(mode) {
        if (!ProApp.currentSplitObj) return;
        const obj = ProApp.currentSplitObj;
        const person = (document.getElementById('sbShareName')?.value || '').trim() || 'ចែកគ្នាចេញ';
        const parsed = ProApp.parseSmartAmount(document.getElementById('sbShareAmount')?.value || '');
        const amt = parsed.amount;
        let cur = obj.cur || 'USD';
        if (parsed.hasCurrencyStr) cur = parsed.isUSD ? 'USD' : 'KHR';
        if (!(amt > 0)) {
            ProApp.showToast('សូមបញ្ចូលចំនួនទឹកប្រាក់ជួយចេញ!', 'error');
            return;
        }
        const origDesc = (obj.desc || '').trim();
        const shareDesc = `🤝 ${person} ជួយចេញ${origDesc ? ' • ' + origDesc : ''}`;

        if (mode === 'paid') {
            const newTx = {
                id: ProApp.generateId(),
                date: ProApp.getLocalDateTimeISO(),
                cat: obj.cat || (ProApp.state.categories[0] || 'ផ្សេងៗ'),
                desc: shareDesc,
                acc: obj.acc || (ProApp.state.accounts[0] || '🏦 ABA'),
                cur: cur,
                inc: amt,
                exp: 0
            };
            ProApp.playChimeSound();
            ProApp.syncTxWrite(newTx, true).then(() => {
                ProApp.showToast(`✅ បានកត់ចំណែកជួយចេញ +${ProApp.formatMoney(amt, cur)} ក្នុង «${newTx.cat}»!`, 'success');
            });
            ProApp.closeSplitBillModal();
        } else {
            if (!Array.isArray(ProApp.state.debts)) ProApp.state.debts = [];
            const shareItem = {
                id: ProApp.generateId(),
                person: person,
                type: 'SHARE',
                sourceCat: obj.cat || (ProApp.state.categories[0] || 'ផ្សេងៗ'),
                acc: obj.acc || (ProApp.state.accounts[0] || '🏦 ABA'),
                cur: cur,
                amount: amt,
                paid: 0,
                dueDate: '',
                note: origDesc || obj.cat || '',
                createdAt: ProApp.getLocalDateStr()
            };
            ProApp.state.debts.push(shareItem);
            ProApp.playChimeSound();
            ProApp.saveDebtsToCloud();
            ProApp.renderDebtList();
            ProApp.closeSplitBillModal();
            ProApp.showToast(`🤝 បានរក្សាទុកចំណែកចែកគ្នាចេញ «${person}» (${ProApp.formatMoney(amt, cur)})!`, 'success');
        }
    },
    generateSplitQR: async function() {
        if (!ProApp.currentSplitObj) return;
        const ok = await ProApp.ensureLib('qrcode');
        if (!ok) return;
        const qrContainer = document.getElementById('qrcode');
        qrContainer.innerHTML = '';
        const people = parseInt(document.getElementById('sbPeople').value) || 1;
        const perPerson = (ProApp.currentSplitObj.amount / people).toFixed(2);
        const cur = ProApp.currentSplitObj.cur;
        const acc = ProApp.currentSplitObj.acc;
        const qrData = `khqr://pay?acc=${acc}&amt=${perPerson}&ccy=${cur}&desc=SplitBill_ProCloud`;
        if (typeof window.QRCode === 'function') {
            new window.QRCode(qrContainer, { text: qrData, width: 150, height: 150, colorDark: "#1e293b", colorLight: "#ffffff", correctLevel: window.QRCode.CorrectLevel.H });
        }
        document.getElementById('qrContainer').classList.remove('hidden');
        document.getElementById('btnGenQR').classList.add('hidden');
    },
    downloadSplitCard: async function() {
        const el = document.getElementById('splitCardCaptureArea');
        if (!el) return;
        const ok = await ProApp.ensureLib('html2canvas');
        if (!ok) return;
        ProApp.showToast('កំពុងបង្កើតរូបភាពចែកលុយ...', 'info');
        window.html2canvas(el, { scale: 2, backgroundColor: document.body.classList.contains('theme-dark') ? '#0f172a' : '#ffffff', logging: false }).then(canvas => {
            const link = document.createElement('a');
            link.download = `SplitBill_KHQR_${Date.now()}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
            ProApp.showToast('✅ បានទាញយករូបភាពចែកលុយរួចរាល់!', 'success');
        }).catch(() => ProApp.showToast('មានបញ្ហាក្នុងការបង្កើតរូបភាព', 'error'));
    },

    // 🧮 ZERO-EVAL SAFE ARITHMETIC PARSER (Supports: 10k+5000-1$, 2$+5000, 1$*200, 5000r, 1m, ៥ពាន់)
    evalSafeArithmetic: function(rawExpr) {
        const clean = String(rawExpr || '').replace(/[^0-9.+\-*/()]/g, '').replace(/[+\-*/]+$/, '');
        if (!clean) return NaN;
        let pos = 0;
        const peek = () => clean[pos] || '';
        const consume = () => clean[pos++] || '';
        const parseExpr = () => {
            let left = parseTerm();
            while (peek() === '+' || peek() === '-') {
                const op = consume();
                const right = parseTerm();
                if (!isFinite(right)) return NaN;
                left = op === '+' ? (left + right) : (left - right);
            }
            return left;
        };
        const parseTerm = () => {
            let left = parseFactor();
            while (peek() === '*' || peek() === '/') {
                const op = consume();
                const right = parseFactor();
                if (!isFinite(right) || (op === '/' && right === 0)) return NaN;
                left = op === '*' ? (left * right) : (left / right);
            }
            return left;
        };
        const parseFactor = () => {
            if (peek() === '+') { consume(); return parseFactor(); }
            if (peek() === '-') { consume(); return -parseFactor(); }
            if (peek() === '(') {
                consume();
                const val = parseExpr();
                if (peek() === ')') consume();
                return val;
            }
            let numStr = '';
            while ((peek() >= '0' && peek() <= '9') || peek() === '.') {
                numStr += consume();
            }
            return numStr ? parseFloat(numStr) : NaN;
        };
        const res = parseExpr();
        return pos === clean.length ? res : NaN;
    },
    parseSmartAmount: function(val) {
        if (typeof val === 'number') return { amount: val, isUSD: false, hasCurrencyStr: false };
        if (!val) return { amount: 0, isUSD: false, hasCurrencyStr: false };
        const rate = ProApp.state.exchangeRate || 4100;
        const khmerNumbers = {'០':'0','១':'1','២':'2','៣':'3','៤':'4','៥':'5','៦':'6','៧':'7','៨':'8','៩':'9'};
        let str = String(val).toLowerCase().replace(/,/g, '').replace(/[០-៩]/g, m => khmerNumbers[m]).replace(/×/g, '*').replace(/÷/g, '/').trim();

        const hasUSDToken = /\$|ដុល្លារ|usd/.test(str);
        const hasKHRToken = /៛|រៀល|khr|ពាន់|ម៉ឺន|លាន|\d\s*(?:k|m|r)\b/.test(str);
        const hasMathOp = /[+\-*/()]/.test(str.replace(/^-/, ''));
        const hasAddSubOp = /[+\-]/.test(str.replace(/^-/, ''));

        const withoutUsdTerms = str.replace(/(?:\$|usd)\s*\d+(?:\.\d+)?/g, '').replace(/\d+(?:\.\d+)?\s*(?:\$|ដុល្លារ|usd)/g, '');
        const hasBareKHRNumber = hasUSDToken && hasAddSubOp && (withoutUsdTerms.match(/\d+(?:\.\d+)?/g) || []).some(n => parseFloat(n) >= 100);
        const isMixedToKHR = hasUSDToken && (hasKHRToken || hasBareKHRNumber);
        const isUSD = hasUSDToken && !isMixedToKHR;
        const hasCurrencyStr = hasUSDToken || hasKHRToken;

        try {
            let expr = str.replace(/\s+/g, '');
            if (isMixedToKHR) {
                expr = expr.replace(/(?:\$|usd)(\d+(?:\.\d+)?)/g, `($1*${rate})`);
                expr = expr.replace(/(\d+(?:\.\d+)?)(?:\$|ដុល្លារ|usd)/g, `($1*${rate})`);
            } else {
                expr = expr.replace(/(\$|ដុល្លារ|usd)/g, '');
            }
            expr = expr.replace(/(\d+(?:\.\d+)?)(?:k|ពាន់)/g, '($1*1000)');
            expr = expr.replace(/(\d+(?:\.\d+)?)(?:ម៉ឺន)/g, '($1*10000)');
            expr = expr.replace(/(\d+(?:\.\d+)?)(?:m|លាន)/g, '($1*1000000)');
            expr = expr.replace(/(៛|រៀល|khr|r)/g, '');

            if (hasMathOp || /[()]/.test(expr)) {
                const computed = ProApp.evalSafeArithmetic(expr);
                if (typeof computed === 'number' && isFinite(computed)) {
                    return { amount: Math.max(0, Math.round(computed * 100) / 100), isUSD: isUSD, hasCurrencyStr: hasCurrencyStr };
                }
            }

            const simpleNum = parseFloat(expr.replace(/[^0-9.]/g, ''));
            return { amount: isNaN(simpleNum) ? 0 : simpleNum, isUSD: isUSD, hasCurrencyStr: hasCurrencyStr };
        } catch (e) {
            return { amount: 0, isUSD: isUSD, hasCurrencyStr: hasCurrencyStr };
        }
    },

    // 🤖 SMART INSIGHTS
    generateInsights: function() {
        const textEl = document.getElementById('smartInsightText'); if (!textEl) return;
        const now = new Date();
        const currentMonth = ProApp.getLocalMonthStr(0, now);
        const lastMonthStr = ProApp.getLocalMonthStr(-1, now);
        const hidden = ProApp.state.hiddenAccounts || [];
        let thisMonthExp = 0, lastMonthExp = 0, thisMonthInc = 0;

        if (ProApp.state.transactions) {
            ProApp.state.transactions.forEach(tx => {
                if (!tx.date || hidden.includes(tx.acc) || ProApp.isInternalMovement(tx)) return;
                const mKey = tx.date.substring(0, 7);
                const expVal = ProApp.toUSD(tx.exp, tx.cur);
                const incVal = ProApp.toUSD(tx.inc, tx.cur);
                if (mKey === currentMonth) { thisMonthExp += expVal; thisMonthInc += incVal; }
                else if (mKey === lastMonthStr) { lastMonthExp += expVal; }
            });
        }

        const tid = ProApp.state.themeStyle || 'default';
        const savedTxt = ProApp.formatMoney(Math.max(0, thisMonthInc - thisMonthExp), 'USD');
        let msg = '';
        if (thisMonthExp > thisMonthInc && thisMonthInc > 0) {
            if (tid === 'anime-spyxfamily') msg = '🥜 អូយ! ចំណាយលើសចំណូលហើយ ប្រយ័ត្នអត់លុយទិញភីណាតណា៎ ⚠️';
            else if (tid === 'anime-sololeveling') msg = '⚔️ [ SYSTEM WARNING ] ចំណាយខែនេះលើសចំណូលហើយ! ⚠️';
            else if (tid === 'anime-btth') msg = '🪷 ប្រយ័ត្ន! ថាមពលចំណាយកំពុងលើសចំណូលខែនេះហើយ ⚠️';
            else msg = 'ប្រយ័ត្ន! ចំណាយខែនេះលើសចំណូលហើយ ⚠️';
        } else if (thisMonthInc > 0 && thisMonthInc > thisMonthExp) {
            if (tid === 'anime-spyxfamily') msg = `🥜 Waku Waku! ខែនេះសល់លុយទិញភីណាតដល់ ${savedTxt} ឯណោះ!`;
            else if (tid === 'anime-sololeveling') msg = `⚔️ [ SYSTEM ] ថវិកាខែនេះល្អឥតខ្ចោះ — សល់ ${savedTxt}!`;
            else if (tid === 'anime-btth') msg = `🪷 ថាមពលទ្រព្យកំពុងកើនឡើង! ខែនេះសល់សន្សំ ${savedTxt}`;
            else if (tid === 'anime-onepiece') msg = `👒 កំណប់ទ្រព្យកើនឡើងហើយ! ខែនេះសល់ ${savedTxt} ⛵`;
            else if (tid === 'anime-naruto') msg = `🦊 Believe It! ខែនេះសន្សំបាន ${savedTxt} អស្ចារ្យណាស់!`;
            else msg = `ខែនេះសល់លុយសន្សំ ${savedTxt} អស្ចារ្យ! 🎉`;
        } else if (lastMonthExp > 0 && thisMonthExp < lastMonthExp && now.getDate() > 15) {
            msg = `ចំណាយខែនេះតិចជាងខែមុន! បន្តការសន្សំទៀតណា៎ 💪`;
        } else {
            if (tid === 'anime-spyxfamily') msg = '🥜 Waku Waku! ត្រៀមខ្លួនកត់ត្រាហិរញ្ញវត្ថុថ្ងៃនេះហើយឬនៅ?';
            else if (tid === 'anime-sololeveling') msg = '⚔️ [ SYSTEM ] Daily Quest រួចរាល់ — កត់ត្រាដើម្បីឡើង Rank!';
            else if (tid === 'anime-btth') msg = '🪷 ភ្លើងទេវតាបំភ្លឺផ្លូវទ្រព្យ — សូមស្វាគមន៍មកកាន់ Pro Cloud!';
            else msg = 'សូមស្វាគមន៍មកកាន់ប្រព័ន្ធ Pro Cloud Finance 🌟';
        }
        textEl.textContent = msg;
    },

    // ⏰ AUTO-RECURRING ENGINE
    checkRecurringTransactions: function() {
        if (!ProApp.state.recurrings || ProApp.state.recurrings.length === 0) return;
        const today = new Date();
        const currentYearMonth = ProApp.getLocalMonthStr(0, today);
        const todayDay = today.getDate();
        const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
        let addedCount = 0;
        let recMetaChanged = false;

        ProApp.state.recurrings.forEach(rec => {
            const totTerms = Number(rec.totalTerms) || 0;
            const paidTerms = Number(rec.paidTerms) || 0;
            if (totTerms > 0 && paidTerms >= totTerms) return; // Installment completed!
            const targetDay = Math.min(parseInt(rec.day) || 1, daysInMonth);
            if (todayDay >= targetDay) {
                const expectedId = `REC_${rec.id}_${currentYearMonth}`;
                // Skip if already posted this month (even if user manually deleted the row) or tombstoned
                if (rec.lastPostedMonth === currentYearMonth) return;
                if (ProApp.state.deletedTxIds && ProApp.state.deletedTxIds[expectedId]) {
                    rec.lastPostedMonth = currentYearMonth;
                    recMetaChanged = true;
                    return;
                }
                const alreadyPosted = ProApp.state.transactions.find(t => t.id === expectedId);
                if (alreadyPosted) {
                    rec.lastPostedMonth = currentYearMonth;
                    recMetaChanged = true;
                } else {
                    const nextTermNum = totTerms > 0 ? Math.min(totTerms, paidTerms + 1) : 0;
                    const txDate = new Date(today.getFullYear(), today.getMonth(), targetDay, 8, 0, 0);
                    const nowIso = ProApp.getLocalDateTimeISO(txDate);
                    const baseDesc = rec.desc || 'ចំណាយស្វ័យប្រវត្តិ';
                    const finalDesc = totTerms > 0 ? `${baseDesc} (ខែ ${nextTermNum}/${totTerms})` : baseDesc;
                    const newTx = { id: expectedId, date: nowIso, cat: rec.cat, desc: finalDesc, acc: rec.acc, cur: rec.cur || 'USD', inc: rec.inc, exp: rec.exp };
                    rec.lastPostedMonth = currentYearMonth;
                    if (totTerms > 0) rec.paidTerms = nextTermNum;
                    recMetaChanged = true;
                    ProApp.syncTxWrite(newTx, false);
                    addedCount++;
                }
            }
        });
        if (recMetaChanged) ProApp.saveRecurringsToCloud();
        if (addedCount > 0) { ProApp.renderTable(); ProApp.updateDashboard(); ProApp.showToast(`កត់ត្រាស្វ័យប្រវត្តិថ្មីចំនួន ${addedCount}!`, 'success'); }
    },

    // 🔥 SMART TEXT & VOICE EXECUTOR (FAB)
    // 🏦 V13.9 CAMBODIAN BANK NOTIFICATION AUTO-PARSER (ABA / ACLEDA / Wing / Bakong)
    toggleBankPasteBox: function() {
        const wrap = document.getElementById('bankPasteBoxWrap');
        if (!wrap) return;
        wrap.classList.toggle('hidden');
        if (!wrap.classList.contains('hidden')) {
            const ta = document.getElementById('bankPasteInput');
            if (ta) { ta.value = ''; ta.focus(); }
        }
    },
    onBankTextareaPaste: function() {
        setTimeout(() => ProApp.extractBankPasteBox(true), 25);
    },
    onBankTextareaKeydown: function(e) {
        if (e && e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            ProApp.extractBankPasteBox(false);
        }
    },
    extractBankPasteBox: function(silentIfEmpty = false) {
        const ta = document.getElementById('bankPasteInput');
        const txt = String(ta ? ta.value : '').trim();
        if (!txt) {
            if (!silentIfEmpty) ProApp.showToast('សូមបិទភ្ជាប់ ឬវាយសារធនាគារជាមុនសិន', 'info');
            return;
        }
        const parsed = ProApp.parseBankNotification(txt);
        if (parsed && parsed.amount > 0) {
            ProApp.applyParsedBankToFastForm(parsed);
            document.getElementById('bankPasteBoxWrap')?.classList.add('hidden');
        } else if (!silentIfEmpty) {
            ProApp.showToast('មិនរកឃើញចំនួនទឹកប្រាក់ក្នុងសារទេ — សូមពិនិត្យមើលឡើងវិញ', 'error');
        }
    },
    pasteBankSmsToFastForm: async function() {
        if (!navigator.clipboard || !navigator.clipboard.readText) {
            ProApp.toggleBankPasteBox();
            ProApp.showToast('សូមបិទភ្ជាប់សារធនាគារក្នុងប្រអប់ខាងក្រោម', 'info');
            return;
        }
        try {
            const clipText = (await navigator.clipboard.readText() || '').trim();
            if (!clipText) {
                ProApp.toggleBankPasteBox();
                ProApp.showToast('Clipboard ទទេ! សូម Copy សារធនាគារជាមុនសិន', 'info');
                return;
            }
            const parsed = ProApp.parseBankNotification(clipText);
            if (!parsed || !(parsed.amount > 0)) {
                ProApp.toggleBankPasteBox();
                const ta = document.getElementById('bankPasteInput');
                if (ta) ta.value = clipText;
                ProApp.showToast('មិនរកឃើញចំនួនទឹកប្រាក់ក្នុងសារទេ — សូមពិនិត្យមើលឡើងវិញ', 'error');
                return;
            }
            ProApp.applyParsedBankToFastForm(parsed);
        } catch (err) {
            ProApp.toggleBankPasteBox();
            ProApp.showToast('សូមចុច Paste ក្នុងប្រអប់ខាងក្រោម', 'info');
        }
    },
    parseBankNotification: function(rawText) {
        const text = String(rawText || '').replace(/[០-៩]/g, d => '០១២៣៤៥៦៧៨៩'.indexOf(d)).trim();
        if (!text) return null;
        const lower = text.toLowerCase();

        // 1. Detect Income vs Expense
        const isInc = /received|credited|deposit|incoming|refund|cashback|salary|បានទទួល|ចូលគណនី|ចំណូល|ប្រាក់ខែ/i.test(text)
            && !/paid|debited|sent|transferred|purchase|payment to|បានទូទាត់|បានផ្ទេរ|ចំណាយ/i.test(text);

        // 2. Strip Balance / Fee clauses so we NEVER capture remaining account balance instead of paid amount!
        const primaryText = text
            .replace(/(?:avail(?:able)?\s*bal(?:ance)?|new\s*bal(?:ance)?|bal(?:ance)?|សមតុល្យ(?:នៅសល់)?|ទឹកប្រាក់(?:នៅ)?សល់|fee|charge|ថ្លៃសេវា)\s*[:\-]?\s*(?:USD|KHR|\$|៛)?\s*[0-9,]+(?:\.[0-9]+)?\s*(?:USD|KHR|\$|៛|រៀល)?/gi, ' ')
            .trim() || text;

        // Prioritize amount right after an action verb (Paid/Received/Sent/Transferred/បានទូទាត់/បានទទួល)
        let amount = 0;
        let cur = 'USD';
        const verbMatch = primaryText.match(/(?:paid|received|credited|debited|sent|transferred|purchase(?:d)?|payment(?:\s+of)?|deposit(?:ed)?|បានទូទាត់|បានទទួល|បានផ្ទេរ|ចំណាយ|ចំណូល)\s*[:\-]?\s*(?:(USD|\$|KHR|៛)\s*)?([0-9,]+(?:\.[0-9]+)?)\s*(USD|\$|KHR|៛|រៀល)?/i);
        if (verbMatch && verbMatch[2]) {
            amount = parseFloat(verbMatch[2].replace(/,/g, '')) || 0;
            const unitTok = (verbMatch[1] || verbMatch[3] || '').toLowerCase();
            if (unitTok === 'khr' || unitTok === '៛' || unitTok === 'រៀល') cur = 'KHR';
            else if (unitTok === 'usd' || unitTok === '$') cur = 'USD';
            else cur = amount >= 1000 && /khr|៛|រៀល/i.test(primaryText) ? 'KHR' : 'USD';
        }
        if (!(amount > 0)) {
            let m = primaryText.match(/(?:USD|\$)\s*([0-9,]+(?:\.[0-9]+)?)/i) || primaryText.match(/([0-9,]+(?:\.[0-9]+)?)\s*(?:USD|\$)/i);
            if (m) {
                amount = parseFloat(m[1].replace(/,/g, '')) || 0;
                cur = 'USD';
            } else {
                m = primaryText.match(/(?:KHR|៛)\s*([0-9,]+(?:\.[0-9]+)?)/i) || primaryText.match(/([0-9,]+(?:\.[0-9]+)?)\s*(?:KHR|៛|រៀល)/i);
                if (m) {
                    amount = parseFloat(m[1].replace(/,/g, '')) || 0;
                    cur = 'KHR';
                } else {
                    const fallback = ProApp.parseSmartAmount(primaryText);
                    amount = fallback.amount || 0;
                    cur = fallback.isUSD ? 'USD' : 'KHR';
                }
            }
        }
        if (!(amount > 0)) return null;

        // 3. Match Bank Account from user's accounts
        let acc = ProApp.state.accounts[0] || '🏦 ABA';
        const bankHints = ['aba', 'acleda', 'wing', 'bakong', 'canadia', 'sathapana', 'chip mong', 'prince', 'cash', 'សាច់ប្រាក់'];
        for (const a of (ProApp.state.accounts || [])) {
            const cleanA = a.replace(/[^\u1780-\u17FFa-zA-Z0-9\s]/g, '').trim().toLowerCase();
            if (cleanA.length >= 2 && lower.includes(cleanA)) { acc = a; break; }
        }
        for (const bh of bankHints) {
            if (lower.includes(bh)) {
                const matchedAcc = (ProApp.state.accounts || []).find(a => a.toLowerCase().includes(bh));
                if (matchedAcc) { acc = matchedAcc; break; }
            }
        }

        // 4. Extract Merchant / Counterparty description
        let desc = '';
        const merchMatch = text.match(/(?:paid|transferred|sent|payment|purchase)[^.\n]*?\b(?:to|at)\s+([A-Za-z0-9\u1780-\u17FF&'().\- ]{2,42})/i)
            || text.match(/(?:received|from)\s+([A-Za-z0-9\u1780-\u17FF&'().\- ]{2,42})/i)
            || text.match(/(?:ទៅកាន់|ទៅ|នៅ|ពី)\s*([A-Za-z0-9\u1780-\u17FF&'().\- ]{2,42})/i);
        if (merchMatch && merchMatch[1]) {
            desc = merchMatch[1].replace(/\b(via|from|on|at|with|using|ref|trxn|account|acc|aba|acleda|wing)\b.*$/i, '').trim();
        }
        if (!desc) desc = text.slice(0, 48);

        // 5. Auto-guess Category based on keywords
        let cat = ProApp.state.categories[0] || 'ផ្សេងៗ';
        const catKeywordRules = [
            { re: /coffee|cafe|brown|amazon|starbucks|tube|koi|tea|កាហ្វេ|តែ/i, keys: ['កាហ្វេ', 'coffee', 'drink'] },
            { re: /ptt|tela|total|caltex|sokimex|gas|fuel|សាំង/i, keys: ['សាំង', 'fuel', 'gas'] },
            { re: /food|kfc|pizza|burger|mart|aeon|lucky|7-eleven|chip mong|noodle|rice|restaurant|បាយ|អាហារ|ម្ហូប/i, keys: ['អាហារ', 'food'] },
            { re: /salary|payroll|bonus|ប្រាក់ខែ|ប្រាក់បៀវត្ស/i, keys: ['ប្រាក់ខែ', 'salary'] }
        ];
        let foundRule = false;
        for (const rule of catKeywordRules) {
            if (rule.re.test(text)) {
                const hit = (ProApp.state.categories || []).find(c => rule.keys.some(k => c.toLowerCase().includes(k)));
                if (hit) { cat = hit; foundRule = true; break; }
            }
        }
        if (!foundRule) {
            const directCat = (ProApp.state.categories || []).find(c => {
                const cleanC = c.replace(/[^\u1780-\u17FFa-zA-Z0-9]/g, '').toLowerCase();
                return cleanC.length >= 2 && lower.includes(cleanC);
            });
            if (directCat) cat = directCat;
        }

        return { type: isInc ? 'inc' : 'exp', amount, cur, acc, cat, desc };
    },
    applyParsedBankToFastForm: function(parsed) {
        ProApp.setFastAddType(parsed.type);
        const amtEl = document.getElementById('faAmount');
        const curEl = document.getElementById('faCur');
        const catEl = document.getElementById('faCat');
        const accEl = document.getElementById('faAcc');
        const descEl = document.getElementById('faDesc');
        if (amtEl) amtEl.value = parsed.amount;
        if (curEl && ProApp.state.currencies.includes(parsed.cur)) curEl.value = parsed.cur;
        if (catEl && ProApp.state.categories.includes(parsed.cat)) catEl.value = parsed.cat;
        if (accEl && ProApp.state.accounts.includes(parsed.acc)) accEl.value = parsed.acc;
        if (descEl) descEl.value = parsed.desc;
        ProApp.playThemeSound('tap');
        ProApp.showToast(`🏦 បានទាញសារធនាគារអូតូ (${ProApp.formatMoney(parsed.amount, parsed.cur)})! ចុចរក្សាទុកភ្លាម`, 'success');
    },
    executeSmartText: function() {
        ProApp.vibrate();
        const input = document.getElementById('smartTextInput').value.trim(); if (!input) return;
        const words = input.split(/\s+/);
        let acc = ProApp.state.accounts[0] || '🏦 ABA';
        let matchedCat = ProApp.state.categories[0] || 'ផ្សេងៗ';
        const lowerInput = input.toLowerCase();
        let isInc = /ចូល|ចំណូល|ទទួល|ប្រាក់ខែ|\b(income|salary|received|receive|bonus|deposit|earned|earn)\b/i.test(lowerInput);
        let descWords = [];
        let amountTokens = [];

        // Match category automatically if mentioned (Khmer or English)
        const foundCat = ProApp.state.categories.find(c => {
            const cleanCat = c.replace(/[^\u1780-\u17FFa-zA-Z0-9]/g, '').toLowerCase();
            return cleanCat.length >= 2 && lowerInput.includes(cleanCat);
        });
        if (foundCat) matchedCat = foundCat;

        for (let i = 0; i < words.length; i++) {
            const w = words[i];
            const wl = w.toLowerCase();
            if (/[\d០-៩]/.test(w) || /^[+\-*/]$/.test(w)) {
                amountTokens.push(w);
            } else if (['ដុល្លារ', 'រៀល', 'ពាន់', 'ម៉ឺន', '$', '៛', 'usd', 'khr', 'dollar', 'dollars', 'riel', 'riels'].includes(wl)) {
                amountTokens.push(wl === 'dollar' || wl === 'dollars' ? '$' : (wl === 'riel' || wl === 'riels' ? '៛' : w));
            } else if (['ពី', 'ចេញពី', 'ចូល', 'កុង', 'ក្នុង', 'from', 'to', 'into', 'via', 'account', 'acc'].includes(wl)) {
                if (i + 1 < words.length) {
                    const possibleAcc = words[i + 1];
                    const foundAcc = ProApp.state.accounts.find(a => a.toLowerCase().includes(possibleAcc.toLowerCase()));
                    if (foundAcc) { acc = foundAcc; i++; continue; }
                }
            } else {
                const directAcc = ProApp.state.accounts.find(a => a.toLowerCase().includes(wl) && wl.length >= 2);
                if (directAcc) { acc = directAcc; }
                else { descWords.push(w); }
            }
        }

        const amountObj = ProApp.parseSmartAmount(amountTokens.join(' '));
        if (amountObj.amount <= 0) { ProApp.showToast('រកមិនឃើញចំនួនទឹកប្រាក់ទេ!', 'error'); return; }
        const cur = amountObj.isUSD ? 'USD' : (amountObj.hasCurrencyStr ? 'KHR' : (amountObj.amount < 100 ? 'USD' : 'KHR'));
        const desc = descWords.join(' ') || 'កត់ត្រារហ័ស';
        const now = new Date();
        const nowIso = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 19);
        const newTx = { id: ProApp.generateId(), date: nowIso, cat: matchedCat, desc: desc, acc: acc, cur: cur, inc: isInc ? amountObj.amount : 0, exp: isInc ? 0 : amountObj.amount };
        if (ProApp.shouldBlockDuplicateTx(newTx)) return;

        ProApp.playChimeSound();
        ProApp.syncTxWrite(newTx, true).then(() => {
            ProApp.showToast(`បានកត់ត្រា ${ProApp.formatMoney(amountObj.amount, cur)} ជោគជ័យ!`, 'success');
        });
        ProApp.closeSmartAddModal();
    },

    // 🧾 RECEIPT GENERATOR
    previewReceipt: function(id) {
        const tx = ProApp.state.transactions.find(t => t.id === id); if (!tx) return;
        const storeName = ProApp.state.appTitle || 'PRO CLOUD';
        document.getElementById('rcStoreName').textContent = storeName;
        document.getElementById('rcDate').textContent = tx.date ? tx.date.replace('T', ' ') : 'N/A';
        document.getElementById('rcId').textContent = '#' + tx.id.substring(0, 8).toUpperCase();
        document.getElementById('rcAcc').textContent = tx.acc;
        document.getElementById('rcCat').textContent = tx.cat;
        const isInc = tx.inc > 0;
        document.getElementById('rcType').textContent = isInc ? 'ចំណូល (IN)' : 'ចំណាយ (OUT)';
        document.getElementById('rcType').className = isInc ? 'text-right whitespace-nowrap text-emerald-600' : 'text-right whitespace-nowrap text-rose-600';
        document.getElementById('rcDesc').textContent = tx.desc || '-';
        const amount = isInc ? tx.inc : tx.exp;
        const formattedAmount = (amount || 0).toLocaleString('en-US', { maximumFractionDigits: 2 });
        const curSymbol = tx.cur === 'USD' ? '$' : (tx.cur === 'KHR' ? '៛' : tx.cur);
        document.getElementById('rcAmount').textContent = formattedAmount + ' ' + curSymbol;
        document.getElementById('receiptModal').classList.remove('hidden');
    },
    closeReceiptModal: function() { document.getElementById('receiptModal').classList.add('hidden'); },
    downloadReceipt: async function() {
        const receiptEl = document.getElementById('receiptTicket'); if (!receiptEl) return;
        const ok = await ProApp.ensureLib('html2canvas');
        if (!ok) return;
        ProApp.showToast('កំពុងទាញយករូបភាព...', 'info');
        window.html2canvas(receiptEl, { scale: 2, backgroundColor: '#ffffff', logging: false }).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.download = `Receipt_${new Date().getTime()}.png`;
            link.href = imgData;
            link.click();
            ProApp.showToast('បានរក្សាទុករូបភាពរួចរាល់!', 'success');
        }).catch(() => { ProApp.showToast('មានបញ្ហាក្នុងការបង្កើតរូបភាព', 'error'); });
    },

    // --- CORE UI & LICENSE LOGIC ---
    fastAddType: 'exp',
    fastAddReceiptData: '',
    openSmartAddModal: function(defaultTab = 'form', prefillDate = '') {
        document.getElementById('smartTextInput').value = '';
        ProApp.fastAddReceiptData = '';
        const rLbl = document.getElementById('faReceiptLbl');
        if (rLbl) rLbl.textContent = ProApp.state.language === 'en' ? 'Photo' : 'រូប';
        const amtEl = document.getElementById('faAmount'); if (amtEl) amtEl.value = '';
        const descEl = document.getElementById('faDesc'); if (descEl) descEl.value = '';
        const dateEl = document.getElementById('faDate');
        if (dateEl) {
            const nowIso = ProApp.getLocalDateTimeISO();
            dateEl.value = prefillDate ? (prefillDate.includes('T') ? prefillDate.slice(0, 19) : `${prefillDate}T${nowIso.slice(11, 19)}`) : nowIso;
        }

        const fillSel = (id, arr) => {
            const s = document.getElementById(id);
            if (!s) return;
            s.innerHTML = (arr || []).map(v => `<option value="${ProApp.escapeHtml(v)}">${ProApp.escapeHtml(v)}</option>`).join('');
        };
        fillSel('faCur', ProApp.state.currencies);
        fillSel('faCat', ProApp.state.categories);
        fillSel('faAcc', ProApp.state.accounts);

        const chips = document.getElementById('faQuickCatChips');
        if (chips) {
            chips.innerHTML = (ProApp.state.categories || []).slice(0, 8).map(c =>
                `<button type="button" onclick="ProApp.vibrate(10); document.getElementById('faCat').value='${ProApp.escapeJsStr(c)}'" class="px-2.5 py-1 rounded-xl glass-input text-[10.5px] font-bold whitespace-nowrap cursor-pointer active:scale-95 shrink-0">${ProApp.escapeHtml(c)}</button>`
            ).join('');
        }
        ProApp.setFastAddType('exp');
        ProApp.switchSmartAddTab(defaultTab === 'voice' ? 'voice' : 'form');
        document.getElementById('smartAddModal').classList.remove('hidden');
        setTimeout(() => {
            if (defaultTab === 'voice') document.getElementById('smartTextInput')?.focus();
            else document.getElementById('faAmount')?.focus();
        }, 220);
    },
    closeSmartAddModal: function() { document.getElementById('smartAddModal').classList.add('hidden'); },
    switchSmartAddTab: function(tab) {
        const actualTab = (tab === 'split' && !ProApp.isFeatureEnabled('splitCategory')) ? 'form' : tab;
        const isForm = actualTab === 'form';
        const isSplit = actualTab === 'split';
        const isVoice = actualTab === 'voice';
        document.getElementById('saPane-form')?.classList.toggle('hidden', !isForm);
        document.getElementById('saPane-split')?.classList.toggle('hidden', !isSplit);
        document.getElementById('saPane-voice')?.classList.toggle('hidden', !isVoice);
        const onCls = 'flex-1 py-2 rounded-xl text-[10.5px] font-extrabold theme-btn-primary cursor-pointer text-center';
        const offCls = 'flex-1 py-2 rounded-xl text-[10.5px] font-bold text-slate-500 dark:text-slate-300 cursor-pointer text-center';
        const t1 = document.getElementById('saTab-form'), t2 = document.getElementById('saTab-split'), t3 = document.getElementById('saTab-voice');
        if (t1) t1.className = isForm ? onCls : offCls;
        if (t2) { t2.className = isSplit ? onCls : offCls; if (!ProApp.isFeatureEnabled('splitCategory')) t2.classList.add('hidden'); }
        if (t3) t3.className = isVoice ? onCls : offCls;
        if (isSplit) ProApp.initSplitCatForm();
    },
    setFastAddType: function(type) {
        ProApp.fastAddType = type === 'inc' ? 'inc' : 'exp';
        const bExp = document.getElementById('faBtnExp');
        const bInc = document.getElementById('faBtnInc');
        if (bExp) bExp.className = ProApp.fastAddType === 'exp'
            ? 'fa-type-pill active-exp py-2.5 rounded-2xl border border-transparent text-xs font-black cursor-pointer transition flex items-center justify-center gap-1.5'
            : 'fa-type-pill py-2.5 rounded-2xl border border-slate-200 dark:border-white/10 glass-input text-xs font-black cursor-pointer transition flex items-center justify-center gap-1.5';
        if (bInc) bInc.className = ProApp.fastAddType === 'inc'
            ? 'fa-type-pill active-inc py-2.5 rounded-2xl border border-transparent text-xs font-black cursor-pointer transition flex items-center justify-center gap-1.5'
            : 'fa-type-pill py-2.5 rounded-2xl border border-slate-200 dark:border-white/10 glass-input text-xs font-black cursor-pointer transition flex items-center justify-center gap-1.5';
    },
    handleFastAddReceiptPick: function(event) {
        const file = event.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const maxDim = 800;
                let w = img.width, h = img.height;
                if (w > maxDim || h > maxDim) {
                    const r = Math.min(maxDim / w, maxDim / h);
                    w = Math.round(w * r); h = Math.round(h * r);
                }
                const cv = document.createElement('canvas');
                cv.width = w; cv.height = h;
                cv.getContext('2d').drawImage(img, 0, 0, w, h);
                ProApp.fastAddReceiptData = cv.toDataURL('image/jpeg', 0.65);
                const lbl = document.getElementById('faReceiptLbl');
                if (lbl) lbl.textContent = '✓ OK';
                ProApp.showToast('📷 បានភ្ជាប់រូបវិក្កយបត្ររួចរាល់!', 'success');
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
        event.target.value = '';
    },
    submitFastAddForm: function() {
        const rawAmt = document.getElementById('faAmount')?.value || '';
        const parsed = ProApp.parseSmartAmount(rawAmt);
        if (parsed.amount <= 0) {
            ProApp.showToast(ProApp.state.language === 'en' ? 'Please enter an amount!' : 'សូមបញ្ចូលចំនួនទឹកប្រាក់!', 'error');
            document.getElementById('faAmount')?.focus();
            return;
        }
        const selCur = document.getElementById('faCur')?.value || 'USD';
        const cur = parsed.hasCurrencyStr ? (parsed.isUSD ? 'USD' : 'KHR') : selCur;
        const cat = document.getElementById('faCat')?.value || (ProApp.state.categories[0] || 'ផ្សេងៗ');
        const acc = document.getElementById('faAcc')?.value || (ProApp.state.accounts[0] || '🏦 ABA');
        const desc = (document.getElementById('faDesc')?.value || '').trim();
        const isInc = ProApp.fastAddType === 'inc';
        const chosenDate = (document.getElementById('faDate')?.value || '').trim();
        const newTx = {
            id: ProApp.generateId(),
            date: chosenDate ? (chosenDate.length === 16 ? chosenDate + ':00' : chosenDate) : ProApp.getLocalDateTimeISO(),
            cat: cat,
            desc: desc,
            acc: acc,
            cur: cur,
            inc: isInc ? parsed.amount : 0,
            exp: isInc ? 0 : parsed.amount
        };
        if (ProApp.fastAddReceiptData) newTx.receiptImg = ProApp.fastAddReceiptData;
        if (ProApp.shouldBlockDuplicateTx(newTx)) return;
        ProApp.playChimeSound();
        ProApp.syncTxWrite(newTx, true).then(() => {
            ProApp.showToast(`បានកត់ត្រា ${ProApp.formatMoney(parsed.amount, cur)} ជោគជ័យ!`, 'success');
        });
        ProApp.closeSmartAddModal();
    },
    logout: function() {
        ProApp.stopAllMusic();
        try {
            localStorage.removeItem('finance_client_license_key');
            localStorage.removeItem('finance_bio_cred_id');
            const rawUi = localStorage.getItem('finance_ui_config');
            if (rawUi) {
                const ui = JSON.parse(rawUi);
                delete ui.pinCode;
                delete ui.tgBotToken;
                delete ui.tgChatId;
                delete ui.tgAutoNotify;
                delete ui.welcomeName;
                delete ui.hiddenAccounts;
                delete ui.bonusXp;
                delete ui.claimedQuests;
                delete ui.uiUpdatedAt;
                ProApp.safeLocalSet('finance_ui_config', JSON.stringify(ui));
            }
            sessionStorage.removeItem('procloud_welcome_seen');
            sessionStorage.removeItem('procloud_insight_hidden');
        } catch (e) {}
        location.reload();
    },
    getCloudPath: function(subPathStr) { const key = ProApp.state.licenseKey || 'GUEST_UNAUTHENTICATED'; return `tenant_data/${key}/${subPathStr}`; },
    calculateRemainingDays: function(expiryDateStr) {
        if (!expiryDateStr || expiryDateStr === 'LIFETIME') return 'LIFETIME';
        const expDate = new Date(expiryDateStr + 'T23:59:59');
        return Math.ceil((expDate - new Date(ProApp.getServerNowMs())) / (1000 * 60 * 60 * 24));
    },
    checkLicenseValidity: function(licObj) {
        if (!licObj) return { valid: false, reason: 'NOT_FOUND' };
        if (licObj.status !== 'ACTIVE') return { valid: false, reason: 'INACTIVE' };
        if (licObj.expiryDate === 'LIFETIME') return { valid: true, reason: 'LIFETIME', remainingDays: 'LIFETIME' };
        const serverNow = new Date(ProApp.getServerNowMs());
        const todayStr = ProApp.getLocalDateStr(serverNow);
        if (todayStr > licObj.expiryDate) return { valid: false, reason: 'EXPIRED' };
        return { valid: true, reason: 'ACTIVE', remainingDays: ProApp.calculateRemainingDays(licObj.expiryDate) };
    },
    activateLicenseKey: function() {
        const inputEl = document.getElementById('licenseKeyInput');
        const btn = document.getElementById('btnActivateKey');
        const keyVal = inputEl ? inputEl.value.trim().toUpperCase() : '';
        if (!keyVal) { ProApp.showToast('សូមបញ្ចូល License Key!', 'error'); return; }
        if (!window.firebaseDb || !window.firebaseGet || !window.firebaseRef) { ProApp.showToast('កំពុងភ្ជាប់ Cloud, សូមរង់ចាំបន្តិច!', 'info'); return; }
        const originalContent = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>កំពុងផ្ទៀងផ្ទាត់...</span>';
        btn.disabled = true; btn.classList.add('opacity-75');
        Promise.resolve(window.firebaseAuthReady).then(() => window.firebaseGet(window.firebaseRef(window.firebaseDb, 'licenses/' + keyVal))).then((snapshot) => {
            if (snapshot.exists()) {
                const licData = snapshot.val();
                const check = ProApp.checkLicenseValidity(licData);
                if (check.valid) {
                    ProApp.state.licenseKey = keyVal; ProApp.state.licenseInfo = licData;
                    ProApp.safeLocalSet('finance_client_license_key', keyVal);
                    document.getElementById('licenseModalOverlay').classList.add('hidden');
        if (window.ProApp && typeof window.ProApp.focusPinInput === 'function') window.ProApp.focusPinInput(false);
                    const badgeText = document.getElementById('licenseBadgeText');
                    if (badgeText) badgeText.textContent = check.remainingDays === 'LIFETIME' ? `${keyVal} (♾️)` : `${keyVal} (សល់ ${check.remainingDays} ថ្ងៃ)`;
                    ProApp.showToast('✅ ផ្ទៀងផ្ទាត់ជោគជ័យ!', 'success');
                    window.attachFirebaseListenersForLicense(keyVal);
                } else {
                    ProApp.showToast(check.reason === 'EXPIRED' ? '❌ License បានផុតកំណត់!' : '❌ License ត្រូវបិទដំណើរការ!', 'error');
                }
            } else { ProApp.showToast('❌ មិនរកឃើញ License នេះទេ!', 'error'); }
        }).catch(() => { ProApp.showToast('បញ្ហាក្នុងការផ្ទៀងផ្ទាត់!', 'error'); }).finally(() => {
            btn.innerHTML = originalContent; btn.disabled = false; btn.classList.remove('opacity-75');
        });
    },

    formatMoney: function(amount, cur) {
        if (ProApp.state && ProApp.state.hideAmounts) return '••••••';
        if (cur === 'KHR') return (amount || 0).toLocaleString('en-US') + ' ៛';
        if (cur === 'USD') return (amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' $';
        return (amount || 0).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' ' + (cur || '');
    },
    playChimeSound: function() {
        if (ProApp.state.themeSoundEnabled === false) return;
        try {
            ProApp.withAudioReady((ctx, dest) => {
                const now = ctx.currentTime + 0.005;
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(587.33, now);
                osc.frequency.exponentialRampToValueAtTime(880, now + 0.16);
                gain.gain.setValueAtTime(0.001, now);
                gain.gain.linearRampToValueAtTime(0.28, now + 0.015);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
                osc.connect(gain); gain.connect(dest);
                osc.start(now); osc.stop(now + 0.28);
            });
        } catch (e) {}
    },
    vibrate: function(ms = 15) {
        if ('vibrate' in navigator) { try { navigator.vibrate(ms); } catch (e) {} }
    },
    showToast: function(message, type = 'info', actionLabel = '', actionFn = null, durationMs = 2400) {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        while (container.children.length >= 2) {
            container.removeChild(container.firstElementChild);
        }
        const toast = document.createElement('div');
        let bg = 'bg-slate-800 text-white';
        if (type === 'success') bg = 'bg-emerald-600 text-white';
        if (type === 'error') bg = 'bg-rose-600 text-white';
        toast.className = `toast-msg ${bg} px-4 py-2.5 rounded-xl shadow-lg text-xs font-bold flex items-center gap-2.5 border border-white/10 z-[99999] relative`;
        const span = document.createElement('span');
        span.textContent = ProApp.state.language === 'en' ? ProApp.translateKmToEnString(message) : message;
        toast.appendChild(span);
        if (actionLabel && typeof actionFn === 'function') {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-[11px] cursor-pointer active:scale-95 transition shrink-0';
            btn.textContent = actionLabel;
            btn.onclick = () => { actionFn(); toast.remove(); };
            toast.appendChild(btn);
        }
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0'; toast.style.transition = 'opacity 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, durationMs);
    },
    fireConfetti: function() {
        if (typeof window.confetti === 'function') {
            window.confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
        } else {
            ProApp.ensureLib('confetti', true).then(ok => {
                if (ok && typeof window.confetti === 'function') {
                    window.confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
                }
            });
        }
    },

    // 🔒 PIN LOCK (SHA-256 Hashed + Seamless Legacy 4-Digit Support)
    hashPin: async function(rawPin) {
        const salted = 'ProCloud_V9_PIN_Salt::' + String(rawPin);
        if (window.crypto && window.crypto.subtle) {
            const buf = new TextEncoder().encode(salted);
            const hashBuf = await window.crypto.subtle.digest('SHA-256', buf);
            return 'sha256:' + Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('');
        }
        let h = 2166136261;
        for (let i = 0; i < salted.length; i++) { h ^= salted.charCodeAt(i); h = Math.imul(h, 16777619); }
        return 'fnv:' + (h >>> 0).toString(16);
    },
    hasPinEnabled: function() {
        const p = String(ProApp.state.pinCode || '');
        return p.length === 4 || p.startsWith('sha256:') || p.startsWith('fnv:');
    },
    bioAutoPrompted: false,
    pinFailedAttempts: 0,
    pinLockoutUntil: 0,
    _lockedVault: null,
    redactStateWhileLocked: function() {
        if (ProApp._lockedVault) return;
        ProApp._lockedVault = {
            transactions: ProApp.state.transactions || [],
            tgBotToken: ProApp.state.tgBotToken || '',
            tgChatId: ProApp.state.tgChatId || ''
        };
        ProApp.state.transactions = [];
        ProApp.state.tgBotToken = '';
        ProApp.state.tgChatId = '';
    },
    unlockAppAfterPin: function() {
        ProApp.pinFailedAttempts = 0;
        ProApp.pinLockoutUntil = 0;
        if (ProApp._lockedVault) {
            if (ProApp.state.transactions.length === 0 && ProApp._lockedVault.transactions.length > 0) {
                ProApp.state.transactions = ProApp._lockedVault.transactions;
            }
            if (!ProApp.state.tgBotToken) ProApp.state.tgBotToken = ProApp._lockedVault.tgBotToken;
            if (!ProApp.state.tgChatId) ProApp.state.tgChatId = ProApp._lockedVault.tgChatId;
            ProApp._lockedVault = null;
        }
        document.getElementById('pinLockOverlay')?.classList.add('hidden');
        ProApp.state.enteredPin = '';
        ProApp.updatePinDots();
        ProApp.renderTable();
        ProApp.updateDashboard();
    },
    checkPinLock: function() {
        ProApp.applyThemedPinLock();
        const el = document.getElementById('pinLockOverlay');
        if (!el) return;
        ProApp.updateBiometricUI();
        if (ProApp.hasPinEnabled()) {
            ProApp.redactStateWhileLocked();
            el.classList.remove('hidden');
            ProApp.updatePinDots();
            ProApp.focusPinInput(false);
            const hasBio = !!localStorage.getItem('finance_bio_cred_id');
            if (hasBio && !ProApp.bioAutoPrompted && window.isSecureContext && window.PublicKeyCredential && navigator.credentials) {
                ProApp.bioAutoPrompted = true;
                setTimeout(() => {
                    if (!el.classList.contains('hidden')) ProApp.verifyBiometric(true);
                }, 420);
            }
        } else {
            ProApp.unlockAppAfterPin();
        }
    },
    pressPin: function(digit) {
        if (ProApp.pinLockoutUntil && Date.now() < ProApp.pinLockoutUntil) {
            const sec = Math.ceil((ProApp.pinLockoutUntil - Date.now()) / 1000);
            ProApp.showToast(`⏳ សូមរង់ចាំ ${sec} វិនាទីទៀតមុននឹងសាកល្បងម្តងទៀត!`, 'error');
            return;
        }
        ProApp.vibrate(20); ProApp.playThemeSound('tap');
        if (ProApp.state.enteredPin.length < 4) {
            ProApp.state.enteredPin += digit;
            ProApp.updatePinDots();
            if (ProApp.state.enteredPin.length === 4) {
                const attempt = ProApp.state.enteredPin;
                setTimeout(async () => {
                    const stored = String(ProApp.state.pinCode || '');
                    let matched = false;
                    if (stored.startsWith('sha256:') || stored.startsWith('fnv:')) {
                        matched = (await ProApp.hashPin(attempt)) === stored;
                    } else if (stored.length === 4) {
                        matched = (attempt === stored);
                        if (matched) {
                            ProApp.state.pinCode = await ProApp.hashPin(attempt);
                            ProApp.saveUiConfigToCloud();
                        }
                    }
                    if (matched) {
                        ProApp.playChimeSound();
                        ProApp.unlockAppAfterPin();
                        if (ProApp.state.welcomeEnabled !== false) ProApp.showWelcomeIntro(true);
                        else ProApp.showToast('ស្វាគមន៍! បានដោះសោរដោយជោគជ័យ', 'success');
                    } else {
                        ProApp.vibrate(100);
                        ProApp.pinFailedAttempts = (ProApp.pinFailedAttempts || 0) + 1;
                        if (ProApp.pinFailedAttempts >= 5) {
                            ProApp.pinLockoutUntil = Date.now() + 30000;
                            ProApp.pinFailedAttempts = 0;
                            ProApp.showToast('🔒 បញ្ចូលខុស ៥ ដង! សូមរង់ចាំ ៣០ វិនាទី', 'error');
                        } else {
                            ProApp.showToast('លេខកូដ PIN មិនត្រឹមត្រូវទេ!', 'error');
                        }
                        ProApp.state.enteredPin = '';
                        ProApp.updatePinDots();
                    }
                }, 150);
            }
        }
    },
    clearPin: function() {
        ProApp.vibrate(15);
        ProApp.state.enteredPin = ProApp.state.enteredPin.slice(0, -1);
        ProApp.updatePinDots();
    },
    focusPinInput: function(forceMobile = false) {
        const inp = document.getElementById('pinKeyboardInput');
        if (!inp) return;
        const pinVisible = !document.getElementById('pinLockOverlay')?.classList.contains('hidden');
        const licVisible = !document.getElementById('licenseModalOverlay')?.classList.contains('hidden');
        if (!pinVisible || licVisible) return;
        if (forceMobile || window.innerWidth >= 768) {
            setTimeout(() => { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 40);
        }
    },
    onPinKeyboardInput: function(inp) {
        if (!inp) return;
        const raw = String(inp.value || '').replace(/[០-៩]/g, ch => String('០១២៣៤៥៦៧៨៩'.indexOf(ch)));
        const digits = raw.replace(/\D/g, '');
        inp.value = '';
        if (!digits) return;
        for (let i = 0; i < digits.length && ProApp.state.enteredPin.length < 4; i++) {
            const d = digits[i];
            ProApp.flashPinKey(d);
            ProApp.pressPin(d);
        }
    },
    flashPinKey: function(keyId) {
        const btn = document.querySelector(`#pinLockOverlay [data-pin-key="${keyId}"]`);
        if (!btn) return;
        btn.classList.add('kb-pressed');
        setTimeout(() => btn.classList.remove('kb-pressed'), 130);
    },
    updatePinDots: function() {
        const len = (ProApp.state.enteredPin || '').length;
        for (let i = 0; i < 4; i++) {
            const dot = document.getElementById(`dot-${i}`);
            if (!dot) continue;
            const isFilled = i < len;
            dot.classList.toggle('filled', isFilled);
            dot.classList.toggle('is-active', i === len);
            dot.textContent = isFilled ? '●' : '•';
        }
    },
    savePinCode: async function() {
        const val = document.getElementById('cfgPinInput').value.trim();
        if (val.length === 4 && !isNaN(val)) {
            ProApp.state.pinCode = await ProApp.hashPin(val);
            document.getElementById('cfgPinInput').value = '';
            ProApp.saveUiConfigToLocal();
            ProApp.saveUiConfigToCloud();
            ProApp.showToast('🔒 បានរក្សាទុក PIN Code (SHA-256)!', 'success');
        } else { ProApp.showToast('សូមបញ្ចូលលេខកូដ PIN ៤ ខ្ទង់!', 'error'); }
    },
    clearPinCode: function() {
        ProApp.state.pinCode = '';
        document.getElementById('cfgPinInput').value = '';
        localStorage.removeItem('finance_bio_cred_id');
        ProApp.updateBiometricUI();
        ProApp.saveUiConfigToLocal();
        ProApp.saveUiConfigToCloud();
        ProApp.showToast('បានលុបសោរ PIN Code', 'info');
    },

    formatForDateTimeInput: function(dStr) {
        if (!dStr) return '';
        if (dStr.length === 10) return dStr + 'T00:00:00';
        if (dStr.includes('T')) return dStr.slice(0, 19);
        const d = new Date(dStr);
        if (isNaN(d.getTime())) return dStr;
        const now = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
        return now.toISOString().slice(0, 19);
    },
    generateId: function() { return Date.now().toString(36) + Math.random().toString(36).substr(2, 5); },
    appendEmoji: function(inputId, emoji) {
        const input = document.getElementById(inputId);
        if (input) { input.value += emoji; input.focus(); }
    },
    toggleHideAmounts: function() {
        ProApp.state.hideAmounts = !ProApp.state.hideAmounts;
        const eyeIcon = document.getElementById('eyeIcon');
        if (eyeIcon) eyeIcon.className = ProApp.state.hideAmounts ? 'fa-solid fa-eye-slash text-[14px]' : 'fa-solid fa-eye text-[14px]';
        ProApp.saveAppearanceToLocal();
        ProApp.renderTable();
        ProApp.updateDashboard();
    },

    filterByAccountFromCard: function(accName) {
        const sel = document.getElementById('filterAccount');
        if (sel) {
            sel.value = accName;
            ProApp.switchTab('entry');
            ProApp.renderTable();
            ProApp.showToast(`បង្ហាញប្រតិបត្តិការរបស់៖ ${accName}`, 'info');
        }
    },
    toggleCustomDateTimeFilter: function() {
        const periodVal = document.getElementById('filterDatePeriod')?.value;
        const container = document.getElementById('filterDateTimeContainer');
        if (container) container.classList.toggle('hidden', periodVal !== 'CUSTOM_DATETIME');
        ProApp.renderTable();
    },

    // 🔐 Toggle masked text field (Prevents Chrome Save-Password prompt!)
    toggleSecretField: function(inputId, btnEl) {
        const inp = document.getElementById(inputId);
        if (!inp) return;
        const isMasked = inp.classList.toggle('secret-masked');
        const icon = btnEl?.querySelector('i');
        if (icon) icon.className = isMasked ? 'fa-solid fa-eye text-xs' : 'fa-solid fa-eye-slash text-xs';
    },
};

window.ProApp = ProApp;
