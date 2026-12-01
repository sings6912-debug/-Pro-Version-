// Pro Cloud Finance V16.0 — Firebase Realtime Database & Auth Session Sync Module
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import * as fbDb from "https://www.gstatic.com/firebasejs/11.6.1/firebase-database.js";
import * as fbAuth from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
const { getDatabase, ref, onValue, set, remove, get, forceWebSockets } = fbDb;
const { getAuth, signInAnonymously } = fbAuth;

const firebaseConfig = {
    apiKey: "AIzaSyBo9Wq8tNJ5UC0HULZaH2TjZDa6oBEQtl0",
    authDomain: "my-finance-app-531c4.firebaseapp.com",
    databaseURL: "https://my-finance-app-531c4-default-rtdb.firebaseio.com",
    projectId: "my-finance-app-531c4",
    storageBucket: "my-finance-app-531c4.firebasestorage.app",
    messagingSenderId: "465702728125",
    appId: "1:465702728125:web:850252ec0c20a09ebd62d4"
};

try {
    const app = initializeApp(firebaseConfig);
    try { if (typeof forceWebSockets === "function") forceWebSockets(); } catch (_) {}
    const db = getDatabase(app);
    window.firebaseDb = db; window.firebaseRef = ref; window.firebaseSet = set; window.firebaseRemove = remove; window.firebaseGet = get;

    // 🔐 Sign in anonymously for Firebase Security Rules session binding (graceful fallback if disabled in console)
    let currentAuthUid = null;
    try {
        const auth = getAuth(app);
        window.firebaseAuthReady = signInAnonymously(auth)
            .then((cred) => {
                currentAuthUid = cred?.user?.uid || null;
                return cred;
            })
            .catch(() => null);
    } catch (_) {
        window.firebaseAuthReady = Promise.resolve(null);
    }

    const bindSessionToLicense = async (lKey) => {
        try {
            await window.firebaseAuthReady;
            if (currentAuthUid && lKey) {
                await set(ref(db, `sessions/${currentAuthUid}/${lKey}`), {
                    boundAt: Date.now()
                }).catch(() => {});
            }
        } catch (_) {}
    };

    // 🕒 Server Clock Offset Monitor (Prevents local device clock tampering on license expiry)
    onValue(ref(db, '.info/serverTimeOffset'), (snap) => {
        const offset = Number(snap.val()) || 0;
        if (window.ProApp) window.ProApp.serverTimeOffset = offset;
    });

    // 🟢 Real-time Firebase Connection Monitor (.info/connected)
    onValue(ref(db, '.info/connected'), (snap) => {
        const isConnected = snap.val() === true;
        if (window.ProApp && typeof window.ProApp.setCloudConnectionState === 'function') {
            window.ProApp.setCloudConnectionState(isConnected);
        }
    });

    const unlockWithValidLicense = (savedKey, licData, attachCloud) => {
        const check = window.ProApp.checkLicenseValidity(licData);
        if (!check.valid) return false;
        window.ProApp.state.licenseKey = savedKey;
        window.ProApp.state.licenseInfo = licData;
        document.getElementById('licenseModalOverlay').classList.add('hidden');
        const badgeText = document.getElementById('licenseBadgeText');
        if (badgeText) badgeText.textContent = check.remainingDays === 'LIFETIME' ? `${savedKey} (♾️)` : `${savedKey} (សល់ ${check.remainingDays} ថ្ងៃ)`;
        window.ProApp.saveLocalCache();
        if (attachCloud) {
            bindSessionToLicense(savedKey).then(() => window.attachFirebaseListenersForLicense(savedKey));
        }
        return true;
    };

    const savedKey = localStorage.getItem('finance_client_license_key');
    if (savedKey) {
        window.ProApp.loadLocalCache(savedKey);
        if (window.ProApp.state.licenseInfo && window.ProApp.checkLicenseValidity(window.ProApp.state.licenseInfo).valid) {
            unlockWithValidLicense(savedKey, window.ProApp.state.licenseInfo, false);
        }
        Promise.resolve(window.firebaseAuthReady).then(() => get(ref(db, 'licenses/' + savedKey))).then((snapshot) => {
            if (snapshot.exists()) {
                const licData = snapshot.val();
                if (!unlockWithValidLicense(savedKey, licData, true)) {
                    document.getElementById('licenseModalOverlay').classList.remove('hidden');
                }
            } else { document.getElementById('licenseModalOverlay').classList.remove('hidden'); }
        }).catch(() => {
            if (window.ProApp.state.licenseInfo && window.ProApp.checkLicenseValidity(window.ProApp.state.licenseInfo).valid) {
                window.attachFirebaseListenersForLicense(savedKey);
                window.ProApp.setCloudConnectionState(false);
            } else {
                document.getElementById('licenseModalOverlay').classList.remove('hidden');
            }
        });
    } else { document.getElementById('licenseModalOverlay').classList.remove('hidden'); }

    let activeListenerKey = null;
    window.attachFirebaseListenersForLicense = function(lKey) {
        if (activeListenerKey === lKey) return;
        activeListenerKey = lKey;
        bindSessionToLicense(lKey);
        const shouldSkipOverwrite = () => window.ProApp.pendingSync || window.ProApp.isSyncingNow || !!window.ProApp._lockedVault;
        const markSynced = () => {
            window.ProApp.lastSyncedAt = new Date().toLocaleTimeString('km-KH', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            window.ProApp.saveLocalCache();
            window.ProApp.updateSyncUI();
        };
        onValue(ref(db, `tenant_data/${lKey}/transactions`), (snapshot) => {
            if (shouldSkipOverwrite()) return;
            const data = snapshot.val(); window.ProApp.state.transactions = [];
            if (data) {
                Object.keys(data).forEach(key => {
                    const row = { id: key, ...data[key] };
                    if (row.receiptImg) {
                        window.ProApp.saveReceiptToDB(key, row.receiptImg);
                        row.hasReceipt = true;
                        delete row.receiptImg;
                    }
                    window.ProApp.state.transactions.push(row);
                });
            }
            window.ProApp.scheduleRender(true, true);
            window.ProApp.checkRecurringTransactions();
            window.ProApp.maybePromptSetupWizard(window.ProApp.state.transactions.length > 0);
            markSynced();
        });
        onValue(ref(db, `tenant_data/${lKey}/accounts`), (snapshot) => {
            if (shouldSkipOverwrite()) return;
            const data = snapshot.val();
            if (data) window.ProApp.state.accounts = Array.isArray(data) ? data : Object.values(data);
            window.ProApp.renderAccountsList(); window.ProApp.renderFilterAccounts();
            window.ProApp.scheduleRender(true, true);
            markSynced();
        });
        onValue(ref(db, `tenant_data/${lKey}/currencies`), (snapshot) => {
            if (shouldSkipOverwrite()) return;
            const data = snapshot.val();
            if (data) window.ProApp.state.currencies = Array.isArray(data) ? data : Object.values(data);
            window.ProApp.renderCurrenciesList();
            window.ProApp.scheduleRender(true, true);
            markSynced();
        });
        onValue(ref(db, `tenant_data/${lKey}/categories`), (snapshot) => {
            if (shouldSkipOverwrite()) return;
            const data = snapshot.val();
            if (data) window.ProApp.state.categories = Array.isArray(data) ? data : Object.values(data);
            window.ProApp.renderCategoriesList();
            window.ProApp.scheduleRender(true, true);
            markSynced();
        });
        onValue(ref(db, `tenant_data/${lKey}/shortcuts`), (snapshot) => {
            if (shouldSkipOverwrite()) return;
            const data = snapshot.val();
            window.ProApp.state.shortcuts = data ? (Array.isArray(data) ? data : Object.values(data)) : [];
            window.ProApp.renderShortcutList(); window.ProApp.renderShortcuts();
            markSynced();
        });
        onValue(ref(db, `tenant_data/${lKey}/goals`), (snapshot) => {
            if (shouldSkipOverwrite()) return;
            const data = snapshot.val();
            window.ProApp.state.goals = data ? (Array.isArray(data) ? data : Object.values(data)) : [];
            window.ProApp.renderGoalList(); window.ProApp.scheduleRender(true, false);
            markSynced();
        });
        onValue(ref(db, `tenant_data/${lKey}/budgets`), (snapshot) => {
            if (shouldSkipOverwrite()) return;
            const data = snapshot.val();
            window.ProApp.state.budgets = data ? (Array.isArray(data) ? data : Object.values(data)) : [];
            window.ProApp.renderBudgetList(); window.ProApp.scheduleRender(true, false);
            markSynced();
        });
        onValue(ref(db, `tenant_data/${lKey}/recurrings`), (snapshot) => {
            if (shouldSkipOverwrite()) return;
            const data = snapshot.val();
            window.ProApp.state.recurrings = data ? (Array.isArray(data) ? data : Object.values(data)) : [];
            window.ProApp.renderRecurringList(); window.ProApp.checkRecurringTransactions();
            markSynced();
        });
        onValue(ref(db, `tenant_data/${lKey}/debts`), (snapshot) => {
            if (shouldSkipOverwrite()) return;
            const data = snapshot.val();
            window.ProApp.state.debts = data ? (Array.isArray(data) ? data : Object.values(data)) : [];
            window.ProApp.renderDebtList(); window.ProApp.scheduleRender(true, false);
            markSynced();
        });
        onValue(ref(db, `tenant_data/${lKey}/tontines`), (snapshot) => {
            if (shouldSkipOverwrite()) return;
            const data = snapshot.val();
            window.ProApp.state.tontines = data ? (Array.isArray(data) ? data : Object.values(data)) : [];
            window.ProApp.renderTontineList();
            markSynced();
        });
        onValue(ref(db, `tenant_data/${lKey}/shoppingList`), (snapshot) => {
            if (shouldSkipOverwrite()) return;
            const data = snapshot.val();
            window.ProApp.state.shoppingList = data ? (Array.isArray(data) ? data : Object.values(data)) : [];
            window.ProApp.renderShoppingList();
            markSynced();
        });
        onValue(ref(db, `tenant_data/${lKey}/deletedTxIds`), (snapshot) => {
            if (shouldSkipOverwrite()) return;
            const data = snapshot.val();
            window.ProApp.state.deletedTxIds = window.ProApp.pruneDeletedTxIds(data || {});
            window.ProApp.saveLocalCache();
        });
        onValue(ref(db, `tenant_data/${lKey}/uiConfig`), (snapshot) => {
            if (shouldSkipOverwrite()) return;
            if (window.ProApp.uiWriteLockUntil && Date.now() < window.ProApp.uiWriteLockUntil) return;
            if (window.ProApp.hasOpenSettingsOverlay && window.ProApp.hasOpenSettingsOverlay()) return;
            const data = snapshot.val();
            if (!data) return;
            const localTs = Number(window.ProApp.state.uiUpdatedAt) || 0;
            const cloudTs = Number(data.uiUpdatedAt) || 0;
            if (localTs > 0 && cloudTs <= localTs) return;
            window.ProApp.applyCloudUiConfig(data);
            markSynced();
        });
    };
} catch (e) { console.error("Firebase Init Error:", e); }
